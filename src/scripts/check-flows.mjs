#!/usr/bin/env node
/*
 * check-flows.mjs: plays the flow of each criterion (src/flows.json) in the built page, in headless Edge,
 * and reports PASS or FAIL for each criterion. A flow clicks, types and checks text the way a person would.
 *
 *   node check-flows.mjs <index.html | folder> [--width 1440] [--height 1024]
 *
 * Exit 0: every flow passed (or the page has no flow). Exit 3: a flow failed. Exit 1: the page could not run.
 * It writes flow-check.json beside the page. A pass proves the prototype does what the criterion says on this screen.
 * It does not prove the real product does: the product needs its own tests (story tests, and E2E for the e2e criteria).
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const S = require('./lib/spec.js');
const { EDGE, fileUrl, runEdge } = require('./lib/edge.js');

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const input = args.filter((a, i) => a.indexOf('--') !== 0 && !(i > 0 && /^--(width|height)$/.test(args[i - 1])))[0];
if (!input) { console.error('Usage: node check-flows.mjs <index.html | folder> [--width 1440] [--height 1024]'); process.exit(1); }
const { folder, page } = S.resolveInput(input);
if (!fs.existsSync(page)) { console.error('Cannot find the page: ' + page); process.exit(1); }
if (!EDGE) { console.error('No Edge found. The flows need Microsoft Edge.'); process.exit(1); }
const width = Number(opt('--width', 1440)), height = Number(opt('--height', 1024));

const html = fs.readFileSync(page, 'utf8');
const fm = html.match(/<script type="application\/json" id="meerkatFlows">([\s\S]*?)<\/script>/);
let flows = {};
try { flows = fm ? JSON.parse(fm[1]) : {}; } catch (e) { console.error('FAIL: the flows in the page are not valid JSON. Run assemble.js again'); process.exit(1); }
// A skip entry ({ "skip": "<reason>" }) says why a criterion has no flow. It is not played
const ids = Object.keys(flows).filter((id) => Array.isArray(flows[id]));
if (!ids.length) { console.log('RESULT: no flows. Write src/flows.json and run assemble.js (references/prototype-code.md, "Flows")'); process.exit(0); }

// The runner inside a copy of the page: wait for the prototype, play every flow fast, write the results as JSON
const RUN = `<script>
(function () {
  var t0 = Date.now(), out = {};
  function done() { var s = document.createElement('script'); s.type = 'application/json'; s.id = 'flowCapture'; s.textContent = JSON.stringify(out).replace(/</g, '\\\\u003c'); document.body.appendChild(s); }
  function go() {
    var F = window.MeerkatShell && window.MeerkatShell.flow;
    if (!F) { out.error = 'the shell has no flow player. Rebuild the page with build-offline.js'; return done(); }
    F.runAll().then(function (r) { out.results = r; done(); }, function (e) { out.error = String(e && e.message || e); done(); });
  }
  function wait() {
    var app = document.getElementById('app');
    if (document.getElementById('protoError')) { out.error = 'the prototype has an error box'; return done(); }
    if ((app && (app.innerText || '').trim()) || Date.now() - t0 > 6000) setTimeout(go, 500); else setTimeout(wait, 150);
  }
  if (document.readyState === 'complete') wait(); else window.addEventListener('load', wait);
})();
</script>`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'meerkat-flows-'));
const copyFile = path.join(tmp, 'flows.html');
let copy = html.replace(/<body\b[^>]*>/, (t) => t.replace(/\sdata-spec="[^"]*"/, '').replace(/>$/, ' data-spec="hidden">'));
const end = copy.lastIndexOf('</body>');
copy = end >= 0 ? copy.slice(0, end) + RUN + '\n' + copy.slice(end) : copy + RUN;
fs.writeFileSync(copyFile, copy, 'utf8');
// Each step waits up to 2.5 s for its target, so the budget grows with the number of steps
const steps = ids.reduce((n, id) => n + (Array.isArray(flows[id]) ? flows[id].length : 0), 0);
// The real time a run may take grows with the steps: on a busy machine one step can take seconds
const limit = Math.min(1800000, Math.max(180000, 60000 + steps * 15000));
const t0 = Date.now();
const { dom } = runEdge(fileUrl(copyFile), { width, height, budget: Math.min(600000, 15000 + steps * 6000), timeout: limit });
const took = Math.round((Date.now() - t0) / 1000);
try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) { /* the temp folder */ }

const m = dom.match(/<script type="application\/json" id="flowCapture">([\s\S]*?)<\/script>/);
let cap = null;
try { cap = m ? JSON.parse(m[1]) : null; } catch (e) { cap = null; }
if (!cap) {
  if (took * 1000 >= limit - 2000) console.error('FAIL: Edge did not finish in ' + Math.round(limit / 1000) + ' s. The machine is likely busy: close other heavy apps and run it again. This is not a fault of the page');
  else console.error('FAIL: the page gave no result after ' + took + ' s. It did not load, or a script stopped it. Open it in a browser and look for the red error box');
  process.exit(1);
}
if (cap.error) { console.error('FAIL: ' + cap.error); process.exit(1); }

const rows = ids.map((id) => ({ id, ...(cap.results[id] || { ok: false, step: 0, msg: 'not played' }) }));
rows.forEach((r) => console.log((r.ok ? 'PASS ' : 'FAIL ') + ' ' + r.id + (r.ok ? '  (' + r.step + ' steps)' : '  step ' + r.step + ': ' + r.msg)));
const failed = rows.filter((r) => !r.ok).length;
const json = { page, generated: new Date().toISOString(), width, height, passed: rows.length - failed, failed, results: rows };
fs.writeFileSync(path.join(folder, 'flow-check.json'), JSON.stringify(json, null, 2) + '\n', 'utf8');
console.log('RESULT: ' + (rows.length - failed) + ' of ' + rows.length + ' flows pass. Written: ' + path.join(folder, 'flow-check.json'));
process.exit(failed ? 3 : 0);
