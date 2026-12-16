#!/usr/bin/env node
/*
 * edit-spec.js: reads src/spec.html of a prototype folder, for Case C (change the spec by chat) and Case D (the spec as Markdown).
 * It reads the spec through the core (core/spec-core.js), so it sees the same model as the page.
 *
 * Usage (one flag for each run):
 *   node edit-spec.js <folder | folder/index.html> --list      Layers, functions, criteria, open points and comments, to find the place to change
 *   node edit-spec.js <folder | folder/index.html> --verify    Compares src/spec.html with the newest _archive/spec-*.html:
 *                                                               the locked text must be the same, and the count of data-user-edited must not drop
 *   node edit-spec.js <folder | folder/index.html> --to-md     Writes <folder>/spec.md
 *   node edit-spec.js <folder | folder/index.html> --to-json   Writes <folder>/spec.json
 *
 * The script changes no spec text. The agent edits src/spec.html, runs assemble.js (it makes the backup), then runs --verify.
 * Exit codes: 0 good, 3 --verify found a change that a person must look at, 1 bad input.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const S = require('./lib/spec');
const C = require('../core/spec-core');

const argv = process.argv.slice(2);
const flags = argv.filter((a) => a.indexOf('--') === 0);
const files = argv.filter((a) => a.indexOf('--') !== 0);
const known = ['--list', '--verify', '--to-md', '--to-json'];
function fail(msg) { console.error('FAIL: ' + msg); process.exit(1); }
if (!files.length || flags.length !== 1 || known.indexOf(flags[0]) < 0) fail('usage: node edit-spec.js <folder> --list | --verify | --to-md | --to-json');
const { folder, page } = S.resolveInput(files[0]);
const specFile = path.join(folder, 'src', 'spec.html');
if (!fs.existsSync(specFile)) fail('cannot find ' + specFile + '. For a page with no src folder, run assemble.js --extract <index.html> <folder> first');
const model = S.loadSpec(fs.readFileSync(specFile, 'utf8')).model;
const pageHtml = fs.existsSync(page) ? fs.readFileSync(page, 'utf8') : '';
const moduleName = (model.product && model.product.label !== 'product' ? model.product.label : '') || S.moduleOf(pageHtml) || path.basename(folder);

/* ---------------- Shared readers ---------------- */

function brief(s, n) { return s.length > n ? s.slice(0, n - 3) + '...' : s; }
const layersOf = (m) => (m.product ? [m.product] : []).concat(m.screens);
/** The count of values and note parts that a person decided */
function countEdited(m) {
  let n = C.values(m).filter((x) => x.v.userEdited).length;
  layersOf(m).forEach((L) => L.notes.forEach((x) => { if (x.title && x.title.userEdited) n++; if (x.text && x.text.userEdited) n++; }));
  return n;
}
/** The locked text: locked values, column headers and function names. It is tied to the prototype. */
function lockTexts(m) {
  const out = [];
  const part = (p) => { if (p.table) p.table.cols.forEach((c) => out.push(c.label)); };
  layersOf(m).forEach((L) => {
    L.parts.forEach(part);
    L.functions.forEach((f) => { out.push(f.k + ' ' + f.name); f.parts.forEach(part); });
  });
  C.values(m).forEach((x) => { if (x.v.state === 'lock') out.push(x.v.text); });
  return out;
}
function partSummary(p) {
  if (p.name === 'functions') return '';
  if (p.table) return p.title + ' (table, ' + p.table.rows.length + ' rows)';
  if (p.name === 'questions') return p.title + ': ' + p.values.length;
  if (p.values.length > 1) return p.title + ': ' + p.values.length + ' items';
  return p.title + ': ' + brief(p.values.length ? C.shown(p.values[0]) || '(empty)' : '(empty)', 40);
}

/* ---------------- --list ---------------- */

