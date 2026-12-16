# Guide for coding agents

This repository holds Meerkat, an agent skill. Read this page first. Then open only the file that your task needs.

- **To use the skill** (make a prototype, merge a review): stop here and read [src/SKILL.md](src/SKILL.md).
- **To change the skill**: go on.

## Always

- Change the source files, never `runtime.js`, `template.html` or `index.html`. Scripts build those.
- Keep `src/core` free of browser and Node APIs.
- Add a check that fails without your change.
- When you change what a person sees, update the README and the guide in `src/references` too.
- Run `node tests/run-all.mjs` before you say that you are done. Report each test that you did not run.
- Put no real customer data and no private design system in this repository.

## Read for your task

| Your task | Read | Then change |
|---|---|---|
| See the folders, the architecture and the code rules | [README.md](README.md), "Change the skill" | |
| Change how the spec is read, checked or merged | The comment at the top of `src/core/spec-core.js` | `src/core/`, `tests/test-core.mjs` |
| Change the spec panel or the top bar | [page-structure.md](src/references/page-structure.md), "Code layers" | `src/shell/`, `tests/test-shell.mjs` |
| Change the markup of the spec | [page-structure.md](src/references/page-structure.md) | `src/shell/skeleton-spec.html`, the demo and the fixture |
| Change a command | The comment at the top of the script | `src/scripts/`, and its test in `tests/` |
| Add or change a design system | [adapters.md](src/references/adapters.md) | `src/adapters/<name>/` |
| Change what goes into a spec | [prd-template.md](src/references/prd-template.md) | That file |
| Change how a prototype is written | [prototype-code.md](src/references/prototype-code.md) | That file |
| Fix a build or a blank page | [build-and-traps.md](src/references/build-and-traps.md) | |
| Change the demo | [demo/plan.md](demo/plan.md) | `demo/src/`, then build the demo again |

After a change in `src/core` or `src/shell`, build the three adapter pages and the demo again. The commands are in the README, under "Tests".

## Large files

Do not read `runtime.js`, `template.html` or a built `index.html` from the top. Each holds a very large script. Search in them.
