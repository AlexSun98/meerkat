# Build tools and traps

Use this file when you make the runtime or the skeleton again. Use it also when a page is blank or broken.
A change of the prototype or the spec needs no runtime build: change the `src/` files and run `assemble.js`.
The user needs no install to open or review a page. An agent needs Node for the scripts.

## What `assemble.js` does

The files of a prototype folder are in `SKILL.md`.

`assemble.js <folder> [--adapter <a>]` does this, in order:

1. It takes the skeleton of the adapter, or the runtime of the page that exists.
2. It puts `src/proto.tsx` and `src/spec.html` into the page.
3. It gives a `data-id` to each value, question, function and note that has none.
   It writes the new ids back to `src/spec.html`. An id never changes after that.
4. It sets `PROTO_KEY` to `proto-<module>-<first 8 characters of the sha1 of the spec>`.
5. It saves the spec of the page before the change in `_archive/`.
6. It runs `check-consistency.js`.

`assemble.js --extract <index.html> <folder>` does the reverse. Use it on a page with no source files, and on `adapters/<adapter>/template.html` to start a new system.

## Adapters

What an adapter is, and how to add one: `references/adapters.md`.

## The build tools

| Command | What it needs | What it writes | Exit codes |
|---|---|---|---|
| `node scripts/build-runtime.js <adapter> [--no-minify]` | npm and the network, one time for each set of versions | `adapters/<adapter>/runtime.js` | 0 good. 1 bad input or the install failed. 2 the bundle failed |
| `npx tailwindcss@3.4.19 -i assets/tailwind-input.css -o assets/tailwind.css -c assets/tailwind-build.config.js --minify` | The files of `shell/` | `assets/tailwind.css`, for the shell | Those of the Tailwind command |
| `node scripts/build-offline.js --adapter <adapter> [input] [output]` | The runtime of the adapter and `assets/tailwind.css` | The output. The default is `adapters/<adapter>/template.html` | 0 good. 1 a file is missing. 2 the source page or the result is wrong |

- `build-runtime.js` installs the packages in a work folder under the temporary folder, with no install scripts.
  After the first time it needs no network. It writes nothing outside the adapter folder and the work folder.
- `build-offline.js` builds the skeleton from `shell/`, `core/`, the runtime and the sample menu of the adapter.
  The empty spec of a new page is `shell/skeleton-spec.html`.
- For a built page (it has `<script id="meerkatRuntime">`) it replaces only the runtime. Copy the page first: it makes no backup.
- It writes the output before its last checks. A result with exit code 2 can be on the disk.
- After you change a class of the shell in `shell/`, run the Tailwind command, then `build-offline.js` for each adapter.

## Traps

### A check fails on a busy machine

- A check says Edge did not finish in time: at 100% CPU one render takes minutes. Close heavy apps and run it again.

### The red error box

- You see: a red box (`#protoError`) in the place of the prototype.
- Do: read its first line, correct the cause, run `assemble.js`, and reload the page.

| First line of the box | Cause | What to do |
|---|---|---|
| `The runtime did not load.` | The page has no inline runtime | Run `assemble.js` with `--adapter <name>`, or `build-offline.js` |
| `The prototype code did not compile.` | A syntax fault, an `import` or `export` line, no top-level `function App()`, or a fault in the top-level code | Read the message below the first line and correct `src/proto.tsx` |
| `The prototype stopped with an error.` | A component threw at render: a name that is not in scope, a wrong prop or a wrong value | Read the message and the stack below the first line |

A page with no box can have a fault. A wrong prop name can give no box and no message. A fault in
an event handler shows only in the browser console. Click each control.

### A blank page after the runtime was pasted into it

- You see: nothing renders. The browser console says `SyntaxError: Unexpected token '<'`.
- Cause: an inline script has a literal `<!--`, `<script` or `</script`. The parser then ends the script too early.
- Do: never paste a `runtime.js` into a page. Use `build-offline.js` or `assemble.js`. They escape the three sequences.
  Do not write `<script` or `</script` in `src/proto.tsx`, also in a string or a comment.

### A design system reset breaks the shell

- You see: a border, a colour or a line height of the top bar or the spec panel is wrong.
- Cause: a design system can reset each element. `<style id="chromeBase">` gives the shell its styles back.
  It is missing, or it is after the Tailwind style, or a shell part has no `data-chrome` attribute.
- Do: keep `chromeBase` before the Tailwind style. `check-consistency.js` reports the first two causes.

### An old spec in the browser storage

- You see: the spec in the file changed, and a person still sees the spec from before.
- Cause: the page loads the spec from the browser storage under `PROTO_KEY`, when a copy is there.
- Do: nothing by hand. `assemble.js` makes the key from a hash of the spec, so a new spec gets a new key.
  The new page takes over the decisions of the person from the old key, in the same browser.
  Another browser or another computer has no old key. So ask for the review before each change (Case C, step 1).

### Two elements have the same id

- You see: `check-consistency.js` reports a duplicate `data-id` or `data-ac`.
- Cause: a block was copied with its ids.
- Do: remove the `data-id` from the copied block in `src/spec.html` and run `assemble.js`. For a `data-ac`, give the next free number.

### A dialog or a toast covers the spec panel

- You see: a dialog, a toast or a dropdown menu of the prototype covers the whole window.
- Cause: the design system renders them in a layer on the body, outside `#app`.
- Do: nothing. This is a known limit. Do not report it as a fault.

### A change is not there when the page opens from a different address

- You see: a change made in a preview panel is not in the page opened from the disk.
- Cause: the preview address and `file://` are different origins. They do not share the browser storage.
- Do: review the page in one place, and send the review from there.

## Known limits

Tell the user when the work depends on one of these.

- The pages are checked in Chromium only. Use Chrome or Edge. shadcn/ui needs CSS `@scope`.
- Clicks in a page opened from `file://` are not checked. Rendering from `file://` is checked.
- A page of more than two menus is not checked.
- A page is 1 to 2.5 MB. Backups hold the spec only.
