---
name: meerkat
description: Makes a clickable prototype and its requirement spec in one offline HTML file, built with the real components of a design system (React, TypeScript). Adapters ship for Material UI, Ant Design and shadcn/ui; a project can add its own. Use when the user names Meerkat, asks for a prototype or a requirement spec of a screen, wants a menu or a function added to a prototype, pastes a review text (it starts with "MEERKAT REVIEW") or says "merge my review", gives back a file that they edited in the browser ("merge my changes", a file named like `*-prototype-YYYYMMDD-HHMMSS.html`), asks to change the spec by chat, asks for the spec as Markdown, wants a screen of the code base turned into a prototype with a spec, or wants Meerkat to use their own design system (an adapter).
---

# Meerkat

The result is one offline HTML file for one system.

- The prototype gets the width of the window. A person clicks it. It uses the real components of a design system.
- The spec panel shows the requirement spec. People decide open points, comment and edit in place.
- A number badge on a control links each function to its card in the spec.

## The files of a prototype folder

| File | Who writes it |
|---|---|
| `plan.md` | You, before any code: the layout, the menus, the numbered functions, the open questions |
| `src/proto.tsx` | You: the prototype code |
| `src/spec.html` | You and `merge-review.js`: the spec. It is the source of truth |
| `src/flows.json` | You: the clicks that play each criterion (`references/prototype-code.md`, "Flows") |
| `index.html` | `assemble.js` only. Never edit it by hand |
| `_archive/`, `reviews/` | The scripts: spec-only backups. You: each review text that a person sends |

## Pick the case first

| The user says | Case | Do this |
|---|---|---|
| "Make a prototype of X", "Add a Y menu to the prototype" | A | The steps below |
| Pastes a text that starts with `MEERKAT REVIEW`, "merge my review", gives an exported file | B | `references/cases.md`, Case B |
| "In the spec, change ...", "Fill in who can do what" | C | `references/cases.md`, Case C |
| "Give me the spec as Markdown" | D | `references/cases.md`, Case D |
| "Make a prototype from this screen of our code base" | E | `references/cases.md`, Case E |
| "Use our own design system", "Make an adapter for ..." | F | `references/adapters.md` |

When a request fits two cases, ask which one. **In Case B, never write `src/proto.tsx` again. Merge only with `merge-review.js`.**

## Pick the adapter

An adapter is the design system of the prototype: `mui` (Material UI), `antd` (Ant Design), or `shadcn` (shadcn/ui). A team can add its own folder in `adapters/` (Case F). Use the one that the user names, else the one in the `package.json` of the project. With none, ask. Suggest `mui`.

## Make or extend a prototype (Case A)

1. Read the requirement and review it (`references/prd-template.md`, "Review the requirement first"). Write `plan.md`: the layout, the menus, the numbered functions, the open points. Pick the layout from the job of the screen (`references/prototype-code.md`, "Pick the layout"). The side menu and the table of the sample are one example, not the default. Each open point is a full question in plain words, with a suggestion, a basis, and blocking or not.
2. Ask the user the blocking questions only. Each other question goes into the page: a suggestion when you are sure, else a point that needs a person, with its proof.
3. Get the source files. A new system: `node <skill>/scripts/assemble.js --extract <skill>/adapters/<adapter>/template.html <folder>`. A folder with `src/`: use its files. A folder with only `index.html`: run `--extract` on that page.
4. Write `src/proto.tsx` by `references/prototype-code.md` and `references/add-menu-checklist.md`. Show each "In prototype: Yes" state with `useScenario()`.
5. Write `src/spec.html` from `shell/skeleton-spec.html` by `references/prd-template.md`. One fact, one layer: never type a roll-up.
6. Run `node <skill>/scripts/assemble.js <folder> --adapter <adapter>`. The exit code must be 0.
7. Run `node <skill>/scripts/check-design.mjs <folder>/index.html` (no FAIL, explain each WARN), then `node <skill>/scripts/check-flows.mjs <folder>` (every flow of `src/flows.json` passes).
8. Look at the PNGs against `references/ui-review.md`. Record pass, fail or unverified for each check.
9. Report: the path, the count of open decisions, the top five open questions, and what was not checked.

