# The prototype code

The prototype is TSX in `src/proto.tsx` of the prototype folder. Write that file, never `index.html`.
`assemble.js` puts the code into `<script type="text/x-template" id="protoTpl">` of the page.
The page compiles it when it opens. After a change of the code, run `assemble.js` and reload the page.

Pick the layout first (see "Pick the layout"). Then copy the component forms that you need from the sample menu of the adapter: `adapters/<adapter>/sample-menu.tsx`. It has a list with
filters, a row menu, a detail page, and a create and edit dialog. The components, the forms that
work and the traps of each design system are in `adapters/<adapter>/components.md`.

## Rules

1. Write no `import` line and no `export` line. Each name is in scope (see "What is in scope").
2. Define `function App()` as a top-level function. The page takes it by its name.
3. Write the code of one menu as one top-level function `Menu_<menu id>`.
   `<menu id>` is the `data-screen` of the screen in the spec. Use letters and digits only, no underscore.
4. Split a large menu into parts named `Menu_<menu id>_<Part>`, for example `Menu_orders_Table`.
5. Put the number badges of a menu inside its own functions, not in a shared helper.
   `check-consistency.js` reads them from the text of those functions.
6. Write `data-k` as a plain number in quotes: `data-k="2"`. Never a circled digit.
7. Use the components and the tokens of the adapter only.
   Do not write a colour, a font size or a pixel spacing by hand. `check-design.mjs` warns on raw hex and px values.
   When the design system has no spacing or text parts, use spacing in `rem`, plain `p`, and `<h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>`. The page resets a plain `h2` to body text.
8. Use a raw CSS value only for a width, a height or a flex value.
9. Use mock data in constants. Use React state for what changes.
   There is no data client, no router and no feature flag in a prototype.
10. Put a prefix on each top-level name of a menu: `ORDERS_FIRST`, `OrderForm`.
    A top-level name that is also a name of the adapter hides that component.
11. Do not write the text `</script` or `<script` in the code.
12. When the adapter has no component for a need, write "custom" in the components part of the
    function. Then ask the user. Do not build a look-alike in silence.
13. Handle each screen state that the spec marks "In prototype: Yes" with `useScenario()`. See "Screen states".
14. Each function number must be reachable. Some numbers show only after a step: a detail page, a drawer, a row menu.
    Give that step with `useReveal()`. See "Reveal steps". `check-design.mjs` fails a function that no one can reach.

Nothing checks the TypeScript types. A wrong prop name does nothing, or the component throws.
When the code does not compile or a component throws, the prototype shows a red error box.
The messages of the box are in `references/build-and-traps.md`.

## Pick the layout

Pick the layout from the job of the screen. Write it in `plan.md` with one reason, before any code.
The sample shows a side menu, a table, a detail page and a dialog. Use that layout only when it fits.

| The person wants to | Layout | Function types |
|---|---|---|
| Find and act on many records | A table or a list with filters | `list`, `detail`, forms |
| Finish one task in order | A wizard: steps, one form for each step, a review at the end | `form-create` for each step with fields, `other` for the review |
| Move work through stages | A board with one column for each stage | `other`, `detail` |
| Plan by time | A calendar or a day view | `other`, `form-create` |
| See how things are going | A dashboard with a few figures and charts | `chart`, `list` |
| Change settings | One page of grouped fields | `form-edit` |
| Read or reply | A conversation, or a list beside a reading pane | `other`, `list` |

- The requirement names a layout: use it. No row fits: pick your own, and write the reason in `plan.md`.
- Show navigation only when the system has two or more screens. With one screen, remove the side menu and `NAV` from the sample.
- `Menu_<menu id>` is only the name of the code of a screen. It does not need a visible menu.
- Only a `list` function has a Columns table in the spec. For `other`, write what shows in the steps and the criteria.
- The adapter has no component for the layout, such as drag and drop: build it from its basic parts.
  Write "custom" in the components part and ask the user.

## The shape of the code

The star marks are the replace points of the skeleton. The components differ for each adapter.

```tsx
/* Mock data: plain constants, with a prefix for each menu */
type DemoItem = { id: string; name: string; status: string; owner: string; created: string; remark: string };
const DEMO_STATES = ['★Option 1', '★Option 2'];

/* One top-level function for each menu */
function Menu_demo() {
  const [list, setList] = useState(DEMO_FIRST);
  const [view, setView] = useState<'list' | 'detail'>('list');
  ...
}

/* One entry for each menu. built: false is a menu with no prototype */
const NAV: { key: string; label: string; built: boolean }[] = [
  { key: 'demo', label: '★Sample menu', built: true },
];

/* The root */
function App() {
  const [menu, switchMenu] = useMenu();
  ...
        {menu === 'demo' && <Menu_demo />}
}
```

