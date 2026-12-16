// Runs every test and the document check, one after the other. Exit 0 when all pass, else 1.
// Usage: node tests/run-all.mjs
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const tests = fs.readdirSync(here).filter((f) => /^test-.*\.mjs$/.test(f)).map((f) => [f]);
let bad = 0;
for (const args of [...tests, ["lint-docs.mjs", path.join(here, "..", "src")]]) {
  const r = spawnSync(process.execPath, [path.join(here, args[0]), ...args.slice(1)], { encoding: "utf8" });
  const lines = (r.stdout + r.stderr).trim().split("\n");
  console.log((r.status === 0 ? "PASS " : "FAIL ") + args[0] + ": " + lines[lines.length - 1]);
  if (r.status !== 0) { bad++; console.log(lines.filter((l) => !/^PASS |, clean$/.test(l)).join("\n")); }
}
process.exit(bad ? 1 : 0);
