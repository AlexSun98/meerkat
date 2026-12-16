// Checks the documents of the skill against the writing standard and the sanitize rules.
// Usage: node lint-docs.mjs <skill folder> [--long]   (--long prints each long sentence)
import fs from "node:fs";
import path from "node:path";
const skill = process.argv[2];
const showLong = process.argv.includes("--long");
const limits = { "SKILL.md": 100, "references/prototype-code.md": 300, "references/page-structure.md": 400, "references/add-menu-checklist.md": 180, "references/cases.md": 260, "references/build-and-traps.md": 160, "references/adapters.md": 120 };
// Each adapter has a components.md.
const adaptersDir = path.join(skill, "adapters");
for (const a of fs.existsSync(adaptersDir) ? fs.readdirSync(adaptersDir) : []) {
  if (fs.existsSync(path.join(adaptersDir, a, "components.md"))) limits["adapters/" + a + "/components.md"] = 160;
}
// The examples of a document must be in the skeleton source (shell/: the page, its styles, the empty spec and the scripts), or in the sample menu of an adapter.
const samples = (fs.existsSync(adaptersDir) ? fs.readdirSync(adaptersDir) : []).map((a) => path.join(adaptersDir, a, "sample-menu.tsx")).filter((f) => fs.existsSync(f)).map((f) => fs.readFileSync(f, "utf8"));
const shellDir = path.join(skill, "shell");
const shellFiles = ["shell.html", "shell.css", "skeleton-spec.html"].map((f) => path.join(shellDir, f))
  .concat(fs.existsSync(path.join(shellDir, "js")) ? fs.readdirSync(path.join(shellDir, "js")).filter((f) => f.endsWith(".js")).map((f) => path.join(shellDir, "js", f)) : []);
const template = [...shellFiles.map((f) => fs.readFileSync(f, "utf8")), ...samples].join("\n");
const templateNoStars = template.replace(/★/g, "");
const names = Object.keys(limits);
const banned = [
  ["em dash or section sign", /[—§]/],
  ["en dash", /–/],
  ["a date", /\b20\d\d-\d\d-\d\d\b/],
  ["version history", /\bv[1-9] (?:page|spec|markup|review)|made before v/i],
  ["a local path", /[A-Z]:\\|AppData|Users\\/],
  ["a file outside the skill", /\.\.\/demo|beside the skill/],
  ["a hype word", /\b(comprehensive|seamless|robust|powerful|leverage|delve|crucial|pivotal)\b/i],
  ["an emoji", /[\u{1F300}-\u{1FAFF}✅❌⚠⭐]/u],
];
let bad = 0;
for (const rel of names) {
  const file = path.join(skill, rel);
  if (!fs.existsSync(file)) { console.log(rel + ": MISSING"); bad++; continue; }
  const text = fs.readFileSync(file, "utf8");
  const lines = text.split("\n");
  const out = [];
  if (lines.length > limits[rel]) out.push("lines " + lines.length + " > " + limits[rel]);
  // Prose only: no fenced code, no table rows, no frontmatter. Inline code counts as one word.
  let inCode = false, inFront = false, prose = [];
  lines.forEach((line, i) => {
    if (i === 0 && line === "---") { inFront = true; return; }
    if (inFront) { if (line === "---") inFront = false; return; }
    if (line.trim().startsWith("```")) { inCode = !inCode; return; }
    for (const [name, re] of banned) {
      // The lock and pencil marks of the page headers are allowed.
      if (re.test(line.replace(/[\u{1F512}✏]/gu, ""))) out.push("line " + (i + 1) + ": " + name + ": " + line.trim().slice(0, 70));
    }
    if (inCode || line.trim().startsWith("|")) return;
    if (/^\s*[-*] \*\*[^*]+\*\*:/.test(line)) out.push("line " + (i + 1) + ": bold label at the start of a list item");
    // A heading, an empty line and the start of a list item each end the sentence before them.
    if (/^#+ /.test(line) || line.trim() === "") { prose.push("BREAK."); return; }
    const item = /^\s*(?:[-*]|\d+\.)\s/.test(line);
    prose.push((item ? "BREAK. " : "") + line.replace(/^\s*(?:[-*]|\d+\.|>)\s*(?:\[[ x]\]\s*)?/, ""));
  });
  // Bold marks are not words. A quote that ends with a full stop ends its sentence.
  const flat = prose.join(" ").replace(/\*\*/g, "").replace(/`[^`]*`/g, "CODE").replace(/https?:\S+/g, "URL")
    .replace(/([.!?])"(\s)/g, '$1"$2BREAK. ').replace(/"[^"]{0,80}"/g, "QUOTE");
  const sentences = flat.split(/(?<=[.!?:])\s+/).map((s) => s.trim()).filter(Boolean);
  // A list of names only (code and commas) is a lookup, not a sentence.
  const long = sentences.filter((s) => s.split(/\s+/).length > 20 && !/^(?:CODE[,.]?\s*|and\s+)+$/.test(s));
  if (long.length) out.push(long.length + " sentences over 20 words" + (showLong ? ":\n      " + long.map((s) => s.split(/\s+/).length + "w: " + s.slice(0, 150)).join("\n      ") : ""));
  // Each real code line of a tsx or html example must be in the skeleton source.
  const blocks = [...text.matchAll(/```(?:tsx|jsx|html)\n([\s\S]*?)```/g)].map((m) => m[1]);
  const missing = [];
  for (const b of blocks) for (const l of b.split("\n")) {
    const t = l.trim();
    if (t.length < 28 || t.startsWith("//") || t.startsWith("/*") || t.startsWith("{/*") || t.startsWith("<!--") || t.includes("...")) continue;
    // A document can show a line of the skeleton with or without its star marks.
    if (!template.includes(t) && !templateNoStars.includes(t)) missing.push(t.slice(0, 100));
  }
  if (missing.length) out.push(missing.length + " example lines are not in the skeleton source" + (showLong ? ":\n      " + missing.join("\n      ") : ""));
  // Links to files of the skill must exist.
  for (const m of text.matchAll(/`((?:references|scripts|assets|adapters)\/[\w./-]+)`/g)) {
    if (m[1].includes("<")) continue;
    if (!fs.existsSync(path.join(skill, m[1]))) out.push("names a file that does not exist: " + m[1]);
  }
  console.log(rel + ": " + lines.length + " lines" + (out.length ? "\n  - " + [...new Set(out)].join("\n  - ") : ", clean"));
  bad += out.length;
}
console.log(bad ? "\n" + bad + " findings" : "\nAll clean");
process.exit(bad ? 1 : 0);
