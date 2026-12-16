# Adapters

Use this file for Case F: a person wants Meerkat to use their own design system. The person gives one request, and you do every step below.
An adapter is a folder in `adapters/`. It fits Meerkat to one design system.

| File | What it is |
|---|---|
| `adapter.json` | The name, the packages with exact versions, and the entry or the build script |
| `entry.jsx` | The runtime entry: the modules in scope, and `Root`, the theme and the providers |
| `runtime.js` | The built runtime: React, the design system and the TSX compiler in one file |
| `sample-menu.tsx` | The sample menu of the skeleton, with the components of this design system |
| `components.md` | The components in scope, the forms that work, and the traps |
| `template.html` | The built skeleton. A new system starts from it |

The contract between the page and a runtime: `window.MeerkatRuntime` has `React`, `createRoot`,
`transform`, `Root`, `modules`, `scope`, `adapter` and `builtFrom`. `Root` takes `Link` and `children`.

## Make an adapter (Case F)

### 1. Find the facts

Read the project before you ask. Look in `package.json`, the lock file and the root file of the app. The project can have no screen yet: then use the README, the types and the source of the design system.

| You need | Where to look |
|---|---|
| The package or the source folder, and the exact version | The imports of a real screen, `package.json`, the lock file |
| The theme and the providers | The root file of the app: what wraps the whole page. A provider and a CSS file, with no tokens, can be the whole theme |
| The CSS files and the fonts | The CSS imports of the root file, the README of the design system |
| The icons, when it has them | The icon imports of two or three real screens |
| How people use the components | The README, the stories and two or three real screens |

Ask the person only what the project does not say: where the design system is, and the short name of the adapter.

### 2. Pick the way

| The design system is | Way |
|---|---|
| Material UI, Ant Design or shadcn/ui with other colours or fonts | Copy that adapter to `adapters/<name>`. Change its theme only. Keep the sample |
| A React package that npm can install | A new adapter, with the steps below |
| React source on the disk that builds to a package | Run its build, then `npm pack` in a temporary copy. Continue as for a package |
| React source that cannot build to a package | Write a `build.js` for the adapter. See "Good to know" |
| Not React, or design files only | Stop and say so. Offer the closest adapter with the colours of the person |

### 3. Write the files in `adapters/<name>/`

1. `adapter.json`: start from the example below. The name, the packages with exact versions. For a package file, put the `.tgz` in the adapter folder and write `"file:./acme-ui-1.0.0.tgz"`. Change or remove `docsPage`: it makes the links to the component documentation.
2. `entry.jsx`: the modules, about 40 icons when the design system has icons, and `Root` with the theme and the providers.
3. `sample-menu.tsx`: the sample screen of `adapters/mui` with the new components. Keep the functions 1 to 4, and the states of `useScenario()`.
   The spec of the sample describes the parts of `mui`, such as a row menu. A new prototype replaces that spec, so leave it.
4. `components.md`: the headings of `adapters/mui/components.md`. Name only components that exist. Copy the form of each from its README, its types or a real screen.

When the design system does not have a part of the sample, use this in its place:

- A table: its list, or rows of text. A toast: a line of text above the list.
- A dialog or a drawer: a second view of the screen, with Back. A select: its radio buttons, or its text field.
- Layout or text components: plain `div` and `p`, with spacing in `rem`. A heading needs a size: `<h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>`.

Write each missing part in `components.md` under "Not in this design system". A prototype that needs one then says "custom" and asks.

### 4. Build and check

1. Run `node <skill>/scripts/build-runtime.js <name>`, then `node <skill>/scripts/build-offline.js --adapter <name>`. Both exit codes must be 0. The first build installs packages: allow up to 10 minutes.
2. Run `node <skill>/scripts/check-design.mjs <skill>/adapters/<name>/template.html`. Fix each FAIL. A WARN about sample text is correct here.
3. Look at the PNGs. The colours, the font and the buttons must look like the real product. A plain browser button means that the CSS is missing.
4. Make the test page: one small prototype with Case A, in `prototypes/<name>-test/` of the project. Take one real screen of the project as the requirement. With no screen, make a list with a form that adds an item.
   Include a required field and a flow that shows its error. `check-flows.mjs` must pass. The PNGs do not show a field error, so ask the person to look at it.
5. Delete `design-check/` and `design-check.json` from the adapter folder.

### 5. Report

- The path of the adapter, and the path of the test page to open. Tell the person to keep a copy of the adapter: a new install of the skill can delete it.
- The components and the icons that are in, and what you left out and why.
- What you did not check. The words to use next: "Make a Meerkat prototype with the <name> adapter".
- When the design system is private: the adapter and each page hold its code. Keep them inside the company and out of a public repository.

## A small example

The smallest `adapter.json` and `entry.jsx` for a package `@acme/ui` with a CSS file. For a package file, write the `file:./` path in place of `1.0.0`:

```json
{
  "name": "acme", "label": "Acme UI",
  "description": "The Acme design system.",
  "packages": { "@acme/ui": "1.0.0" },
  "entry": "entry.jsx", "sample": "sample-menu.tsx", "components": "components.md"
}
```

```js
import * as AcmeUI from '@acme/ui';
import css from '@acme/ui/styles.css';

const Root = ({ children }) => <AcmeUI.AcmeProvider>{children}</AcmeUI.AcmeProvider>;

function init() {
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
}

export default { modules: { '@acme/ui': AcmeUI }, Root, init };
```

## Good to know

- An imported CSS file is text. Add it to the page in `init()`, as above.
- A package file is a `.tgz` from `npm pack`. Its path is relative to the adapter folder, so the adapter works on another computer.
- A private registry: the login must be in the `.npmrc` of the user. The install runs in a temporary folder, so it does not read the `.npmrc` of a project.
- React is in the runtime already. A design system names it as a peer dependency.
- A `build.js`: set `"build": "build.js"` in `adapter.json`. `build-runtime.js` then runs that script. It must write `runtime.js` with the contract above.
  Start from the esbuild part of `scripts/build-runtime.js`. Bundle one copy of React only: two copies break the hooks. Write nothing into the source repository.

## When the design system changes

1. Change the version in `adapter.json`, or replace the `.tgz`.
2. Run `build-runtime.js <name>`, then `build-offline.js --adapter <name>`.
3. Correct `components.md` by hand: the build does not change it.
4. Build each page that exists again: `assemble.js <folder> --adapter <name> --fresh`. Without `--fresh` a page keeps its old components.
   Then do the checks of "Build and check" again.
