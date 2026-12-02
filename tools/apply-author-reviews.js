'use strict';
// Adds each trainer's LinkedIn recommendations to their author page. Idempotent: replaces the block when it exists.
// Run: node tools/apply-author-reviews.js   then   node scripts/inject-gtm.js
const fs = require('fs');
const RV = require('./reviews-data.js');
const PAGES = [
  ['author/kailasnathr.html', 'K', 'Kailas Nath R', RV.LI_KNR_URL],
  ['author/kautilyaroshan.html', 'R', 'Kautilya Roshan', RV.LI_KR_URL],
];
const EXTRA = '.au-recs{padding:40px 0 20px}.au-recs .au-in{max-width:1080px;margin:0 auto;padding:0 22px;box-sizing:border-box}.au-recs h2{margin:0 0 10px !important}.au-recs>.au-in>p{margin:0 0 22px;font-size:17px}.au-recs .rvw{margin-top:8px}';
for (const [f, who, name, url] of PAGES) {
  let h = fs.readFileSync(f, 'utf8');
  h = h.replace(/<section class="au-sec au-recs"[\s\S]*?<\/section>\s*(?=<section class="au-sec au-arts")/, '');
  h = h.replace(/<style id="aim-author-rvw">[\s\S]*?<\/style>/, '');
  const block = RV.authorBlock(who, name, url);
  const i = h.indexOf('<section class="au-sec au-arts"');
  if (i < 0) throw new Error(f + ': articles section not found');
  h = h.slice(0, i) + block + '\n' + h.slice(i);
  h = h.replace('</head>', `<style id="aim-author-rvw">${RV.CSS}${EXTRA}</style>\n</head>`);
  fs.writeFileSync(f, h);
  console.log(f, 'ok');
}
