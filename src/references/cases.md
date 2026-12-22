# Cases B to E: merge, change, copy and take over

Use this file when the request is not a new prototype and not an addition to one.
In each command, `<folder>` is the prototype folder of the system: it has `src/spec.html`, `src/proto.tsx` and `index.html`.
Backups go to `_archive/` in the folder. They hold the spec only: `spec-<YYYYMMDD-HHMMSS>.html`.

When a folder has only `index.html`, make the source files first:
`node "<skill>/scripts/assemble.js" --extract <index.html> <folder>`.

## Case B: merge a review

**Never write `src/proto.tsx` again in this case. Merge only with `merge-review.js`.**
A person's review changes the spec, not the prototype.

### Use it when

- The user pastes a text that starts with `MEERKAT REVIEW`.
- The user says "merge my review", "I am done", "merge my changes" or "I changed it in the browser".
- The user gives a review file (`.txt`) or an exported copy named `<system>-prototype-<YYYYMMDD-HHMMSS>.html`.

### Steps

1. Confirm the folder of the system. Find it from the `module:` line of the review when the user does not say.
2. Save a pasted text in `<folder>/reviews/review-<YYYYMMDD-HHMMSS>.txt`. Keep the text exactly as pasted.
3. Merge before you make any other change in the same round.
4. Do a dry run: `node "<skill>/scripts/merge-review.js" <review file> <folder> --dry-run`. It writes nothing.
5. Read the report: the lines that apply, the unknown ids, and a warning when the review was made on an older spec.
6. Run the same command without `--dry-run`. The script writes `src/spec.html`, backs up the spec, and runs `assemble.js`.
7. Tell the user the result.

### The review text

The page makes it: Share, then `Copy review for the agent` or `Download review file (.txt)`.

```
MEERKAT REVIEW 1
module: Orders admin
key: proto-ordersadmin-1a2b3c4d
by: Ana
at: <ISO time>
---
accept  orders.f1.who
set     orders.f2.fields.reference.notes :: Max 40, unique per customer
answer  orders.f2.q1 :: No, one draft per date
comment orders.f2 [question] :: Is the reference shown on the invoice?
ok      orders.f1
section orders.n1 :: Rollout note :: Pilot with two branches first
resolve c-1733041200-ana
```

| Action | What the script does to `src/spec.html` |
|---|---|
| `accept <id>` | Writes the suggestion as text, removes `data-suggest`, marks the element as the person's text |
| `set <id> :: <text>` | Writes the text into the element, and marks it as the person's text |
| `answer <id> :: <text>` | Writes the answer of a question |
| `comment <id> [type] :: <text>` | Adds a comment of the type question, change or note to `aside[data-part=comments]` of the layer |
| `ok <id>` | Marks the function "Looks right" |
| `section <id> :: <heading> :: <text>` | Adds or updates a note section of the person |
| `resolve <id>` | Marks a comment resolved |

- One line is one action. The text after ` :: ` runs to the end of the line. `\n` in a value is a new line.
- The ids are the `data-id` values of the spec. `assemble.js` gives them, and they never change.
- An exported copy (`.html`) is the second way. The script takes its user-edited elements and comments, by id.

### Exit codes

| Code | Meaning | What to do |
|---|---|---|
| 0 | Each line applied, or the dry run is good | Tell the user the counts |
| 2 | Some ids are unknown. The script applied each other line | Name the unknown ids from the report. They belong to parts of the spec that changed. Ask the user to make those few changes again on the new page |
| 1 | Bad input: no file, not a review text or a Meerkat export, or no `src/spec.html` in the folder | Correct the paths. For a folder with only `index.html`, run `--extract` first |

### What to tell the user

- The counts of the report: lines applied, comments added, unknown ids.
- The path of the backup in `_archive/`.
- Reload the page to see the result. The page key changed with the spec.
- Each comment of type question or change that waits for an answer. Answer them in Case C, or ask the user.

## Case C: change the spec by chat

Change only `src/spec.html`. Change the prototype only when the user agrees to it.

### Use it when

- The user says "change X in the spec" or "fill in who can do what".
- The subject is the spec text. The user gives no review and no exported file.

### Steps

1. Ask the user: "Did you change the spec in the browser? If so, use Share, `Copy review for the agent`,
   and paste it here first." If the user pastes a review, do Case B first. With no answer, go on:
   the new page keeps the decisions of the same browser. Decide asks the person where you changed the same place.
