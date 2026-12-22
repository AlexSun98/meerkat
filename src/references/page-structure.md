# Page structure: the layout, the spec markup and the page shell

Use this file when you write `src/spec.html`, or when you need to know what the shell does with it.
A new spec starts from `shell/skeleton-spec.html`. `build-offline.js` builds `adapters/<adapter>/template.html` from `shell/` and `core/`.
You never edit `index.html` by hand. You write `src/proto.tsx` and `src/spec.html`, then run `assemble.js`.

| You need | Read |
|---|---|
| The prototype code: TSX, `Numbered`, `Num`, `useMenu`, `useScenario` | `references/prototype-code.md` |
| What each layer and part holds, who fills it, the criteria rules | `references/prd-template.md` |
| Merge a review, change by chat, Markdown, take over a page | `references/cases.md` |
| Build tools, storage and `file://` facts, traps | `references/build-and-traps.md` |

## Layout

The prototype gets the free width. The spec is a side panel on the right.

```text
<body data-module="Orders admin" data-active-menu="orders" data-spec="shown" data-badges="on" data-width="full" data-scenario="default">
<div id="deliverBanner" data-chrome>...</div>
<header id="topBar" data-chrome>...</header>
<div id="firstTip" data-chrome hidden>...</div>
<div id="pageRoot">
  <div id="protoWrap"><div id="fnBar" data-chrome></div><div id="app"></div></div>
  <div id="panelResizer" data-chrome role="separator"></div>
  <aside id="specAside" data-chrome data-tab="decide">
    <div id="panelRail">...</div>
    <div id="panelHead"><div id="panelTabs" role="tablist">Decide (n) | Product | Spec | Build | Test</div>...</div>
    <div id="specNav"></div>
    <div id="needBar" hidden></div>
    <div id="decidePane"></div>
    <div id="specBody" role="tabpanel" aria-labelledby="tabSpec">
      ... the content of src/spec.html ...
    </div><!-- /specBody -->
    <div id="buildPane"></div>
    <div id="testPane"></div>
    <div id="panelFooter"><span id="saveStatus" aria-live="polite"></span><button id="authorBtn"></button></div>
  </aside>
</div>
<div id="exportToast" data-chrome hidden>...</div>
<div id="exportChoice" data-chrome hidden>...</div>
<div id="shareMenu" data-chrome hidden>...</div>
<div id="helpPop" data-chrome hidden>...</div>
<div id="badgeTip" data-chrome hidden></div>
<div id="fieldTools" data-chrome hidden>...</div>
<div id="editBar" data-chrome hidden>...</div>
<div id="pageToast" data-chrome hidden></div>
<div id="dialogHost" data-chrome></div>
<script type="text/x-template" id="protoTpl">...</script>
```

| Part | What it does |
|---|---|
| `#topBar` | One row. The system name, the status chip, the screen switch `#screenNav`, then `Badges`, width presets `1280 / 1440 / Full`, the `State` select, `?` and `Share` |
| `#screenNav` | Every screen, when there are two or more. A house marks the start screen, an orange count what needs a person. It folds to a list when there is no room. A click on the current screen runs the `home` step of `useReveal` |
| `#firstTip` | One line under the top bar. It closes with one click. The page remembers that in localStorage |
| `#protoWrap` | Takes the free width. It centres `#app` at the width preset and scrolls when the window is narrower |
| `#app` | React owns it. Put no static markup in it |
| `.proto-frame` | The fixed box of the prototype. Its height is `--mk-frame-h`, which the shell sets from the height of `#protoWrap` |
| `#panelResizer` | Drag to resize the panel (360 px to half the window). Double click: back to 480 px. Arrow keys work too |
| `#specAside` | The panel, 480 px by default. Collapsed (`data-spec="hidden"`) it is a 48 px rail with the open count |
| `#decidePane`, `#buildPane`, `#testPane` | Made from the spec on each change. Not saved |
| `#specBody` | The spec. Only this part is saved, exported and merged |
| `#panelFooter` | "Saved in this browser 10:42" in an `aria-live` region, and the name of the reviewer |
| `#dialogHost` | The in-page dialogs. The page has no `prompt()`, `confirm()` or `alert()` |

The attributes of `<body>`:

