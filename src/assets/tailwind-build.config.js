/**
 * Tailwind build config. It is only for the precompiled CSS of the self-contained offline file. The page does not use it at run time.
 * In this version Tailwind styles the spec area and the page tools only. The prototype uses the design system of its adapter.
 * It scans only the skeleton source in shell/ (shell.html, skeleton-spec.html and js/). It does not point to a prototype on any one computer.
 * After you change a class in the shell, rebuild assets/tailwind.css first. Then run scripts/build-offline.js to refresh template.html.
 */
const path = require('path');

module.exports = {
  content: [
    path.join(__dirname, '..', 'shell', 'shell.html'),
    path.join(__dirname, '..', 'shell', 'skeleton-spec.html'),
    path.join(__dirname, '..', 'shell', 'js', '*.js'),
  ],
  theme: { extend: {} },
  // Add what the page needs for pseudo-elements (a placeholder, for example) below. No special plugin is in use now.
  plugins: [],
};
