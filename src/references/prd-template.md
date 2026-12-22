# The spec template

Use this file when you write `src/spec.html`. It says what each part of the spec holds and who fills it.
The exact markup is in `references/page-structure.md`. A new page starts from `shell/skeleton-spec.html`.

## One fact, one layer

The spec has four layers. Each layer answers one question.

| Layer | Answers | Holds | Never holds |
|---|---|---|---|
| Product | Why and for whom | Problem, users and roles, goals and non-goals, success metrics, journeys, data and integrations, quality, product questions, change log | Screen or function facts. The list of screens |
| Screen | Where and in which state | Where, purpose, who can open it, screen states, status flow, screen questions, build notes | The priority or the roles of one function |
| Function | What one numbered part does | Priority, who can do it, which data, components, interaction, the table of its type, calculations, notes, function questions | Product goals |
| Criteria | How we know it works | Given/When/Then lines with stable ids, inside their function | Anything that is not testable |

The rule: one fact lives in one layer. An upper layer never repeats a lower layer.
A roll-up is made by code from the layers. You never type a roll-up, and the spec never stores one.

| Roll-up | Made from | Shown in |
|---|---|---|
| Screens table | The label and purpose of each screen, the names and priorities of its functions | The Product tab, the Markdown |
| Open points | Every layer | The Decide tab, the rail count, the badges |
| Criteria list | The criteria | The Build tab, `edit-spec.js --to-md` |
| Role check | The product roles against "Who can open" and "Who can do it" | `check-consistency.js`, as a WARN |

So do not write a table of screens, a table of function access, or a list of all criteria.
When a fact seems to belong in two places, put it in the lower layer. The code shows it in the upper one.

## Review the requirement first

Most requirements leave things out. Find the gaps yourself, so that the person only decides. Do this before `plan.md`.

1. Read every source that you can reach: the requirement, its comments and pictures, the code, the project documents.
2. Look for these five faults.

| Fault | Question to ask |
|---|---|
| Gap | What does a person do next that no line describes? What happens at zero, at the limit, on a failure? |
| Conflict | Do two lines, a line and a picture, or a line and the code say different things? |
| Unstated rule | Which formula, order, role or law does a line take for granted? |
| Side effect | Which existing data, users or screens change on the release day? |
| Not testable | Which line has a word such as "fast" or "easy", with no number? |

3. Answer each one yourself from the sources. For a law, a tax or a standard, read the official page. Do not use your memory.
4. Sort each answer.

| Your answer | Write it as | Proof |
|---|---|---|
| Sure: a source says it, or it is the normal way and cheap to change | An AI assumption: `data-suggest` and a one-line `data-basis` | None. Keep it short |
| Costly when wrong, or two answers are possible | A question or `data-ask`: it shows in Needs you | Yes. See "Proof" |
| No answer in any source, and no good guess | A question with no suggestion | None. Say in `data-q` what you need |

## Write for a tired reader

A product manager reads this at 4 PM. Write so that one pass is enough.

- Short sentences. One idea in each. Under 20 words where you can.
- Everyday words. Say "the list", not "the data grid". Say "shows", not "renders".
- "How it works" (the `interaction` part) is steps: one step on each line, in the order a person does them.
  Do not type the step numbers. The page numbers the steps.
  A plain new line in `src/spec.html` is only a space, and the page then makes one step of each sentence.
  For a step of two sentences, part the steps with `<br>`.
- Name a button or a field with the exact text that the prototype shows.
- No words that sell: no "seamless", "robust" or "intuitive".

The page shows the plain labels "How it works", "Built with", "Data they see" and "Done when".
The Markdown for developers keeps the part names of this file.

## Who fills each part

| Mark | Meaning | What you write |
|---|---|---|
| Locked | Tied to the prototype. It changes only with the prototype | The text. Class `lock`, no `data-edit` |
| Agent draft | Editable text from the requirement or from the prototype behaviour | The text, in a `data-edit` element |
| Suggest | A human decision | An empty `data-edit` element, with your value in `data-suggest` and the reason in `data-basis` |
| Human | Only a person can know it | An empty `data-edit` element. The page shows "Click to fill in" and lists it in the Decide tab |

- Write a suggestion only when you have a basis: the requirement, the prototype or the source of the screen.
- With no basis, leave the element empty. Do not invent a value to fill it.
- An element that may stay empty gets `data-optional`. It is not an open point.
- Good `data-basis` values: "From the requirement, line 4", "The prototype does this", "From the source route".

