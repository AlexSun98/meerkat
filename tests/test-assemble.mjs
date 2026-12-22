// Tests assemble.js on the fixture folder, with the minimal skeleton (tests/fixtures/skeleton.html) as its index.html:
//   ids are added by the core and stay the same on a second run; PROTO_KEY stays when the spec is unchanged and changes when it changes;
//   the system name comes from the product label; a changed spec makes a spec-only backup; extract then assemble gives the same spec and code;
//   a folder with no adapter and no page stops with exit 1; a spec with an extra </div> stops with exit 1; a badge with no function gives exit 3.
// Usage: node tests/test-assemble.mjs [skill folder] [work folder]
import fs from "node:fs";
import path from "node:path";
import { setup, fixtureCopy, run, expect, finish, read, keyOf, idsOf, SKELETON, FIXTURE } from "./test-lib.mjs";

const { skill, work } = setup("assemble");
const dir = fixtureCopy(work, "folder", true);
const spec = path.join(dir, "src", "spec.html"), page = path.join(dir, "index.html");

const r1 = run(skill, "assemble.js", [dir]);
expect("first assemble exit 0 (adapter from the skeleton runtime)", r1.status === 0, "exit " + r1.status + " " + r1.out.slice(0, 200));
const ids1 = idsOf(read(spec)), key1 = keyOf(read(page)), html1 = read(page);
expect("ids written back to src/spec.html", ids1.length === 135, ids1.length + " ids");
expect("ids are unique", new Set(ids1).size === ids1.length);
expect("contract id forms", ["orders.f2", "orders.f2.fields.reference.notes", "orders.f2.q1", "ac:orders-2.1", "orders.states.empty.what-shows", "product.journeys.1", "product.goals.goals.statement"].every((id) => ids1.includes(id)));
expect("PROTO_KEY form: proto-<module slug>-<8 hex of the spec sha1>", /^proto-ordersadmin-[0-9a-f]{8}$/.test(key1), key1);
expect("the spec goes between the open tag of #specBody and the marker", /<div id="specBody">\n<article data-layer="product"[\s\S]*<\/article>\n<\/div><!-- \/specBody -->/.test(html1));
expect("the code goes into #protoTpl", /<script type="text\/x-template" id="protoTpl">\n\/\* Orders admin[\s\S]*function App\(\)[\s\S]*\n<\/script>/.test(html1));
expect("body: data-module from the product label, data-active-menu the first screen", /<body data-module="Orders admin" data-active-menu="orders"/.test(html1));
expect("title: <module> prototype", html1.includes("<title>Orders admin prototype</title>"));
expect("no backup of the empty skeleton spec", !fs.existsSync(path.join(dir, "_archive")));

const r2 = run(skill, "assemble.js", [dir]);
expect("second assemble exit 0", r2.status === 0, "exit " + r2.status);
expect("ids stable on a second run", JSON.stringify(idsOf(read(spec))) === JSON.stringify(ids1));
expect("key stable when the spec is unchanged", keyOf(read(page)) === key1);
expect("no backup when the spec is unchanged", !fs.existsSync(path.join(dir, "_archive")));

fs.writeFileSync(spec, read(spec).replace("Main navigation, Sales, Orders.", "Main navigation, Sales, Customer orders."));
const r3 = run(skill, "assemble.js", [dir]);
const key3 = keyOf(read(page));
expect("assemble after a spec change exit 0", r3.status === 0, "exit " + r3.status);
expect("key changes when the spec changes", key3 !== key1 && /^proto-ordersadmin-/.test(key3), key1 + " -> " + key3);
const backups = fs.existsSync(path.join(dir, "_archive")) ? fs.readdirSync(path.join(dir, "_archive")) : [];
expect("spec-only backup of the old spec", backups.length === 1 && /^spec-\d{8}-\d{6}\.html$/.test(backups[0]) && read(path.join(dir, "_archive", backups[0])).includes("Main navigation, Sales, Orders.") && !read(path.join(dir, "_archive", backups[0])).includes("<body"), backups.join(", "));
expect("the page has the new spec", read(page).includes("Customer orders."));

