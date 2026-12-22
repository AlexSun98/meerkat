/* act.js. Layer: act. It may call the view and the store. It does what a person does to the spec: edit in place, accept,
   change, answer, ask, comment, Looks right, note sections, resolve. Each write is one review item that the store gives to
   the core (applyReview), so the page follows the merge rules of merge-review.js. */
(function (view, store) {
  'use strict';
  var D = document, V = view, $ = V.$, $$ = V.$$, h = V.h;
  var A = {};

  var withAuthor = V.withAuthor;

  /* ---------- One write, then save and draw again ---------- */
  function done(res, okMsg) {
    var bad = res.conflicts.concat(res.unknown);
    if (bad.length) V.toast('Not changed: ' + (bad[0].msg || 'this element has no id. Run assemble.js'));
    else if (okMsg && res.applied.length) V.toast(okMsg);
    if (res.applied.length) V.setStatus(store.save());
    V.refresh();
    return res;
  }
  function run(verb, id, args, okMsg) {
    return new Promise(function (resolve) {
      withAuthor(function (n) { resolve(done(store.apply(verb, id, args, n), okMsg)); }, function () { V.refresh(); resolve(null); });
    });
  }
  A.accept = function (id) { return run('accept', id, {}); };
  // Accept every AI assumption of a list in one pass: one name prompt, one save, one draw
  A.acceptAll = function (ids) {
    if (!ids.length) return Promise.resolve(null);
    return new Promise(function (resolve) {
      withAuthor(function (n) {
        var res = { applied: [], conflicts: [], unknown: [] };
        ids.forEach(function (id) { var r = store.apply('accept', id, {}, n); res.applied = res.applied.concat(r.applied); res.conflicts = res.conflicts.concat(r.conflicts); res.unknown = res.unknown.concat(r.unknown); });
        resolve(done(res, 'Accepted ' + res.applied.length + ' AI assumptions'));
      }, function () { V.refresh(); resolve(null); });
    });
  };
  // A typed value. The same text as the suggestion of an empty value counts as an accept
  A.setValue = function (id, text) {
    var x = V.valueOf(id), v = x ? x.v : null;
    if (!id) { V.toast('Not changed: this field has no id. Run assemble.js'); return Promise.resolve(null); }
    if (v && v.suggest && !v.text && V.one(text) === V.one(v.suggest)) return A.accept(id);
    var verb = v ? (v.isQ ? 'answer' : 'set') : (V.byId(id) && V.byId(id).hasAttribute('data-q') ? 'answer' : 'set');
    return run(verb, id, { text: text });
  };
  A.comment = function (on, type, text) { return run('comment', on, { type: type, text: text }, type === 'question' ? 'Question added' : 'Comment added'); };
  A.resolve = function (cid) { return run('resolve', cid, {}); };
  // A place where the AI changed what a person decided: the person picks. Only a pick needs a name
  A.settle = function (id, how) {
    var go = function (n) { store.settle(id, how, n); V.setStatus(store.save()); V.refresh(); };
    if (how === 'seen') go(''); else withAuthor(go, function () { V.refresh(); });
  };
  A.toggleOk = function (fnEl) {
    if (fnEl.getAttribute('data-review') === 'ok') {
      store.unsetOk(fnEl); V.setStatus(store.save()); V.refresh();
      return Promise.resolve(null);
    }
    return run('ok', fnEl.getAttribute('data-id'), {});
  };
  A.addNote = function (layerId, title, text) {
    return new Promise(function (resolve) {
      withAuthor(function (n) { resolve(done(store.addNote(layerId, title, text, n), 'Note section added')); }, function () { V.refresh(); resolve(null); });
    });
  };
  A.deleteNote = function (sec) {
    var title = V.one(store.textOf($(':scope > h3', sec) || sec));
    V.dialog({ title: 'Delete this note section?', text: '"' + title + '" goes away. You cannot undo it.', ok: 'Delete section', danger: true }).then(function (ok) {
      if (!ok) return;
      store.removeNote(sec.getAttribute('data-id')); V.setStatus(store.save()); V.refresh();
    });
  };

  /* ---------- Edit one field in place ---------- */
  var ed = null;
  // A div value or the text of a note section has more than one line (Ctrl+Enter saves). A cell or a list item has one (Enter saves)
  function isMulti(e) { return e.tagName === 'DIV'; }
  function normText(s, single) {
    s = String(s || '').replace(/\r/g, '').replace(/ /g, ' ');
    return single ? s.replace(/\s+/g, ' ').trim() : s.split('\n').map(function (l) { return l.replace(/[ \t]+/g, ' ').trim(); }).join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }
  A.editing = function () { return ed; };
  A.editTarget = function (t) {
    var e = t && t.closest ? t.closest('#specBody [data-edit]') : null;
    if (!e || e.querySelector('[data-edit]') || e.isContentEditable) return null;
    return e;
  };
  A.startEdit = function (e, prefill) {
    if (store.locked() || !e) return;
    if (ed) { if (ed.el === e) return; A.cancelEdit(); }
    A.hideFieldTools();
    $$('[data-ui]', e).forEach(function (x) { x.remove(); });
    e.removeAttribute('data-ui-st'); e.removeAttribute('data-ui-gwt');
    var orig = store.textOf(e);
    ed = { el: e, html: e.innerHTML, text: orig, single: !isMulti(e) };
    V.editing = e;
    e.textContent = prefill !== undefined ? prefill : (orig || e.getAttribute('data-suggest') || '');
    e.setAttribute('contenteditable', 'plaintext-only');
    if (e.contentEditable !== 'plaintext-only') e.setAttribute('contenteditable', 'true');
    e.setAttribute('spellcheck', 'true');
    e.focus();
    var r = D.createRange(); r.selectNodeContents(e); var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    $('#ebHint').textContent = ed.single ? 'Enter saves, Esc cancels' : 'Ctrl+Enter saves, Esc cancels';
    $('#editBar').hidden = false; A.placeEditBar();
  };
  function endEdit() {
    var x = ed; ed = null; V.editing = null;
    x.el.removeAttribute('contenteditable'); x.el.removeAttribute('spellcheck');
    x.el.innerHTML = x.html;
    $('#editBar').hidden = true;
    return x;
  }
  A.cancelEdit = function () { if (!ed) return; var x = endEdit(); V.refresh(); x.el.focus(); };
  A.saveEdit = function () {
    if (!ed) return Promise.resolve(null);
    var text = normText(ed.el.innerText, ed.single), x = endEdit();
    if (normText(text, false) === normText(x.text, false)) { V.refresh(); return Promise.resolve(null); }
    return A.setValue(x.el.getAttribute('data-id'), text).then(function (r) { x.el.focus(); return r; });
  };
  A.placeEditBar = function () {
    if (!ed) return;
    var r = ed.el.getBoundingClientRect(), bar = $('#editBar'), a = V.specBody().getBoundingClientRect();
    var top = r.bottom + 6; if (top + 40 > a.bottom) top = Math.max(a.top + 4, r.top - 40);
    bar.style.top = top + 'px';
    bar.style.left = Math.max(a.left + 8, Math.min(r.left, a.right - bar.offsetWidth - 8)) + 'px';
  };
  A.onEditKey = function (e) {
    if (!ed || e.target !== ed.el) return false;
    if (e.key === 'Escape') { e.preventDefault(); A.cancelEdit(); }
    else if (e.key === 'Enter' && (ed.single ? !e.shiftKey : (e.ctrlKey || e.metaKey))) { e.preventDefault(); A.saveEdit(); }
    else if (e.key === 'Enter' && ed.single) e.preventDefault();
    return true;
  };
  A.onPaste = function (e) {
    if (!ed || !ed.el.contains(e.target)) return;
    e.preventDefault();
    var text = (e.clipboardData || window.clipboardData).getData('text/plain') || '';
    if (ed.single) text = text.replace(/\s*\n\s*/g, ' ');
    D.execCommand('insertText', false, text);
  };

  /* ---------- The pencil beside a field ---------- */
  var ftTarget = null, ftTimer = null;
  A.fieldTarget = function () { return ftTarget; };
  A.showFieldTools = function (e) {
    if (store.locked() || ed) return;
    clearTimeout(ftTimer); ftTarget = e;
    var tools = $('#fieldTools'), meta = $('#ftMeta');
    meta.textContent = e.hasAttribute('data-user-edited') && e.getAttribute('data-by') ? 'Edited by ' + e.getAttribute('data-by') + ', ' + V.when(e.getAttribute('data-at')) : '';
    $('#ftEdit').setAttribute('aria-label', 'Edit: ' + (V.labelOf(e.getAttribute('data-id')) || 'this field'));
    tools.hidden = false;
    var r = e.getBoundingClientRect(), a = V.specBody().getBoundingClientRect();
    tools.style.top = Math.max(a.top + 2, r.top + 2) + 'px';
    tools.style.left = Math.max(a.left + 2, Math.min(r.right - tools.offsetWidth - 2, a.right - tools.offsetWidth - 10)) + 'px';
    if (r.bottom < a.top || r.top > a.bottom) tools.hidden = true;
  };
  A.hideFieldTools = function () { clearTimeout(ftTimer); $('#fieldTools').hidden = true; ftTarget = null; };
  A.hideFieldToolsSoon = function () { ftTimer = setTimeout(function () { if (!$('#fieldTools').matches(':hover')) A.hideFieldTools(); }, 200); };

  /* ---------- Forms in the spec: a comment on a function, a new note section ---------- */
  A.openCommentForm = function (fnEl, after) {
    var old = $('.mk-fn-form', fnEl); if (old) { old.remove(); return; }
    var on = fnEl.getAttribute('data-id'), type = 'question';
    var ta = h('textarea', { 'aria-label': 'Comment', placeholder: 'Write a question, a change request or a note' });
    var types = h('div', { 'class': 'mk-types', role: 'group', 'aria-label': 'Type of comment' }, ['question', 'change', 'note'].map(function (t) {
      return h('button', { type: 'button', 'data-t': t, 'aria-pressed': t === type ? 'true' : 'false', text: t.charAt(0).toUpperCase() + t.slice(1) });
    }));
    types.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]'); if (!b) return;
      e.stopPropagation(); type = b.getAttribute('data-t');
      $$('[data-t]', types).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    });
    var add = h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm mk-btn-pri', text: 'Add comment' }), cancel = h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm', text: 'Cancel' });
    var form = h('div', { 'data-ui': true, 'class': 'mk-form mk-fn-form' }, [types, ta, h('div', { 'class': 'mk-form-row' }, [add, cancel])]);
    add.addEventListener('click', function (e) { e.stopPropagation(); var v = ta.value.trim(); if (!v) { ta.focus(); return; } A.comment(on, type, v); });
    cancel.addEventListener('click', function (e) { e.stopPropagation(); form.remove(); });
    ta.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Escape') form.remove(); else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) add.click(); });
    after.parentNode.insertBefore(form, after.nextSibling); ta.focus();
  };
  A.openNoteForm = function (btn) {
    var layerId = btn.getAttribute('data-layer-id'), ti = h('input', { type: 'text', id: 'mkUsT' }), bo = h('textarea', { id: 'mkUsB' });
    var add = h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm mk-btn-pri', text: 'Add section' }), cancel = h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm', text: 'Cancel' });
    var form = h('div', { 'data-ui': true, 'class': 'mk-form' }, [h('label', { 'for': 'mkUsT', text: 'Title' }), ti, h('label', { 'for': 'mkUsB', text: 'Text' }), bo, h('div', { 'class': 'mk-form-row' }, [add, cancel])]);
    add.addEventListener('click', function (e) { e.stopPropagation(); var t = ti.value.trim(); if (!t) { ti.focus(); return; } A.addNote(layerId, t, bo.value.trim()); });
    cancel.addEventListener('click', function (e) { e.stopPropagation(); V.refresh(); });
    form.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Escape') V.refresh(); });
    btn.replaceWith(form); ti.focus();
  };

  /* ---------- The Decide tab: the text box of an item ---------- */
  A.boxSave = function (item) {
    var box = $('.mk-dz-box[data-mode]', item); if (!box) return;
    var v = $('textarea', box).value.trim(), mode = box.getAttribute('data-mode'), p = V.point(item.getAttribute('data-i'));
    if (!p) return;
    if (!v) { $('textarea', box).focus(); return; }
    if (mode === 'ask') A.comment(p.id, 'question', v); else A.setValue(p.id, v);
  };

  window.MeerkatShell = window.MeerkatShell || {};
  window.MeerkatShell.act = A;
})(window.MeerkatShell.view, window.MeerkatShell.store);
