# Meerkat

Meerkat is an agent skill. It turns a requirement into one offline HTML file: a clickable prototype on the left, and its spec on the right. People click the real screen and agree on the spec before anyone builds.

- The prototype uses real components: Material UI, Ant Design or shadcn/ui.
- Number badges link each function on the prototype to its card in the spec.
- The top bar lists every screen. A house marks the screen where the prototype starts.
- The spec panel has five tabs: Decide (open points), Product, Spec (the screen that shows), Build (for developers) and Test (where each check runs).
- An orange "!" marks each item that needs a person. Previous and Next go from one to the next.
- Reviewers decide, comment, and send a short review text back to the agent.

## Try the demo

Download the repository and open [demo/index.html](demo/index.html) in Chrome or Edge. It is a room booking prototype, made from [this requirement](demo/requirement.md). It needs no network.

## Install the skill

You need Node 20 or later. Copy `src` into the skills folder of your agent, with the name `meerkat`:

```sh
cp -r src ~/.claude/skills/meerkat
```

Then ask: "Make a Meerkat prototype from this requirement". The entry point is [src/SKILL.md](src/SKILL.md).

The design check and the flow check render pages in Microsoft Edge, on Windows only for now.

## Use it in your situation

| You want to | Do this |
|---|---|
| Start from a requirement | "Make a Meerkat prototype from this requirement", and give the file or the text |
| Build a screen with no menu and no table | Name the layout: "Make it a three-step wizard". With no layout named, the agent picks one from the job of the screen and writes the reason in `plan.md` |
| Add a screen to a prototype | "Add an Orders screen to this prototype", and give its folder |
| Rebuild a React screen that you have | "Make a Meerkat page from this screen", and give the path of its code |
| Review a prototype | Open `index.html`. Decide and comment, then use Share, "Copy review for the agent", and paste the text to the agent |
| Change the spec by chat | "Change the delivery rule in the spec to 5 days" |
| Hand it to developers | Use Share, "Download handoff copy". The spec is locked, and the Build tab gives the code |
| Use your own colours or components | "Make a Meerkat adapter for our design system". See the next section |

Meerkat does not fit a screen that is mainly a drawing canvas.

## Use your own design system

Your agent does the work. You do this one time for each design system. The design system must be in React.

**1. Ask your agent.** Install the skill first. Open the project that uses your design system, then copy this text and change the parts in `< >`:

```text
Make a Meerkat adapter for our design system.
- Where it is: <an npm package such as @acme/ui, or the path of its source code>
- Our theme: <the path of the theme file, or "find it">
- Name the adapter: <acme>
- Is it private? <yes or no>
When it works, make a small test page with it and give me the path.
```

**2. Look at the test page.** The agent builds the adapter, checks it and makes the page. In our test with a small design system this took about 10 minutes. Open the page next to your real product. Compare the colours, the font, the buttons and the fields. Tell the agent what looks wrong.

**3. Use it.** Ask: "Make a Meerkat prototype with the acme adapter from this requirement".

What to expect for each kind of design system:

| You have | What the agent does |
|---|---|
| Material UI, Ant Design or shadcn/ui with your own colours and fonts | Copies that adapter and changes the theme. This is the quick one |
| Your own React components in an npm package | Makes a new adapter. For a private package, log in to your registry first |
| Your own React components as source code | Packs the code, or writes a build script for it |
| A Figma file and no React code | Cannot use it. It offers the closest adapter with your colours |

- The adapter is the folder `adapters/acme` in the installed skill. Keep a copy: a new install of the skill can overwrite it. Give the folder to your team so they can use it too.
- When your design system changes, ask: "Our design system changed. Update the acme adapter and our prototypes".
- The adapter and each page hold the code of your components. Keep them inside your company when that code is private.

To see or do the steps by hand, read [adapters.md](src/references/adapters.md).

## How we test

| Where | What it tests |
|---|---|
| Storybook | UI interactions of one screen, with mock data |
| E2E | The key journeys, on the real backend. A journey is key when we would stop the release if it broke |
| A person | What only a person can judge, such as tone and layout |

