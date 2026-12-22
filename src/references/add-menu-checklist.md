# Checklist: add a menu or a function to a prototype

Work in the source files of the prototype folder: `src/proto.tsx` and `src/spec.html`. Never in `index.html`.
`assemble.js` builds the page from the two files. Each step adds content. Do not rewrite or delete content that exists.

- **If the user changed the spec in the browser, merge the review first.** See `references/cases.md`, Case B.
  A new spec gives the page a new key, and unsent browser changes no longer show.
- **Never overwrite an element that has `data-user-edited`.** It is the person's final text. On a conflict, stop and ask the user.
- **Never change a `data-id` or a `data-ac`.** `assemble.js` adds the ids that are missing.

The source files are small. Read them whole. These texts mark the places:

| Part | File | Search for |
|---|---|---|
| The code of a menu | `src/proto.tsx` | `function Menu_` |
| The menu list | `src/proto.tsx` | `const NAV` |
| The root | `src/proto.tsx` | `function App` |
| A screen of the spec | `src/spec.html` | `data-screen=` |
| A replace point of the skeleton | both | `★` |

## 0. When the prototype changes, the spec changes too

Update the spec in the same delivery as the prototype. `check-consistency.js` compares the numbers and the structure.
Compare each row of this table yourself. The left side is `Menu_<menu id>` and its parts. The right side is the screen layer of the spec.

| Compare | In the code of the menu | In the screen layer |
|---|---|---|
| Fields | Each field of a form: its label, its input, required or not, its check in the save action | The rows of the Fields table: Element, Type, Required, Check rule |
| Columns | Each column header of the list | The rows of the Columns table |
| Detail items | Each row of the detail page, and its group | The rows of the Shown items table |
| Statuses | The status constants, each control that changes a status | The Status flow table of the screen |
| Screen states | Each `useScenario()` branch | The Screen states rows with "In prototype: Yes" |
| Filters | The inputs of the filter row | Interaction of the list |
| Sort order | The order of the rows, and where a new row goes | The sort criterion of the list |
| Buttons and their conditions | Each button and row menu item with a badge, and when it shows | The functions, and their Who can do it part |
| Page or dialog | The view state, and each dialog or drawer | Interaction of the function |
| Messages | Each toast and each message under a field | The acceptance criteria, and Check rule of the Fields table |
| The components part | The components that the function uses | The components part of the function, and the Type cell of each field |

- A new function needs a function section and a number badge. See section 3.
- Write How it shows in the words of the design system: a text link, a status badge with the positive tone. Do not write a colour.
- Locked content (class `lock`, no `data-edit`) changes only together with the prototype.

## 1. Start a new prototype

1. [ ] Write `plan.md` first: the layout with its reason, the menus, the numbered functions, the open questions with suggestions (`SKILL.md`, step 1).
2. [ ] Make the folder and the source files from the skeleton of the adapter:
   `node <skill>/scripts/assemble.js --extract <skill>/adapters/<adapter>/template.html <folder>`.
   The default folder is `prototypes/<system>/`. The user can name a different folder. Move `plan.md` into it.
3. [ ] Search both source files for `★`. Replace each replace point.
4. [ ] Give the sample menu the id of the first real menu. Change `demo` in four places:
   `Menu_demo`, the `key` in `NAV`, the line in `App`, and `data-screen` of the screen layer.
5. [ ] Set the system name in `data-label` of the product layer of `src/spec.html`. `assemble.js` copies it to the page.
   The menu that opens first is the first screen layer of the spec. You never edit `index.html`.
6. [ ] Write the product layer (`data-layer="product"`) by `references/prd-template.md`. It holds no screen fact.
7. [ ] Replace the content of the sample menu with the steps of section 2. Add each more menu the same way.
8. [ ] Remove the sample entry `later` ("Menu not built") from `NAV`. Keep an entry with `built: false`
   only for a menu that the requirement names and that you do not build now.
9. [ ] Check that no `★` is left in text that shows. The `★` marks in comments stay: they show where the next menu goes.

## 2. Add a menu

Do the steps in order. The example adds a menu with the id `orders`.

The menu id has letters and digits only: `requests`, not `leave_requests`. An underscore makes
`Menu_leave_requests` look like the part `requests` of the menu `leave`.

1. [ ] Mock data. Write top-level constants before the new function, at the mark `/* ★ Add the function Menu_<menu id> of a new menu here */`.
   - Give each name the prefix of the menu, as `DEMO_FIRST` and `type DemoItem` do for the sample menu.
   - Do not reuse a constant of another menu. Data that two menus use lives in `App`, passed as props.
   - Write 8 to 10 rows of made-up business data with a real shape: odd amounts, one long name, one zero value.
     When the requirement gives the data, use exactly that data.
   - Use only the statuses that the requirement names.
2. [ ] Menu function. Write `function Menu_orders() {` at the start of a line, at the same mark, before `const NAV`.
   - Keep all state of the menu in the function: the views, the dialogs, the form.
   - Build the layout of `plan.md`. Copy only the component forms that fit it from `adapters/<adapter>/sample-menu.tsx`.
   - Handle the screen states that the prototype shows with `useScenario()`. See `references/prototype-code.md`.
   - Some function numbers show only after a step: a detail page, a drawer, a row menu. Add each step to `useReveal()`.
   - Pages of a list and a reset of the filters are parts of a list, not functions.
3. [ ] `NAV`, when the system shows navigation. Add `{ key: 'orders', label: 'Orders', built: true },` at the mark in `NAV`, last in its group.
4. [ ] `App`. Add `{menu === 'orders' && <Menu_orders />}` at the mark in the content box.
   Without this line the spec switches, and the prototype stays empty.
