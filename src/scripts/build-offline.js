#!/usr/bin/env node
/**
 * build-offline.js: builds a self-contained page of Meerkat for one adapter.
 *
 *   node scripts/build-offline.js --adapter <name>                    the skeleton: adapters/<name>/template.html
 *   node scripts/build-offline.js --adapter <name> <input> <output>   another source page, or a built page (refresh)
 *
 * The skeleton is made from shell/shell.html: shell/shell.css goes into <style id="chromeBase">, shell/skeleton-spec.html
 * into #specBody, and core/*.js with shell/js/*.js into the shell script, in the order of the code layers.
 * For a source page (it loads Tailwind from a CDN and runtime.js from a file):
 *   - the sample menu of the adapter (adapters/<name>/sample-menu.tsx) goes in the place of the line @@SAMPLE_MENU@@,
 *   - the runtime of the adapter (adapters/<name>/runtime.js) goes inline,
 *   - the compiled Tailwind CSS of the page tools (assets/tailwind.css) goes inline.
 * For a built page (it has the runtime inline), only the runtime is replaced. The prototype code and the spec stay.
 * The result opens with a double click, under file://. It needs no network.
 *
 * The Tailwind CSS of the page tools is made one time with:
 *   npx tailwindcss@3.4.19 -i assets/tailwind-input.css -o assets/tailwind.css -c assets/tailwind-build.config.js --minify
 *
 * Exit codes: 0 good, 1 a file or the adapter is missing, 2 the result is wrong.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const ai = args.indexOf('--adapter');
const adapter = ai >= 0 ? args[ai + 1] : '';
const files = args.filter((a, i) => a !== '--adapter' && i !== ai + 1);
const adir = path.join(root, 'adapters', adapter);
if (!adapter || !fs.existsSync(path.join(adir, 'adapter.json'))) {
  console.error('FAIL: give an adapter with --adapter <name>. Adapters: ' + fs.readdirSync(path.join(root, 'adapters')).join(', '));
  process.exit(1);
}
const input = files[0] ? path.resolve(files[0]) : '';
const output = files[1] ? path.resolve(files[1]) : path.join(adir, 'template.html');
if (input && !fs.existsSync(input)) { console.error('FAIL: the input file does not exist:', input); process.exit(1); }

// Some literal sequences in inline JS start the "script double escape" trap of the HTML parser.
// Then the parser eats the rest of the script and the page is blank. The escapes do not change the meaning of the JS.
const escJs = (s) => s.replace(/<!--/g, '\\u003c!--').replace(/<script/gi, '\\u003cscript').replace(/<\/script/gi, '\\u003c/script');

// The skeleton source: shell/shell.html with shell.css, the empty spec, the core and the shell scripts in place of their marks.
// The order of the scripts is the order of the code layers: core, store, view, act, io, boot.
const SHELL_JS = ['core/tree.js', 'core/spec-core.js', 'shell/js/store.js', 'shell/js/view.js', 'shell/js/view-spec.js', 'shell/js/view-reveal.js', 'shell/js/view-test.js', 'shell/js/act.js', 'shell/js/act-flow.js', 'shell/js/io.js', 'shell/js/boot.js'];
function composeShell() {
  const read = (rel) => {
    const p = path.join(root, rel);
    if (!fs.existsSync(p)) { console.error('FAIL: ' + rel + ' is missing.'); process.exit(1); }
    return fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
  };
  let src = read('shell/shell.html');
  const marks = ['/* @@SHELL_CSS@@ */', '<!-- @@SPEC@@ -->', '/* @@SHELL_JS@@ */'];
  const lost = marks.filter((m) => src.split(m).length !== 2);
  if (lost.length) { console.error('FAIL: shell/shell.html must have each of these marks once: ' + lost.join(', ')); process.exit(2); }
  const css = read('shell/shell.css');
  if (/<\/style/i.test(css)) { console.error('FAIL: shell/shell.css has the text </style. The page would break.'); process.exit(2); }
  const spec = read('shell/skeleton-spec.html').trim();
  if (/<!-- \/specBody -->|<\/?script/i.test(spec)) { console.error('FAIL: shell/skeleton-spec.html has a script tag or the end marker of #specBody.'); process.exit(2); }
  const js = SHELL_JS.map((rel) => '/* ---------- ' + rel + ' ---------- */\n' + escJs(read(rel).trimEnd())).join('\n\n');
  return src.replace(marks[0], () => css.trimEnd()).replace(marks[1], () => spec).replace(marks[2], () => js);
}

let html = input ? fs.readFileSync(input, 'utf8') : composeShell();