## The product layer

One per file, with the label "Product". It has no prototype screen, no badges and no functions.
The Product tab shows it, with the screens table, which is a roll-up.

| Part | Heading | Content | Required | Who |
|---|---|---|---|---|
| `problem` | Problem | Who has the problem, what it costs today, why now. 3 to 6 lines | Yes | Agent draft, the person confirms |
| `users` | Users and roles | Table. These roles are the only names that "Who can open" and "Who can do it" use | Yes | Agent draft, the person confirms |
| `goals` | Goals and non-goals | Table with two fixed rows. A non-goal names a thing that a reader could expect and will not get | Yes | Agent draft. A new non-goal is a suggestion |
| `metrics` | Success metrics (optional) | One suggested action for the product owner, for reference: what to count, before and after the release. Write it as text in one `data-edit data-optional` element. No question, no blank, no `data-suggest`, no target | Optional | You write. Success metrics are the job of the product owner, so never ask the reader to fill them in |
| `journeys` | Key journeys | One `li` for each journey, written as "Title: 1. Orders 2: create an order. 2. Orders 1: find it." Each step names a screen and a function number. The page shows each journey as a card, with a chip that goes to each function. How to pick them: "Key journeys" below | With 2 or more screens | Agent draft, the person confirms |
| `data` | Data and integrations | Table. No storage design | Optional | Agent draft, suggest for unknowns |
| `quality` | Quality | Table with fixed rows | Yes. A row may say "Product default" | Suggest |
| `questions` | Open questions | Product-wide questions only. Screen and function questions stay in their layers | Yes | You write, the person answers |
| `changelog` | Change log | One row for each delivered copy | Yes | You write on each delivery |

| Table | Locked columns | Editable columns |
|---|---|---|
| Users and roles | Role | What they do here, Notes (optional) |
| Goals and non-goals | Kind (rows: Goals, Non-goals) | Statement |
| Data and integrations | Entity or system, Used by (screens) | Source (this product, another system, a file), Notes |
| Quality | Area | Requirement, How it is checked. Rows: Performance, Browsers and devices, Accessibility, Security and privacy, Audit, Locale and formats |
| Change log | Version, Date, Author, What changed | none |

Not in the page: the launch plan, rollout, data migration, rollback, risks, go-to-market. The problem part may link to them.

When the project has a `requirements.md`, it holds most of the product layer. The layer then has `data-source="requirements.md"`.
The parts problem, users, goals, metrics, data and quality each hold one link to their section of `requirements.md`.
You write only journeys, questions and the change log.

## The screen layer (one per screen)

| Part | Heading | Content | Required | Who |
|---|---|---|---|---|
| `where` | Where | Where the screen sits in the navigation, and how a user gets there | Yes | Agent draft |
| `purpose` | Purpose | One or two sentences: the job this screen does for its users | Yes | Agent draft |
| `access` | Who can open | The roles of the product layer that can open this screen | Yes | Suggest |
| `states` | Screen states | Table with six fixed rows | Yes | See below |
| `flow` | Status flow | Table. Only when the data has a status | Optional | See below |
| `questions` | Open questions | Screen questions that no function owns. One line each | Optional | You write, the person answers |
| `functions` | Functions | The function layer of this screen | Yes | See below |
| `build-notes` | Build notes | Engineering facts that a business reader does not need first, such as a source route. Folded in the panel | Optional | Locked |

| Table | Locked columns | Editable columns |
|---|---|---|
| Screen states | State, In prototype (Yes or No) | When it happens (agent draft), What shows (agent draft when in the prototype, else suggest) |
| Status flow | From, Action (function number and name), To | Who can do it (suggest), Condition (suggest), Notes (optional) |

- The Screen states rows are Loading, Empty, No results, Load failed, No access, Saving.
  Keep every row. When a state cannot happen on this screen, set In prototype to No, and write "Cannot happen:" and the reason
  in When it happens. For example: "Cannot happen: the list has no search and no filter".
- A row with "In prototype: Yes" is an option of the State select. The code must handle it with `useScenario()`.
- The Status flow rows are locked, because the prototype shows the statuses and the actions.
  When the requirement does not name a transition, suggest it in Notes and add a question.

## The function layer (one per numbered function)

The number is the badge on the prototype. The parts, in order:

