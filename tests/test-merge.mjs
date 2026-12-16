// Tests merge-review.js on the fixture folder:
//   a "MEERKAT REVIEW 1" text is applied by id and assembled; an unknown id gives exit 2 and the rest is applied;
//   a set on a value with data-user-edited of another person is a conflict and is not written; the same person may update their text;
//   --dry-run writes nothing; a second run of the same review changes nothing; an unknown review format is refused;
//   an exported page merges its user-edited values, comments, resolved comments, review marks and note sections.
// Usage: node tests/test-merge.mjs [skill folder] [work folder]
import fs from "node:fs";
import path from "node:path";
import { setup, fixtureCopy, run, expect, finish, read, keyOf } from "./test-lib.mjs";

const { skill, work } = setup("merge");
const dir = fixtureCopy(work, "folder", true);
const asm = run(skill, "assemble.js", [dir]);
if (asm.status !== 0) { console.log(asm.out); expect("assemble the fixture", false, "exit " + asm.status); finish(); }
const spec = path.join(dir, "src", "spec.html"), page = path.join(dir, "index.html");
const key0 = keyOf(read(page));

const review = (lines) => ["MEERKAT REVIEW 1", "module: Orders admin", "key: " + key0, "by: Ana", "at: 2026-12-01T10:50:00Z", "---", ...lines, ""].join("\n");
const good = review([
  "accept  orders.f2.who",
  "set     orders.f2.fields.reference.notes :: Max 40, unique per customer",
  "answer  orders.f2.q1 :: No, one draft per date",
  "comment orders.f2 [question] :: Is the reference shown on the invoice?",
  "ok      orders.f1",
  "section orders.n1 :: Rollout note :: Pilot with two branches first\\nThen all branches",
  "resolve c-1796121720-ana",
]);
const reviewFile = path.join(work, "review.txt");
fs.writeFileSync(reviewFile, good);

// Dry run
const before = read(spec);
const rd = run(skill, "merge-review.js", [reviewFile, dir, "--dry-run"]);
expect("dry run exit 0, reports 7 applied", rd.status === 0 && /Applied: 7/.test(rd.out), "exit " + rd.status);
expect("dry run writes nothing", read(spec) === before && !fs.existsSync(path.join(dir, "reviews")) && !fs.existsSync(path.join(dir, "_archive")));

// Apply
const r1 = run(skill, "merge-review.js", [reviewFile, dir]);
const s1 = read(spec);
expect("review text applied: exit 0", r1.status === 0, "exit " + r1.status + (r1.status ? " " + r1.out.slice(0, 300) : ""));
const acc = s1.match(/<div data-part="who"[^>]*data-id="orders\.f2\.who"[^>]*>([^<]*)</);
expect("accept wrote the suggestion as a person's text", !!acc && acc[1] === "Sales staff" && /data-user-edited="1" data-by="Ana"/.test(acc[0]) && !/data-suggest/.test(acc[0]), acc ? acc[0].slice(0, 160) : "no element");
expect("set wrote the text", s1.includes(">Max 40, unique per customer<"));
expect("answer wrote the text", s1.includes(">No, one draft per date<"));
expect("comment added to the comments aside of the screen", /<aside data-part="comments" hidden>[\s\S]*data-on="orders\.f2" data-type="question" data-by="Ana"[^>]*>Is the reference shown on the invoice\?<\/div>\s*<\/aside>/.test(s1));
expect("ok marked the function", /data-id="orders\.f1"[^>]*data-review="ok" data-review-by="Ana"/.test(s1));
expect("note section added before the comments aside, the new line kept", /<section data-part="note" data-id="orders\.n1"[\s\S]*Pilot with two branches first<br>Then all branches<\/div>\s*<\/section>\s*<aside data-part="comments"/.test(s1));
expect("resolve marked the comment", /data-id="c-1796121720-ana"[^>]*data-resolved="1"/.test(s1));
expect("page assembled with a new key", keyOf(read(page)) !== key0 && read(page).includes("Max 40, unique per customer"));
expect("review copy saved", fs.existsSync(path.join(dir, "reviews")) && fs.readdirSync(path.join(dir, "reviews")).length === 1);
expect("spec-only backup of the old spec", fs.existsSync(path.join(dir, "_archive")) && fs.readdirSync(path.join(dir, "_archive")).length === 1 && read(path.join(dir, "_archive", fs.readdirSync(path.join(dir, "_archive"))[0])) === before);

// The same review again: nothing changes
const r2 = run(skill, "merge-review.js", [reviewFile, dir]);
expect("same review again: exit 0, no change", r2.status === 0 && read(spec) === s1 && /Applied: 0/.test(r2.out), "exit " + r2.status);

// Unknown id and conflict
const bad = path.join(work, "review-bad.txt");
fs.writeFileSync(bad, review([
  "set     orders.f9.nothing :: x",
  "set     product.users.sales-staff.what-they-do-here :: Only find orders",
  "set     orders.f1.interaction :: Type in the box. The list filters as you type.",
]).replace("by: Ana", "by: Ben"));
const r3 = run(skill, "merge-review.js", [bad, dir]);
const s3 = read(spec);
expect("unknown id and conflict: exit 2", r3.status === 2, "exit " + r3.status);
expect("unknown id reported with its line", /Unknown ids \(not applied\): 1\s+line 7: set orders\.f9\.nothing/.test(r3.out));
expect("conflict reported, the person's text kept", /Conflicts \(not applied\): 1/.test(r3.out) && s3.includes(">Find and create orders<") && !s3.includes("Only find orders"));
expect("the rest applied", s3.includes("The list filters as you type."));

