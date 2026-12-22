/* store.js. Layer: store. It may call only the core (MeerkatCore). It owns the spec in #specBody, the saved copy in
   localStorage, the baseline (the spec as the file has it), the action log and the settings of this browser.
   Every write to the spec goes through MeerkatCore.applyReview, so the page and merge-review.js use one set of rules. */
(function (C) {
  'use strict';
  var D = document;
  var specBody = null, fileSpec = '', baseModel = null, cache = null;
  var K = {
    log: PROTO_KEY + ':log', hidden: PROTO_KEY + ':hidden', sent: PROTO_KEY + ':sent', at: PROTO_KEY + ':at',
    base: PROTO_KEY + ':base', carried: PROTO_KEY + ':carried', carry: PROTO_KEY + ':carry',
    tab: 'meerkat:tab', panelW: 'meerkat:panel-w', width: 'meerkat:width', badges: 'meerkat:badges', author: 'meerkat:author', tip: 'meerkat:tip-closed', secOpen: 'meerkat:sections-open'
  };
  // A browser can block its storage (a preview pane, a strict privacy setting) or it can be full. Then the value stays in memory until
  // the page closes, so each control still works. set() gives false in that case, and the footer tells the person.
  var mem = {};
  var LS = {
    get: function (k) { if (k in mem) return mem[k]; try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); delete mem[k]; return true; } catch (e) { mem[k] = String(v); return false; } },
    del: function (k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) { /* no storage */ } },
    keys: function () { try { return Object.keys(localStorage); } catch (e) { return []; } }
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
    // The spec of the file, kept once: the next version of this page needs it to see what the AI changed
    if (LS.get(K.base) === null) LS.set(K.base, fileSpec);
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
    // K.carried stays, so the dropped changes of an older version do not come back at the next load
    [PROTO_KEY, K.log, K.sent, K.at, K.carry].forEach(LS.del);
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

  /* ---------- Decisions from an older version of this page ----------
     A new spec gives the page a new PROTO_KEY. The decisions of a person stay in this browser under the old key. carry() takes them over:
     - The AI left the element alone: the decision of the person goes in, with its author and time.
     - The AI changed the same element: nothing is written. The Decide tab shows both, and the person picks one (settle).
     - "Looks right" on a function that is not the same any more: it goes off, so the person looks again. */
  function modelOf(html) { var d = D.createElement('div'); d.innerHTML = html; return C.read(C.domTree(d)); }
  function byId(m) { var o = {}; C.values(m).forEach(function (x) { if (x.v.id) o[x.v.id] = x.v; }); return o; }
  function parse(s, or) { try { return JSON.parse(s) || or; } catch (e) { return or; } }
  function readCarry(k) { return Object.assign({ kept: 0, again: [], items: [] }, parse(LS.get(k), {})); }
  // The core labels every value as a point: a copy of the model where each value is open
  function labels(m) {
    var m2 = JSON.parse(JSON.stringify(m)), o = {};
    C.values(m2).forEach(function (x) { x.v.state = 'blank'; });
    C.openPoints(m2).forEach(function (p) { if (p.id) o[p.id] = C.norm(p.label); });
    return o;
  }
  // What a function says, by its id. It tells if a function is still the one that a person marked
  function fnTexts(m) {
    var o = {};
    m.screens.forEach(function (s) {
      var vals = C.values({ product: null, screens: [s] });
      s.functions.forEach(function (f) { if (f.id) o[f.id] = JSON.stringify([f.name, vals.filter(function (x) { return x.k === f.k; }).map(function (x) { return [x.v.id, x.v.q, x.v.text, x.v.suggest]; })]); });
    });
    return o;
  }
  function put(id, text, by, at) {
    var v = byId(model())[id] || {}, verb = !v.text && v.suggest && v.suggest === C.norm(text) ? 'accept' : v.isQ ? 'answer' : 'set';
    var res = C.applyReview(tree(), { header: {}, lines: [{ verb: verb, id: id, args: { text: text }, by: by, at: at }] }, {});
    if (res.applied.length) { logAct({ t: verb, id: id, text: text }); changed(); }
    return res.applied.length > 0;
  }
  // Returns the line for the footer, or '' when there is nothing to take over
  function carry() {
    if (locked()) return '';
    var prefix = PROTO_KEY.replace(/[0-9a-f]{8}$/, ''), used = {}, olds = [];
    if (prefix === PROTO_KEY) return '';
    var all = LS.keys().filter(function (k) { return k.indexOf(prefix) === 0; });
    // A copy that a later version took over already does not count again
    all.forEach(function (k) { if (/:carried$/.test(k)) parse(LS.get(k), []).forEach(function (s) { used[s] = 1; }); });
    all.forEach(function (k) {
      if (k === PROTO_KEY || !/^[0-9a-f]{8}$/.test(k.slice(prefix.length))) return;
      var at = LS.get(k + ':at') || '', stamp = k + '@' + at;
      if (!used[stamp]) olds.push({ k: k, at: at, stamp: stamp });
    });
    if (!olds.length) return '';
    olds.sort(function (a, b) { return a.at < b.at ? -1 : 1; });

    // The newest word of the person on each element, over all the old copies
    var want = {}, other = {};
    olds.forEach(function (o) {
      var m = modelOf(LS.get(o.k)), vals = byId(m), names = labels(m), fns = fnTexts(m), b = LS.get(o.k + ':base'), bm = b ? modelOf(b) : null, was = bm ? byId(bm) : null;
      C.reviewItems(m, bm, parse(LS.get(o.k + ':log'), [])).forEach(function (a) {
        if (a.verb === 'accept' || a.verb === 'set' || a.verb === 'answer') {
          if (!want[a.id] || a.at >= want[a.id].at) want[a.id] = { id: a.id, label: names[a.id], mine: vals[a.id].text, by: a.by, at: a.at, was: was && was[a.id], accepted: a.verb === 'accept' };
        } else other[a.verb + ' ' + (a.args.cid || a.id)] = { a: a, fn: fns[a.id] };
      });
      readCarry(o.k + ':carry').items.forEach(function (c) { if (!want[c.id] || want[c.id].at < c.at) want[c.id] = Object.assign({ ask: true }, c); });
    });

    var state = readCarry(K.carry), cur = byId(model());
    function ask(w, gone) {
      state.items = state.items.filter(function (x) { return x.id !== w.id; });
      state.items.push({ id: w.id, label: w.label || w.id, mine: w.mine, by: w.by, at: w.at, gone: !!gone });
    }
    Object.keys(want).forEach(function (id) {
      var w = want[id], c = cur[id];
      if (!c || !c.edit) { ask(w, true); return; }
      if (c.userEdited) {
        // The file has the word of a person here. The same person may say something newer. Another person is a conflict
        if (c.text === w.mine || c.at >= w.at) return;
        if (c.by !== w.by) { ask(w); return; }
      } else {
        var now = c.text || c.suggest;
        // With no copy of the old file (a page from before this rule), a text or another suggestion counts as a change of the AI
        var moved = w.ask || (w.was ? c.text !== w.was.text || c.suggest !== w.was.suggest : !!c.text || w.accepted);
        if (moved && now && C.norm(now) !== C.norm(w.mine)) { ask(w); return; }
      }
      if (put(id, w.mine, w.by, w.at)) state.kept++;
    });
    var texts = fnTexts(model());
    Object.keys(other).forEach(function (key) {
      var a = other[key].a;
      if (a.verb === 'ok' && texts[a.id] !== other[key].fn) { if (texts[a.id]) state.again.push(a.id); return; }
      var res = C.applyReview(tree(), { header: {}, lines: [a] }, {});
      if (res.applied.length) { logAct({ t: a.verb, id: a.id }); state.kept++; changed(); }
      else if (res.unknown.length || res.conflicts.length) ask({ id: a.args.cid || a.id, label: a.verb === 'section' ? 'Note section: ' + a.args.title : 'Comment on ' + a.id, mine: a.args.text || '', by: a.by, at: a.at }, true);
    });

    var line = '';
    if (state.kept || state.again.length || state.items.length) { LS.set(K.carry, JSON.stringify(state)); line = save(); }
    // Only a real save counts. Else the next load tries again
    if (!(PROTO_KEY in mem)) LS.set(K.carried, JSON.stringify(parse(LS.get(K.carried), []).concat(olds.map(function (o) { return o.stamp; }))));
    return line;
  }
  // What the Decide tab shows about it. An item that the person decided again in another place is done
  function carryState() {
    var s = readCarry(K.carry);
    if (!s.items.length) return s;
    var cur = byId(model());
    s.items = s.items.filter(function (i) { var c = cur[i.id]; return i.gone || !c || !(c.userEdited && c.at > i.at); })
      .map(function (i) { var c = cur[i.id]; return Object.assign({ now: c && !i.gone ? c.text || c.suggest : '' }, i); });
    return s;
  }
  // how: 'mine' (the text of the person), 'new' (what the page has now), 'seen' (the place is gone, or the notice was read)
  function settle(id, how, by) {
    var s = readCarry(K.carry), i = s.items.filter(function (x) { return x.id === id; })[0], c = byId(model())[id];
    if (!i) s.kept = 0, s.again = [];
    else {
      if (how === 'mine') {
        // The person says that this text stands, also over the text of another person
        var el = specBody.querySelector('[data-id="' + String(id).replace(/["\\]/g, '\\$&') + '"]');
        if (el) { tree().unset(el, 'data-user-edited'); changed(); put(id, i.mine, by, nowIso()); }
      } else if (how === 'new' && c && !c.userEdited) put(id, c.text || c.suggest, by, nowIso());
      s.items = s.items.filter(function (x) { return x !== i; });
    }
    LS.set(K.carry, JSON.stringify(s));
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
    init: init, loadSaved: loadSaved, carry: carry, carryState: carryState, settle: settle, labels: labels, restore: restore, save: save, cleanHtml: cleanHtml, localChanges: localChanges,
    tree: tree, model: model, changed: changed, baseline: baseline, textOf: textOf, locked: locked,
    apply: apply, addNote: addNote, removeNote: removeNote, unsetOk: unsetOk,
    reviewLines: reviewLines, reviewText: reviewText, markSent: markSent, pending: pending, markdown: markdown, openPoints: openPoints,
    author: author, setAuthor: setAuthor, pref: pref, setPref: setPref, nowIso: nowIso
  };
})(window.MeerkatCore);
