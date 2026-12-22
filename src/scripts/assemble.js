#!/usr/bin/env node
/*
 * assemble.js: builds index.html of a prototype folder from its source files. The agent never edits index.html by hand.
 *
 * Usage:
 *   node assemble.js <folder> [--adapter <name>] [--module "<system name>"] [--fresh] [--person-agreed <id,id>]
 *   node assemble.js --extract <index.html> <folder> [--force]
 *
 * Build (the first form):
 *   - Reads <folder>/src/proto.tsx (the code of #protoTpl) and <folder>/src/spec.html (the inner HTML of #specBody).
 *   - The skeleton is <folder>/index.html when it exists (its runtime stays, so no runtime refresh is forced).
 *     With no index.html, with --fresh, or with an --adapter that differs from the page, it is adapters/<name>/template.html.
 *   - The adapter: --adapter, else the adapter of the existing index.html. With neither, the script stops.
 *   - Gives each [data-edit], [data-q], function section and note section a data-id when it has none (core/spec-core.js),
 *     and writes the ids back to src/spec.html.
 *   - Sets PROTO_KEY to proto-<module slug>-<first 8 hex of the sha1 of the spec>. The same spec gives the same key.
 *   - The module name (the system name): data-label of the product layer. With no label there: --module, else data-module
 *     of the existing page, else the first "# " heading of plan.md, else the folder name.
 *     It goes into <body data-module> and into <title>.
 *   - What the skeleton must have: <div id="specBody" ...> with the marker <!-- /specBody --> after its content,
 *     <script type="text/x-template" id="protoTpl">, the line var PROTO_KEY = "...", a <body> tag and a <title> tag.
 *   - When the spec changed, it writes the old spec to _archive/spec-<YYYYMMDD-HHMMSS>.html (the spec only).
 *   - Then it runs check-consistency.js on the result.
 * Extract (the second form):
 *   - Writes src/proto.tsx and src/spec.html from a built page. With no index.html in the folder, it copies the page there.
 *
 * The gate: a value, a comment or a note of a person in the page must still be in src/spec.html with the same text. A later mark of a
 * person (merge-review.js writes one) may change it. Else the script stops. --person-agreed names the ids that the person said yes to.
 *
 * Exit codes: 0 good, 3 the consistency check failed (index.html is written), 1 bad input (nothing is written),
 *   4 the gate: a decision of a person would be lost (index.html is not written).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const H = require('./lib/html');
const S = require('./lib/spec');
const C = require('../core/spec-core');

const skill = path.resolve(__dirname, '..');
const argv = process.argv.slice(2);
const opt = (name) => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] || '' : ''; };
const flag = (name) => argv.indexOf(name) >= 0;
const valued = new Set(['--adapter', '--module', '--extract', '--person-agreed']);
const positional = argv.filter((a, i) => a.indexOf('--') !== 0 && !(i > 0 && valued.has(argv[i - 1])));

function fail(msg) { console.error('FAIL: ' + msg); process.exit(1); }
function rel(p) { const r = path.relative(process.cwd(), p); return !r || r.indexOf('..') === 0 ? p : r; }

// The flows of the criteria in a built page
const FLOWS_RE = /<script type="application\/json" id="meerkatFlows">([\s\S]*?)<\/script>/;

/* ---------------- Extract ---------------- */

