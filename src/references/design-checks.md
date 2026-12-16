# Design checks of a prototype

Use this file in step 7 of Case A and in Case E. It explains `check-design.mjs`, its results and its traps.
The checks need no design file, no running product and no ticket. They look at the prototype alone.

## Run it

```
node <skill>/scripts/check-design.mjs <folder>/index.html
node <skill>/scripts/check-design.mjs <folder>/index.html --menu orders
```

What the script does:

1. It renders the page in headless Edge with the spec hidden, so the prototype has the full width.
2. It renders each menu, and each screen state of the menu that has "In prototype: Yes".
3. It runs the checks below on each render, and on the code in `#protoTpl`.
4. It writes `design-check.json` and one PNG for each menu and state, beside the page.
5. It prints one line for each finding, with the level `PASS`, `WARN` or `FAIL`.

| Exit code | Meaning | What to do |
|---|---|---|
| 0 | No FAIL. There can be WARN lines | Fix or explain each WARN. Then do the PNG review of `references/ui-review.md` |
| 3 | At least one FAIL | Fix each FAIL. Run `assemble.js`, then run the check again |
| 1 | Bad input: no page, no browser, or a page that is not a Meerkat page | Correct the input. With no browser, say so in your report |

## The levels

| Level | Meaning | Your action |
|---|---|---|
| PASS | The check found nothing | None |
| WARN | A copy rule or a token rule found something. These rules can be wrong in a given case | Fix it, or say in your report why it is right here |
| FAIL | A render fault. A person would see a broken screen | Fix it. Do not deliver with a FAIL |

Copy and token rules start as WARN. They stay WARN until real runs show how often they are wrong.

## The checks

| Check | Level | What it finds | Usual fix |
|---|---|---|---|
| Sideways scroll | FAIL | The screen scrolls sideways at 1440 x 1024 | Let a table scroll inside its own region. Remove a fixed width |
| Cut text | FAIL | Text cut by its box, with no ellipsis on purpose | Let the text wrap, or truncate it with a tooltip |
| Placeholder content | WARN | "Item 1", "Lorem", "Test", "foo", "John Doe", round sample numbers | Use domain words and data with a real shape |
| Emoji in labels | WARN | An emoji in a label, a heading or a button | Use an icon of the adapter, or plain text |
| Raw style values | WARN | A raw hex colour or a px value in a `style`, `sx` or `css` prop | Use a token or a prop of the component. A width, a height or a flex value is allowed |
| List with no empty state | WARN | A list with no `empty` state in the prototype | Handle `empty` with `useScenario()` and mark it "In prototype: Yes" |
| Form with no error message | WARN | A form that shows no message for a bad value | Add the inline message of the check rule |
| Custom components | WARN | The count of "custom" component lines | Name each custom part in your report. Ask the user about it |
| Reach | FAIL | A function whose number does not show on its screen, and that has no `useReveal()` step | Add the step (`references/prototype-code.md`, "Reveal steps"), or put the badge where it shows |

The copy rules of each design system (case style, spelling, words to avoid) are in its `components.md`.
`check-design.mjs` does not check them: compare the PNGs with them by eye.

## Read `design-check.json`

The file has one entry for each menu and state, with the findings of each check.
Read it when the printed lines do not say enough, for example to find the element of a cut text.
Do not commit it with the page. It changes on each run.

## Traps

Each trap below gives a finding that is not a real fault, or hides one that is.

### Sample data

- You see: a WARN for a round number or a common name.
- Cause: the requirement gave that data, or a zero row is there on purpose.
- Do: keep data that the requirement gives. Explain the WARN in your report. Change only made-up data.

### Font rendering

- You see: a cut text or a sideways scroll near an edge, by one or two pixels.
- Cause: headless Edge can use a different font or font width than a person's browser.
- Do: open the page in a browser before you change the layout. If it looks right there, explain it in the report.

### A state that the code does not handle

- You see: the PNG of a state is the same as the default PNG, and the script reports nothing.
- Cause: the spec says "In prototype: Yes", but the code has no `useScenario()` branch for it.
  A state that the code does not handle shows the default.
- Do: handle the state in the code, or set "In prototype" to No and keep the row as text.

### The wrong width or the stand-in navigation

- You see: a finding in the side navigation of the skeleton, or at a width that no person uses.
- Cause: the side navigation stands in for the product navigation. It is not part of the design.
- Do: judge the content area of the menu only.

### Spacing that you chose

- You see: a gap or a size that looks wrong in the PNG, and no rule names it.
- Cause: you chose the spacing. No designer approved it.
- Do: use the spacing of the adapter sample. Do not report your own spacing as a design decision.
