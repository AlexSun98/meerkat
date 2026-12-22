// Tests every function of core/spec-core.js on the fixture, in Node, through the tree adapter of scripts/lib/html.js.
// Each check names the rule it guards. A check fails when the rule breaks, not only when the output changes.
// Usage: node tests/test-core.mjs [skill folder]
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { FIXTURE, modules, expect, finish, read } from "./test-lib.mjs";

const skill = path.resolve(process.argv.slice(2).filter((a) => a.indexOf("--") !== 0)[0] || path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src"));
const { C, H, S } = modules(skill);
const SPEC = read(path.join(FIXTURE, "src", "spec.html"));
const CODE = read(path.join(FIXTURE, "src", "proto.tsx"));

// A fresh tree of the fixture with ids, and its model. change(text) edits the source first.
function load(change) {
  const sp = S.loadSpec(change ? change(SPEC) : SPEC);
  const added = C.assignIds(sp.tree);
  return Object.assign(sp, { added, model: C.read(sp.tree) });
}
const base = load();
const m = base.model;
const ids = new Set(m.ids);

/* ---------------- The fixture, the demo and the skeleton have the same tables ---------------- */
{
  // "<part>" or "<function type> fields" -> the columns in order, with their locks
  const tables = (html) => {
    const out = {};
    let type = "";
    for (const t of html.matchAll(/data-type="([^"]+)"|<(?:section|table)[^>]*data-part="([^"]+)"[^>]*>(?:(?!data-part=|data-type=)[\s\S])*?<thead>([\s\S]*?)<\/thead>/g)) {
      if (t[1]) { type = t[1]; continue; }
      const key = t[2] === "fields" ? type + " fields" : t[2];
      (out[key] = out[key] || new Set()).add([...t[3].matchAll(/data-col="([^"]+)"( data-lock)?/g)].map((c) => c[1] + (c[2] ? "*" : "")).join(" "));
    }
    return out;
  };
  const all = { skeleton: tables(read(path.join(skill, "shell", "skeleton-spec.html"))), fixture: tables(SPEC), demo: tables(read(path.join(FIXTURE, "..", "..", "..", "demo", "src", "spec.html"))) };
  const bad = [];
  let compared = 0;
  for (const key of new Set(Object.values(all).flatMap((o) => Object.keys(o)))) {
    const have = Object.entries(all).filter(([, o]) => o[key]);
    if (have.length > 1) compared++;
    if (new Set(have.flatMap(([, o]) => [...o[key]])).size > 1) bad.push(key + ": " + have.map(([n, o]) => n + " [" + [...o[key]].join(" / ") + "]").join(", "));
  }
  expect("sync: a table has the same columns in the skeleton, the fixture and the demo", !bad.length && compared >= 11, compared + " compared. " + bad.join("\n"));
}

/* ---------------- UMD: the core runs in a page with no Node API ---------------- */
{
  const sandbox = {};
  sandbox.self = sandbox;
  vm.runInNewContext(read(path.join(skill, "core", "spec-core.js")), sandbox);
  vm.runInNewContext(read(path.join(skill, "core", "tree.js")), sandbox);
  const G = sandbox.MeerkatCore;
  expect("spec-core.js and tree.js load with no require and no module (a page), on the global MeerkatCore", !!G && typeof G.read === "function" && typeof G.domTree === "function" && typeof G.check === "function");
  const sp = S.loadSpec(SPEC);
  G.assignIds(sp.tree);
  expect("the page copy of the core gives the same open points as the Node copy", JSON.stringify(G.openPoints(G.read(sp.tree))) === JSON.stringify(C.openPoints(m)));
  const src = read(path.join(skill, "core", "spec-core.js"));
  expect("spec-core.js has no DOM or Node API", !/\b(document|window|require\(|process\.|querySelector|innerHTML)\b/.test(src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "")));
}

/* ---------------- read ---------------- */
expect("read: one product layer and two screens", m.product && m.product.label === "Orders admin" && m.screens.map((s) => s.id).join() === "orders,reports");
const fns = m.screens.reduce((a, s) => a.concat(s.functions), []);
expect("read: every function type of the contract is in the fixture", C.FN_TYPES.every((t) => fns.some((f) => f.type === t)), fns.map((f) => f.type).join());
const f2 = m.screens[0].functions[1];
expect("read: a function has name, priority, who, criteria and questions as L3 parts", f2.name === "Create order" && f2.parts.some((p) => p.name === "priority") && f2.parts.some((p) => p.name === "who") && f2.criteria.length === 3 && f2.questions.length === 1);
const fields = f2.parts.find((p) => p.name === "fields").table;
expect("read: table columns by data-col with the lock mark, rows keyed by the first cell", fields.cols[0].key === "element" && fields.cols[0].lock && !fields.cols[5].lock && fields.rows[1].key === "reference");
const states = m.screens[0].parts.find((p) => p.name === "states").table;
expect("read: Screen states rows keep data-state", states.rows.map((r) => r.state).join() === C.FIXED_STATES.join());
expect("read: the model is plain data (JSON round trip keeps it)", JSON.stringify(JSON.parse(JSON.stringify(m))) === JSON.stringify(m));

/* ---------------- assignIds ---------------- */
expect("assignIds: returns the count added", base.added === 133, String(base.added));
expect("assignIds: every id is unique", ids.size === m.ids.length);
const forms = ["product.problem", "product.users.sales-manager.what-they-do-here", "product.goals.non-goals.statement", "product.journeys.1", "product.journeys.2", "product.q1",
  "orders.where", "orders.states.empty.what-shows", "orders.q1", "orders.f2", "orders.f2.who", "orders.f2.fields.reference.notes", "ac:orders-2.1", "orders.f2.q1", "reports.n1.title", "reports.n1.text"];
const missing = forms.filter((id) => !ids.has(id));
expect("assignIds: the id forms of the contract", !missing.length, missing.join(", "));
expect("assignIds: a repeated row key gets -2 (two rows From Draft)", ids.has("orders.flow.draft.who-can-do-it") && ids.has("orders.flow.draft-2.who-can-do-it"));
expect("assignIds: an existing id never changes (reports.n1 stays, its parts get .title and .text)", ids.has("reports.n1") && !ids.has("reports.n2"));
expect("assignIds: a second run adds nothing", C.assignIds(base.tree) === 0);
{
  // A row with an empty first cell gets r<n>; a new question before an old one takes the next free number.
  const sp = S.loadSpec('<article data-layer="product"><section data-part="metrics"><table><thead><tr><th data-col="metric">Metric</th><th data-col="target">Target</th></tr></thead>' +
    '<tbody><tr><td data-edit>A</td><td data-edit></td></tr><tr><td data-edit></td><td data-edit></td></tr></tbody></table></section>' +
    '<section data-part="questions"><ul><li data-q="Old?" data-edit></li></ul></section></article>');
  C.assignIds(sp.tree);
  const ids2 = C.read(sp.tree).ids;
  expect("assignIds: a row with an empty first cell gets the key r<n>", ids2.includes("product.metrics.r2.target") && ids2.includes("product.metrics.a.target"), ids2.join(" "));
  const html = H.serialize(sp.root).replace('<li data-q="Old?"', '<li data-q="New?" data-edit></li><li data-q="Old?"');
  const sp2 = S.loadSpec(html);
  C.assignIds(sp2.tree);
  expect("assignIds: a later question takes the next free number, the old one keeps q1", /data-q="New\?" data-edit data-id="product.q2"/.test(H.serialize(sp2.root)) && /data-q="Old\?" data-edit data-id="product.q1"/.test(H.serialize(sp2.root)));
}

/* ---------------- openPoints ---------------- */
const op = C.openPoints(m);
const byId = (id) => op.find((o) => o.id === id);
// Tiers: a person reads only what needs them. A blank, a question and a marked suggestion need a person; a plain suggestion is an AI assumption
expect("tier: a suggestion marked data-ask needs a person", byId("orders.f2.who").tier === "ask");
expect("tier: a suggestion with a basis and no mark is an AI assumption", op.some((o) => o.state === "sug" && o.tier === "assume") && op.filter((o) => o.state === "sug" && o.id !== "orders.f2.who").every((o) => o.tier === "assume"));
expect("tier: blanks and questions always need a person", op.filter((o) => o.state === "blank" || o.state === "q").every((o) => o.tier === "ask") && op.some((o) => o.state === "blank") && op.some((o) => o.state === "q"));
{
  // More than 5 points that need a person on one screen is noise: the check warns
  const many = load((s) => s.replace(/data-edit data-suggest=/g, "data-edit data-ask data-suggest=")).model;
  const w = C.check(many, CODE).filter((r) => /points need a person/.test(r.msg));
  const few = C.check(m, CODE).filter((r) => /points need a person/.test(r.msg));
  expect("check: more than 5 Needs you points on a screen warns, 1 does not", w.length >= 1 && w[0].level === "WARN" && !few.length, w.map((r) => r.msg).join(" | "));
}
{
  // A person decides on proof. An answer in Needs you has it, and an AI assumption stays short with only its reason
  const q = byId("orders.f2.q1").proof;
  expect("proof: each line is a fact with its source and place, and the example is a table with the suggested column marked", q.facts.length === 2 && q.facts[0].source === "Requirement" && q.facts[0].where === "https://example.com/requirement#line-3" && q.facts[1].where === "" &&
    q.example.about === "One customer phones twice for the same date." && q.example.head.map((c) => c.text + (c.pick ? "*" : "")).join() === "Call,Two drafts*,One draft" && q.example.rows.length === 2 && q.example.rows[1][2] === "Stopped" && /second call is lost/.test(q.example.so) && q.example.checked === "by hand. Not run", JSON.stringify(q));
  const warns = (change) => C.check(load(change).model, CODE).filter((r) => r.level === "FAIL" && /proof/.test(r.msg)).map((r) => r.msg);
  const bare = (s) => s.replace(/ data-(evidence|example)="[^"]*"/g, "");
  const all = warns(bare);
  expect("check: an answer that needs a person and has no proof is a FAIL with its id", all.length === 1 && ["product.q1", "orders.f2.who", "orders.f2.q1"].every((i) => all[0].includes(i)) && !warns().length, JSON.stringify([all, warns()]));
  expect("check: an AI assumption and a question with no suggestion need no proof", /^3 answers/.test(all[0]) && !all[0].includes("orders.q1") && !all[0].includes("orders.access"), all[0]);
  const byAi = warns((s) => bare(s).replace('data-edit data-suggest="Yes" data-basis="The requirement does not limit it"></li>', 'data-edit data-basis="The requirement does not limit it">Yes, two drafts</li>'));
  expect("check: a question that the AI answered still needs its proof", byAi.length === 1 && byAi[0].includes("orders.f2.q1"), JSON.stringify(byAi));
  // A proof costs reading time. On an AI assumption it says that the AI is not sure, and then a person must decide
  const onAssume = warns((s) => s.replace("data-edit data-ask data-suggest=\"Sales staff\"", "data-edit data-suggest=\"Sales staff\""));
  expect("check: a proof on an AI assumption is a FAIL with its id", onAssume.length === 1 && /^1 AI assumptions have a proof: orders\.f2\.who/.test(onAssume[0]), JSON.stringify(onAssume));
  const long = warns((s) => s.replace("Checked: by hand. Not run", "").replace("Second | Draft B | Stopped", "Second | Draft B").replace("No line limits the number of drafts", "word ".repeat(21)).replace('data-basis="The requirement does not limit it"', 'data-basis="' + "word ".repeat(31) + '"'));
  expect("check: a proof that is too long, has a broken row, or does not say how it was checked is a FAIL", long.length === 4 && [/31 words/, /21 words/, /Checked:/, /same number of cells/].every((x) => long.some((l) => x.test(l))), JSON.stringify(long));
  // A fact that nobody can look up asks for trust, and a table with no marked column does not say which answer it proves
  const noPlace = warns((s) => s.replace("Sales staff take the phone orders | requirement, line 2", "Sales staff take the phone orders"));
  expect("check: a fact with no place to look it up is a FAIL", noPlace.length === 1 && /orders\.f2\.who/.test(noPlace[0]) && /no place/.test(noPlace[0]), JSON.stringify(noPlace));
  const honest = warns((s) => s.replace("Requirement | Sales staff take the phone orders | requirement, line 2", "Not proven | Nobody wrote down who takes the orders"));
  expect("check: Not proven needs no place", honest.length === 0, JSON.stringify(honest));
  const noPick = warns((s) => s.replace(/\| \*Two drafts/, "| Two drafts"));
  expect("check: an example with no marked answer column is a FAIL", noPick.length === 1 && /one column/.test(noPick[0]), JSON.stringify(noPick));
  // A cell with a sentence makes the reader compare sentences. A value can be compared at a glance
  const wordy = warns((s) => s.replace("Second | Draft B | Stopped", "Second | Draft B | No draft is open, so the call is lost"));
  expect("check: a cell of the example that explains and does not show a value is a FAIL", wordy.length === 1 && /No draft is open/.test(wordy[0]) && /5 words/.test(wordy[0]), JSON.stringify(wordy));
}
expect("openPoints: 31 in the fixture", op.length === 31, String(op.length));
expect("openPoints: each kind: a suggestion, a blank, a question", byId("orders.f2.who").state === "sug" && byId("orders.flow.draft-2.condition").state === "blank" && byId("orders.q1").state === "q");
expect("openPoints: a question with a suggestion is a question and keeps the suggestion", byId("orders.f2.q1").state === "q" && byId("orders.f2.q1").suggest === "Yes");
expect("openPoints: optional, filled and person-decided values are not open", !byId("orders.f2.which-data") && !byId("orders.f1.priority") && !byId("product.users.sales-staff.what-they-do-here"));
expect("openPoints: notes and comments are not open points", !op.some((o) => /\.n1|^c-/.test(o.id)));
expect("openPoints: layer, screen and function of each point", byId("product.q1").layer === "product" && byId("orders.access").layer === "screen" && byId("orders.f2.who").layer === "function" && byId("orders.f2.who").k === "2");
expect("openPoints: a cell gives a full question that names its row", byId("orders.f2.fields.reference.notes").label === 'Is there more to know about "Reference"?', byId("orders.f2.fields.reference.notes").label);
{
  // A row name that is only suggested still names its row. Before, the person read "Today: row r1?". An older page has this metrics table
  const sug = load((s) => s.replace(/(<section data-part="metrics">)[\s\S]*?<\/section>/, '$1<h3>Success metrics</h3><table><thead><tr><th data-col="metric">Metric</th><th data-col="target">Target</th></tr></thead>' +
    '<tbody><tr><td data-edit data-suggest="Orders lost in a month" data-basis="b"></td><td data-edit></td></tr></tbody></table></section>')).model;
  // Success metrics are the job of the product owner: the page must never ask its reader for them
  const asked = (mm) => C.check(mm, CODE).filter((r) => r.level === "FAIL" && /success metrics have 2 open points/.test(r.msg)).length;
  expect("metrics: the suggested action is text and no open point, and a metric to fill in is a FAIL", !op.some((o) => o.part === "metrics") && asked(sug) === 1 && asked(m) === 0);
  const at = (mm, id) => (C.openPoints(mm).find((p) => p.part === "metrics" && p.id.endsWith(id)) || {}).label;
  expect("openPoints: a suggested row name is used in the question", at(sug, ".metric") && at(sug, ".target") === 'What is the target for "Orders lost in a month"?', String(at(sug, ".target")));
  expect("openPoints: no question shows an id of the file", [m, sug].every((x) => C.openPoints(x).every((p) => !/\brow r?\d|\.f\d|-\d+\.\d/.test(p.label) && /\?/.test(p.label) && p.label.split(" ").length > 3)));
  const steps = C.openPoints(m).filter((p) => p.part === "flow").map((p) => p.label);
  expect("openPoints: two steps from the same status get different questions", steps.length > 1 && new Set(steps).size === steps.length, JSON.stringify(steps));
  const bare = load((s) => s.replace(/(<section data-part="metrics">)[\s\S]*?<\/section>/, "$1<table><thead><tr><th data-col=\"metric\">Metric</th></tr></thead><tbody><tr><td data-edit></td></tr></tbody></table></section>")).model;
  expect("check: an open row with no name is a FAIL", C.check(bare).some((x) => x.level === "FAIL" && /no name, so nobody can tell/.test(x.msg)));
  const ask = (q) => C.check(load((s) => s.replace('data-q="Should the list show cancelled orders?"', 'data-q="' + q + '"')).model);
  expect("check: a question with a file id is a FAIL", ask("Is the target of row r1 right?").some((x) => x.level === "FAIL" && /uses an id of the file/.test(x.msg)));
  expect("check: a question of two words is a WARN", ask("Cancelled orders?").some((x) => x.level === "WARN" && /is vague/.test(x.msg)));
}
{
  const mo = load((s) => s.replace('<div data-part="which-data" data-edit data-optional></div>', '<div data-part="which-data" data-edit data-optional data-suggest="Own orders" data-basis="x"></div>')).model;
  expect("openPoints: a suggestion wins over data-optional (it asks for a decision)", C.openPoints(mo).some((o) => o.id === "orders.f2.which-data" && o.state === "sug"));
}

/* ---------------- criteria ---------------- */
const cr = C.criteria(m);
expect("criteria: every data-ac line with its screen and function", cr.length === 12 && cr[3].id === "ac:orders-2.1" && cr[3].screen === "orders" && cr[3].k === "2");
expect("criteria: no data-level means story; e2e and manual are read", cr.find((c) => c.ac === "orders-1.1").level === "story" && cr.find((c) => c.ac === "orders-2.1").level === "e2e" && cr.find((c) => c.ac === "reports-1.1").level === "manual");
expect("criteria: an open suggestion line is 'sug'", cr.find((c) => c.ac === "orders-2.3").state === "sug");

{
  // Paths: the article template asks for the happy path, error paths and edge cases. The checks keep all three visible
  expect("criteria: each criterion carries its path", C.criteria(m).find((c) => c.ac === "orders-2.2").path === "error" && C.criteria(m).find((c) => c.ac === "orders-1.1").path === "happy");
  const bad = C.check(load((t) => t.replace('data-ac="orders-1.1" data-path="happy"', 'data-ac="orders-1.1" data-path="sunny"')).model, CODE);
  expect("check: an unknown data-path is a FAIL", bad.some((r) => r.level === "FAIL" && /data-path "sunny"/.test(r.msg)));
  const noErr = C.check(load((t) => t.replace(/data-path="error"/g, 'data-path="edge"')).model, CODE);
  expect("check: a screen with no error path warns", noErr.some((r) => r.level === "WARN" && /screen orders: no criterion is on an error path/.test(r.msg)));
  const noPath = C.check(load((t) => t.replace(' data-path="happy"', '')).model, CODE);
  expect("check: a criterion with no path warns", noPath.some((r) => r.level === "WARN" && /1 of [0-9]+ criteria have no data-path/.test(r.msg)));
  expect("check: the fixture has no path warning", !C.check(m, CODE).some((r) => /data-path|error path/.test(r.msg)));
}

/* ---------------- rollups ---------------- */
const ru = C.rollups(m);
expect("rollups: the screens table comes from L2 labels and purposes and L3 names", ru.screens.length === 2 && ru.screens[1].label === "Sales report" && ru.screens[0].purpose.startsWith("Sales staff find") && ru.screens[0].functions[2].name === "Order detail");
expect("rollups: priority from each function, a suggestion is marked", ru.screens[0].functions[0].priority === "P0" && ru.screens[0].functions[2].priority === "P1" && ru.screens[0].functions[2].prioritySuggested && ru.screens[1].functions[1].priority === "P1" && ru.screens[1].functions[1].prioritySuggested);
{
  // A draft may still have a blank priority. The roll-up must show it as empty, never invent one.
  const blank = C.rollups(load((s) => s.replace('<div data-part="priority" data-edit data-suggest="P1" data-basis="Same journey step as Month total"></div>', '<div data-part="priority" data-edit></div>')).model);
  expect("rollups: a blank priority stays empty and is not marked as a suggestion", blank.screens[1].functions[1].priority === "" && !blank.screens[1].functions[1].prioritySuggested);
}
expect("rollups: roles known from L1, used by L2 and L3, none unknown in the fixture", ru.roles.known.join() === "Sales staff,Sales manager" && ru.roles.used.length === 2 && !ru.roles.unknown.length);
{
  const mr = load((s) => s.replace('<div data-part="who" data-edit>Sales manager</div>', '<div data-part="who" data-edit>Sales manager, Finance team</div>')).model;
  const u = C.rollups(mr).roles.unknown;
  expect("rollups: a role that L1 does not have is unknown, with the id that uses it", u.length === 1 && u[0].role === "Finance team" && u[0].ids[0] === "reports.f1.who", JSON.stringify(u));
  const ms = load((s) => s.replace("Sales manager</td>", "\u2605Sales manager</td>")).model;
  expect("rollups: the star replace mark of a template is not part of a role name", !C.rollups(ms).roles.unknown.length);
}

/* ---------------- markdown ---------------- */
const md = C.markdown(m);
{
  // The optional notes part of a function (the "notes" column of a plain feature list). It holds facts, so it is never an open point when empty.
  const vals = C.values(m);
  const filled = vals.find((x) => x.screen === "orders" && x.k === "2" && x.part === "notes");
  const empty = vals.find((x) => x.screen === "orders" && x.k === "1" && x.part === "notes");
  expect("notes part: a function note keeps its id, title and both lines", !!filled && filled.v.id === "orders.f2.notes" && filled.title === "Notes" && filled.v.text === "The reference is printed on the delivery note.\nIt is not shown to the customer.");
  expect("notes part: an empty optional note is not an open point", !!empty && !op.some((o) => o.id === empty.v.id));
  expect("notes part: the Markdown shows the note under its function", md.includes("Notes") && md.includes("The reference is printed on the delivery note."));
}
expect("markdown: the product comes first, then each screen", md.indexOf("## Orders admin") < md.indexOf("## Orders\n") && md.indexOf("## Orders\n") < md.indexOf("## Sales report"));
expect("markdown: the screens roll-up follows the success metrics", md.indexOf("### Success metrics") < md.indexOf("### Screens") && md.indexOf("### Screens") < md.indexOf("### Key journeys") && md.includes("| Orders | Sales staff find, open and create customer orders. | 1 Order list (P0); 2 Create order (P0); 3 Order detail (P1 suggested) |"));
expect("markdown: the level and the path beside each criterion id", md.includes("- [ ] orders-2.1 (e2e, happy, journey 1) Given the dialog") && md.includes("- [ ] orders-1.1 (story, happy) Given") && md.includes("- [ ] reports-1.1 (manual, happy)") && md.includes("- [ ] orders-2.2 (story, error)"));
expect("markdown: an open point shows the suggestion and the basis", md.includes("- Who can do it: Not decided. Suggested: Sales staff (From the requirement, line 2)"));
expect("markdown: a question shows its proof and its example", md.includes("  - Requirement: A customer can phone more than once a day (https://example.com/requirement#line-3)\n") && md.includes("  - Example: One customer phones twice for the same date. First: Two drafts Draft A, One draft Draft A. Second: Two drafts Draft B, One draft Stopped.\n") && md.includes("  - So: With one draft, the second call is lost.\n"));
{
  // The person can decide against the suggestion. The proof of the suggestion must then not stand under the other answer
  const other = C.markdown(load((s) => s.replace('data-edit data-suggest="Yes" data-basis="The requirement does not limit it"', 'data-edit data-user-edited="1" data-basis="The requirement does not limit it"').replace(/(Checked: by hand\. Not run"[^>]*>)<\/li>/, "$1No, one draft</li>")).model, { title: "Orders admin" });
  expect("markdown: an answer of a person does not show the proof of the suggestion", other.includes("Answer: No, one draft") && !other.includes("second call is lost"));
}
expect("markdown: notes and comments", md.includes("### Rollout\n\nPilot with the north region first.\n\nAdded by Ben.") && md.includes("- [question] on orders.f2, Ana"));
const one = C.markdown(m, { screen: "reports", title: "Orders admin" });
expect("markdown: opts.screen limits it to one screen", one.startsWith("# Orders admin: Sales report") && !one.includes("## Orders\n") && !one.includes("### Users and roles"));

/* ---------------- reviewLines ---------------- */
{
  // The person's actions in the page, done on the tree as the shell does them
  const sp = load();
  const t = sp.tree;
  const el = (id) => { let hit = null; (function w(n) { t.kids(n).forEach((c) => { if (!hit && t.attr(c, "data-id") === id) hit = c; else if (!hit) w(c); }); })(t.root); return hit; };
  const markP = (e, text) => { t.setText(e, text); t.unset(e, "data-suggest"); t.set(e, "data-user-edited", "1"); t.set(e, "data-by", "Ana"); t.set(e, "data-at", "2026-12-02T10:00:00Z"); };
  markP(el("orders.f2.who"), "Sales staff");
  markP(el("orders.f1.which-data"), "All orders");
  markP(el("orders.f2.q1"), "No");
  t.set(el("orders.f1"), "data-review", "ok"); t.set(el("orders.f1"), "data-review-by", "Ana"); t.set(el("orders.f1"), "data-review-at", "2026-12-02T10:01:00Z");
  t.set(el("c-1796121720-ana"), "data-resolved", "1");
  const log = [{ t: "accept", id: "orders.f2.who", text: "Sales staff" }, { t: "set", id: "orders.f1.which-data", text: "All orders" }];
  const lines = C.reviewLines(C.read(t), m, log);
  expect("reviewLines: an accept from the log, a typed value as set, a question as answer", lines.includes("accept  orders.f2.who") && lines.includes("set     orders.f1.which-data :: All orders") && lines.includes("answer  orders.f2.q1 :: No"), lines.join(" | "));
  expect("reviewLines: Looks right and a resolved comment", lines.includes("ok      orders.f1") && lines.includes("resolve c-1796121720-ana"));
  expect("reviewLines: what the file already has is left out (Ana's users cell, Ben's note)", !lines.some((l) => /sales-staff\.what-they-do-here|reports\.n1/.test(l)) && lines.length === 5, String(lines.length));
  expect("reviewLines: an accept of another text is a set (the log names a different text)", C.reviewLines(C.read(t), m, [{ t: "accept", id: "orders.f2.who", text: "Sales manager" }]).includes("set     orders.f2.who :: Sales staff"));
  const text = C.reviewText(lines, { module: "Orders admin", key: "k", by: "Ana", at: "2026-12-02T10:05:00Z" });
  expect("reviewText: the header, the fields, ---, the lines", text === "MEERKAT REVIEW 1\nmodule: Orders admin\nkey: k\nby: Ana\nat: 2026-12-02T10:05:00Z\n---\n" + lines.join("\n") + "\n");
  expect("reviewText and parseReview round trip", JSON.stringify(C.parseReview(text).lines.map((l) => [l.verb, l.id, l.args.text || ""])) === JSON.stringify(C.reviewItems(C.read(t), m, log).map((l) => [l.verb, l.id, l.args.text || ""])));
}

/* ---------------- parseReview ---------------- */
const rv = (lines) => ["MEERKAT REVIEW 1", "by: Ana", "at: 2026-12-02T10:00:00Z", "---", ...lines, ""].join("\n");
const err = (text) => { try { C.parseReview(text); return null; } catch (e) { return e; } };
{
  const p = C.parseReview(rv(["accept  orders.f2.who", "set     orders.f2.interaction :: Line 1\\nLine 2 with a \\\\ back slash", "comment orders.f2 [change] :: Shorter", "section orders.n2 :: Title :: Text", "resolve c-1", "ok      orders.f1"]));
  expect("parseReview: header and each verb", p.header.by === "Ana" && p.lines.map((l) => l.verb).join() === "accept,set,comment,section,resolve,ok");
  expect("parseReview: \\n is a new line and \\\\ a back slash", p.lines[1].args.text === "Line 1\nLine 2 with a \\ back slash", JSON.stringify(p.lines[1].args.text));
  expect("parseReview: comment type and section title", p.lines[2].args.type === "change" && p.lines[3].args.title === "Title" && p.lines[3].args.text === "Text");
  const e2 = err(rv([]).replace("MEERKAT REVIEW 1", "MEERKAT REVIEW 2"));
  expect("parseReview: an unknown review format is refused on line 1", e2 && e2.line === 1 && /MEERKAT REVIEW 1/.test(e2.message));
  const e3 = err(rv(["accept  orders.f2.who", "frobnicate orders.f1", "set orders.f1.who"]));
  expect("parseReview: bad lines throw with the line number of the first one, and list each", e3 && e3.line === 6 && e3.lines.length === 2, e3 && e3.message);
  expect("parseReview: a comment type outside question, change, note is refused", !!err(rv(["comment orders.f2 [rant] :: x"])));
}

/* ---------------- applyReview ---------------- */
{
  const sp = load();
  const p = C.parseReview(rv([
    "accept  orders.f2.who",
    "set     orders.f2.fields.reference.notes :: Max 40",
    "answer  orders.f2.q1 :: No",
    "comment orders.f2 [question] :: Is it unique?",
    "ok      orders.f1",
    "section orders.n1 :: Rollout note :: Pilot first",
    "resolve c-1796121720-ana",
    "set     orders.f9.nothing :: x",
    "set     product.users.sales-staff.what-they-do-here :: Only find orders",
    "set     orders.f2.priority :: P1",
  ]).replace("by: Ana", "by: Ben"));
  const r = C.applyReview(sp.tree, p, {});
  const out = H.serialize(sp.root);
  expect("applyReview: applied, unknown and conflicts are counted", r.applied.length === 8 && r.unknown.length === 1 && r.conflicts.length === 1, [r.applied.length, r.skipped.length, r.unknown.length, r.conflicts.length].join("/"));
  expect("applyReview: accept writes the suggestion as the person's text and removes data-suggest", /<div data-part="who" data-edit data-basis="[^"]*" data-evidence="[^"]*" data-id="orders.f2.who" data-user-edited="1" data-by="Ben" data-at="2026-12-02T10:00:00Z" data-ai-answer="Sales staff">Sales staff<\/div>/.test(out));
  expect("applyReview: a text of another person is a conflict and stays", (r.conflicts[0] || {}).id === "product.users.sales-staff.what-they-do-here" && out.includes(">Find and create orders<") && !out.includes("Only find orders"));
  expect("applyReview: the unknown id is named with its line", (r.unknown[0] || {}).id === "orders.f9.nothing" && r.unknown[0].line === 12);
  expect("applyReview: a comment goes into the comments aside of the screen of its target", /<aside data-part="comments" hidden>\s*<div class="comment"[^>]*>Is the reference unique per customer\?<\/div>\s*<div class="comment" data-id="c-\d+-ben" data-on="orders.f2" data-type="question" data-by="Ben"/.test(out));
  expect("applyReview: a note section goes before the comments aside, with person-edited title and text", /<section data-part="note" data-id="orders.n1" data-by="Ben"[^>]*>\s*<h3 data-edit data-user-edited="1"[^>]*data-id="orders.n1.title">Rollout note<\/h3>\s*<div [^>]*data-id="orders.n1.text">Pilot first<\/div>\s*<\/section>\s*<aside data-part="comments"/.test(out));
  expect("applyReview: ok marks the function, resolve marks the comment", /data-id="orders.f1" data-review="ok" data-review-by="Ben"/.test(out) && /data-id="c-1796121720-ana"[^>]*data-resolved="1"/.test(out));
  expect("applyReview: an editable value with text can be set (no data-user-edited yet)", r.applied.some((a) => a.id === "orders.f2.priority"));
  const again = C.applyReview(sp.tree, p, {});
  expect("applyReview: the same review again changes nothing", again.applied.length === 0 && H.serialize(sp.root) === out, again.applied.map((a) => a.id).join());
  const own = C.applyReview(sp.tree, C.parseReview(rv(["set     orders.f2.fields.reference.notes :: Max 40, unique"]).replace("by: Ana", "by: Ben").replace("10:00:00Z", "11:00:00Z")), {});
  expect("applyReview: the same person may change their own text in a later round", own.applied.length === 1 && H.serialize(sp.root).includes(">Max 40, unique<"));
  const lock = C.applyReview(sp.tree, { header: {}, lines: [{ verb: "set", id: "orders.f2", args: { text: "x" }, line: 1 }] }, { by: "Ana" });
  expect("applyReview: a locked element (no data-edit) is not changed", lock.conflicts.length === 1 && /locked/.test(lock.conflicts[0].msg));
}

/* ---------------- Line breaks: a multi-line value survives review text, merge and Markdown ---------------- */
{
  const TWO = "Type in the search box.\nThe list keeps the orders that match.";
  // The page: a person writes two lines into Interaction (the shell uses tree.setText, a "\n" becomes <br>)
  const sp = load();
  const t = sp.tree;
  const find = (id) => { let hit = null; (function w(n) { t.kids(n).forEach((c) => { if (!hit && t.attr(c, "data-id") === id) hit = c; else if (!hit) w(c); }); })(t.root); return hit; };
  const e = find("orders.f1.interaction");
  t.setText(e, TWO); t.set(e, "data-user-edited", "1"); t.set(e, "data-by", "Ana"); t.set(e, "data-at", "2026-12-02T10:00:00Z");
  const edited = C.read(t);
  const v = edited.screens[0].functions[0].parts.find((p) => p.name === "interaction").values[0];
  expect("lines: the model keeps the line break of a value", v.text === TWO, JSON.stringify(v.text));
  const lines = C.reviewLines(edited, m, []);
  expect("lines: the review line writes it as \\n on one line", lines.includes("set     orders.f1.interaction :: Type in the search box.\\nThe list keeps the orders that match."), lines.join(" | "));
  const parsed = C.parseReview(C.reviewText(lines, { by: "Ana", at: "2026-12-02T10:00:00Z" }));
  expect("lines: parseReview gives the line break back", parsed.lines[0].args.text === TWO);
  // The merge into the file: a fresh copy of the spec gets the two lines as <br>
  const file = load();
  const res = C.applyReview(file.tree, parsed, {});
  const out = H.serialize(file.root);
  expect("lines: applyReview writes the line break as <br>", res.applied.length === 1 && out.includes(">Type in the search box.<br>The list keeps the orders that match.</div>"), JSON.stringify(res));
  const merged = C.read(file.tree);
  expect("lines: the merged file reads back the same two lines", merged.screens[0].functions[0].parts.find((p) => p.name === "interaction").values[0].text === TWO);
  expect("lines: the same review again is 'already there' (same text with its line break)", C.applyReview(file.tree, parsed, {}).skipped.length === 1);
  const mdl = C.markdown(merged);
  expect("lines: Markdown keeps the line break inside the list item", mdl.includes("- Interaction: Type in the search box.\n  The list keeps the orders that match.\n"));
  // A note text and a table cell with two lines
  const p2 = C.parseReview(rv(["section orders.n1 :: Rollout :: First line\\nSecond line", "set     orders.f2.fields.reference.notes :: Max 40\\nUnique"]));
  const f2t = load();
  C.applyReview(f2t.tree, p2, {});
  const m2 = C.read(f2t.tree);
  expect("lines: a note text keeps its line break, and its review line has \\n", m2.screens[0].notes[0].text.text === "First line\nSecond line" && C.reviewLines(m2, m, []).some((l) => l === "section orders.n1 :: Rollout :: First line\\nSecond line"));
  expect("lines: a table cell with two lines is <br> in Markdown (a table row is one line)", C.markdown(m2).includes("| Max 40<br>Unique |"));
  // Source formatting is not a line break: a "\n" in the text of the HTML is a space
  const src = load((s) => s.replace("<div data-part=\"interaction\" data-edit>Type in the search box.", "<div data-part=\"interaction\" data-edit>Type in the\n        search box."));
  expect("lines: a line break in the HTML source is a space", src.model.screens[0].functions[0].parts.find((p) => p.name === "interaction").values[0].text.startsWith("Type in the search box."));
  // Ids, keys, names and labels stay on one line
  const lab = load((s) => s.replace("<th data-col=\"what-shows\">What shows</th>", "<th data-col=\"what-shows\">What<br>shows</th>").replace("<h4 data-part=\"name\">Order list</h4>", "<h4 data-part=\"name\">Order<br>list</h4>").replace("<td class=\"lock\">Customer</td><td class=\"lock\">TextField</td>", "<td class=\"lock\">Customer<br>name</td><td class=\"lock\">TextField</td>"));
  const lm = lab.model;
  expect("lines: a column label, a function name and a row key stay on one line", lm.screens[0].parts.find((p) => p.name === "states").table.cols[3].label === "What shows" && lm.screens[0].functions[0].name === "Order list" && lm.ids.includes("orders.f2.fields.customer-name.notes"));
}

/* ---------------- The DOM adapter (tree.js) gives the same model as the Node adapter ---------------- */
{
  // A small fake DOM over the parsed tree: only the members that domTree() reads
  function fakeDom(root) {
    const cache = new Map();
    const doc = {};
    const wrap = (n) => {
      if (!n) return null;
      if (cache.has(n)) return cache.get(n);
      const sibs = () => (n.parent ? n.parent.children : []);
      const w = {
        get nodeType() { return n.type === "el" ? 1 : n.type === "text" ? 3 : 8; },
        get nodeValue() { return n.type === "text" ? H.decode(n.raw) : null; },
        get tagName() { return (n.tag || "").toUpperCase(); },
        get children() { return (n.children || []).filter((c) => c.type === "el").map(wrap); },
        get firstChild() { return wrap((n.children || [])[0]); },
        get nextSibling() { const s = sibs(); return wrap(s[s.indexOf(n) + 1]); },
        get parentElement() { return wrap(n.parent); },
        get innerHTML() { return H.innerHTML(n); },
        getAttribute: (k) => H.getAttr(n, k),
        hasAttribute: (k) => H.hasAttr(n, k),
        ownerDocument: doc
      };
      cache.set(n, w);
      return w;
    };
    return wrap(root);
  }
  const { domTree } = createRequire(import.meta.url)(path.join(skill, "core", "tree.js"));
  const sp = load((s) => s.replace("<div data-part=\"interaction\" data-edit>Type in the search box.", "<div data-part=\"interaction\" data-edit>Type<br>in the <b>search</b>\n box.<p>Next</p>"));
  const dom = domTree(fakeDom(sp.root));
  const md = C.read(dom), mn = C.read(sp.tree);
  expect("domTree: the same model as htmlTree (with a <br>, a block and source white space in a value)", JSON.stringify(md) === JSON.stringify(mn));
  expect("domTree: the same open points and review lines", JSON.stringify(C.openPoints(md)) === JSON.stringify(C.openPoints(mn)) && JSON.stringify(C.reviewLines(md, m, [])) === JSON.stringify(C.reviewLines(mn, m, [])));
  expect("domTree: text keeps the line breaks", dom.text(fakeDom(sp.root)) !== "" && md.screens[0].functions[0].parts.find((p) => p.name === "interaction").values[0].text.startsWith("Type\nin the search box.\nNext"));
}

/* ---------------- check ---------------- */
const fails = (list) => list.filter((x) => x.level === "FAIL");
const warns = (list) => list.filter((x) => x.level === "WARN");
expect("check: the fixture is clean (no FAIL, no WARN)", C.check(m, CODE).length === 0, JSON.stringify(C.check(m, CODE)));
const cases = [
  ["badge with no function", (s) => s, (c) => c.replace('<Numbered data-k="2">\n          <Button variant="contained"', '<Numbered data-k="9">\n          <Button variant="contained"'), "FAIL", /badge 9, but the spec has no function/],
  ["an invalid data-level", (s) => s.replace('data-level="story"', 'data-level="unit"'), null, "FAIL", /data-level "unit" is not one of/],
  ["a journey with no e2e criterion", (s) => s.replace(' data-level="e2e" data-journey="1"', ""), null, "WARN", /journey 1 .* has no E2E check/],
  ["an e2e criterion with no reason", (s) => s.replace('data-ac="orders-1.1"', 'data-ac="orders-1.1" data-level="e2e"'), null, "WARN", /orders-1\.1" is e2e and does not say why/],
  ["an unknown role", (s) => s.replace('<div data-part="who" data-edit>Sales manager</div>', '<div data-part="who" data-edit>Finance team</div>'), null, "WARN", /role "Finance team" is not in the product Users and roles table. Used in reports.f1.who/],
  ["no Screen states table", (s) => s.replace('<section data-part="states"><h3>Screen states</h3>', '<section data-part="state-list"><h3>Screen states</h3>'), null, "FAIL", /screen orders: no Screen states table/],
  ["a missing fixed state", (s) => s.replace(/<tr data-state="saving">.*?<\/tr>/, ""), null, "WARN", /no row for saving/],
  ["a function with no criteria part", (s) => s.replace('<ol data-part="criteria">\n        <li data-ac="orders-3.1"', '<ol data-part="rules">\n        <li data-ac="orders-3.1"'), null, "FAIL", /function 3 \(Order detail\): no acceptance criteria/],
  ["a function in the product layer", (s) => s.replace('<aside data-part="comments" hidden></aside>\n</article>\n<article data-layer="screen" data-screen="orders"', '<section data-layer="function" data-k="1"></section><aside data-part="comments" hidden></aside>\n</article>\n<article data-layer="screen" data-screen="orders"'), null, "FAIL", /product layer has a function/],
  ["a spec with no layers", () => '<div>Orders</div>', null, "FAIL", /found no article\[data-layer\]/],
];
for (const [name, cs, cc, level, re] of cases) {
  const mm = load(cs).model;
  const res = C.check(mm, cc ? cc(CODE) : CODE);
  const hit = res.filter((x) => x.level === level && re.test(x.msg));
  expect("check: " + name + " gives a " + level, hit.length >= 1 && (level === "FAIL" || !fails(res).length), JSON.stringify(res).slice(0, 200));
}
{
  // A duplicate id: made after assemble (assignIds would make a new one unique)
  const dup = S.loadSpec(H.serialize(base.root).replace('data-id="orders.f1.interaction"', 'data-id="orders.f2.interaction"')).model;
  expect("check: a duplicate data-id gives a FAIL", fails(C.check(dup, CODE)).some((x) => /data-id "orders.f2.interaction" is on 2 elements/.test(x.msg)));
  // The E2E plan has no ratio. Each journey is proved by name, and each e2e criterion has a reason.
  const e2e = (ac, why) => (s) => s.replace('data-ac="' + ac + '"', 'data-ac="' + ac + '" data-level="e2e"' + (why ? ' data-journey="' + why + '"' : ''));
  const issues = (...f) => C.testPlanIssues(load((s) => f.reduce((x, g) => g(x), s)).model);
  expect("e2e plan: many e2e criteria on one screen are fine when each has a reason", issues(e2e("orders-1.1", "1"), e2e("orders-2.2", "server"), e2e("orders-3.1", "server")).length === 0);
  // The old rule passed here: an e2e criterion exists, but it proves the other journey
  const one = issues((s) => s.replace(' data-level="e2e" data-journey="2"', ""));
  expect("e2e plan: journey 2 with no check is found, though journey 1 has one", one.length === 1 && one[0].kind === "unproved" && /journey 2 \(Compare the month\)/.test(one[0].msg), JSON.stringify(one));
  expect("e2e plan: a journey that does not exist is a FAIL", issues(e2e("orders-1.1", "9")).some((x) => x.level === "FAIL" && /"9" is not a key journey/.test(x.msg)));
  expect("e2e plan: a check outside the steps of its journey is a WARN", issues(e2e("reports-3.1", "1")).some((x) => /reports 3 is not a step of it/.test(x.msg)));
  expect("e2e plan: a P0 function on no journey is a WARN", issues((s) => s.replace("2. Orders 1: find it in the list.", "2. Orders 2: see the message.")).some((x) => x.kind === "p0" && /orders 1 /.test(x.msg)));
  const js = C.journeys(m);
  expect("journeys: number, title, steps with their functions, and the checks", js.length === 2 && js[1].n === "2" && js[0].title === "Take a phone order" && js[0].steps[0].refs[0].screen === "orders" && js[0].steps[0].refs[0].k === "2" && js[0].checks.map((x) => x.ac).join() === "orders-2.1", JSON.stringify(js[0]));
  const g = C.gwt("Given the list is open, with 2 rows, when the user clicks Save, then the dialog closes, and a toast shows.");
  expect("gwt: three parts, and a comma inside a part stays", g.given === "the list is open, with 2 rows" && g.when === "the user clicks Save" && g.then === "the dialog closes, and a toast shows.", JSON.stringify(g));
  expect("gwt: another form gives null", C.gwt("The list is sorted by name.") === null);
}
expect("check: with no code, the code rules are skipped (the shell can call it)", C.check(m).length === 0);

/* ---------------- The empty spec and the demo spec ---------------- */
for (const rel of ["shell/skeleton-spec.html", "../demo/src/spec.html"]) {
  const f = path.join(skill, rel);
  if (!fs.existsSync(f)) { console.log("SKIP " + rel + " (not there)"); continue; }
  const sp = S.loadSpec(read(f));
  C.assignIds(sp.tree);
  const mm = C.read(sp.tree);
  expect(rel + ": reads with unique ids and no FAIL of the spec rules", mm.screens.length > 0 && new Set(mm.ids).size === mm.ids.length && !fails(C.check(mm)).length, JSON.stringify(fails(C.check(mm))).slice(0, 200));
}
finish();
