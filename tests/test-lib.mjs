// Shared parts of the script tests: the arguments, a fresh copy of the fixture folder, a script run, and the result lines.
// Each test: node tests/test-<name>.mjs [skill folder, default meerkat] [work folder, default the temp folder]
//
// Run directly (node tests/test-lib.mjs), this file tests the HTML parser and its tree adapter (scripts/lib/html.js).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const FIXTURE = path.join(here, "fixtures", "orders");
// A minimal page skeleton: #specBody with its end marker, #protoTpl, var PROTO_KEY, an inline runtime of the mui adapter.
// It stands in for the shell skeleton until build-offline.js makes adapters/<a>/template.html from shell/.
export const SKELETON = path.join(here, "fixtures", "skeleton.html");

export function setup(name) {
  const args = process.argv.slice(2);
  const pos = args.filter((a) => a.indexOf("--") !== 0);
  const skill = path.resolve(pos[0] || path.join(here, "..", "src"));
  const work = path.resolve(pos[1] || path.join(os.tmpdir(), "meerkat-test-" + name));
  fs.rmSync(work, { recursive: true, force: true });
  fs.mkdirSync(work, { recursive: true });
  return { skill, work };
}

// A fresh copy of the fixture folder in the work folder. With skeleton, the minimal skeleton is its index.html.
export function fixtureCopy(work, name, skeleton) {
  const dir = path.join(work, name);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.cpSync(FIXTURE, dir, { recursive: true });
  if (skeleton) fs.copyFileSync(SKELETON, path.join(dir, "index.html"));
  return dir;
}

export function run(skill, script, args) {
  const r = spawnSync(process.execPath, [path.join(skill, "scripts", script), ...args], { encoding: "utf8", timeout: 1200000 });
  return { status: r.status, out: (r.stdout || "") + (r.stderr || "") };
}

// The modules of the skill: the core, the parser and the Node helpers
export function modules(skill) {
  const require = createRequire(path.join(skill, "scripts", "lib", "x.js"));
  return { C: require("../../core/spec-core.js"), H: require("./html.js"), S: require("./spec.js") };
}

// Each expectation prints one line. The test ends with exit 0 when all hold, else 3.
const results = [];
export function expect(name, ok, detail) {
  results.push(!!ok);
  console.log((ok ? "PASS " : "FAIL ") + name + (detail ? "  (" + detail + ")" : ""));
}
export function finish() {
  const bad = results.filter((x) => !x).length;
  console.log(bad ? "RESULT: " + bad + " of " + results.length + " checks fail" : "RESULT: all " + results.length + " checks pass");
  process.exit(bad ? 3 : 0);
}
export const read = (f) => fs.readFileSync(f, "utf8");
export const keyOf = (html) => (html.match(/var PROTO_KEY = "([^"]*)"/) || [])[1] || "";
export const idsOf = (html) => [...html.matchAll(/data-id="([^"]*)"/g)].map((m) => m[1]);

