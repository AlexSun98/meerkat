/* view.js. Layer: view. It may call only the core (MeerkatCore) and the store. It draws the top bar, the panel tabs,
   the Decide and Build tabs, the badges, the State select, and the dialog and toast primitives. The Spec tab is in view-spec.js.
   Every count and label comes from the core: openPoints, criteria, rollups. */
(function (C, store) {
  'use strict';
  var D = document, B = D.body;
  var V = {};

  /* ---------- Small DOM tools ---------- */
  var ICON = {
    home: '<path d="M2.5 7.5L8 3l5.5 4.5V13.5H9.7V10H6.3v3.5H2.5z"/>',
    lock: '<path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2"/><rect x="3" y="7" width="10" height="7" rx="1.5"/>',
    pencil: '<path d="M10.5 2.5l3 3L6 13H3v-3z"/>',
    check: '<path d="M3 8.5l3 3 7-7"/>',
    comment: '<path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z"/>',
    chevron: '<path d="M6 4l4 4-4 4"/>',
    back: '<path d="M10 4L6 8l4 4"/>',
    copy: '<rect x="5" y="5" width="8.5" height="8.5" rx="1.5"/><path d="M3 10.5V3.5a1 1 0 0 1 1-1h7"/>',
    x: '<path d="M4 4l8 8M12 4l-8 8"/>',
    need: '<circle cx="8" cy="8" r="6.2"/><path d="M8 4.6v4.2M8 11.2v.1"/>',
    panel: '<rect x="2" y="2.5" width="12" height="11" rx="1.5"/><path d="M10 2.5v11"/>'
  };
  V.icon = function (n) { return '<svg class="mk-ico" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + '</svg>'; };
  V.$ = function (s, r) { return (r || D).querySelector(s); };
  V.$$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
  V.h = function (tag, attrs, kids) {
    var e = D.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'text') e.textContent = v; else if (k === 'html') e.innerHTML = v; else e.setAttribute(k, v === true ? '' : v);
    });
    (kids || []).forEach(function (c) { if (c !== null && c !== undefined) e.appendChild(typeof c === 'string' ? D.createTextNode(c) : c); });
    return e;
  };
  V.cssq = function (s) { return String(s).replace(/["\\]/g, '\\$&'); };
  V.plural = function (n, one, many) { return n + ' ' + (n === 1 ? one : many); };
  var MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  V.when = function (iso) { var d = new Date(iso); return isNaN(d) ? '' : d.getDate() + ' ' + MONTHS[d.getMonth()] + ', ' + d.toTimeString().slice(0, 5); };
  V.one = C.norm;   // a label, a name or a heading shows on one line
  var $ = V.$, $$ = V.$$, h = V.h, plural = V.plural;

  /* ---------- Where the panel is ---------- */
  V.specBody = function () { return D.getElementById('specBody'); };
  V.specView = 'screen';    // 'screen' (the Spec tab) or 'product' (the Product tab). Only V.setTab changes it
  V.editing = null;         // the element of an edit in progress. act.js sets it
  V.M = function () { return store.model(); };
  V.screens = function () { return V.M().screens; };
  V.activeId = function () {
    var m = B.getAttribute('data-active-menu'), s = V.screens();
    if (s.some(function (x) { return x.id === m; })) return m;
    return s.length ? s[0].id : (m || '');
  };
  V.screen = function (id) { return V.screens().filter(function (s) { return s.id === (id || V.activeId()); })[0] || null; };
  V.layerOf = function (id) { return id === 'product' ? V.M().product : V.screen(id); };
  V.fnModel = function (screen, k) { var s = V.screen(screen); return s ? s.functions.filter(function (f) { return f.k === String(k); })[0] || null : null; };
  V.byId = function (id) { return id ? V.specBody().querySelector('[data-id="' + V.cssq(id) + '"]') : null; };
  V.fnEl = function (screen, k) {
    var L = V.specBody().querySelector('article[data-layer="screen"][data-screen="' + V.cssq(screen) + '"]');
    return L ? L.querySelector('section[data-layer="function"][data-k="' + V.cssq(k) + '"]') : null;
  };
  // The values of the model by id. Built again for each new model.
  var idx = { model: null, map: {} };
  V.valueOf = function (id) {
    var m = V.M();
    if (idx.model !== m) { idx = { model: m, map: {} }; C.values(m).forEach(function (x) { if (x.v.id) idx.map[x.v.id] = x; }); }
    return idx.map[id] || null;
  };
  V.isOpen = function (state) { return state === 'sug' || state === 'blank' || state === 'q'; };
  function ownerOf(p) { return p.layer === 'product' ? 'product' : p.screen; }
  // The open points of some layers (the active screen and the product by default)
  V.points = function (layers) {
    layers = layers || V.scope();
    return C.openPoints(V.M()).filter(function (p) { return layers.indexOf(ownerOf(p)) >= 0; });
  };
  // What the Decide tab shows for a screen: the screen and the product. The screen switch counts the same, so both give one number
  V.decideScope = function (id) { return V.M().product ? [id, 'product'] : [id]; };
  V.scope = function () { return V.decideScope(V.activeId()); };
  // Needs you: the points that need a person. AI assumptions: suggestions with a basis, reviewed in one pass (core tier)
  V.asks = function (layers) { return V.points(layers).filter(function (p) { return p.tier === 'ask'; }); };
  // The one marker of "Needs you": the icon, and the words when there is room
  V.needMark = function (text, cls) {
    return h('span', { 'class': 'mk-need' + (cls ? ' ' + cls : ''), title: 'Needs you: only a person can answer this', html: V.icon('need') }, [h('span', { 'class': 'mk-need-t', text: text || 'Needs you' })]);
  };
  V.needText = function (n) { return n + (n === 1 ? ' needs you' : ' need you'); };
  // Previous and Next: one open item after the other, in the order of the Decide tab. The place stays when an item is answered
  var need = { id: '', i: -1 };
  V.needs = function () {
    return V.asks().map(function (p, i) { return { p: p, i: i, r: groupOf(p).rank }; }).sort(function (a, b) { return a.r - b.r || a.i - b.i; }).map(function (x) { return x.p; });
  };
  V.needPlace = function () { return V.needs().map(function (p) { return p.id; }).indexOf(need.id); };
  V.needStep = function (dir, switchScreen) {
    var l = V.needs(), at = V.needPlace();
    if (!l.length) return false;
    if (at < 0) at = need.i < 0 ? (dir > 0 ? -1 : 0) : (dir > 0 ? need.i - 1 : need.i);
    at = (at + dir + l.length) % l.length;
    return V.needAt(l[at].id, switchScreen);
  };
  V.needAt = function (id, switchScreen) {
    need.id = id; need.i = V.needPlace();
    return V.goTo(id, switchScreen);
  };
  V.assumes = function (layers) { return V.points(layers).filter(function (p) { return p.tier === 'assume'; }); };
  // Badges, card counts and "Blocked by" count only what needs a person
  V.openFor = function (screen, k) { return V.asks([screen]).filter(function (p) { return p.layer === 'function' && p.k === String(k); }).length; };
  V.assumedFor = function (screen, k) { return V.assumes([screen]).filter(function (p) { return p.layer === 'function' && p.k === String(k); }).length; };
  // The ids of a function and of its values: a comment on any of them belongs to the card
  V.cardIds = function (screen, k) {
    var f = V.fnModel(screen, k), ids = f && f.id ? [f.id] : [];
    C.values(V.M()).forEach(function (x) { if (x.layer === 'function' && x.screen === screen && x.k === String(k) && x.v.id) ids.push(x.v.id); });
    return ids;
  };
  V.label = function (L) { return L ? V.one(L.label) : ''; };

  /* ---------- Tabs, panel, width, badges ---------- */
  V.setTab = function (t) {
    if (['decide', 'product', 'spec', 'build', 'test'].indexOf(t) < 0) t = 'decide';
    if (t === 'product' && !V.M().product) t = 'spec';
    $('#specAside').setAttribute('data-tab', t);
    $$('#panelTabs [role="tab"]').forEach(function (b) { var on = b.getAttribute('data-tab') === t; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
    store.setPref('tab', t);
    // The Product tab and the Spec tab show two parts of the same saved spec
    var view = t === 'product' ? 'product' : t === 'spec' ? 'screen' : V.specView;
    if (t === 'product' || t === 'spec') $('#specBody').setAttribute('aria-labelledby', t === 'product' ? 'tabProduct' : 'tabSpec');
    if (view !== V.specView) { V.specView = view; V.refresh(); $('#specBody').scrollTop = 0; }
    if (t === 'build') V.renderBuild();
    if (t === 'test') V.renderTest();
  };
  V.setSpecHidden = function (hidden, persist) {
    B.setAttribute('data-spec', hidden ? 'hidden' : 'shown');
    if (persist !== false) store.setPref('hidden', hidden ? '1' : '0');
    $('#fieldTools').hidden = true;
  };
  V.panelW = function () { return parseInt(getComputedStyle(D.documentElement).getPropertyValue('--mk-panel-w'), 10) || 480; };
  V.setPanelW = function (w, persist) {
    w = Math.round(Math.max(360, Math.min(w, innerWidth * 0.5)));
    D.documentElement.style.setProperty('--mk-panel-w', w + 'px');
    $('#panelResizer').setAttribute('aria-valuenow', w);
    if (persist) store.setPref('panelW', w);
  };
  V.setWidth = function (w, persist) {
    if (['1280', '1440', 'full'].indexOf(w) < 0) w = 'full';
    B.setAttribute('data-width', w);
    $$('.mk-seg [data-w]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-w') === w ? 'true' : 'false'); });
    if (persist) store.setPref('width', w);
  };
  V.setBadges = function (on, persist) {
    B.setAttribute('data-badges', on ? 'on' : 'off');
    $('#tbBadges').setAttribute('aria-pressed', on ? 'true' : 'false');
    if (persist) store.setPref('badges', on ? 'on' : 'off');
  };
  V.setStatus = function (text) { if (text) $('#saveStatus').textContent = text; };
  V.updateFooter = function () {
    var a = $('#authorBtn'), n = store.author();
    a.textContent = n || 'Set your name';
    a.setAttribute('aria-label', n ? 'Your name: ' + n + '. Change it' : 'Set your name');
    a.hidden = store.locked();
  };

  /* ---------- Toasts and dialogs (the page has no prompt, confirm or alert) ---------- */
  V.toast = function (msg) {
    var t = $('#pageToast'); t.textContent = msg; t.hidden = false;
    clearTimeout(V.toast.timer); V.toast.timer = setTimeout(function () { t.hidden = true; }, 2400);
  };
  // o: { title, text, input: { label, value }, area, ok, cancel, danger, noCancel }. Resolves to the input value, true, or null.
  V.dialog = function (o) {
    return new Promise(function (resolve) {
      var host = $('#dialogHost'), before = D.activeElement;
      var dlg = h('div', { 'class': 'mk-dlg', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'mkDlgT' }, [h('h2', { id: 'mkDlgT', text: o.title })]);
      if (o.text) dlg.appendChild(h('p', { text: o.text }));
      var inp = null;
      if (o.input) { dlg.appendChild(h('label', { 'for': 'mkDlgI', text: o.input.label })); inp = h('input', { id: 'mkDlgI', type: 'text', autocomplete: 'name' }); inp.value = o.input.value || ''; dlg.appendChild(inp); }
      if (o.area !== undefined) { inp = h('textarea', { readonly: true, 'aria-label': o.title }); inp.value = o.area; dlg.appendChild(inp); }
      var okB = h('button', { type: 'button', 'class': 'mk-btn ' + (o.danger ? 'mk-btn-danger' : 'mk-btn-pri'), text: o.ok || 'OK' });
      var acts = h('div', { 'class': 'mk-dlg-a' });
      if (!o.noCancel) acts.appendChild(h('button', { type: 'button', 'class': 'mk-btn', 'data-x': '1', text: o.cancel || 'Cancel' }));
      acts.appendChild(okB); dlg.appendChild(acts);
      var back = h('div', { 'class': 'mk-back' }, [dlg]);
      host.innerHTML = ''; host.appendChild(back);
      function close(v) { host.innerHTML = ''; if (before && before.focus) before.focus(); resolve(v); }
      okB.addEventListener('click', function () { close(o.input ? inp.value : (o.noCancel ? null : true)); });
      acts.addEventListener('click', function (e) { if (e.target.getAttribute('data-x')) close(null); });
      back.addEventListener('mousedown', function (e) { if (e.target === back) close(null); });
      dlg.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { e.preventDefault(); close(null); }
        else if (e.key === 'Enter' && o.input && e.target === inp) { e.preventDefault(); okB.click(); }
        else if (e.key === 'Tab') {
          var f = $$('button, input, textarea', dlg), i = f.indexOf(D.activeElement);
          if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
        }
      });
      setTimeout(function () { if (inp) { inp.focus(); inp.select(); } else okB.focus(); }, 0);
    });
  };

  // The name of the person, asked once in a page dialog and kept in this browser. Resolves to the name or null
  V.askAuthor = function () {
    return V.dialog({ title: 'Your name', text: 'Your name goes on each decision and comment, so the team knows who made it. This browser keeps it.',
      input: { label: 'Name', value: store.author() }, ok: 'Save name' }).then(function (v) {
      v = String(v === null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, 40);
      if (!v) return null;
      store.setAuthor(v); V.updateFooter(); V.refreshCounts();
      return v;
    });
  };
  V.withAuthor = function (fn, onCancel) {
    (store.author() ? Promise.resolve(store.author()) : V.askAuthor()).then(function (n) { if (n) fn(n); else if (onCancel) onCancel(); });
  };

  /* ---------- Scenarios: the State select ---------- */
  var scenario = 'default', subs = [];
  V.scenario = function () { return scenario; };
  V.onScenario = function (f) { subs.push(f); return function () { subs = subs.filter(function (x) { return x !== f; }); }; };
  // The rows of the Screen states table with "In prototype: Yes"
  V.scenarioOptions = function () {
    var s = V.screen(), p = s && s.parts.filter(function (x) { return x.name === 'states' && x.table; })[0];
    if (!p) return [];
    var col = -1;
    p.table.cols.forEach(function (c, i) { if (col < 0 && (c.key === 'in-prototype' || /in prototype/i.test(c.label))) col = i; });
    return p.table.rows.filter(function (r) { return r.state && col >= 0 && r.cells[col] && /^yes\b/i.test(r.cells[col].text); })
      .map(function (r) { return { v: r.state, label: V.one(r.label) }; });
  };
  V.setScenario = function (v, quiet) {
    if (!v) v = 'default';
    if (v !== 'default' && !V.scenarioOptions().some(function (o) { return o.v === v; })) v = 'default';
    var was = scenario;
    scenario = v; B.setAttribute('data-scenario', v);
    var sel = $('#stateSelect'); if (sel) sel.value = v;
    var want = v === 'default' ? '' : '#state=' + v;
    if (location.hash !== want && (want || /^#state=/.test(location.hash))) { try { history.replaceState(null, '', location.pathname + location.search + want); } catch (e) { /* file:// */ } }
    if (v !== was && !quiet) subs.slice().forEach(function (f) { f(v); });
    statePill(v);
  };
  // A state can hold a dialog or a drawer open, and its cover can hide the State menu. This pill stays on top of
  // everything while a state shows, so a person can always go back to Default (Esc does the same)
  function statePill(v) {
    var p = $('#statePill');
    if (!p) {
      p = h('div', { id: 'statePill', 'data-chrome': true, role: 'status', hidden: true }, [h('span', { 'class': 'mk-sp-t' }),
        h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm', 'data-sp': 'back', text: 'Back to Default' })]);
      B.appendChild(p);
      p.addEventListener('click', function (e) { if (e.target.closest('[data-sp]')) V.setScenario('default'); });
    }
    var o = V.scenarioOptions().filter(function (x) { return x.v === v; })[0];
    p.querySelector('.mk-sp-t').textContent = 'Showing the state: ' + (o ? o.label : v);
    p.hidden = v === 'default';
  }
  D.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && scenario !== 'default' && !(e.target.closest && e.target.closest('input, textarea, [contenteditable]'))) V.setScenario('default');
  }, true);
  V.fillStates = function () {
    var sel = $('#stateSelect');
    sel.innerHTML = '';
    sel.appendChild(h('option', { value: 'default', text: 'Default' }));
    V.scenarioOptions().forEach(function (o) { sel.appendChild(h('option', { value: o.v, text: o.label })); });
    sel.disabled = sel.options.length < 2;
    V.setScenario(scenario);
  };

  /* ---------- Badges in the prototype ---------- */
  V.badgeInfo = function (k) {
    var f = V.fnModel(V.activeId(), k);
    return { name: f ? V.one(f.name) : '', open: f ? V.openFor(V.activeId(), k) : 0 };
  };
  var flipChecked = new WeakSet();
  function clipBox(el) {
    for (var p = el.parentElement; p && p !== B; p = p.parentElement) {
      if (getComputedStyle(p).overflowX !== 'visible' || p.classList.contains('proto-frame')) return p.getBoundingClientRect();
    }
    return null;
  }
  V.refreshBadges = function () {
    $$('#app .mk-badge').forEach(function (b) {
      var k = b.getAttribute('data-k'), i = V.badgeInfo(k);
      if (i.open) b.setAttribute('data-dot', ''); else b.removeAttribute('data-dot');
      b.setAttribute('aria-label', 'Function ' + k + (i.name ? ', ' + i.name : '') + '. Show in spec');
      if (!flipChecked.has(b) && b.parentElement && b.parentElement.classList.contains('mk-num') && b.offsetParent) {
        flipChecked.add(b);
        var r = b.getBoundingClientRect(), c = clipBox(b.parentElement);
        if (c && r.right > c.right + 0.5) b.setAttribute('data-flip', 'l');
        else if (c && r.left < c.left - 0.5) b.setAttribute('data-flip', 'r');
      }
    });
  };
  V.showBadgeTip = function (b) {
    var k = b.getAttribute('data-k'), i = V.badgeInfo(k), tip = $('#badgeTip');
    tip.innerHTML = '';
    tip.appendChild(D.createTextNode(k + '  ' + (i.name || 'Function ' + k) + '  '));
    tip.appendChild(h('span', { text: i.open ? i.open + ' open' : 'nothing open' }));
    tip.hidden = false;
    var r = b.getBoundingClientRect();
    tip.style.left = Math.max(8, Math.min(r.left + r.width / 2 - tip.offsetWidth / 2, innerWidth - tip.offsetWidth - 8)) + 'px';
    tip.style.top = (r.top - tip.offsetHeight - 6 < 4 ? r.bottom + 6 : r.top - tip.offsetHeight - 6) + 'px';
  };

  /* ---------- Decide tab ---------- */
  var dzList = [];
  V.point = function (i) { return dzList[+i] || null; };
  function dzButton(act, label, pri) { return h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm' + (pri ? ' mk-btn-pri' : ''), 'data-act': act, text: label }); }
  // The label of each value. Built again for each new model
  var lab = { model: null, map: {} };
  V.labelOf = function (id) {
    var m = V.M();
    if (lab.model !== m) lab = { model: m, map: store.labels(m) };
    return lab.map[id] || '';
  };
  // What a person decided, and the questions that the AI answered: a person must be able to find and check those
  function decided(layers) {
    return C.values(V.M()).filter(function (x) { return (x.v.state === 'done' || (x.v.isQ && x.v.state === 'text')) && x.v.id && layers.indexOf(x.layer === 'product' ? 'product' : x.screen) >= 0; })
      .map(function (x) { return { id: x.v.id, label: V.labelOf(x.v.id), text: x.v.text, by: x.v.by, at: x.v.at, ai: x.v.state !== 'done', basis: x.v.basis, proof: x.v.proof, other: x.v.aiAnswer && V.one(x.v.aiAnswer) !== V.one(x.v.text) ? x.v.aiAnswer : '' }; })
      .sort(function (a, b) { return b.ai - a.ai; });
  }
  function scopeComments() {
    var out = [];
    V.scope().forEach(function (id) {
      var L = V.layerOf(id);
      if (L) L.comments.forEach(function (c) { if (!c.resolved && (c.type === 'question' || c.type === 'change')) out.push(c); });
    });
    return out;
  }
  V.commentTarget = function (on) {
    if (V.valueOf(on)) return V.labelOf(on);
    var f = null;
    V.screens().forEach(function (sc) { sc.functions.forEach(function (fn) { if (fn.id === on) f = fn; }); });
    return f ? f.k + ' ' + V.one(f.name) : on;
  };
  function groupOf(p) {
    if (p.layer === 'product') return { key: 'product', label: 'Product', k: '', rank: 1e9 };
    if (p.layer === 'function') { var f = V.fnModel(p.screen, p.k); return { key: 'f' + p.k, label: f ? V.one(f.name) : 'Function ' + p.k, k: p.k, rank: 1 + (parseFloat(p.k) || 0) }; }
    return { key: 'screen', label: 'Screen', k: '', rank: 0 };
  }
  // The proof of an answer, for one quick look: the example as a small table with the suggested column marked, then the facts
  function proofNode(pf) {
    if (!pf) return null;
    var e = pf.example, box = h('div', { 'class': 'mk-pf' });
    var cell = function (tag) { return function (c, i) { return h(tag, { 'data-pick': e.head[i] && e.head[i].pick ? '' : null, text: c.text === undefined ? c : c.text }); }; };
    if (e) {
      box.appendChild(h('div', { 'class': 'mk-pf-h', text: 'Example' }));
      if (e.about) box.appendChild(h('p', { text: e.about }));
      if (e.head.length) box.appendChild(h('table', null, [h('thead', null, [h('tr', null, e.head.map(cell('th')))]), h('tbody', null, e.rows.map(function (r) { return h('tr', null, r.map(cell('td'))); }))]));
      if (e.so) box.appendChild(h('p', { 'class': 'mk-pf-so', text: e.so }));
      if (e.checked) box.appendChild(h('div', { 'class': 'mk-pf-c', text: 'Checked: ' + e.checked }));
    }
    if (pf.facts.length) {
      box.appendChild(h('div', { 'class': 'mk-pf-h', text: 'Proof' }));
      box.appendChild(h('ul', null, pf.facts.map(function (f) {
        var web = /^https?:\/\/([^\/]+)/.exec(f.where);
        return h('li', null, [h('b', { 'data-none': /^not proven/i.test(f.source) ? '' : null, text: f.source }), h('span', null, [f.says + ' ',
          web ? h('a', { href: f.where, target: '_blank', rel: 'noopener', text: web[1].replace(/^www\./, '') }) : f.where ? h('code', { text: f.where }) : null])]);
      })));
    }
    return box;
  }
  // The proof of a decided answer: one green button, the same for an answer of the AI and of a person
  function proofFold(p) {
    if (!p.proof) return null;
    var sm = h('summary', { html: V.icon('chevron') }), box = proofNode(p.proof);
    sm.appendChild(D.createTextNode('Show the proof'));
    if (p.other) box.insertBefore(h('p', { 'class': 'mk-pf-other', text: 'Your answer is different. This is the proof of the AI suggestion: ' + p.other }), box.firstChild);
    return h('details', { 'class': 'mk-pf-fold' }, [sm, box]);
  }
  function boxNode(mode, value) {
    var ta = h('textarea', { rows: '1', 'aria-label': mode === 'ask' ? 'Your question' : 'Your answer', placeholder: mode === 'ask' ? 'Your question for the author' : 'Your answer' });
    ta.value = value || '';
    return h('div', { 'class': 'mk-dz-box', 'data-mode': mode }, [ta]);
  }
  // Every change builds the Decide tab again. The open folds and the scroll place stay, so a person goes on where they were
  var folds = {};
  V.renderDecide = function () {
    var host = $('#decidePane'), LOCK = store.locked();
    var act = D.activeElement, items0 = $$('.mk-dz-item', host), keep = act && act.closest ? items0.indexOf(act.closest('.mk-dz-item')) : -1, focusIn = host.contains(act);
    var asks = V.asks(), assumes = V.assumes(), open = asks.concat(assumes), done = decided(V.scope()), cms = scopeComments(), active = V.screen();
    dzList = open;
    ['mk-dz-assume', 'mk-dz-done'].forEach(function (c) { var d = $('.' + c, host); if (d) folds[c] = d.open; });
    var top = host.scrollTop;
    host.innerHTML = '';
    var total = open.length + done.length;
    var bar = h('span', { 'class': 'mk-bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(total), 'aria-valuenow': String(done.length), 'aria-label': 'Decided' }, [h('span', { style: 'width:' + (total ? Math.round(done.length * 100 / total) : 100) + '%' })]);
    host.appendChild(h('div', { 'class': 'mk-dz-head' }, [
      h('div', { 'class': 'mk-dz-prog' }, [h('span', { text: done.length + ' of ' + total + ' decided' }), bar]),
      h('div', { 'class': 'mk-dz-sub', text: V.label(active) + (V.M().product ? ' and the product' : '') })]));
    var cf = LOCK ? null : carrySection();
    if (cf) host.appendChild(cf);
    // The top bar has every screen. Here, only the ones that still wait for a person
    var others = V.screens().filter(function (s) { return s !== active && V.asks([s.id]).length; });
    if (others.length) {
      var o = h('div', { 'class': 'mk-other' }, [h('span', { 'class': 'mk-need-i', html: V.icon('need') }), h('span', { text: 'Also on:' })]);
      others.forEach(function (s) { o.appendChild(h('button', { type: 'button', 'class': 'mk-link', 'data-act': 'menu', 'data-menu': s.id, text: V.label(s) + ' (' + V.asks([s.id]).length + ' more)' })); });
      host.appendChild(o);
    }
    host.appendChild(h('h2', { 'class': 'mk-dz-tier' }, [h('span', { 'class': 'mk-need-i', html: V.icon('need') }), 'Needs you', h('span', { 'class': 'mk-count', 'data-n': String(asks.length), text: String(asks.length) })]));
    if (!asks.length && !cms.length) host.appendChild(h('div', { 'class': 'mk-empty' }, [h('b', { text: 'Nothing needs you here' }), h('span', { text: assumes.length ? 'Look over the AI assumptions below, then Accept all.' : 'Read the Spec tab, comment on a function, or mark it as looking right.' })]));
    var groups = [], byKey = {};
    asks.forEach(function (p, i) { var g = groupOf(p); if (!byKey[g.key]) { byKey[g.key] = { g: g, items: [] }; groups.push(byKey[g.key]); } byKey[g.key].items.push(i); });
    groups.sort(function (a, b) { return a.g.rank - b.g.rank; });
    groups.forEach(function (gr) {
      var hd = h('h3', null, gr.g.k ? [h('span', { 'class': 'mk-pill', text: gr.g.k }), gr.g.label] : [gr.g.label]);
      hd.appendChild(h('span', { 'class': 'mk-count', text: String(gr.items.length) }));
      var sec = h('section', { 'class': 'mk-dz-grp', 'aria-label': gr.g.label }, [hd]);
      gr.items.forEach(function (i) {
        var p = open[i], sug = !!p.suggest;
        var item = h('div', { 'class': 'mk-dz-item', tabindex: '0', 'data-i': String(i), 'data-pid': p.id, 'data-kind': sug ? 'sug' : 'blank' }, [
          h('button', { type: 'button', 'class': 'mk-dz-q mk-dz-qn', 'data-act': 'show', title: 'Show in the spec' }, [h('span', { 'class': 'mk-need-i', html: V.icon('need') }), h('span', { text: V.one(p.label) })])]);
        if (sug) item.appendChild(h('div', { 'class': 'mk-dz-sug' }, [h('span', { 'class': 'mk-chip-sug', text: 'Suggested' }), p.suggest]));
        else item.appendChild(h('div', { 'class': 'mk-dz-none', text: 'No suggestion. Please answer.' }));
        if (p.basis) item.appendChild(h('div', { 'class': 'mk-dz-basis', text: 'Why: ' + p.basis }));
        if (p.proof) item.appendChild(proofNode(p.proof));
        if (!LOCK) {
          if (sug) { item.appendChild(h('div', { 'class': 'mk-dz-act' }, [dzButton('accept', 'Accept', true), dzButton('change', 'Change'), dzButton('ask', 'Ask')])); item.appendChild(h('div', { 'class': 'mk-dz-box', hidden: true })); }
          else { var bx = boxNode('answer', ''); item.appendChild(bx); bx.appendChild(h('div', { 'class': 'mk-dz-act' }, [dzButton('save', 'Save', true), dzButton('ask', 'Ask')])); }
        }
        sec.appendChild(item);
      });
      host.appendChild(sec);
    });
    if (cms.length) {
      var cs = h('section', { 'class': 'mk-dz-grp', 'aria-label': 'Questions and change requests' }, [h('h3', null, ['Questions and change requests', h('span', { 'class': 'mk-count', text: String(cms.length) })])]);
      cms.forEach(function (c) {
        var it = h('div', { 'class': 'mk-dz-item', tabindex: '0', 'data-kind': 'comment', 'data-cid': c.id, 'data-on': c.on }, [
          h('button', { type: 'button', 'class': 'mk-dz-q', 'data-act': 'cshow', text: c.text }),
          h('div', { 'class': 'mk-dz-basis', text: (c.by || 'Someone') + ', ' + c.type + ', on ' + V.commentTarget(c.on) + ', ' + V.when(c.at) })]);
        if (!LOCK) it.appendChild(h('div', { 'class': 'mk-dz-act' }, [dzButton('resolve', 'Mark resolved')]));
        cs.appendChild(it);
      });
      host.appendChild(cs);
    }
    if (assumes.length) host.appendChild(assumeSection(assumes, asks.length, LOCK));
    if (done.length) {
      var sm = h('summary', { html: V.icon('chevron') }); sm.appendChild(D.createTextNode('Decided (' + done.length + ')'));
      var det = h('details', { 'class': 'mk-dz-done', open: (folds['mk-dz-done'] === undefined ? done[0].ai : folds['mk-dz-done']) || null }, [sm]);
      done.forEach(function (p) {
        det.appendChild(h('div', { 'class': 'mk-dz-di' }, [h('span', { html: V.icon('check') }), h('div', null, [h('button', { type: 'button', 'class': 'mk-dz-q', 'data-act': 'dshow', 'data-id': p.id, title: 'Show in the spec', text: V.one(p.label) }), h('div', { 'class': 'mk-dz-di-v', text: p.text }),
          p.basis && (p.ai || (p.proof && !p.other)) ? h('div', { 'class': 'mk-dz-basis', text: 'Why: ' + p.basis }) : null, proofFold(p),
          h('div', { 'class': 'mk-dz-di-m' }, [p.ai ? h('span', { 'class': 'mk-chip-ai', text: 'AI' }) : null, p.ai ? ' Decided by the AI. Check it. To change it, click the question, then double-click the text' : 'Decided by ' + (p.by || 'a person') + (p.at ? ', ' + V.when(p.at) : '')])])]));
      });
      host.appendChild(det);
    }
    if (!LOCK && open.length) host.appendChild(h('div', { 'class': 'mk-hint', text: 'J and K move between points. A accepts a suggestion.' }));
    if (host.offsetParent) host.scrollTop = top;
    if (focusIn && keep >= 0) { var items = $$('.mk-dz-item', host), tgt = items[Math.min(keep, items.length - 1)]; if (tgt) tgt.focus(); }
  };
  // After a rebuild by the AI: what came over from the last version, and each place where the AI changed what a person decided
  function carrySection() {
    var s = store.carryState(), n = s.items.length;
    if (!n && !s.kept && !s.again.length) return null;
    var box = h('section', { 'class': 'mk-cf', 'aria-label': 'Your earlier decisions' }, [h('h2', { 'class': 'mk-dz-tier' }, ['Your earlier decisions', n ? h('span', { 'class': 'mk-count', text: String(n) }) : null])]);
    if (s.kept) box.appendChild(h('p', { text: 'The AI made this page again. ' + plural(s.kept, 'decision or comment', 'decisions and comments') + ' of your last version ' + (s.kept === 1 ? 'is' : 'are') + ' kept.' }));
    if (s.again.length) box.appendChild(h('p', { text: 'Changed after you marked "Looks right". Please look again: ' + s.again.map(V.commentTarget).join(', ') + '.' }));
    if (n) box.appendChild(h('p', { text: plural(n, 'place', 'places') + ' changed after you decided. Nothing is overwritten. Pick the text that stands.' }));
    s.items.forEach(function (i) {
      box.appendChild(h('div', { 'class': 'mk-cf-i', 'data-cf': i.id }, [
        i.gone ? h('b', { text: i.label }) : h('button', { type: 'button', 'class': 'mk-dz-q', 'data-act': 'dshow', 'data-id': i.id, title: 'Show in the spec', text: i.label }),
        h('div', null, [h('b', { text: 'You: ' }), i.mine]),
        h('div', null, [h('b', { text: 'Now: ' }), i.gone ? 'This place is not in the new version' : i.now || '(empty)']),
        h('div', { 'class': 'mk-dz-act' }, i.gone ? [dzButton('cf-seen', 'OK')] : [dzButton('cf-mine', 'Keep mine', true), dzButton('cf-new', 'Use the new text')])]));
    });
    if (s.kept || s.again.length) box.appendChild(h('div', { 'class': 'mk-dz-act', 'data-cf': '' }, [dzButton('cf-seen', 'Hide this message')]));
    return box;
  }
  // AI assumptions: folded, one block each, with Accept all. Each item keeps Accept, Change and Ask
  function assumeSection(list, base, LOCK) {
    var sm = h('summary', { html: V.icon('chevron') });
    sm.appendChild(D.createTextNode('AI assumptions (' + list.length + ')'));
    var det = h('details', { 'class': 'mk-dz-assume', open: folds['mk-dz-assume'] || null }, [sm]);
    det.appendChild(h('p', { 'class': 'mk-dz-sub', text: 'The AI chose these from the requirement, the source or the prototype. Each shows its reason. Accept all of them, or change the ones that are wrong.' }));
    if (!LOCK) det.appendChild(h('div', { 'class': 'mk-dz-act' }, [h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm mk-btn-pri', 'data-act': 'accept-all', text: 'Accept all ' + list.length })]));
    list.forEach(function (p, j) {
      var g = groupOf(p);
      var item = h('div', { 'class': 'mk-dz-item mk-dz-item-a', tabindex: '0', 'data-i': String(base + j), 'data-pid': p.id, 'data-kind': 'sug' }, [
        h('button', { type: 'button', 'class': 'mk-dz-q mk-dz-qn', 'data-act': 'show', title: 'Show in the spec' }, [h('span', { 'class': 'mk-dz-n', text: (j + 1) + '.' }), h('span', { text: V.one(p.label) })]),
        h('div', { 'class': 'mk-dz-basis', text: 'In: ' + g.label }),
        h('div', { 'class': 'mk-dz-sug' }, [h('span', { 'class': 'mk-chip-ai', text: 'AI' }), p.suggest])]);
      if (p.basis) item.appendChild(h('div', { 'class': 'mk-dz-basis', text: 'Why: ' + p.basis }));
      if (!LOCK) { item.appendChild(h('div', { 'class': 'mk-dz-act' }, [dzButton('accept', 'Accept'), dzButton('change', 'Change'), dzButton('ask', 'Ask')])); item.appendChild(h('div', { 'class': 'mk-dz-box', hidden: true })); }
      det.appendChild(item);
    });
    return det;
  }
  V.openBox = function (item, mode) {
    var p = V.point(item.getAttribute('data-i')), nb = boxNode(mode, mode === 'change' && p ? p.suggest : '');
    nb.appendChild(h('div', { 'class': 'mk-dz-act' }, [dzButton('save', mode === 'ask' ? 'Ask' : 'Save', true), dzButton('cancel', 'Cancel')]));
    var old = $('.mk-dz-box', item);
    if (old) old.replaceWith(nb); else item.appendChild(nb);
    var acts = $(':scope > .mk-dz-act', item); if (acts) acts.hidden = true;
    var ta = $('textarea', nb); ta.focus(); ta.select();
  };

  /* ---------- Build tab: the functions of the active screen, the criteria grouped by test level ---------- */
  function cbtn(act, label) { var b = h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm', 'data-act': act, html: V.icon('copy') }); b.appendChild(D.createTextNode(label)); return b; }
  V.renderBuild = function () {
    var host = $('#buildPane'), s = V.screen();
    host.innerHTML = '';
    if (!s) { host.appendChild(h('div', { 'class': 'mk-empty', text: 'The spec has no screen.' })); return; }
    var crit = C.criteria(V.M()).filter(function (c) { return c.screen === s.id; });
    host.appendChild(h('div', { 'class': 'mk-bd-top' }, [cbtn('code', 'Copy code'), cbtn('allac', 'Copy all criteria'), cbtn('menumd', 'Copy screen as Markdown')]));
    var st = V.scenarioOptions().map(function (o) { return o.label; });
    host.appendChild(h('div', { 'class': 'mk-bd-states', text: 'States in the prototype: Default' + (st.length ? ', ' + st.join(', ') : '') + '. Copy code gives the screen functions, their parts and mock data, with the import lines.' }));
    s.functions.forEach(function (f) {
      var blocked = V.openFor(s.id, f.k), comp = f.parts.filter(function (p) { return p.name === 'components'; })[0];
      var hd = h('div', { 'class': 'mk-bd-h' }, [h('span', { 'class': 'mk-pill', text: f.k }), h('b', { text: V.one(f.name) })]);
      if (blocked) hd.appendChild(h('span', { 'class': 'mk-bd-blk', text: 'Blocked by ' + plural(blocked, 'open decision', 'open decisions') }));
      var card = h('div', { 'class': 'mk-bd-fn', 'data-k': f.k }, [hd]);
      if (comp && comp.values[0] && comp.values[0].text) card.appendChild(h('div', { 'class': 'mk-bd-comp', text: 'Built with: ' + V.one(comp.values[0].text) }));
      // Build is for developers: what to build and what to copy. Where each check runs is in the Test tab
      var acs = crit.filter(function (c) { return c.k === f.k; }), n = {};
      acs.forEach(function (c) { n[c.level] = (n[c.level] || 0) + 1; });
      card.appendChild(h('div', { 'class': 'mk-bd-comp', text: acs.length ? 'Done when: ' + acs.length + ' checks (' + ['story', 'e2e', 'manual'].filter(function (l) { return n[l]; }).map(function (l) { return n[l] + ' ' + V.LEVEL[l].t; }).join(', ') + '). The Test tab shows where each one runs.' : 'No acceptance criteria yet.' }));
      card.appendChild(h('div', { 'class': 'mk-bd-act' }, [cbtn('fnac', 'Copy criteria'), cbtn('fnmd', 'Copy as Markdown')]));
      host.appendChild(card);
    });
  };

  /* ---------- The screen switch of the top bar: where you are, where it starts, which screen needs you ---------- */
  V.startId = B.getAttribute('data-active-menu');   // the screen that opens first. boot.js corrects it when the spec has no such screen
  V.renderScreens = function () {
    var nav = $('#screenNav'), list = V.screens(), now = V.activeId(), had = nav.contains(D.activeElement);
    nav.hidden = list.length < 2;
    nav.innerHTML = '';
    if (nav.hidden) return;
    var needs = function (s) { return store.locked() ? 0 : V.asks(V.decideScope(s.id)).length; }, prod = V.M().product ? V.asks(['product']).length : 0;
    nav.appendChild(h('span', { 'class': 'mk-sn-l', text: 'Screens' }));
    var row = h('div', { 'class': 'mk-sn-row' });
    list.forEach(function (s) {
      var n = needs(s), start = s.id === V.startId;
      row.appendChild(h('button', { type: 'button', 'class': 'mk-sn', 'data-menu': s.id, 'aria-current': s.id === now ? 'page' : null,
        title: (start ? 'Start screen. ' : '') + (s.id === now ? 'You are here. Click to go back to its first view' : 'Go to this screen') + (n ? '. ' + V.needText(n) + (prod ? ': ' + (n - prod) + ' on this screen, ' + prod + ' for the product' : '') : '') }, [
        start ? h('span', { 'class': 'mk-sn-home', role: 'img', 'aria-label': 'Start screen:', html: V.icon('home') }) : null,
        h('span', { text: V.label(s) }),
        n ? h('span', { 'class': 'mk-count', 'aria-label': V.needText(n), text: String(n) }) : null
      ].filter(Boolean)));
    });
    nav.appendChild(row);
    // Too many screens for the width: one list in place of the row, with the start screen one click away
    var all = h('div', { 'class': 'mk-sn-all' }, [
      h('button', { type: 'button', 'class': 'mk-ibtn', 'data-menu': V.startId, 'aria-label': 'Go to the start screen', title: 'Go to the start screen', html: V.icon('home') }),
      h('select', { 'aria-label': 'Screen' }, list.map(function (s) {
        var n = needs(s);
        return h('option', { value: s.id, text: V.label(s) + (s.id === V.startId ? ' (start)' : '') + (n ? ', ' + V.needText(n) : '') });
      }))]);
    nav.appendChild(all);
    $('select', all).value = now;
    V.fitScreens();
    if (had) { var f = nav.hasAttribute('data-fold') ? $('select', all) : $('[aria-current]', row); if (f) f.focus({ preventScroll: true }); }
  };
  V.fitScreens = function () {
    var nav = $('#screenNav'), row = $('.mk-sn-row', nav);
    if (nav.hidden || !row) return;
    nav.removeAttribute('data-fold');
    if (row.scrollWidth > row.clientWidth + 1) nav.setAttribute('data-fold', '');
  };

  /* ---------- Counts, top bar, first-run tip ---------- */
  V.refreshCounts = function () {
    var n = V.asks().length, allPts = C.openPoints(V.M()), all = allPts.filter(function (p) { return p.tier === 'ask'; }).length, assumed = allPts.length - all, lines = store.reviewLines().length;
    var c = $('#cntDecide'); c.textContent = String(n); c.setAttribute('data-n', String(n));
    $('#tabDecide').setAttribute('aria-label', 'Decide, ' + V.needText(n));
    var rc = $('#railCount'); rc.textContent = String(n); rc.setAttribute('data-n', String(n));
    $('#shareReviewSub').textContent = lines ? plural(lines, 'action', 'actions') + ' made in this browser' : 'Nothing to send yet';
    var ds = $('#shareDeliverSub');
    ds.textContent = all ? plural(all, 'decision is', 'decisions are') + ' still open' : assumed ? plural(assumed, 'AI assumption is', 'AI assumptions are') + ' not reviewed' : 'Read-only, for developers';
    if (all) ds.setAttribute('data-warn', ''); else ds.removeAttribute('data-warn');
    if (store.locked()) $('#deliverOpen').textContent = (all ? plural(all, 'decision is', 'decisions are') + ' still open. ' : '') + (assumed ? plural(assumed, 'AI assumption was', 'AI assumptions were') + ' not reviewed.' : '');
    V.renderScreens();
    $('#firstTipText').textContent = (V.screens().length > 1 ? 'Top: pick a screen. ' : '') + 'Left: the prototype. Right: its spec. Click a number to see its spec. New here? Click ? for the 3 checks. ' +
      (n ? plural(n, 'decision waits', 'decisions wait') + ' for you in Decide.' : 'Nothing waits for you in Decide.');
    var s = V.one((V.M().product && V.M().product.status) || 'Draft');
    $('#tbStatusText').textContent = s; $('#tbStatus').setAttribute('data-s', C.slug(s));
    var name = V.one(B.getAttribute('data-module') || D.title);
    if ($('#tbName').textContent !== name) { $('#tbName').textContent = name; $('#tbName').title = name; V.fitScreens(); }
  };
  V.refresh = function () {
    V.decorate();
    V.renderDecide();
    if ($('#specAside').getAttribute('data-tab') === 'build') V.renderBuild();
    if ($('#specAside').getAttribute('data-tab') === 'test') V.renderTest();
    V.refreshCounts();
    V.refreshBadges();
    if (V.renderFnBar) V.renderFnBar();
  };

  window.MeerkatShell = window.MeerkatShell || {};
  window.MeerkatShell.view = V;
})(window.MeerkatCore, window.MeerkatShell.store);
