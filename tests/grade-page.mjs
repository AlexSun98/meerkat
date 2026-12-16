// Grades one Meerkat page by code. It is the checker of a page made by the skill.
// Usage: node grade-page.mjs <skill folder> <page | folder> [--screens N] [--shot <png>] [--width 1600] [--no-design]
// Checks:
//   1. check-consistency.js gives exit 0.
//   2. The page renders in headless Edge: no error box, the prototype area has content, the shell parts are there
//      (#topBar, #specAside, #panelTabs, #decidePane, #specBody, #buildPane), each rendered badge has a plain number,
//      the page exposes window.MeerkatCore, and the open points of the shell are as many as the core finds in Node.
//   3. The spec (read by core/spec-core.js): the product layer, the count of screens, functions in each screen, open
//      suggestions, no blank decision (priority, who can do it, who can open) with no suggestion, no replace mark, filled components.
//   4. The prototype code: no import or export line, a Menu_<id> function for each screen.
//   5. check-design.mjs gives exit 0 (skip it with --no-design).
// Exit codes: 0 all checks pass, 3 a check fails, 1 bad input or no browser.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const [skillArg, pageArg] = args;
if (!skillArg || !pageArg) { console.error("Usage: node grade-page.mjs <skill folder> <page | folder> [--screens N] [--shot <png>] [--no-design]"); process.exit(1); }
const skill = path.resolve(skillArg);
const require = createRequire(path.join(skill, "scripts", "lib", "x.js"));
const H = require("./html.js"), S = require("./spec.js"), E = require("./edge.js"), C = require("../../core/spec-core.js");
const { page } = S.resolveInput(pageArg);
if (!fs.existsSync(page)) { console.error("Cannot find the page: " + page); process.exit(1); }
if (!E.EDGE) { console.error("No Edge found. The render check needs Microsoft Edge."); process.exit(1); }
const wantScreens = Number(opt("--screens", opt("--menus", 0)));
const shot = opt("--shot", "");
const width = Number(opt("--width", 1600));

const results = [];
const check = (name, ok, detail) => results.push({ name, ok, detail });
const node = (script, extra) => spawnSync(process.execPath, [path.join(skill, "scripts", script), page, ...(extra || [])], { encoding: "utf8", timeout: 1800000 });

const html = fs.readFileSync(page, "utf8");
const parts = S.extractParts(html);
if (!parts) { console.error("Cannot find #specBody or #protoTpl: " + page); process.exit(1); }
const model = S.loadSpec(parts.spec).model;
const open = C.openPoints(model);

// 1. The consistency script
const cc = node("check-consistency.js");
const ccFail = (cc.stdout.match(/^FAIL .*$/gm) || []).map((l) => l.slice(6, 100));
check("check-consistency exit 0", cc.status === 0, "exit " + cc.status + (ccFail.length ? ": " + ccFail.slice(0, 2).join(" | ") : ""));

// 2. The render. A copy of the page writes what the shell knows into the DOM, after the prototype rendered.
const CAPTURE = `<script>(function(){var t0=Date.now();function go(){var a=document.getElementById('app');
if(!(document.getElementById('protoError')||(a&&(a.innerText||'').trim()))&&Date.now()-t0<6000){setTimeout(go,150);return}
setTimeout(function(){var o={core:typeof window.MeerkatCore==='object'&&typeof MeerkatCore.openPoints==='function'};
try{o.open=window.Meerkat.openPoints().length}catch(e){o.open=-1;o.err=String(e)}
var s=document.createElement('script');s.type='application/json';s.id='gradeCapture';s.textContent=JSON.stringify(o);document.body.appendChild(s)},500)}
if(document.readyState==='complete')go();else addEventListener('load',go)})();</script>`;
const copy = path.join(path.dirname(page), ".grade-" + path.basename(page));
fs.writeFileSync(copy, html.replace(/<\/body>(?![\s\S]*<\/body>)/, CAPTURE + "\n</body>"), "utf8");
const dom = E.runEdge(E.fileUrl(copy), { width, height: 1000, screenshot: shot ? path.resolve(shot) : "" }).dom || "";
fs.rmSync(copy, { force: true });
const domTree = H.parse(dom.slice(dom.indexOf("<body")));
const app = H.find(domTree, (n) => H.getAttr(n, "id") === "app");
const err = H.find(domTree, (n) => H.getAttr(n, "id") === "protoError");
check("renders with no error box", dom.length > 0 && !err, err ? H.textOf(err).slice(0, 200) : dom.length ? "ok" : "no DOM from the browser");
const appText = app ? H.textOf({ type: "root", children: app.children.filter((c) => !(c.type === "el" && c.tag === "style")) }) : "";
check("prototype area has content", appText.length > 100, appText.length + " characters of text");
const shellIds = ["topBar", "specAside", "panelTabs", "decidePane", "specBody", "buildPane"];
const missing = shellIds.filter((id) => !H.find(domTree, (n) => H.getAttr(n, "id") === id));
check("shell parts", !missing.length, missing.length ? "missing #" + missing.join(", #") : "ok");
const badges = app ? H.findAll(app, (n) => H.hasClass(n, "mk-badge")).map((n) => H.getAttr(n, "data-k")) : [];
const notPlain = badges.filter((k) => !/^\d+$/.test(k || ""));
check("badges use plain numbers", badges.length > 0 && !notPlain.length, badges.length ? (notPlain.length ? "not plain: " + [...new Set(notPlain)].join(" ") : badges.length + " badges") : "no badge rendered");
const capM = dom.match(/<script type="application\/json" id="gradeCapture">([\s\S]*?)<\/script>/);
let cap = null;
try { cap = capM ? JSON.parse(capM[1]) : null; } catch (e) { cap = null; }
check("page exposes window.MeerkatCore", !!cap && cap.core, cap ? (cap.core ? "ok" : "no MeerkatCore") : "no capture from the page");
check("shell open points = Node core open points", !!cap && cap.open === open.length, cap ? cap.open + " in the page, " + open.length + " in Node" + (cap.err ? ": " + cap.err : "") : "no capture from the page");

