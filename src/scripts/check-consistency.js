#!/usr/bin/env node
/*
 * check-consistency.js: the self-check of a built page. It checks the number mapping, the spec structure
 * and what the page needs to load.
 *
 * Usage:
 *   node check-consistency.js <index.html | folder>      (a folder means <folder>/index.html)
 *
 * Checks (FAIL makes exit 3, WARN does not):
 *   Load (this script): the runtime of the adapter, <style id="chromeBase"> before any Tailwind CSS.
 *   Spec and code (core/spec-core.js, check()): function App(), no import or export line;
 *     for each screen, the data-k values of Menu_<id> in the code and the functions (section data-layer="function") of the
 *     screen are the same set; data-k is a plain number; each data-id and each data-ac is unique, data-ac has the form
 *     <screen>-<k>.<n>, a valid data-level, few e2e criteria on a screen; each function has criteria; each screen has a
 *     Screen states table; the role check: each role in "Who can open" and "Who can do it" is in the product Users and roles.
 *
 * Limit: the script does not understand business meaning. A person still compares fields, states and rules with the prototype.
 * Exit codes: 0 good, 3 a check failed, 1 bad input (no file, or not a page of this skill).
 */
'use strict';
const fs = require('fs');
const S = require('./lib/spec');
const C = require('../core/spec-core');

const arg = process.argv.slice(2).filter((a) => a.indexOf('--') !== 0)[0];
if (!arg) { console.error('Usage: node check-consistency.js <index.html | folder>'); process.exit(1); }
const { page } = S.resolveInput(arg);
if (!fs.existsSync(page)) { console.error('Cannot find the file: ' + page); process.exit(1); }
const html = fs.readFileSync(page, 'utf8');
const parts = S.extractParts(html);
if (!parts) { console.error('Cannot find #specBody or #protoTpl. This skill did not make this page: ' + page); process.exit(1); }

const lines = [];
const fails = [], warns = [];
const FAIL = (m) => { fails.push(m); lines.push('FAIL  ' + m); };
const WARN = (m) => { warns.push(m); lines.push('WARN  ' + m); };
const OK = (m) => lines.push('OK    ' + m);

/* ---------------- Load ---------------- */
const hasRuntime = /<script\b[^>]*src=["'][^"']*runtime\.js["']/i.test(html) ||
  (/<script id="meerkatRuntime">/.test(html) && html.indexOf('MeerkatRuntime') >= 0);
if (!hasRuntime) FAIL('the runtime is not loaded (no script tag for runtime.js and no inline copy). The prototype cannot render');
const base = html.indexOf('<style id="chromeBase">');
const tw = Math.max(html.indexOf('cdn.tailwindcss.com'), html.indexOf('/*! tailwindcss v'));
if (base < 0) FAIL('the style block <style id="chromeBase"> is missing. The shell loses its styles');
else if (tw >= 0 && base > tw) FAIL('<style id="chromeBase"> comes after Tailwind. It must come before it');

/* ---------------- Spec and code: the rules of the core ---------------- */
const code = parts.proto;
const model = S.loadSpec(parts.spec).model;
C.check(model, code).forEach((r) => (r.level === 'FAIL' ? FAIL : WARN)(r.msg));

/* ---------------- Flows: the played steps of the criteria (src/flows.json, in the page as #meerkatFlows) ---------------- */
const VERBS = ['click', 'type', 'choose', 'see', 'gone', 'state', 'reveal', 'home'];
const fm = html.match(/<script type="application\/json" id="meerkatFlows">([\s\S]*?)<\/script>/);
let flows = {};
try { flows = fm ? JSON.parse(fm[1]) : {}; } catch (e) { FAIL('the flows in the page are not valid JSON. Run assemble.js again'); }
const acs = C.criteria(model);
const known = new Set(acs.map((a) => a.ac));
Object.keys(flows).forEach((id) => {
  if (!known.has(id)) FAIL('flow "' + id + '": there is no criterion with this id. A flow plays one criterion of the spec');
  const steps = flows[id];
  // A skip entry says why the criterion cannot be played: a reason a person can read
  if (steps && !Array.isArray(steps) && typeof steps === 'object') { if (!steps.skip || typeof steps.skip !== 'string') FAIL('flow "' + id + '": a skip entry needs a reason: { "skip": "<why it cannot be played>" }'); return; }
  if (!Array.isArray(steps) || !steps.length) { FAIL('flow "' + id + '": it must be a list of steps, or { "skip": "<reason>" }'); return; }
  steps.forEach((s, i) => {
    const verb = VERBS.filter((v) => s && s[v] !== undefined);
    if (verb.length !== 1) FAIL('flow "' + id + '", step ' + (i + 1) + ': it needs one of ' + VERBS.join(', ') + ' (it has ' + (verb.join(', ') || 'none') + ')');
    else if (verb[0] === 'type' && s.value === undefined) FAIL('flow "' + id + '", step ' + (i + 1) + ': "type" needs a "value"');
    else if (verb[0] === 'choose' && s.option === undefined) FAIL('flow "' + id + '", step ' + (i + 1) + ': "choose" needs an "option"');
    if (s && !s.say) WARN('flow "' + id + '", step ' + (i + 1) + ': no "say". The person who plays it sees no words for this step');
  });
});
const story = acs.filter((a) => (a.level || 'story') === 'story' && a.state !== 'sug');
const played = story.filter((a) => Array.isArray(flows[a.ac])).length;
const skipped = story.filter((a) => flows[a.ac] && !Array.isArray(flows[a.ac])).length;
const bare = story.filter((a) => !flows[a.ac]);
if (story.length) OK('flows: ' + played + ' of ' + story.length + ' Storybook criteria can be played, ' + skipped + ' skipped with a reason');
// Only when the page has flows at all: then each Storybook criterion gets a flow or a reason, so no line is left unexplained
if (Object.keys(flows).length && bare.length) WARN(bare.length + ' Storybook criteria have no flow and no skip reason: ' + bare.slice(0, 8).map((a) => a.ac).join(', ') + (bare.length > 8 ? ' ...' : ''));

// One line for each screen: the badges of the code and the functions of the spec
const left = C.protoScreens(code, model.screens.map((s) => s.id));
const report = [];
const ids = model.screens.map((s) => s.id);
Object.keys(left).forEach((id) => { if (ids.indexOf(id) < 0) ids.push(id); });
ids.forEach((id) => {
  const s = model.screens.find((x) => x.id === id);
  const rk = s ? s.functions.map((f) => f.k) : [];
  report.push('[' + (s ? s.label : id) + '] (data-screen="' + id + '")  code: ' + ((left[id] || { keys: [] }).keys.join(' ') || '(none)') + '  spec: ' + (rk.join(' ') || '(none)'));
});

/* ---------------- Report ---------------- */
console.log('');
console.log('=== Self-check: numbers, spec structure, page load ===');
console.log('File: ' + page);
report.forEach((l) => console.log(l));
console.log('');
if (!fails.length) OK('numbers, spec structure and page load');
lines.forEach((l) => console.log(l));
console.log('RESULT: ' + (fails.length ? fails.length + ' FAIL, ' : '') + warns.length + ' WARN');
console.log('Limit: a pass does not mean the business content is in sync. A person still compares fields, states and rules with the prototype.');
process.exit(fails.length ? 3 : 0);