| Part | Content | Required | Who |
|---|---|---|---|
| `name` | The name of the function | Yes | Locked |
| `priority` | P0 (no release without it), P1 or P2 | Yes | Suggest |
| `who` | The roles that can do it. Only roles of the product layer | Yes | Suggest |
| `which-data` | The rows that each role sees or changes | A list: yes. Else optional | Suggest, or `data-optional` |
| `components` | The adapter components that the function uses | Yes | Locked |
| `interaction` | Shown as "How it works". Steps, one on each line: what the person does, what opens, what they see. Say if a page, a dialog or a drawer opens | Yes | Agent draft |
| `columns`, `fields` or `shown` | The table of the function type | By type | See the types |
| `calculations` | The formula of each computed value, one per line | When a value is computed | Suggest |
| `notes` | Facts about this function that no other part holds, such as where a value is also used. Not a question, not a rule | Optional (`data-optional`) | Agent draft |
| `criteria` | The criteria layer: one Given/When/Then line each, with an id | Yes, at least one | See the criteria rules |
| `questions` | Questions that only this function has. One line each | Optional | You write, the person answers |

| Type (`data-type`) | Table part | Locked columns | Editable columns |
|---|---|---|---|
| `list` | `columns` | Element | How it shows, Notes |
| `form-create` | `fields` | Element, Type, Required, Check rule, Default | Notes |
| `form-edit` | `fields` | Element, Type | Required, Check rule, Default, Notes |
| `detail` | `shown` | Field, Group (the first column is the row key, so put the field first) | How it shows, Notes |
| `chart` | `calculations` | none | The formulas |
| `other` (delete, enable, export) | none | | |

The sort order of a list is a criterion, not a part.

## The criteria layer

One criterion per line, in the form "Given ..., when ..., then ...". Plain present tense, under 30 words.
The page shows this part as "Done when". A screen-test criterion that a click can show also gets a flow in
`src/flows.json`: a person presses Play beside it and watches the prototype do it (`references/prototype-code.md`, "Flows").

| Rule | Detail |
|---|---|
| Id | `<screen id>-<function number>.<n>`, such as `orders-2.3`. Store it in `data-ac` |
| Stable | Never renumber. Never reuse the id of a deleted line. A new line takes the next free number |
| Main path | Each function has at least one line for the main path |
| Failures | One line for each required field message, limit and server failure that the function handles |
| Concurrency | A function that saves shared data has one line for a second user or a second click: a changed record, a deleted record, a double submit. A guessed rule is a suggestion line |
| Text or suggestion | Write a line as text when the requirement states it or the prototype shows it. A guessed rule is a suggestion line: empty, with `data-suggest` and `data-basis`. Behaviour that you added to the prototype yourself is a guess too |
| No repeats | A line that only repeats a locked cell of the fields table is not needed. Write the line for the feedback that the user sees |
| Sort order | A list states its order as a line: "Given ..., when the list opens, then the newest order is first" |
| Path | Each line has `data-path`: `happy` (the normal result), `error` (a failure the person sees: a field message, a load or save failure, no access) or `edge` (a limit, an unusual value, a role or status rule, a second user, a double click). Each screen has at least one `error` line |
| Use downstream | `edit-spec.js --to-md` writes the criteria as a checklist with ids, levels and paths. The Test tab shows where each one runs. Tests name the ids |
| Test level | Each line may have `data-level`: `story`, `e2e` or `manual`. With no attribute, the level is `story` |

| Level | Use for |
|---|---|
| `story` (default) | One screen with mocked data: field messages, dialogs, states, sort, filters, show or hide by role |
| `e2e` | The end result of a key journey, or a rule that only the server can enforce: two people at once, a permission, a change after the page loaded |
| `manual` | A judgement: copy tone, layout taste. A person checks it with the screenshot |

### Key journeys: how to pick and prove them

A journey is key when the answer to this question is yes: "Would we stop the release if it broke?" Say yes when a break does one of these:

- It stops the main job of the product. Each P0 function is on at least one key journey.
- It loses or corrupts saved data, or it costs money or breaks a law.

Filters, sort order, field messages and empty states are not journeys. They stay `story`. The person confirms the list.

1. Write the journey from its start to its end result, through the functions it uses.
2. Find the criterion that shows the end result, often on another screen or after a reload. Write one when there is none.
3. Give it `data-level="e2e" data-journey="1"`. The number is the last part of the journey id, `product.journeys.1`. Use `"1 2"` for two.
4. A rule that only the server can enforce gets `data-level="e2e" data-journey="server"`.