5. [ ] Screen layer. Copy a screen `<article>` to the end of `src/spec.html`.
   Set `data-screen="orders"` and `data-label="Orders"`. The markup is in `references/page-structure.md`.
6. [ ] Screen parts: Where, Purpose, Who can open, Screen states, and Status flow when the data has a status.
   - Who can open names roles of the product layer. It is a suggestion.
   - Screen states: the six fixed rows. "In prototype" is Yes only for a state that the code handles.
7. [ ] Functions. Write one function section for each function. The numbers start at 1 in each screen.
   - Set `data-type` (`list`, `form-create`, `form-edit`, `detail`, `chart`, `other`). It decides the table part.
   - Priority, Who can do it and Which data are parts of the function. They are suggestions.
   - **Write no role and no data scope as text.** Put your value in `data-suggest`, its reason in `data-basis`.
8. [ ] The components part. It names the components of the function, and it is locked.
   - When no component of the adapter fits, write "custom" in the part and ask the user.
9. [ ] Acceptance criteria. Write one Given/When/Then line for the main path.
   Add one line for each message, limit and server failure that the card handles.
   When the function saves shared data, add one concurrency line (a second user, a double click).
   Give each line its ID in `data-ac`: `orders-2.1`. A guessed rule is a suggestion line.
10. [ ] Open points. Each question of `plan.md` for this menu goes into the page: a suggestion cell,
    or a `data-q` question in the lowest layer that owns it: the function, the screen or the product.
    An answer that needs a person has its proof: `references/prd-template.md`, "Proof".
11. [ ] Number badges. Put a badge with the number of the card on each entry point of the function.
    - A badge beside a control: `Numbered` with `data-k="2"`. For a full-width block, add `block`.
      Pick `side` (`right`, `left` or `top`) so that the badge covers no label.
    - A badge in a line, for an item of a row menu: `Num` with `data-k="4"` and `inline`.
    - Write the number as a plain digit, inside `Menu_orders` or one of its parts. A badge in `App` does not count.
    - All entry points of one function have the same number. The filter row of a list has the number of the list.
    - Do not put a badge on the navigation.
12. [ ] Run `assemble.js`. Then do the self-check of section 4.

## 3. Add a function to a menu

1. [ ] Add the code inside `Menu_<menu id>` or one of its parts.
   - A page is one more value of the view state and one more `return` block.
   - A dialog is state and a dialog component. Render it in each view that can open it.
   - A field is one more field with its input and one more key in the form state. Add its check to the save action.
2. [ ] For a new page, dialog or button, add these three items with the next number of the menu:
   - one function section in the functions part, with priority, who, which data, components and criteria
   - a number badge on each entry point (`Numbered` or `Num`)
3. [ ] For a new field, add the row to the Fields table. The Type cell names the input component.
4. [ ] For a new list column, add the row to the Columns table.
5. [ ] Add a component to the components part when the function now uses it.
6. [ ] For a new rule, add one criterion line with the next free ID of the card. Never reuse an ID.
7. [ ] Do the comparison of section 0. Run `assemble.js`. Do the self-check of section 4.

## 4. Self-check

`assemble.js` runs `check-consistency.js` at its end.

| Exit code | Meaning | What to do |
|---|---|---|
| 0 | The page is built. Badges and cards match, the ids are unique, each card has criteria | Run `check-design.mjs` |
| 3 | The page is built, and the check found a fault | Correct what the report names. Run `assemble.js` again |
| 1 | Bad input: no folder, no `src/` files, or no adapter for a new page | Correct the input |

Exit code 0 does not show that the code compiles, or that the two sides agree. Then:

1. [ ] Run `check-design.mjs`. No FAIL. See `references/design-checks.md`.
2. [ ] Look at the PNGs against `references/ui-review.md`. Record pass, fail or unverified.
3. [ ] With a browser tool: click each control, each badge, each menu and each state of the State select.
   A fault in a click shows only in the browser console. With no browser tool, say so in the report.

Then check these items yourself:

- [ ] Each `NAV` entry with `built: true` has its `Menu_<menu id>` function, its line in `App` and its screen layer.
- [ ] Each function has priority, who and which data. No table of screens or of access is typed anywhere.
- [ ] Each components part names the components that the code uses.
- [ ] The two sides agree on each row of the table in section 0.
- [ ] No function that the requirement does not name. Look for delete, import, export and batch actions.
- [ ] No role or data scope is text that you wrote. Each is in `data-suggest`.
- [ ] Each empty Notes cell has `data-optional` or a suggestion.
- [ ] `edit-spec.js <folder> --list` prints the count of open points that you expect.
- [ ] Each criterion is one line, with an ID. None is a paragraph.
- [ ] No locked cell has `data-edit`. No cell with `data-user-edited` changed in this round.

## 5. Before delivery

1. [ ] Give the user the path of `index.html`.
2. [ ] Give the count of open decisions, and the top five open questions.
3. [ ] Tell the user what changed, in the format below. Say what was not checked.

- Group the changes of the spec by menu. One sentence for each change: which function, and what changed.
- Give the changes of the prototype as a separate line.
- Name each function that has "custom" in its components part, and what the custom part is for.
- Say what you did not build because the requirement does not name it.

```
Spec changes in this round:
- Orders: new function "Close order" (number 5), with its priority, who, and three criteria
- Order list: new column "Order level"
- Prototype: new "Close order" item in the row menu, and the empty state
- Open decisions: 6. Top questions: who can close an order; ...
- Not checked: clicks (no browser tool)
```