| Attribute | Value | Who reads it |
|---|---|---|
| `data-module` | The system name, the same as `data-label` of the product layer | The top bar, the file names of the exports, `assemble.js` |
| `data-active-menu` | The `data-screen` of the screen that shows | The boot script, `showMenuPane` |
| `data-spec` | `shown` or `hidden` (the 48 px rail) | The panel CSS |
| `data-badges` | `on` or `off`. Off hides every badge, for clean screenshots | The badge CSS |
| `data-width` | `full`, `1280` or `1440` | The width of `#app` |
| `data-scenario` | `default` or a `data-state` value | `useScenario()`. A script can set it, and the prototype follows |
| `data-lock` | `deliver`, in a handoff copy only | The shell: no edits, no review actions |

## The spec markup

`#specBody` holds one product layer and one screen layer for each screen. Each layer is an `<article>`.
A part is an element with `data-part`. The markup never depends on heading text.

```text
<article data-layer="product" data-label="Orders admin" data-status="Draft">
  <section data-part="problem"><h3>Problem</h3><div data-edit>...</div></section>
  <section data-part="users"><h3>Users and roles</h3><table>...</table></section>
  <section data-part="goals"><h3>Goals and non-goals</h3><table>...</table></section>
  <section data-part="metrics"><h3>Success metrics (optional)</h3><div data-edit data-optional>...</div></section>   (optional)
  <section data-part="journeys"><h3>Key journeys</h3><ol><li data-edit>...</li></ol></section>   (2+ screens)
  <section data-part="data"><h3>Data and integrations</h3><table>...</table></section>           (optional)
  <section data-part="quality"><h3>Quality</h3><table>...</table></section>
  <section data-part="questions"><h3>Open questions</h3><ul><li data-q="..." data-edit></li></ul></section>
  <section data-part="changelog"><h3>Change log</h3><table>...</table></section>
  <aside data-part="comments" hidden></aside>
</article>

<article data-layer="screen" data-screen="orders" data-label="Orders">
  <section data-part="where"><h3>Where</h3><div data-edit>...</div></section>
  <section data-part="purpose"><h3>Purpose</h3><div data-edit>...</div></section>
  <section data-part="access"><h3>Who can open</h3><div data-edit data-suggest="..." data-basis="..."></div></section>
  <section data-part="states"><h3>Screen states</h3><table>...</table></section>
  <section data-part="flow"><h3>Status flow</h3><table>...</table></section>                     (optional)
  <section data-part="questions"><h3>Open questions</h3><ul>...</ul></section>                  (optional)
  <section data-part="functions"><h3>Functions</h3>
    <section data-layer="function" data-k="2" data-type="form-create">...</section>
  </section>
  <section data-part="build-notes"><h3>Build notes</h3><div class="lock">...</div></section>       (optional)
  <aside data-part="comments" hidden></aside>
</article>
```

- The product layer: `data-label` is the system name, `data-status` is the status chip (`Draft`, `In review` or `Approved`).
  The Product tab shows it, next to the Spec tab. It has no badges and no functions.
- When the project has a `requirements.md`, the product layer has `data-source="requirements.md"`. The parts problem, users, goals,
  metrics, data and quality then hold one link each, as `<div class="lock"><a href="...">...</a></div>`.
- `data-screen` is the screen id: letters and digits only. The prototype code of the screen is `Menu_<screen id>`.
- The panel shows the layer of the active screen. The shell hides the other layers with a style rule.
- The Build notes part is folded in the panel. Put engineering facts there, not above the purpose.
- The shell adds a missing `aside[data-part=comments]`.

### Tables

```text
<table>
  <thead><tr><th data-col="state" data-lock>State</th><th data-col="in-prototype" data-lock>In prototype</th><th data-col="when-it-happens">When it happens</th><th data-col="what-shows">What shows</th></tr></thead>
  <tbody>
    <tr data-state="empty"><td class="lock">Empty</td><td class="lock">Yes</td><td data-edit>No orders exist</td><td data-edit>An empty state with the button Create order</td></tr>
  </tbody>
</table>
```

- Each `<th>` has `data-col`, a slug of its label. A locked column also has `data-lock`. The shell draws a lock or pencil icon.
- A locked cell is `<td class="lock">`. An editable cell is `<td data-edit>`.
- The first cell of a row is its key. The Screen states rows also have `data-state`: `loading`, `empty`, `no-results`, `error`, `no-access`, `saving`.
- A row with `Yes` in its In prototype cell is an option of the `State` select. The prototype handles it with `useScenario()`.
- The columns and the fixed rows of each table are in the skeleton. `references/prd-template.md` lists them.

### A function

