# UI review: the taste checklist

Use this file in step 8 of Case A, after `check-design.mjs`. Look at each PNG of each menu and each state.
The script finds faults that code can count. This checklist covers what needs eyes.

There are two scopes:

- Prototype: the screens that you made in `src/proto.tsx`. You run these checks on every delivery.
- Shell: the top bar, the badges and the spec panel. Run these checks when you change a file in `shell/`.

## How to run it

1. Open the PNGs that `check-design.mjs` wrote. Open the page too, when you have a browser tool.
2. Go through the six groups below. Give each item one result: pass, fail or unverified.
3. Use unverified when the PNG cannot show it (focus, motion, keyboard) and you could not click.
4. Give no score and no overall grade. A list of results is the result.
5. Fix each fail in `src/proto.tsx` or `src/spec.html`, run `assemble.js`, and look again.
6. Put the fails that you did not fix, and every unverified item, in your report.

Report form:

| ID | Result | Evidence |
|---|---|---|
| SP-1 | pass | orders-default.png: labels are "Customer", "Delivery date", "Reference" |
| ST-2 | fail | orders-error.png is the same as the default. The code does not handle `error` |
| HI-6 | unverified | Focus ring needs a keyboard. No browser tool in this run |

## 1. Specific

The screen belongs to this product and this job, not to any product.

| ID | Check | Scope |
|---|---|---|
| SP-1 | Labels, headings and buttons use the words of the domain. No "Item 1", "Sample A", "Optimize", "Lorem" | Prototype |
| SP-2 | Each button is a verb and an object: "Create order", "Export review file". Not "Submit", "Continue", "OK" | Both |
| SP-3 | One action has one label everywhere on the page | Both |
| SP-4 | The layout fits the job of the screen and matches `plan.md`. It is not the sample layout by habit. An operations screen is not a hero headline with three big totals | Prototype |
| SP-5 | Spacing, radius and the place of the primary action match the other screens of the product and the adapter sample | Prototype |

## 2. Evidence

Every fact on the screen has a source. Nothing is made up to look good.

| ID | Check | Scope |
|---|---|---|
| EV-1 | Data has a real shape: odd amounts, long and short names, a zero row. No "John Doe", no round sample numbers | Prototype |
| EV-2 | No invented customers, reviews, quotes or figures shown as facts. Assumptions are marked in the spec | Prototype |
| EV-3 | No function, field or column that the requirement does not name | Prototype |
| EV-4 | Another product's screen was used as a reference, not copied | Prototype |
| EV-5 | Each suggestion in the spec has a basis in `data-basis` | Prototype |
| EV-6 | Each answer in Needs you has a proof that is clear in one look. The sources say what the proof says, and the numbers come from a run or a calculation | Prototype |

## 3. States

The screen works off the happy path too.

| ID | Check | Scope |
|---|---|---|
| ST-1 | Each Screen states row with "In prototype: Yes" has its own PNG, and it differs from the default | Prototype |
| ST-2 | Empty, loading and load-failed states exist for each list. Load failed offers a retry | Prototype |
| ST-3 | Worst case: a very long name, 0 items, 1 item against many, a long list. Nothing breaks or overlaps | Prototype |
| ST-4 | Forms: each field has a label, the right input type and an inline error. The save button stays enabled until the request starts | Prototype |
| ST-5 | A destructive action asks to confirm in the page, or offers undo | Both |
| ST-6 | The shell warns before the window closes with changes that were not sent back | Shell |
| ST-7 | Status changes, such as "Saved", go to a polite live region | Shell |

## 4. Content

The words and numbers are right and readable.

| ID | Check | Scope |
|---|---|---|
| CO-1 | An error message says how to fix the problem: "Pick today or a later date", not "Invalid date" | Prototype |
| CO-2 | Dates, numbers and money use the locale format. A date older than about a week is absolute, not "12 days ago". A native date or time field shows the format of the browser: write the format the product needs in the Notes, and mark CO-2 unverified for that field | Prototype |
| CO-3 | Counts use digits. Headings name things | Both |
| CO-4 | No emoji in labels, and no emoji as icons. One icon set | Both |
| CO-5 | Long text wraps or truncates on purpose. Panel text is near 65 characters a line | Both |
| CO-6 | No text under 11 px. Locked text has full contrast | Shell |

## 5. Hierarchy

The eye goes to the right place first.

| ID | Check | Scope |
|---|---|---|
| HI-1 | You can name the one element that wins on each screen. There is one primary action per view | Prototype |
| HI-2 | Tables: numbers right-aligned with `tabular-nums`. A deliberate scroll region. The row name and the row action stay visible when narrow | Prototype |
| HI-3 | No decorative motion on data. Row actions, filters and paging act at once | Prototype |
| HI-4 | Dialogs are centred and open in 200 to 300 ms. A toast can be closed or replaced | Prototype |
| HI-5 | One accent colour for primary actions, one grey family, one radius scale | Shell |
| HI-6 | A visible focus ring on `:focus-visible`. Sticky bars and overlays do not cover the focused element | Shell |
| HI-7 | State is not shown by colour alone. A word or an icon goes with it | Both |
| HI-8 | Icon-only controls are buttons with an `aria-label`. Badges are buttons | Shell |
| HI-9 | Motion is 150 to 250 ms with ease-out. `prefers-reduced-motion` removes the movement. No `transition: all` | Shell |
| HI-10 | Press feedback on buttons. Hover motion only where hover exists | Shell |
| HI-11 | Paste works in each editable field | Shell |
| HI-12 | The shell reads well at 1280, 1440 and 1920 px wide | Shell |

## 6. Honest limits

The report says what is true, including what is missing.

| ID | Check | Scope |
|---|---|---|
| HL-1 | The report names each function or state that was not built | Both |
| HL-2 | The report names each check that is unverified, and why | Both |
| HL-3 | Each "custom" component line is named, with what the custom part is for | Prototype |
| HL-4 | No claim of a click test when no browser was used | Both |