## Hard rules

- Build only what the requirement names. Add no menu, field or function of your own.
- Do not decide for the user: who can do what, which data a role sees, a status flow, a formula, a guessed rule.
  Leave the cell empty. `data-suggest` has your best value, `data-basis` one short reason. Prove each answer in "Needs you".
- Never edit `index.html` or `PROTO_KEY` by hand. Write `src/proto.tsx` and `src/spec.html`, then run `assemble.js`.
- One system is one folder and one `index.html`. A new menu goes into the same folder.
- Never overwrite an element that has `data-user-edited`. It is the person's final text.
- Never change, reuse or renumber a `data-id` or a `data-ac`.
- Use only the components of the adapter runtime. When nothing fits, write "custom" in the components part, and ask.
- Each number badge has a function with the same number, in the same screen. Use plain digits: `data-k="2"`.
- The prototype code has no `import` line and no `export` line. A menu is `Menu_<menu id>`, its parts `Menu_<menu id>_<Part>`.
- Sample data is made up, with a real shape. Never copy a real name, a tax number or a real amount.
- Never read a `runtime.js`, and never read a built page from its first line. Each has a large script.

## Scripts

Run each script with Node. `<skill>` is this folder. `<folder>` is the prototype folder.

| Command | Use | Exit codes |
|---|---|---|
| `assemble.js <folder> [--adapter <a>]` | Builds `index.html` from the `src/` files. Adds missing ids, sets the key, backs up the spec, runs the consistency check | 0 good, 3 check failed, 1 bad input, 4 a decision of a person would be lost: ask the person |
| `assemble.js --extract <index.html> <folder>` | Writes the `src/` files from a built page | 0, 1 bad input |
| `check-consistency.js <index.html or folder>` | Badges and functions, unique ids, criteria, the Screen states table, the role check, what the page needs to load | 0, 3 a fault, 1 |
| `merge-review.js <review.txt or export.html> <folder> [--dry-run]` | Applies a review by id, then assembles (Case B) | 0 good, 2 some ids unknown, 1 bad input |
| `edit-spec.js <folder> --list` | Prints the screens, the functions and the open points | 0, 3, 1 |
| `edit-spec.js <folder> --verify` | Compares the spec with its newest backup after a change (Case C) | 0 good, 3 a person must look, 1 |
| `edit-spec.js <folder> --to-md` or `--to-json` | Writes the spec as Markdown (Case D) or as `spec.json` | 0, 1 |
| `check-design.mjs <index.html> [--menu <id>]` | Renders each menu and state, and checks design and content | 0, 3 a FAIL, 1 |
| `check-flows.mjs <index.html or folder>` | Plays the flow of each criterion in headless Edge. PASS or FAIL for each | 0, 3 a FAIL, 1 |
| `build-runtime.js <adapter>` | Builds `adapters/<adapter>/runtime.js` | 0, 1, 2 the bundle failed |
| `build-offline.js --adapter <adapter> [input] [output]` | Builds the skeleton, or puts a new runtime into a built page | 0, 1, 2 |

## Read more

| File | What it has |
|---|---|
| `adapters/<adapter>/components.md` | The components in scope, the forms that work, the traps |
| `references/add-menu-checklist.md` | The steps to start a prototype, add a menu, add a function, and deliver |
| `references/prototype-code.md` | The TSX rules, the scope, the helpers, `useScenario`, `useReveal` |
| `references/prd-template.md` | The four layers of the spec, what each part holds, who fills it, the criteria rules |
| `references/page-structure.md` | The shell layout, the exact markup of the spec, the ids, the code layers |
| `references/cases.md` | Cases B to E, the review text, and the handoff copy |
| `references/design-checks.md`, `references/ui-review.md` | What `check-design.mjs` checks and its traps. The taste checklist for the PNGs |
| `references/adapters.md` | What an adapter is, how to add one for another design system |
| `references/build-and-traps.md` | The build tools, the traps, the known limits |
