#!/usr/bin/env node
/*
 * merge-review.js: applies what a reviewer sent back to src/spec.html of a prototype folder, by data-id. Then runs assemble.js.
 *
 * Usage:
 *   node merge-review.js <review.txt | export.html> <folder | folder/index.html> [--dry-run]
 *
 * Input:
 *   - A review text that starts with "MEERKAT REVIEW 1". Actions: accept, set, answer, comment, ok, section, resolve.
 *   - An exported copy of the page (.html). The script reads its #specBody with the core, and takes what is not in
 *     src/spec.html: values with data-user-edited, comments, resolved comments, "Looks right" marks and note sections.
 *     Each of them keeps its own author and time.
 * Rules (core/spec-core.js, applyReview):
 *   - It never overwrites an element that has data-user-edited with a text of another person. It reports a conflict and goes on.
 *     The same person may change their own text in a later round.
 *   - An id that the spec does not have is reported, not dropped silently. The other actions are applied.
 *   - It writes a spec-only backup to _archive/ before it writes, and a copy of a review text to reviews/.
 *   - --dry-run prints the report and writes nothing.
 *
 * Exit codes: 0 all applied (or already there), 2 some ids unknown or some conflicts (the rest is applied),
 *             1 bad input (nothing is written), 3 applied, but assemble.js reported a failed check.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const H = require('./lib/html');
const S = require('./lib/spec');
const C = require('../core/spec-core');

const argv = process.argv.slice(2);
const dryRun = argv.indexOf('--dry-run') >= 0;
const badFlags = argv.filter((a) => a.indexOf('--') === 0 && a !== '--dry-run');
const files = argv.filter((a) => a.indexOf('--') !== 0);
function fail(msg) { console.error('FAIL: ' + msg); process.exit(1); }
if (badFlags.length) fail('unknown flag: ' + badFlags.join(' '));
if (files.length < 2) fail('usage: node merge-review.js <review.txt | export.html> <folder> [--dry-run]');

const inputPath = path.resolve(files[0]);
if (!fs.existsSync(inputPath)) fail('cannot find the review: ' + inputPath);
const { folder, page } = S.resolveInput(files[1]);
const specFile = path.join(folder, 'src', 'spec.html');
if (!fs.existsSync(specFile)) fail('the folder has no src/spec.html. Run assemble.js --extract <index.html> <folder> first: ' + folder);

const input = S.lf(fs.readFileSync(inputPath, 'utf8'));
const specText = S.lf(fs.readFileSync(specFile, 'utf8'));
const spec = S.loadSpec(specText);
const pageHtml = fs.existsSync(page) ? fs.readFileSync(page, 'utf8') : '';

/* ---------------- Read the input ---------------- */

let review, kind;
const noId = [];
if (/^\s*MEERKAT REVIEW/.test(input)) {
  try { review = C.parseReview(input.replace(/^\s+/, '')); } catch (e) {
    (e.lines || [e.message]).forEach((l) => console.error('  ' + l));
    fail('the review has ' + (e.lines || [e.message]).length + ' lines that the script cannot read. Nothing is written');
  }
  kind = 'text';
} else if (S.locateSpecBody(input)) {
  // An exported page: what its spec has that the file does not, as review items with their own authors and times.
  const loc = S.locateSpecBody(input);
  const exp = S.loadSpec(input.slice(loc.innerStart, loc.innerEnd));
  C.values(exp.model).forEach((x) => { if (x.v.userEdited && !x.v.id) noId.push(x.v.text); });
  [exp.model.product].concat(exp.model.screens).filter(Boolean).forEach((L) => L.notes.forEach((n) => { if (!n.id) noId.push(n.title ? n.title.text : 'note'); }));
  review = { header: { key: S.protoKeyOf(input), module: S.moduleOf(input) }, lines: C.reviewItems(exp.model, spec.model, []) };
  kind = 'html';
} else fail('the input is not a review text (first line "' + C.REVIEW_HEADER + '") and not an exported page (no #specBody): ' + inputPath);

/* ---------------- Apply ---------------- */

const res = C.applyReview(spec.tree, review, {});
noId.forEach((t) => res.unknown.push({ line: 0, verb: 'set', id: '', msg: 'an edited element of the export has no data-id: "' + t.slice(0, 50) + '"' }));

/* ---------------- Report and write ---------------- */

const head = review.header || {};
const curKey = S.protoKeyOf(pageHtml);
console.log('');
console.log('=== Merge of a review ===');
console.log('Review: ' + inputPath + ' (' + (kind === 'text' ? 'review text' : 'exported page') + ')');
console.log('Folder: ' + folder);
if (head.by) console.log('By: ' + head.by + (head.at ? ', at ' + head.at : ''));
if (head.key && curKey && head.key !== curKey) {
  console.log('WARN  the review was made on the key ' + head.key + '. The page has ' + curKey + ' now, so the spec changed after the review. Each id that still exists is applied');
}
const fmt = (r) => (r.line ? 'line ' + r.line + ': ' : '') + r.verb + ' ' + (r.id || '(no id)') + (r.msg ? ': ' + r.msg : '');
const show = (title, list) => { console.log(title + ': ' + list.length); list.forEach((r) => console.log('    ' + fmt(r))); };
show('Applied', res.applied);
show('Already there (skipped)', res.skipped);
show('Unknown ids (not applied)', res.unknown);
show('Conflicts (not applied)', res.conflicts);

const code = res.unknown.length || res.conflicts.length ? 2 : 0;
if (dryRun) {
  console.log('[--dry-run] Nothing is written.');
  process.exit(code);
}

let wrote = false;
if (res.applied.length) {
  const out = H.serialize(spec.root);
  const backup = S.backupSpec(folder, specText);
  fs.writeFileSync(specFile, out, 'utf8');
  wrote = true;
  console.log('Written: src/spec.html' + (backup ? '. Backup: ' + backup : ''));
}
if (kind === 'text') {
  const dir = path.join(folder, 'reviews');
  fs.mkdirSync(dir, { recursive: true });
  let file = path.join(dir, 'review-' + S.stamp() + '.txt');
  for (let i = 2; fs.existsSync(file); i++) file = path.join(dir, 'review-' + S.stamp() + '-' + i + '.txt');
  fs.writeFileSync(file, input, 'utf8');
  console.log('Copy of the review: ' + file);
}
if (code) console.log('Tell the person about each unknown id and each conflict. Never overwrite a text of a person.');
if (!wrote) { console.log('No change to the spec. assemble.js is not run.'); process.exit(code); }

const asm = spawnSync(process.execPath, [path.join(__dirname, 'assemble.js'), folder], { encoding: 'utf8' });
process.stdout.write(asm.stdout || '');
process.stderr.write(asm.stderr || '');
if (asm.status !== 0) { console.log('merge-review.js: assemble.js ended with exit ' + asm.status + '. The spec is merged.'); process.exit(asm.status === 1 ? 1 : 3); }
process.exit(code);