function cmdList() {
  const open = C.openPoints(model);
  const crit = C.criteria(model);
  const comments = layersOf(model).reduce((a, L) => a.concat(L.comments), []);
  const fnCount = model.screens.reduce((n, s) => n + s.functions.length, 0);
  console.log('');
  console.log('=== The spec of ' + moduleName + ' ===');
  console.log('File: ' + specFile);
  console.log('PROTO_KEY of index.html: ' + (S.protoKeyOf(pageHtml) || '(no index.html)'));
  console.log('Screens: ' + model.screens.length + '  Functions: ' + fnCount + '  Criteria: ' + crit.length + ' (' + crit.filter((c) => ['sug', 'blank'].indexOf(c.state) >= 0).length + ' open)' +
    '  Open points: ' + open.length + ' (' + open.filter((o) => o.tier === 'ask').length + ' need a person, ' + open.filter((o) => o.tier === 'assume').length + ' AI assumptions; the page counts only the first)  Comments: ' + comments.length + ' (' + comments.filter((c) => !c.resolved).length + ' open)' +
    '  User-edited: ' + countEdited(model));
  console.log('');
  layersOf(model).forEach((L) => {
    console.log('[' + L.id + '] ' + L.label + (L.status ? '  status: ' + L.status : '') + (L.source ? '  source: ' + L.source : ''));
    const parts = L.parts.map(partSummary).filter(Boolean);
    if (parts.length) console.log('  ' + parts.join('; '));
    if (L.functions.length) console.log('  Functions:');
    L.functions.forEach((f) => {
      const fo = open.filter((o) => o.screen === L.id && o.k === f.k).length;
      const fc = f.criteria;
      console.log('    ' + f.k + ' ' + f.name + '  (id ' + (f.id || 'none') + ', ' + (f.type || 'no type') + ', criteria ' + fc.length + ', ' +
        fc.filter((v) => ['sug', 'blank'].indexOf(v.state) >= 0).length + ' open; open points ' + fo + (f.review.state ? '; review: ' + f.review.state + ' by ' + (f.review.by || '?') : '') + ')');
      f.parts.forEach((p) => {
        const what = p.table ? 'table, ' + p.table.rows.length + ' rows. Columns: ' + p.table.cols.map((c) => c.label + (c.lock ? ' [locked]' : '')).join(' | ')
          : brief(p.values.length ? C.shown(p.values[0]) || '(empty)' : '(empty)', 50) + (p.values.length && p.values[0].state === 'lock' ? ' [locked]' : '');
        console.log('        - ' + p.title + ': ' + what);
      });
      console.log('        - Criteria: ' + (fc.map((v) => v.ac + ' (' + (v.level || 'story') + ')').join(', ') || '(none)'));
      if (f.questions.length) console.log('        - Open questions: ' + f.questions.length);
    });
    L.notes.forEach((n) => console.log('  Note ' + n.id + ': ' + (n.title ? n.title.text : '') + (n.by ? ' (by ' + n.by + ')' : '')));
    const lo = open.filter((o) => (L.layer === 'product' ? o.layer === 'product' : o.screen === L.id));
    console.log('  Open points: ' + lo.length);
    lo.forEach((o) => console.log('    - ' + (o.tier === 'ask' ? '[needs you] ' : '[AI] ') + (o.id || '(no id)') + '  ' + brief(o.label, 110) + (o.suggest ? '. Suggested: ' + brief(o.suggest, 50) : '. No suggestion')));
    if (L.comments.length) console.log('  Comments: ' + L.comments.length);
    L.comments.forEach((c) => console.log('    - [' + c.type + '] on ' + c.on + ' by ' + c.by + (c.resolved ? ' (resolved)' : '') + ': ' + brief(c.text, 70)));
    console.log('');
  });
  console.log('Next: edit src/spec.html, run assemble.js, then run edit-spec.js --verify.');
}

/* ---------------- --verify ---------------- */