- The page mounts `App` inside the root of the adapter and inside the frame of the prototype.
  The root gives the theme and the providers of the design system.
- `App` fills the frame: give its outer box the full height.
- The pages of a menu (list, detail) are React state in the menu function.
- A menu loses its state when the user goes to another menu. Put state that two menus share in `App`,
  and pass it as props: `<Menu_requests types={types} />` and `function Menu_requests({ types }) {`.
- A link does not leave the page. Give it an `onClick` that changes the state.

## What is in scope

| Name | What it is |
|---|---|
| Each export of the packages of the adapter | By its name. `components.md` of the adapter lists the packages |
| The icons of the adapter | By name, and as one object `icons` |
| `React` and its exports | `useState`, `useEffect`, `useMemo`, `useRef`, `Fragment` |
| `Numbered`, `Num`, `useMenu`, `useScenario`, `useReveal` | The helpers of the page |

- React names own their plain name first. Then the packages follow in the order of the adapter.
  A later package with the same export gets a prefix with its package name.
- To list the exports of one package, type this in the browser console of a page:
  `Object.keys(MeerkatRuntime.modules)`, then `Object.keys(MeerkatRuntime.modules['<package>'])`.
- `MeerkatRuntime.adapter` names the adapter. `MeerkatRuntime.builtFrom` names its packages, versions and date.

## The helpers of the page

| Helper | Props | What it does |
|---|---|---|
| `Numbered` | `data-k`, `side`, `block` | Puts a number badge beside its child. A click opens the function in the spec |
| `Num` | `data-k`, `inline` | A number badge in a line, for an item of a row menu |
| `useMenu()` | none | Returns `[menu, switchMenu]`. `switchMenu` also changes the screen of the spec |
| `useScenario()` | none | Returns the screen state that the State select shows: `default` or a `data-state` value |
| `useReveal(map)` | `{ <k>: () => void, home: () => void }` | The steps that bring a hidden function number into view. See "Reveal steps" |

```
{/* A badge outside the right edge of a control. "right" is the default side */}
<Numbered data-k="2"><Button ...>New order</Button></Numbered>

{/* A badge outside the left edge of a full-width block, such as a table */}
<Numbered data-k="1" side="left" block>...</Numbered>

{/* A badge in a line, for an item of a row menu */}
<MenuItem ...>Detail&nbsp;<Num data-k="3" inline /></MenuItem>
```

- `side` is `right` (the default), `left` or `top`. The badge sits outside the box of its child.
  Pick the side where the badge covers no label and no other control.
- A badge in a row menu shows only while the menu is open. Each `components.md` shows where it goes.
- An action that repeats on each row, such as Book: put the badge on the first row only, and in the title of its dialog.
  A badge on every row covers the table.
- A rule that depends on the time ("not in the past", "until it starts"): give the prototype a fixed clock,
  `const NOW = '2026-12-02T10:20';`, and use it for each rule and for "free now". Then each flow gives the same result.
  Write the fixed time in the Notes of the function.
- The page draws the badge as a button with a label. Do not style it, and do not put it in your own wrapper.

## Screen states

The top bar has a State select. It lists `Default` and each row of the Screen states table of the menu
that has "In prototype: Yes". The ids are `loading`, `empty`, `no-results`, `error`, `no-access` and `saving`.

```
function Menu_orders() {
  const sc = useScenario();
  const rows = sc === 'empty' ? [] : ORDERS_FIRST;
  if (sc === 'loading') return <OrdersSkeleton />;
  if (sc === 'error') return <OrdersLoadFailed />;
  ...
}
```

- Use the empty, loading and error parts of the adapter. `components.md` names them.
- A state that the code does not handle shows the default screen. `check-design.mjs` makes a PNG of each state,
  so a state that you forgot looks the same as the default.
- Mark a state "In prototype: Yes" in the spec only when the code handles it.
- The state is not saved in the spec. The address keeps it as `#state=empty`, for a screenshot.
- `saving` usually belongs to a dialog: show the save button busy and disabled.

## Flows

A flow plays one criterion in the prototype. The page shows a Play button and the numbered steps under the criterion.
Play draws a box over each target, then clicks, types or checks the text. `check-flows.mjs` plays every flow in headless Edge
and reports PASS or FAIL for each criterion. A flow is also the first draft of a Storybook `play` test.

