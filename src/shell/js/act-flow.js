/* act-flow.js. Layer: act. It may call the view and the store. It plays the flow of a criterion in the prototype:
   each step shows its words, draws a box over its target, and then clicks, types or checks the text.
   The flows come from src/flows.json, which assemble.js puts into the page as #meerkatFlows.
   check-flows.mjs plays every flow in headless Edge and reports PASS or FAIL for each criterion. */
(function (C, store, V) {
  'use strict';
  var D = document, B = D.body, $ = V.$, $$ = V.$$, h = V.h;
  var F = {};
  var cache = null, results = {}, playing = null, stopAsked = false;

  F.flows = function () {
    if (cache) return cache;
    var tag = D.getElementById('meerkatFlows');
    try { cache = tag ? JSON.parse(tag.textContent || '{}') : {}; } catch (e) { cache = {}; }
    return cache;
  };
  F.results = function () { return results; };
  var VERBS = ['click', 'type', 'choose', 'see', 'gone', 'state', 'reveal', 'home'];
  function verbOf(s) { return VERBS.filter(function (v) { return s && s[v] !== undefined; })[0] || ''; }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function waitFor(get, ms) {
    var t0 = Date.now();
    return new Promise(function (done) { (function tick() { var v = get(); if (v || Date.now() - t0 > ms) done(v || null); else setTimeout(tick, 80); })(); });
  }

  // The target of a click: a match inside an open dialog first, then a control (a button, a tab, a link) before plain text
  var CLICKABLE = 'button,a,[role="button"],[role="tab"],[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"],[role="option"],[role="checkbox"],[role="radio"],label,th,[role="columnheader"]';
  // The target of a click, in this order: a match in an open dialog or menu, a match in the area of the function
  // that the criterion belongs to, a control (a button, a tab, a link, a menu item) before plain text, then page order
  // Sorts matches: one in an open dialog or menu first, then one in the area of the function, then a control before plain text
  function ranked(hits, k) {
    var layers = $$('[role="dialog"],[aria-modal="true"],[role="menu"],[role="listbox"]').filter(function (d) { return !d.closest('[data-chrome]') && d.getBoundingClientRect().width > 0; });
    var top = layers[layers.length - 1], area = k ? V.scopeOf(k) : null;
    var rank = function (el) { return (top && top.contains(el) ? 0 : 4) + (area && area.contains(el) ? 0 : 2) + (el.closest(CLICKABLE) ? 0 : 1); };
    return hits.slice().sort(function (a, b) { return rank(a) - rank(b); });
  }
  function clickTarget(label, k) {
    var hits = ranked(V.findLabel(label), k);
    if (!hits.length) return null;
    var el = hits[0].closest(CLICKABLE) || hits[0];
    // A label of a select: the click goes to its select
    if (el.tagName === 'LABEL') { var sel = selectFor(el); if (sel) return sel; }
    return el;
  }
  // The select of a field: a combobox of a design system, or a native select, near the label
  function selectFor(el) {
    for (var p = el, i = 0; p && i < 4; p = p.parentElement, i++) {
      var c = p.querySelector && p.querySelector('[role="combobox"],[aria-haspopup="listbox"],select');
      if (c && c.getBoundingClientRect().width > 0) return c;
    }
    return null;
  }
  // A combobox of a design system often opens on the mouse press, not on the click. A flow presses it like a person
  // A button opens on its click. A combobox that is not a button (a Material select) opens on the mouse press.
  // When the press opens no visible list, the click follows, so either kind of select works
  function visibleList() { return $$('[role="listbox"],[role="menu"]').some(function (l) { return !l.closest('[data-chrome]') && l.getBoundingClientRect().width > 0; }); }
  function press(el) {
    if (el.getAttribute('role') === 'combobox' && !/^(INPUT|BUTTON|SELECT)$/.test(el.tagName)) {
      ['pointerdown', 'mousedown', 'pointerup', 'mouseup'].forEach(function (t) {
        var E = t.indexOf('pointer') === 0 && window.PointerEvent ? PointerEvent : MouseEvent;
        el.dispatchEvent(new E(t, { bubbles: true, cancelable: true, button: 0, buttons: t.indexOf('down') > 0 ? 1 : 0 }));
      });
      return sleep(150).then(function () { if (!visibleList()) el.click(); });
    }
    el.click();
    return Promise.resolve();
  }
  function setValue(el, v) {
    var proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    var set = Object.getOwnPropertyDescriptor(proto, 'value').set;
    el.focus();
    set.call(el, String(v));
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /* ---------- The caption bar of the player ---------- */
  function bar() {
    var b = $('#flowBar');
    if (!b) {
      b = h('div', { id: 'flowBar', 'data-chrome': true, role: 'status', 'aria-live': 'polite', hidden: true }, [
        h('span', { 'class': 'mk-flow-id' }), h('span', { 'class': 'mk-flow-say' }),
        h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm', 'data-flow': 'stop', text: 'Stop' })]);
      B.appendChild(b);
      b.addEventListener('click', function (e) { if (e.target.closest('[data-flow="stop"]')) { if (playing) stopAsked = true; else b.hidden = true; } });
    }
    var w = $('#protoWrap').getBoundingClientRect();
    b.style.left = (w.left + 16) + 'px'; b.style.maxWidth = Math.max(280, w.width - 32) + 'px';
    return b;
  }
  function say(id, text, kind) {
    var b = bar();
    b.querySelector('.mk-flow-id').textContent = id;
    b.querySelector('.mk-flow-say').textContent = text;
    b.setAttribute('data-kind', kind || 'run');
    b.querySelector('[data-flow="stop"]').textContent = kind === 'run' ? 'Stop' : 'Close';
    b.hidden = false;
  }
  function markStep(ac, i) {
    $$('.mk-flow-steps[data-flow-ac="' + V.cssq(ac) + '"] li').forEach(function (li, n) { if (n === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
  }

  /* ---------- Play ---------- */
  // Plays the flow of criterion ac. opts.fast: short pauses (check-flows.mjs). Resolves { ok, step, msg }.
  F.play = function (ac, opts) {
    opts = opts || {};
    var steps = F.flows()[ac];
    if (!steps || !steps.length) return Promise.resolve({ ok: false, step: 0, msg: 'no flow' });
    if (playing) return Promise.resolve({ ok: false, step: 0, msg: 'another flow is playing' });
    playing = ac; stopAsked = false;
    var crit = C.criteria(V.M()).filter(function (c) { return c.ac === ac; })[0];
    var look = opts.fast ? 60 : 650, after = opts.fast ? 200 : 550, n = steps.length;
    // How long a step waits for its target. A headless run on a busy machine needs longer, and a wait costs nothing when the target is there
    var patience = opts.fast ? 5000 : 2500;
    var start = Promise.resolve();
    // Start from the first view of the right screen, in the default state
    if (crit && crit.screen !== V.activeId() && window.meerkatSwitchMenu) start = start.then(function () { window.meerkatSwitchMenu(crit.screen); return sleep(300); });
    // Each flow starts from a fresh prototype, so an earlier flow cannot change its result
    start = start.then(function () {
      if (V.scenario() !== 'default') V.setScenario('default');
      if (window.MeerkatShell.remount) window.MeerkatShell.remount(); else V.goHome();
      V.hideHighlight();
      return sleep(opts.fast ? 400 : 500);
    });
    var i = 0;
    var fail = function (msg) { return { ok: false, step: i + 1, msg: msg }; };
    var run = function () {
      if (stopAsked) return fail('stopped');
      if (i >= n) return { ok: true, step: n, msg: '' };
      var s = steps[i], verb = verbOf(s), words = 'Step ' + (i + 1) + ' of ' + n + ': ' + (s.say || verb + ' ' + (s[verb] || ''));
      say(ac, words, 'run'); markStep(ac, i);
      var go;
      if (verb === 'click') {
        go = waitFor(function () { return clickTarget(s.click, crit && crit.k); }, patience).then(function (el) {
          if (!el) return fail('could not find "' + s.click + '" to click');
          if (!V.inView(el)) el.scrollIntoView({ block: 'center', inline: 'center' });
          // A dialog or a drawer may still move in. Let it settle, then draw the box where the target is
          return sleep(opts.fast ? 0 : 250).then(function () { V.boxEl(el, s.click); return sleep(look); }).then(function () { return press(el); }).then(function () { return sleep(after); });
        });
      } else if (verb === 'choose') {
        // Pick a value in a select: open it, then click the option. A native select gets its value set
        go = waitFor(function () { var hit = V.findLabel(s.choose)[0]; return hit ? (hit.matches('select,[role="combobox"],[aria-haspopup="listbox"]') ? hit : selectFor(hit)) : null; }, patience).then(function (el) {
          if (!el) return fail('could not find the select "' + s.choose + '"');
          if (s.option === undefined) return fail('"choose" needs an "option"');
          V.boxEl(el, s.choose);
          if (el.tagName === 'SELECT') {
            var o = Array.prototype.filter.call(el.options, function (x) { return V.one(x.textContent) === V.one(s.option); })[0];
            if (!o) return fail('the select "' + s.choose + '" has no option "' + s.option + '"');
            return sleep(look).then(function () { setValue(el, o.value); return sleep(after); });
          }
          // Wait for the option list to open, then look for the option only in it: the same word can also be on the page
          var listOf = function () { return $$('[role="listbox"],[role="menu"]').filter(function (l) { return !l.closest('[data-chrome]') && l.getBoundingClientRect().width > 0; }).pop() || null; };
          var optIn = function () {
            var list = listOf();
            if (!list) return null;
            var hit = V.findLabel(s.option).filter(function (x) { return list.contains(x); })[0];
            return hit ? (hit.closest('[role="option"],[role="menuitem"],li') || hit) : null;
          };
          return sleep(look).then(function () { return press(el); }).then(function () { return waitFor(optIn, patience); }).then(function (opt) {
            if (!opt) return fail('the select "' + s.choose + '" shows no option "' + s.option + '"');
            V.boxEl(opt, s.option);
            return sleep(look).then(function () { opt.click(); return sleep(after); });
          });
        });
      } else if (verb === 'type') {
        // The field of a type step is found like the target of a click: an open dialog first, then the area of the function
        go = waitFor(function () { var hits = ranked(V.findLabel(s.type), crit && crit.k); for (var i = 0; i < hits.length; i++) { var c = V.controlFor(hits[i]); if (c) return c; } return null; }, patience).then(function (el) {
          if (!el) return fail('could not find the field "' + s.type + '"');
          V.boxEl(el, s.type);
          return sleep(look).then(function () { setValue(el, s.value); return sleep(after); });
        });
      } else if (verb === 'see') {
        go = waitFor(function () { return V.findText(s.see); }, patience).then(function (el) {
          if (!el) return fail('"' + s.see + '" did not show');
          V.boxEl(el, 'Shows: ' + s.see);
          return sleep(look + after);
        });
      } else if (verb === 'gone') {
        go = waitFor(function () { return !V.findText(s.gone); }, patience).then(function (ok) {
          if (!ok) return fail('"' + s.gone + '" is still there');
          V.hideHighlight();
          return sleep(after);
        });
      } else if (verb === 'state') { V.setScenario(String(s.state)); go = sleep(after); }
      else if (verb === 'reveal') { go = V.reveal(String(s.reveal), { quiet: true }).then(function (r) { return r.ok ? sleep(after) : fail('function ' + s.reveal + ' could not be shown'); }); }
      else if (verb === 'home') { V.goHome(); go = sleep(after); }
      else go = Promise.resolve(fail('the step has no known action'));
      return go.then(function (r) { if (r && r.ok === false) return r; i++; return run(); });
    };
    return start.then(run).then(function (r) {
      playing = null; results[ac] = r; markStep(ac, -1);
      if (r.ok) { say(ac, 'Passed: all ' + n + ' steps work', 'pass'); setTimeout(V.hideHighlight, 900); }
      else say(ac, r.msg === 'stopped' ? 'Stopped at step ' + r.step : 'Failed at step ' + r.step + ': ' + r.msg, r.msg === 'stopped' ? 'stop' : 'fail');
      paintResults();
      return r;
    });
  };
  // Plays each flow in turn (all of them, or those of one function). Resolves { <ac>: result }.
  F.playAll = function (opts, filter) {
    var ids = Object.keys(F.flows()).filter(function (id) { return Array.isArray(F.flows()[id]) && (!filter || filter(id)); }), out = {}, i = 0;
    var next = function () {
      if (i >= ids.length) { V.goHome(); return Promise.resolve(out); }
      var id = ids[i++];
      return F.play(id, opts).then(function (r) { out[id] = r; return r.msg === 'stopped' ? out : next(); });
    };
    return next();
  };
  F.runAll = function () { return F.playAll({ fast: true }); };

  /* ---------- The steps and the Play buttons beside each criterion ---------- */
  function resultMark(ac) {
    var r = results[ac];
    return r ? h('span', { 'class': 'mk-flow-res', 'data-ok': r.ok ? '1' : '0', title: r.ok ? 'Passed when played' : 'Failed at step ' + r.step + ': ' + r.msg, text: r.ok ? 'Passed' : 'Failed' }) : null;
  }
  function playBtn(ac) { return h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm mk-play', 'data-play': ac, title: 'Play this check in the prototype', 'aria-label': 'Play ' + ac, text: 'Play' }); }
  function decorateSpec() {
    var flows = F.flows();
    var byAc = {};
    C.criteria(V.M()).forEach(function (c) { byAc[c.ac] = c; });
    $$('#specBody section[data-layer="function"] > ol[data-part="criteria"] > li[data-ac]').forEach(function (li) {
      var ac = li.getAttribute('data-ac'), steps = flows[ac];
      if (li.hasAttribute('contenteditable')) return;
      // A check with no flow says why: skipped with a reason, E2E, a person, or not written yet
      if (!Array.isArray(steps)) {
        var c = byAc[ac], st = c ? V.checkStatus(c, flows) : null;
        if (st && st.kind !== 'open') li.appendChild(h('div', { 'data-ui': true, 'class': 'mk-ck-st', 'data-kind': st.kind, text: st.text }));
        return;
      }
      var row = h('div', { 'data-ui': true, 'class': 'mk-flow-row' }, [playBtn(ac), resultMark(ac)]);
      var ol = h('ol', { 'class': 'mk-flow-steps', 'data-flow-ac': ac });
      steps.forEach(function (s) { var v = verbOf(s); ol.appendChild(h('li', { text: s.say || v + ' ' + s[v] })); });
      row.appendChild(ol);
      li.appendChild(row);
    });
    $$('#specBody section[data-layer="function"][data-ui-open]').forEach(function (fn) {
      var k = fn.getAttribute('data-k'), mine = Object.keys(flows).filter(function (id) { return fn.querySelector('li[data-ac="' + V.cssq(id) + '"]'); });
      var fb = $(':scope > .mk-fn-bar', fn);
      if (mine.length && fb) fb.insertBefore(h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm mk-play', 'data-play-fn': k, text: 'Play all ' + mine.length }), fb.firstChild);
    });
  }
  // The Test tab: a Play button and the last result in the status slot of each check that has a flow
  function decorateTest() {
    var flows = F.flows();
    $$('#testPane .mk-tt-row[data-ac]').forEach(function (row) {
      var ac = row.getAttribute('data-ac'), slot = row.querySelector('.mk-tt-st');
      if (!Array.isArray(flows[ac]) || !slot) return;
      slot.classList.add('mk-flow-row');
      slot.appendChild(playBtn(ac));
      var m = resultMark(ac); if (m) slot.appendChild(m);
    });
  }
  function paintResults() {
    $$('.mk-flow-row').forEach(function (row) {
      var b = row.querySelector('[data-play]'), old = row.querySelector('.mk-flow-res');
      if (!b) return;
      var m = resultMark(b.getAttribute('data-play'));
      if (old) old.remove();
      if (m) b.parentNode.insertBefore(m, b.nextSibling);
    });
  }
  // The view draws the spec and the Build tab. These hooks add the flow parts after each draw
  var drawSpec = V.decorate, drawTest = V.renderTest;
  V.decorate = function () { drawSpec.apply(this, arguments); decorateSpec(); };
  V.renderTest = function () { drawTest.apply(this, arguments); decorateTest(); };

  F.bind = function () {
    D.addEventListener('click', function (e) {
      var p = e.target.closest && e.target.closest('[data-play],[data-play-fn],[data-play-screen]');
      if (!p || !p.closest('#specAside')) return;
      e.preventDefault(); e.stopPropagation();
      if (p.hasAttribute('data-play')) F.play(p.getAttribute('data-play'));
      else if (p.hasAttribute('data-play-screen')) { var scr = p.getAttribute('data-play-screen'); F.playAll({}, function (id) { return id.indexOf(scr + '-') === 0; }); }
      else { var k = p.getAttribute('data-play-fn'), sid = V.activeId(); F.playAll({}, function (id) { return id.indexOf(sid + '-' + k + '.') === 0; }); }
    }, true);
  };

  window.MeerkatShell.flow = F;
})(window.MeerkatCore, window.MeerkatShell.store, window.MeerkatShell.view);
