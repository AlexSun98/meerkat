/*
 * tree.js: the tree interface of Meerkat, and the adapter over a browser DOM.
 *
 * The spec core (spec-core.js) reads and writes the spec only through a tree adapter. A node is opaque to the core.
 * A tree adapter is an object with these members:
 *
 *   root                        the #specBody element, or the parsed spec fragment
 *   kids(n)                     the element children of n, in order (no text and no comment nodes)
 *   parent(n)                   the parent element of n, or null for the root
 *   tag(n)                      the tag name, lower case ('' for a fragment root)
 *   attr(n, k)                  the value of attribute k, '' for an attribute with no value, null when n does not have it
 *   has(n, k)                   true when n has attribute k
 *   set(n, k, v)                sets attribute k. v '' or true gives an attribute with no value
 *   unset(n, k)                 removes attribute k
 *   text(n)                     the text of n, decoded, with its line breaks ("\n"). A <br> and the edges of a block element
 *                               or a table cell are line breaks. White space in a text node, a "\n" too, is a space
 *                               (the HTML rule). Spaces and tabs collapse inside a line, the edges of each line are trimmed,
 *                               and empty lines go. A one-line value so has no "\n". The core collapses ids, keys,
 *                               names and labels to one line itself
 *   setText(n, s)               replaces the content of n with the text s. A "\n" in s becomes a <br>
 *   html(n)                     the inner HTML of n
 *   setHtml(n, s)               replaces the inner HTML of n
 *   create(tag, attrs, parent, before)
 *                               makes a new element with the attributes of the object attrs, and adds it to parent.
 *                               With before (a child of parent), the new element goes before it. Else it goes at the end.
 *                               Returns the new element
 *
 * Node: scripts/lib/html.js has htmlTree(root) over its own parser.
 * Browser: MeerkatCore.domTree(specBodyElement). It leaves out each element with data-ui (the parts the shell adds).
 *
 * Plain ES2017 in a UMD wrapper: require() in Node, the global MeerkatCore in a page.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else {
    var g = root.MeerkatCore || (root.MeerkatCore = {});
    Object.keys(api).forEach(function (k) { g[k] = api[k]; });
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // The same sets as scripts/lib/html.js, so text() gives the same result in the page and in Node.
  const BLOCK = new Set('address article aside blockquote details div dl fieldset figure footer form h1 h2 h3 h4 h5 h6 header hr main nav ol p pre section table ul'.split(' '));
  const TEXT_EDGE = new Set(['br', 'td', 'th', 'tr', 'li', 'dt', 'dd']);

  function isUi(n) { return n.nodeType === 1 && n.hasAttribute('data-ui'); }

  /** The tree adapter over a DOM element (normally #specBody). */
  function domTree(rootEl) {
    const doc = rootEl.ownerDocument;
    function text(n) {
      const parts = [];
      const rec = (x) => {
        if (x.nodeType === 3) { parts.push(x.nodeValue.replace(/\s+/g, ' ')); return; }
        if (x.nodeType !== 1 || isUi(x)) return;
        const tag = x.tagName.toLowerCase();
        const gap = BLOCK.has(tag) || TEXT_EDGE.has(tag);
        if (gap) parts.push('\n');
        for (let c = x.firstChild; c; c = c.nextSibling) rec(c);
        if (gap) parts.push('\n');
      };
      for (let c = n.firstChild; c; c = c.nextSibling) rec(c);
      return parts.join('').split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n');
    }
    function setText(n, s) {
      while (n.firstChild) n.removeChild(n.firstChild);
      String(s).split('\n').forEach((line, i) => {
        if (i) n.appendChild(doc.createElement('br'));
        if (line) n.appendChild(doc.createTextNode(line));
      });
    }
    return {
      root: rootEl,
      kids: (n) => Array.prototype.filter.call(n.children, (c) => !isUi(c)),
      parent: (n) => (n === rootEl ? null : n.parentElement),
      tag: (n) => n.tagName.toLowerCase(),
      attr: (n, k) => n.getAttribute(k),
      has: (n, k) => n.hasAttribute(k),
      set: (n, k, v) => n.setAttribute(k, v === true ? '' : String(v)),
      unset: (n, k) => n.removeAttribute(k),
      text,
      setText,
      html: (n) => n.innerHTML,
      setHtml: (n, s) => { n.innerHTML = s; },
      create: (tag, attrs, parent, before) => {
        const el = doc.createElement(tag);
        Object.keys(attrs || {}).forEach((k) => {
          const v = attrs[k];
          if (v === null || v === undefined || v === false) return;
          el.setAttribute(k, v === true ? '' : String(v));
        });
        parent.insertBefore(el, before || null);
        return el;
      }
    };
  }

  return { domTree };
}));
