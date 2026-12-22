// Tests that the decisions of a person survive a rebuild by the agent. A person decides in the browser, the agent changes the spec
// and assembles again, and the page gets a new PROTO_KEY. The person must not do the work twice, and the agent must not win in silence.
// Checks: the new page takes over the decisions of the old key; it asks where the agent changed the same place; "Looks right" goes off
// on a changed function; a second load takes nothing over again; the screen switch and the Decide tab show one number; and
// assemble.js stops (exit 4) when src/spec.html changes or removes what a person decided.
// Usage: node tests/test-carry.mjs [skill folder] [work folder]
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { setup, fixtureCopy, run, expect, finish, read, modules } from "./test-lib.mjs";

const { skill, work } = setup("carry");
const { C, S } = modules(skill);
const rq = createRequire(path.join(skill, "scripts", "lib", "x.js"));
const E = rq("./edge.js"), H = rq("./html.js");
if (!E.EDGE) { console.error("No Edge found. This test needs Microsoft Edge."); process.exit(1); }

const dir = fixtureCopy(work, "folder", false), specFile = path.join(dir, "src", "spec.html"), page = path.join(dir, "index.html");
const build = (...more) => run(skill, "assemble.js", [dir, "--adapter", "mui", ...more]);
expect("assemble version 1: exit 0", build("--fresh").status === 0);
const v1 = read(page), key1 = S.protoKeyOf(v1), spec1 = S.extractParts(v1).spec;

/* ---------------- The person decides in version 1 ---------------- */
const at = (m) => "2026-12-10T09:" + String(m).padStart(2, "0") + ":00Z";
const log = [
  { verb: "accept", id: "orders.access", args: {} },                                                  // the agent leaves it alone
  { verb: "set", id: "orders.purpose", args: { text: "Staff handle orders. My words." } },            // a text of the agent, changed by the person
  { verb: "accept", id: "orders.f2.who", args: {} },                                                  // the agent proposes something else later
  { verb: "answer", id: "product.q1", args: { text: "Yes, above 5,000 dollars" } },                   // the agent answers it too
  { verb: "answer", id: "orders.q1", args: { text: "Yes, greyed out" } },                             // the agent gives the same answer
  { verb: "accept", id: "orders.f3.priority", args: {} },                                             // the agent removes the place
  { verb: "comment", id: "orders.f1", args: { type: "change", text: "Add a date filter" } },
  { verb: "ok", id: "reports.f1", args: {} },
  { verb: "ok", id: "orders.f2", args: {} }                                                           // the agent changes this function
].map((a, i) => Object.assign(a, { by: "Tess Tester", at: at(i + 1), line: i }));
const mine = S.loadSpec(spec1), before = C.values(mine.model);
const sug = (id) => before.find((x) => x.v.id === id).v.suggest;
const actions = log.map((a) => ({ t: a.verb, id: a.id, text: a.verb === "accept" ? sug(a.id) : a.args.text }));
const did = C.applyReview(mine.tree, { header: {}, lines: log }, {});
expect("the person made 9 decisions in version 1", did.applied.length === 9, JSON.stringify(did.conflicts.concat(did.unknown)));
const saved = H.serialize(mine.root);

