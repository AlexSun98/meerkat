#!/usr/bin/env node
/*
 * check-design.mjs: the design and content check of a built page. It needs no design file and no running app.
 *
 * Usage:
 *   node check-design.mjs <index.html | folder> [--menu <id>] [--width 1440] [--height 1024]
 *
 * Render checks (headless Edge, one run for each menu and each scenario, with the spec hidden):
 *   - FAIL: the page shows an error box, the prototype is blank, the page scrolls sideways, or text is cut with no ellipsis.
 *   - WARN: text is cut with an ellipsis, a box inside the prototype scrolls sideways, a scenario shows the same screen as Default.
 *   The scenarios of a menu are Default and the rows of its Screen states table with "In prototype" Yes (data-state).
 * Static checks (WARN): placeholder content (Item 1, Lorem, Test User, foo, John Doe, example@), round sample amounts,
 *   emoji in labels, raw hex colours or px values in style, sx or css props, a list with no empty scenario,
 *   a Yes scenario that the menu code does not handle, a form with no error message, and "custom" component lines.
 *
 * Output: PASS, WARN and FAIL lines. design-check.json beside the page. PNGs in design-check/ beside the page.
 * Exit codes: 0 no FAIL, 3 a FAIL, 1 bad input or no Edge.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const S = require('./lib/spec.js');
const C = require('../core/spec-core.js');
const { EDGE, fileUrl, runEdge } = require('./lib/edge.js');

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const input = args.filter((a, i) => a.indexOf('--') !== 0 && !(i > 0 && /^--(menu|width|height)$/.test(args[i - 1])))[0];
if (!input) { console.error('Usage: node check-design.mjs <index.html | folder> [--menu <id>] [--width 1440] [--height 1024]'); process.exit(1); }
const { folder, page } = S.resolveInput(input);
if (!fs.existsSync(page)) { console.error('Cannot find the page: ' + page); process.exit(1); }
const width = Number(opt('--width', 1440)), height = Number(opt('--height', 1024));
const onlyMenu = opt('--menu', '');
if (!EDGE) { console.error('No Edge found. The render checks need Microsoft Edge.'); process.exit(1); }

const html = fs.readFileSync(page, 'utf8');
const parts = S.extractParts(html);
if (!parts) { console.error('Cannot find #specBody or #protoTpl. This skill did not make this page: ' + page); process.exit(1); }
const model = S.loadSpec(parts.spec).model;
const code = parts.proto;
const adapter = S.adapterOf(html);

const results = [];
const add = (level, check, detail, where) => results.push({ level, check, detail, where: where || '' });

/* ---------------- Menus and scenarios ---------------- */

// The screens of the spec (article data-layer="screen"), as { menu, label, screen } for the code below
const menuPanes = model.screens.filter((s) => !onlyMenu || s.id === onlyMenu).map((s) => ({ menu: s.id, label: s.label, screen: s }));
if (onlyMenu && !menuPanes.length) { console.error('The spec has no screen "' + onlyMenu + '"'); process.exit(1); }
const protoByMenu = C.protoScreens(code, model.screens.map((s) => s.id));

// The rows of the Screen states table (section data-part="states", tr data-state)
function screenStates(screen) {
  const part = screen.parts.find((p) => p.name === 'states');
  const tm = part && part.table;
  if (!tm) return null;
  const inCol = tm.cols.findIndex((c) => c.key === 'in-prototype' || /in prototype/i.test(c.label));
  return tm.rows.map((r) => ({
    state: r.state,
    label: r.label,
    yes: inCol >= 0 && r.cells[inCol] ? /^yes\b/i.test(r.cells[inCol].text) : false
  })).filter((r) => r.state);
}
const fnPart = (f, name) => f.parts.find((p) => p.name === name) || null;

/* ---------------- Static checks of the code ---------------- */

const codeLines = code.split('\n');
// Comments out, strings kept. A "//" in a string (a URL) stays, because it must follow a space or start the line.
const noComments = code.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/(^|\s)\/\/[^\n]*/g, (m, a) => a + ' '.repeat(m.length - a.length));
const lineOf = (index) => noComments.slice(0, index).split('\n').length;
function scan(re, max) {
  const out = [];
  const g = new RegExp(re.source, re.flags.indexOf('g') >= 0 ? re.flags : re.flags + 'g');
  let m;
  while ((m = g.exec(noComments)) !== null && out.length < (max || 20)) { out.push({ text: m[0], line: lineOf(m.index) }); if (!m[0].length) g.lastIndex++; }
  return out;
}
const fmt = (hits) => hits.slice(0, 6).map((h) => 'line ' + h.line + ' "' + h.text.trim().slice(0, 40) + '"').join(', ') + (hits.length > 6 ? ', and ' + (hits.length - 6) + ' more' : '');