// 1) The runtime of the adapter
const runtimePath = path.join(adir, 'runtime.js');
if (!fs.existsSync(runtimePath)) { console.error('FAIL: adapters/' + adapter + '/runtime.js is missing. Make it with scripts/build-runtime.js ' + adapter); process.exit(1); }
let runtime = fs.readFileSync(runtimePath, 'utf8');
// The docs page of each component in the design system: the spec links each name in "Built with" to its page
const docsPage = JSON.parse(fs.readFileSync(path.join(adir, 'adapter.json'), 'utf8')).docsPage || null;
runtime += '\n;(window.MeerkatRuntime || {}).docsPage = ' + JSON.stringify(docsPage) + ';\n';
// Do not remove this: some literal sequences in inline JS start the "script double escape" trap of the HTML parser.
// Then the parser eats the rest of the script and the page is blank. The escapes do not change the meaning of the JS.
runtime = runtime
  .replace(/<!--/g, '\\u003c!--')
  .replace(/<script/gi, '\\u003cscript')
  .replace(/<\/script/gi, '\\u003c/script');

// 2) The compiled static Tailwind CSS of the page tools
const cssPath = path.join(root, 'assets', 'tailwind.css');
if (!fs.existsSync(cssPath)) { console.error('FAIL: assets/tailwind.css is missing (the compiled Tailwind)'); process.exit(1); }
const css = fs.readFileSync(cssPath, 'utf8');

const cdnTailwind = /<script\s+src="https:\/\/cdn\.tailwindcss\.com"><\/script>/g;
const runtimeTag = /<script\s+src="runtime\.js"><\/script>/g;
const twMatches = html.match(cdnTailwind) || [];
const rtMatches = html.match(runtimeTag) || [];
// A built page has the runtime inline.
const inlineId = html.includes('<script id="meerkatRuntime">') ? 'meerkatRuntime' : '';
const refresh = twMatches.length === 0 && rtMatches.length === 0 && inlineId;

if (refresh) {
  const start = html.indexOf('<script id="' + inlineId + '">');
  const end = html.indexOf('</script>', start);
  if (end < 0) { console.error('FAIL: the inline runtime has no end tag.'); process.exit(2); }
  html = html.slice(0, start) + `<script id="${inlineId}">\n${runtime}\n` + html.slice(end);
  console.log('The page is built already. Only the runtime is replaced, with the runtime of the adapter ' + adapter + '.');
} else if (twMatches.length !== 1 || rtMatches.length !== 1) {
  console.error('FAIL: the source page does not have the expected structure. Tailwind tags: ' + twMatches.length + '. Runtime tags: ' + rtMatches.length + '. Each must be exactly 1.');
  process.exit(2);
} else {
  // 3) The sample menu of the adapter, in the place of its marker
  if (html.includes('/* @@SAMPLE_MENU@@ */')) {
    const samplePath = path.join(adir, 'sample-menu.tsx');
    if (!fs.existsSync(samplePath)) { console.error('FAIL: adapters/' + adapter + '/sample-menu.tsx is missing.'); process.exit(1); }
    const sample = fs.readFileSync(samplePath, 'utf8').replace(/\r\n/g, '\n');
    if (/<\/?script/i.test(sample)) { console.error('FAIL: the sample menu has the text <script or </script. The page would break.'); process.exit(2); }
    html = html.replace('/* @@SAMPLE_MENU@@ */', () => sample.trimEnd());
  }
  html = html
    .replace(cdnTailwind, () => `<style>\n${css}\n</style>`)
    .replace(runtimeTag, () => `<script id="meerkatRuntime">\n${runtime}\n</script>`);
}

fs.writeFileSync(output, html, 'utf8');

// Check
const stillExternal = /src="https:\/\/cdn\.tailwindcss\.com"|src="runtime\.js"/.test(html);
const hasRuntime = html.includes('MeerkatRuntime') && /<script id="meerkatRuntime">/.test(html);
const hasCss = html.includes('/*! tailwindcss v') && html.includes('--tw-border-spacing-x');
const badScript = (html.match(/<\/script>/g) || []).length !== (html.match(/<script/g) || []).length;
const marker = html.includes('@@SAMPLE_MENU@@');
const shellIn = input || (html.includes('window.MeerkatShell.view') && html.includes('function applyReview') && !/@@(SHELL_CSS|SHELL_JS|SPEC)@@/.test(html));
console.log('OK: wrote the self-contained offline file:', path.relative(process.cwd(), output));
console.log('   Size:', fs.statSync(output).size, 'bytes');
console.log('   External references left:', stillExternal ? 'yes (FAIL)' : 'no (OK)');
console.log('   Runtime is inline:', hasRuntime ? 'yes (OK)' : 'no (FAIL)');
console.log('   Tailwind CSS is inline:', hasCss ? 'yes (OK)' : 'no (FAIL)');
console.log('   Sample menu is in:', marker ? 'no (FAIL)' : 'yes (OK)');
console.log('   script tags are balanced:', badScript ? 'no (FAIL)' : 'yes (OK)');
if (!input) console.log('   Shell, core and skeleton spec are in:', shellIn ? 'yes (OK)' : 'no (FAIL)');
if (stillExternal || !hasRuntime || !hasCss || badScript || marker || !shellIn) process.exit(2);
