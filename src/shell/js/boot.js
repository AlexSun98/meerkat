/* boot.js. Layer: boot. It may call all layers. It starts the page: it loads the saved copy, binds the events, sets the
   window functions that the prototype helpers use (useMenu, useScenario, Num), sets window.Meerkat, and mounts the prototype. */
(function (C, S) {
  'use strict';
  var store = S.store, V = S.view, A = S.act, IO = S.io;
  var D = document, B = D.body, $ = V.$, $$ = V.$$;
  var specBody = D.getElementById('specBody');

  // Mark the style tags of the shell. An export removes each style tag that the prototype adds at run time
  $$('style').forEach(function (s) { s.setAttribute('data-shell', ''); });

  /* ---------- Screens ---------- */
  function switchScreen(m) {
    if (typeof window.meerkatSwitchMenu === 'function') window.meerkatSwitchMenu(m); else window.showMenuPane(m);
  }
  // The screen switch: the spec follows the screen of the prototype (useMenu calls this)
  window.showMenuPane = function (m) {
    B.setAttribute('data-active-menu', m);
    V.fillStates(); V.refresh();
  };

  /* ---------- Events ---------- */
  function bind() {
    $('#firstTipClose').innerHTML = V.icon('x');
    $('#ftEdit').innerHTML = V.icon('pencil');
    $('#panelCollapse').innerHTML = V.icon('panel');
    $('#panelExpand').innerHTML = V.icon('panel');
    // The screen switch. The screen that shows now goes back to its first view, so a person can always find the way out of a detail
    var goScreen = function (m) { if (m === V.activeId()) V.goHome(); else switchScreen(m); };
    $('#screenNav').addEventListener('click', function (e) { var b = e.target.closest('button[data-menu]'); if (b) goScreen(b.getAttribute('data-menu')); });
    $('#screenNav').addEventListener('change', function (e) { goScreen(e.target.value); });
    addEventListener('resize', V.fitScreens);
    // Tabs, with arrow keys
    $('#panelTabs').addEventListener('click', function (e) { var b = e.target.closest('[role="tab"]'); if (b) V.setTab(b.getAttribute('data-tab')); });
    $('#panelTabs').addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var tabs = $$('#panelTabs [role="tab"]:not([hidden])'), i = tabs.indexOf(D.activeElement); if (i < 0) return;
      var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; V.setTab(n.getAttribute('data-tab')); n.focus(); e.preventDefault();
    });
    $('#panelCollapse').addEventListener('click', function () { V.setSpecHidden(true, true); });
    $('#panelExpand').addEventListener('click', function () { V.setSpecHidden(false, true); });
    // Resize: drag, keys, double click
    var rz = $('#panelResizer');
    rz.addEventListener('pointerdown', function (e) {
      e.preventDefault(); rz.setPointerCapture(e.pointerId); rz.setAttribute('data-drag', '');
      function mv(ev) { V.setPanelW(innerWidth - ev.clientX, false); }
      function up() { rz.removeEventListener('pointermove', mv); rz.removeEventListener('pointerup', up); rz.removeAttribute('data-drag'); V.setPanelW(V.panelW(), true); }
      rz.addEventListener('pointermove', mv); rz.addEventListener('pointerup', up);
    });
    rz.addEventListener('dblclick', function () { V.setPanelW(480, true); });
    rz.addEventListener('keydown', function (e) {
      var w = V.panelW();
      if (e.key === 'ArrowLeft') { V.setPanelW(w + 16, true); e.preventDefault(); } else if (e.key === 'ArrowRight') { V.setPanelW(w - 16, true); e.preventDefault(); } else if (e.key === 'Enter') V.setPanelW(480, true);
    });
    // Top bar
    $('#tbBadges').addEventListener('click', function () { V.setBadges(B.getAttribute('data-badges') === 'off', true); });
    $$('.mk-seg [data-w]').forEach(function (b) { b.addEventListener('click', function () { V.setWidth(b.getAttribute('data-w'), true); }); });
    $('#stateSelect').addEventListener('change', function () { V.setScenario(this.value); });
    addEventListener('hashchange', function () { var m = /#state=([\w-]+)/.exec(location.hash); V.setScenario(m ? m[1] : 'default'); });
    $('#tbShare').addEventListener('click', function () { IO.togglePop('shareMenu', this); });
    $('#tbHelp').addEventListener('click', function () { IO.togglePop('helpPop', this); });
    $('#shareMenu').addEventListener('click', function (e) { var b = e.target.closest('[data-share]'); if (b) IO.share(b.getAttribute('data-share')); });
    $('#shareMenu').addEventListener('keydown', function (e) {
      var items = $$('.mk-mi', this).filter(function (x) { return x.offsetParent; }), i = items.indexOf(D.activeElement);
      if (e.key === 'ArrowDown') { items[(i + 1) % items.length].focus(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { items[(i + items.length - 1) % items.length].focus(); e.preventDefault(); }
    });
    D.addEventListener('mousedown', function (e) { if (!e.target.closest('#shareMenu, #helpPop, #tbShare, #tbHelp')) IO.closePops(); });
    D.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && (!$('#shareMenu').hidden || !$('#helpPop').hidden)) { var b = !$('#shareMenu').hidden ? $('#tbShare') : $('#tbHelp'); IO.closePops(); b.focus(); }
    });
    $('#helpTip').addEventListener('click', function () { store.setPref('tip', null); $('#firstTip').hidden = store.locked(); IO.closePops(); });
    $('#helpRestore').addEventListener('click', IO.restore);
    $('#firstTipClose').addEventListener('click', function () { $('#firstTip').hidden = true; store.setPref('tip', '1'); });
    $('#etClose').addEventListener('click', function () { $('#exportToast').hidden = true; });
    $('#ecCancel').addEventListener('click', function () { $('#exportChoice').hidden = true; });
    $('#ecGo').addEventListener('click', function () { $('#exportChoice').hidden = true; IO.doExport('deliver'); });
    $('#ecShow').addEventListener('click', function () { $('#exportChoice').hidden = true; V.setSpecHidden(false, true); V.setTab('decide'); });
    $('#exportChoice').addEventListener('keydown', function (e) { if (e.key === 'Escape') $('#exportChoice').hidden = true; });
    $('#authorBtn').addEventListener('click', V.askAuthor);
    // Spec nav
    $('#specNav').addEventListener('click', function (e) {
      var b = e.target.closest('[data-nav]'); if (!b) return;
      var a = b.getAttribute('data-nav');
      if (a === 'expand') {
        var cards = $$('section[data-layer="function"]', V.layerEl(V.activeId()) || specBody), all = cards.every(function (f) { return f.hasAttribute('data-ui-open'); });
        cards.forEach(function (f) { V.toggleOpen(f, !all); }); V.refresh();
      }
    });
    bindSpec();
    bindDecide();
    $('#testPane').addEventListener('click', function (e) {
      var b = e.target.closest('[data-act="menu"]'); if (b) switchScreen(b.getAttribute('data-menu'));
    });
    $('#buildPane').addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var card = b.closest('.mk-bd-fn');
      IO.build(b.getAttribute('data-act'), card ? card.getAttribute('data-k') : '');
    });
    // Badges in the prototype: tooltip and dot
    var app = $('#app'), tipTimer = null, tipWarm = 0;
    app.addEventListener('mouseover', function (e) {
      var b = e.target.closest('.mk-badge'); if (!b) return;
      clearTimeout(tipTimer);
      if (Date.now() - tipWarm < 800) V.showBadgeTip(b); else tipTimer = setTimeout(function () { V.showBadgeTip(b); }, 300);
    });
    app.addEventListener('mouseout', function (e) { if (e.target.closest('.mk-badge')) { clearTimeout(tipTimer); if (!$('#badgeTip').hidden) tipWarm = Date.now(); $('#badgeTip').hidden = true; } });
    app.addEventListener('focusin', function (e) { if (e.target.classList.contains('mk-badge')) V.showBadgeTip(e.target); });
    app.addEventListener('focusout', function (e) { if (e.target.classList.contains('mk-badge')) $('#badgeTip').hidden = true; });
    var raf = 0;
    var onChange = function () { V.queueFnBar(); if (!raf) raf = requestAnimationFrame(function () { raf = 0; V.refreshBadges(); }); };
    new MutationObserver(onChange).observe(app, { childList: true, subtree: true });
    // Menus, dialogs and drawers of a design system mount in a portal on <body>, outside #app
    new MutationObserver(onChange).observe(B, { childList: true });
    D.addEventListener('scroll', V.queueFnBar, true);
    addEventListener('resize', V.queueFnBar);
    bindFnBar();
    if (window.MeerkatShell.flow) window.MeerkatShell.flow.bind();
    // Leaving with review actions that were not copied or downloaded
    addEventListener('beforeunload', function (e) { if (!store.locked() && store.pending()) { e.preventDefault(); e.returnValue = ''; } });
  }

  // The function bar: a chip brings its function into view; [ and ] step through the functions; a digit key jumps to one
  function bindFnBar() {
    var bar = $('#fnBar');
    bar.addEventListener('click', function (e) {
      var c = e.target.closest('.mk-fchip'); if (c) { V.focusFunction(c.getAttribute('data-k')); return; }
      var n = e.target.closest('[data-fb]'); if (n) V.stepFunction(n.getAttribute('data-fb') === 'next' ? 1 : -1);
    });
    bar.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var cs = $$('#fnBar .mk-fchip'), i = cs.indexOf(D.activeElement);
      if (i < 0) return;
      cs[(i + (e.key === 'ArrowRight' ? 1 : cs.length - 1)) % cs.length].focus(); e.preventDefault();
    });
    D.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey || B.getAttribute('data-badges') === 'off') return;
      var t = e.target;
      // Never take a key from a field, an editable cell, the prototype or an open dialog
      if (t.closest && t.closest('input, textarea, select, [contenteditable], #app, [role="dialog"], [role="menu"], #dialogHost')) return;
      if (e.key === ']' || e.key === '[') { V.stepFunction(e.key === ']' ? 1 : -1); e.preventDefault(); return; }
      if (/^[1-9]$/.test(e.key) && $('#fnBar .mk-fchip[data-k="' + e.key + '"]')) { V.focusFunction(e.key); e.preventDefault(); }
    });
  }

  // Point to a row label or to "Built with": the prototype shows a box over that column, field or function
  function bindHighlight() {
    // A section label of a card folds with Enter or Space, like a button
    specBody.addEventListener('keydown', function (e) {
      var sk = e.target.closest && e.target.closest('section[data-layer="function"] > .mk-k[data-k-part]');
      if (!sk || e.target !== sk || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault(); var pn = sk.getAttribute('data-k-part'), card = sk.parentElement, k = V.clickSection(sk);
      var again = $(':scope > .mk-k[data-k-part="' + pn + '"]', card); if (again) again.focus();
      if (k) V.reveal(k);
    });
    var timer = 0, sel = '[data-ui-hl], .mk-comps';
    specBody.addEventListener('mouseover', function (e) {
      var c = e.target.closest && e.target.closest(sel);
      if (!c || A.editing()) return;
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (c.classList.contains('mk-comps')) V.highlightArea(c.getAttribute('data-k'));
        else V.highlight(c.getAttribute('data-ui-hl'), V.one(c.textContent));
      }, 120);
    });
    specBody.addEventListener('mouseout', function (e) {
      var c = e.target.closest && e.target.closest(sel);
      if (!c || (e.relatedTarget && c.contains(e.relatedTarget))) return;
      clearTimeout(timer); V.hideHighlight();
    });
  }

  function bindSpec() {
    bindHighlight();
    $('#needBar').addEventListener('click', function (e) {
      var b = e.target.closest('[data-need]'); if (!b) return;
      var dir = b.getAttribute('data-need');
      V.needStep(+dir, switchScreen);
      var nb = $('#needBar [data-need="' + dir + '"]'); if (nb) nb.focus({ preventScroll: true });   // the bar is drawn again: keep the keyboard on it
    });
    specBody.addEventListener('click', function (e) {
      var t = e.target;
      if (t.closest('[contenteditable]')) return;
      var b = t.closest('[data-act]');
      if (b) { specAct(b, e); return; }
      // The wiring to the prototype: a row label shows its column or field, a screen state switches the prototype to it
      var hl = t.closest('[data-ui-hl]');
      if (hl) { V.highlight(hl.getAttribute('data-ui-hl'), V.one(hl.textContent), { click: true }); return; }
      var go = t.closest('[data-ui-go]');
      if (go) { V.setScenario(go.getAttribute('data-ui-go')); V.toast('The prototype now shows: ' + V.one(go.textContent)); return; }
      // Sections of a function card: fold one, show only one, or show all again
      if (t.closest('[data-sec-all]')) { V.openAllSections(); V.refresh(); return; }
      if (t.closest('[data-sec-none]')) { V.closeAllSections(); V.refresh(); return; }
      var sk = t.closest('section[data-layer="function"] > .mk-k[data-k-part]');
      if (sk && !t.closest('a, [data-play], .mk-tl')) { var opened = V.clickSection(sk); if (opened) V.reveal(opened); return; }
      // A step of a key journey: go to that screen and function, in the spec and in the prototype
      var js = t.closest('[data-jstep]');
      if (js) { var sid = js.getAttribute('data-jstep'), jk = js.getAttribute('data-k'); if (sid) { switchScreen(sid); setTimeout(function () { V.focusFunction(jk); }, 350); } return; }
      // A journey card: a click on its text edits the journey
      var jn = t.closest('.mk-jn');
      if (jn) { var jsrc = jn.previousElementSibling; if (!store.locked() && jsrc && jsrc.hasAttribute('data-edit')) { jsrc.removeAttribute('data-ui-journey'); jn.remove(); A.startEdit(jsrc); } return; }
      // The numbered steps of "How it works": a click edits the text under them
      var stp = t.closest('.mk-steps');
      if (stp) {
        var src = stp.previousElementSibling;
        if (!store.locked() && src && src.hasAttribute('data-edit')) { src.removeAttribute('data-ui-steps'); stp.remove(); A.startEdit(src); }
        return;
      }
      var head = t.closest('section[data-layer="function"] > [data-part="name"]');
      // A function card that opens also brings its number into view in the prototype (it may open a view or a dialog first)
      if (head) { var f = head.parentElement; V.toggleOpen(f); V.refresh(); if (f.hasAttribute('data-ui-open')) V.reveal(f.getAttribute('data-k')); return; }
      var bn = t.closest('section[data-part="build-notes"] > h3');
      if (bn) { V.toggleOpen(bn.parentElement); V.refresh(); return; }
      var ed = A.editTarget(t);
      if (ed && ed.hasAttribute('data-ui-st')) A.startEdit(ed);
    });
    specBody.addEventListener('dblclick', function (e) { var ed = A.editTarget(e.target); if (ed) { e.preventDefault(); A.startEdit(ed); } });
    specBody.addEventListener('keydown', function (e) {
      if (A.onEditKey(e)) return;
      if (e.key === 'Enter' && !/^(TEXTAREA|INPUT|BUTTON)$/.test(e.target.tagName)) { var ed = A.editTarget(e.target); if (ed && e.target === ed) { e.preventDefault(); A.startEdit(ed); } }
    });
    specBody.addEventListener('paste', A.onPaste);
    specBody.addEventListener('mouseover', function (e) { if (A.editing()) return; var ed = A.editTarget(e.target); if (ed && ed !== A.fieldTarget()) A.showFieldTools(ed); });
    specBody.addEventListener('mouseleave', A.hideFieldToolsSoon);
    specBody.addEventListener('focusin', function (e) { var ed = A.editTarget(e.target); if (ed && e.target === ed) A.showFieldTools(ed); });
    specBody.addEventListener('scroll', function () { A.hideFieldTools(); A.placeEditBar(); });
    addEventListener('resize', function () { A.hideFieldTools(); A.placeEditBar(); });
    $('#fieldTools').addEventListener('mouseleave', A.hideFieldTools);
    $('#ftEdit').addEventListener('click', function () { if (A.fieldTarget()) A.startEdit(A.fieldTarget()); });
    $('#ebSave').addEventListener('mousedown', function (e) { e.preventDefault(); });
    $('#ebCancel').addEventListener('mousedown', function (e) { e.preventDefault(); });
    $('#ebSave').addEventListener('click', function () { A.saveEdit(); });
    $('#ebCancel').addEventListener('click', A.cancelEdit);
  }
  function specAct(b, e) {
    var a = b.getAttribute('data-act'), f = b.closest('section[data-layer="function"]');
    if (a === 'need' && f) {
      var k = f.getAttribute('data-k'), first = V.needs().filter(function (p) { return p.layer === 'function' && p.screen === V.activeId() && p.k === k; })[0];
      if (first) V.needAt(first.id, switchScreen);
    }
    else if (a === 'card' && f) { e.stopPropagation(); V.toggleOpen(f); V.refresh(); var nb = $('.mk-fn-tg', f); if (nb) nb.focus(); }
    else if (a === 'ok' && f) A.toggleOk(f);
    else if (a === 'cmt' && f) A.openCommentForm(f, b.closest('.mk-fn-bar'));
    else if (a === 'resolve') A.resolve(b.getAttribute('data-cid'));
    else if (a === 'note-add') A.openNoteForm(b);
    else if (a === 'note-del') A.deleteNote(b.closest('section[data-part="note"]'));
    else if (a === 'menu') { V.setTab('spec'); switchScreen(b.getAttribute('data-menu')); }
  }

  function bindDecide() {
    var dp = $('#decidePane');
    dp.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var a = b.getAttribute('data-act'), item = b.closest('.mk-dz-item'), p = item && item.hasAttribute('data-i') ? V.point(item.getAttribute('data-i')) : null;
      if (a === 'show' && p) { if (p.tier === 'ask') V.needAt(p.id, switchScreen); else V.goTo(p.id, switchScreen); }
      else if (a === 'accept' && p) A.accept(p.id);
      else if (a === 'accept-all') A.acceptAll(V.assumes().map(function (x) { return x.id; }));
      else if ((a === 'change' || a === 'ask') && item) V.openBox(item, a);
      else if (a === 'save' && item) A.boxSave(item);
      else if (a === 'cancel') V.renderDecide();
      else if (a === 'resolve' && item) A.resolve(item.getAttribute('data-cid'));
      else if (a === 'cshow' && item) V.goTo(item.getAttribute('data-on'), switchScreen);
      else if (a.indexOf('cf-') === 0) A.settle(b.closest('[data-cf]').getAttribute('data-cf'), a.slice(3));
      else if (a === 'dshow') V.goTo(b.getAttribute('data-id'), switchScreen);
      else if (a === 'menu') switchScreen(b.getAttribute('data-menu'));
    });
    dp.addEventListener('keydown', function (e) {
      var t = e.target;
      if (t.tagName === 'TEXTAREA') {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); A.boxSave(t.closest('.mk-dz-item')); }
        else if (e.key === 'Escape') { e.preventDefault(); var i = $$('.mk-dz-item', dp).indexOf(t.closest('.mk-dz-item')); V.renderDecide(); var its = $$('.mk-dz-item', dp); if (its[i]) its[i].focus(); }
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var items = $$('.mk-dz-item', dp), cur = t.closest ? t.closest('.mk-dz-item') : null, i = items.indexOf(cur);
      if (e.key === 'j' || (e.key === 'ArrowDown' && cur === t)) { e.preventDefault(); (items[i + 1] || items[0]).focus(); }
      else if (e.key === 'k' || (e.key === 'ArrowUp' && cur === t)) { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
      else if (e.key === 'a' && cur && !store.locked() && cur.hasAttribute('data-i')) { var p = V.point(cur.getAttribute('data-i')); if (p && p.suggest) { e.preventDefault(); A.accept(p.id); } }
      else if (e.key === 'c' && cur && !store.locked() && cur.hasAttribute('data-i')) { e.preventDefault(); V.openBox(cur, 'change'); }
    });
  }

  /* ---------- Start ---------- */
  (function () {
    var wrap = $('#protoWrap'), bar = $('#fnBar');
    $('#app').setAttribute('data-title', (B.getAttribute('data-module') || '').replace(/★/g, '') + ' / prototype');
    // The prototype frame fills the canvas under the function bar
    function fit() { D.documentElement.style.setProperty('--mk-frame-h', Math.max(450, wrap.clientHeight - 66 - (bar ? bar.offsetHeight : 0)) + 'px'); }
    fit();
    if (window.ResizeObserver) { var ro = new ResizeObserver(fit); ro.observe(wrap); if (bar) ro.observe(bar); } else addEventListener('resize', fit);
  })();
  store.init(specBody);
  V.setStatus(store.loadSaved());
  var took = store.carry(), left = took ? store.carryState().items.length : 0;
  if (took) V.setStatus(took);
  bind();
  V.updateFooter();
  var w = parseInt(store.pref('panelW'), 10); V.setPanelW(w > 0 ? w : 480, false);
  V.setWidth(store.pref('width') || B.getAttribute('data-width') || 'full', false);
  if (store.pref('badges') === 'off') V.setBadges(false, false);
  var hv = store.pref('hidden');
  V.setSpecHidden(hv === null ? B.getAttribute('data-spec') === 'hidden' : hv === '1', false);
  B.setAttribute('data-active-menu', V.activeId());
  V.startId = V.activeId();
  // The first scenario: the hash #state=<id> wins, then data-scenario on <body> (check-design.mjs sets either one)
  var hm = /#state=([\w-]+)/.exec(location.hash), bodySc = B.getAttribute('data-scenario');
  V.fillStates();
  V.setScenario(hm ? hm[1] : (bodySc || 'default'), true);
  // A script can change data-scenario on <body> later. The prototype follows it
  new MutationObserver(function () { var v = B.getAttribute('data-scenario') || 'default'; if (v !== V.scenario()) V.setScenario(v); }).observe(B, { attributes: true, attributeFilter: ['data-scenario'] });
  V.setTab(store.locked() ? 'spec' : left ? 'decide' : (store.pref('tab') || 'decide'));
  V.refresh();
  if (took) V.toast('Your earlier decisions are kept.' + (left ? ' ' + V.plural(left, 'place needs', 'places need') + ' your choice in Decide.' : ''));
  $('#firstTip').hidden = store.locked() || store.pref('tip') === '1';

  /* ---------- Window functions: the prototype helpers and the scripts use them ---------- */
  window.flashAll = function (k, opts) { V.showFunction(k, opts); };
  window.flashAllNoScroll = function (k) { V.showFunction(k, { noScroll: true }); };
  window.setSpecHidden = V.setSpecHidden;
  window.toggleSpec = function () { V.setSpecHidden(B.getAttribute('data-spec') !== 'hidden', true); };
  window.toast = V.toast;
  window.meerkatBadgeInfo = V.badgeInfo;
  window.meerkatScenario = V.scenario;
  window.meerkatOnScenario = V.onScenario;
  // For the scripts and for a developer in the console. Each write goes through the same code as a click
  window.Meerkat = {
    reviewText: store.reviewText, reviewLines: store.reviewLines, markdown: function (o) { return store.markdown(o); },
    openPoints: store.openPoints, decideCount: function () { return V.points().length; }, specHtml: store.cleanHtml,
    menuCode: IO.menuCodeText, refresh: V.refresh, setTab: V.setTab, setScenario: V.setScenario,
    goTo: function (id) { return V.goTo(id, switchScreen); }, showScreen: switchScreen, setAuthor: function (n) { store.setAuthor(n); V.updateFooter(); },
    accept: A.accept, set: A.setValue, comment: A.comment, ok: function (fnId) { var f = V.byId(fnId); return f ? A.toggleOk(f) : Promise.resolve(null); },
    addNote: A.addNote, resolve: A.resolve,
    reveal: function (k) { return V.focusFunction(k, { quiet: true }); }, whereIs: V.whereIs, reachAll: V.reachAll,
    play: function (ac) { return window.MeerkatShell.flow.play(ac); }, playAll: function () { return window.MeerkatShell.flow.runAll(); }, flows: function () { return window.MeerkatShell.flow.flows(); }
  };

  /* ---------- The prototype: compile the TSX in #protoTpl and mount it in #app ---------- */
  mountPrototype();
  function mountPrototype() {
    var app = D.getElementById('app');
    function fail(title, err) {
      app.innerHTML = '';
      var box = D.createElement('pre');
      box.id = 'protoError';
      box.textContent = title + '\n\n' + String((err && (err.stack || err.message)) || err);
      app.appendChild(box);
    }
    window.protoFail = fail;
    var R = window.MeerkatRuntime;
    if (!R || !R.React) { fail('The runtime did not load.', 'This file needs the runtime of an adapter inline. Build the page with scripts/build-offline.js --adapter <name>.'); return; }
    var React = R.React, h = React.createElement;
    var INIT_MENU = B.getAttribute('data-active-menu') || 'demo';

    // The number badge: a button. <Num data-k="3" inline /> sits in a line of text. A plain <Num data-k="3" /> sits at the top right corner of a parent with position relative.
    function Num(props) {
      var k = String(props['data-k']);
      var info = window.meerkatBadgeInfo ? window.meerkatBadgeInfo(k) : { name: '', open: 0 };
      return h('button', {
        type: 'button', className: props.inline ? 'mk-badge mk-badge-in' : 'mk-badge', 'data-k': k,
        'data-dot': info.open ? '' : undefined,
        'aria-label': 'Function ' + k + (info.name ? ', ' + info.name : '') + '. Show in spec',
        onClick: function (e) { e.stopPropagation(); e.preventDefault(); window.flashAll(k); },
        onPointerDown: function (e) { e.stopPropagation(); },
        onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') e.stopPropagation(); }
      }, k);
    }
    // Puts a number badge beside its child, outside its box: <Numbered data-k="2" side="left"><Button>Create</Button></Numbered>
    function Numbered(props) {
      var side = props.side === 'left' || props.side === 'top' ? props.side : 'right';
      return h('span', { className: 'mk-num', 'data-side': side, 'data-block': props.block ? '' : undefined, style: { position: 'relative', display: props.block ? 'block' : 'inline-block' } },
        props.children, h(Num, { 'data-k': props['data-k'] }));
    }
    // The screen that shows. The spec in the panel follows it: const [menu, switchMenu] = useMenu();
    function useMenu() {
      // The screen that shows now: after a remount the prototype opens on the same screen
      var s = React.useState(function () { return B.getAttribute('data-active-menu') || INIT_MENU; });
      var set = React.useCallback(function (m) { s[1](m); window.showMenuPane(m); }, []);
      React.useEffect(function () { window.meerkatSwitchMenu = set; }, [set]);
      return [s[0], set];
    }
    // The screen state that the State select of the top bar shows: 'default', or a data-state of the Screen states table
    function useScenario() {
      var s = React.useState(window.meerkatScenario ? window.meerkatScenario() : 'default');
      React.useEffect(function () { return window.meerkatOnScenario ? window.meerkatOnScenario(function (v) { s[1](v); }) : undefined; }, []);
      return s[0];
    }
    // The steps that bring a hidden function into view: useReveal({ 3: () => setOpen(rows[0]), home: () => setOpen(null) }).
    // A step sets the state that shows function k. "home" goes back to the first view, for each function with no step of its own.
    function useReveal(map) {
      var ref = React.useRef(map); ref.current = map;
      React.useEffect(function () { return V.registerReveal(function () { return ref.current; }); }, []);
    }
    var scope = Object.assign({}, R.scope, { Num: Num, Numbered: Numbered, useMenu: useMenu, useScenario: useScenario, useReveal: useReveal });

    // protoImports() gives the import lines for the names of the adapter that the prototype code uses.
    // protoImports(text) does the same for a part of the code (the Build tab uses it). Strings and comments are left out, so check the result.
    window.protoImports = function (text) {
      var src = (text !== undefined && text !== null ? String(text) : D.getElementById('protoTpl').textContent)
        .replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/\/\/[^\n]*/g, ' ').replace(/(['"`])(?:\\.|(?!\1)[^\\])*\1/g, ' ');
      var used = {}, own = {};
      // A name that the code defines itself (function App, const NAV) is not an import, also when a package has the same name.
      (src.match(/^(?:function|const|let|var|class|type|interface)\s+[A-Za-z_$][\w$]*/gm) || []).forEach(function (m) { own[m.split(/\s+/)[1]] = true; });
      // A capital name counts where it stands (a component, an icon). A small-letter name counts only as a call.
      (src.match(/(?<![.\w$])[A-Z][\w$]*|(?<![.\w$])[a-z_$][\w$]*(?=\s*\()/g) || []).forEach(function (n) { used[n] = true; });
      var lines = [];
      Object.keys(R.modules).forEach(function (pkg) {
        var names = Object.keys(R.modules[pkg]).filter(function (n) { return n !== 'default' && used[n] && !own[n] && R.scope[n] === R.modules[pkg][n]; });
        if (names.length) lines.push('import { ' + names.join(', ') + " } from '" + pkg + "';");
      });
      var hooks = Object.keys(React).filter(function (n) { return /^use[A-Z]/.test(n) && used[n]; });
      if (hooks.length) lines.unshift('import { ' + hooks.join(', ') + " } from 'react';");
      return lines.join('\n');
    };

    var App;
    try {
      var js = R.transform(D.getElementById('protoTpl').textContent, { transforms: ['typescript', 'jsx'], production: true }).code;
      var names = Object.keys(scope).filter(function (k) {
        if (!/^[A-Za-z_$][\w$]*$/.test(k)) return false;
        try { new Function(k, ''); return true; } catch (e) { return false; }
      });
      // The code runs in a block inside the function. A top-level name of the code can hide a name in scope with no syntax error.
      App = new Function(names.join(','), '{\n' + js + '\nreturn typeof App === "function" ? App : null;\n}').apply(null, names.map(function (k) { return scope[k]; }));
      if (!App) throw new Error('The code in #protoTpl must define function App().');
    } catch (e) { fail('The prototype code did not compile.', e); return; }

    class ProtoErrorBoundary extends React.Component {
      constructor(p) { super(p); this.state = { err: null }; }
      static getDerivedStateFromError(err) { return { err: err }; }
      render() {
        if (this.state.err) return h('pre', { id: 'protoError' }, 'The prototype stopped with an error.\n\n' + String((this.state.err && (this.state.err.stack || this.state.err.message)) || this.state.err));
        return this.props.children;
      }
    }
    // The link component of the prototype. There is no router: a link with an href does not leave the page, it only calls its onClick.
    var Link = function (p) {
      var external = p.target === '_blank';
      return h('a', Object.assign({}, p, { onClick: function (e) { if (!external) e.preventDefault(); if (p.onClick) p.onClick(e); } }));
    };
    // The root of the adapter: its theme and its providers.
    var Root = R.Root || function (p) { return p.children; };
    app.innerHTML = '';
    // .proto-frame is the fixed box of the prototype. App fills it, as it fills the browser window in the product.
    var root = R.createRoot(app), gen = 0;
    var draw = function () { root.render(h(ProtoErrorBoundary, { key: 'g' + gen }, h(Root, { Link: Link }, h('div', { className: 'proto-frame' }, h(App))))); };
    draw();
    // A fresh prototype: a new key mounts it again, so no state of an earlier flow is left (a search text, an open view)
    window.MeerkatShell.remount = function () { gen++; draw(); };
  }
})(window.MeerkatCore, window.MeerkatShell);
