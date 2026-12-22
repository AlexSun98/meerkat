/* view-spec.js. Layer: view (the Spec tab). It may call only the core (MeerkatCore) and the store.
   It marks the spec for the reader: open values, function cards, column marks, comment threads, note bars, the folded
   build notes, and the Screens roll-up of the product view. Every node it adds has data-ui, and every attribute it adds
   starts with data-ui-, so the saved copy never has them. The state of each value comes from the core model, by data-id. */
(function (C, store, V) {
  'use strict';
  var D = document, B = D.body, $ = V.$, $$ = V.$$, h = V.h;

  /* ---------- Which layer shows ---------- */
  function articles() { return $$('#specBody article[data-layer]'); }
  function shownLayer() { return V.specView === 'product' && V.M().product ? 'product' : V.activeId(); }
  function layerIdOf(a) { return a.getAttribute('data-layer') === 'product' ? 'product' : a.getAttribute('data-screen'); }

  // "Needs you": how many, where you are, Previous and Next. Hidden when nothing needs a person
  function renderNeedBar() {
    var bar = $('#needBar'), n = store.locked() ? 0 : V.needs().length, at = V.needPlace();
    bar.hidden = !n; bar.innerHTML = '';
    if (!n) return;
    bar.appendChild(h('span', { 'class': 'mk-need-i', html: V.icon('need') }));
    bar.appendChild(h('b', { 'aria-live': 'polite', text: at < 0 ? V.needText(n) : (at + 1) + ' of ' + n + ' that need you' }));
    bar.appendChild(h('span', { 'class': 'mk-sp' }));
    bar.appendChild(h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm', 'data-need': '-1', html: V.icon('back') + 'Previous' }));
    bar.appendChild(h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm', 'data-need': '1', html: 'Next' + V.icon('chevron') }));
  }
  V.renderSpecNav = function () {
    renderNeedBar();
    var nav = $('#specNav'), s = V.screen(), hasProduct = !!V.M().product;
    nav.innerHTML = '';
    $('#tabProduct').hidden = !hasProduct;
    if (shownLayer() === 'product') nav.appendChild(h('span', { text: 'The whole product, for all screens' }));
    else {
      nav.appendChild(h('span', { text: 'Screen: ' + V.label(s) }));
      nav.appendChild(h('span', { 'class': 'mk-sp' }));
      var cards = $$('section[data-layer="function"]', layerEl(V.activeId()) || D.createElement('div'));
      var allOpen = cards.length && cards.every(function (f) { return f.hasAttribute('data-ui-open'); });
      nav.appendChild(h('button', { type: 'button', 'class': 'mk-link', 'data-nav': 'expand', text: allOpen ? 'Close all functions' : 'Open all functions' }));
    }
  };
  function layerEl(id) { return articles().filter(function (a) { return layerIdOf(a) === id; })[0] || null; }
  V.layerEl = layerEl;

  /* ---------- Parts of the marks ---------- */
  function sugNode(el, v) {
    var n = h('span', { 'data-ui': true, 'class': 'mk-sg' }, [
      // An AI assumption gets the quiet AI chip. A question, a marked suggestion and a blank need a person
      v.state === 'sug' && !v.ask ? h('span', { 'class': 'mk-chip-ai', text: 'AI', title: 'An AI assumption. Accept it in Decide, or change it' })
        : store.locked() ? h('span', { 'class': 'mk-chip-sug', text: 'Not decided' }) : V.needMark(v.isQ ? 'Needs you. Suggested answer' : 'Needs you'),
      h('span', { 'class': 'mk-sg-t', text: v.suggest })]);
    if (v.basis) { if (el.tagName === 'TD') n.title = 'Why: ' + v.basis; else n.appendChild(h('span', { 'class': 'mk-sg-b', text: 'Why: ' + v.basis })); }
    return n;
  }
  function commentNode(c) {
    var node = h('div', { 'class': 'mk-cmt', 'data-resolved': c.resolved || null }, [
      h('div', { 'class': 'mk-cmt-h' }, [h('b', { text: c.by || 'Someone' }),
        h('span', { text: c.type.charAt(0).toUpperCase() + c.type.slice(1) + (c.resolved ? ', resolved' : '') }), h('span', { text: V.when(c.at) })]),
      h('div', { 'class': 'mk-cmt-t', text: c.text })]);
    if (!c.resolved && !store.locked() && c.type !== 'note' && c.id) node.appendChild(h('div', { 'class': 'mk-cmt-a' }, [h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm', 'data-act': 'resolve', 'data-cid': c.id, text: 'Mark resolved' })]));
    return node;
  }
  // A lock or a pencil after each column head. data-lock marks a locked column
  function markHeads(root) {
    $$('th[data-col]', root).forEach(function (th) {
      var lock = th.hasAttribute('data-lock');
      th.appendChild(h('span', { 'data-ui': true, 'class': 'mk-mark', role: 'img', 'aria-label': lock ? 'locked' : 'editable',
        title: lock ? 'Locked. It is tied to the prototype. Change the prototype to change it.' : 'Editable', html: V.icon(lock ? 'lock' : 'pencil') }));
    });
  }
  // A table with 5 or more columns: the CSS stacks its rows in a narrow panel. The title of a row is its first locked cell
  function labelWideTables(root) {
    $$('table', root).forEach(function (t) {
      var head = t.tHead && t.tHead.rows[0];
      if (!head || head.cells.length < 5) return;
      t.setAttribute('data-ui-wide', '');
      var cols = Array.prototype.map.call(head.cells, function (th) { return V.one(store.textOf(th)); });
      Array.prototype.forEach.call(t.tBodies, function (tb) {
        Array.prototype.forEach.call(tb.rows, function (tr) {
          var title = null;
          Array.prototype.forEach.call(tr.cells, function (td, i) {
            if (!title && td.classList.contains('lock')) { title = td; td.setAttribute('data-ui-title', ''); return; }
            if (cols[i]) td.setAttribute('data-ui-label', cols[i]);
          });
        });
      });
    });
  }

  /* ---------- Plain labels for a reader who is not technical. The Markdown for developers keeps the core titles ---------- */
  V.LABEL = { interaction: 'How it works', components: 'Built with', criteria: 'Done when', 'which-data': 'Data they see',
    calculations: 'How it is worked out', shown: 'What it shows', questions: 'Questions', notes: 'Notes' };
  // The term that developers and designers use, shown small beside the plain label
  V.TERM = { interaction: 'interaction', components: 'components', criteria: 'acceptance criteria', 'which-data': 'data scope', calculations: 'calculations', shown: 'shown items' };
  // The test level of a criterion, as a reader sees it, and where the test runs
  V.LEVEL = { story: { t: 'Storybook', tip: 'Storybook test: one screen with mock data. Runs in milliseconds' },
    e2e: { t: 'E2E', tip: 'End-to-end test on the real backend. It proves a key journey, or a rule that only the server can enforce' },
    manual: { t: 'Person', tip: 'A person checks it, with the screenshot' } };
  // The test plan of one function: how many criteria go to Storybook, to E2E, and to a person
  function testPlan(fnEl) {
    var n = { story: 0, e2e: 0, manual: 0 };
    $$(':scope > ol[data-part="criteria"] > li[data-ac]', fnEl).forEach(function (li) { var l = li.getAttribute('data-level') || 'story'; if (n[l] !== undefined) n[l]++; });
    var bar = h('div', { 'data-ui': true, 'class': 'mk-tl', title: 'Where each check of Done when runs' });
    ['story', 'e2e', 'manual'].forEach(function (l) { if (n[l]) bar.appendChild(h('span', { 'class': 'mk-tl-seg', 'data-level': l, title: V.LEVEL[l].tip, text: V.LEVEL[l].t + ' ' + n[l] })); });
    return bar;
  }

  // "How it works" as numbered steps: one step for each line, or for each sentence when the text is one line.
  // The list numbers its steps. A number that the writer typed before a step ("1.") is not a step and not a part of one
  var TYPED_NUMBER = /^\d+[.)]$/;
  function steps(text) {
    var trim = function (s) { return s.trim(); };
    var lines = String(text || '').split('\n').map(trim).filter(Boolean);
    if (lines.length < 2) {
      var parts = String(text || '').split(/(?<=[.!?])\s+(?=[A-Z0-9"'(])/).map(trim).filter(Boolean);
      // Typed numbers and no line breaks: each number starts a step, and the sentences after it stay in that step
      if (parts.some(function (p) { return TYPED_NUMBER.test(p); })) {
        lines = [];
        parts.forEach(function (p) {
          if (TYPED_NUMBER.test(p)) lines.push('');
          else if (lines.length) lines[lines.length - 1] = trim(lines[lines.length - 1] + ' ' + p);
          else lines.push(p);
        });
      } else lines = parts;
    }
    return lines.map(function (s) { return s.replace(/^\d+[.)]\s+/, ''); }).filter(Boolean);
  }
  V.steps = steps;
  function decorateSteps(el) {
    if (el.hasAttribute('data-ui-st') || el === V.editing) return;
    var list = steps(store.textOf(el));
    if (list.length < 2) return;
    el.setAttribute('data-ui-steps', '');
    var ol = h('ol', { 'data-ui': true, 'class': 'mk-steps', title: store.locked() ? null : 'Click to edit' });
    list.forEach(function (s) { ol.appendChild(h('li', { text: s })); });
    el.parentNode.insertBefore(ol, el.nextSibling);
  }

  // "Built with": each component name links to its page in the design system, for a design review at pixel level
  function docUrl(name) {
    var R = window.MeerkatRuntime, dp = R && R.docsPage;
    if (!dp || !R.modules) return '';
    var base = name.split('.')[0], pkg = '';
    // Only the packages of the design system have a docs page. A shared part of the product has none
    var ds = dp.packages ? new RegExp(dp.packages) : null;
    Object.keys(R.modules).some(function (p) { if ((!ds || ds.test(p)) && R.modules[p] && Object.prototype.hasOwnProperty.call(R.modules[p], base)) { pkg = p; return true; } return false; });
    if (!pkg) return '';
    var slug = dp.slug === 'package' ? pkg.split('/').pop() : base.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
    return dp.url.replace('{slug}', slug);
  }
  V.docUrl = docUrl;
  function decorateComponents(el, k) {
    var words = store.textOf(el).split(/[,;()\n]|\.\s|\.$|:\s|\s+and\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (!words.length) return;
    el.setAttribute('data-ui-chips', '');
    var box = h('div', { 'data-ui': true, 'class': 'mk-comps', 'data-k': k });
    words.forEach(function (w) {
      var url = /^[A-Z][\w.]*$/.test(w) ? docUrl(w) : '';
      if (url) box.appendChild(h('a', { 'class': 'mk-comp', href: url, target: '_blank', rel: 'noopener', title: 'Open ' + w + ' in the design system', text: w }));
      else box.appendChild(h('span', { 'class': /^[A-Z][\w.]*$/.test(w) ? 'mk-comp mk-comp-plain' : 'mk-comp-lbl', title: /^[A-Z]/.test(w) ? 'Not in the design system. A part of this product' : null, text: w }));
    });
    el.parentNode.insertBefore(box, el.nextSibling);
  }

  // The chips of one journey step: each goes to its function
  V.stepChips = function (step) {
    var out = [];
    step.refs.forEach(function (ref, i) {
      var sc = ref.screen ? V.M().screens.filter(function (s) { return s.id === ref.screen; })[0] : null, f = sc ? V.fnModel(sc.id, ref.k) : null;
      if (i) out.push(h('span', { 'class': 'mk-jn-or', text: 'or' }));
      out.push(h('button', { type: 'button', 'class': 'mk-jn-ref', 'data-jstep': sc ? sc.id : '', 'data-k': ref.k, disabled: sc ? null : true,
        title: sc ? 'Go to ' + V.one(sc.label) + ', function ' + ref.k : 'No screen named ' + ref.label },
        [h('span', { 'class': 'mk-jn-sc', text: sc ? V.one(sc.label) : ref.label }), h('span', { 'class': 'mk-pill', text: ref.k }), f ? V.one(f.name) : '']));
    });
    return out;
  };
  V.journeyTag = function (j) {
    var n = j.checks.length;
    return h('span', { 'class': 'mk-jn-tag', 'data-none': n ? null : '1', title: n ? 'E2E checks that prove this journey: ' + j.checks.map(function (c) { return c.ac; }).join(', ') : 'A key journey needs an E2E check of its end result',
      text: n ? 'E2E ' + n : 'No E2E check' });
  };
  V.journeySteps = function (j) {
    return h('ol', { 'class': 'mk-jn-steps' }, j.steps.map(function (s) { return h('li', null, V.stepChips(s).concat([h('span', { 'class': 'mk-jn-what', text: s.what })])); }));
  };
  // A key journey as a card: its title, then numbered steps. The text of the spec stays as it is
  function decorateJourney(li, j) {
    if (!j || li === V.editing || li.hasAttribute('data-ui-st') || j.steps.length < 2) return;
    li.setAttribute('data-ui-journey', '');
    li.parentNode.insertBefore(h('div', { 'data-ui': true, 'class': 'mk-jn', title: store.locked() ? null : 'Click the text to edit. Click a chip to go to that function' }, [
      h('div', { 'class': 'mk-jn-h' }, [h('span', { 'class': 'mk-jn-n', text: 'Journey ' + j.n }), h('b', { text: j.title || 'Key journey' }), V.journeyTag(j)]), V.journeySteps(j)]), li.nextSibling);
  }

  // A criterion as three rows: Given, When, Then. Null when the text has another form
  V.gwtNode = function (text) {
    var g = C.gwt(text);
    return g ? h('span', { 'class': 'mk-gwt' }, [['Given', g.given], ['When', g.when], ['Then', g.then]].map(function (r) {
      return h('span', { 'class': 'mk-gwt-r', 'data-w': r[0].toLowerCase() }, [h('span', { 'class': 'mk-gwt-k', text: r[0] }), h('span', { text: r[1].charAt(0).toUpperCase() + r[1].slice(1) })]);
    })) : null;
  };
  // The text of the line stays in the page for a screen reader and for an edit. The rows are only a picture of it
  function decorateGwt(li) {
    if (li === V.editing) return;
    var sg = $('.mk-sg-t', li), node = V.gwtNode(sg ? sg.textContent : store.textOf(li));
    if (!node) return;
    if (sg) { sg.textContent = ''; sg.appendChild(node); return; }
    node.setAttribute('data-ui', ''); node.setAttribute('aria-hidden', 'true');
    li.setAttribute('data-ui-gwt', ''); li.appendChild(node);
  }

  // "Done when" in three groups: happy path, error path, edge cases. The lines keep their order in the file;
  // the page only shows them grouped (CSS order), with a heading for each group
  var PATH_ORD = { happy: 1, error: 3, edge: 5, '': 7 };
  var PATH_NAME = { happy: 'Happy path', error: 'Error path', edge: 'Edge cases', '': 'No path yet' };
  function groupPaths(ol) {
    var lis = $$(':scope > li[data-ac]', ol), has = {};
    if (!lis.length) return;
    lis.forEach(function (li) { var p = li.getAttribute('data-path') || ''; if (PATH_ORD[p] === undefined) p = ''; has[p] = (has[p] || 0) + 1; li.setAttribute('data-ui-ord', String(PATH_ORD[p])); });
    ol.setAttribute('data-ui-grouped', '');
    ['happy', 'error', 'edge', ''].forEach(function (p) {
      if (has[p]) ol.appendChild(h('li', { 'data-ui': true, 'class': 'mk-path-h', 'data-path': p || 'none', 'data-ui-ord': String(PATH_ORD[p] - 1), text: PATH_NAME[p] + ' (' + has[p] + ')' }));
    });
  }
  // The Paths table of the product view: each function against the happy path, error paths and edge cases
  function pathsNode() {
    var all = C.criteria(V.M()), tb = h('tbody');
    var cell = function (n, warn) { return h('td', { 'class': 'mk-pt-n', 'data-zero': n ? null : (warn ? 'warn' : '1'), text: n ? String(n) : (warn ? 'none' : '-') }); };
    V.M().screens.forEach(function (s) {
      var sc = all.filter(function (c) { return c.screen === s.id; });
      var cnt = function (l, p) { return l.filter(function (c) { return c.path === p; }).length; };
      tb.appendChild(h('tr', { 'class': 'mk-pt-scr' }, [h('td', { text: V.one(s.label) }), cell(cnt(sc, 'happy')), cell(cnt(sc, 'error'), true), cell(cnt(sc, 'edge'))]));
      s.functions.forEach(function (f) {
        var fl = sc.filter(function (c) { return c.k === f.k; });
        tb.appendChild(h('tr', null, [h('td', null, [h('button', { type: 'button', 'class': 'mk-jn-ref', 'data-jstep': s.id, 'data-k': f.k, title: 'Go to this function' },
          [h('span', { 'class': 'mk-pill', text: f.k }), V.one(f.name)])]), cell(cnt(fl, 'happy')), cell(cnt(fl, 'error')), cell(cnt(fl, 'edge'))]));
      });
    });
    return h('section', { 'data-ui': true, 'class': 'mk-rollup mk-pt', 'aria-label': 'Paths' }, [
      h('h3', { text: 'Paths: happy, error and edge' }),
      h('p', { 'class': 'mk-rollup-sub', text: 'Made from "Done when" of each function. Happy path: the normal result. Error path: a failure the person sees. Edge case: a limit, a role, a second user. A screen with no error path shows "none".' }),
      h('table', null, [h('thead', null, [h('tr', null, [h('th', { text: 'Screen and function' }), h('th', { text: 'Happy' }), h('th', { text: 'Error' }), h('th', { text: 'Edge' })])]), tb])]);
  }

  // Marks for the wiring to the prototype: the first cell of a columns, fields or "what it shows" row,
  // and the first cell of each screen state that the prototype shows
  function markWiring(body) {
    $$('section[data-layer="function"]', body).forEach(function (fn) {
      var k = fn.getAttribute('data-k');
      $$(':scope > table[data-part="columns"], :scope > table[data-part="fields"], :scope > table[data-part="shown"]', fn).forEach(function (t) {
        Array.prototype.forEach.call(t.tBodies, function (tb) { Array.prototype.forEach.call(tb.rows, function (tr) {
          var c = tr.cells[0];
          if (c && V.one(store.textOf(c))) { c.setAttribute('data-ui-hl', k); c.title = 'Point to it to see it in the prototype. Click to go there'; }
        }); });
      });
    });
    $$('section[data-part="states"] tr[data-state]', body).forEach(function (tr) {
      var yes = tr.cells[1] && /^yes$/i.test(V.one(store.textOf(tr.cells[1])));
      if (yes && tr.cells[0]) { tr.cells[0].setAttribute('data-ui-go', tr.getAttribute('data-state')); tr.cells[0].title = 'Click to show this state in the prototype'; }
    });
  }

  /* ---------- Sections of a function card: closed until a person opens one. The choice is for every card, in this browser ---------- */
  V.secOpen = function () { try { return JSON.parse(store.pref('secOpen') || '[]'); } catch (e) { return []; } };
  V.setSecOpen = function (list) { store.setPref('secOpen', list.length ? JSON.stringify(list) : null); };
  // A click on a section opens it when it is closed, and closes it when it is open
  V.toggleSection = function (pn) { var l = V.secOpen(), i = l.indexOf(pn); if (i >= 0) l.splice(i, 1); else l.push(pn); V.setSecOpen(l); };
  // A click on a section label. A closed card shows its labels too: there, the click opens the card with that section.
  // It gives the number of the function that opened, else ''
  V.clickSection = function (label) {
    var fn = label.parentElement, pn = label.getAttribute('data-k-part'), opens = !fn.hasAttribute('data-ui-open');
    if (opens) V.toggleOpen(fn, true);
    if (!opens || V.secOpen().indexOf(pn) < 0) V.toggleSection(pn);
    V.refresh();
    return opens ? fn.getAttribute('data-k') : '';
  };
  V.openAllSections = function () {
    var all = {};
    $$('#specBody section[data-layer="function"] > .mk-k[data-k-part]').forEach(function (k) { all[k.getAttribute('data-k-part')] = 1; });
    V.setSecOpen(Object.keys(all));
  };
  V.closeAllSections = function () { V.setSecOpen([]); };
  // Each child of a card after a label belongs to that section, until the next label. A closed section hides them
  function applySections(fn) {
    var open = V.secOpen(), cur = '';
    Array.prototype.slice.call(fn.children).forEach(function (c) {
      if (c.classList.contains('mk-k') && c.hasAttribute('data-k-part')) { cur = c.getAttribute('data-k-part'); return; }
      if (!cur || c.getAttribute('data-part') === 'name' || c.classList.contains('mk-fn-bar') || c.classList.contains('mk-thread') || c.classList.contains('mk-sec-bar')) return;
      if (open.indexOf(cur) < 0) c.setAttribute('data-ui-hide', '');
    });
    var name = $(':scope > [data-part="name"]', fn);
    if (name) fn.insertBefore(h('div', { 'data-ui': true, 'class': 'mk-sec-bar' }, [
      h('button', { type: 'button', 'class': 'mk-link', 'data-sec-all': '1', text: 'Open all sections' }),
      h('button', { type: 'button', 'class': 'mk-link', 'data-sec-none': '1', text: 'Close all sections' })]), name.nextSibling);
  }

  /* ---------- A function card ---------- */
  function decorateCard(el, screen, f) {
    var nameEl = $(':scope > [data-part="name"]', el);
    if (!nameEl) return;
    var k = f.k, open = V.openFor(screen, k), ids = V.cardIds(screen, k), isOpen = el.hasAttribute('data-ui-open');
    var L = V.layerOf(screen), cms = L ? L.comments.filter(function (c) { return ids.indexOf(c.on) >= 0; }) : [];
    // The name keeps its own text node. The pill goes before it and the meta after it.
    nameEl.insertBefore(h('span', { 'data-ui': true, 'class': 'mk-pill', text: k }), nameEl.firstChild);
    var meta = h('span', { 'data-ui': true, 'class': 'mk-fn-meta' });
    if (f.review.state === 'ok') meta.appendChild(h('span', { 'class': 'mk-ok', title: 'Looks right, by ' + f.review.by, html: V.icon('check') }));
    if (open) meta.appendChild(h('button', { type: 'button', 'class': 'mk-open', 'data-act': 'need', title: 'Go to the first item that needs you', html: V.icon('need') }, [V.needText(open)]));
    var needParts = V.asks([screen]).filter(function (p) { return p.layer === 'function' && p.k === String(k); }).map(function (p) { return p.part; });
    var assumed = V.assumedFor(screen, k);
    if (assumed) meta.appendChild(h('span', { 'class': 'mk-assumed', text: assumed + ' AI' }));
    if (cms.length) meta.appendChild(h('span', { text: V.plural(cms.length, 'comment', 'comments') }));
    nameEl.appendChild(meta);
    nameEl.appendChild(h('button', { type: 'button', 'data-ui': true, 'class': 'mk-ibtn mk-ibtn-sm mk-fn-tg', 'data-act': 'card', 'aria-expanded': isOpen ? 'true' : 'false', 'aria-label': (isOpen ? 'Close ' : 'Open ') + k + ' ' + V.one(f.name), html: V.icon('chevron') }));
    // A label before each part. Function parts have no heading in the markup: the core names them
    Array.prototype.slice.call(el.children).forEach(function (c) {
      var pn = c.getAttribute('data-part');
      if (!pn || pn === 'name' || c.hasAttribute('data-ui')) return;
      var shut = !isOpen || V.secOpen().indexOf(pn) < 0;
      var lab = h('div', { 'data-ui': true, 'class': 'mk-k', 'data-k-part': pn, role: 'button', tabindex: '0', 'aria-expanded': shut ? 'false' : 'true',
        title: shut ? 'Click to show this section' : 'Click to fold this section' }, [h('span', { 'class': 'mk-k-chev', html: V.icon('chevron') }), h('span', { 'class': 'mk-k-t', text: V.LABEL[pn] || C.PART_TITLES[pn] || pn })]);
      if (needParts.indexOf(pn) >= 0) { lab.setAttribute('data-need', ''); lab.appendChild(h('span', { 'class': 'mk-need-i', title: 'Needs you', html: V.icon('need') })); }
      if (V.TERM[pn]) lab.appendChild(h('span', { 'class': 'mk-k-term', text: V.TERM[pn] }));
      if (pn === 'criteria') lab.appendChild(testPlan(el));
      el.insertBefore(lab, c);
    });
    if (!isOpen) return;
    if (!store.locked()) {
      var ok = f.review.state === 'ok';
      var bar = h('div', { 'data-ui': true, 'class': 'mk-fn-bar' }, [
        h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm', 'data-act': 'ok', 'aria-pressed': ok ? 'true' : 'false', html: V.icon('check') + 'Looks right' }),
        h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm', 'data-act': 'cmt', html: V.icon('comment') + 'Comment' })]);
      if (ok) bar.appendChild(h('span', { 'class': 'mk-okby', text: 'Marked by ' + f.review.by + ', ' + V.when(f.review.at) }));
      el.appendChild(bar);
    }
    if (cms.length) { var th = h('div', { 'data-ui': true, 'class': 'mk-thread' }); cms.forEach(function (c) { th.appendChild(commentNode(c)); }); el.appendChild(th); }
  }

  /* ---------- The end of a layer: loose comments and "Add a note section" ---------- */
  function decorateEnd(a, L) {
    var owned = {};
    L.functions.forEach(function (f) { V.cardIds(L.id, f.k).forEach(function (id) { owned[id] = 1; }); });
    var loose = L.comments.filter(function (c) { return !owned[c.on]; });
    var end = h('div', { 'data-ui': true, 'class': 'mk-pane-end' });
    if (loose.length) {
      end.appendChild(h('h4', { text: L.layer === 'product' ? 'Comments on the product' : 'Comments on this screen' }));
      var th = h('div', { 'class': 'mk-thread' }); loose.forEach(function (c) { th.appendChild(commentNode(c)); }); end.appendChild(th);
    }
    if (!store.locked()) end.appendChild(h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm', 'data-act': 'note-add', 'data-layer-id': L.id, text: 'Add a note section' }));
    if (!end.children.length) return;
    a.insertBefore(end, $(':scope > aside[data-part="comments"]', a));
  }

  /* ---------- The Screens roll-up of the product view (core rollups) ---------- */
  function rollupNode() {
    var ru = C.rollups(V.M());
    var tb = h('tbody');
    ru.screens.forEach(function (s) {
      var fl = h('ul');
      s.functions.forEach(function (f) {
        fl.appendChild(h('li', null, [f.k + ' ' + V.one(f.name),
          h('span', { 'class': 'mk-prio', 'data-sug': f.prioritySuggested || null, title: f.prioritySuggested ? 'Suggested, not decided' : (f.priority ? 'Priority' : 'No priority yet'), text: f.priority || '-' })]));
      });
      tb.appendChild(h('tr', null, [h('td', null, [h('button', { type: 'button', 'class': 'mk-link', 'data-act': 'menu', 'data-menu': s.id, text: V.one(s.label) })]),
        h('td', { text: s.purpose }), h('td', null, [fl])]));
    });
    return h('section', { 'data-ui': true, 'class': 'mk-rollup', 'aria-label': 'Screens' }, [
      h('h3', { text: 'Screens' }),
      h('p', { 'class': 'mk-rollup-sub', text: 'Made from the screens and their functions. Change a screen to change this table.' }),
      h('table', null, [h('thead', null, [h('tr', null, [h('th', { style: 'width:24%', text: 'Screen' }), h('th', { text: 'Purpose' }), h('th', { style: 'width:40%', text: 'Functions and priority' })])]), tb])]);
  }

  /* ---------- Decorate the whole spec ---------- */
  V.decorate = function () {
    var body = V.specBody(), ed = V.editing, LOCK = store.locked();
    $$('[data-ui]', body).forEach(function (x) { if (!(ed && ed.contains(x))) x.remove(); });
    ['data-ui-st', 'data-ui-wide', 'data-ui-title', 'data-ui-label', 'data-ui-show', 'data-ui-steps', 'data-ui-chips', 'data-ui-hl', 'data-ui-go', 'data-ui-tier', 'data-ui-journey', 'data-ui-ord', 'data-ui-grouped', 'data-ui-hide', 'data-ui-gwt', 'data-ui-now'].forEach(function (a) {
      $$('[' + a + ']', body).forEach(function (x) { if (x !== ed) x.removeAttribute(a); });
    });
    var show = shownLayer();
    articles().forEach(function (a) { if (layerIdOf(a) === show) a.setAttribute('data-ui-show', ''); });
    markHeads(body);
    labelWideTables(body);
    // The values: open marks, suggestions, focus
    C.values(V.M()).forEach(function (x) {
      var v = x.v, el = v.id ? V.byId(v.id) : null;
      if (!el || el === ed) return;
      if (V.isOpen(v.state)) { el.setAttribute('data-ui-st', v.suggest ? 'sug' : 'blank'); if (v.state === 'sug' && !v.ask) el.setAttribute('data-ui-tier', 'assume'); if (v.suggest) el.appendChild(sugNode(el, v)); else if (!LOCK) { var nm = V.needMark(); nm.setAttribute('data-ui', ''); el.appendChild(nm); } }
      if (!LOCK && v.edit) el.setAttribute('tabindex', '0');
    });
    // The functions, the notes and the end of each layer
    var M = V.M();
    M.screens.forEach(function (s) {
      var a = layerEl(s.id);
      if (!a) return;
      s.functions.forEach(function (f) { var el = V.fnEl(s.id, f.k); if (el) decorateCard(el, s.id, f); });
      decorateEnd(a, s);
    });
    var pa = layerEl('product');
    if (pa && M.product) { pa.insertBefore(pathsNode(), pa.firstChild); pa.insertBefore(rollupNode(), pa.firstChild); decorateEnd(pa, M.product); }
    $$('section[data-part="note"]', body).forEach(function (s) {
      $$('[data-edit]', s).forEach(function (e) { if (!LOCK) e.setAttribute('tabindex', '0'); });
      if (!LOCK) s.insertBefore(h('div', { 'data-ui': true, 'class': 'mk-us-bar' }, [h('span', { text: 'Note section, by ' + (s.getAttribute('data-by') || 'a reviewer') }),
        h('button', { type: 'button', 'class': 'mk-link mk-link-danger', 'data-act': 'note-del', text: 'Delete' })]), s.firstChild);
    });
    $$('section[data-part="build-notes"] > h3', body).forEach(function (h3) { h3.insertBefore(h('span', { 'data-ui': true, html: V.icon('chevron') }), h3.firstChild); });
    // Easier reading and the wiring to the prototype
    $$('section[data-layer="function"] > [data-part="interaction"]', body).forEach(decorateSteps);
    $$('section[data-layer="function"] > [data-part="components"]', body).forEach(function (el) { decorateComponents(el, el.parentNode.getAttribute('data-k')); });
    markWiring(body);
    $$('section[data-layer="function"] > ol[data-part="criteria"]', body).forEach(groupPaths);
    $$('section[data-layer="function"] > ol[data-part="criteria"] > li[data-ac]', body).forEach(decorateGwt);
    var jn = C.journeys(M);
    $$('section[data-layer="function"][data-ui-open]', body).forEach(applySections);
    $$('article[data-layer="product"] > section[data-part="journeys"] li[data-edit]', body).forEach(function (li) { var id = li.getAttribute('data-id'); decorateJourney(li, jn.filter(function (j) { return j.id === id; })[0]); });
    var now = V.needs()[V.needPlace()], ne = now && V.byId(now.id);
    if (ne) ne.setAttribute('data-ui-now', '');
    V.renderSpecNav();
  };

  /* ---------- Open, scroll and outline ---------- */
  V.toggleOpen = function (el, force) {
    var on = force === undefined ? !el.hasAttribute('data-ui-open') : force;
    if (on) el.setAttribute('data-ui-open', ''); else el.removeAttribute('data-ui-open');
  };
  V.flashEl = function (el) {
    if (!el) return;
    var attr = el.closest('#specBody') ? 'data-ui-flash' : 'data-mk-flash';
    el.removeAttribute(attr); void el.offsetWidth; el.setAttribute(attr, '');
    setTimeout(function () { el.removeAttribute(attr); }, 650);
  };
  // The place that a jump goes to: a strong box for 6 seconds, so that a person has the time to find it. A new jump moves it
  var found = null, foundTimer = 0;
  V.markFound = function (el) {
    clearTimeout(foundTimer);
    if (found) found.removeAttribute('data-ui-found');
    found = el; void el.offsetWidth; el.setAttribute('data-ui-found', '');
    foundTimer = setTimeout(function () { el.removeAttribute('data-ui-found'); found = null; }, 6000);
  };
  function scrollToEl(el, center) {
    var body = V.specBody(), r = el.getBoundingClientRect(), a = body.getBoundingClientRect();
    body.scrollTop += center ? (r.top - a.top) - (a.height / 2 - Math.min(r.height, a.height) / 2) : (r.top - a.top) - 12;
  }
  V.flashProto = function (k) {
    $$('#app .mk-badge[data-k="' + V.cssq(k) + '"]').forEach(function (b) { if (b.offsetParent) V.flashEl(b.parentElement && b.parentElement.classList.contains('mk-num') ? b.parentElement : b); });
  };
  // A badge click: the panel shows Spec, opens function k of the active screen, scrolls to it, and outlines both sides for 600 ms
  V.showFunction = function (k, opts) {
    k = String(k);
    if (B.getAttribute('data-spec') === 'hidden') V.setSpecHidden(false, true);
    V.setTab('spec');
    var card = V.fnEl(V.activeId(), k);
    if (card) V.toggleOpen(card, true);
    V.refresh();
    if (card) { if (!(opts && opts.noScroll)) scrollToEl(card); V.flashEl(card); }
    if (!(opts && opts.noProto)) V.flashProto(k);
  };
  // Show one element of the spec: its layer, its function card or its folded part, then scroll and mark it
  V.goTo = function (id, switchScreen) {
    var el = V.byId(id);
    if (!el) return false;
    var a = el.closest('article[data-layer]'), lid = a ? layerIdOf(a) : '';
    V.setSpecHidden(false, true); V.setTab(lid === 'product' ? 'product' : 'spec');
    if (lid && lid !== 'product' && lid !== V.activeId()) switchScreen(lid);
    var fn = el.closest('section[data-layer="function"]');
    if (fn) {
      V.toggleOpen(fn, true);
      // A folded section hides the value: open it too
      var c = el; while (c !== fn && c.parentElement !== fn) c = c.parentElement;
      var pn = c === fn ? '' : c.getAttribute('data-part');
      if (pn && pn !== 'name' && V.secOpen().indexOf(pn) < 0) V.toggleSection(pn);
    }
    var bn = el.closest('section[data-part="build-notes"]'); if (bn) V.toggleOpen(bn, true);
    V.refresh();
    scrollToEl(el, true); V.markFound(el);
    return true;
  };
})(window.MeerkatCore, window.MeerkatShell.store, window.MeerkatShell.view);