2. Find the place: `node "<skill>/scripts/edit-spec.js" <folder> --list`. It prints the screens, the functions,
   the parts, the lock of each table column, and the open points.
3. Find the kind of the change in the consistency table. On "Yes, ask first", stop and ask the user.
4. Edit `src/spec.html`:
   - Put `data-agent-edited="1"` on each `[data-edit]` element that you change.
   - A value from the user is text: write it and remove `data-suggest`. A value that you propose goes into
     `data-suggest`, with its reason in `data-basis`. When the user asks you to decide, add the proof (`prd-template.md`, "Proof").
   - An answer to an open point that the user gives in chat is a decision of the user. Save it as a review text with
     `accept <id>` or `answer <id> :: <text>` and the name of the user, then do Case B. The gate then protects it. Do not ask again.
   - Do not overwrite an element that has `data-user-edited`. List the conflict and let the user decide.
   - Do not change a `data-id` or a `data-ac`. A new criterion takes the next free number of its function.
   - Do not change a components part.
5. Run `node "<skill>/scripts/assemble.js" <folder>`. The exit code must be 0. Exit code 4 is the gate:
   you changed what a person decided. Put it back, or ask the person. Use `--person-agreed <id>` only after a yes.
6. Verify: `node "<skill>/scripts/edit-spec.js" <folder> --verify`.
7. Tell the user the result.

### Consistency table: which changes need a change of the prototype too

| Kind of change | Example | Must the prototype change? |
|---|---|---|
| Better wording, or more explanation | Rewrite an interaction text, add a criterion, fill in a note | No. Make the change |
| A business decision that the user states | Who can open, who can do it, which data, a status flow condition, a formula | No. Make the change |
| "Fill in" with no values from the user | "Fill in who can do what" | No. Write suggestions, not text |
| The form of an interaction | A dialog becomes a page or the reverse, a button moves, the entry point changes | Yes, ask first |
| A function is added, removed or changed | Add a "bulk import" function, remove a function | Yes, ask first |
| The content of a locked column or part | A field name, a list item name, a field type, a function name | Yes, ask first |
| The components part of a function | A different component, one more component, "custom" | Yes, ask first |
| A field or a list column is added or removed | Add a row "customer level" to the Fields table | Yes, ask first |
| A status, a filter or a sort order changes | Add a status "lost", add a filter, change the default order | Yes, ask first |
| A screen state moves into the prototype | "Show the empty state" | Yes, ask first |

On "Yes, ask first", give the user two options. Do not choose for the user.

1. Change only the spec, and mark the place with "prototype to be filled in".
2. Change the spec and the prototype together. Use `references/add-menu-checklist.md` for the prototype.

### What `--verify` compares, and its exit codes

The baseline is the newest spec backup in `_archive/`. `assemble.js` made it in step 5, from the spec before the change.
The report also prints the functions added and deleted. Those lines do not change the exit code.

| Check | When it fails |
|---|---|
| The set of texts of the locked cells is the same | `Warning: locked text changed`, with the added and removed texts |
| The count of `data-user-edited` marks is not lower | `Warning: fewer than before` |

| Code | Meaning | What to do |
|---|---|---|
| 0 | Only editable text changed. No user-edited mark is lost | Deliver |
| 3 | A person must look: the report has a `Warning` line | Show the lines to the user. Deliver only when the user confirms each one |
| 1 | Bad input: no folder, no `src/spec.html`, or no backup in `_archive/` | Correct the input. Run `assemble.js` once before `--verify` |

### What to tell the user

- Which places changed: the layer, the screen, the function and the part.
- If the prototype changed. When it did not, say "the prototype did not change".
- Reload the page to see the change.

## Case D: the spec as Markdown

Make a copy of the spec text. Do not change the spec.
A person can also use Share, `Copy spec as Markdown`, in the page.

### Use it when

- The user says "export the spec as Markdown" or "make a requirement document".
- The user asks for `spec.json` for a coding agent or a tracker.

### Steps

1. Ask the user: "Did you change the spec in the browser?" If yes, the user sends a review and you do Case B first.
   The script reads `src/spec.html`, not the browser storage.
2. Make the file: `node "<skill>/scripts/edit-spec.js" <folder> --to-md`. For JSON, use `--to-json`.
3. Give the file to the user.

### The file and the exit codes