```text
<section data-layer="function" data-k="2" data-type="form-create">
  <h4 data-part="name">Create order</h4>
  <div data-part="priority" data-edit data-suggest="P0" data-basis="..."></div>
  <div data-part="who" data-edit data-suggest="Sales staff" data-basis="..."></div>
  <div data-part="which-data" data-edit data-optional></div>
  <div data-part="components" class="lock">Button, Dialog, TextField</div>
  <div data-part="interaction" data-edit>...</div>
  <table data-part="fields">...</table>
  <div data-part="calculations" data-edit>...</div>                                            (when computed)
  <div data-part="notes" data-edit data-optional></div>                                         (optional)
  <ol data-part="criteria">
    <li data-ac="orders-2.1" data-path="happy" data-level="e2e" data-journey="1" data-edit>Given ..., when ..., then ...</li>
    <li data-ac="orders-2.2" data-edit data-suggest="Given ..." data-basis="Common rule, not in the requirement"></li>
  </ol>
  <ul data-part="questions"><li data-q="Can one customer have two drafts?" data-edit data-suggest="No" data-basis="..."></li></ul>
</section>
```

- `data-k` is a plain number, the badge number: `2`, never a circled digit.
- `data-type` is `list`, `form-create`, `form-edit`, `detail`, `chart` or `other`.
- The table part by type: `list` has `columns`, `form-create` and `form-edit` have `fields`, `detail` has `shown`, `chart` has `calculations`.
- A criterion may have `data-level`: `story`, `e2e` or `manual`. With no attribute it is `story`.
  An `e2e` line has `data-journey`: the number of the key journey it proves, or `server`. `references/prd-template.md` says when.
- No `onclick` on a function. The shell binds the clicks.
- The panel shows each function as one line ("2 open, 1 comment") until a person opens it.

## Stable ids

`assemble.js` writes a `data-id` on each value, question, function and note. An id never changes after that.

| Element | Id |
|---|---|
| A product part value | `product.<part>`, or `product.<part>.<rowkey>.<col>` in a table |
| A screen part value | `<screen>.<part>`, or `<screen>.<part>.<rowkey>.<col>` |
| A function | `<screen>.f<k>` |
| A function part value | `<screen>.f<k>.<part>`, or `<screen>.f<k>.<part>.<rowkey>.<col>` |
| A criterion | `ac:<data-ac>` |
| A question | `<owner>.q<n>`, where the owner is `product`, the screen or the function |
| A note section, a comment | `<screen>.n<n>`, `c-<epoch>-<author slug>` |

`rowkey` and `col` are slugs. A repeated rowkey gets `-2`, `-3`.
The shell reads `data-id` as it is. It makes an id only for a new note section and a new comment.
An element with no `data-id` still works in the page. The review text leaves it out. Run `assemble.js` to add the ids.

## Open points

| Markup | Decide tab | Spec tab |
|---|---|---|
| `<td data-edit data-suggest="X" data-basis="B"></td>` | A full question from the column and the row ("Who can use "Create order"?"), X, B, and Accept, Change, Ask | An "AI" chip, or "Needs you" with `data-ask`, then X. In a table cell the basis is a tooltip; elsewhere it is a small line |
| `<td data-edit></td>` | "No suggestion. Please answer", with a text box | "Needs you" and "Click to fill in" |
| `<li data-edit data-q="..." ...></li>` | The question, the suggestion, the basis, then the example and the facts of `data-example` and `data-evidence` | The question, then the answer and the basis. No proof |
| `<td data-edit data-optional></td>` | Not listed | "Optional" |
| An element with `data-user-edited` | In the "Decided" fold, with `data-by` and `data-at` | Normal text. Hover shows "Edited by Ana" |

- Base a suggestion on the requirement, the prototype or the source. With no basis, write no `data-suggest`.
- Never write a suggestion as the text of the element. Text reads as a decision.
- Accept writes the suggestion as the text, sets `data-user-edited="1"`, `data-by`, `data-at`, and removes `data-suggest`. With a proof, `data-ai-answer` keeps the suggestion.
- Never overwrite an element with `data-user-edited`. Put `data-agent-edited="1"` on each element that you change by chat.
- The Decide tab has "Needs you" first (blanks, questions, suggestions with `data-ask`), grouped by function, with "Screen" and "Product".
  Below it, folded, "AI assumptions" with Accept all. The items have the numbers 1, 2, 3 and the name of their function.
  All counts are Needs you. The tab, the rail and the screen switch count the screen plus the product.