There is no limit on the number of E2E lines. Each one needs its reason. `check-consistency.js` warns about a journey with no `e2e` line,
an `e2e` line with no reason, and a P0 function on no journey.

| Kind | Pattern |
|---|---|
| Main path | Given `<start state>`, when the user `<action>`, then `<visible result>`. |
| Field message | Given `<field>` is empty, when the user clicks `<button>`, then `<message>` shows under `<field>`. |
| Limit | Given `<value over the limit>`, when ..., then ... |
| Server failure | Given the save fails, when ..., then the dialog stays open, keeps the values and shows `<message>`. |
| Status or role | Given the order is Draft and the user is a sales manager, when ..., then ... |
| Concurrency | Given another user saved the order after it opened, when the user clicks Save, then the dialog keeps the values and shows `<conflict message>`. |
| Double submit | Given the save is in progress, when the user clicks Create again, then no second order is made. |

## Open points

Every open point is listed in the Decide tab, from every layer. The Decide tab has two parts, so a person reads only what needs them.

| Part | What goes there | What the person does |
|---|---|---|
| Needs you | A blank, a question, and a suggestion that you mark `data-ask` | Answers each one. The count on the Decide tab and the badge marks count only these |
| AI assumptions | Every other suggestion: your value with its basis | Reads the list, changes the wrong ones, then clicks Accept all |

Mark a suggestion `data-ask` only when a wrong guess costs a lot: money, permissions, data that people lose, a legal rule,
or the main path of the screen. Keep Needs you to 5 or fewer for each screen. `check-consistency.js` warns above 5.
A suggestion with no basis is a guess: mark it `data-ask`, or leave the cell empty.

A person reads an open point alone, with no file beside it. So it must name its subject in plain words.

| Rule | Bad | Good |
|---|---|---|
| A table row with an open cell has a name: a text or a suggestion in its first cell | Today: row r1? | What is "Double bookings of a room each month" today? |
| A question in `data-q` is a full question, with no id of the file | Limit? Is orders-2.3 right? | How many rooms can one person book for the same time? |

The page writes the question of each blank cell from its column and its row name. `check-consistency.js` fails on a row with no name
and on a question with a file id. It warns about a question of under 4 words, or with no question mark.

| Open point | How you write it |
|---|---|
| A suggestion (an AI assumption) | An empty `data-edit` element with `data-suggest` and `data-basis` |
| A suggestion that needs a person | The same, with `data-ask` and the proof |
| A question with a suggestion | An `li` with the question in `data-q`, `data-suggest`, `data-basis` and the proof |
| A question with no suggestion | An `li` with `data-q` only |
| A required blank | An empty `data-edit` element with no `data-suggest` and no `data-optional` |

### Proof

A point in Needs you asks a person to trust an answer. Show the proof, so that one look is enough.
The same rule holds for a question that you answered because the person asked you to. An AI assumption gets no proof.

The page shows it in this order: the question, the answer, one reason, the example, the facts.

```text
<li data-edit data-q="Does the weekend rate apply to a booking that starts on Friday?"
  data-suggest="No. The start day decides the rate" data-basis="The price list names the start day"
  data-example="A room costs $20 an hour, and $30 at the weekend. A booking runs from Friday 23:00 to Saturday 01:00.
Hour | *Rate of the start day | Rate of each hour
Friday 23:00 | $20 | $20
Saturday 00:00 | $20 | $30
Total | $40 | $50
So: The price list gives $40 for this booking, so the start day is right.
Checked: price function run with both rules, 2026-12-02"
  data-evidence="Price list | The start day sets the rate for the whole booking | https://example.com/prices
Code | The price uses the start day today | src/price.ts:42"></li>
```

| Attribute | Lines | Limit |
|---|---|---|
| `data-basis` | The reason, in one line | 30 words |
| `data-evidence` | One fact on each line: `Source \| what it says \| where` | 3 facts, 20 words each |
| `data-example` | The case. Then rows with `\|`, the header first. Then `So:` and `Checked:` | 5 rows, 4 columns, 25 words for a sentence, 5 words for a cell |

