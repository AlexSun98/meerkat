// Runs check-consistency.js on a good page and on broken copies of it. The good page is the fixture folder, assembled.
// A broken copy must give exit 3 and name the fault. A WARN case gives exit 0 and the WARN line.
// Usage: node tests/test-check.mjs [skill folder] [work folder]
import fs from "node:fs";
import path from "node:path";
import { setup, fixtureCopy, run, expect, finish, read } from "./test-lib.mjs";

const { skill, work } = setup("check");
const dir = fixtureCopy(work, "folder", true);
const asm = run(skill, "assemble.js", [dir]);
if (asm.status !== 0) { console.log(asm.out); expect("assemble the fixture", false, "exit " + asm.status); finish(); }
const good = read(path.join(dir, "index.html"));
const goodRun = run(skill, "check-consistency.js", [path.join(dir, "index.html")]);
expect("good page: exit 0, RESULT: 0 WARN", goodRun.status === 0 && /RESULT: 0 WARN/.test(goodRun.out), "exit " + goodRun.status + (goodRun.status ? " " + goodRun.out.slice(-300) : ""));
expect("good page: one line for each screen, code and spec numbers", /\[Orders\] \(data-screen="orders"\)\s+code: 2 1 3\s+spec: 1 2 3/.test(goodRun.out) && /\[Sales report\] \(data-screen="reports"\)/.test(goodRun.out));

// Each case changes the page in one place. want: the exit code; re: the line that must name the fault.
const cases = [
  ["import line", 3, (h) => h.replace("function Menu_orders() {", "import { Button } from '@mui/material';\nfunction Menu_orders() {"), /FAIL .*import line/],
  ["no App", 3, (h) => h.replace("function App() {", "function Root() {"), /FAIL .*function App\(\)/],
  ["badge without function", 3, (h) => h.replace('<Numbered data-k="2">\n          <Button variant="contained"', '<Numbered data-k="9">\n          <Button variant="contained"'), /FAIL .*badge 9, but the spec has no function/],
  ["function without badge", 3, (h) => h.replace('<Numbered data-k="1" block>\n        <Stack spacing={2}>', '<Numbered block>\n        <Stack spacing={2}>'), /FAIL .*screen orders: the spec has function 1, but the code has no badge/],
  ["duplicate data-id", 3, (h) => h.replace('data-id="orders.f1.interaction"', 'data-id="orders.f2.interaction"'), /FAIL .*"orders.f2.interaction" is on 2 elements/],
  ["function with no criteria lines", 3, (h) => h.replace(/<li data-ac="orders-1\.\d"[^>]*>[^<]*<\/li>/g, ""), /FAIL .*function 1 \(Order list\): the acceptance criteria have no line/],
  ["function with no criteria part", 3, (h) => h.replace(/<ol data-part="criteria">(\s*<li data-ac="orders-1)/, '<ol data-part="rules">$1'), /FAIL .*function 1 \(Order list\): no acceptance criteria/],
  ["duplicate data-ac", 3, (h) => h.replace('data-ac="orders-1.2"', 'data-ac="orders-1.1"'), /FAIL .*"orders-1.1" is used 2 times/],
  ["malformed data-ac", 3, (h) => h.replace('data-ac="orders-1.2"', 'data-ac="orders 1-2"'), /FAIL .*does not have the form/],
  ["invalid data-level", 3, (h) => h.replace('data-level="e2e"', 'data-level="unit"'), /FAIL .*data-level "unit"/],
  ["no Screen states table", 3, (h) => h.replace('<section data-part="states"><h3>Screen states</h3>', '<section data-part="state-list"><h3>Screen states</h3>'), /FAIL .*screen orders: no Screen states table/],
  ["function in the product layer", 3, (h) => h.replace('<section data-part="problem">', '<section data-layer="function" data-k="1"></section><section data-part="problem">'), /FAIL .*product layer has a function/],
  ["data-k not a number", 3, (h) => h.replace('<Numbered data-k="2">\n          <Button variant="contained"', '<Numbered data-k="b">\n          <Button variant="contained"').replace('data-k="2" data-type="form-create"', 'data-k="b" data-type="form-create"'), /FAIL .*data-k "b" is not a plain number/],
  ["data-screen not letters and digits", 3, (h) => h.replace('data-screen="reports"', 'data-screen="sales-report"'), /FAIL .*letters and digits only/],
  ["a spec with no layers", 3, (h) => h.replace(/<div id="specBody">[\s\S]*<!-- \/specBody -->/, '<div id="specBody"><div>Orders</div></div><!-- /specBody -->'), /FAIL .*found no article\[data-layer\]/],
  ["no runtime", 3, (h) => h.replace(/<script id="meerkatRuntime">/, '<script id="otherRuntime">'), /FAIL .*runtime is not loaded/],
  ["no chromeBase style", 3, (h) => h.replace('<style id="chromeBase">', "<style>"), /FAIL .*chromeBase/],
  ["circled badge (WARN only)", 0, (h) => h.replace('<Numbered data-k="2">\n          <Button variant="contained"', '<Numbered data-k="\u2461">\n          <Button variant="contained"').replace('data-k="2" data-type="form-create"', 'data-k="\u2461" data-type="form-create"'), /WARN .*circled digits/],
  ["unknown role (WARN only)", 0, (h) => h.replace('<div data-part="who" data-edit data-id="reports.f1.who">Sales manager</div>', '<div data-part="who" data-edit data-id="reports.f1.who">Sales manager, Finance team</div>'), /WARN .*role "Finance team" is not in the product Users and roles table\. Used in reports\.f1\.who/],
  ["a journey with no e2e criterion (WARN only)", 0, (h) => h.replace(' data-level="e2e" data-journey="1"', ""), /WARN .*journey 1 \(Take a phone order\) has no E2E check/],
  ["an e2e criterion with no reason (WARN only)", 0, (h) => h.replace('data-ac="orders-1.1"', 'data-ac="orders-1.1" data-level="e2e"'), /WARN .*orders-1\.1" is e2e and does not say why/],
  ["a missing fixed state (WARN only)", 0, (h) => h.replace(/<tr data-state="saving">.*?<\/tr>/, ""), /WARN .*no row for saving/],
];
for (const [name, want, change, re] of cases) {
  const out = change(good);
  if (out === good) { expect(name, false, "the test did not change the page"); continue; }
  const file = path.join(work, "case.html");
  fs.writeFileSync(file, out);
  const r = run(skill, "check-consistency.js", [file]);
  const why = (r.out.match(/^FAIL .*$/m) || r.out.match(/^WARN .*$/m) || [""])[0].slice(0, 110);
  expect(name + ": exit " + want + " and the line names it", r.status === want && re.test(r.out), "exit " + r.status + (why ? ", " + why : ""));
}
// A folder works as input too
expect("folder as input", run(skill, "check-consistency.js", [dir]).status === 0);
expect("missing file: exit 1", run(skill, "check-consistency.js", [path.join(work, "none.html")]).status === 1);
expect("a page with no #specBody: exit 1", (() => { const f = path.join(work, "plain.html"); fs.writeFileSync(f, "<html><body>x</body></html>"); return run(skill, "check-consistency.js", [f]).status === 1; })());
finish();
