'use strict';
// Restructures the article of a generated course/city page into a conversion-first layout:
// hero with fee card, one <section class="cv-sec"> per H2, FAQ as accordion, closing CTA.
// Text content is not changed; only wrappers and classes are added.
const fs = require('fs');
const path = require('path');
const EARN = `<section class="cv-sec cv-s-earn" id="sec-earn"><div class="cv-in"><h2 id="earn">Learn to earn from AI, not just use it</h2><p>Inside the AI Generalist specialisation you also learn how to make money from AI, with a process to follow for each route. No income is promised: you learn the work, build it, and decide where to use it.</p><ul class="cv-earn-grid"><li><strong>Content automations.</strong> Turn one brief into a steady stream of on-brand posts, emails and pages with a review step you control, for your own channels or for clients.</li><li><strong>AI services.</strong> Package what you can do, such as audits, automations and content systems, into a clear offer with a scope, a price and a delivery checklist.</li><li><strong>And more.</strong> The same skills open other routes. You learn how to pick one, test it small and measure it before you commit time or money.</li></ul><p><a href="/blogs/how-to-make-money-with-ai-processes-and-sops">Read the long guide: how to make money with AI, with processes and SOPs</a></p></div></section>`;
const TOP = `<section class="cv-sec cv-s-glance" id="sec-glance"><div class="cv-in"><h2 id="glance">AIM next to a typical digital marketing course</h2><p>Same questions, asked of every course. The longer comparisons with named providers are lower down this page.</p><div class="aimb-tablewrap cv-glance"><table class="aimb-table"><thead><tr><th>What you check</th><th>AIM</th><th>A typical course</th></tr></thead><tbody>
<tr><td>Fee</td><td>&#8377;5,999 or &#8377;9,999, public on this site, with EMI instalment options</td><td>Often a range, or &ldquo;call us for the fee&rdquo;</td></tr>
<tr><td>Length</td><td>12 weeks: 8 weeks training + 4 weeks internship</td><td>Training only, often without an internship</td></tr>
<tr><td>Hours and format</td><td>100 to 120 hours, live online with expert trainers from industry</td><td>Often recorded lessons or large batches</td></tr>
<tr><td>Doubts</td><td>1-on-1 doubt clearance in English, Hindi, Malayalam and Tamil</td><td>Group Q&amp;A in one language</td></tr>
<tr><td>Pro tools</td><td>Paid pro tools on your own email ID, included in the fee</td><td>Tools are listed or shown in class, not issued to you</td></tr>
<tr><td>AI</td><td>AI in every module, from week 1</td><td>One AI module near the end</td></tr>
<tr><td>Proof of work</td><td>Live projects, agency internship and agency certificate</td><td>Certificate of completion</td></tr>
<tr><td>Risk</td><td>7-day money-back guarantee</td><td>Rarely stated up front</td></tr>
</tbody></table></div></div></section>`;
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
  const hero = `<header class="cv-hero"><div class="cv-hero-in"><div class="cv-hero-copy"><p class="aimb-kicker">${kicker}</p><h1>${h1}</h1><p class="aimb-lead">${lead}</p><p class="cv-earn"><b>Also taught: how to earn from AI</b> through content automations, services and more.</p><div class="cv-actions"><a class="cv-btn" href="/#bonus">See the fee and apply</a><a class="cv-link" href="#sec-plan">See the 12-week plan</a></div><ul class="cv-facts"><li><b>12 weeks</b><span>100 to 120 hours of training, live online</span></li><li><b>1 month</b><span>inside a partner agency</span></li><li><b>9 modules</b><span>AI in every one</span></li><li><b>Earn from AI</b><span>content, automations, services</span></li></ul></div><aside class="cv-fee" aria-label="Fee"><span class="cv-fee-tag">The fee</span><div class="cv-fee-row"><div><b>&#8377;5,999</b><span>Limited tool access</span></div><div><b>&#8377;9,999</b><span>Full tool access</span></div></div><p>Same training and agency internship in both plans. 7-day money-back guarantee.</p><a class="cv-btn" href="/#bonus">See the fee and apply</a></aside></div></header>`;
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
    putAfter(['magnet-band', 'what-sets-aim-apart', 'plan', 'what-you-learn'], EARN);
    if (trainers) { const a = startOf('trainers'); if (a > 0) { const z = endOf('trainers'); o2 = o2.slice(0, a) + o2.slice(z); } }
    const chain = (trainers || '') + (rv ? rv[0] : '');
    // one short table high up; every long comparison sits low on the page, after the fee and before the FAQ
    const cut = (id) => { const a = startOf(id), z = endOf(id); if (a < 0 || z < 0) return ''; const t = o2.slice(a, z); o2 = o2.slice(0, a) + o2.slice(z); return t; };
    const lower = ['compare-institutes', 'aim-vs-academies', 'aim-vs-ai-vibe', 'aim-vs-named-courses', 'aim-specialisation-tracks'].map(cut).join('') + (compare || '');
    putAfter(['earn'], TOP + (tools || ''));
    putBefore(['fee', 'plans', 'faq'], chain);
    putBefore(['faq'], lower);
  }
  if (v2 && !/id="sec-earn"/.test(o2)) {
    for (const id of ['magnet-band', 'what-sets-aim-apart', 'plan', 'what-you-learn', 'faq']) {
      const k = o2.indexOf(`id="sec-${id}"`);
      if (k < 0) continue;
      const e = o2.indexOf('</section>', k) + 10;
      o2 = o2.slice(0, e) + EARN + o2.slice(e);
      break;
    }
  }
  return html.replace(m[0], o2);
}
module.exports = { upgrade };