// 3. The spec, from the file, through the core
const screens = model.screens;
check("product layer", !!model.product, model.product ? "ok" : "no article data-layer=\"product\"");
check("screens" + (wantScreens ? " = " + wantScreens : ""), wantScreens ? screens.length === wantScreens : screens.length > 0, screens.map((s) => s.id).join(", ") || "none");
const fnCount = screens.reduce((n, s) => n + s.functions.length, 0);
check("functions", screens.length > 0 && screens.every((s) => s.functions.length > 0), fnCount + " functions");
check("suggestions for open decisions", open.some((o) => o.suggest), open.filter((o) => o.suggest).length + " open suggestions, " + open.length + " open points");
// A blank decision: priority, who can do it or who can open, empty, with no suggestion and no optional mark
const blanks = open.filter((o) => o.state === "blank" && (o.part === "priority" || o.part === "who" || o.part === "access"));
check("no blank decision", blanks.length === 0, blanks.length ? blanks.map((o) => o.id).slice(0, 4).join(", ") : "0 blank priority, who or access values");
const comps = screens.reduce((a, s) => a.concat(s.functions.map((f) => f.parts.find((p) => p.name === "components"))), []);
const emptyComp = comps.filter((p) => !p || !p.values.length || !p.values[0].text || /★/.test(p.values[0].text)).length;
check("component lines filled", comps.length > 0 && emptyComp === 0, emptyComp ? emptyComp + " functions have no component line, an empty one, or the replace mark" : comps.length + " lines");
const stars = (parts.spec.replace(/<!--[\s\S]*?-->/g, "").match(/★/g) || []).length;
check("no replace mark in the spec", stars === 0, stars + " marks");

// 4. The prototype code
check("no import or export line", !/^\s*(import|export)\s/m.test(parts.proto), "ok");
check("screen functions", screens.every((s) => new RegExp("^function\\s+Menu_" + s.id + "\\s*\\(", "m").test(parts.proto)), screens.map((s) => "Menu_" + s.id).join(", "));
if (shot) check("screenshot", fs.existsSync(shot), shot);

// 5. The design check
if (args.indexOf("--no-design") < 0) {
  const dc = node("check-design.mjs");
  const dcFail = (dc.stdout.match(/^FAIL .*$/gm) || []).map((l) => l.slice(6, 110));
  const dcWarn = (dc.stdout.match(/^WARN /gm) || []).length;
  check("check-design exit 0", dc.status === 0, "exit " + dc.status + ", " + dcWarn + " WARN" + (dcFail.length ? ": " + dcFail.slice(0, 2).join(" | ") : ""));
}

let failed = 0;
for (const r of results) { if (!r.ok) failed++; console.log((r.ok ? "PASS " : "FAIL ") + r.name.padEnd(42) + r.detail); }
console.log(failed ? "RESULT: " + failed + " checks fail" : "RESULT: all " + results.length + " checks pass");
process.exit(failed ? 3 : 0);