/* ---------------- The agent changes the spec: version 2 ---------------- */
let s2 = read(specFile);
const swap = (a, b) => { if (s2.split(a).length !== 2) throw new Error("found " + (s2.split(a).length - 1) + " times: " + a); s2 = s2.replace(a, () => b); };
const el = (id) => s2.match(new RegExp('<(\\w+)\\b[^>]*\\sdata-id="' + id.replace(/\./g, "\\.") + '"[^>]*>[\\s\\S]*?</\\1>'))[0];
swap(el("orders.f2.who"), el("orders.f2.who").replace('data-suggest="Sales staff"', 'data-suggest="Sales manager only"'));
swap(el("product.q1"), el("product.q1").replace(/ data-suggest="[^"]*"/, "").replace("></li>", ">No approval step</li>"));
swap(el("orders.q1"), el("orders.q1").replace("></li>", ' data-evidence="Not proven | The requirement has no line about cancelled orders">Yes, greyed out</li>'));
swap(el("orders.f3.priority"), "");
fs.writeFileSync(specFile, s2, "utf8");
const b2 = build();
expect("assemble version 2: exit 0, with a new key", b2.status === 0 && S.protoKeyOf(read(page)) !== key1, "exit " + b2.status + " " + (b2.status ? b2.out.slice(0, 300) : ""));
const v2 = read(page);

/* ---------------- The person opens version 2 in the same browser ---------------- */
const TEST = `<script>
(async function () {
  var out = { errs: window.__errs }, D = document, wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  await wait(1500);
  try {
    var st = MeerkatShell.store, V = MeerkatShell.view;
    var val = function (id) { var x = V.valueOf(id); return x ? [x.v.state, x.v.text, x.v.by, x.v.at].join('|') : null; };
    var ids = ['orders.access', 'orders.purpose', 'orders.f2.who', 'product.q1', 'orders.q1'];
    out.first = ids.map(val); out.state = st.carryState();
    out.ok = [V.byId('reports.f1').getAttribute('data-review'), V.byId('orders.f2').getAttribute('data-review')];
    out.comment = D.querySelectorAll('#specBody .comment[data-on="orders.f1"][data-by="Tess Tester"]').length;
    out.tab = D.getElementById('specAside').getAttribute('data-tab'); out.box = D.querySelector('.mk-cf').innerText;
    // One number for a screen: in the switch and in the Decide tab
    out.counts = [];
    for (var s of V.screens()) {
      var b = D.querySelector('#screenNav .mk-sn[data-menu="' + s.id + '"]'), n = b.querySelector('.mk-count');
      n = n ? n.textContent : '0'; Meerkat.showScreen(s.id); await wait(250);
      out.counts.push([s.id, n, D.getElementById('cntDecide').textContent]);
    }
    // A second load takes nothing over again
    out.again = st.carry(); out.second = ids.map(val).join() === out.first.join();
    Meerkat.setAuthor('Tess Tester'); Meerkat.setTab('decide');
    var pick = function (id, act) { D.querySelector('.mk-cf [data-cf="' + id + '"] [data-act="' + act + '"]').click(); };
    pick('orders.f2.who', 'cf-mine'); await wait(150); pick('product.q1', 'cf-new'); await wait(150); pick('orders.f3.priority', 'cf-seen'); await wait(150);
    out.picked = ids.map(val); out.left = st.carryState().items.length;
    D.querySelector('.mk-cf [data-cf=""] button').click(); await wait(150); out.gone = !D.querySelector('.mk-cf');
    out.saved = (localStorage.getItem(PROTO_KEY) || '').indexOf('My words.') > 0; out.lines = Meerkat.reviewLines();
    // Restore drops the changes, and they do not come back
    st.restore(); out.restore = [st.carry(), val('orders.purpose')];
  } catch (e) { out.ex = String(e && e.stack || e); }
  var j = D.createElement('script'); j.type = 'application/json'; j.id = 'carryTest'; j.textContent = JSON.stringify(out).replace(/</g, '\\\\u003c'); D.body.appendChild(j);
})();
</script>`;
function open(name, withBase) {
  const kept = { [key1]: saved, [key1 + ":log"]: JSON.stringify(actions), [key1 + ":at"]: at(30) };
  if (withBase) kept[key1 + ":base"] = spec1;
  const seed = "<script>window.__errs=[];addEventListener('error',function(e){window.__errs.push(String(e.error&&e.error.stack||e.message))});(function(k){localStorage.clear();for(var x in k)localStorage.setItem(x,k[x]);})(" + JSON.stringify(kept).replace(/</g, "\\u003c") + ");</script>";
  const file = path.join(dir, name);
  fs.writeFileSync(file, v2.replace("<head>", () => "<head>" + seed).replace(/<\/body>(?![\s\S]*<\/body>)/, () => TEST + "\n</body>"), "utf8");
  const m = E.runEdge(E.fileUrl(file), { width: 1440, height: 1000, budget: 15000 }).dom.match(/<script type="application\/json" id="carryTest">([\s\S]*?)<\/script>/);
  return m ? JSON.parse(m[1]) : { ex: "no JSON in the DOM" };
}

const r = open("carry-test.html", true);
expect("the test ran in the page", !r.ex && !r.errs.length, r.ex ? JSON.stringify(r) : r.errs.join(" | "));
if (r.ex) finish();
const by = (n) => "|Tess Tester|" + at(n);
expect("a decision on a place that the agent left alone is kept, with its author and time", r.first[0] === "done|" + sug("orders.access") + by(1), r.first[0]);
expect("a text of the person over an unchanged text of the agent is kept", r.first[1] === "done|Staff handle orders. My words." + by(2), r.first[1]);
expect("the same answer from the agent and the person is no conflict", r.first[4] === "done|Yes, greyed out" + by(5), r.first[4]);
expect("where the agent changed the same place, nothing is overwritten", r.first[2].startsWith("sug||") && r.first[3] === "text|No approval step||", JSON.stringify(r.first));
expect("the page asks about exactly these places, and shows the lost one", r.state.items.map((i) => i.id + (i.gone ? " gone" : "")).sort().join() === "orders.f2.who,orders.f3.priority gone,product.q1", JSON.stringify(r.state.items));
expect("the box shows both texts and opens in Decide", r.tab === "decide" && /Yes, above 5,000 dollars/.test(r.box) && /No approval step/.test(r.box) && /Sales manager only/.test(r.box), r.box.replace(/\s+/g, " ").slice(0, 400));
expect("the comment is kept", r.comment === 1);
expect("Looks right stays on an unchanged function, and goes off on a changed one", r.ok[0] === "ok" && r.ok[1] === null && r.state.again.join() === "orders.f2", JSON.stringify([r.ok, r.state.again]));
expect("the screen switch and the Decide tab show the same number for each screen", r.counts.length === 2 && r.counts.every((c) => c[1] === c[2] && +c[1] > 0), JSON.stringify(r.counts));
expect("a second load takes nothing over again", r.again === "" && r.second);
expect("Keep mine writes the text of the person", r.picked[2].startsWith("done|Sales staff|Tess Tester|"), r.picked[2]);
expect("Use the new text keeps the text of the agent as a decision of the person", r.picked[3].startsWith("done|No approval step|Tess Tester|"), r.picked[3]);
expect("no choice is left, and the message goes away", r.left === 0 && r.gone);
expect("the decisions are saved under the new key, and are in the review for the agent", r.saved && r.lines.some((l) => /^accept\s+orders\.access$/.test(l)) && r.lines.some((l) => /^set\s+orders\.purpose/.test(l)), r.lines.join(" | "));
expect("after Restore the old decisions do not come back", r.restore[0] === "" && r.restore[1].startsWith("text|"), JSON.stringify(r.restore));

// A copy from before this rule has no spec of its file. Then the page cannot know who changed a text, so it asks and never guesses
const o = open("carry-old.html", false);
expect("an old copy with no spec of its file: the page keeps the accept, and asks about each other text", !o.ex && o.first[0] === "done|" + sug("orders.access") + by(1) && o.first[1].startsWith("text|") && o.state.items.map((i) => i.id).sort().join() === "orders.f2.who,orders.f3.priority,orders.purpose,product.q1", o.ex || JSON.stringify([o.first, o.state.items.map((i) => i.id)]));

/* ---------------- The gate of assemble.js ---------------- */
const ana = "Find and create orders", good = read(specFile), html2 = read(page);
const tryIt = (text, ...more) => { fs.writeFileSync(specFile, text, "utf8"); return build(...more); };
const g1 = tryIt(good.replace(ana, "Only read orders"));
const idAna = C.values(S.loadSpec(good).model).find((x) => x.v.text === ana).v.id;
expect("the gate stops a changed text of a person: exit 4, the id is named, index.html is not written", g1.status === 4 && g1.out.includes(idAna) && read(page) === html2, "exit " + g1.status + " " + g1.out.slice(0, 300));
const g2 = tryIt(good.replace(/<div class="comment"[\s\S]*?<\/div>/, ""));
expect("the gate stops a removed comment", g2.status === 4 && g2.out.includes("c-1796121720-ana"), "exit " + g2.status);
const g3 = tryIt(good.replace(ana, "Only read orders"), "--person-agreed", idAna);
expect("after a yes of the person, --person-agreed lets that id through", g3.status === 0, "exit " + g3.status + " " + g3.out.slice(0, 200));

finish();
