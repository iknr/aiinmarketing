'use strict';
// Restructures the article of a generated course/city page into a conversion-first layout:
// hero with fee card, one <section class="cv-sec"> per H2, FAQ as accordion, closing CTA.
// Text content is not changed; only wrappers and classes are added.
const fs = require('fs');
const path = require('path');
// Home page blocks reused on v2 pages, read from index.html at build time so they stay in sync.
function homeBlock(re, id, newId) {
  let h = '';
  try { h = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8'); } catch (e) { return ''; }
  const i = h.search(re);
  if (i < 0) return '';
  const s = h.lastIndexOf('<section', i);
  const e = h.indexOf('</section>', i) + 10;
  return h.slice(s, e).replace(`id="${id}"`, `id="${newId}"`);
}
// Trainer cards as on the home page, plus: LinkedIn link on every card and a "View profile" link to the author page for Kautilya and Kailas.
function trainerBlock(b) {
  if (!b) return b;
  const LI = '<svg width="21" height="21" viewBox="0 0 32 32" aria-label="LinkedIn">';
  // Kailas's card has the LinkedIn badge without a link on the home page: link it here
  b = b.replace(/(Kailas Nath R\s*)(<svg width="21" height="21" viewBox="0 0 32 32" aria-label="LinkedIn">[\s\S]*?<\/svg>)/, '$1<a href="https://www.linkedin.com/in/iamknr" target="_blank" rel="noopener" title="Kailas Nath R on LinkedIn" aria-label="Kailas Nath R on LinkedIn" style="display:inline-flex">$2</a>');
  const view = (slug, name) => `<a class="tr-view" href="/author/${slug}" aria-label="View profile of ${name}">View profile &rarr;</a>`;
  b = b.replace(/(<p class="tr-b">Delivers and audits[^<]*<\/p>)/, '$1' + view('kailasnathr', 'Kailas Nath R'));
  b = b.replace(/(<p class="tr-b">IIT Delhi certified[^<]*<\/p>)/, '$1' + view('kautilyaroshan', 'Kautilya Roshan'));
  return b;
}
function upgrade(html) {
  const m = html.match(/<article class="aimb-article aimb-fw">([\s\S]*?)<\/article>/);
  if (!m) return html;
  let inner = m[1];
  const kicker = (inner.match(/<p class="aimb-kicker">([\s\S]*?)<\/p>/) || [])[1] || '';
  const h1 = (inner.match(/<h1>([\s\S]*?)<\/h1>/) || [])[1] || '';
  const crumbs = (inner.match(/<nav class="aimb-small" aria-label="Breadcrumb">[\s\S]*?<\/nav>/) || [''])[0];
  const lead = (inner.match(/<p class="aimb-lead">([\s\S]*?)<\/p>/) || [])[1] || '';
  const cta = (inner.match(/<aside class="aimb-cta">[\s\S]*?<\/aside>/) || [''])[0];
  let rest = inner.slice(inner.indexOf('</p>', inner.indexOf('class="aimb-lead"')) + 4);
  if (cta) rest = rest.replace(cta, '');
  const parts = rest.split(/(?=<h2 )/).filter((x) => x.trim());
  const secs = parts.map((p, i) => {
    const id = (p.match(/^<h2 id="([^"]+)"/) || [])[1] || 'part-' + i;
    let body = p;
    if (id === 'faq') {
      let k = 0;
      body = body.replace(/<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g, (_, q, a) => `<details class="cv-q"${k++ === 0 ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`);
      body = body.replace(/(<h2 id="faq">[\s\S]*?<\/h2>)/, '$1<div class="cv-faq">') + '</div>';
    }
    return `<section class="cv-sec cv-s-${id.replace(/^(learn-from|work-in)-.*/, '$1')}" id="sec-${id}"><div class="cv-in">${body}</div></section>`;
  });
  const hero = `<header class="cv-hero"><div class="cv-hero-in"><div class="cv-hero-copy"><p class="aimb-kicker">${kicker}</p><h1>${h1}</h1><p class="aimb-lead">${lead}</p><div class="cv-actions"><a class="cv-btn" href="/#bonus">See the fee and apply</a><a class="cv-link" href="#sec-plan">See the 12-week plan</a></div><ul class="cv-facts"><li><b>12 weeks</b><span>live online, Monday to Friday</span></li><li><b>1 month</b><span>inside a partner agency</span></li><li><b>9 modules</b><span>AI in every one</span></li></ul></div><aside class="cv-fee" aria-label="Fee"><span class="cv-fee-tag">The fee</span><div class="cv-fee-row"><div><b>&#8377;5,999</b><span>Limited tool access</span></div><div><b>&#8377;9,999</b><span>Full tool access</span></div></div><p>Same training and agency internship in both plans. 7-day money-back guarantee.</p><a class="cv-btn" href="/#bonus">See the fee and apply</a></aside></div></header>`;
  const cta2 = cta.replace('<aside class="aimb-cta">', '<aside class="aimb-cta cv-cta">').replace('class="aimb-btn"', 'class="aimb-btn cv-btn"');
  // v2 design layer: all generated course and city pages except the site map. Home page is never touched.
  const v2 = html.includes('<link rel="canonical" href="https://aiinmarketing.in/all-pages">') ? '' : ' cv-v2';
  const out = `<article class="aimb-article aimb-fw cv-page${v2}">${crumbs.replace('aimb-small', 'aimb-small cv-crumbs')}${hero}${secs.join('\n')}${cta2}</article>`;
  let o2 = out;
  if (v2 && /id="sec-student-reviews"/.test(o2)) {
    const strip = homeBlock(/<section class="amx-toolstrip"/, 'tool-strip', 'home-tool-strip');
    const tools = homeBlock(/<div class="am-eyebrow">Tools<\/div>/, 'curriculum', 'home-tools');
    const compare = homeBlock(/<div class="am-eyebrow">Compare your options<\/div>/, 'compare', 'home-compare');
    const trainers = trainerBlock(homeBlock(/<div class="am-eyebrow">Your Trainers<\/div>/, 'trainers', 'home-trainers'));
    const endOf = (id) => { const k = o2.indexOf(`id="sec-${id}"`); return k < 0 ? -1 : o2.indexOf('</section>', k) + 10; };
    const startOf = (id) => { const k = o2.indexOf(`id="sec-${id}"`); return k < 0 ? -1 : o2.lastIndexOf('<section', k); };
    const putAfter = (ids, add) => { if (!add) return; for (const id of ids) { const e = endOf(id); if (e > 0) { o2 = o2.slice(0, e) + add + o2.slice(e); return; } } };
    const putBefore = (ids, add) => { if (!add) return; for (const id of ids) { const e = startOf(id); if (e > 0) { o2 = o2.slice(0, e) + add + o2.slice(e); return; } } };
    // pull the reviews out so they can sit right after the trainers
    const rv = o2.match(/<section class="cv-sec cv-s-student-reviews"[\s\S]*?<\/section>\s*(?=<section|<aside)/);
    if (rv) o2 = o2.replace(rv[0], '');
    if (strip) o2 = o2.replace('</header>', '</header>' + strip);
    // lead magnet band higher up: a second copy of the syllabus form with its own field ids
    const gb = o2.match(/<div id="free-guide-box" class="aimp-mag">[\s\S]*?<\/form><\/div>/);
    if (gb) {
      const band = '<section class="cv-sec cv-s-magnet-band" id="sec-magnet-band"><div class="cv-in">' +
        gb[0].replace('id="free-guide-box"', 'id="free-guide-box-top"').replace(/id="([a-z0-9-]+)-([nep])"/g, 'id="$1-top-$2"').replace(/for="([a-z0-9-]+)-([nep])"/g, 'for="$1-top-$2"') + '</div></section>';
      putAfter(['what-sets-aim-apart', 'plan', 'what-you-learn'], band);
    }
    if (trainers) { const a = startOf('trainers'); if (a > 0) { const z = endOf('trainers'); o2 = o2.slice(0, a) + o2.slice(z); } }
    const chain = (trainers || '') + (rv ? rv[0] : '');
    putAfter(['compare-institutes'], (compare || '') + (tools || ''));
    putBefore(['fee', 'plans', 'faq'], chain);
  }
  return html.replace(m[0], o2);
}
module.exports = { upgrade };
