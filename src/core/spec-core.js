/*
 * spec-core.js: the spec model of Meerkat. The page and every Node script use this one copy of the rules.
 * - It reads and writes the spec only through a tree adapter (core/tree.js has the interface).
 * - No DOM API and no Node API here. Plain ES2017 in a UMD wrapper: require() in Node, the global MeerkatCore in a page.
 * - The markup it reads is in references/page-structure.md.
 *
 * API:
 *   read(tree)                       the model (plain data, no nodes)
 *   assignIds(tree)                  adds the missing data-id values. Returns the count added
 *   openPoints(model)                the open points of every layer
 *   criteria(model)                  every acceptance criterion
 *   gwt(text)                        a criterion as { given, when, then }, or null
 *   journeys(model)                  the key journeys, their steps and the E2E criteria that prove them
 *   testPlanIssues(model)            what is wrong with the E2E plan: a list of { kind, level, msg }
 *   rollups(model)                   the screens table and the role check
 *   markdown(model, opts)            the spec as Markdown
 *   reviewItems(model, baseline, log), reviewLines(...), reviewText(lines, head)
 *   parseReview(text)                the review text as items, or an error with the line number
 *   applyReview(tree, parsed, opts)  the merge rules
 *   check(model, protoCode)          the consistency rules
 *   protoScreens(code, ids)          the badge numbers of each Menu_<id> function in the prototype code
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else {
    var g = root.MeerkatCore || (root.MeerkatCore = {});
    Object.keys(api).forEach(function (k) { g[k] = api[k]; });
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ---------------- Constants ---------------- */

  const FIXED_STATES = ['loading', 'empty', 'no-results', 'error', 'no-access', 'saving'];
  const FN_TYPES = ['list', 'form-create', 'form-edit', 'detail', 'chart', 'other'];
  // The table part of each function type
  const TYPE_TABLE = { list: 'columns', 'form-create': 'fields', 'form-edit': 'fields', detail: 'shown', chart: 'calculations' };
  // Names of the parts that have no heading in the markup (function parts), and defaults for the others
  const PART_TITLES = {
    problem: 'Problem', users: 'Users and roles', goals: 'Goals and non-goals', metrics: 'Success metrics', journeys: 'Key journeys',
    data: 'Data and integrations', quality: 'Quality', questions: 'Open questions', changelog: 'Change log',
    where: 'Where', purpose: 'Purpose', access: 'Who can open', states: 'Screen states', flow: 'Status flow', functions: 'Functions',
    'build-notes': 'Build notes', priority: 'Priority', who: 'Who can do it', 'which-data': 'Which data', components: 'Components',
    interaction: 'Interaction', columns: 'Columns', fields: 'Fields', shown: 'Shown items', calculations: 'Calculations', notes: 'Notes', criteria: 'Acceptance criteria'
  };
  const REVIEW_HEADER = 'MEERKAT REVIEW 1';
  const VERBS = ['accept', 'set', 'answer', 'comment', 'ok', 'section', 'resolve'];
  const COMMENT_TYPES = ['question', 'change', 'note'];
  const CIRCLED = '\u2460\u2461\u2462\u2463\u2464\u2465\u2466\u2467\u2468\u2469\u246A\u246B\u246C\u246D\u246E\u246F\u2470\u2471\u2472\u2473';
  const OPEN = ['sug', 'blank', 'q'];
  // The test level of a criterion (contract section 5). No data-level means story.
  const LEVELS = ['story', 'e2e', 'manual'];
  // The path of a criterion: the happy path, an error path (a failure the person sees), or an edge case (a limit, a role, a second user)
  const PATHS = ['happy', 'error', 'edge'];

  /* ---------------- Small helpers ---------------- */

  function slug(s, max) {
    const out = String(s || '').toLowerCase()
      .replace(/\uD83D\uDD12|\u270F\uFE0F?/g, ' ')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
      .slice(0, max || 32).replace(/-+$/, '');
    return out || 'x';
  }
  function norm(s) { return String(s === null || s === undefined ? '' : s).replace(/[\s\u00A0]+/g, ' ').trim(); }
  /**
   * A text with its line breaks, in the form that tree.text() gives: spaces and tabs collapse inside each line,
   * the spaces at the edges of a line go, and empty lines go.
   */
  function lines(s) {
    return String(s === null || s === undefined ? '' : s).split('\n').map((l) => l.replace(/[^\S\n]+/g, ' ').trim()).filter(Boolean).join('\n');
  }
  /** The text of a node on one line: for ids, keys, names and labels */
  function line(t, n) { return norm(t.text(n)); }
  /** A text with line breaks inside a Markdown list item: the next lines are indented */
  function ind(s) { return String(s).replace(/\n/g, '\n  '); }
  function plainK(k) { const i = CIRCLED.indexOf(k); return i >= 0 ? String(i + 1) : k; }
  function isCircled(k) { return k.length === 1 && CIRCLED.indexOf(k) >= 0; }
  function uniqPush(list, x) { if (list.indexOf(x) < 0) list.push(x); }

  /* ---------------- Tree helpers (through the adapter) ---------------- */

  function walk(t, n, fn) { t.kids(n).forEach((c) => { if (fn(c) !== false) walk(t, c, fn); }); }
  function findAll(t, n, pred) { const out = []; walk(t, n, (c) => { if (pred(c)) out.push(c); }); return out; }
  function find(t, n, pred) {
    let hit = null;
    walk(t, n, (c) => { if (hit) return false; if (pred(c)) { hit = c; return false; } });
    return hit;
  }
  function closest(t, n, pred) { while (n) { if (pred(n)) return n; n = t.parent(n); } return null; }
  function hasClass(t, n, c) { return (' ' + (t.attr(n, 'class') || '') + ' ').replace(/\s+/g, ' ').indexOf(' ' + c + ' ') >= 0; }
  function isHeading(t, n) { return /^h[1-6]$/.test(t.tag(n)); }
  function attrOr(t, n, k) { return t.attr(n, k) || ''; }

  function layerKind(t, n) { return t.attr(n, 'data-layer') || ''; }
  const isLayerEl = (t) => (n) => { const k = layerKind(t, n); return k === 'product' || k === 'screen'; };
  const isFnEl = (t) => (n) => layerKind(t, n) === 'function';
  const isNoteEl = (t) => (n) => t.attr(n, 'data-part') === 'note';
  function layerId(t, el) { return layerKind(t, el) === 'product' ? 'product' : (attrOr(t, el, 'data-screen') || 'screen'); }
  function needsId(t, n) { return t.has(n, 'data-edit') || t.has(n, 'data-q') || isFnEl(t)(n) || isNoteEl(t)(n); }
  function isValueEl(t, n) {
    return (t.has(n, 'data-edit') && !find(t, n, (x) => t.has(x, 'data-edit'))) || hasClass(t, n, 'lock');
  }

  /* ---------------- Read: values, tables, parts ---------------- */

  /**
   * The proof of a point that needs a person. null when there is none.
   * data-evidence: one fact on each line, "Source | what it says | where" (a link, or a file and line).
   * data-example: the case on the first line, then rows "a | b | c". The first row is the header, and "*" marks the column
   * of the suggested answer. Then "So: ..." (what it shows) and "Checked: ..." (how the numbers were made, and when).
   */
  function readProof(t, el) {
    const lines = (k) => String(t.attr(el, k) || '').split(/\r?\n/).map(norm).filter(Boolean);
    const cells = (l) => l.split('|').map(norm);
    const facts = lines('data-evidence').map((l) => { const c = cells(l); return { source: c[0], says: c[1] || '', where: c.slice(2).join(' | ') }; });
    let example = null;
    lines('data-example').forEach((l) => {
      example = example || { about: '', head: [], rows: [], so: '', checked: '' };
      if (/^So:/.test(l)) example.so = norm(l.slice(3));
      else if (/^Checked:/.test(l)) example.checked = norm(l.slice(8));
      else if (l.indexOf('|') < 0) example.about += (example.about ? ' ' : '') + l;
      else if (example.head.length) example.rows.push(cells(l));
      else example.head = cells(l).map((c) => ({ text: c.replace(/^\*\s*/, ''), pick: c.charAt(0) === '*' }));
    });
    return facts.length || example ? { facts, example } : null;
  }

  /**
   * One value. state: 'lock' (no data-edit), 'text' (editable, filled in), 'done' (filled in by a person),
   * 'sug' (empty, with a suggestion), 'q' (an open question), 'blank' (empty, no suggestion), 'opt' (empty and optional).
   * A suggestion wins over data-optional: an explicit suggestion asks for a decision.
   */
  function readValue(t, el, group) {
    const edit = t.has(el, 'data-edit');
    const text = t.text(el);
    const suggest = norm(t.attr(el, 'data-suggest'));
    const optional = t.has(el, 'data-optional');
    const isQ = t.has(el, 'data-q');
    const empty = !text && !find(t, el, (x) => t.tag(x) === 'img' || t.tag(x) === 'table');
    let state;
    if (!edit) state = 'lock';
    else if (!empty) state = t.has(el, 'data-user-edited') ? 'done' : 'text';
    else if (suggest) state = isQ ? 'q' : 'sug';
    else if (optional) state = 'opt';
    else state = isQ ? 'q' : 'blank';
    return {
      id: attrOr(t, el, 'data-id'), tag: t.tag(el), text, state, edit, suggest, basis: norm(t.attr(el, 'data-basis')), proof: readProof(t, el), aiAnswer: norm(t.attr(el, 'data-ai-answer')), optional,
      isQ, q: norm(t.attr(el, 'data-q')), ac: attrOr(t, el, 'data-ac'), level: attrOr(t, el, 'data-level'), path: attrOr(t, el, 'data-path'), journey: attrOr(t, el, 'data-journey'),
      userEdited: t.has(el, 'data-user-edited'), agentEdited: t.has(el, 'data-agent-edited'), ask: t.has(el, 'data-ask'),
      by: attrOr(t, el, 'data-by'), at: attrOr(t, el, 'data-at'), group: group || ''
    };
  }

  function cellsOf(t, tr) { return t.kids(tr).filter((c) => t.tag(c) === 'td' || t.tag(c) === 'th'); }

  /** A table with its nodes: the header row, the columns, and the body rows with their keys. */
  function tableInfo(t, table) {
    const trs = findAll(t, table, (n) => t.tag(n) === 'tr' && closest(t, t.parent(n), (x) => t.tag(x) === 'table') === table);
    const head = trs.find((tr) => t.tag(t.parent(tr)) === 'thead') ||
      trs.find((tr) => { const c = cellsOf(t, tr); return c.some((x) => t.tag(x) === 'th') && !c.some((x) => t.tag(x) === 'td'); });
    const cols = head ? cellsOf(t, head).map((th) => ({ key: attrOr(t, th, 'data-col') || slug(line(t, th)), label: line(t, th), lock: t.has(th, 'data-lock') })) : [];
    const seen = {};
    const rows = trs.filter((tr) => tr !== head).map((tr, i) => {
      const cells = cellsOf(t, tr);
      const label = cells.length ? line(t, cells[0]) : '';
      const state = attrOr(t, tr, 'data-state');
      // The key of a row: data-state, else the slug of the first cell. With no letter or digit there, r<n> (n from 1).
      // A repeated key gets -2, -3.
      const s = slug(label);
      let key = state || (s !== 'x' || /^x$/i.test(norm(label)) ? s : 'r' + (i + 1));
      seen[key] = (seen[key] || 0) + 1;
      if (seen[key] > 1) key = key + '-' + seen[key];
      return { tr, cells, key, state, label };
    });
    return { head, cols, rows };
  }
  function readTable(t, table) {
    const ti = tableInfo(t, table);
    return {
      cols: ti.cols,
      rows: ti.rows.map((r) => ({ key: r.key, state: r.state, label: r.label, cells: r.cells.map((c) => readValue(t, c)) }))
    };
  }

  /** A part: its name, its title, its values (text blocks and list items) and its table. */
  function readPart(t, el) {
    const name = attrOr(t, el, 'data-part');
    const part = { name, title: '', values: [], table: null, list: '' };
    const tag = t.tag(el);
    if (tag === 'table') part.table = readTable(t, el);
    else if (tag === 'ol' || tag === 'ul') {
      part.list = tag;
      t.kids(el).filter((c) => t.tag(c) === 'li').forEach((li) => part.values.push(readValue(t, li)));
    } else if (isValueEl(t, el)) part.values.push(readValue(t, el));
    else {
      let group = '';
      const rec = (n) => t.kids(n).forEach((c) => {
        const ct = t.tag(c);
        if (isFnEl(t)(c)) return;
        if (isHeading(t, c)) {
          if (n === el && !part.title && !part.values.length && !part.table) part.title = line(t, c);
          else group = line(t, c);
          return;
        }
        if (ct === 'table') { if (!part.table) part.table = readTable(t, c); return; }
        if (ct === 'li') { part.values.push(readValue(t, c, group)); return; }
        if (ct === 'ol' || ct === 'ul') { part.list = part.list || ct; rec(c); return; }
        if (isValueEl(t, c)) { part.values.push(readValue(t, c, group)); return; }
        rec(c);
      });
      rec(el);
    }
    part.title = part.title || PART_TITLES[name] || name;
    return part;
  }

  function readFunction(t, el, screen) {
    const f = {
      id: attrOr(t, el, 'data-id'), k: attrOr(t, el, 'data-k'), screen, name: '', type: attrOr(t, el, 'data-type'),
      review: { state: attrOr(t, el, 'data-review'), by: attrOr(t, el, 'data-review-by'), at: attrOr(t, el, 'data-review-at') },
      parts: [], partNames: [], criteria: [], questions: []
    };
    t.kids(el).forEach((c) => {
      const pn = t.attr(c, 'data-part');
      if (!pn) return;
      f.partNames.push(pn);
      if (pn === 'name') f.name = line(t, c);
      else if (pn === 'criteria') f.criteria = findAll(t, c, (n) => t.has(n, 'data-ac')).map((n) => readValue(t, n));
      else if (pn === 'questions') f.questions = findAll(t, c, (n) => t.has(n, 'data-q')).map((n) => readValue(t, n));
      else f.parts.push(readPart(t, c));
    });
    return f;
  }

  function readNote(t, el, owner) {
    const h = t.kids(el).find((c) => isHeading(t, c));
    const body = findAll(t, el, (n) => n !== h && t.has(n, 'data-edit'))[0];
    return {
      id: attrOr(t, el, 'data-id'), owner, by: attrOr(t, el, 'data-by'), at: attrOr(t, el, 'data-at'),
      title: h ? readValue(t, h) : null, text: body ? readValue(t, body) : null
    };
  }

  function readComment(t, el) {
    return {
      id: attrOr(t, el, 'data-id'), on: attrOr(t, el, 'data-on'), type: attrOr(t, el, 'data-type') || 'note',
      by: attrOr(t, el, 'data-by'), at: attrOr(t, el, 'data-at'), resolved: t.attr(el, 'data-resolved') === '1', text: t.text(el)
    };
  }

  function readLayer(t, el) {
    const layer = layerKind(t, el);
    const id = layerId(t, el);
    const L = {
      id, layer, label: attrOr(t, el, 'data-label') || id, status: attrOr(t, el, 'data-status'), source: attrOr(t, el, 'data-source'),
      parts: [], functions: [], notes: [], comments: []
    };
    t.kids(el).forEach((c) => {
      const pn = t.attr(c, 'data-part');
      if (pn === 'comments') L.comments = t.kids(c).filter((x) => hasClass(t, x, 'comment')).map((x) => readComment(t, x));
      else if (pn === 'note') L.notes.push(readNote(t, c, id));
      else if (pn === 'functions') {
        const h = t.kids(c).find((x) => isHeading(t, x));
        L.parts.push({ name: 'functions', title: h ? line(t, h) : PART_TITLES.functions, values: [], table: null, list: '' });
      } else if (pn) L.parts.push(readPart(t, c));
    });
    L.functions = findAll(t, el, isFnEl(t)).map((f) => readFunction(t, f, layer === 'screen' ? id : ''));
    return L;
  }

  /**
   * The model of a spec: { product, screens, products, ids, acs, missingIds }.
   * product and each screen: { id, layer, label, status, source, parts, functions, notes, comments }.
   * A function: { id, k, screen, name, type, review, parts, partNames, criteria, questions }.
   */
  function read(t) {
    const m = { product: null, screens: [], products: 0, ids: [], acs: [], missingIds: 0 };
    walk(t, t.root, (n) => {
      const id = t.attr(n, 'data-id');
      if (id !== null) m.ids.push(id);
      else if (needsId(t, n)) m.missingIds++;
      if (t.has(n, 'data-ac')) {
        const fn = closest(t, n, isFnEl(t)), L = closest(t, n, isLayerEl(t));
        m.acs.push({ ac: attrOr(t, n, 'data-ac'), screen: L ? layerId(t, L) : '', k: fn ? attrOr(t, fn, 'data-k') : '', inFunction: !!fn });
      }
    });
    findAll(t, t.root, isLayerEl(t)).forEach((el) => {
      const L = readLayer(t, el);
      if (L.layer === 'product') { m.products++; if (!m.product) m.product = L; } else m.screens.push(L);
    });
    return m;
  }

  /* ---------------- Stable ids ---------------- */

  /** The name of the part that holds el, inside its function when it has one. */
  function partNameOf(t, el, fn) {
    const p = closest(t, el, (n) => n === fn || (t.has(n, 'data-part') && t.attr(n, 'data-part') !== 'functions'));
    return p && p !== fn ? t.attr(p, 'data-part') : 'text';
  }

  /**
   * Gives each [data-edit], [data-q], function section and note section a data-id when it has none.
   * Existing ids never change. Returns the count of ids added.
   */
  function assignIds(t) {
    const taken = new Set();
    walk(t, t.root, (n) => { const id = t.attr(n, 'data-id'); if (id !== null) taken.add(id); });
    const uniq = (base) => {
      if (!taken.has(base)) { taken.add(base); return base; }
      for (let i = 2; ; i++) { const id = base + '-' + i; if (!taken.has(id)) { taken.add(id); return id; } }
    };
    const nextNum = (prefix) => { for (let i = 1; ; i++) if (!taken.has(prefix + i)) { taken.add(prefix + i); return prefix + i; } };
    const tables = new Map();
    let added = 0;
    walk(t, t.root, (el) => {
      if (!needsId(t, el) || t.has(el, 'data-id')) return;
      const L = closest(t, el, isLayerEl(t));
      const lid = L ? layerId(t, L) : 'spec';
      const fn = closest(t, el, isFnEl(t));
      const owner = fn && fn !== el ? lid + '.f' + plainK(attrOr(t, fn, 'data-k') || 'x') : lid;
      const note = closest(t, t.parent(el), isNoteEl(t));
      const tag = t.tag(el);
      let id;
      if (fn === el) id = uniq(lid + '.f' + plainK(attrOr(t, el, 'data-k') || 'x'));
      else if (t.has(el, 'data-ac')) id = uniq('ac:' + t.attr(el, 'data-ac'));
      else if (isNoteEl(t)(el)) id = nextNum(lid + '.n');
      else if (note && t.attr(note, 'data-id')) id = uniq(t.attr(note, 'data-id') + (isHeading(t, el) ? '.title' : '.text'));
      else if (t.has(el, 'data-q')) {
        // n is the place of the question in its owner at the first assemble. A later question takes the next free number.
        const ownerEl = (fn && fn !== el ? fn : L) || t.root;
        const qs = findAll(t, ownerEl, (n) => t.has(n, 'data-q') && closest(t, n, isFnEl(t)) === (fn && fn !== el ? fn : null));
        const n = qs.indexOf(el) + 1;
        id = n > 0 && !taken.has(owner + '.q' + n) ? uniq(owner + '.q' + n) : nextNum(owner + '.q');
      } else if (tag === 'td' || tag === 'th') {
        const table = closest(t, el, (n) => t.tag(n) === 'table');
        const tr = closest(t, el, (n) => t.tag(n) === 'tr');
        let rk = 'head', col = 'c1';
        if (table && tr) {
          if (!tables.has(table)) tables.set(table, tableInfo(t, table));
          const ti = tables.get(table);
          const row = ti.rows.find((r) => r.tr === tr);
          const cells = row ? row.cells : cellsOf(t, tr);
          const idx = cells.indexOf(el);
          if (row) rk = row.key;
          col = ti.cols[idx] ? ti.cols[idx].key : 'c' + (idx + 1);
        }
        id = uniq([owner, partNameOf(t, el, fn), slug(rk), slug(col)].join('.'));
      } else if (tag === 'li') {
        // A list item (a journey): <owner>.<part>.<n>, n its place in the part at the first assemble, from 1.
        // A later item takes the next free number.
        const pn = partNameOf(t, el, fn);
        const partEl = closest(t, el, (x) => t.has(x, 'data-part') && t.attr(x, 'data-part') === pn) || t.parent(el);
        const items = findAll(t, partEl, (x) => t.tag(x) === 'li' && t.has(x, 'data-edit') && !t.has(x, 'data-ac') && !t.has(x, 'data-q'));
        const prefix = owner + '.' + pn + '.';
        const n = items.indexOf(el) + 1;
        id = n > 0 && !taken.has(prefix + n) ? uniq(prefix + n) : nextNum(prefix);
      } else id = uniq(owner + '.' + partNameOf(t, el, fn));
      t.set(el, 'data-id', id);
      added++;
    });
    return added;
  }

  /* ---------------- Values of the model ---------------- */

  function layers(model) { return (model.product ? [model.product] : []).concat(model.screens); }

  /**
   * Every value of the model with its place: { v, layer, screen, k, fn, part, title, col, row }.
   * Notes and comments are not values.
   */
  function values(model) {
    const out = [];
    const addPart = (base, p) => {
      p.values.forEach((v) => out.push(Object.assign({ v, part: p.name, title: p.title, col: '', row: '' }, base)));
      if (p.table) p.table.rows.forEach((r) => r.cells.forEach((v, i) => {
        out.push(Object.assign({ v, part: p.name, title: p.title, col: p.table.cols[i] ? p.table.cols[i].label : 'Column ' + (i + 1), colKey: p.table.cols[i] ? p.table.cols[i].key : '', row: i === 0 ? '' : r.label, rowKey: r.key, rowName: rowName(p, r) }, base));
      }));
    };
    layers(model).forEach((L) => {
      const base = { layer: L.layer, screen: L.layer === 'screen' ? L.id : '', where: L.label, k: '', fn: '' };
      L.parts.forEach((p) => addPart(base, p));
      L.functions.forEach((f) => {
        const fb = { layer: 'function', screen: f.screen, where: L.label, k: f.k, fn: f.name };
        f.parts.forEach((p) => addPart(fb, p));
        f.criteria.forEach((v) => out.push(Object.assign({ v, part: 'criteria', title: PART_TITLES.criteria, col: '', row: '' }, fb)));
        f.questions.forEach((v) => out.push(Object.assign({ v, part: 'questions', title: PART_TITLES.questions, col: '', row: '' }, fb)));
      });
    });
    return out;
  }

  /* ---------------- The question of an open point. A person reads it alone, so it names its subject in plain words ---------------- */
  function quote(s) { const t = norm(s); return '"' + (t.length > 90 ? t.slice(0, 87).trim() + '...' : t) + '"'; }
  // The name of a row: its first cell, or the suggested value of that cell. A step of the status flow needs both ends
  function rowName(p, r) {
    const said = (c) => (c ? norm(c.text || c.suggest).replace(/^\(new\)$/i, 'New') : '');
    if (p.name === 'flow' && r.cells.length > 2) return 'the step from ' + quote(said(r.cells[0])) + ' to ' + quote(said(r.cells[2]));
    const n = norm(r.label) || said(r.cells[0]);
    return n ? quote(n) : '';
  }
  const CELL_ASK = {
    'metrics.metric': () => 'Which number shows that this release works?',
    'metrics.today': (r) => 'What is ' + r + ' today?',
    'metrics.target': (r) => 'What is the target for ' + r + '?',
    'metrics.how-it-is-measured': (r) => 'How do we measure ' + r + '?',
    'users.what-they-do-here': (r) => 'What does ' + r + ' do here?',
    'goals.statement': (r) => 'What are the ' + r.replace(/"/g, '').toLowerCase() + ' of this release?',
    'data.source': (r) => 'Where does the data of ' + r + ' come from?',
    'quality.requirement': (r) => 'What must the product do for ' + r + '?',
    'quality.how-it-is-checked': (r) => 'How do we check ' + r + '?',
    'states.what-shows': (r) => 'What does a person see in the state ' + r + '?',
    'states.when-it-happens': (r) => 'When does the state ' + r + ' happen?',
    'flow.who-can-do-it': (r) => 'Who can do ' + r + '?',
    'flow.condition': (r) => 'When is ' + r + ' allowed?',
    notes: (r) => 'Is there more to know about ' + r + '?'
  };
  const VALUE_ASK = {
    problem: () => 'Which problem does this product solve?',
    where: (o) => 'Where is ' + o + ' in the product?',
    purpose: (o) => 'What is ' + o + ' for?',
    access: (o) => 'Who can open ' + o + '?',
    priority: (o) => 'How important is ' + o + ' for this release?',
    who: (o) => 'Who can use ' + o + '?',
    'which-data': (o) => 'Which data does a person see in ' + o + '?',
    interaction: (o) => 'How does ' + o + ' work?',
    components: (o) => 'Which components build ' + o + '?',
    calculations: (o) => 'How are the numbers of ' + o + ' worked out?',
    journeys: () => 'Which journey would stop the release if it broke?',
    notes: (o) => 'Is there more to know about ' + o + '?'
  };
  // An id of the file says nothing to a reader: "row r1", "orders.f2", "orders-2.3"
  const FILE_ID = /\brow\s+r?\d+\b|\br\d+\b|\b[a-z][\w-]*\.f\d+\b|\b[a-z][\w]*-\d+\.\d+\b/i;

  function pointLabel(x) {
    const v = x.v;
    if (v.isQ) return v.q || 'Open question';
    const on = quote(x.fn || x.where);
    if (v.ac) return v.suggest ? 'Is this check of ' + on + ' right?' : 'What must be true before ' + on + ' is done?';
    if (x.col) {
      const ask = CELL_ASK[x.part + '.' + x.colKey] || CELL_ASK[x.colKey];
      // The first cell is the name of its row. A row with no name at all is a FAIL in check()
      const row = x.rowName || 'a row of ' + quote(x.title);
      return ask ? ask(row) : 'What is the ' + quote(x.col) + ' of ' + row + '?';
    }
    if (v.group) return 'What is the ' + quote(v.group) + ' of ' + on + '?';
    return VALUE_ASK[x.part] ? VALUE_ASK[x.part](on) : 'What is the ' + quote(x.title) + ' of ' + on + '?';
  }

  /**
   * The open points: empty editable values with a suggestion or with none, and open questions.
   * tier: 'ask' needs a person (a blank, a question, or a suggestion that the agent marked data-ask).
   * 'assume' is an AI assumption: a suggestion with its basis. A person reviews it, and may accept all of them at once.
   */
  function openPoints(model) {
    return values(model).filter((x) => OPEN.indexOf(x.v.state) >= 0).map((x) => ({
      id: x.v.id, layer: x.layer, screen: x.screen, k: x.k, part: x.part, label: pointLabel(x), state: x.v.state, suggest: x.v.suggest, basis: x.v.basis, proof: x.v.proof,
      tier: x.v.state === 'sug' && !x.v.ask ? 'assume' : 'ask'
    }));
  }

  function criteria(model) {
    const out = [];
    model.screens.forEach((s) => s.functions.forEach((f) => f.criteria.forEach((v) => out.push({
      id: v.id, ac: v.ac, screen: s.id, k: f.k, level: v.level || 'story', path: v.path || '', journey: v.journey || '', text: v.text, state: v.state, suggest: v.suggest, basis: v.basis
    }))));
    return out;
  }

  /** "Given a, when b, then c" as its three parts. Another form gives null. */
  function gwt(text) {
    const m = /^given\s+(.+?),?\s+when\s+(.+?),?\s+then\s+(.+)$/i.exec(norm(text));
    return m ? { given: m[1], when: m[2], then: m[3] } : null;
  }

  /* ---------------- Key journeys and their E2E criteria ---------------- */

  // "Title: 1. Orders 2: create an order. 2. Orders 1: find it." The title is optional
  function journeySteps(text) {
    const t = norm(text), m = /^(.*?):\s+(?=1[.)]\s)/.exec(t);
    const body = m ? t.slice(m[0].length) : t;
    let parts = body.split(/\s(?=\d+[.)]\s)/).map((s) => s.replace(/^\d+[.)]\s+/, '').trim()).filter(Boolean);
    if (parts.length < 2) parts = body.split(/(?<=\.)\s+(?=[A-Z])/).map((s) => s.trim()).filter(Boolean);
    return { title: m ? m[1] : '', steps: parts };
  }
  // "SOPs 1: find the SOP" or "Runs 3 or Runs 4: approve" or "Orders 2, create an order"
  function stepRefs(step) {
    const m = /^((?:[A-Za-z][\w ]*?\s\d+)(?:\s+(?:or|and)\s+[A-Za-z][\w ]*?\s\d+)*)\s*[:,]\s*(.+)$/.exec(step);
    if (!m) return { refs: [], what: step };
    const refs = m[1].split(/\s+(?:or|and)\s+/).map((r) => /^(.*?)\s(\d+)$/.exec(r.trim())).filter(Boolean).map((x) => ({ label: x[1], k: x[2] }));
    return { refs, what: m[2].replace(/\.$/, '') };
  }
  /** data-journey of a criterion: journey numbers, or the word "server" for a rule that only the server can enforce. */
  function journeyRefs(c) { return String(c.journey || '').split(/[\s,]+/).filter(Boolean); }

  /**
   * The key journeys: [{ n, id, title, steps: [{ refs: [{ label, k, screen }], what }], checks }]
   * n is the number in the id (product.journeys.2), so it stays when another journey goes away. checks: the E2E criteria that name n.
   */
  function journeys(model) {
    const part = model.product ? partOf(model.product, 'journeys') : null;
    if (!part) return [];
    const e2e = criteria(model).filter((c) => c.level === 'e2e');
    const same = (s, label) => norm(s.label).toLowerCase() === norm(label).toLowerCase() || s.id.toLowerCase() === norm(label).toLowerCase();
    return part.values.map((v, i) => {
      const n = (/\.(\d+)$/.exec(v.id || '') || [])[1] || String(i + 1), j = journeySteps(v.text || v.suggest);
      const steps = j.steps.map((s) => {
        const r = stepRefs(s);
        r.refs.forEach((x) => { const sc = model.screens.find((y) => same(y, x.label)); x.screen = sc ? sc.id : ''; });
        return r;
      });
      return { n, id: v.id, title: j.title, text: v.text || v.suggest, steps, checks: e2e.filter((c) => journeyRefs(c).indexOf(n) >= 0) };
    }).filter((j) => j.text);
  }

  /** The E2E plan: each journey is proved, each E2E criterion has a reason, each P0 function is on a journey. */
  function testPlanIssues(model) {
    const out = [], add = (kind, level, msg) => out.push({ kind, level, msg });
    const js = journeys(model), name = (j) => 'journey ' + j.n + (j.title ? ' (' + j.title + ')' : '');
    const on = (j, screen, k) => j.steps.some((s) => s.refs.some((r) => r.screen === screen && r.k === String(k)));
    js.filter((j) => !j.checks.length).forEach((j) => add('unproved', 'WARN', name(j) + ' has no E2E check. Give the criterion that proves its end result data-level="e2e" data-journey="' + j.n + '"'));
    criteria(model).forEach((c) => {
      const refs = journeyRefs(c), at = 'data-ac "' + c.ac + '"';
      if (c.level !== 'e2e') { if (refs.length) add('reason', 'WARN', at + ' has data-journey, and it is not an e2e criterion'); return; }
      if (!refs.length) add('reason', 'WARN', at + ' is e2e and does not say why. Set data-journey to a journey number, or to "server" for a rule that only the server can enforce. Else test it in a story');
      refs.filter((r) => r !== 'server').forEach((r) => {
        const j = js.find((x) => x.n === r);
        if (!j) add('reason', 'FAIL', at + ': data-journey "' + r + '" is not a key journey of the product');
        else if (!on(j, c.screen, c.k)) add('reason', 'WARN', at + ' proves ' + name(j) + ', and its function ' + c.screen + ' ' + c.k + ' is not a step of it');
      });
    });
    if (js.length) rollups(model).screens.forEach((s) => s.functions.forEach((f) => {
      if (/^P0\b/i.test(norm(f.priority)) && !js.some((j) => on(j, s.id, f.k))) add('p0', 'WARN', 'function ' + s.id + ' ' + f.k + ' (' + f.name + ') is P0 and is on no key journey. Add it to a journey, or lower its priority');
    }));
    return out;
  }

  /* ---------------- Roll-ups ---------------- */

  function partOf(owner, name) { return (owner.parts || []).find((p) => p.name === name) || null; }
  function firstValue(owner, name) { const p = partOf(owner, name); return p && p.values.length ? p.values[0] : null; }
  function escRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /** The role names in a text, by the known roles first. The rest, split at commas and "and", are unknown names. */
  function roleNames(text, known) {
    // The replace mark of a template (a star) is not part of a name.
    const unmark = (s) => String(s).replace(/\u2605/g, '');
    let rest = ' ' + unmark(text).replace(/\([^)]*\)/g, ' ') + ' ';
    const found = [];
    known.slice().sort((a, b) => b.length - a.length).forEach((k) => {
      const re = new RegExp('(^|[^A-Za-z0-9])' + escRe(norm(unmark(k))) + 's?(?=[^A-Za-z0-9]|$)', 'gi');
      if (re.test(rest)) { found.push(k); rest = rest.replace(re, '$1,'); }
    });
    const unknown = rest.split(/,|;|\/|&|\n|\band\b|\bor\b/i).map(norm).filter((s) => /[A-Za-z]/.test(s));
    return { found, unknown };
  }

  /**
   * The roll-ups of contract section 1:
   *   screens: [{ id, label, purpose, functions: [{ k, name, type, priority, prioritySuggested }] }]
   *   roles: { known, used, unknown: [{ role, ids }] }: L1 roles against "Who can open" and "Who can do it"
   */
  function rollups(model) {
    const screens = model.screens.map((s) => {
      const pv = firstValue(s, 'purpose');
      return {
        id: s.id, label: s.label, purpose: pv ? pv.text : '',
        functions: s.functions.map((f) => {
          const pr = firstValue(f, 'priority');
          return { k: f.k, name: f.name, type: f.type, priority: pr ? pr.text || pr.suggest : '', prioritySuggested: !!pr && !pr.text && !!pr.suggest };
        })
      };
    });
    const users = model.product ? partOf(model.product, 'users') : null;
    const known = users && users.table ? users.table.rows.map((r) => r.label).filter(Boolean) : [];
    const used = [], unknownMap = {}, unknownOrder = [];
    const scan = (v) => {
      const text = v.text || v.suggest;
      if (!text) return;
      const r = roleNames(text, known);
      r.found.forEach((k) => uniqPush(used, k));
      r.unknown.forEach((u) => {
        uniqPush(used, u);
        if (!unknownMap[u]) { unknownMap[u] = []; unknownOrder.push(u); }
        uniqPush(unknownMap[u], v.id || '(no id)');
      });
    };
    model.screens.forEach((s) => {
      const p = partOf(s, 'access');
      if (p) p.values.forEach(scan);
      s.functions.forEach((f) => { const w = partOf(f, 'who'); if (w) w.values.forEach(scan); });
    });
    return { screens, roles: { known, used, unknown: unknownOrder.map((u) => ({ role: u, ids: unknownMap[u] })) } };
  }

  /* ---------------- Markdown ---------------- */

  function shown(v) {
    if (v.state === 'lock' || v.state === 'text' || v.state === 'done') return v.text;
    if (v.suggest) return 'Not decided. Suggested: ' + v.suggest + (v.basis ? ' (' + v.basis + ')' : '');
    if (v.state === 'opt') return '';
    return v.isQ ? 'Not answered.' : 'Not filled in';
  }
  // A table cell cannot hold a line break in Markdown: it becomes <br>.
  function mdCell(s) { return String(s).replace(/\|/g, '\\|').replace(/\n/g, '<br>'); }
  function mdTable(table) {
    if (!table.cols.length && !table.rows.length) return '';
    const cols = table.cols.length ? table.cols.map((c) => c.label) : table.rows[0].cells.map((c, i) => 'Column ' + (i + 1));
    let out = '| ' + cols.map(mdCell).join(' | ') + ' |\n| ' + cols.map(() => '---').join(' | ') + ' |\n';
    table.rows.forEach((r) => { out += '| ' + r.cells.map((c) => mdCell(shown(c))).join(' | ') + ' |\n'; });
    return out + '\n';
  }
  // What a person decided can differ from the suggestion, so the proof of the suggestion is then not shown
  function mdProof(v) {
    if (!v.proof || v.state === 'done') return '';
    const e = v.proof.example;
    let out = v.proof.facts.map((f) => '  - ' + f.source + ': ' + f.says + (f.where ? ' (' + f.where + ')' : '') + '\n').join('');
    if (e) {
      out += '  - Example: ' + [e.about].concat(e.rows.map((r) => r[0] + ': ' + r.slice(1).map((c, i) => (e.head[i + 1] ? e.head[i + 1].text + ' ' : '') + c).join(', ') + '.')).filter(Boolean).join(' ') + '\n';
      if (e.so) out += '  - So: ' + e.so + '\n';
      if (e.checked) out += '  - Checked: ' + e.checked + '\n';
    }
    return out;
  }
  function mdQuestion(v) {
    return '- ' + (v.q || 'Question') + ' ' + ind(v.text ? 'Answer: ' + v.text : shown(v)) + '\n' + mdProof(v);
  }
  function mdCriterion(v) { return '- [ ] ' + v.ac + ' (' + (v.level || 'story') + (v.path ? ', ' + v.path : '') + (v.journey ? ', ' + (v.journey === 'server' ? 'server rule' : 'journey ' + v.journey) : '') + ') ' + ind(shown(v)) + '\n'; }
  function mdList(vals) {
    let out = '', group = '';
    vals.forEach((v) => {
      if (v.group && v.group !== group) { group = v.group; out += '\n' + group + ':\n\n'; }
      const s = shown(v);
      if (s) out += '- ' + ind(s) + '\n';
    });
    return out + '\n';
  }
  /** A part of the product or a screen, under its own heading */
  function mdPart(p) {
    let out = '';
    if (p.name === 'questions') out += p.values.map(mdQuestion).join('') + '\n';
    else if (p.list || p.values.length > 1 || p.values.some((v) => v.group)) out += mdList(p.values);
    else if (p.values.length) { const s = shown(p.values[0]); if (s) out += s + '\n\n'; }
    if (p.table) out += mdTable(p.table);
    return out;
  }
  /** A part of a function: a one-line part is a list item, a table or a list has a label line */
  function mdFnPart(p) {
    if (p.table) return '\n' + p.title + ':\n\n' + mdTable(p.table);
    if (p.list || p.values.length > 1) return '\n' + p.title + ':\n\n' + mdList(p.values);
    const s = p.values.length ? shown(p.values[0]) : '';
    return s ? '- ' + p.title + ': ' + ind(s) + '\n' : '';
  }
  function mdFunction(f) {
    let out = '\n#### ' + f.k + ' ' + f.name + '\n\n';
    if (f.review.state === 'ok') out += 'Looks right: ' + f.review.by + ', ' + f.review.at + '\n\n';
    out += f.parts.map(mdFnPart).join('');
    if (f.criteria.length) out += '\n' + PART_TITLES.criteria + ':\n\n' + f.criteria.map(mdCriterion).join('') + '\n';
    if (f.questions.length) out += '\n' + PART_TITLES.questions + ':\n\n' + f.questions.map(mdQuestion).join('') + '\n';
    return out;
  }
  function mdScreens(ru) {
    let out = '\n### Screens\n\n| Screen | Purpose | Functions |\n| --- | --- | --- |\n';
    ru.screens.forEach((s) => {
      const fns = s.functions.map((f) => f.k + ' ' + f.name + ' (' + (f.priority ? f.priority + (f.prioritySuggested ? ' suggested' : '') : 'no priority') + ')').join('; ');
      out += '| ' + [s.label, s.purpose, fns].map(mdCell).join(' | ') + ' |\n';
    });
    return out + '\n';
  }
  function mdLayer(L, model) {
    let out = '\n## ' + L.label + '\n\n';
    if (L.status) out += 'Status: ' + L.status + '\n\n';
    if (L.source) out += 'Source: ' + L.source + '\n\n';
    let screensDone = L.layer !== 'product';
    L.parts.forEach((p) => {
      if (p.name === 'functions') {
        out += '\n### ' + p.title + '\n\n' + L.functions.map(mdFunction).join('');
        return;
      }
      out += '\n### ' + p.title + '\n\n' + mdPart(p);
      // The screens table (a roll-up) follows the success metrics, where the scope table was.
      if (!screensDone && p.name === 'metrics') { out += mdScreens(rollups(model)); screensDone = true; }
    });
    if (!screensDone) out += mdScreens(rollups(model));
    L.notes.forEach((n) => {
      out += '\n### ' + (n.title ? n.title.text : 'Note') + '\n\n' + (n.text && n.text.text ? n.text.text + '\n\n' : '') + (n.by ? 'Added by ' + n.by + '.\n\n' : '');
    });
    if (L.comments.length) {
      out += '\n### Comments\n\n';
      L.comments.forEach((c) => { out += '- [' + c.type + '] on ' + c.on + ', ' + c.by + ', ' + c.at + (c.resolved ? ' (resolved)' : '') + ': ' + ind(c.text) + '\n'; });
      out += '\n';
    }
    return out;
  }

  /** The spec as Markdown. opts.title: the system name. opts.screen: only this screen. */
  function markdown(model, opts) {
    opts = opts || {};
    const title = opts.title || (model.product ? model.product.label : 'Spec');
    let md;
    if (opts.screen) {
      const s = model.screens.find((x) => x.id === opts.screen);
      md = '# ' + title + ': ' + (s ? s.label : opts.screen) + '\n' + (s ? mdLayer(s, model) : '\nNo screen "' + opts.screen + '".\n');
    } else md = '# ' + title + ': requirement spec\n' + layers(model).map((L) => mdLayer(L, model)).join('');
    return md.replace(/\n{3,}/g, '\n\n');
  }

  /* ---------------- Review lines ---------------- */

  function acceptedMap(log) {
    const m = {};
    (log || []).forEach((a) => { if (a.t === 'accept') m[a.id] = a.text; else if (a.t === 'set' || a.t === 'answer') delete m[a.id]; });
    return m;
  }
  function baseIndex(baseline) {
    const b = { edits: {}, oks: {}, notes: {}, comments: {} };
    if (!baseline) return b;
    values(baseline).forEach((x) => { if (x.v.userEdited && x.v.id) b.edits[x.v.id] = x.v.at + '|' + x.v.text; });
    layers(baseline).forEach((L) => {
      L.functions.forEach((f) => { if (f.id && f.review.state === 'ok') b.oks[f.id] = f.review.at || '1'; });
      L.notes.forEach((n) => { if (n.id) b.notes[n.id] = noteText(n); });
      L.comments.forEach((c) => { b.comments[c.id || 'text:' + c.text] = c.resolved; });
    });
    return b;
  }
  function noteText(n) { return { title: n.title ? n.title.text : '', text: n.text ? n.text.text : '' }; }

  /**
   * The review actions of a model that are not in the baseline (the model of the spec as the file has it).
   * log: the action log of the page, [{ t: 'accept' | 'set' | 'answer', id, text }]. It tells an accept from a typed value.
   * Returns [{ verb, id, args, by, at }]. Each item carries the author and the time of its element.
   */
  function reviewItems(model, baseline, log) {
    const b = baseIndex(baseline), acc = acceptedMap(log), out = [];
    layers(model).forEach((L) => {
      values({ product: L.layer === 'product' ? L : null, screens: L.layer === 'screen' ? [L] : [] }).forEach((x) => {
        const v = x.v;
        if (!v.userEdited || !v.by || !v.id) return;
        if (b.edits[v.id] === v.at + '|' + v.text) return;
        if (acc[v.id] !== undefined && lines(acc[v.id]) === v.text) out.push({ verb: 'accept', id: v.id, args: {}, by: v.by, at: v.at });
        else out.push({ verb: v.isQ ? 'answer' : 'set', id: v.id, args: { text: v.text }, by: v.by, at: v.at });
      });
      L.functions.forEach((f) => {
        if (f.id && f.review.state === 'ok' && b.oks[f.id] !== (f.review.at || '1')) out.push({ verb: 'ok', id: f.id, args: {}, by: f.review.by, at: f.review.at });
      });
      L.notes.forEach((n) => {
        if (!n.id) return;
        const st = noteText(n), old = b.notes[n.id];
        if (!old || old.title !== st.title || old.text !== st.text) out.push({ verb: 'section', id: n.id, args: st, by: n.by, at: n.at });
      });
      L.comments.forEach((c) => {
        const key = c.id || 'text:' + c.text;
        if (!(key in b.comments)) out.push({ verb: 'comment', id: c.on, args: { type: c.type, text: c.text, cid: c.id, resolved: c.resolved }, by: c.by, at: c.at });
        else if (c.resolved && !b.comments[key] && c.id) out.push({ verb: 'resolve', id: c.id, args: {}, by: '', at: '' });
      });
    });
    return out;
  }

  function esc1(s) { return String(s).replace(/\r/g, '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n'); }
  function pad(v) { return (v + '        ').slice(0, 8); }
  function formatItem(a) {
    if (a.verb === 'set' || a.verb === 'answer') return pad(a.verb) + a.id + ' :: ' + esc1(a.args.text);
    if (a.verb === 'comment') return pad(a.verb) + a.id + ' [' + (a.args.type || 'note') + '] :: ' + esc1(a.args.text);
    if (a.verb === 'section') return pad(a.verb) + a.id + ' :: ' + esc1(a.args.title) + ' :: ' + esc1(a.args.text);
    return pad(a.verb) + a.id;
  }
  /** The review lines: ['accept  <id>', 'set     <id> :: text', ...] */
  function reviewLines(model, baseline, log) { return reviewItems(model, baseline, log).map(formatItem); }
  /** The review text: the header, the fields of head (module, key, by, at), "---", then the lines. */
  function reviewText(lines, head) {
    head = head || {};
    return [REVIEW_HEADER].concat(['module', 'key', 'by', 'at'].map((k) => k + ': ' + (head[k] || ''))).concat(['---']).concat(lines).join('\n') + '\n';
  }

  /* ---------------- Parse a review text ---------------- */

  function unescape1(s) { return s.replace(/\\(n|\\)/g, (m, c) => (c === 'n' ? '\n' : '\\')); }
  function reviewError(msg, line, all) { const e = new Error(msg); e.line = line; e.lines = all || [msg]; return e; }

  /** A review text as { header, lines: [{ verb, id, args, line }] }. A line that cannot be read throws an error with .line. */
  function parseReview(text) {
    const lines = String(text).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').split('\n');
    const first = (lines[0] || '').trim();
    if (first !== REVIEW_HEADER) {
      throw reviewError('line 1: the first line must be "' + REVIEW_HEADER + '". It is: ' + first.slice(0, 60), 1);
    }
    const sep = lines.findIndex((l) => l.trim() === '---');
    if (sep < 0) throw reviewError('line ' + lines.length + ': the review has no line "---" after its header', lines.length);
    const header = {};
    lines.slice(1, sep).forEach((l) => { const m = l.match(/^(\w+):\s*(.*)$/); if (m) header[m[1].toLowerCase()] = m[2].trim(); });
    const items = [], bad = [];
    let firstBad = 0;
    const no = (msg, n) => { bad.push('line ' + n + ': ' + msg); if (!firstBad) firstBad = n; };
    lines.slice(sep + 1).forEach((line, i) => {
      const n = sep + 2 + i;
      if (!line.trim()) return;
      const m = line.match(/^(\w+)\s+(\S+)(.*)$/);
      if (!m || VERBS.indexOf(m[1]) < 0) { no('unknown action: ' + line.slice(0, 60), n); return; }
      const verb = m[1], id = m[2], rest = m[3];
      const a = { verb, id, args: {}, line: n };
      if (verb === 'accept' || verb === 'ok' || verb === 'resolve') {
        if (rest.trim()) { no('"' + verb + '" takes only an id', n); return; }
      } else if (verb === 'set' || verb === 'answer') {
        const v = rest.match(/^\s*::\s?(.*)$/);
        if (!v || !v[1].trim()) { no('"' + verb + '" needs " :: <text>"', n); return; }
        a.args.text = unescape1(v[1]);
      } else if (verb === 'comment') {
        const v = rest.match(/^\s*(?:\[(\w+)\])?\s*::\s?(.*)$/);
        if (!v || !v[2].trim()) { no('"comment" needs "[type] :: <text>"', n); return; }
        a.args.type = (v[1] || 'note').toLowerCase();
        if (COMMENT_TYPES.indexOf(a.args.type) < 0) { no('comment type must be question, change or note', n); return; }
        a.args.text = unescape1(v[2]);
      } else if (verb === 'section') {
        const v = rest.match(/^\s*::\s?(.*?)\s::\s?(.*)$/);
        if (!v || !v[1].trim()) { no('"section" needs " :: <title> :: <text>"', n); return; }
        a.args.title = unescape1(v[1]).trim();
        a.args.text = unescape1(v[2]);
      }
      items.push(a);
    });
    if (bad.length) throw reviewError(bad.join('\n'), firstBad, bad);
    return { header, lines: items };
  }

  /* ---------------- Apply a review ---------------- */

  /**
   * Applies parsed review items to the tree, by data-id. The merge rules:
   *   - Never write over a text of another person (data-user-edited with another data-by). That is a conflict.
   *     The same person may change their own text in a later round.
   *   - A locked element (no data-edit) is never changed.
   *   - An id that the spec does not have is reported in unknown. The other items are applied.
   * opts: { by, at } for items with no author or time of their own. Else the header of parsed, else 'reviewer' and now.
   * Returns { applied, skipped, unknown, conflicts }: lists of { line, verb, id, msg }.
   */
  function applyReview(t, parsed, opts) {
    opts = opts || {};
    const head = parsed.header || {};
    const defBy = opts.by || head.by || 'reviewer';
    const defAt = opts.at || head.at || new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
    const index = new Map();
    walk(t, t.root, (n) => { const id = t.attr(n, 'data-id'); if (id !== null && !index.has(id)) index.set(id, n); });
    const res = { applied: [], skipped: [], unknown: [], conflicts: [] };
    const say = (list, a, msg) => list.push({ line: a.line || 0, verb: a.verb, id: a.id || '', msg: msg || '' });
    const layerEls = findAll(t, t.root, isLayerEl(t));
    const layerById = (id) => layerEls.find((el) => layerId(t, el) === id) || null;

    function mark(el, by, at) {
      t.set(el, 'data-user-edited', '1');
      if (by) t.set(el, 'data-by', by);
      if (at) t.set(el, 'data-at', at);
      // The proof stays, and it proves the suggestion. So the page must know if the person answered something else
      const sug = t.attr(el, 'data-suggest');
      if (sug && readProof(t, el)) t.set(el, 'data-ai-answer', sug);
      t.unset(el, 'data-suggest');
      t.unset(el, 'data-optional');
      // A decided point needs no person any more
      t.unset(el, 'data-ask');
    }
    function writeValue(a, el, value, by, at) {
      const newText = lines(value);
      const cur = t.text(el);
      if (t.has(el, 'data-user-edited')) {
        if (cur === newText) return say(res.skipped, a, 'already there');
        const owner = attrOr(t, el, 'data-by');
        const curAt = attrOr(t, el, 'data-at');
        if (owner && by && owner === by && (!at || !curAt || at >= curAt)) {
          t.setText(el, value); mark(el, by, at);
          return say(res.applied, a, 'updated own text: ' + norm(newText).slice(0, 60));
        }
        return say(res.conflicts, a, 'the spec has a text of a person here ("' + norm(cur).slice(0, 60) + '"). Not overwritten. Ask the person which text stands');
      }
      if (!t.has(el, 'data-edit')) return say(res.conflicts, a, 'the element is locked (no data-edit). Not changed');
      t.setText(el, value); mark(el, by, at);
      say(res.applied, a, norm(newText).slice(0, 60));
    }
    function commentsBox(layer) {
      let box = t.kids(layer).find((c) => t.attr(c, 'data-part') === 'comments');
      if (!box) box = t.create('aside', { 'data-part': 'comments', hidden: true }, layer);
      return box;
    }
    function commentId(by, at) {
      const ms = Date.parse(at);
      const base = 'c-' + Math.floor((isNaN(ms) ? Date.now() : ms) / 1000) + '-' + slug(by, 16);
      let id = base;
      for (let i = 2; index.has(id); i++) id = base + '-' + i;
      index.set(id, null);
      return id;
    }

    (parsed.lines || []).forEach((a) => {
      const by = a.by || defBy, at = a.at || defAt;
      const el = index.get(a.id) || null;
      if (a.verb === 'set' || a.verb === 'answer') {
        if (!el) return say(res.unknown, a, 'no element has this id');
        writeValue(a, el, a.args.text, by, at);
      } else if (a.verb === 'accept') {
        if (!el) return say(res.unknown, a, 'no element has this id');
        const sug = norm(t.attr(el, 'data-suggest'));
        if (!sug) return t.has(el, 'data-user-edited') ? say(res.skipped, a, 'already decided') : say(res.conflicts, a, 'the element has no suggestion to accept');
        writeValue(a, el, sug, by, at);
      } else if (a.verb === 'ok') {
        if (!el) return say(res.unknown, a, 'no element has this id');
        if (!isFnEl(t)(el)) return say(res.conflicts, a, '"ok" is for a function. This id is not one');
        if (t.attr(el, 'data-review') === 'ok') return say(res.skipped, a, 'already marked');
        t.set(el, 'data-review', 'ok'); t.set(el, 'data-review-by', by); t.set(el, 'data-review-at', at);
        say(res.applied, a, 'Looks right');
      } else if (a.verb === 'resolve') {
        if (!el || !hasClass(t, el, 'comment')) return say(res.unknown, a, 'no comment has this id');
        if (t.attr(el, 'data-resolved') === '1') return say(res.skipped, a, 'already resolved');
        t.set(el, 'data-resolved', '1');
        say(res.applied, a, 'resolved');
      } else if (a.verb === 'comment') {
        const text = lines(a.args.text);
        const cid = a.args.cid || '';
        if (cid && index.has(cid)) {
          const old = index.get(cid);
          if (old && a.args.resolved && t.attr(old, 'data-resolved') !== '1') { t.set(old, 'data-resolved', '1'); return say(res.applied, a, 'resolved'); }
          return say(res.skipped, a, 'the same comment is there');
        }
        if (!el) return say(res.unknown, a, 'no element has this id');
        const layer = closest(t, el, isLayerEl(t));
        if (!layer) return say(res.conflicts, a, 'the element is not in the product or a screen');
        const box = commentsBox(layer);
        const same = t.kids(box).find((c) => hasClass(t, c, 'comment') && t.attr(c, 'data-on') === a.id && t.attr(c, 'data-by') === by && t.text(c) === text);
        if (same) return say(res.skipped, a, 'the same comment is there');
        const id = cid || commentId(by, at);
        if (cid) index.set(cid, null);
        const type = a.args.type || 'note';
        const c = t.create('div', { class: 'comment', 'data-id': id, 'data-on': a.id, 'data-type': type, 'data-by': by, 'data-at': at, 'data-resolved': a.args.resolved ? '1' : null }, box);
        t.setText(c, a.args.text);
        say(res.applied, a, '[' + type + '] ' + norm(text).slice(0, 50));
      } else if (a.verb === 'section') {
        const m = /^([A-Za-z0-9]+)\.n\d+$/.exec(a.id);
        const layer = m ? layerById(m[1]) : null;
        if (!layer) return say(res.unknown, a, 'a note id is <screen>.n<n> or product.n<n>, and its screen must exist');
        const want = { title: lines(a.args.title), text: lines(a.args.text) };
        if (el) {
          const n = readNote(t, el, m[1]);
          const st = noteText(n);
          return st.title === want.title && st.text === want.text ? say(res.skipped, a, 'already there') : say(res.conflicts, a, 'the note exists with another text. Not overwritten');
        }
        const box = t.kids(layer).find((c) => t.attr(c, 'data-part') === 'comments') || null;
        const sec = t.create('section', { 'data-part': 'note', 'data-id': a.id, 'data-by': by, 'data-at': at }, layer, box);
        const mk = { 'data-edit': true, 'data-user-edited': '1', 'data-by': by, 'data-at': at };
        const h = t.create('h3', Object.assign({}, mk, { 'data-id': a.id + '.title' }), sec);
        t.setText(h, a.args.title);
        const d = t.create('div', Object.assign({}, mk, { 'data-id': a.id + '.text' }), sec);
        t.setText(d, a.args.text);
        index.set(a.id, sec);
        say(res.applied, a, want.title.slice(0, 50));
      } else say(res.unknown, a, 'unknown action');
    });
    return res;
  }

  /* ---------------- The prototype code ---------------- */

  /**
   * The badge numbers of each screen in the prototype code. The code of one screen is the top-level function Menu_<id>,
   * and its parts Menu_<id>_<Part>. A function runs to the next line that starts with "function ".
   * Returns { <id>: { keys: [...], code } }.
   */
  function protoScreens(code, ids) {
    const out = {};
    const starts = [];
    const re = /^function\s+([A-Za-z_$][\w$]*)\s*\(/gm;
    let m;
    while ((m = re.exec(code)) !== null) starts.push({ name: m[1], i: m.index });
    const sorted = (ids || []).slice().sort((a, b) => b.length - a.length);
    starts.forEach((s, idx) => {
      const mm = s.name.match(/^Menu_(\w+)$/);
      if (!mm) return;
      const id = sorted.find((x) => mm[1] === x || mm[1].indexOf(x + '_') === 0) || mm[1];
      const body = code.slice(s.i, idx + 1 < starts.length ? starts[idx + 1].i : code.length);
      if (!out[id]) out[id] = { keys: [], code: '' };
      out[id].code += body;
      const kr = /\bdata-(?:k|fn)\s*=\s*\{?\s*(["'])([^"']+)\1/g;
      let k;
      while ((k = kr.exec(body)) !== null) uniqPush(out[id].keys, k[2]);
    });
    return out;
  }

  /* ---------------- Consistency rules ---------------- */

  /**
   * The rules of check-consistency.js on the model, and on the prototype code when it is given.
   * Returns [{ level: 'FAIL' | 'WARN', msg }].
   */
  // The proof is read by a tired person: these are the limits of one look
  function proofFaults(v) {
    const out = [], count = (s) => s.split(' ').filter(Boolean).length, e = v.proof.example;
    if (count(v.basis) > 30) out.push('the reason has ' + count(v.basis) + ' words. Keep it to 30 and put the facts in the proof');
    if (v.proof.facts.length > 3) out.push(v.proof.facts.length + ' facts. Keep the best 3');
    v.proof.facts.forEach((f) => {
      if (!f.says) out.push('the fact "' + f.source + '" says nothing. Write: Source | what it says | where');
      else if (count(f.says) > 20) out.push('the fact of "' + f.source + '" has ' + count(f.says) + ' words. Keep it to 20');
      if (!f.where && f.source !== 'Not proven') out.push('the fact of "' + f.source + '" has no place, so nobody can look it up. Add a link, or a file and its line');
    });
    if (e) {
      if (!e.checked) out.push('the example has no "Checked:" line. Say how the numbers were made');
      if (count(e.about) > 25 || count(e.so) > 25) out.push('a sentence of the example is over 25 words');
      if (e.rows.length > 5 || e.head.length > 4) out.push('the example is over 5 rows or 4 columns');
      if (e.head.length && e.head.filter((c) => c.pick).length !== 1) out.push('the example must mark one column as the answer. Put * before its header');
      if (e.rows.some((r) => r.length !== e.head.length)) out.push('a row of the example has not the same number of cells as its header');
      e.rows.forEach((r) => r.slice(1).forEach((c) => { if (count(c) > 5) out.push('the cell "' + c + '" of the example is an explanation. Write the value in 5 words or fewer, and the reason in "So:"'); }));
    }
    return out;
  }

  function check(model, protoCode) {
    const out = [];
    const FAIL = (msg) => out.push({ level: 'FAIL', msg });
    const WARN = (msg) => out.push({ level: 'WARN', msg });
    const hasCode = typeof protoCode === 'string';
    const code = hasCode ? protoCode : '';

    if (hasCode) {
      if (!/^function\s+App\s*\(/m.test(code)) FAIL('the prototype code has no top-level "function App()". The page shows an error box');
      if (/^\s*import\s[^\n]*\sfrom\s/m.test(code)) FAIL('the prototype code has an import line. Remove it: each export of the adapter is in scope by its name');
      if (/^\s*export\s/m.test(code)) FAIL('the prototype code has an export statement. Remove it: the page takes function App() by its name');
    }

    // Layers
    if (!model.product && !model.screens.length) FAIL('found no article[data-layer] in the spec');
    else if (!model.product) WARN('there is no product layer (article data-layer="product")');
    if (model.products > 1) FAIL('the spec has ' + model.products + ' product layers. It must have one');
    if (model.product && model.product.functions.length) FAIL('the product layer has a function section. Functions belong to a screen');
    const seenScreen = {};
    model.screens.forEach((s) => {
      if (!/^[A-Za-z0-9]+$/.test(s.id)) FAIL('screen "' + s.id + '": data-screen must have letters and digits only');
      if (s.id === 'product') FAIL('data-screen "product" is reserved for the product layer');
      if (seenScreen[s.id]) FAIL('data-screen "' + s.id + '" is on two screens');
      seenScreen[s.id] = true;
    });

    // Ids
    const count = {};
    model.ids.forEach((id) => { count[id] = (count[id] || 0) + 1; });
    Object.keys(count).filter((id) => count[id] > 1).forEach((id) => FAIL('the data-id "' + id + '" is on ' + count[id] + ' elements. Each id must be unique'));
    if (model.missingIds) WARN(model.missingIds + ' elements have no data-id yet. assemble.js adds them');

    // Criteria ids
    const acCount = {};
    model.acs.forEach((x) => {
      acCount[x.ac] = (acCount[x.ac] || 0) + 1;
      if (!/^[A-Za-z0-9]+-\d+\.\d+$/.test(x.ac)) { FAIL('data-ac "' + x.ac + '" does not have the form <screen>-<function>.<n>, such as orders-2.1'); return; }
      if (!x.inFunction) WARN('data-ac "' + x.ac + '" is not in a function');
      else if (x.ac.indexOf(x.screen + '-' + plainK(x.k) + '.') !== 0) WARN('data-ac "' + x.ac + '" is in function ' + x.k + ' of screen ' + x.screen + '. Its id starts with something else (ids are never renumbered, so this can be right)');
    });
    Object.keys(acCount).filter((ac) => acCount[ac] > 1).forEach((ac) => FAIL('data-ac "' + ac + '" is used ' + acCount[ac] + ' times. A criterion id is never reused'));

    // Test levels: a known value
    const crit = criteria(model);
    crit.filter((c) => LEVELS.indexOf(c.level) < 0).forEach((c) => FAIL('data-ac "' + c.ac + '": data-level "' + c.level + '" is not one of ' + LEVELS.join(', ')));
    // Paths: a known value; each screen has an error path; each criterion says its path
    crit.filter((c) => c.path && PATHS.indexOf(c.path) < 0).forEach((c) => FAIL('data-ac "' + c.ac + '": data-path "' + c.path + '" is not one of ' + PATHS.join(', ')));
    model.screens.forEach((s) => {
      const sc = crit.filter((c) => c.screen === s.id);
      const none = sc.filter((c) => !c.path).length;
      if (none) WARN('screen ' + s.id + ': ' + none + ' of ' + sc.length + ' criteria have no data-path (happy, error or edge)');
      if (sc.length && !sc.some((c) => c.path === 'error')) WARN('screen ' + s.id + ': no criterion is on an error path. Say what the person sees when something fails');
    });
    // Open points: a person must understand each one without the file
    values(model).filter((x) => OPEN.indexOf(x.v.state) >= 0).forEach((x) => {
      const at = (x.v.id || x.part) + ': ';
      if (x.col && !x.rowName) FAIL(at + 'the row has an open cell and no name, so nobody can tell what to answer. Give its first cell a text or a suggestion');
      if (!x.v.isQ) return;
      const q = norm(x.v.q);
      if (FILE_ID.test(q)) FAIL(at + 'the question "' + q.slice(0, 60) + '" uses an id of the file. Name the thing in plain words');
      else if (q.split(' ').length < 4 || q.indexOf('?') < 0) WARN(at + 'the question "' + q.slice(0, 60) + '" is vague. Write a full question that a person can answer with no other text');
    });

    // The E2E plan: journeys, reasons and P0 functions
    testPlanIssues(model).forEach((x) => (x.level === 'FAIL' ? FAIL : WARN)(x.msg));

    // Numbers: the badges of Menu_<id> and the functions of the screen
    const left = hasCode ? protoScreens(code, model.screens.map((s) => s.id)) : {};
    if (hasCode && model.screens.length && !Object.keys(left).length) FAIL('found no top-level function Menu_<screen id> in the prototype code');
    const all = model.screens.map((s) => s.id);
    if (hasCode) Object.keys(left).forEach((id) => uniqPush(all, id));
    let circled = 0;
    all.forEach((id) => {
      const s = model.screens.find((x) => x.id === id);
      if (!s) { FAIL('screen ' + id + ': the code has Menu_' + id + ' but the spec has no screen data-screen="' + id + '"'); return; }
      const rk = [];
      s.functions.forEach((f) => uniqPush(rk, f.k));
      if (hasCode) {
        const lk = (left[id] || { keys: [] }).keys;
        if (!left[id]) FAIL('screen ' + id + ': the code has no function Menu_' + id);
        lk.filter((k) => rk.indexOf(k) < 0).forEach((k) => FAIL('screen ' + id + ': the code has badge ' + k + ', but the spec has no function for it'));
        rk.filter((k) => lk.indexOf(k) < 0).forEach((k) => FAIL('screen ' + id + ': the spec has function ' + k + ', but the code has no badge for it'));
        lk.forEach((k) => uniqPush(rk, k));
      }
      rk.forEach((k) => {
        if (/^\d+$/.test(k)) return;
        if (isCircled(k)) circled++;
        else FAIL('screen ' + id + ': data-k "' + k + '" is not a plain number');
      });
      const seenK = {};
      s.functions.forEach((f) => {
        const where = 'screen ' + id + ', function ' + f.k + ' (' + (f.name || 'no name') + ')';
        if (seenK[f.k]) FAIL(where + ': data-k "' + f.k + '" is on two functions');
        seenK[f.k] = true;
        if (!f.name) WARN(where + ': no name (h4 data-part="name")');
        if (FN_TYPES.indexOf(f.type) < 0) WARN(where + ': data-type "' + f.type + '" is not one of ' + FN_TYPES.join(', '));
        else if (TYPE_TABLE[f.type] && !f.parts.some((p) => p.name === TYPE_TABLE[f.type] && p.table)) WARN(where + ': a ' + f.type + ' function needs a table data-part="' + TYPE_TABLE[f.type] + '". It has none');
        ['priority', 'who'].forEach((pn) => { if (f.partNames.indexOf(pn) < 0) WARN(where + ': no data-part="' + pn + '" (' + PART_TITLES[pn] + ')'); });
        if (f.partNames.indexOf('criteria') < 0) FAIL(where + ': no acceptance criteria (ol data-part="criteria")');
        else if (!f.criteria.length) FAIL(where + ': the acceptance criteria have no line with data-ac');
      });
      // Screen states
      const st = partOf(s, 'states');
      if (!st || !st.table) FAIL('screen ' + id + ': no Screen states table (section data-part="states")');
      else {
        const states = st.table.rows.map((r) => r.state).filter(Boolean);
        const missing = FIXED_STATES.filter((x) => states.indexOf(x) < 0);
        const unknown = states.filter((x) => FIXED_STATES.indexOf(x) < 0);
        if (missing.length) WARN('screen ' + id + ': the Screen states table has no row for ' + missing.join(', ') + ' (keep each fixed row. When a state cannot happen on this screen, set In prototype to No and write Cannot happen and the reason in When it happens)');
        if (unknown.length) WARN('screen ' + id + ': unknown data-state ' + unknown.join(', ') + '. The fixed states are ' + FIXED_STATES.join(', '));
      }
    });
    if (circled) WARN(circled + ' badge numbers are circled digits. Use plain digits: data-k="2"');

    // Role check: the roles of "Who can open" and "Who can do it" must be roles of the product layer
    const roles = rollups(model).roles;
    if (!roles.known.length && roles.used.length) WARN('the product layer has no Users and roles table (section data-part="users"), so the role check cannot run');
    else roles.unknown.forEach((u) => WARN('role "' + u.role + '" is not in the product Users and roles table. Used in ' + u.ids.join(', ')));
    // Success metrics are the job of the product owner. The spec gives one optional action for reference and asks for nothing
    const metrics = openPoints(model).filter((p) => p.part === 'metrics').length;
    if (metrics) FAIL('the success metrics have ' + metrics + ' open points. Write one optional suggested action for the product owner, as text (data-edit data-optional). Do not ask the reader to fill in metrics');
    // A person reads the Needs you list first. Keep it short: more than 5 on one screen is noise
    const asks = openPoints(model).filter((p) => p.tier === 'ask');
    const perLayer = {};
    // A person decides on proof, not on trust. An AI assumption needs none: its one-line reason is enough. This is a gate, so each fault is a FAIL
    const toProve = values(model).filter((x) => (x.v.isQ && x.v.state === 'text') || (OPEN.indexOf(x.v.state) >= 0 && x.v.suggest && (x.v.isQ || x.v.ask)));
    const bare = toProve.filter((x) => !x.v.proof || !x.v.proof.facts.length);
    if (bare.length) FAIL(bare.length + ' answers that need a person have no proof (data-evidence): ' + bare.map((x) => x.v.id || pointLabel(x)).join(', ') + '. With no source, write "Not proven | what you looked at"');
    const extra = values(model).filter((x) => x.v.proof && x.v.state === 'sug' && !x.v.isQ && !x.v.ask);
    if (extra.length) FAIL(extra.length + ' AI assumptions have a proof: ' + extra.map((x) => x.v.id || pointLabel(x)).join(', ') + '. When you are sure, remove data-evidence and data-example. When you are not, add data-ask, so that a person decides');
    values(model).filter((x) => x.v.proof && x.v.state !== 'done').forEach((x) => proofFaults(x.v).forEach((f) => FAIL('proof of ' + (x.v.id || pointLabel(x)) + ': ' + f)));
    asks.forEach((p) => { const key = p.layer === 'product' ? 'the product' : 'screen ' + p.screen; perLayer[key] = (perLayer[key] || 0) + 1; });
    Object.keys(perLayer).forEach((key) => { if (perLayer[key] > 5) WARN(key + ': ' + perLayer[key] + ' points need a person. Keep it to 5 or fewer. Make the others AI assumptions: a suggestion with a basis, no data-ask'); });
    return out;
  }

  return {
    FIXED_STATES, FN_TYPES, TYPE_TABLE, LEVELS, PATHS, PART_TITLES, REVIEW_HEADER, VERBS, COMMENT_TYPES,
    slug, norm, plainK, isCircled,
    read, assignIds, values, openPoints, criteria, gwt, journeys, testPlanIssues, rollups, markdown, shown,
    reviewItems, reviewLines, reviewText, parseReview, applyReview, protoScreens, check
  };
}));