// The same person may change their own text in a later round. Another person may not (the check above).
const own = path.join(work, "review-own.txt");
fs.writeFileSync(own, review(["set     product.users.sales-staff.what-they-do-here :: Find, create and cancel orders"]).replace("at: 2026-12-01T10:50:00Z", "at: 2026-12-01T11:00:00Z"));
const rOwn = run(skill, "merge-review.js", [own, dir]);
expect("own text, later round: exit 0", rOwn.status === 0, "exit " + rOwn.status);
expect("own text updated", read(spec).includes("Find, create and cancel orders"));

// An unknown review format. Nothing is written.
const other = path.join(work, "review-other.txt");
fs.writeFileSync(other, review(["set     orders.f2.who :: x"]).replace("MEERKAT REVIEW 1", "MEERKAT REVIEW 2"));
const sV = read(spec);
const rV = run(skill, "merge-review.js", [other, dir]);
expect("unknown review format: exit 1, nothing written", rV.status === 1 && read(spec) === sV && /line 1: .*MEERKAT REVIEW 1/.test(rV.out), "exit " + rV.status);

// Exported page: a value edited in the browser, a review mark, a new comment, a resolved comment and a note section
const dir2 = fixtureCopy(work, "folder2", true);
run(skill, "assemble.js", [dir2]);
let exp = read(path.join(dir2, "index.html"));
const exp0 = exp;
exp = exp.replace(/<div data-part="who" data-edit data-suggest="Sales staff, Sales manager" data-basis="From the requirement, line 2" data-id="orders\.f1\.who"><\/div>/,
  '<div data-part="who" data-edit data-id="orders.f1.who" data-user-edited="1" data-by="Ben" data-at="2026-12-02T09:00:00Z">Sales staff and team leads</div>')
  .replace('data-k="2" data-type="form-create" data-id="orders.f2"', 'data-k="2" data-type="form-create" data-id="orders.f2" data-review="ok" data-review-by="Ben" data-review-at="2026-12-02T09:01:00Z"')
  .replace('data-at="2026-12-01T10:42:00Z">Is the reference unique per customer?</div>', 'data-at="2026-12-01T10:42:00Z" data-resolved="1">Is the reference unique per customer?</div>\n    <div class="comment" data-id="c-1796200000-ben" data-on="orders.f1" data-type="change" data-by="Ben" data-at="2026-12-02T09:02:00Z">Sort by created date.</div>')
  .replace('<aside data-part="comments" hidden></aside>\n</article>\n</div>', '<section data-part="note" data-id="reports.n2" data-by="Ben" data-at="2026-12-02T09:03:00Z"><h3 data-edit data-user-edited="1" data-by="Ben" data-at="2026-12-02T09:03:00Z" data-id="reports.n2.title">Pilot</h3><div data-edit data-user-edited="1" data-by="Ben" data-at="2026-12-02T09:03:00Z" data-id="reports.n2.text">Two branches</div></section>\n  <aside data-part="comments" hidden></aside>\n</article>\n</div>');
const changes = [exp0 !== exp, /Sales staff and team leads/.test(exp), /data-review-by="Ben"/.test(exp), /Sort by created date/.test(exp), /reports\.n2/.test(exp)];
expect("the test made each change in the export", changes.every(Boolean), changes.join());
const expFile = path.join(work, "export.html");
fs.writeFileSync(expFile, exp);
const r4 = run(skill, "merge-review.js", [expFile, dir2]);
const s4 = read(path.join(dir2, "src", "spec.html"));
expect("exported page merged: exit 0, 5 applied", r4.status === 0 && /Applied: 5/.test(r4.out), "exit " + r4.status + " " + (r4.out.match(/Applied[\s\S]*?Conflicts[^\n]*/) || [""])[0].replace(/\s+/g, " ").slice(0, 300));
expect("export: edited value applied with its own author", /data-id="orders\.f1\.who" data-user-edited="1" data-by="Ben" data-at="2026-12-02T09:00:00Z">Sales staff and team leads</.test(s4));
expect("export: review mark applied", /data-id="orders\.f2"[^>]*data-review="ok" data-review-by="Ben"/.test(s4));
expect("export: new comment keeps its id", s4.includes('data-id="c-1796200000-ben"') && s4.includes("Sort by created date."));
expect("export: resolved comment", /data-id="c-1796121720-ana"[^>]*data-resolved="1"/.test(s4));
expect("export: note section applied", s4.includes('data-id="reports.n2"') && s4.includes(">Two branches<"));

// Bad input
const junk = path.join(work, "junk.txt");
fs.writeFileSync(junk, "MEERKAT REVIEW 1\nby: Ana\n---\nfrobnicate orders.f1\n");
const sBefore = read(spec);
const r5 = run(skill, "merge-review.js", [junk, dir]);
expect("unreadable action: exit 1, nothing written", r5.status === 1 && read(spec) === sBefore && /line 4: unknown action/.test(r5.out), "exit " + r5.status);
finish();
