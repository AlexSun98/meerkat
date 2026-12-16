'use strict';
/*
 * html.js: a small, tolerant HTML parser for the spec of a Meerkat page. Node built-ins only.
 *
 * - parse(html) gives a tree. serialize(tree) gives the same bytes back when nothing changed.
 *   A node keeps its source text, so an edit changes only the nodes that it touches.
 * - It knows void elements, raw text elements (script, style, textarea, title), comments,
 *   and the end tags that HTML lets you leave out (td, th, tr, li, p, option).
 * - It is made for the spec markup of the skill, not for any page of the web.
 */

const VOID = new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
const RAW = new Set(['script', 'style', 'textarea', 'title']);
const BLOCK = new Set('address article aside blockquote details div dl fieldset figure footer form h1 h2 h3 h4 h5 h6 header hr main nav ol p pre section table ul'.split(' '));

const TEXT_EDGE = new Set(['br', 'td', 'th', 'tr', 'li', 'dt', 'dd']);
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00A0' };

function decode(s) {
  if (!s || s.indexOf('&') < 0) return s || '';
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') {
      const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      try { return String.fromCodePoint(n); } catch (err) { return m; }
    }
    const v = NAMED[e.toLowerCase()];
    return v === undefined ? m : v;
  });
}
function escText(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function escAttr(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

/* ---------------- Tokens ---------------- */

/** The end of an open tag that starts at i (the index of "<"). Quotes after "=" can hold ">". */
function tagEnd(html, i) {
  let j = i + 1, quote = '', lastNonSpace = '';
  while (j < html.length) {
    const c = html[j];
    if (quote) { if (c === quote) quote = ''; j++; continue; }
    if ((c === '"' || c === "'") && lastNonSpace === '=') { quote = c; j++; continue; }
    if (c === '>') return j;
    if (!/\s/.test(c)) lastNonSpace = c;
    j++;
  }
  return -1;
}

function parseAttrs(src) {
  const attrs = [];
  const re = /([^\s"'>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    const hasValue = m[2] !== undefined || m[3] !== undefined || m[4] !== undefined;
    const raw = m[0];
    const value = hasValue ? decode(m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : m[4]) : null;
    attrs.push({ name: m[1].toLowerCase(), value, raw });
  }
  return attrs;
}

/**
 * Splits html into tokens: { type: 'text' | 'comment' | 'raw' | 'open' | 'close', start, end, ... }.
 * Each byte of the input is in one token.
 */
function tokenize(html, from, to) {
  const out = [];
  let i = from || 0;
  const end = to === undefined ? html.length : to;
  let textStart = i;
  const flushText = (upTo) => { if (upTo > textStart) out.push({ type: 'text', start: textStart, end: upTo }); };
  while (i < end) {
    if (html[i] !== '<') { i++; continue; }
    const rest2 = html.slice(i, i + 4);
    if (rest2 === '<!--') {
      flushText(i);
      let e = html.indexOf('-->', i + 4);
      e = e < 0 || e + 3 > end ? end : e + 3;
      out.push({ type: 'comment', start: i, end: e });
      i = textStart = e;
      continue;
    }
    const n = html[i + 1] || '';
    if (n === '!' || n === '?') {
      flushText(i);
      let e = html.indexOf('>', i);
      e = e < 0 || e + 1 > end ? end : e + 1;
      out.push({ type: 'raw', start: i, end: e });
      i = textStart = e;
      continue;
    }
    if (n === '/' && /[a-zA-Z]/.test(html[i + 2] || '')) {
      flushText(i);
      let e = html.indexOf('>', i);
      e = e < 0 || e + 1 > end ? end : e + 1;
      const name = (html.slice(i + 2, e).match(/^[^\s>\/]+/) || [''])[0].toLowerCase();
      out.push({ type: 'close', start: i, end: e, tag: name });
      i = textStart = e;
      continue;
    }
    if (/[a-zA-Z]/.test(n)) {
      const e = tagEnd(html, i);
      if (e < 0 || e >= end) { i++; continue; }
      flushText(i);
      const inner = html.slice(i + 1, e);
      const rawName = inner.match(/^[^\s>\/]+/)[0];
      const tag = rawName.toLowerCase();
      const selfClosing = /\/\s*$/.test(inner);
      const attrs = parseAttrs(inner.slice(rawName.length).replace(/\/\s*$/, ''));
      out.push({ type: 'open', start: i, end: e + 1, tag, rawName, attrs, selfClosing });
      i = textStart = e + 1;
      if (RAW.has(tag) && !selfClosing) {
        const re = new RegExp('</' + tag + '(?=[\\s>/])', 'ig');
        re.lastIndex = i;
        const m = re.exec(html);
        const stop = m && m.index < end ? m.index : end;
        if (stop > i) out.push({ type: 'text', start: i, end: stop, rawText: true });
        i = textStart = stop;
      }
      continue;
    }
    i++;
  }
  flushText(end);
  return out;
}

/* ---------------- Tree ---------------- */

function mkEl(tag, attrs, parent) {
  return { type: 'el', tag, rawName: tag, attrs: attrs || [], openRaw: '', closeRaw: '</' + tag + '>', children: [], parent: parent || null, dirty: true, selfClosing: false };
}

function parse(html) {
  html = String(html);
  const root = { type: 'root', children: [], parent: null };
  const stack = [root];
  const top = () => stack[stack.length - 1];
  const add = (node) => { node.parent = top(); top().children.push(node); };
  // Closes the open elements up to the lowest one with a name in names, above the nearest stop tag.
  // A new <tr> so closes the open <td> and the open <tr>.
  const closeWithin = (names, stops) => {
    let cut = -1;
    for (let s = stack.length - 1; s > 0; s--) {
      const t = stack[s].tag;
      if (stops.has(t)) break;
      if (names.has(t)) cut = s;
    }
    if (cut > 0) stack.length = cut;
  };
  const CELL = new Set(['td', 'th']), ROW = new Set(['tr', 'td', 'th']), SECT = new Set(['thead', 'tbody', 'tfoot', 'tr', 'td', 'th']);
  const TABLE_STOP = new Set(['table']), ROW_STOP = new Set(['table', 'thead', 'tbody', 'tfoot']), CELL_STOP = new Set(['tr', 'table']);
  for (const t of tokenize(html)) {
    const raw = html.slice(t.start, t.end);
    if (t.type === 'text' || t.type === 'comment' || t.type === 'raw') { add({ type: t.type, raw, parent: null }); continue; }
    if (t.type === 'open') {
      if (t.tag === 'td' || t.tag === 'th') closeWithin(CELL, CELL_STOP);
      else if (t.tag === 'tr') closeWithin(ROW, ROW_STOP);
      else if (t.tag === 'thead' || t.tag === 'tbody' || t.tag === 'tfoot') closeWithin(SECT, TABLE_STOP);
      else if (t.tag === 'li') closeWithin(new Set(['li']), new Set(['ul', 'ol']));
      else if (t.tag === 'option') closeWithin(new Set(['option']), new Set(['select']));
      if (BLOCK.has(t.tag) && top().tag === 'p') stack.pop();
      const el = { type: 'el', tag: t.tag, rawName: t.rawName, attrs: t.attrs, openRaw: raw, closeRaw: '', children: [], parent: null, dirty: false, selfClosing: t.selfClosing };
      add(el);
      if (!VOID.has(t.tag) && !t.selfClosing) stack.push(el);
      continue;
    }
    // close tag
    let s = stack.length - 1;
    while (s > 0 && stack[s].tag !== t.tag) s--;
    if (s > 0) { stack[s].closeRaw = raw; stack.length = s; }
    else add({ type: 'raw', raw, parent: null });
  }
  return root;
}

function openTag(el) {
  if (!el.dirty) return el.openRaw;
  return '<' + el.rawName + el.attrs.map((a) => ' ' + a.raw).join('') + (el.selfClosing ? ' />' : '>');
}

function serialize(node) {
  if (node.type === 'root') return node.children.map(serialize).join('');
  if (node.type !== 'el') return node.raw;
  return openTag(node) + node.children.map(serialize).join('') + node.closeRaw;
}
function innerHTML(el) { return el.children.map(serialize).join(''); }
function outerHTML(el) { return serialize(el); }

function setInnerHTML(el, html) {
  const frag = parse(html);
  el.children = frag.children;
  el.children.forEach((c) => { c.parent = el; });
  if (!el.closeRaw && !VOID.has(el.tag)) el.closeRaw = '</' + el.tag + '>';
}
function setText(el, text) {
  const lines = String(text).split('\n');
  setInnerHTML(el, lines.map(escText).join('<br>'));
}

/* ---------------- Attributes ---------------- */

function getAttr(el, name) {
  if (!el || el.type !== 'el') return null;
  const a = el.attrs.find((x) => x.name === name);
  return a ? (a.value === null ? '' : a.value) : null;
}
function hasAttr(el, name) { return !!el && el.type === 'el' && el.attrs.some((x) => x.name === name); }
function setAttr(el, name, value) {
  const raw = value === null || value === undefined ? name : name + '="' + escAttr(value) + '"';
  const a = el.attrs.find((x) => x.name === name);
  if (a) { if (a.raw === raw) return; a.value = value === undefined ? null : value; a.raw = raw; }
  else el.attrs.push({ name, value: value === undefined ? null : value, raw });
  el.dirty = true;
}
function removeAttr(el, name) {
  const n = el.attrs.length;
  el.attrs = el.attrs.filter((x) => x.name !== name);
  if (el.attrs.length !== n) el.dirty = true;
}
function classes(el) { const c = getAttr(el, 'class'); return c ? c.split(/\s+/).filter(Boolean) : []; }
function hasClass(el, name) { return !!el && el.type === 'el' && classes(el).indexOf(name) >= 0; }

/* ---------------- Queries ---------------- */

function walk(node, fn) {
  const kids = node.children || [];
  for (const c of kids) {
    if (fn(c) === false) continue;
    walk(c, fn);
  }
}
function findAll(node, pred) {
  const out = [];
  walk(node, (n) => { if (n.type === 'el' && pred(n)) out.push(n); });
  return out;
}
function find(node, pred) {
  let hit = null;
  walk(node, (n) => { if (hit) return false; if (n.type === 'el' && pred(n)) { hit = n; return false; } });
  return hit;
}
function closest(el, pred) {
  let n = el;
  while (n && n.type === 'el') { if (pred(n)) return n; n = n.parent; }
  return null;
}
function childEls(el) { return (el.children || []).filter((c) => c.type === 'el'); }

/** The text of a node, decoded, with white space collapsed. A <br> counts as a space. */
function textOf(node) {
  const parts = [];
  const rec = (n) => {
    if (n.type === 'text') parts.push(decode(n.raw));
    else if (n.type === 'el') {
      // A line break and the edges of a block element count as a space.
      const gap = n.tag === 'br' || BLOCK.has(n.tag) || TEXT_EDGE.has(n.tag);
      if (gap) parts.push(' ');
      (n.children || []).forEach(rec);
      if (gap) parts.push(' ');
    }
    else if (n.type === 'root') n.children.forEach(rec);
  };
  rec(node);
  return parts.join('').replace(/[\s\u00A0]+/g, ' ').trim();
}

/**
 * The text of a node with its line breaks, as the tree interface gives it (core/tree.js):
 * a <br> and the edges of a block element or a table cell are line breaks. White space in the source text,
 * a line break too, is a space (the HTML rule). Spaces collapse inside a line, and empty lines go.
 */
function textLines(node) {
  const parts = [];
  const rec = (n) => {
    if (n.type === 'text') parts.push(decode(n.raw).replace(/\s+/g, ' '));
    else if (n.type === 'el') {
      const gap = n.tag === 'br' || BLOCK.has(n.tag) || TEXT_EDGE.has(n.tag);
      if (gap) parts.push('\n');
      (n.children || []).forEach(rec);
      if (gap) parts.push('\n');
    } else if (n.type === 'root') n.children.forEach(rec);
  };
  (node.children || []).forEach(rec);
  return parts.join('').split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n');
}

/* ---------------- Tree adapter (core/tree.js has the interface) ---------------- */

/** The indent of an element: the spaces after the last line break in the text node before it. */
function indentOf(el) {
  const p = el && el.parent;
  if (!p || !p.children) return '';
  const i = p.children.indexOf(el);
  const prev = i > 0 ? p.children[i - 1] : null;
  const m = prev && prev.type === 'text' ? prev.raw.match(/\n([ \t]*)$/) : null;
  return m ? m[1] : '';
}

/**
 * The tree adapter over a parsed spec. A new element gets its own line, two spaces deeper than its parent,
 * so the file stays readable after a merge.
 */
function htmlTree(root) {
  const textNode = (raw, parent) => ({ type: 'text', raw, parent });
  function create(tag, attrs, parent, before) {
    const el = mkEl(tag, [], parent);
    Object.keys(attrs || {}).forEach((k) => {
      const v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      setAttr(el, k, v === true || v === '' ? null : String(v));
    });
    const base = indentOf(parent);
    const ind = '\n' + base + '  ';
    const kids = parent.children;
    const bi = before ? kids.indexOf(before) : -1;
    if (bi >= 0) {
      // The text before "before" stays its indent. The new element follows it, then the same indent again.
      kids.splice(bi, 0, el, textNode(ind, parent));
      return el;
    }
    let at = kids.length;
    while (at > 0 && kids[at - 1].type === 'text' && !kids[at - 1].raw.trim()) at--;
    const tail = at < kids.length ? null : textNode('\n' + base, parent);
    kids.splice(at, 0, textNode(ind, parent), el);
    if (tail) kids.push(tail);
    if (!parent.closeRaw && parent.type === 'el' && !VOID.has(parent.tag)) parent.closeRaw = '</' + parent.tag + '>';
    return el;
  }
  return {
    root,
    kids: (n) => childEls(n),
    parent: (n) => (n === root || !n.parent ? null : n.parent),
    tag: (n) => (n.type === 'el' ? n.tag : ''),
    attr: (n, k) => getAttr(n, k),
    has: (n, k) => hasAttr(n, k),
    set: (n, k, v) => setAttr(n, k, v === true || v === '' ? null : String(v)),
    unset: (n, k) => removeAttr(n, k),
    text: (n) => textLines(n),
    setText: (n, s) => setText(n, s),
    html: (n) => innerHTML(n),
    setHtml: (n, s) => setInnerHTML(n, s),
    create
  };
}

module.exports = {
  VOID, decode, escText, escAttr, tokenize, parse, serialize, innerHTML, outerHTML, setInnerHTML, setText, mkEl,
  getAttr, hasAttr, setAttr, removeAttr, classes, hasClass, walk, find, findAll, closest, childEls, textOf, textLines, htmlTree
};