```
src/flows.json
{
  "orders-2.2": [
    { "say": "Click Create order", "click": "Create order" },
    { "say": "Click Create with no customer", "click": "Create" },
    { "say": "The dialog asks for the customer", "see": "Enter the customer" }
  ]
}
```

| Step | What it does |
|---|---|
| `{ "click": "<label>" }` | Clicks the button, tab, link, menu item or column header with this exact text |
| `{ "type": "<field label>", "value": "<text>" }` | Types into the field with this label or placeholder |
| `{ "choose": "<field label>", "option": "<text>" }` | Opens the select with this label and picks the option. Works for a design system select and a native one |
| `{ "see": "<text>" }` | Waits for text that contains this |
| `{ "gone": "<text>" }` | Waits until no text contains this |
| `{ "state": "<data-state>" }` | Switches the State select |
| `{ "reveal": <k> }`, `{ "home": true }` | Runs a reveal step, or goes back to the first view |

- Each step has `say`: the words that the person sees while it plays. Plain words.
- How a flow finds a target. A label matches the whole visible text of an element, its `aria-label` or its placeholder.
  Case and extra spaces do not count. When two elements match, a click picks in this order.
  First a match in an open dialog or menu. Then a match in the area of the function. Then a control before plain text.
  Then the first in page order.
- A label can be on the page twice, such as a menu item and a heading. Then give the control an `aria-label`: "Book Wattle".
- `see` and `gone` look for text that contains the phrase, anywhere in the prototype.
- The key is the id of a criterion of the spec. `check-consistency.js` fails an unknown id or an unknown step.
- Each flow starts from a fresh prototype: the page mounts it again, on the screen of the criterion, in the default state.
  So no flow can change the result of the next one. A flow sets up what it needs with its first steps.
- Check something that only the result shows. A tab label is always there, so `gone` on it never passes.
- Write flows for screen-test criteria only. An `e2e` criterion needs the real backend, and a `manual` one needs a person.
- A Storybook criterion that clicks and text cannot show gets a reason instead of a flow: `"orders-1.1": { "skip": "It checks the order of the rows" }`.
  When the page has flows, `check-consistency.js` warns about each Storybook criterion that has neither. So no line is left unexplained.

## Reveal steps

The function bar above the prototype lists every function of the screen. Three things bring a number into view.
A click on its chip. A click on its function card in the Spec tab. The keys `1` to `9`, `[` and `]`.
The page scrolls to the badge. When no badge shows, it runs the reveal step first. A number that shows only after a click needs a step.

```
function Menu_runs() {
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [dec, setDec] = useState<Decision | null>(null);
  const firstWaiting = runs.find((r) => r.status === 'waiting') || runs[0];
  useReveal({
    home: () => { setDec(null); setView('list'); },        // back to the first view
    2: () => { setDec(null); openRun(runs[0]); },          // function 2 is on the detail page
    3: () => { setDec(null); openRun(firstWaiting); },     // Approve needs a run that waits
  });
  ...
}
```

- Call `useReveal` once in each `Menu_<id>`, at the top, with the other hooks. Never inside a condition.
- A step sets the whole state that its function needs. Close what another step opened.
- `home` goes back to the first view. The page uses it for each function that has no step of its own.
- A dialog or a drawer function has its badge inside the dialog or the drawer. Put `<Num data-k="3" inline />` in its title.
  A `Numbered` around a closed dialog marks nothing, and the reach check does not count it.
- The chip of each function shows where its number is. Solid: in view. A ring: scrolled out.
  Dashed: a step brings it. Grey: the page cannot find it.

## Taste rules for the prototype

Read the Prototype rows of `references/ui-review.md` before you write the code, not only at the end.
Real components stop most visual faults. The faults that get through are in content, states and layout.

## Take the code to a feature

The JSX of a menu function is the JSX that a feature of the product uses.
Tell the developer these steps at delivery.

1. Open the Build tab of the page. `Copy code` gives the menu functions and their parts,
   with the import lines at the top. Check the import lines.
2. Without the page, copy the menu functions from `src/proto.tsx`. Then type `protoImports()` in the
   browser console of the page for the import lines.
3. Remove `Numbered` and `Num`. Keep their children.
4. Replace the `useScenario()` branches with the real loading, empty and error states of the data hooks.
5. Replace the mock data and the state with the data hooks and the form library of the product.
6. Replace `useMenu` with the routes of the product.
7. Name the criteria IDs of the Build tab in the tests (`orders-2.1`).

The `components.md` of the adapter names the imports that `protoImports()` does not give, such as icons.

## Where to read more

- The components, the forms that work and the traps: `adapters/<adapter>/components.md`.
- To take a screen that exists into a prototype: `references/cases.md`, Case E.