Each check in the spec says where it runs. The Play button in the page runs the steps of a Storybook check on the prototype. An export to Storybook is planned, not built.

## Change the skill

This part is for people who change Meerkat itself. A coding agent starts at [AGENTS.md](AGENTS.md).

### Folders

```text
meerkat/
  AGENTS.md              the guide for a coding agent
  demo/                  a finished example: room booking
    requirement.md       what we gave to the agent
    plan.md              what the agent planned
    src/                 the prototype code, the spec, the Play steps
    index.html           the built page
  src/                   the skill. Only this folder is installed
    SKILL.md             the entry point for the agent
    references/          the detailed guides, read when a step needs one
    adapters/            one folder for each design system: mui, antd, shadcn
    core/                the rules of the spec, used by the page and the scripts
    shell/               the page around the prototype: HTML, CSS, scripts
    scripts/             the commands: build, check, merge
    assets/              the Tailwind CSS for the page
  tests/                 the tests of Meerkat. Not installed
    run-all.mjs          runs everything
    test-*.mjs           one file for each part
    fixtures/orders/     test data. It is not a second demo
```

### Architecture

```text
src/proto.tsx    the prototype code   \
src/spec.html    the spec              >  assemble.js  ->  index.html  ->  people review
src/flows.json   the Play steps       /                                        |
      ^                                                                        |
      +--------------  merge-review.js  <-  the review text  <-----------------+
```

- **One file.** `index.html` holds the prototype, the spec, the design system and the page shell. It needs no server.
- **One set of rules.** `src/core/spec-core.js` reads and checks the spec. The page and the scripts use the same copy.
- **The source files win.** `assemble.js` writes `index.html`. Nobody edits that file by hand.
- **Adapters hold the design system.** A new design system is a new folder, with no change to the core.
- **Calls in the page go one way.** `boot` may call all. `act` and `io` call `view` and `store`. `view` calls `store` and `core`. `store` calls `core`. `core` calls nothing.

More detail is in [page-structure.md](src/references/page-structure.md).

### Coding guide

- `src/core`: plain JavaScript with no browser API and no Node API. A test checks this.
- `src/shell/js`: plain browser JavaScript with no framework. Keep the call order above. The first line of each file names its layer.
- `src/scripts`: exit code 0 means good. An error message says what is wrong and what to do.
- CSS classes of the shell start with `mk-`, so they do not mix with a design system.
- Never edit `runtime.js`, `template.html` or `index.html` by hand. Scripts build them.
- A fix comes with a check that fails without it.
- Guides use short sentences and simple words. Each guide has a line limit. Split a guide, do not raise its limit.

### Tests

```sh
node tests/run-all.mjs
```

| File | What it tests |
|---|---|
| `test-core.mjs` | The rules of the spec |
| `test-lib.mjs` | The HTML parser |
| `test-assemble.mjs` | The build of a page, and the way back to its source files |
| `test-check.mjs` | The consistency check, on a good page and on broken copies |
| `test-edit.mjs` | The list, the export and the check of a spec change |
| `test-merge.mjs` | The merge of a review into the spec |
| `test-carry.mjs` | The decisions of a person after a rebuild by the agent, and the gate of `assemble.js`. It needs Microsoft Edge |
| `test-shell.mjs` | The page itself in a browser. It needs Microsoft Edge on Windows |
| `lint-docs.mjs` | The guides in `src` |

These test Meerkat, not your product. They use the Orders data in `tests/fixtures`, which has odd cases that a demo should not show. To play every flow of the demo, run `node src/scripts/check-flows.mjs demo`.

After a change in `src/shell/` or `src/core/`, build the pages again:

```sh
node src/scripts/build-offline.js --adapter mui
node src/scripts/build-offline.js --adapter antd
node src/scripts/build-offline.js --adapter shadcn
node src/scripts/assemble.js demo --fresh
```

## Licence

MIT, see [LICENSE](LICENSE). Bundled packages keep their own licences, see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
