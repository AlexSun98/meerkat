#!/usr/bin/env node
/**
 * Builds the runtime of an adapter: React, the design system of the adapter and a TSX compiler in one browser file.
 *
 *   node scripts/build-runtime.js <adapter> [any option of the adapter's own build]
 *
 * It reads adapters/<adapter>/adapter.json.
 * - With "build" in the manifest, it runs that script of the adapter and passes the options on. An adapter with its own build step uses this.
 * - Else it installs "packages" in a work folder outside the skill (npm, no install scripts), then bundles
 *   adapters/<adapter>/entry.jsx with esbuild. It writes adapters/<adapter>/runtime.js.
 *
 * The entry of an adapter has a default export: { modules, Root, extraScope?, init? }.
 * - modules: { '<package name>': <the exports of that package> }. Each export comes into the scope by its name.
 * - Root: a component ({ Link, children }) => the theme and the providers of the design system.
 * The result sets window.MeerkatRuntime = { React, createRoot, transform, Root, modules, scope, adapter, builtFrom }.
 *
 * Exit codes: 0 good, 1 bad input (no adapter, no manifest, the install failed), 2 the bundle failed.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const name = process.argv[2];
const rest = process.argv.slice(3);
const skill = path.resolve(__dirname, '..');
const dir = path.join(skill, 'adapters', String(name || ''));
const manifestPath = path.join(dir, 'adapter.json');
if (!name || !fs.existsSync(manifestPath)) {
  const list = fs.existsSync(path.join(skill, 'adapters')) ? fs.readdirSync(path.join(skill, 'adapters')).join(', ') : 'none';
  console.error('FAIL: give the name of an adapter. Adapters: ' + list);
  process.exit(1);
}
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

// An adapter with its own build: run it.
if (manifest.build) {
  const run = spawnSync(process.execPath, [path.join(dir, manifest.build), ...rest], { stdio: 'inherit' });
  process.exit(run.status === null ? 2 : run.status);
}

// The packages of the core, with the versions that this skill is tested with.
const CORE = { react: '19.3.1', 'react-dom': '19.3.1', sucrase: '3.35.1', esbuild: '0.28.2' };
const deps = Object.assign({}, CORE, manifest.packages || {});
// A package file, such as "file:./acme-ui-1.0.0.tgz": the path is relative to the adapter folder. The content goes into the key,
// so a new file with the same name gives a new install.
const hash = require('crypto').createHash('sha1').update(JSON.stringify(deps));
Object.keys(deps).forEach((p) => {
  if (!/^file:/.test(deps[p])) return;
  const file = path.resolve(dir, deps[p].slice(5));
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) { console.error('FAIL: the package file of ' + p + ' does not exist: ' + file + '. Make it with npm pack.'); process.exit(1); }
  hash.update(fs.readFileSync(file));
  deps[p] = 'file:' + file.split(path.sep).join('/');
});
const key = hash.digest('hex').slice(0, 10);
const work = path.join(os.tmpdir(), 'meerkat-work', name + '-' + key);
// A clean-up of the temporary folder can delete a part of an old install. The file count of the install shows that, and it installs again.
const nodeModules = path.join(work, 'node_modules'), countFile = path.join(work, 'file-count.txt');
const countFiles = () => fs.readdirSync(nodeModules, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).length;
if (!fs.existsSync(countFile) || !fs.existsSync(nodeModules) || fs.readFileSync(countFile, 'utf8') !== String(countFiles())) {
  fs.rmSync(work, { recursive: true, force: true });
  fs.mkdirSync(work, { recursive: true });
  fs.writeFileSync(path.join(work, 'package.json'), JSON.stringify({ name: 'meerkat-work-' + name, private: true, dependencies: deps }, null, 2));
  console.log('Install of ' + Object.keys(deps).length + ' packages in ' + work + ' ...');
  // No install scripts: the bundle needs the files of the packages only.
  const npm = spawnSync('npm install --ignore-scripts --no-audit --no-fund --loglevel=error', { cwd: work, stdio: 'inherit', shell: true });
  if (npm.status !== 0) { console.error('FAIL: the install failed. Look at the npm messages above.'); process.exit(1); }
  fs.writeFileSync(countFile, String(countFiles()));
}
// esbuild has its binary in an optional package. The install above keeps it, because it runs no scripts of its own.
const esbuild = require(path.join(work, 'node_modules', 'esbuild'));

const versions = Object.keys(manifest.packages || {}).map((p) => {
  try { return p + '@' + JSON.parse(fs.readFileSync(path.join(work, 'node_modules', p, 'package.json'), 'utf8')).version; } catch (e) { return p; }
});
const built = 'adapter ' + name + ': ' + versions.join(', ') + ', built ' + new Date().toISOString().slice(0, 10);
const entryFile = path.join(dir, manifest.entry || 'entry.jsx').split(path.sep).join('/');

// The flat scope rule: React first, then the packages in the order of "modules".
// The first package that has an export name owns it. A later package gets a prefixed name.
const entry = `
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { transform } from 'sucrase';
import adapter from '${entryFile}';
const { modules, Root, extraScope, init } = adapter;
const scope = { React, ...React };
delete scope.default;
for (const [packageName, packageExports] of Object.entries(modules)) {
  for (const [exportName, value] of Object.entries(packageExports)) {
    if (exportName === 'default' || exportName === '__esModule') continue;
    if (scope[exportName] === undefined) { scope[exportName] = value; continue; }
    const prefix = packageName.replace(/^@/, '').replace(/[^A-Za-z0-9]+/g, '_');
    scope[prefix + '_' + exportName] = value;
  }
}
Object.assign(scope, extraScope || {});
window.MeerkatRuntime = { React, createRoot, transform, Root, modules, scope, adapter: ${JSON.stringify(name)}, builtFrom: ${JSON.stringify(built)} };
if (init) init();
`;

const out = path.join(dir, 'runtime.js');
esbuild.build({
  stdin: { contents: entry, resolveDir: work, sourcefile: 'meerkat-runtime-entry.js', loader: 'js' },
  // The entry of the adapter is in the skill folder. Its imports come from the work folder.
  nodePaths: [path.join(work, 'node_modules')],
  jsx: 'automatic',
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'es2020',
  minify: !rest.includes('--no-minify'),
  // Short lines: a page has this file inline, and a search tool or an editor must be able to show a line of it.
  lineLimit: 240,
  banner: { js: '/* Meerkat runtime, ' + built + '. Made by scripts/build-runtime.js. Do not edit. */' },
  legalComments: 'eof',
  define: { 'process.env.NODE_ENV': '"production"', global: 'window' },
  loader: { '.js': 'jsx', '.svg': 'dataurl', '.png': 'dataurl', '.woff2': 'dataurl', '.woff': 'dataurl', '.css': 'text' },
  outfile: out,
  logLevel: 'warning',
  metafile: true,
}).then((result) => {
  const size = fs.statSync(out).size;
  const inputs = Object.keys(result.metafile.inputs).length;
  console.log('OK: adapters/' + name + '/runtime.js, ' + built + '. ' + inputs + ' source files, ' + Math.round(size / 1024) + ' KB.');
}).catch((err) => {
  console.error('FAIL: the bundle failed. ' + (err && err.message ? err.message.split('\n').slice(0, 12).join('\n') : err));
  process.exit(2);
});
