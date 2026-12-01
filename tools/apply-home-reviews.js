'use strict';
// Rewrites the reviews section of index.html and the review CSS block in post-622.css from tools/reviews-data.js.
// Run: node tools/apply-home-reviews.js   then   node tools/critical-css.js   (post-622.css changed)
const fs = require('fs');
const RV = require('./reviews-data.js');
let h = fs.readFileSync('index.html', 'utf8');
const a = h.search(/<section class="am-strip rvb[^"]*" id="reviews"/);
if (a < 0) throw new Error('reviews section not found');
const b = h.indexOf('</section>', a) + '</section>'.length;
h = h.slice(0, a) + RV.homeSection() + h.slice(b);
fs.writeFileSync('index.html', h);
const cssFile = 'wp-content/uploads/elementor/css/post-622.css';
let c = fs.readFileSync(cssFile, 'utf8');
const block = `/*rvw-start*/\n${RV.CSS}\n.rvb.rvw{padding:56px 0 !important}.rvw-home .rvb-links{display:flex;flex-wrap:wrap;gap:6px 22px}\n/*rvw-end*/`;
c = /\/\*rvw-start\*\//.test(c) ? c.replace(/\/\*rvw-start\*\/[\s\S]*?\/\*rvw-end\*\//, () => block) : c + '\n' + block + '\n';
fs.writeFileSync(cssFile, c);
console.log('home reviews updated:', RV.REVIEWS.length, 'reviews');