- The name is `<module>-requirements-<stamp>.md`, in the folder. `<module>` is the system name.
- The headings are the product layer, the screens roll-up, the screens and the functions with their numbers.
- A table part is a Markdown table. The criteria are a checklist with their IDs.
- An open point is "Not decided. Suggested: ..." when it has a suggestion.
- `--to-json` writes `spec.json` in the folder.
- Exit code 0: the file is written. Exit code 1: bad input.

### What to tell the user

- The Markdown is a copy. A change in it does not reach the prototype or the spec.
- To change the spec, the user sends the changed text. That is Case C.

## The handoff copy

Use it when the user wants to give the prototype to developers or reviewers. The person makes the
handoff copy in the browser: Share, then `Download handoff copy (.html)`. An agent does not make it.

- The spec is locked, and a banner says "Handoff copy".
- When decisions are still open, the menu item and the banner name the count. Decide them first.
- The Build tab gives each function its criteria, its blocking decisions and `Copy code`.

What an agent tells the user:

- Do not send the editable copy to developers. A developer must not change the requirement.
- Keep the folder as the master, and continue to change it with the agent.
- A handoff copy is never the source of a merge.
- A developer can take the prototype code into a feature. See `references/prototype-code.md`.

## Case E: make a prototype from a screen of the code base

Case E builds a screen of the project again with the components of the adapter, inside a Meerkat page.
The code of the source does not run in the result.

### Use it when

- The user says "make a Meerkat page from this screen of our product".
- The source is React code that uses the design system of the adapter.

| Source | Result |
|---|---|
| A screen of the code base: React code with the design system of the adapter | Take it with the steps below |
| A static HTML page, a page of another framework, a bundle | Not supported. Stop and say so |
| A canvas as the main interface, or a page that shows nothing without its back end | Not supported. Stop |
| The user needs the original code to keep running | Not supported. Stop and say so |

Start only when you can name the screens and the main interactions of the source.
Get the confirmation of the user that this is a rebuild before the work starts.

### Steps

1. Find the page component from its route file. Open named paths: a search from the root of a large repository is slow.
2. Read the page file and each file that it imports from its own feature, the rule files too.
3. Write `plan.md`: the menus, the functions with numbers, and the open questions, as in Case A.
4. Get the source files: `assemble.js --extract <skill>/adapters/<adapter>/template.html <folder>`.
5. In `src/proto.tsx`, make one function for each source file: `Menu_<id>` for the page and
   `Menu_<id>_<Part>` for each part. Copy the JSX. Keep each label, message and prop.
6. Remove the `import` lines and the `export` statements. Each name of the runtime is in scope.
7. Replace the data. A GraphQL query becomes a constant with made-up rows of the same shape.
   A mutation becomes a change of React state. Never copy real names, tax numbers or amounts.
8. Replace the form library with `useState`. Copy the messages from the schema file:
   a required rule for `Name` gives "Name is required".
9. Replace a route change with a change of the view state. Remove the layout of the app: `App` has the frame.
10. Replace each part that is not in the runtime. The `components.md` of the adapter lists the stand-ins.
    Name each stand-in as "custom" in the components part of its function.
11. Handle the loading, empty and error branches of the source with `useScenario()`. Mark them "In prototype: Yes".
    Write each other state of the source (feature flags, read-only books, set-up states) as a criterion.
12. Write `src/spec.html` from the code: the columns and their order, the sort rule, each message,
    each check rule and default. Write Who can open and Who can do it as suggestions with the basis "From the source route".
    Put the source path in the Build notes part of the screen.
13. Put a number badge on each entry point of a function. Start each menu at 1.
14. Run `assemble.js <folder> --adapter <adapter>`, then `check-design.mjs`, then the review of `references/ui-review.md`.
15. If one main interaction cannot be built again, stop and tell the user. A static picture is not a pass.

These parts of a product screen are never in a runtime:

| Part in the source | Stand-in in the prototype |
|---|---|
| The product navigation and its layout | The side navigation of the skeleton |
| Feature flags, a read-only mode | The default state, and criteria for the other states |
| Data hooks, a GraphQL or REST client, a router | Mock constants, React state and a change of the view state |
| A component of the feature | Build it again in the menu function with the components of the adapter, or ask the user |

### What to tell the user

- Which screens and which interactions were built again.
- Which parts are "custom", and which part of the source has a stand-in.
- Which states the State select shows, and which states are criteria only.
- The code of the source does not run in the page. Do not say that the original code was kept.