// A bare quoted "Test" is a label only with a capital T. A lower-case 'test' is often a real id (a step, a route).
const placeholders = scan(/\bItem \d+\b|\bLorem\b|\bipsum\b|\bTest (?:User|Name|Company|Customer|Item|Data)\b|\bfoo(?:bar)?\b|\b(?:John|Jane) Doe\b|\bexample@|@example\.(?:com|org)\b|\btest@|\bSample [A-Z0-9]\b|★/i)
  .concat(scan(/['"`]Test['"`]/));
add(placeholders.length ? 'WARN' : 'PASS', 'placeholder content', placeholders.length ? fmt(placeholders) : 'none found');

const amounts = scan(/\b(?:amount|total|price|balance|cost|value|subtotal|tax|fee|salary|pay|rate|qty|quantity)\w*\s*:\s*-?[1-9]\d*00(?:\.0+)?(?![\d.])/i)
  .concat(scan(/['"`]\$?[1-9]\d{0,2}(?:,000)+(?:\.00)?['"`]/));
add(amounts.length >= 2 ? 'WARN' : 'PASS', 'round sample amounts', amounts.length >= 2 ? fmt(amounts) + '. Real data has odd amounts' : amounts.length + ' found');

const emoji = scan(/(?![©®™★])\p{Extended_Pictographic}/u);
add(emoji.length ? 'WARN' : 'PASS', 'emoji in labels', emoji.length ? fmt(emoji) + '. Use an icon of the adapter' : 'none found');

let tokens = '';
// The token list of the adapter (made by the runtime build), when it has one. Its values are not raw.
const tokensFile = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'adapters', adapter || '_none', 'tokens.json');
if (fs.existsSync(tokensFile)) tokens = fs.readFileSync(tokensFile, 'utf8');
const raw = [];
const propRe = /\b(?:style|sx|css)\s*=\s*\{/g;
let pm;
while ((pm = propRe.exec(noComments)) !== null) {
  let d = 0, j = pm.index + pm[0].length - 1;
  for (; j < noComments.length; j++) { if (noComments[j] === '{') d++; else if (noComments[j] === '}') { d--; if (!d) break; } }
  const body = noComments.slice(pm.index, j + 1);
  const re = /#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?px\b|\brgba?\(/g;
  let v;
  while ((v = re.exec(body)) !== null) {
    if (tokens && tokens.indexOf(v[0]) >= 0) continue;
    raw.push({ text: v[0], line: lineOf(pm.index + v.index) });
  }
}
add(raw.length ? 'WARN' : 'PASS', 'raw colours or px in style props', raw.length ? fmt(raw) + '. Use the tokens of the adapter (theme values, spacing units)' : 'none found');

/* ---------------- Static checks of the spec, by menu ---------------- */

const scenarioPlan = [];
menuPanes.forEach((p) => {
  const states = screenStates(p.screen);
  const yes = states ? states.filter((s) => s.yes) : [];
  const menuCode = (protoByMenu[p.menu] || {}).code || '';
  const cards = p.screen.functions;
  const hasList = cards.some((c) => fnPart(c, 'columns')) || /<(?:Table|DataGrid|DataTable)\b/.test(menuCode);
  if (!states) add('WARN', 'screen states', 'no Screen states table, so only Default renders', p.menu);
  if (hasList && !yes.some((s) => s.state === 'empty')) add('WARN', 'list has an empty scenario', 'the menu has a list, and its Screen states row Empty is not "In prototype: Yes"', p.menu);
  else if (hasList) add('PASS', 'list has an empty scenario', 'Empty is in the prototype', p.menu);
  const unhandled = yes.filter((s) => !new RegExp('[\'"`]' + s.state.replace(/-/g, '\\-') + '[\'"`]').test(menuCode));
  if (yes.length) add(unhandled.length ? 'WARN' : 'PASS', 'scenarios handled in code', unhandled.length ? 'Screen states says Yes for ' + unhandled.map((s) => s.state).join(', ') + ', but Menu_' + p.menu + ' never names them (use useScenario())' : yes.map((s) => s.state).join(', '), p.menu);
  cards.forEach((c) => {
    if (!fnPart(c, 'fields')) return;
    const ac = c.criteria.map((x) => x.text + ' ' + x.suggest).join(' ');
    if (!/error|message|invalid|required|stays open|shows "|says "/i.test(ac)) add('WARN', 'form has an error message', 'card ' + c.k + ' ' + c.name + ' has Fields, but no criterion names an error message', p.menu);
    else add('PASS', 'form has an error message', 'card ' + c.k + ' ' + c.name, p.menu);
  });
  if (/\brequired\b/.test(menuCode) && !/\berror\s*=|helperText|\bstatus\s*=|\brules\s*=|aria-invalid|\binvalid\b/.test(menuCode)) {
    add('WARN', 'form has an error message', 'Menu_' + p.menu + ' has a required input, and no error prop or helper text', p.menu);
  }
  const custom = cards.filter((c) => { const s = fnPart(c, 'components'); return s && s.values.some((v) => /\bcustom\b/i.test(v.text)); });
  add(custom.length ? 'WARN' : 'PASS', 'components of the adapter', custom.length ? 'cards with a custom component line: ' + custom.map((c) => c.k + ' ' + c.name).join(', ') + '. Ask the person, or use a component of the adapter' : 'no custom component line', p.menu);
  scenarioPlan.push({ menu: p.menu, scenarios: ['default'].concat(yes.map((s) => s.state)) });
});

/* ---------------- Render checks ---------------- */

// The capture runs in the page. After the prototype rendered, it writes a JSON summary into a script element.
const CAPTURE = `<script>
(function(){
  var t0 = Date.now();
  function shows(el){ var r = el.getBoundingClientRect(); var cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; }
  function name(el){ return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.') : ''); }
  function capture(){
    var app = document.getElementById('app'), de = document.documentElement, b = document.body;
    var out = { scenario: b.getAttribute('data-scenario') || '', activeMenu: b.getAttribute('data-active-menu') || '', spec: b.getAttribute('data-spec') || '',
      doc: { sw: de.scrollWidth, cw: de.clientWidth }, boxes: [], error: '', appText: 0, cut: [], hscroll: [], texts: [] };
    ['protoWrap', 'app'].forEach(function(id){ var e = document.getElementById(id); if (e) out.boxes.push({ name: '#' + id, sw: e.scrollWidth, cw: e.clientWidth, ox: getComputedStyle(e).overflowX }); });
    var frame = app && app.querySelector('.proto-frame');
    if (frame) out.boxes.push({ name: '.proto-frame', sw: frame.scrollWidth, cw: frame.clientWidth, ox: getComputedStyle(frame).overflowX });
    var err = document.getElementById('protoError'); if (err) out.error = (err.textContent || '').slice(0, 400);
    if (app) {
      out.appText = (app.innerText || '').trim().length;
      // Dialogs, drawers and toasts of a design system render in a portal: a direct child of <body>
      // that is not a page tool. Read their texts too, so a state shown in a drawer counts.
      var roots = [app];
      Array.prototype.forEach.call(b.children, function(c){
        if (c.id !== 'pageRoot' && c.tagName !== 'SCRIPT' && c.tagName !== 'STYLE' && !c.hasAttribute('data-chrome')) roots.push(c);
      });
      var seen = {}, n;
      roots.forEach(function(root){
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        while ((n = w.nextNode()) && out.texts.length < 400) {
          var t = n.nodeValue.replace(/\\s+/g, ' ').trim();
          if (!t || seen[t] || !n.parentElement || !shows(n.parentElement)) continue;
          seen[t] = 1; out.texts.push(t);
        }
      });
      var els = app.querySelectorAll('*');
      for (var i = 0; i < els.length; i++) {
        var el = els[i], cs = getComputedStyle(el);
        if ((cs.overflowX === 'auto' || cs.overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 1 && shows(el) && out.hscroll.length < 20)
          out.hscroll.push({ name: name(el), sw: el.scrollWidth, cw: el.clientWidth, table: !!el.querySelector('table') });
        var own = ''; for (var c = el.firstChild; c; c = c.nextSibling) if (c.nodeType === 3) own += c.nodeValue;
        own = own.replace(/\\s+/g, ' ').trim();
        if (!own || out.cut.length >= 50 || !shows(el)) continue;
        // A visually hidden text (a screen reader label, for example a field label that only screen readers get)
        // is clipped on purpose. It is not cut text. The common forms: a 1 px box, or a clip or clip-path.
        var vh = el.clientWidth <= 1 || el.clientHeight <= 1 ||
          (cs.clip && cs.clip !== 'auto') || (cs.clipPath && cs.clipPath !== 'none' && /inset\\(\\s*50%|inset\\(\\s*100%/.test(cs.clipPath));
        if (vh) continue;
        var clamp = cs.webkitLineClamp && cs.webkitLineClamp !== 'none';
        var hidX = cs.overflowX === 'hidden' || cs.overflowX === 'clip', hidY = cs.overflowY === 'hidden' || cs.overflowY === 'clip';
        var cutX = el.scrollWidth > el.clientWidth + 1 && (hidX || cs.textOverflow === 'ellipsis');
        var cutY = el.scrollHeight > el.clientHeight + 2 && (hidY || clamp);
        if (cutX || cutY) out.cut.push({ name: name(el), text: own.slice(0, 80), ellipsis: cs.textOverflow === 'ellipsis' || !!clamp });
      }
    }
    var s = document.createElement('script'); s.type = 'application/json'; s.id = 'designCapture';
    s.textContent = JSON.stringify(out).replace(/</g, '\\\\u003c');
    b.appendChild(s);
  }
  function wait(){
    var app = document.getElementById('app');
    var ready = document.getElementById('protoError') || (app && (app.innerText || '').trim().length > 0);
    if (ready || Date.now() - t0 > 6000) setTimeout(capture, 800); else setTimeout(wait, 150);
  }
  if (document.readyState === 'complete') wait(); else window.addEventListener('load', wait);
})();
</script>`;

function setBodyAttrs(src, attrs) {
  return src.replace(/<body\b[^>]*>/, (tag) => {
    let t = tag;
    Object.keys(attrs).forEach((k) => {
      const re = new RegExp('\\s' + k + '="[^"]*"');
      t = re.test(t) ? t.replace(re, ' ' + k + '="' + attrs[k] + '"') : t.replace(/>$/, ' ' + k + '="' + attrs[k] + '">');
    });
    return t;
  });
}

const shotDir = path.join(folder, 'design-check');
fs.mkdirSync(shotDir, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'meerkat-design-'));
const renders = [];
if (!menuPanes.length) add('FAIL', 'render', 'the spec has no screen to render');
for (const plan of scenarioPlan) {
  let defaultTexts = null;
  for (const sc of plan.scenarios) {
    const where = plan.menu + '/' + sc;
    let copy = setBodyAttrs(html, { 'data-spec': 'hidden', 'data-active-menu': plan.menu, 'data-scenario': sc });
    const end = copy.lastIndexOf('</body>');
    copy = end >= 0 ? copy.slice(0, end) + CAPTURE + '\n' + copy.slice(end) : copy + CAPTURE;
    const tmpFile = path.join(tmp, plan.menu + '-' + sc + '.html');
    fs.writeFileSync(tmpFile, copy, 'utf8');
    const png = path.join(shotDir, plan.menu + '-' + sc + '.png');
    try { fs.rmSync(png, { force: true }); } catch (e) { /* an old picture */ }
    const { dom } = runEdge(fileUrl(tmpFile) + (sc === 'default' ? '' : '#state=' + sc), { width, height, screenshot: png });
    const m = dom.match(/<script type="application\/json" id="designCapture">([\s\S]*?)<\/script>/);
    let cap = null;
    try { cap = m ? JSON.parse(m[1]) : null; } catch (e) { cap = null; }
    renders.push({ menu: plan.menu, scenario: sc, png: fs.existsSync(png) ? path.relative(folder, png) : '', capture: cap });
    if (!cap) { add('FAIL', 'render', 'the page gave no capture. It did not load, or a script stopped it', where); continue; }
    if (cap.error) { add('FAIL', 'render', 'error box: ' + cap.error.replace(/\s+/g, ' ').slice(0, 160), where); continue; }
    if (cap.appText < 1) { add('FAIL', 'render', 'the prototype area is blank', where); continue; }
    add('PASS', 'render', cap.appText + ' characters of text, no error box', where);
    const wide = [{ name: 'the page', sw: cap.doc.sw, cw: cap.doc.cw }].concat(cap.boxes.filter((b) => b.ox !== 'visible')).filter((b) => b.sw > b.cw + 1);
    add(wide.length ? 'FAIL' : 'PASS', 'no sideways scroll at ' + width + 'x' + height, wide.length ? wide.map((b) => b.name + ' is ' + b.sw + ' px wide in ' + b.cw + ' px').join('; ') : 'ok', where);
    const hard = cap.cut.filter((c) => !c.ellipsis), soft = cap.cut.filter((c) => c.ellipsis);
    add(hard.length ? 'FAIL' : 'PASS', 'no cut text', hard.length ? hard.slice(0, 5).map((c) => c.name + ' "' + c.text.slice(0, 40) + '"').join('; ') : 'ok', where);
    if (soft.length) add('WARN', 'text cut with an ellipsis', soft.slice(0, 5).map((c) => c.name + ' "' + c.text.slice(0, 40) + '"').join('; ') + '. Check that a person can still read the full text', where);
    const boxes = cap.hscroll.filter((b) => !b.table);
    if (boxes.length) add('WARN', 'box scrolls sideways', boxes.slice(0, 4).map((b) => b.name + ' ' + b.sw + '/' + b.cw).join('; '), where);
    if (sc === 'default') defaultTexts = cap.texts.join('\n');
    else if (defaultTexts !== null && cap.texts.join('\n') === defaultTexts) add('WARN', 'scenario changes the screen', 'the ' + sc + ' scenario shows the same texts as Default. The shell or the code does not apply it', where);
  }
}
/* ---------------- Reach: a person can find the number of each function ---------------- */
// One more run of the page. For each screen, the shell brings each function into view, the way the function bar does:
// a badge in view, a badge scrolled out, or a useReveal() step of the prototype. A function with none of these is a FAIL.
const REACH = `<script>
(function () {
  var t0 = Date.now(), out = { screens: [] };
  function done() { var s = document.createElement('script'); s.type = 'application/json'; s.id = 'reachCapture'; s.textContent = JSON.stringify(out).replace(/</g, '\\\\u003c'); document.body.appendChild(s); }
  async function go() {
    try {
      var V = window.MeerkatShell && window.MeerkatShell.view;
      if (!V || !V.reachAll) { out.error = 'the shell has no reach function. Rebuild the page with build-offline.js'; return done(); }
      var ids = ${JSON.stringify(menuPanes.map((p) => p.menu))};
      for (var i = 0; i < ids.length; i++) out.screens.push({ id: ids[i], fns: await V.reachAll(ids[i]) });
    } catch (e) { out.error = String(e && e.message || e); }
    done();
  }
  function wait() {
    var app = document.getElementById('app');
    if (document.getElementById('protoError')) { out.error = 'the prototype has an error box'; return done(); }
    if ((app && (app.innerText || '').trim()) || Date.now() - t0 > 6000) setTimeout(go, 500); else setTimeout(wait, 150);
  }
  if (document.readyState === 'complete') wait(); else window.addEventListener('load', wait);
})();
</script>`;
{
  let copy = setBodyAttrs(html, { 'data-spec': 'hidden', 'data-scenario': 'default' });
  const end = copy.lastIndexOf('</body>');
  copy = end >= 0 ? copy.slice(0, end) + REACH + '\n' + copy.slice(end) : copy + REACH;
  const reachFile = path.join(tmp, 'reach.html');
  fs.writeFileSync(reachFile, copy, 'utf8');
  const { dom } = runEdge(fileUrl(reachFile), { width, height, budget: 30000 });
  const m = dom.match(/<script type="application\/json" id="reachCapture">([\s\S]*?)<\/script>/);
  let cap = null;
  try { cap = m ? JSON.parse(m[1]) : null; } catch (e) { cap = null; }
  if (!cap) add('FAIL', 'reach', 'the reach run gave no result. The page did not load, or a script stopped it');
  else if (cap.error) add('FAIL', 'reach', cap.error);
  else cap.screens.forEach((s) => {
    const lost = s.fns.filter((f) => !f.ok);
    const steps = s.fns.filter((f) => f.how === 'step' || f.how === 'home').length;
    if (lost.length) add('FAIL', 'every function can be reached', lost.map((f) => f.k + ' ' + f.name).join('; ') + ': no number shows, and the code gives no useReveal() step for it. Add one (references/prototype-code.md)', s.id);
    else add('PASS', 'every function can be reached', s.fns.length + ' functions, ' + steps + ' through a useReveal() step', s.id);
  });
}

try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) { /* the temp folder */ }

/* ---------------- Report ---------------- */

const fails = results.filter((r) => r.level === 'FAIL').length, warns = results.filter((r) => r.level === 'WARN').length;
results.forEach((r) => console.log(r.level.padEnd(5) + ' ' + (r.where ? '[' + r.where + '] ' : '') + r.check + ': ' + r.detail));
const json = { page, adapter, width, height, generated: new Date().toISOString(), result: fails ? 'fail' : warns ? 'warn' : 'pass', fails, warns, results, renders };
const jsonPath = path.join(folder, 'design-check.json');
fs.writeFileSync(jsonPath, JSON.stringify(json, null, 2) + '\n', 'utf8');
console.log('RESULT: ' + fails + ' FAIL, ' + warns + ' WARN. Written: ' + jsonPath + ' and ' + renders.filter((r) => r.png).length + ' PNGs in ' + shotDir);
console.log('Look at the PNGs against references/ui-review.md. Fix each FAIL. Fix or explain each WARN.');
process.exit(fails ? 3 : 0);
