/* io.js. Layer: io. It may call the view and the store. It moves the spec out of the page: the review text, the share
   menu, the editable and handoff copies, the Markdown copies (made by the core, through the store), Copy code, and the
   export dialogs. The dialog and toast primitives are in view.js, because act.js needs them too. */
(function (view, store) {
  'use strict';
  var D = document, B = D.body, V = view, $ = V.$, $$ = V.$$, plural = V.plural;
  var IO = {};

  /* ---------- Copy and download ---------- */
  IO.copyText = function (text, okMsg) {
    function fallback() { return V.dialog({ title: 'Copy this text', text: 'The browser did not allow the copy. Select the text, then press Ctrl+C.', area: text, ok: 'Close', noCancel: true }).then(function () { return false; }); }
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(function () { V.toast(okMsg || 'Copied'); return true; }, fallback);
    return fallback();
  };
  function download(name, text, type) {
    var blob = new Blob([text], { type: type + ';charset=utf-8' }), a = D.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    B.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function fileStamp() { var d = new Date(); return d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + pad2(d.getHours()) + pad2(d.getMinutes()) + pad2(d.getSeconds()); }
  function moduleName() { return (B.getAttribute('data-module') || D.title || 'prototype').replace(/[\\/:*?"<>|\s★]+/g, '') || 'prototype'; }
  function showExportToast(title, name, hint, message) {
    $('#etTitle').textContent = title; $('#etName').textContent = name; $('#etHint').textContent = hint;
    $('#exportToast').hidden = false;
    $('#etCopyBtn').onclick = function () { IO.copyText(message, 'Message copied').then(function (ok) { if (ok) $('#exportToast').hidden = true; }); };
  }

  /* ---------- Exports: a clone of the page with the clean spec ---------- */
  IO.doExport = function (mode) {
    var deliver = mode === 'deliver';
    var name = moduleName() + (deliver ? '-handoff-' : '-prototype-') + fileStamp() + '.html';
    var clone = D.documentElement.cloneNode(true);
    clone.removeAttribute('style');
    var cb = clone.querySelector('body');
    // What React and the design system made at run time goes. The file makes it again when it opens
    clone.querySelector('#app').innerHTML = '';
    $$('style[data-emotion], style:not([data-shell])', clone).forEach(function (x) { x.remove(); });
    Array.prototype.slice.call(cb.children).forEach(function (c) {
      if (c.tagName !== 'SCRIPT' && c.id !== 'pageRoot' && !c.hasAttribute('data-chrome')) c.remove();
      else ['aria-hidden', 'inert', 'data-aria-hidden'].forEach(function (a) { c.removeAttribute(a); });
    });
    ['style', 'data-scroll-locked'].forEach(function (a) { cb.removeAttribute(a); });
    cb.setAttribute('data-scenario', 'default');
    $('#specBody', clone).innerHTML = store.cleanHtml();
    ['#decidePane', '#buildPane', '#testPane', '#specNav', '#dialogHost'].forEach(function (s) { $(s, clone).innerHTML = ''; });
    ['exportToast', 'exportChoice', 'shareMenu', 'helpPop', 'badgeTip', 'fieldTools', 'editBar', 'pageToast', 'firstTip'].forEach(function (id) { var x = clone.querySelector('#' + id); if (x) x.setAttribute('hidden', ''); });
    if (deliver) {
      cb.setAttribute('data-lock', 'deliver');
      var n = store.openPoints().length;
      clone.querySelector('#deliverOpen').textContent = n ? plural(n, 'decision is', 'decisions are') + ' still open.' : '';
    }
    download(name, '<!DOCTYPE html>\n' + clone.outerHTML, 'text/html');
    if (deliver) showExportToast('Handoff copy downloaded', name, 'Send it to the developers. The spec is read-only in it.', 'Requirement handoff copy: ' + name + '. It is read-only. To change it, ask the product manager.');
    else { store.markSent(); showExportToast('Editable copy downloaded', name, 'Give the file to another reviewer, or to the agent to merge.', 'I reviewed the spec in Meerkat. The exported file is ' + name + '. Please merge it with merge-review.js.'); }
  };

  /* ---------- The share menu ---------- */
  IO.closePops = function () {
    $('#shareMenu').hidden = true; $('#helpPop').hidden = true;
    $('#tbShare').setAttribute('aria-expanded', 'false'); $('#tbHelp').setAttribute('aria-expanded', 'false');
  };
  IO.togglePop = function (id, btn) {
    var el = $('#' + id), open = el.hidden; IO.closePops();
    if (!open) return;
    el.hidden = false; btn.setAttribute('aria-expanded', 'true');
    var r = btn.getBoundingClientRect();
    el.style.top = (r.bottom + 6) + 'px'; el.style.right = Math.max(8, innerWidth - r.right) + 'px';
    var first = $('button:not([hidden])', el); if (first && id === 'shareMenu') first.focus();
  };
  function named(fn) { V.withAuthor(function () { fn(); }); }
  IO.share = function (a) {
    IO.closePops();
    var empty = !store.reviewLines().length;
    if ((a === 'review' || a === 'reviewFile') && empty) { V.toast('Nothing to send yet. Accept, change or comment first.'); return; }
    if (a === 'review') named(function () { IO.copyText(store.reviewText(), 'Review copied. Paste it to the agent.').then(function (ok) { if (ok) { store.markSent(); V.refreshCounts(); } }); });
    else if (a === 'reviewFile') named(function () {
      var name = moduleName() + '-review-' + fileStamp() + '.txt';
      download(name, store.reviewText(), 'text/plain'); store.markSent(); V.refreshCounts();
      showExportToast('Review file downloaded', name, 'Give the file to the agent. It applies the review with merge-review.js.', 'My Meerkat review is in the file ' + name + '. Please apply it with merge-review.js.');
    });
    else if (a === 'edit') IO.doExport('edit');
    else if (a === 'deliver') {
      var n = store.openPoints().length;
      if (!n) { IO.doExport('deliver'); return; }
      $('#ecText').textContent = plural(n, 'decision is', 'decisions are') + ' still open. The handoff copy shows the count in its banner, and each open point as "Not decided".';
      $('#exportChoice').hidden = false; $('#ecGo').focus();
    } else if (a === 'md') IO.copyText(store.markdown(), 'Spec copied as Markdown');
  };

  /* ---------- The Build tab copies. The Markdown of a function is cut from the Markdown of its screen (the core) ---------- */
  function fnMarkdown(screen, k) {
    var md = store.markdown({ screen: screen }), start = md.indexOf('\n#### ' + k + ' ');
    if (start < 0) return '';
    var rest = md.slice(start + 1), end = rest.search(/\n#{2,4} /);
    return (end < 0 ? rest : rest.slice(0, end)).trim() + '\n';
  }
  // The criteria lines of a function: "- [ ] <id> (<level>) <text>", with their indented next lines
  function fnCriteria(screen, k) {
    var out = [], take = false;
    fnMarkdown(screen, k).split('\n').forEach(function (l) {
      if (/^- \[ \] /.test(l)) { take = true; out.push(l); } else if (take && /^ {2}/.test(l)) out.push(l); else take = false;
    });
    return out.join('\n');
  }
  // The code of one screen: Menu_<id>, its parts Menu_<id>_*, and the top-level names they use (mock data, types)
  function menuCode(m) {
    var src = $('#protoTpl').textContent.replace(/\r\n/g, '\n'), chunks = [], cur = null;
    var declRe = /^(?:async\s+)?(?:function\*?|const|let|var|type|interface|class|enum)\s+([A-Za-z_$][\w$]*)/;
    src.split('\n').forEach(function (line) {
      var mm = declRe.exec(line);
      if (mm) { cur = { name: mm[1], lines: [line] }; chunks.push(cur); return; }
      if (/^(\/\*|\/\/)/.test(line)) { cur = null; return; }
      if (cur) cur.lines.push(line);
    });
    var byName = {}, inc = {}, again = true;
    chunks.forEach(function (c) { byName[c.name] = c; if (c.name === 'Menu_' + m || c.name.indexOf('Menu_' + m + '_') === 0) inc[c.name] = 1; });
    while (again) {
      again = false;
      Object.keys(inc).forEach(function (n) {
        (byName[n].lines.join('\n').match(/[A-Za-z_$][\w$]*/g) || []).forEach(function (w) {
          if (byName[w] && !inc[w] && w !== 'App' && w !== 'NAV' && !/^Menu_/.test(w)) { inc[w] = 1; again = true; }
        });
      });
    }
    return chunks.filter(function (c) { return inc[c.name]; }).map(function (c) { return c.lines.join('\n').replace(/\s+$/, ''); }).join('\n\n');
  }
  IO.menuCodeText = function (m) {
    var code = menuCode(m), imp = typeof window.protoImports === 'function' ? window.protoImports(code) : '';
    return (imp ? imp + '\n\n' : '') + '// ' + V.label(V.screen(m)) + ', from the Meerkat prototype of ' + (B.getAttribute('data-module') || 'this system') +
      '.\n// Remove Numbered and Num and keep their children. Replace useMenu and useScenario with the routes and the data of the product.\n\n' + code + '\n';
  };
  IO.build = function (a, k) {
    var s = V.screen(); if (!s) return;
    if (a === 'code') IO.copyText(IO.menuCodeText(s.id), 'Code copied, with the import lines');
    else if (a === 'allac') IO.copyText(s.functions.map(function (f) { return '### ' + f.k + ' ' + V.one(f.name) + '\n\n' + fnCriteria(s.id, f.k); }).join('\n\n') + '\n', 'Criteria copied');
    else if (a === 'menumd') IO.copyText(store.markdown({ screen: s.id }), 'Screen copied as Markdown');
    else if (a === 'fnac') IO.copyText(fnCriteria(s.id, k) + '\n', 'Criteria copied');
    else if (a === 'fnmd') IO.copyText(fnMarkdown(s.id, k), 'Function copied as Markdown');
  };

  /* ---------- Restore the spec from the file ---------- */
  IO.restore = function () {
    IO.closePops();
    var n = store.localChanges();
    V.dialog({ title: 'Restore the spec from the file?', text: 'This drops ' + plural(n, 'change', 'changes') + ' made in this browser: decisions, comments and note sections. You cannot undo it. Share them first if you need them.', ok: 'Drop my changes', danger: true }).then(function (ok) {
      if (!ok) return;
      store.restore(); V.setStatus('Restored from the file'); V.refresh();
    });
  };

  window.MeerkatShell = window.MeerkatShell || {};
  window.MeerkatShell.io = IO;
})(window.MeerkatShell.view, window.MeerkatShell.store);