- A click on a question goes to its place in the spec. A pink box marks the place for 6 seconds. The tab also lists open questions and change requests.
  At the end, "Decided" lists what a person decided. It also lists each question that you answered by chat. Both have a green "Show the proof" button.
  A question that you answered has the mark "Decided by the AI".
  Answer a question by chat only when the person asks you to decide it.
- An orange "!" marks what needs a person: cards, folded sections, values, badges. The Product and Spec tabs have a bar with Previous and Next. It goes through the items in the order of the Decide tab.
- Each "Done when" line has a tag for where its test runs: Storybook (no `data-level`, or `story`), E2E or Person.
  The card label shows the totals.
- A state that the State select shows gets a pill at the top: "Showing the state: Saving" and "Back to Default".
  Esc does the same. A state can hold a dialog or a drawer open, and its cover can hide the State select.

## What a person does in the page

| Action | Where | What the shell writes in `#specBody` |
|---|---|---|
| Accept a suggestion | Decide: `Accept`, or the key A | The text, `data-user-edited`, `data-by`, `data-at`. Removes `data-suggest` |
| Change or answer | Decide: `Change`. Spec: click an open field, or the pencil, or double click, then Save | The same marks, with the text of the person |
| Ask or comment | Decide: `Ask`. Spec: `Comment` on an open function | A comment in `aside[data-part=comments]` of the layer |
| Looks right | Spec: `Looks right` on an open function | `data-review="ok"`, `data-review-by`, `data-review-at` on the function section |
| Add a note section | Spec: `Add a note section` at the end of the screen | A note section, see below |
| Resolve a comment | Decide or Spec: `Mark resolved` | `data-resolved="1"` on the comment |

Editing one field: the field becomes editable text with Save and Cancel under it. In a one-line field Enter saves. In a multi-line field (a part value, the text of a note section) Ctrl+Enter saves. Esc cancels. Paste gives plain text.
The name of the person is asked once, in a page dialog, and kept in localStorage (`meerkat:author`).

A comment:

```text
<aside data-part="comments" hidden>
  <div class="comment" data-id="c-1733041200-ana" data-on="orders.f2" data-type="question" data-by="Ana" data-at="2026-12-01T10:42:00Z">Is the reference unique?</div>
</aside>
```

`data-on` is the `data-id` of a value or of a function. `data-type` is `question`, `change` or `note`.

A note section. The shell writes it before the comments, with n = the highest note number of the screen plus 1:

```text
<section data-part="note" data-id="orders.n1" data-by="Ana" data-at="...">
  <h3 data-edit>Rollout note</h3>
  <div data-edit>Pilot with two branches first</div>
</section>
```

## Badges

- `<Numbered data-k="2" side="left">` puts a badge beside its child, outside its box. `side` is `right` (default), `left` or `top`.
- A badge that would be clipped at the edge of its scroll box moves to the other side.
- `<Num data-k="3" inline />` is a badge in a line of text, such as a row menu item.
- A badge is a `<button class="mk-badge">` with `aria-label="Function 2, Create order. Show in spec"`.
- It has an orange "!" when the function has an open point. Hover or focus shows the name and the open count.
- A click shows the Spec tab and opens function 2. The function and the prototype element get an outline for 600 ms.

## Saving, the review text and exports

| Key in localStorage | Value |
|---|---|
| `PROTO_KEY` | The clean inner HTML of `#specBody` |
| `PROTO_KEY + ':log'` | The review actions of this browser (accept, set, answer, comment, ok, section, resolve) |
| `PROTO_KEY + ':sent'` | A hash of the review lines at the last copy or download |
| `PROTO_KEY + ':hidden'`, `':at'`, `':base'` | The panel state, the time of the last save, the spec of the file |
| `PROTO_KEY + ':carried'`, `':carry'` | The old copies that this page took over, and the choices that wait for the person |
| `meerkat:author`, `meerkat:panel-w`, `meerkat:width`, `meerkat:badges`, `meerkat:tab`, `meerkat:tip-closed` | Settings of this browser |

- Keep the line `var PROTO_KEY = "...";`. `assemble.js` sets it to a hash of the spec, so a new spec gets a new key.
  At its first load the new page takes over the decisions under the old keys. Where you changed the same element, Decide asks the person.
- A saved copy wins over the spec of the file at load. A handoff copy (`data-lock="deliver"`) never loads a saved copy.
- The shell saves `#specBody` without its own parts. The file and the saved copy never have them:
  - Elements with `data-ui` are removed. The lock and pencil icons of the table headers are such elements.
  - The attributes `data-ui-*`, `tabindex`, `contenteditable` and `spellcheck` are removed.