/* ---------------- The parser tests (only when this file runs directly) ---------------- */

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const { H } = modules(path.resolve(process.argv[2] || path.join(here, "..", "src")));

  // A merge must change only what it touches: the parser keeps the bytes of each node it did not change.
  const src = read(path.join(FIXTURE, "src", "spec.html"));
  expect("parse then serialize gives the same bytes", H.serialize(H.parse(src)) === src);
  const odd = '<div a=\'1\' B="x>y"><p>one<p>two</div><!-- c --><table><tr><td>1<td>2</table><script>if (a < b) "</div>"</script>';
  expect("odd markup also gives the same bytes", H.serialize(H.parse(odd)) === odd);

  // Left-out end tags: td and li end at the next td or li, so table rows and lists keep their cells.
  const t = H.parse("<table><tr><td>a<td>b<tr><td>c</table><ul><li>x<li>y</ul>");
  const rows = H.findAll(t, (n) => n.tag === "tr");
  expect("omitted </td> and </tr>: 2 rows, 2 and 1 cells", rows.length === 2 && H.childEls(rows[0]).length === 2 && H.childEls(rows[1]).length === 1);
  expect("omitted </li>: 2 items", H.findAll(t, (n) => n.tag === "li").length === 2);
  // Script text is raw: markup inside it is not a node, so a "<div" in code cannot break #specBody.
  const s = H.parse('<script>var x = "<div>";</script><div id="a"></div>');
  expect("script text is raw", H.findAll(s, (n) => n.tag === "div").length === 1);

  // An edit changes one node only. The rest of the text stays byte for byte.
  const e = H.parse('<div  class="a"   data-x="1">t</div>\n<span   id="s">u</span>');
  H.setAttr(H.find(e, (n) => n.tag === "span"), "data-id", "s1");
  expect("setAttr rewrites only the changed tag", H.serialize(e) === '<div  class="a"   data-x="1">t</div>\n<span id="s" data-id="s1">u</span>', H.serialize(e));

  // Text: entities decoded, white space collapsed, <br> and block edges are spaces (the shell gives the same text).
  expect("textOf decodes and collapses", H.textOf(H.parse("<div>A&amp;B<br>C<p>D</p>  E&nbsp;F</div>")) === "A&B C D E F");

  // The tree adapter: the interface of core/tree.js over the parser
  const root = H.parse('<article data-layer="screen">\n  <section data-part="x"><div data-edit>v</div></section>\n  <aside data-part="comments" hidden></aside>\n</article>\n');
  const tr = H.htmlTree(root);
  const art = tr.kids(tr.root)[0];
  expect("kids gives elements only", tr.kids(art).length === 2 && tr.kids(tr.root).length === 1);
  expect("parent of the root is null, parent of a top element is the root", tr.parent(tr.root) === null && tr.parent(art) === tr.root);
  expect("attr: '' for no value, null for no attribute", tr.attr(tr.kids(art)[1], "hidden") === "" && tr.attr(art, "nope") === null);
  const aside = tr.kids(art)[1];
  const c = tr.create("div", { class: "comment", "data-on": "x", hidden: true }, aside);
  tr.setText(c, "line 1\nline <2>");
  expect("create appends, a bare attribute for true, setText escapes and makes <br>", tr.html(aside).includes('<div class="comment" data-on="x" hidden>line 1<br>line &lt;2&gt;</div>'), tr.html(aside));
  // text() keeps line breaks for values: <br> and block edges are "\n", a "\n" in the source is a space, spaces collapse.
  const lt = H.htmlTree(H.parse("<div>a<br>b  c<p>d</p>\n e &amp; f</div>"));
  expect("adapter text keeps line breaks, source white space is a space", lt.text(lt.kids(lt.root)[0]) === "a\nb c\nd\ne & f", JSON.stringify(lt.text(lt.kids(lt.root)[0])));
  const back = H.htmlTree(H.parse("<div></div>"));
  const d0 = back.kids(back.root)[0];
  back.setText(d0, "one\ntwo");
  expect("setText then text gives the same two lines", back.text(d0) === "one\ntwo" && back.html(d0) === "one<br>two");
  const sec = tr.create("section", { "data-part": "note" }, art, aside);
  expect("create with before puts the new element before it", tr.kids(art).indexOf(sec) === 1 && tr.kids(art).indexOf(aside) === 2);
  const out = H.serialize(root);
  expect("new elements get their own indented lines", out.includes('\n  <section data-part="note"></section>\n  <aside') && out.includes("hidden>\n    <div class=\"comment\""), JSON.stringify(out.slice(60, 260)));
  tr.set(sec, "data-id", "a.n1"); tr.set(sec, "data-edit", ""); tr.unset(sec, "data-part");
  expect("set and unset", H.outerHTML(sec).startsWith('<section data-id="a.n1" data-edit>'), H.outerHTML(sec));
  finish();
}
