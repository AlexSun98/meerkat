/* view-reveal.js. Layer: view. It may call only the core (MeerkatCore), the store and the other view files.
   It finds the number of each function in the prototype and brings it into view: the function bar above the prototype,
   the reveal steps that the prototype code gives with useReveal(), and the reach check that check-design.mjs runs. */
(function (C, store, V) {
  'use strict';
  var D = document, B = D.body, $ = V.$, $$ = V.$$, h = V.h;

  /* ---------- Reveal steps of the prototype ---------- */
  // useReveal({ 3: () => setOpen(rows[0]), home: () => setOpen(null) }) registers a getter of this map.
  // A step makes function k show. "home" goes back to the first view. It serves each function that has no step of its own.
  var getters = [];
  // React registers the steps after its first paint, so the bar is drawn again each time a step comes or goes
  V.registerReveal = function (get) {
    getters.push(get);
    V.queueFnBar();
    return function () { getters = getters.filter(function (g) { return g !== get; }); V.queueFnBar(); };
  };
  function stepFor(k) {
    var own = null, home = null;
    for (var i = getters.length - 1; i >= 0; i--) {
      var m = getters[i]() || {};
      if (!own && typeof m[k] === 'function') own = m[k];
      if (!home && typeof m.home === 'function') home = m.home;
    }
    return own ? { fn: own, kind: 'step' } : home ? { fn: home, kind: 'home' } : null;
  }

  /* ---------- Where a badge is ---------- */
  // A badge counts only when it shows and, for <Numbered>, when the element that it marks shows too.
  function shows(el) {
    if (!el || !el.isConnected) return false;
    var r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && !el.closest('[aria-hidden="true"],[hidden]');
  }
  function anchorOf(b) { return b.parentElement && b.parentElement.classList.contains('mk-num') ? b.parentElement : b; }
  function marks(b) {
    var a = anchorOf(b);
    if (a === b) return true;
    for (var c = a.firstElementChild; c; c = c.nextElementSibling) if (c !== b && shows(c)) return true;
    return false;
  }
  // The badges of function k that a person can reach. A badge in a portal (a menu, a dialog) is outside #app, so search the body
  function badgesOf(k) {
    return $$('.mk-badge[data-k="' + V.cssq(k) + '"]').filter(function (b) { return !b.closest('[data-chrome]') && shows(b) && marks(b); });
  }
  function inView(el) {
    var r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return false;
    for (var p = el.parentElement; p && p !== B; p = p.parentElement) {
      var cs = getComputedStyle(p);
      if (cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
      var c = p.getBoundingClientRect();
      if (r.right < c.left + 4 || r.left > c.right - 4 || r.bottom < c.top + 4 || r.top > c.bottom - 4) return false;
    }
    return true;
  }
  // here: in view now. off: on the screen, scrolled out of view. step: a reveal step brings it. none: no way found.
  V.whereIs = function (k) {
    k = String(k);
    var bs = badgesOf(k);
    if (bs.some(inView)) return 'here';
    if (bs.length) return 'off';
    return stepFor(k) ? 'step' : 'none';
  };

  /* ---------- Reveal ---------- */
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function bring(b) {
    var a = anchorOf(b);
    if (!inView(b)) a.scrollIntoView({ block: 'center', inline: 'center', behavior: reduced ? 'auto' : 'smooth' });
    V.flashEl(a);
    b.removeAttribute('data-mk-pulse'); void b.offsetWidth; b.setAttribute('data-mk-pulse', '');
    setTimeout(function () { b.removeAttribute('data-mk-pulse'); }, 1300);
  }
  function waitFor(get, ms) {
    var t0 = Date.now();
    return new Promise(function (done) {
      (function tick() { var v = get(); if (v || Date.now() - t0 > ms) done(v || null); else setTimeout(tick, 60); })();
    });
  }
  var current = '';
  // Brings function k into view in the prototype. It never changes the spec.
  // Resolves { ok, how }: how is "here", "scrolled", "step", "home" or "none".
  V.reveal = function (k, opts) {
    k = String(k); opts = opts || {};
    current = k;
    var first = badgesOf(k);
    if (first.length) {
      var b0 = first.filter(inView)[0] || first[0], was = inView(b0);
      bring(b0); V.refreshFnBar();
      return Promise.resolve({ ok: true, how: was ? 'here' : 'scrolled' });
    }
    var st = stepFor(k);
    var miss = function () {
      if (!opts.quiet) V.toast('Function ' + k + ' has no number on this view. Its Interaction part says how to get there.');
      V.refreshFnBar();
      return { ok: false, how: 'none' };
    };
    if (!st) return Promise.resolve(miss());
    try { st.fn(); } catch (e) { return Promise.resolve(miss()); }
    return waitFor(function () { return badgesOf(k)[0]; }, opts.wait || 1500).then(function (b) {
      if (!b) return miss();
      bring(b); V.refreshFnBar();
      return { ok: true, how: st.kind };
    });
  };
  // Reveal function k, and open its card in the Spec tab. The function bar and the spec cards use it.
  V.focusFunction = function (k, opts) {
    V.showFunction(k, { noProto: true });
    return V.reveal(k, opts);
  };

  // The reach check: can a person get to the number of each function of a screen? check-design.mjs runs it.
  V.reachAll = function (screenId) {
    var sid = screenId || V.activeId();
    var go = sid !== V.activeId() && window.meerkatSwitchMenu ? (window.meerkatSwitchMenu(sid), new Promise(function (r) { setTimeout(r, 400); })) : Promise.resolve();
    return go.then(function () {
      var fns = fnList(sid), out = [];
      var i = 0;
      return (function next() {
        if (i >= fns.length) return out;
        var f = fns[i++];
        return V.reveal(f.k, { quiet: true, wait: 1200 }).then(function (r) { out.push({ k: f.k, name: f.name, ok: r.ok, how: r.how }); return next(); });
      })();
    }).then(function (out) {
      var home = stepFor('__none__');
      if (home && home.kind === 'home') { try { home.fn(); } catch (e) { /* the prototype */ } }
      return out;
    });
  };

  /* ---------- The function bar ---------- */
  function fnList(sid) {
    var s = (V.M().screens || []).filter(function (x) { return x.id === sid; })[0];
    return s ? s.functions.map(function (f) { return { k: String(f.k), name: V.one(f.name) || 'Function ' + f.k }; }) : [];
  }
  var TIP = { here: 'In view. Click to show it and its spec', off: 'On this view, scrolled out. Click to scroll to it',
    step: 'Shows after a step. Click to go there', none: 'No number and no reveal step. Read its Interaction part' };
  V.renderFnBar = function () {
    var bar = $('#fnBar');
    if (!bar) return;
    var list = fnList(V.activeId());
    bar.hidden = !list.length;
    bar.innerHTML = '';
    if (!list.length) return;
    bar.appendChild(h('span', { 'class': 'mk-fb-lbl', text: 'Functions' }));
    var row = h('div', { 'class': 'mk-fb-row', role: 'toolbar', 'aria-label': 'Functions of this screen' });
    list.forEach(function (f) {
      var open = V.openFor(V.activeId(), f.k);
      row.appendChild(h('button', { type: 'button', 'class': 'mk-fchip', 'data-k': f.k, 'data-dot': open ? '' : null }, [
        h('span', { 'class': 'mk-fchip-n', text: f.k }), h('span', { 'class': 'mk-fchip-t', text: f.name })
      ]));
    });
    bar.appendChild(row);
    bar.appendChild(h('span', { 'class': 'mk-fb-nav' }, [
      h('button', { type: 'button', 'class': 'mk-ibtn mk-ibtn-sm', 'data-fb': 'prev', 'aria-label': 'Previous function ([)', title: 'Previous function ([)', html: V.icon('back') }),
      h('button', { type: 'button', 'class': 'mk-ibtn mk-ibtn-sm', 'data-fb': 'next', 'aria-label': 'Next function (])', title: 'Next function (])', html: V.icon('chevron') })
    ]));
    V.refreshFnBar();
  };
  V.refreshFnBar = function () {
    $$('#fnBar .mk-fchip').forEach(function (c) {
      var k = c.getAttribute('data-k'), w = V.whereIs(k), name = c.querySelector('.mk-fchip-t').textContent;
      c.setAttribute('data-where', w);
      c.setAttribute('aria-label', 'Function ' + k + ', ' + name + '. ' + TIP[w]);
      c.title = TIP[w];
      if (k === current) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current');
    });
  };
  V.stepFunction = function (dir) {
    var list = fnList(V.activeId());
    if (!list.length) return;
    var i = list.map(function (f) { return f.k; }).indexOf(current);
    var n = list[(i < 0 ? (dir > 0 ? 0 : list.length - 1) : (i + dir + list.length) % list.length)];
    V.focusFunction(n.k);
  };

  /* ---------- Highlight: show in the prototype the thing that a spec row names ---------- */
  // A row of a columns, fields or "what it shows" table names a column, a field or a value by its label.
  // The page finds that label in the prototype (in the area of the function first) and draws a box over it.
  function norm(s) { return String(s || '').replace(/[*:]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase(); }
  function ownText(el) { var t = ''; for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3) t += n.nodeValue; return t; }
  function protoRoots() {
    var roots = [D.getElementById('app')];
    Array.prototype.forEach.call(B.children, function (c) {
      if (c.id !== 'pageRoot' && !c.hasAttribute('data-chrome') && !/^(SCRIPT|STYLE|TEMPLATE|LINK)$/.test(c.tagName)) roots.push(c);
    });
    return roots.filter(Boolean);
  }
  // li: a menu item or an option of a design system is often a plain li with its text in it
  var SEL = 'th,[role="columnheader"],label,legend,button,[role="tab"],h1,h2,h3,h4,h5,h6,dt,dd,span,p,div,td,a,strong,li';
  function findLabel(key, roots) {
    var want = norm(key), out = [];
    if (!want) return out;
    roots.forEach(function (r) {
      Array.prototype.forEach.call(r.querySelectorAll(SEL + ',input,textarea'), function (el) {
        if (el.closest('[data-chrome]') || el.closest('.mk-badge')) return;
        var hit = norm(ownText(el)) === want || norm(el.getAttribute('aria-label')) === want || norm(el.getAttribute('placeholder')) === want ||
          (el.children.length <= 2 && norm(el.textContent) === want);
        if (hit && shows(el)) out.push(el);
      });
    });
    // The innermost match only, then up to its column header or its form field
    out = out.filter(function (el) { return !out.some(function (o) { return o !== el && el.contains(o); }); });
    return out.map(function (el) { return el.closest('th,[role="columnheader"]') || el; });
  }
  // The box of a match: a whole column for a column header, the label and its control for a field
  function areaOf(el) {
    var els = [el];
    if (el.tagName === 'TH') {
      var t = el.closest('table'), i = el.cellIndex;
      if (t) Array.prototype.forEach.call(t.rows, function (r) { if (r.cells[i] && r.cells[i] !== el && shows(r.cells[i])) els.push(r.cells[i]); });
    } else if (el.getAttribute('role') === 'columnheader') {
      var row = el.parentElement, idx = Array.prototype.indexOf.call(row.children, el), grid = el.closest('[role="table"],[role="grid"],[role="treegrid"]');
      if (grid) Array.prototype.forEach.call(grid.querySelectorAll('[role="row"]'), function (r) { var c = r.children[idx]; if (c && c !== el && shows(c)) els.push(c); });
    } else {
      var ctl = (el.htmlFor && D.getElementById(el.htmlFor)) || (el.parentElement && el.parentElement.querySelector('input,select,textarea,[role="combobox"],[role="textbox"]')) ||
        (el.parentElement && el.parentElement.parentElement && el.parentElement.parentElement.querySelector('input,select,textarea,[role="combobox"],[role="textbox"]'));
      if (ctl && shows(ctl)) els.push(ctl);
    }
    // Only the part that the scroll boxes show
    var clip = null;
    for (var p = el.parentElement; p && p !== B; p = p.parentElement) {
      var cs = getComputedStyle(p);
      if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') { var c = p.getBoundingClientRect(); clip = clip ? { l: Math.max(clip.l, c.left), t: Math.max(clip.t, c.top), r: Math.min(clip.r, c.right), b: Math.min(clip.b, c.bottom) } : { l: c.left, t: c.top, r: c.right, b: c.bottom }; }
    }
    var box = null;
    els.forEach(function (x) { var r = x.getBoundingClientRect(); box = box ? { l: Math.min(box.l, r.left), t: Math.min(box.t, r.top), r: Math.max(box.r, r.right), b: Math.max(box.b, r.bottom) } : { l: r.left, t: r.top, r: r.right, b: r.bottom }; });
    if (box && clip) box = { l: Math.max(box.l, clip.l), t: Math.max(box.t, clip.t), r: Math.min(box.r, clip.r), b: Math.min(box.b, clip.b) };
    return box && box.r > box.l && box.b > box.t ? box : null;
  }
  var hlTimer = 0;
  function drawBox(box, label) {
    var hb = $('#hlBox');
    if (!hb) { hb = h('div', { id: 'hlBox', 'data-chrome': true, 'aria-hidden': 'true' }, [h('span', { 'class': 'mk-hl-tag' })]); B.appendChild(hb); }
    hb.style.left = (box.l - 3) + 'px'; hb.style.top = (box.t - 3) + 'px';
    hb.style.width = (box.r - box.l + 6) + 'px'; hb.style.height = (box.b - box.t + 6) + 'px';
    hb.firstChild.textContent = label;
    hb.hidden = false;
  }
  V.hideHighlight = function () { clearTimeout(hlTimer); var hb = $('#hlBox'); if (hb) hb.hidden = true; };
  function scopeOf(k) { var b = badgesOf(k)[0]; if (!b) return null; var a = anchorOf(b); return a === b ? null : a; }
  V.scopeOf = scopeOf;
  // Highlights the label "key" of function k. A click also scrolls to it, and runs the reveal step when it is not on the screen.
  V.highlight = function (k, key, opts) {
    opts = opts || {};
    clearTimeout(hlTimer);
    var find = function () {
      var sc = scopeOf(k), hits = sc ? findLabel(key, [sc]) : [];
      return hits.length ? hits : findLabel(key, protoRoots());
    };
    var show = function (el) {
      if (opts.click && !inView(el)) el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'auto' });
      var box = areaOf(el);
      if (!box) return false;
      drawBox(box, key);
      if (opts.click) hlTimer = setTimeout(V.hideHighlight, 2200);
      return true;
    };
    var hits = find();
    if (hits.length) return Promise.resolve(show(hits[0]));
    if (!opts.click) return Promise.resolve(false);
    return V.reveal(k, { quiet: true }).then(function () {
      return waitFor(function () { return find()[0]; }, 1200).then(function (el) {
        if (el && show(el)) return true;
        V.toast('"' + key + '" is not on the screen yet. "How it works" says how to get there.');
        return false;
      });
    });
  };
  // For the flow player (act-flow.js): find a label, the control of a field, text that contains a phrase, and draw the box
  V.protoRoots = protoRoots;
  V.findLabel = function (key) { return findLabel(key, protoRoots()); };
  V.controlFor = function (el) {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return el;
    var c = (el.htmlFor && D.getElementById(el.htmlFor));
    for (var p = el.parentElement, i = 0; !c && p && i < 3; p = p.parentElement, i++) c = p.querySelector('input:not([type="hidden"]),textarea,select');
    return c && shows(c) ? c : null;
  };
  V.findText = function (text) {
    var want = norm(text), hit = null;
    protoRoots().some(function (r) {
      var w = D.createTreeWalker(r, NodeFilter.SHOW_TEXT);
      for (var n = w.nextNode(); n; n = w.nextNode()) {
        var el = n.parentElement;
        if (!el || el.closest('[data-chrome]') || el.closest('.mk-badge')) continue;
        if (norm(el.textContent).indexOf(want) >= 0 && shows(el)) { hit = el; return true; }
      }
      return false;
    });
    return hit;
  };
  V.boxEl = function (el, label) { var b = areaOf(el); if (b) drawBox(b, label); };
  V.inView = inView;
  V.goHome = function () { var st = stepFor('__none__'); if (st && st.kind === 'home') { try { st.fn(); } catch (e) { /* the prototype */ } } };

  // Highlights the whole area of function k (its marked element)
  V.highlightArea = function (k) {
    var sc = scopeOf(k) || badgesOf(k)[0];
    var box = sc ? areaOf(sc) : null;
    if (box) drawBox(box, 'Function ' + k);
  };

  // The status of each chip follows scrolling and changes of the prototype. One update in 60 ms at most.
  // A timer, not an animation frame: a page in a background tab gets no frames, and its bar must still be right
  var timer = 0;
  V.queueFnBar = function () { if (!timer) timer = setTimeout(function () { timer = 0; V.refreshFnBar(); }, 60); };
})(window.MeerkatCore, window.MeerkatShell.store, window.MeerkatShell.view);