- A script that reads the live DOM must ignore these parts.

The Share menu:

| Item | What it does |
|---|---|
| Copy review for the agent | Copies the review text |
| Download review file (.txt) | The same text as `<module>-review-<YYYYMMDD-HHMMSS>.txt` |
| Download editable copy (.html) | `<module>-prototype-<stamp>.html`: the page with the clean spec |
| Download handoff copy (.html) | `<module>-handoff-<stamp>.html` with `data-lock="deliver"`. With open points, the page asks first, and the banner shows the count |
| Copy spec as Markdown | The product layer, the screens roll-up and every screen |

The review text lists every action of this browser that is not already in the file. It reads the marks in the DOM,
so it works after a reload. It uses the log only to tell an accept from a typed value.

The form of the text and its actions are in `references/cases.md`, Case B.
The page warns before it closes when review actions were not copied or downloaded.
The core makes the review lines, and the page and `merge-review.js` use the same code.

What an export does, on a clone of the page:

1. It empties `#app` and removes the style tags that the prototype added.
2. It removes each direct child of `<body>` that is not a script, `#pageRoot` or a `data-chrome` element.
3. It writes the clean spec into `#specBody`, empties the Decide, Build and Test panes, and hides the overlays.
4. A handoff copy also gets `data-lock="deliver"` and the open count in `#deliverOpen`.

## The Build tab (for developers)

For the active screen: `Copy code`, `Copy all criteria`, `Copy screen as Markdown`.
`Copy code` gives the `Menu_<id>` function, its `Menu_<id>_*` parts and the top-level names they use.
The import lines of `protoImports()` come first.
For each function: "Built with", "Blocked by n open decisions", the count of its checks, `Copy criteria`, `Copy as Markdown`.

## The Test tab (where each check runs)

The tab goes from short to detailed. A person opens only what they need.

1. How we test: Storybook for UI interactions, E2E for the key journeys, a person for the rest.
2. The test plan: one row for each screen, with its counts. The rules fold to one line when all pass, and stay open when one fails.
3. The key journeys: the steps of each one and the E2E checks that prove it. A journey with no check is open. Then the server rules.
4. The checks of the active screen: one folded row for each function, with its counts.
   Open it to see each check by path, with Play, a skip reason, E2E or a person.

The Product tab has the Paths table (happy, error, edge for each function). "Done when" in a card shows its lines grouped by path,
each as three rows: Given, When, Then. The rows are drawn. The spec keeps one sentence.

## Global functions

| Function | Who calls it | What it does |
|---|---|---|
| `window.showMenuPane(m)` | `useMenu`, and the shell | Sets `data-active-menu`, shows screen `m`, fills the State select |
| `window.flashAll(k)`, `window.flashAllNoScroll(k)` | A badge | Opens function `k` in the Spec tab and outlines both sides |
| `window.setSpecHidden(hidden, persist)`, `window.toggleSpec()` | The panel buttons | Collapses or opens the panel |
| `window.toast(msg)` | The shell | A short message of the shell |
| `window.meerkatBadgeInfo(k)` | `Num` | The name and the open count of function `k` |
| `window.meerkatScenario()`, `window.meerkatOnScenario(fn)` | `useScenario` | The current scenario, and a listener |
| `window.meerkatSwitchMenu(m)` | The shell | Set by `useMenu`. Switches the screen of the prototype |
| `window.protoImports(text?)` | A developer, the Build tab | The import lines for the whole code, or for a part of it |
| `window.protoFail` | The boot script | The red error box |
| `window.Meerkat` | A script or a developer | `reviewText()`, `reviewLines()`, `openPoints()`, `markdown()`, `menuCode(m)`, `setTab(t)`, `setScenario(s)`, `goTo(id)`, `reveal(k)`, `whereIs(k)`, `reachAll(screen)` |

The function bar (`#fnBar`, at the top of `#protoWrap`) lists the functions of the active screen.
These call `reveal(k)`: a chip, a function card in the Spec tab, and the keys `1` to `9`, `[` and `]`.
The keys work outside the prototype and outside a field. `reveal(k)` scrolls to the number and outlines it.
When no number shows, it runs the `useReveal()` step of the prototype first.

Wiring in the Spec tab. A Columns, Fields or "What it shows" row label boxes its column or field in the prototype; a click goes there.
A Screen states row switches the prototype to that state. "Built with" links to the design system docs (`docsPage` in `adapter.json`).
Flows (`src/flows.json`, in the page as `#meerkatFlows`): `Meerkat.play(id)`, `Meerkat.playAll()`, and `check-flows.mjs` for all.
`whereIs(k)` gives `here`, `off`, `step` or `none`. `reachAll(screen)` reveals each function in turn; `check-design.mjs` runs it.