if (flag('--extract')) {
  const page = path.resolve(opt('--extract'));
  const folder = positional[0];
  if (!opt('--extract') || !folder) fail('usage: node assemble.js --extract <index.html> <folder> [--force]');
  if (!fs.existsSync(page)) fail('the page does not exist: ' + page);
  const html = fs.readFileSync(page, 'utf8');
  const parts = S.extractParts(html);
  if (!parts) fail('the page has no #specBody or no #protoTpl. Meerkat did not make it: ' + page);
  const dir = path.resolve(folder);
  const protoFile = path.join(dir, 'src', 'proto.tsx'), specFile = path.join(dir, 'src', 'spec.html'), flowsFile = path.join(dir, 'src', 'flows.json');
  // With no flows.json the next assemble empties the flows of the page, so a page with flows gives its file back
  let flows = {};
  const flowsIn = html.match(FLOWS_RE);
  if (flowsIn) { try { flows = JSON.parse(flowsIn[1]); } catch (e) { fail('the flows in the page are not valid JSON: ' + e.message); } }
  if (!flag('--force') && [protoFile, specFile, flowsFile].some((f) => fs.existsSync(f))) {
    fail('the folder has src/proto.tsx, src/spec.html or src/flows.json already. Add --force to overwrite them: ' + dir);
  }
  fs.mkdirSync(path.join(dir, 'src'), { recursive: true });
  fs.writeFileSync(protoFile, parts.proto, 'utf8');
  fs.writeFileSync(specFile, parts.spec, 'utf8');
  const flowCount = Object.keys(flows).length;
  if (flowCount) fs.writeFileSync(flowsFile, JSON.stringify(flows, null, 2) + '\n', 'utf8');
  const target = path.join(dir, 'index.html');
  let copied = false;
  if (!fs.existsSync(target)) { fs.copyFileSync(page, target); copied = true; }
  console.log('OK: extracted the page ' + rel(page));
  console.log('  src/proto.tsx: ' + parts.proto.length + ' characters');
  console.log('  src/spec.html: ' + parts.spec.length + ' characters');
  if (flowCount) console.log('  src/flows.json: ' + flowCount + ' flows');
  if (copied) console.log('  index.html: copied into the folder, so assemble.js uses its runtime');
  if (/\bdata-k\s*=\s*\{?\s*["'][\u2460-\u2473]/.test(parts.proto)) console.log('  WARN: the code uses circled digits in data-k. Use plain digits ("1", not the circled form)');
  process.exit(0);
}

/* ---------------- Build ---------------- */

const folderArg = positional[0];
if (!folderArg) fail('usage: node assemble.js <folder> [--adapter <name>] [--module "<system name>"] [--fresh]');
const folder = path.resolve(folderArg);
if (!fs.existsSync(folder) || !fs.statSync(folder).isDirectory()) fail('the folder does not exist: ' + folder);
const protoFile = path.join(folder, 'src', 'proto.tsx');
const specFile = path.join(folder, 'src', 'spec.html');
if (!fs.existsSync(protoFile) || !fs.existsSync(specFile)) {
  fail('the folder needs src/proto.tsx and src/spec.html. To start from a built page, run: node assemble.js --extract <index.html> <folder>');
}
const pagePath = path.join(folder, 'index.html');
const existing = fs.existsSync(pagePath) ? fs.readFileSync(pagePath, 'utf8') : '';
const existingAdapter = existing ? S.adapterOf(existing) : '';
const adapter = opt('--adapter') || existingAdapter;
if (flag('--adapter') && !opt('--adapter')) fail('--adapter needs a name');
if (!adapter) fail('no adapter. Give --adapter <name>' + (existing ? ' (the existing index.html does not name its adapter)' : ''));
const adapterDir = path.join(skill, 'adapters', adapter);
if (!fs.existsSync(path.join(adapterDir, 'adapter.json'))) {
  fail('unknown adapter "' + adapter + '". Adapters: ' + fs.readdirSync(path.join(skill, 'adapters')).join(', '));
}

const useExisting = !!existing && !flag('--fresh') && (!existingAdapter || existingAdapter === adapter) && !!S.extractParts(existing);
let skeleton;
if (useExisting) skeleton = existing;
else {
  const tpl = path.join(adapterDir, 'template.html');
  if (!fs.existsSync(tpl)) fail('adapters/' + adapter + '/template.html is missing. Build it with scripts/build-offline.js --adapter ' + adapter);
  skeleton = fs.readFileSync(tpl, 'utf8');
}
if (!S.locateSpecBody(skeleton) || !S.locateProtoTpl(skeleton)) fail('the skeleton has no #specBody or no #protoTpl');
if (!/var PROTO_KEY = "[^"]*"/.test(skeleton)) fail('the skeleton has no line var PROTO_KEY = "..."');

/* The prototype code */
let proto = S.lf(fs.readFileSync(protoFile, 'utf8')).trim();
if (!proto) fail('src/proto.tsx is empty');
// Some literal text in inline script starts the "script double escape" trap of the HTML parser, and </script ends the block.
// Then the page is blank. The escapes are the ones of build-offline.js. They keep the meaning inside JS strings, template literals,
// regular expressions and comments. JSX text cannot hold "<" in any case.
const escaped = proto.replace(/<!--/g, '\\u003c!--').replace(/<script/gi, '\\u003cscript').replace(/<\/script/gi, '\\u003c/script');
const protoEscapes = escaped !== proto;
proto = escaped;

/* The spec */
const specRaw = S.lf(fs.readFileSync(specFile, 'utf8'));
if (!specRaw.trim()) fail('src/spec.html is empty');
if (specRaw.indexOf(S.SPEC_MARKER) >= 0) fail('src/spec.html has the end marker ' + S.SPEC_MARKER + '. Remove it: the page adds it');
let depth = 0, low = 0;
for (const t of H.tokenize(specRaw)) {
  if (t.type === 'open' && t.tag === 'div' && !t.selfClosing) depth++;
  else if (t.type === 'close' && t.tag === 'div') { depth--; low = Math.min(low, depth); }
}
if (depth !== 0 || low < 0) fail('src/spec.html has unbalanced div tags (' + (low < 0 ? 'a </div> with no open tag' : depth + ' div tags are not closed') + '). It would break #specBody');
if (/<\/?script\b/i.test(specRaw)) fail('src/spec.html has a script tag. The spec is markup only');

const loaded = S.loadSpec(specRaw);
const added = C.assignIds(loaded.tree);
const specOut = H.serialize(loaded.root);
if (added) fs.writeFileSync(specFile, specOut, 'utf8');
const model = C.read(loaded.tree);
const spec = specOut.trim();

/* The module name and the key. The product label is the one source of the name. A label with the replace mark (a star) does not count. */
const productLabel = model.product && model.product.label !== 'product' && model.product.label.indexOf('\u2605') < 0 ? model.product.label.trim() : '';
if (productLabel && opt('--module') && opt('--module') !== productLabel) console.log('WARN: --module "' + opt('--module') + '" is not used. The name is data-label of the product layer: "' + productLabel + '"');
let moduleName = productLabel || opt('--module');
const existingModule = existing ? S.moduleOf(existing) : '';
if (!moduleName && existingModule && existingModule.indexOf('\u2605') < 0) moduleName = existingModule;
if (!moduleName && fs.existsSync(path.join(folder, 'plan.md'))) {
  moduleName = ((fs.readFileSync(path.join(folder, 'plan.md'), 'utf8').match(/^#\s+(.+)$/m) || [])[1] || '').trim();
}
if (!moduleName) moduleName = path.basename(folder);
const moduleSlug = moduleName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'page';
const key = 'proto-' + moduleSlug + '-' + S.sha1(spec).slice(0, 8);

/* The gate: the agent must not change or remove what a person decided */
if (existing && S.extractParts(existing)) {
  const agreed = opt('--person-agreed').split(',').map((x) => x.trim());
  const marks = (m) => {
    const o = new Map();
    C.values(m).forEach((x) => { if (x.v.userEdited && x.v.id) o.set(x.v.id, { text: x.v.text, at: x.v.at, by: x.v.by }); });
    [m.product].concat(m.screens).filter(Boolean).forEach((L) => {
      L.comments.forEach((c) => { if (c.id) o.set(c.id, { text: c.text, at: c.at, by: c.by }); });
      L.notes.forEach((n) => { if (n.id) o.set(n.id, { text: (n.title ? n.title.text : '') + '\n' + (n.text ? n.text.text : ''), at: n.at, by: n.by, note: true }); });
    });
    return o;
  };
  const now = marks(model), lost = [];
  marks(S.loadSpec(S.extractParts(existing).spec).model).forEach((was, id) => {
    const is = now.get(id);
    if (agreed.indexOf(id) >= 0 || (is && (is.text === was.text || is.at !== was.at))) return;
    lost.push('  ' + id + (is ? ': the text changed' : ': the value or its mark is gone') + '. ' + (was.by || 'A person') + ' wrote: ' + C.norm(was.text).slice(0, 80));
  });
  if (lost.length) {
    console.error('STOP: src/spec.html changes or removes ' + lost.length + ' decision(s) of a person. index.html is not written.\n' + lost.join('\n') +
      '\nPut the text of the person back, with its marks. Or ask the person first, and after a yes run again with --person-agreed <id,id>');
    process.exit(4);
  }
}

/* The backup of the old spec */
let backup = '';
if (existing) {
  const old = S.extractParts(existing);
  // An empty spec (a new skeleton) has nothing to keep.
  if (old && old.spec.trim() && old.spec.trim() !== spec) backup = S.backupSpec(folder, old.spec);
}

/* Put the parts into the skeleton. The later part goes first, so the place of the earlier one stays right. */
let html = skeleton;
const sb = S.locateSpecBody(html), pt = S.locateProtoTpl(html);
const edits = [
  { start: sb.innerStart, end: sb.innerEnd, text: '\n' + spec + '\n' },
  { start: pt.innerStart, end: pt.innerEnd, text: '\n' + proto + '\n' }
].sort((a, b) => b.start - a.start);
for (const e of edits) html = html.slice(0, e.start) + e.text + html.slice(e.end);
html = html.replace(/var PROTO_KEY = "[^"]*"/, () => 'var PROTO_KEY = "' + key + '"');

// The body: data-module, and data-active-menu when it names no screen of the spec
const menus = model.screens.map((x) => x.id);
html = html.replace(/<body\b[^>]*>/, (tag) => {
  const set = (t, name, value) => new RegExp('\\b' + name + '="[^"]*"').test(t)
    ? t.replace(new RegExp('\\b' + name + '="[^"]*"'), () => name + '="' + H.escAttr(value) + '"')
    : t.replace(/>$/, ' ' + name + '="' + H.escAttr(value) + '">');
  let t = set(tag, 'data-module', moduleName);
  const active = (t.match(/\bdata-active-menu="([^"]*)"/) || [])[1];
  if (menus.length && menus.indexOf(active) < 0) t = set(t, 'data-active-menu', menus[0]);
  return t;
});
// The title of the browser tab: "<module> prototype". The skeleton has a replace mark there.
html = html.replace(/<title>[^<]*<\/title>/, () => '<title>' + H.escAttr(moduleName) + ' prototype</title>');

/* The flows of the criteria (src/flows.json, optional). The page plays them, and check-flows.mjs runs them. */
const flowsFile = path.join(folder, 'src', 'flows.json');
let flows = {};
if (fs.existsSync(flowsFile)) {
  try { flows = JSON.parse(S.lf(fs.readFileSync(flowsFile, 'utf8'))); } catch (e) { fail('src/flows.json is not valid JSON: ' + e.message); }
  if (!flows || typeof flows !== 'object' || Array.isArray(flows)) fail('src/flows.json must be one object: { "<criterion id>": [ steps ] }');
}
const flowsTag = '<script type="application/json" id="meerkatFlows">' + JSON.stringify(flows).replace(/</g, '\\u003c') + '</script>';
html = FLOWS_RE.test(html) ? html.replace(FLOWS_RE, () => flowsTag) : html.replace(/<script type="text\/x-template" id="protoTpl">/, (m) => flowsTag + '\n' + m);

fs.writeFileSync(pagePath, html, 'utf8');

console.log('OK: wrote ' + rel(pagePath));
console.log('  Skeleton: ' + (useExisting ? 'the existing index.html (its runtime stays)' : 'adapters/' + adapter + '/template.html'));
console.log('  Adapter: ' + adapter + '. Module: ' + moduleName + '. Screens: ' + (menus.join(', ') || '(none)'));
console.log('  PROTO_KEY: ' + key + (existing && S.protoKeyOf(existing) === key ? ' (not changed)' : ''));
console.log('  New data-id values: ' + added + (added ? ' (written back to src/spec.html)' : ''));
if (backup) console.log('  Backup of the old spec: ' + rel(backup));
if (protoEscapes) console.log('  WARN: the code has <!--, <script or </script. They are escaped as \\u003c in the page. Check them if they are in JSX attribute text');

const cc = spawnSync(process.execPath, [path.join(__dirname, 'check-consistency.js'), pagePath], { encoding: 'utf8' });
process.stdout.write(cc.stdout || '');
process.stderr.write(cc.stderr || '');
if (cc.status !== 0) {
  console.log('assemble.js: the consistency check failed (exit ' + cc.status + '). index.html is written. Fix src/ and run assemble.js again.');
  process.exit(3);
}
process.exit(0);
