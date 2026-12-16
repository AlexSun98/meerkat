/* store.js. Layer: store. It may call only the core (MeerkatCore). It owns the spec in #specBody, the saved copy in
   localStorage, the baseline (the spec as the file has it), the action log and the settings of this browser.
   Every write to the spec goes through MeerkatCore.applyReview, so the page and merge-review.js use one set of rules. */
(function (C) {
  'use strict';
  var D = document;
  var specBody = null, fileSpec = '', baseModel = null, cache = null;
  var K = {
    log: PROTO_KEY + ':log', hidden: PROTO_KEY + ':hidden', sent: PROTO_KEY + ':sent', at: PROTO_KEY + ':at',
    tab: 'meerkat:tab', panelW: 'meerkat:panel-w', width: 'meerkat:width', badges: 'meerkat:badges', author: 'meerkat:author', tip: 'meerkat:tip-closed', secOpen: 'meerkat:sections-open'
  };
  // A browser can block its storage (a preview pane, a strict privacy setting) or it can be full. Then the value stays in memory until
  // the page closes, so each control still works. set() gives false in that case, and the footer tells the person.
  var mem = {};
  var LS = {
    get: function (k) { if (k in mem) return mem[k]; try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); delete mem[k]; return true; } catch (e) { mem[k] = String(v); return false; } },
    del: function (k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) { /* no storage */ } }
  };
  var UI_ATTRS = ['contenteditable', 'tabindex', 'spellcheck'];

  function nowIso() { return new Date().toISOString().replace(/\.\d+Z$/, 'Z'); }
  function hash(s) { var x = 5381; for (var i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) | 0; return String(x >>> 0); }
  function clock(iso) { var d = new Date(iso); return isNaN(d) ? '' : d.toTimeString().slice(0, 5); }
  function locked() { return D.body.getAttribute('data-lock') === 'deliver'; }

  /* ---------- The spec as a tree and a model ---------- */
  function tree() { return C.domTree(specBody); }
  // The model is read again only after a change. An edit in progress does not count as a change.
  function model() { return cache || (cache = C.read(tree())); }
  function changed() { cache = null; }
  function baseline() {
    if (!baseModel) { var d = D.createElement('div'); d.innerHTML = fileSpec; baseModel = C.read(C.domTree(d)); }
    return baseModel;
  }
  function textOf(el) { return tree().text(el); }

  /* ---------- Save and load. The saved copy never has the parts of the shell ---------- */
  function cleanTree(root) {
    Array.prototype.slice.call(root.querySelectorAll('[data-ui]')).forEach(function (x) { x.remove(); });
    Array.prototype.slice.call(root.querySelectorAll('*')).forEach(function (e) {
      for (var i = e.attributes.length - 1; i >= 0; i--) {
        var n = e.attributes[i].name;
        if (n.indexOf('data-ui-') === 0 || UI_ATTRS.indexOf(n) >= 0) e.removeAttribute(n);
      }
    });
    root.normalize();
  }
  function cleanHtml() { var c = specBody.cloneNode(true); cleanTree(c); return c.innerHTML; }
  // Returns the line for the footer
  function save() {
    if (locked()) return '';
    var t = nowIso();
    if (LS.set(PROTO_KEY, cleanHtml())) { LS.set(K.at, t); return 'Saved in this browser ' + clock(t); }
    return 'Could not save in this browser. Use Share to download an editable copy.';
  }
  function init(el) { specBody = el; fileSpec = el.innerHTML; }
  function loadSaved() {
    if (locked()) return 'Handoff copy. Read-only';
    var s = LS.get(PROTO_KEY);
    if (!s) return 'No changes in this browser yet';
    specBody.innerHTML = s; changed();
    var at = LS.get(K.at);
    return 'Saved in this browser' + (at ? ' ' + clock(at) : '');
  }
  function restore() {
    [PROTO_KEY, K.log, K.sent, K.at].forEach(LS.del);
    specBody.innerHTML = fileSpec; changed();
  }
  // How many marks of a person this browser added to the file: edits, comments and notes
  function localChanges() {
    var d = D.createElement('div'); d.innerHTML = fileSpec;
    var q = '[data-user-edited], .comment, section[data-part="note"]';
    return Math.max(0, specBody.querySelectorAll(q).length - d.querySelectorAll(q).length);
  }

  /* ---------- The action log: it tells an accept from a typed value ---------- */
  function readLog() { try { return JSON.parse(LS.get(K.log) || '[]'); } catch (e) { return []; } }
  function logAct(a) { var l = readLog(); a.at = nowIso(); l.push(a); LS.set(K.log, JSON.stringify(l.slice(-1000))); }

  /* ---------- Writes. Each is one review item, applied by the core ---------- */
  // verb: accept, set, answer, comment, ok, section, resolve. Returns { applied, skipped, unknown, conflicts }.
  function apply(verb, id, args, by) {
    var at = nowIso();
    var before = verb === 'accept' ? (C.values(model()).filter(function (x) { return x.v.id === id; })[0] || { v: {} }).v.suggest : '';
    var res = C.applyReview(tree(), { header: {}, lines: [{ verb: verb, id: id, args: args || {}, line: 0 }] }, { by: by, at: at });
    if (res.applied.length) {
      if (verb === 'accept') logAct({ t: 'accept', id: id, text: before || '' });
      else if (verb === 'set' || verb === 'answer') logAct({ t: verb, id: id, text: args.text });
      else logAct({ t: verb, id: id });
      changed();
    }
    return res;
  }
  function layerEl(layerId) {
    var sel = layerId === 'product' ? 'article[data-layer="product"]' : 'article[data-layer="screen"][data-screen="' + String(layerId).replace(/["\\]/g, '\\$&') + '"]';
    return specBody.querySelector(sel);
  }
  // A new note section. The core gives the id (<layer>.n<n>) and writes the section.
  function addNote(layerId, title, text, by) {
    var t = tree(), L = layerEl(layerId);
    if (!L) return { applied: [], skipped: [], unknown: [{ msg: 'no layer ' + layerId }], conflicts: [] };
    var box = t.kids(L).filter(function (c) { return t.attr(c, 'data-part') === 'comments'; })[0] || null;
    var probe = t.create('section', { 'data-part': 'note' }, L, box);
    C.assignIds(t);
    var id = t.attr(probe, 'data-id');
    probe.parentNode.removeChild(probe);
    changed();
    return apply('section', id, { title: title, text: text }, by);
  }
  // The tree interface has no remove. A note section of this browser is removed from the DOM.
  function removeNote(id) {
    var el = specBody.querySelector('section[data-part="note"][data-id="' + String(id).replace(/["\\]/g, '\\$&') + '"]');
    if (el) { el.parentNode.removeChild(el); changed(); }
  }
  function unsetOk(fnEl) {
    var t = tree();
    ['data-review', 'data-review-by', 'data-review-at'].forEach(function (k) { t.unset(fnEl, k); });
    changed();
  }

  /* ---------- Review text and Markdown, by the core ---------- */
  function reviewLines() { return C.reviewLines(model(), baseline(), readLog()); }
  function reviewText() {
    return C.reviewText(reviewLines(), { module: D.body.getAttribute('data-module') || '', key: PROTO_KEY, by: author() || 'unknown', at: nowIso() });
  }
  function markSent() { LS.set(K.sent, hash(reviewLines().join('\n'))); }
  function pending() { var l = reviewLines(); return l.length > 0 && hash(l.join('\n')) !== LS.get(K.sent); }
  function markdown(opts) { return C.markdown(model(), Object.assign({ title: D.body.getAttribute('data-module') || '' }, opts || {})); }
  function openPoints() { return C.openPoints(model()); }

  /* ---------- Settings of this browser ---------- */
  function author() { return LS.get(K.author) || ''; }
  function setAuthor(v) { LS.set(K.author, v); }
  function pref(k) { return LS.get(K[k]); }
  function setPref(k, v) { if (v === null) LS.del(K[k]); else LS.set(K[k], String(v)); }

  window.MeerkatShell = window.MeerkatShell || {};
  window.MeerkatShell.store = {
    init: init, loadSaved: loadSaved, restore: restore, save: save, cleanHtml: cleanHtml, localChanges: localChanges,
    tree: tree, model: model, changed: changed, baseline: baseline, textOf: textOf, locked: locked,
    apply: apply, addNote: addNote, removeNote: removeNote, unsetOk: unsetOk,
    reviewLines: reviewLines, reviewText: reviewText, markSent: markSent, pending: pending, markdown: markdown, openPoints: openPoints,
    author: author, setAuthor: setAuthor, pref: pref, setPref: setPref, nowIso: nowIso
  };
})(window.MeerkatCore);
