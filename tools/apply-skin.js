#!/usr/bin/env node
/* Adds the shared v1 skin (aim-v1.css last in <head>, aim-v1.js before </body>) to every .html page. Idempotent; bumps ?ver= when SKIN_VER changes.
 * Run after editing aim-v1.css/js: python3 tools/build-skin.py && node tools/apply-skin.js */
const fs = require('fs'), path = require('path');
const SKIN_VER = '1.2.1';
const CSS = `<link rel="stylesheet" id="aim-v1-css" href="/wp-content/uploads/elementor/css/aim-v1.css?ver=${SKIN_VER}" media="all">`;
const JS = `<script id="aim-v1-js" src="/wp-content/plugins/elementor/assets/js/aim-v1.js?ver=${SKIN_VER}" defer></script>`;
const root = path.join(__dirname, '..'); let n = 0;
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) {
  if (['node_modules', '.git', 'tools', 'scripts', '.vercel'].includes(f.name)) continue;
  const p = path.join(d, f.name);
  if (f.isDirectory()) walk(p);
  else if (f.name.endsWith('.html') && f.name !== 'wp-login.html') {
    const s = fs.readFileSync(p, 'utf8'); let t = s;
    t = t.replace(/<link rel="stylesheet" id="aim-v1-css"[^>]*>\n?/g, '').replace(/<script id="aim-v1-js"[^>]*><\/script>\n?/g, '');
    t = t.replace(/<\/head>/i, () => CSS + '\n</head>').replace(/<\/body>/i, () => JS + '\n</body>');
    if (t !== s) { fs.writeFileSync(p, t); n++; }
  } } })(root);
console.log('skin applied to ' + n + ' files');