function cmdVerify() {
  const list = S.archiveList(folder);
  if (!list.length) fail('there is no backup _archive/spec-*.html to compare with. assemble.js makes one when the spec changes');
  const basePath = list[list.length - 1].file;
  const base = S.loadSpec(fs.readFileSync(basePath, 'utf8')).model;
  console.log('');
  console.log('=== Case C change check ===');
  console.log('Current:  ' + specFile);
  console.log('Baseline: ' + basePath);

  const fnList = (m) => m.screens.reduce((a, s) => a.concat(s.functions.map((f) => s.id + ' ' + f.k + ' ' + f.name)), []);
  const cf = fnList(model), bf = fnList(base);
  const addFn = cf.filter((x) => bf.indexOf(x) < 0), delFn = bf.filter((x) => cf.indexOf(x) < 0);
  console.log('Functions: ' + bf.length + ' -> ' + cf.length + (addFn.length ? '  Added: ' + addFn.join(', ') : '') + (delFn.length ? '  Removed: ' + delFn.join(', ') : ''));

  // Locked text as a multiset: a changed text shows as one removed and one added
  const cl = lockTexts(model), bl = lockTexts(base);
  const minus = (a, b) => { const rest = b.slice(); return a.filter((x) => { const i = rest.indexOf(x); if (i >= 0) { rest.splice(i, 1); return false; } return true; }); };
  const addLock = minus(cl, bl), delLock = minus(bl, cl);
  console.log('Locked text: ' + bl.length + ' -> ' + cl.length);
  if (addLock.length || delLock.length) {
    console.log('FAIL  locked text changed. Locked text is tied to the prototype. Change it only with the prototype, and only when the person agrees:');
    addLock.slice(0, 12).forEach((x) => console.log('      + ' + x));
    delLock.slice(0, 12).forEach((x) => console.log('      - ' + x));
  } else console.log('OK    locked text not changed');

  const cu = countEdited(model), bu = countEdited(base);
  console.log((cu < bu ? 'FAIL' : 'OK  ') + '  user-edited marks: ' + bu + ' -> ' + cu + (cu < bu ? '. Fewer than before: a text of a person may be overwritten or removed' : ''));
  const ci = new Set(model.ids);
  const goneIds = base.ids.filter((id) => !ci.has(id));
  if (goneIds.length) console.log('WARN  ' + goneIds.length + ' data-id values are gone: ' + goneIds.slice(0, 8).join(', ') + (goneIds.length > 8 ? ' ...' : '') + '. A review that names them cannot merge');
  const ok = !addLock.length && !delLock.length && cu >= bu;
  console.log(ok ? 'RESULT: pass. Only editable content changed.' : 'RESULT: a person must look at the FAIL lines above.');
  process.exit(ok ? 0 : 3);
}

/* ---------------- --to-md ---------------- */

function cmdToMd() {
  const md = C.markdown(model, { title: moduleName });
  const out = path.join(folder, 'spec.md');
  fs.writeFileSync(out, md, 'utf8');
  console.log('OK: wrote ' + out + ' (' + md.length + ' characters)');
}

/* ---------------- --to-json ---------------- */

function cmdToJson() {
  const json = {
    module: moduleName, key: S.protoKeyOf(pageHtml), source: 'src/spec.html',
    counts: {
      screens: model.screens.length, functions: model.screens.reduce((n, s) => n + s.functions.length, 0),
      criteria: C.criteria(model).length, openPoints: C.openPoints(model).length,
      comments: layersOf(model).reduce((n, L) => n + L.comments.length, 0)
    },
    rollups: C.rollups(model),
    openPoints: C.openPoints(model),
    criteria: C.criteria(model),
    product: model.product,
    screens: model.screens
  };
  const out = path.join(folder, 'spec.json');
  fs.writeFileSync(out, JSON.stringify(json, null, 2) + '\n', 'utf8');
  console.log('OK: wrote ' + out + ' (' + json.counts.screens + ' screens, ' + json.counts.functions + ' functions, ' + json.counts.criteria + ' criteria, ' + json.counts.openPoints + ' open points)');
}

({ '--list': cmdList, '--verify': cmdVerify, '--to-md': cmdToMd, '--to-json': cmdToJson })[flags[0]]();
