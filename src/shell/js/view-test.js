/* view-test.js. Layer: view. It may call only the core (MeerkatCore), the store and the other view files.
   It draws the Test tab: the test plan of every screen of the file, the rules, and each check of "Done when"
   with where it runs and what happens to it. act-flow.js adds the Play buttons and the results. */
(function (C, store, V) {
  'use strict';
  var D = document, $ = V.$, h = V.h;

  // The flows of the page (src/flows.json): a list of steps, or { skip: "<reason>" }
  V.flowsData = function () {
    try { var tag = D.getElementById('meerkatFlows'); return tag ? JSON.parse(tag.textContent || '{}') : {}; } catch (e) { return {}; }
  };
  // What happens to one check: played, skipped with a reason, not written yet, E2E or a person
  V.checkStatus = function (c, flows) {
    var f = flows[c.ac];
    if (c.level === 'e2e') {
      var js = C.journeys(V.M()).filter(function (j) { return j.checks.some(function (x) { return x.ac === c.ac; }); });
      return { kind: 'e2e', text: js.length ? 'Proves journey ' + js.map(function (j) { return j.n + (j.title ? ', ' + j.title : ''); }).join('; ') + '. Runs on the real backend'
        : c.journey === 'server' ? 'A rule that only the server can enforce. Runs on the real backend' : 'E2E with no reason yet. Name its key journey, or test it in Storybook' };
    }
    if (c.level === 'manual') return { kind: 'person', text: 'A person checks it, with the screenshot' };
    if (c.state === 'sug') return { kind: 'open', text: 'Not decided yet' };
    if (Array.isArray(f)) return { kind: 'play', text: 'Can be played here' };
    if (f && f.skip) return { kind: 'skip', text: 'Not played: ' + f.skip };
    return { kind: 'none', text: 'No flow yet. The agent adds a flow, or a reason' };
  };
  var PATH = { happy: 'Happy path', error: 'Error path', edge: 'Edge case' };

  function count(list, flows) {
    var n = { story: 0, e2e: 0, manual: 0, play: 0, skip: 0, none: 0, happy: 0, error: 0, edge: 0 };
    list.forEach(function (c) {
      if (n[c.level] !== undefined) n[c.level]++;
      if (n[c.path] !== undefined) n[c.path]++;
      // The status counts only what can be played or skipped. E2E and Person are already counted by level
      var k = V.checkStatus(c, flows).kind; if (k === 'play' || k === 'skip' || k === 'none') n[k]++;
    });
    return n;
  }

  // Which function folds are open. It lives through a redraw, not through a reload
  var ttOpen = {};
  function fold(cls, title, open, kids, ok) {
    var sm = h('summary', { html: V.icon('chevron') }, [h('span', { 'data-ok': ok || null, text: title })]);
    return h('details', { 'class': cls, open: open }, [sm].concat(kids));
  }
  // Open all or close all the function folds of the screen
  D.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-tt-all]'); if (!b) return;
    var cards = Array.prototype.slice.call(D.querySelectorAll('#testPane details.mk-tt-fn[data-k]')), to = cards.some(function (c) { return !c.open; });
    cards.forEach(function (c) { c.open = to; });
    b.textContent = to ? 'Close all' : 'Open all';
  });

  V.renderTest = function () {
    var host = $('#testPane'), M = V.M(), flows = V.flowsData(), all = C.criteria(M), active = V.screen();
    host.innerHTML = '';
    if (!M.screens.length) { host.appendChild(h('div', { 'class': 'mk-empty', text: 'The spec has no screen.' })); return; }

    // 1. The plan of the whole file: one row for each screen
    var tb = h('tbody'), tot = count(all, flows);
    M.screens.forEach(function (s) {
      var n = count(all.filter(function (c) { return c.screen === s.id; }), flows);
      tb.appendChild(h('tr', { 'data-active': s === active ? '1' : null }, [
        h('td', null, [h('button', { type: 'button', 'class': 'mk-link', 'data-act': 'menu', 'data-menu': s.id, text: V.one(s.label) })]),
        h('td', { 'class': 'mk-tt-n', 'data-level': 'story', text: String(n.story) }), h('td', { 'class': 'mk-tt-n', 'data-level': 'e2e', text: String(n.e2e) }),
        h('td', { 'class': 'mk-tt-n', 'data-level': 'manual', text: String(n.manual) }),
        h('td', { 'class': 'mk-tt-n', text: n.play + (n.skip ? ' (' + n.skip + ' skipped)' : '') + (n.none ? ', ' + n.none + ' to do' : '') })]));
    });
    tb.appendChild(h('tr', { 'class': 'mk-tt-tot' }, [h('td', { text: 'All screens' }), h('td', { 'class': 'mk-tt-n', text: String(tot.story) }),
      h('td', { 'class': 'mk-tt-n', text: String(tot.e2e) }), h('td', { 'class': 'mk-tt-n', text: String(tot.manual) }),
      h('td', { 'class': 'mk-tt-n', text: tot.play + (tot.skip ? ' (' + tot.skip + ' skipped)' : '') + (tot.none ? ', ' + tot.none + ' to do' : '') })]));
    var plan = h('table', { 'class': 'mk-tt-plan' }, [h('thead', null, [h('tr', null, [h('th', { text: 'Screen' }),
      h('th', { title: V.LEVEL.story.tip, text: 'Storybook' }), h('th', { title: V.LEVEL.e2e.tip, text: 'E2E' }), h('th', { title: V.LEVEL.manual.tip, text: 'Person' }),
      h('th', { title: 'Storybook checks that you can play in this page', text: 'Play here' })])]), tb]);

    // 2. The rules, each with yes or no
    var ok = function (good, text) { return h('li', { 'data-ok': good ? '1' : '0', text: text }); };
    var issues = C.testPlanIssues(M), journeys = C.journeys(M), of = function (kind) { return issues.filter(function (x) { return x.kind === kind; }).length; };
    var noErr = M.screens.filter(function (s) { var l = all.filter(function (c) { return c.screen === s.id; }); return l.length && !l.some(function (c) { return c.path === 'error'; }); });
    var ruleList = [
      journeys.length ? ok(!of('unproved'), of('unproved') ? of('unproved') + ' of ' + journeys.length + ' key journeys have no E2E check' : 'Each key journey has an E2E check') : null,
      journeys.length ? ok(!of('p0'), of('p0') ? of('p0') + ' P0 functions are on no key journey' : 'Each P0 function is on a key journey') : null,
      ok(!of('reason'), of('reason') ? of('reason') + ' checks have no clear reason to be E2E' : 'Each E2E check proves a journey or a server rule'),
      ok(!noErr.length, noErr.length ? 'No error path on ' + noErr.map(function (s) { return V.one(s.label); }).join(', ') : 'Each screen has an error path'),
      ok(!tot.none, tot.none ? tot.none + ' Storybook checks have no flow and no reason yet' : 'Each Storybook check can be played, or says why not')].filter(Boolean);
    var bad = ruleList.filter(function (li) { return li.getAttribute('data-ok') === '0'; }).length;
    // The rules fold away when all pass. A failed rule keeps them open, so the problem shows first
    var rules = fold('mk-tp-fold', bad ? bad + ' of ' + ruleList.length + ' rules fail' : 'All ' + ruleList.length + ' rules pass', !!bad,
      [h('ul', { 'class': 'mk-tp-rules' }, ruleList)], bad ? '0' : '1');

    // How we test: one line for each level, with its colour. The reasons fold away
    var lv = function (l, key, rest) { return h('li', null, [h('span', { 'class': 'mk-tt-lv', 'data-level': l, text: V.LEVEL[l].t }), h('div', null, [h('b', { text: key }), ' ' + rest])]); };
    host.appendChild(h('section', { 'class': 'mk-tp mk-why' }, [h('h3', { text: 'How we test' }),
      h('ul', { 'class': 'mk-how' }, [
        lv('story', 'We use Storybook to test UI interactions.', 'One screen, mock data.'),
        lv('e2e', 'We use E2E to test the key journeys.', 'The real backend. A journey is key when we would stop the release if it broke.'),
        lv('manual', 'A person checks the rest.', 'Tone and layout.')]),
      fold('mk-tp-fold', 'Why, and what Play here does', false, [h('ul', { 'class': 'mk-why-l' }, [
        h('li', { text: 'Storybook needs no backend, so each test takes milliseconds.' }),
        h('li', { text: 'E2E is slow. So each E2E check proves a key journey, or a rule that only the server can enforce. All other checks go to Storybook.' }),
        h('li', { text: 'Play here runs the steps of a Storybook check on the prototype in this page. The same steps become the Storybook test of the real component.' })])])]));
    host.appendChild(h('section', { 'class': 'mk-tp' }, [h('h3', { text: 'Test plan of this file' }), plan, rules]));

    // The key journeys: what each one walks through, and the E2E checks that prove it. One with no check opens by itself
    var checkRow = function (c, note) {
      return h('div', { 'class': 'mk-tt-row', 'data-level': c.level }, [h('div', { 'class': 'mk-tt-body' }, [h('code', { text: c.ac }), V.gwtNode(c.text || c.suggest) || h('div', { text: C.shown(c) }),
        note ? h('div', { 'class': 'mk-tt-st', text: note }) : ''])]);
    };
    var jFold = function (key, open, head, kids) {
      var d = h('details', { 'class': 'mk-tt-fn', open: key in ttOpen ? ttOpen[key] : open }, [h('summary', { 'class': 'mk-bd-h', html: V.icon('chevron') }, head)].concat(kids));
      d.addEventListener('toggle', function () { ttOpen[key] = d.open; });
      return d;
    };
    var server = all.filter(function (c) { return c.level === 'e2e' && c.journey === 'server'; });
    if (journeys.length || server.length) host.appendChild(h('div', { 'class': 'mk-tt-scr' }, [h('h3', { text: 'Key journeys' })]));
    journeys.forEach(function (j) {
      host.appendChild(jFold('j' + j.n, !j.checks.length, [h('span', { 'class': 'mk-jn-n', text: 'Journey ' + j.n }), h('b', { text: j.title || 'Key journey' }), V.journeyTag(j)],
        [V.journeySteps(j), h('div', { 'class': 'mk-tt-path', text: j.checks.length ? 'Proved by' : 'No E2E check proves this journey yet' })].concat(j.checks.map(function (c) { return checkRow(c); }))));
    });
    if (server.length) {
      host.appendChild(jFold('server', false, [h('b', { text: 'Rules that only the server can enforce' }), h('span', { 'class': 'mk-jn-tag', title: V.LEVEL.e2e.tip, text: 'E2E ' + server.length })],
        server.map(function (c) { return checkRow(c); })));
    }

    // 3. The checks of the screen that shows: one fold for each function, with its numbers in the header
    var s = active;
    var scrHead = h('div', { 'class': 'mk-tt-scr' }, [h('h3', { text: 'Checks of ' + V.one(s.label) }),
      h('button', { type: 'button', 'class': 'mk-link', 'data-tt-all': '1', text: 'Open all' })]);
    if (Object.keys(flows).some(function (id) { return Array.isArray(flows[id]) && id.indexOf(s.id + '-') === 0; })) {
      scrHead.appendChild(h('button', { type: 'button', 'class': 'mk-btn mk-btn-sm mk-play', 'data-play-screen': s.id, text: 'Play all of this screen' }));
    }
    host.appendChild(scrHead);
    s.functions.forEach(function (f) {
      var list = all.filter(function (c) { return c.screen === s.id && c.k === f.k; }), n = count(list, flows);
      var tags = h('span', { 'class': 'mk-tt-tags' });
      ['story', 'e2e', 'manual'].forEach(function (l) { if (n[l]) tags.appendChild(h('span', { 'class': 'mk-tt-lv', 'data-level': l, title: V.LEVEL[l].tip, text: V.LEVEL[l].t + ' ' + n[l] })); });
      if (n.none) tags.appendChild(h('span', { 'class': 'mk-tt-todo', text: n.none + ' to do' }));
      var sm = h('summary', { 'class': 'mk-bd-h', html: V.icon('chevron') }, [h('span', { 'class': 'mk-pill', text: f.k }), h('b', { text: V.one(f.name) }), tags]);
      var key = s.id + ':' + f.k;
      var card = h('details', { 'class': 'mk-tt-fn', 'data-k': f.k, open: !!ttOpen[key] }, [sm]);
      card.addEventListener('toggle', function () { ttOpen[key] = card.open; });
      if (!list.length) card.appendChild(h('div', { 'class': 'mk-bd-comp', text: 'No checks yet.' }));
      ['happy', 'error', 'edge', ''].forEach(function (p) {
        var part = list.filter(function (c) { return (c.path || '') === p; });
        if (!part.length) return;
        card.appendChild(h('div', { 'class': 'mk-tt-path', 'data-path': p || 'none', text: (PATH[p] || 'No path yet') + ' (' + part.length + ')' }));
        part.forEach(function (c) {
          var st = V.checkStatus(c, flows);
          card.appendChild(h('div', { 'class': 'mk-tt-row', 'data-ac': c.ac, 'data-level': c.level }, [
            h('span', { 'class': 'mk-tt-lv', 'data-level': c.level, title: V.LEVEL[c.level] ? V.LEVEL[c.level].tip : '', text: V.LEVEL[c.level] ? V.LEVEL[c.level].t : c.level }),
            h('div', { 'class': 'mk-tt-body' }, [h('code', { text: c.ac }), (c.state !== 'sug' && V.gwtNode(c.text)) || h('div', { text: C.shown(c) }),
              h('div', { 'class': 'mk-tt-st', 'data-kind': st.kind, text: st.kind === 'play' ? '' : st.text })])]));
        });
      });
      host.appendChild(card);
    });
  };
})(window.MeerkatCore, window.MeerkatShell.store, window.MeerkatShell.view);