Scenarios: the State select lists `Default` and the Screen states rows of the active screen with In prototype = Yes.
The hash `#state=<id>` wins over `data-scenario` on `<body>` at load. A change of either one re-renders the prototype.

## What the scripts read

The scripts and the shell find each part by `data-layer` and `data-part`, never by heading text.
They read the spec through the core (`core/spec-core.js`), so they all see the same model.

| Markup | Read by | For |
|---|---|---|
| `<div id="specBody"` ... `</div><!-- /specBody -->` | `assemble.js`, the other scripts | The spec. `assemble.js` replaces what is between the open tag and the marker |
| `<script type="text/x-template" id="protoTpl">` | `assemble.js`, `check-consistency.js` | The prototype code |
| `var PROTO_KEY = "..."` | `assemble.js`, `merge-review.js` | The key |
| `data-module` on `<body>` | `assemble.js` | The system name |
| `article[data-layer]`, `[data-screen]`, `[data-label]`, `section[data-layer=function][data-k][data-type]` | The core | Layers, screens and functions |
| `[data-part]`, `th[data-col]`, `th[data-lock]`, `td.lock` | The core | Parts, table columns and locks |
| `[data-edit]`, `[data-suggest]`, `[data-basis]`, `[data-evidence]`, `[data-example]`, `[data-optional]`, `[data-q]`, `[data-ac]`, `[data-level]` | The core | Values, open points and criteria levels |
| `tr[data-state]` in the states part | The core, `check-design.mjs`, the shell | The scenarios |
| `data-id` | `merge-review.js` | The target of each review line |
| `aside[data-part=comments] > .comment`, `[data-review]`, `section[data-part=note]` | `merge-review.js` | Reviewer marks |
| `<style id="chromeBase">` before Tailwind | `check-consistency.js` | The shell styles |

## Parts an agent must not change

You write `src/spec.html` and `src/proto.tsx`. Leave the rest of the page as the skeleton has it.

| Do not change | Reason |
|---|---|
| `data-layer`, `data-part`, `data-col` and `data-lock` values | The core finds each part and column by them |
| `<style id="chromeBase">` before Tailwind | It holds every shell style and colour (CSS variables on `:root`) |
| `data-chrome` on each shell element | The export keeps a direct child of `<body>` only when it has it. The base styles select by it |
| The ids of the layout above | The CSS and the shell script use them |
| The open tag of `#specBody`, the marker `<!-- /specBody -->`, the open tag of `#protoTpl` | The scripts find the parts by them |
| The class prefix `mk-` | The shell uses only `mk-` classes, so a design system or the Tailwind compiler of an adapter does not touch them |
| Attributes that start with `data-ui` | The shell adds and removes them at run time |
| `.proto-frame` and `#protoError` | The frame and the error box of the prototype |

## Code layers

One spec core serves the page and every Node script. There is no second parser of the spec.

| Folder | What it holds |
|---|---|
| `core/` | `tree.js`: the tree interface and its adapter over a browser DOM. `spec-core.js`: the spec model, ids, open points, criteria, roll-ups, Markdown, review lines, consistency rules |
| `shell/` | `shell.html` (the page skeleton), `shell.css` (tokens and every `mk-` style), `skeleton-spec.html` (the empty spec), and `js/`: `store.js`, `view.js`, `act.js`, `io.js`, `boot.js` |
| `scripts/` | `build-offline.js`, `assemble.js`, `check-consistency.js`, `edit-spec.js`, `merge-review.js`, `check-design.mjs`, and `lib/`: the Node HTML parser and its tree adapter, Node-only helpers |

- `core/*.js` is plain ES2017 in a UMD wrapper: `require()` in Node, the global `MeerkatCore` in the page. It uses no DOM and no Node API.
- The shell reads and writes the spec only through the core and the DOM tree adapter.
- Calls go one way: `boot` may call all. `act` and `io` call `view` and `store`. `view` calls `core` and `store`. `store` calls `core`. `core` calls nothing.

## Known limits

- Dialogs and drawers of a design system portal to `<body>` and can cover the panel.
- Chromium only. The editable field uses `contenteditable="plaintext-only"`.
- The Copy code extraction reads top-level declarations that start at the first column. A name defined inside a
  function of another screen is not found.
