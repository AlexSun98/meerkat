// Tests edit-spec.js on the fixture folder: --list, --to-md, --to-json, and --verify.
// --verify passes after an edit of an editable value, and exits 3 after a change of locked text or a removed data-user-edited mark.
// Usage: node tests/test-edit.mjs [skill folder] [work folder]
import fs from "node:fs";
import path from "node:path";
import { setup, fixtureCopy, run, expect, finish, read } from "./test-lib.mjs";

const { skill, work } = setup("edit");
const dir = fixtureCopy(work, "folder", true);
const asm = run(skill, "assemble.js", [dir]);
if (asm.status !== 0) { console.log(asm.out); expect("assemble the fixture", false, "exit " + asm.status); finish(); }
const spec = path.join(dir, "src", "spec.html");

const l = run(skill, "edit-spec.js", [dir, "--list"]);
expect("--list exit 0", l.status === 0, "exit " + l.status);
expect("--list counts, with the open points split into need a person and AI assumptions", /Screens: 2\s+Functions: 6\s+Criteria: 12 \(3 open\)\s+Open points: 31 \(6 need a person, 25 AI assumptions; the page counts only the first\)\s+Comments: 1 \(1 open\)\s+User-edited: 3/.test(l.out), (l.out.match(/Screens:.*$/m) || [""])[0]);
expect("--list names functions, criteria with levels and comments", /2 Create order\s+\(id orders\.f2, form-create/.test(l.out) && /orders-2\.1 \(e2e\), orders-2\.2 \(story\), orders-2\.3 \(story\)/.test(l.out) && /\[question\] on orders\.f2 by Ana/.test(l.out));
expect("--list marks locked parts and columns", /Components: Button, Dialog, TextField, Snackbar \[locked\]/.test(l.out) && /Columns: Element \[locked\] \| How it shows \| Notes/.test(l.out));

const m = run(skill, "edit-spec.js", [path.join(dir, "index.html"), "--to-md"]);
const md = fs.existsSync(path.join(dir, "spec.md")) ? read(path.join(dir, "spec.md")) : "";
expect("--to-md exit 0 (page as input)", m.status === 0, "exit " + m.status);
expect("--to-md: the product first, then the screens", md.startsWith("# Orders admin: requirement spec\n\n## Orders admin") && md.indexOf("## Orders admin") < md.indexOf("## Orders\n") && md.indexOf("## Orders\n") < md.indexOf("## Sales report"));
expect("--to-md: the screens table is made, not typed (not in src/spec.html)", md.includes("### Screens") && md.includes("| Sales report | The sales manager compares the month total with the target. | 1 Month total (P1); 2 Edit target (P1 suggested); 3 Export report (P2 suggested) |") && !read(spec).includes("Screens</h3>"));
expect("--to-md: criteria as a checklist with ids, levels and paths", md.includes("- [ ] orders-2.1 (e2e, happy, journey 1) Given the dialog has a customer"));
expect("--to-md: open suggestion", md.includes("- [ ] orders-2.3 (story, edge) Not decided. Suggested: Given the customer is on credit hold"));
expect("--to-md: open question", md.includes("- Can one customer have two draft orders for the same date? Not decided. Suggested: Yes"));
expect("--to-md: comments at the end of the screen", /### Comments\n\n- \[question\] on orders\.f2, Ana/.test(md) && md.indexOf("### Comments") > md.indexOf("#### 3 Order detail") && md.indexOf("### Comments") < md.indexOf("## Sales report"));

const j = run(skill, "edit-spec.js", [dir, "--to-json"]);
let json = null;
try { json = JSON.parse(read(path.join(dir, "spec.json"))); } catch (e) { json = null; }
expect("--to-json exit 0", j.status === 0 && !!json, "exit " + j.status);
if (json) {
  const orders = json.screens.find((x) => x.id === "orders");
  const f2 = orders && orders.functions.find((f) => f.k === "2");
  const fields = f2 && f2.parts.find((p) => p.name === "fields");
  expect("--to-json: screens and functions", json.screens.length === 2 && !!f2 && f2.name === "Create order" && json.product.label === "Orders admin");
  expect("--to-json: a table with keyed columns and rows", !!fields && fields.table.rows[1].key === "reference" && fields.table.rows[1].cells[3].text === "Up to 40 characters");
  expect("--to-json: counts, open points, criteria with levels, roll-ups", json.counts.openPoints === 31 && json.criteria.find((c) => c.ac === "reports-1.1").level === "manual" && json.rollups.screens.length === 2);
}

// --verify with no backup yet: exit 1
expect("--verify with no backup: exit 1", run(skill, "edit-spec.js", [dir, "--verify"]).status === 1);
// An editable change, assembled: a backup is made and --verify passes
fs.writeFileSync(spec, read(spec).replace("Main navigation, Sales, Orders.", "Main navigation, Sales, Orders. Also on the home page."));
run(skill, "assemble.js", [dir]);
const v1 = run(skill, "edit-spec.js", [dir, "--verify"]);
expect("--verify after an editable change: exit 0", v1.status === 0 && /RESULT: pass/.test(v1.out), "exit " + v1.status);
// Locked text changed: exit 3 (a locked cell, a locked column header, a function name)
const cur = read(spec);
const locked = [
  ["a locked cell", cur.replace('<td class="lock">Up to 40 characters</td>', '<td class="lock">Up to 60 characters</td>'), /\+ Up to 60 characters/],
  ["a column header", cur.replace('<th data-col="check-rule" data-lock>Check rule</th>', '<th data-col="check-rule" data-lock>Rule</th>'), /\+ Rule/],
  ["a function name", cur.replace('<h4 data-part="name">Create order</h4>', '<h4 data-part="name">New order</h4>'), /\+ 2 New order/],
  ["a locked text part", cur.replace("Button, Dialog, TextField, Snackbar", "Button, Dialog"), /\+ Button, Dialog/],
];
for (const [name, text, re] of locked) {
  if (text === cur) { expect("--verify after " + name + " changed", false, "the test did not change the spec"); continue; }
  fs.writeFileSync(spec, text);
  const v = run(skill, "edit-spec.js", [dir, "--verify"]);
  expect("--verify after " + name + " changed: exit 3", v.status === 3 && re.test(v.out), "exit " + v.status);
}
// A data-user-edited mark removed: exit 3
fs.writeFileSync(spec, cur.replace(' data-user-edited="1"', ""));
const v3 = run(skill, "edit-spec.js", [dir, "--verify"]);
expect("--verify after a user-edited mark was removed: exit 3", v3.status === 3 && /user-edited marks: 3 -> 2/.test(v3.out), "exit " + v3.status);
// A removed id is a WARN (a review that names it cannot merge), not a FAIL
fs.writeFileSync(spec, cur.replace('<li data-q="Should the list show cancelled orders?" data-edit data-id="orders.q1"></li>', ""));
const v4 = run(skill, "edit-spec.js", [dir, "--verify"]);
expect("--verify after an id was removed: WARN, exit 0", v4.status === 0 && /WARN {2}1 data-id values are gone: orders\.q1/.test(v4.out), "exit " + v4.status);
expect("unknown flag: exit 1", run(skill, "edit-spec.js", [dir, "--bump-key"]).status === 1);
finish();