// The product label is the one source of the system name. plan.md and --module do not win over it.
const dirN = fixtureCopy(work, "name", true);
fs.writeFileSync(path.join(dirN, "plan.md"), "# Some other name\n");
fs.writeFileSync(path.join(dirN, "src", "spec.html"), read(path.join(dirN, "src", "spec.html")).replace('data-label="Orders admin"', 'data-label="Order desk"'));
const rn1 = run(skill, "assemble.js", [dirN, "--module", "Third name"]);
expect("the product label names the page (not plan.md, not --module)", rn1.status === 0 && /data-module="Order desk"/.test(read(path.join(dirN, "index.html"))) && /^proto-orderdesk-/.test(keyOf(read(path.join(dirN, "index.html")))) && /--module "Third name" is not used/.test(rn1.out));
// A star label is a template placeholder: then plan.md names the page.
fs.writeFileSync(path.join(dirN, "src", "spec.html"), read(path.join(dirN, "src", "spec.html")).replace('data-label="Order desk"', 'data-label="\u2605System name"'));
fs.copyFileSync(SKELETON, path.join(dirN, "index.html"));
const rn2 = run(skill, "assemble.js", [dirN]);
expect("a placeholder label falls back to plan.md", rn2.status === 0 && /data-module="Some other name"/.test(read(path.join(dirN, "index.html"))), "exit " + rn2.status);

// Extract, then assemble the extracted folder: the same spec and code
const dir2 = path.join(work, "extracted");
const rx = run(skill, "assemble.js", ["--extract", page, dir2]);
expect("extract exit 0", rx.status === 0, "exit " + rx.status);
expect("extract copies the page", fs.existsSync(path.join(dir2, "index.html")));
expect("extract gives the flows back (else the next assemble empties them)", fs.existsSync(path.join(dir2, "src", "flows.json")) && JSON.stringify(JSON.parse(read(path.join(dir2, "src", "flows.json")))) === JSON.stringify(JSON.parse(read(path.join(FIXTURE, "src", "flows.json")))));
const rx2 = run(skill, "assemble.js", ["--extract", page, dir2]);
expect("extract over existing src stops with exit 1", rx2.status === 1, "exit " + rx2.status);
const ra = run(skill, "assemble.js", [dir2]);
expect("assemble of the extracted folder exit 0", ra.status === 0, "exit " + ra.status);
expect("round trip: same spec", read(path.join(dir2, "src", "spec.html")).trim() === read(spec).trim());
expect("round trip: same code", read(path.join(dir2, "src", "proto.tsx")).trim() === read(path.join(dir, "src", "proto.tsx")).trim());
expect("round trip: same key", keyOf(read(path.join(dir2, "index.html"))) === key3);

// Bad input
const dir3 = fixtureCopy(work, "noadapter", false);
const rb0 = run(skill, "assemble.js", [dir3]);
expect("no adapter and no page: exit 1", rb0.status === 1, "exit " + rb0.status);
fs.copyFileSync(path.join(dir, "index.html"), path.join(dir3, "index.html"));
fs.writeFileSync(path.join(dir3, "src", "spec.html"), read(path.join(dir3, "src", "spec.html")) + "</div>\n");
const before3 = read(path.join(dir3, "index.html"));
const rb = run(skill, "assemble.js", [dir3]);
expect("spec with an extra </div>: exit 1, the page is not written", rb.status === 1 && read(path.join(dir3, "index.html")) === before3, "exit " + rb.status);

// A badge with no function: the page is written, the check fails, exit 3
const dir4 = fixtureCopy(work, "badcheck", true);
fs.writeFileSync(path.join(dir4, "src", "proto.tsx"), read(path.join(dir4, "src", "proto.tsx")).replace('<Numbered data-k="2">', '<Numbered data-k="9">'));
const rc = run(skill, "assemble.js", [dir4]);
expect("consistency fault: exit 3, the page is written", rc.status === 3 && read(path.join(dir4, "index.html")).includes('data-k="9"'), "exit " + rc.status);
finish();