- **Source** is one or two words: Law, Code, Ticket, Requirement, Test. **Where** is a link, or a file and its line.
- Put `*` before the header of the column that shows your answer. The page marks that column in green.
- Compare the ways in columns: today, after, and what the source gives. Put the cases in rows. Two or three rows are enough.
- Tell one story about one person or one thing. A cell holds the value that a person sees, such as `$42`. The reason goes in `So:`.
- Give an example when the answer changes a number, a date, a rule or an amount that a person sees. Skip it for a label or a colour.
- Get each number from a run or a calculation in code, never from your head. `Checked:` says which one, and the date.
  When you did not run the product, write "Not run".
- Show the case that goes against your answer too, when there is one.
- No source? Write `Not proven | what you looked at`. The page shows it in orange. Never make a source fit.
- Sample data is made up. Put no real name and no real pay amount in an example.

`check-consistency.js` fails on an answer in Needs you with no proof, on an AI assumption with a proof, and on a proof over the limits.
It also fails on a fact with no place (only `Not proven` needs none), on a table with no `*` column, and on success metrics with an open point.
To pass the check on an AI assumption, choose: you are sure, so remove the proof. You are not sure, so add `data-ask`.

Put each question in the lowest layer that owns it: a function, then a screen, then the product.
Put each non-blocking question of `plan.md` into the page this way. Do not leave it only in your report.

## Example: an Orders screen (short)

Product layer, excerpt:

- Problem: Sales staff take phone orders in a spreadsheet. Orders get lost, and nobody sees the status.
- Users and roles: Sales staff, Sales manager.
- Non-goals: No payment capture. No customer self-service.
- Key journeys: "Take a phone order: 1. Orders 2: create an order. 2. Orders 1: find it with status Draft. 3. Orders 3: cancel it."
- Quality, Performance: suggested "The list shows within 2 seconds for 5,000 orders".

There is no screens table and no access table. The Product tab rolls them up from the screens.

Screen `orders`, label "Orders":

- Where: Main navigation, Sales, Orders.
- Purpose: Sales staff find, create and cancel customer orders.
- Who can open: suggested "Sales staff, Sales manager".

| State (locked) | In prototype (locked) | When it happens | What shows |
|---|---|---|---|
| Loading | Yes | The list is fetched | A table skeleton |
| Empty | Yes | No orders exist | Empty state with the button "Create order" |
| No results | Yes | Search matches nothing | "No orders match" and a "Clear filters" link |
| Load failed | No | The server or network fails | Suggested: An error block with "Try again" |
| No access | No | The user has no order role | Suggested: The menu is hidden |
| Saving | Yes | Create is in progress | The Create button is busy and disabled |

| From (locked) | Action (locked) | To (locked) | Who can do it | Condition |
|---|---|---|---|---|
| (new) | 2 Create order | Draft | Suggested: Sales staff | |
| Draft | 3 Cancel order | Cancelled | Suggested: Sales manager | Suggested: Only when no item has shipped |

Function 2, Create order, type `form-create`:

- Priority: suggested P0. Who can do it: suggested "Sales staff". Which data: optional.
- Components: Button, Dialog, TextField, Select, DatePicker, Snackbar.
- Interaction: Click "Create order" on the list. A dialog opens. Click Create to save, Cancel to close.

| Element (locked) | Type (locked) | Required (locked) | Check rule (locked) | Default (locked) | Notes |
|---|---|---|---|---|---|
| Customer | Select | Yes | One existing customer | Empty | |
| Delivery date | DatePicker | Yes | Today or later | Today | |
| Reference | TextField | No | Up to 40 characters | Empty | Suggested: 40 matches the customer form |

Criteria:

| `data-ac` | Line | Text or suggestion |
|---|---|---|
| `orders-2.1` | Given the dialog has valid values, when the user clicks Create, then the dialog closes and a toast says "Order created". | Text: the prototype does this. Level `e2e`: journey 1 starts here |
| `orders-2.2` | Given a required field is empty, when the user clicks Create, then the dialog stays open and shows "Required" under it. | Text |
| `orders-2.3` | Given the delivery date is before today, when the user leaves the field, then it shows "Pick today or a later date". | Text |
| `orders-2.4` | Given the save fails, when the user clicks Create, then the dialog keeps the values and shows "Could not save. Try again." | Text |
| `orders-2.5` | Given the customer is on credit hold, when the user clicks Create, then the dialog blocks the save and shows the reason. | Suggestion. Basis: common rule, not in the requirement |

Function question: Can one customer have two Draft orders for the same date? Suggested: No. Basis: not in the requirement.
