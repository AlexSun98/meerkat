'use strict';
/*
 * spec.js: the Node helpers of the Meerkat scripts. The spec rules live in core/spec-core.js, not here.
 * - Find the parts of a built page: the inner HTML of #specBody, the code of #protoTpl, PROTO_KEY, the module, the adapter.
 * - Load a spec text as a tree (scripts/lib/html.js) and as a model (the core).
 * - Archive: spec-only backups in _archive/, and time stamps.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const H = require('./html');
const C = require('../../core/spec-core');

const SPEC_MARKER = '<!-- /specBody -->';

/* ---------------- Small helpers ---------------- */

function lf(s) { return String(s).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n'); }
function sha1(s) { return crypto.createHash('sha1').update(s, 'utf8').digest('hex'); }
function pad(n) { return String(n).padStart(2, '0'); }
function stamp(d) {
  d = d || new Date();
  return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds());
}

/* ---------------- The parts of a built page ---------------- */

/** #specBody: the inner HTML runs from the end of its open tag to the marker comment, or to its matching close tag. */
function locateSpecBody(html) {
  const m = /<div\b[^>]*\bid="specBody"[^>]*>/.exec(html);
  if (!m) return null;
  const innerStart = m.index + m[0].length;
  const marker = html.indexOf(SPEC_MARKER, innerStart);
  let innerEnd = -1;
  // The close tag of #specBody, by the depth of div tags. Comments and scripts are tokens of their own, so their text does not count.
  let depth = 1;
  for (const t of H.tokenize(html, innerStart)) {
    if (t.type === 'open' && t.tag === 'div' && !t.selfClosing) depth++;
    else if (t.type === 'close' && t.tag === 'div') { depth--; if (depth === 0) { innerEnd = t.start; break; } }
  }
  if (marker >= 0 && (innerEnd < 0 || marker < innerEnd)) return { start: m.index, innerStart, innerEnd: marker, hasMarker: true };
  if (innerEnd < 0) return null;
  return { start: m.index, innerStart, innerEnd, hasMarker: false };
}

function locateProtoTpl(html) {
  const m = /<script\b[^>]*\bid="protoTpl"[^>]*>/.exec(html);
  if (!m) return null;
  const innerStart = m.index + m[0].length;
  const re = /<\/script/gi;
  re.lastIndex = innerStart;
  const e = re.exec(html);
  if (!e) return null;
  return { start: m.index, innerStart, innerEnd: e.index };
}

function protoKeyOf(html) { return (html.match(/var PROTO_KEY = "([^"]*)"/) || [])[1] || ''; }
function moduleOf(html) { return (html.match(/<body\b[^>]*\bdata-module="([^"]*)"/) || [])[1] || ''; }

/** The adapter of a built page: MeerkatRuntime.adapter in the inline runtime. */
function adapterOf(html) {
  const m = /<script\b[^>]*\bid="meerkatRuntime"[^>]*>/.exec(html);
  if (m) {
    const end = html.indexOf('</script', m.index);
    const rt = html.slice(m.index, end > 0 ? end : html.length);
    const a = rt.match(/\badapter:\s*"([\w-]+)"/g);
    if (a) return a[a.length - 1].match(/"([\w-]+)"/)[1];
  }
  const meta = html.match(/<meta\s+name="meerkat-adapter"\s+content="([\w-]+)"/) || html.match(/<body\b[^>]*\bdata-adapter="([\w-]+)"/);
  return meta ? meta[1] : '';
}

/** The spec and the proto code of a built page, as the files of a folder have them (trimmed, LF). */
function extractParts(html) {
  const sb = locateSpecBody(html);
  const pt = locateProtoTpl(html);
  if (!sb || !pt) return null;
  return { spec: lf(html.slice(sb.innerStart, sb.innerEnd)).trim() + '\n', proto: lf(html.slice(pt.innerStart, pt.innerEnd)).trim() + '\n', specLoc: sb, protoLoc: pt };
}

/** The input of a script can be a folder or a page. */
function resolveInput(p) {
  const abs = path.resolve(p);
  if (fs.existsSync(abs) && fs.statSync(abs).isDirectory()) return { folder: abs, page: path.join(abs, 'index.html') };
  return { folder: path.dirname(abs), page: abs };
}

/* ---------------- A spec text as a tree and a model ---------------- */

/** { root, tree, model }: the parsed spec, its tree adapter and its model. serialize(root) gives the text back. */
function loadSpec(text) {
  const root = H.parse(lf(text));
  const tree = H.htmlTree(root);
  return { root, tree, model: C.read(tree) };
}

/* ---------------- Archive ---------------- */

function archiveList(folder) {
  const dir = path.join(folder, '_archive');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .map((f) => { const m = f.match(/^spec-(\d{8}-\d{6})(?:-(\d+))?\.html$/); return m ? { file: path.join(dir, f), stamp: m[1], n: Number(m[2] || 1) } : null; })
    .filter(Boolean)
    .sort((a, b) => a.stamp.localeCompare(b.stamp) || a.n - b.n);
}
/** Writes a spec-only backup. Skips it when the newest backup has the same text. Returns the path or ''. */
function backupSpec(folder, specText) {
  const list = archiveList(folder);
  if (list.length && lf(fs.readFileSync(list[list.length - 1].file, 'utf8')).trim() === lf(specText).trim()) return '';
  const dir = path.join(folder, '_archive');
  fs.mkdirSync(dir, { recursive: true });
  const s = stamp();
  let file = path.join(dir, 'spec-' + s + '.html');
  for (let i = 2; fs.existsSync(file); i++) file = path.join(dir, 'spec-' + s + '-' + i + '.html');
  fs.writeFileSync(file, specText, 'utf8');
  return file;
}

module.exports = {
  SPEC_MARKER, lf, sha1, stamp,
  locateSpecBody, locateProtoTpl, protoKeyOf, moduleOf, adapterOf, extractParts, resolveInput,
  loadSpec, archiveList, backupSpec
};
