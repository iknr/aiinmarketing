/* AIM v1 skin behaviour: page-type tag, scroll progress, reveal on scroll, stacking cards, cursor glow. Restyle only. */
(function () {
  'use strict';
  var d = document, b = d.body; if (!b) return;
  var p = location.pathname.replace(/\/+$/, '') || '/';
  var t = 'other';
  if (p === '/') t = 'home';
  else if (/^\/digital-marketing-course\/.+/.test(p)) t = 'city';
  else if (/^\/author\//.test(p)) t = 'author';
  else if (/^\/blogs(\/|$)/.test(p)) t = 'blog';
  else if (p === '/about') t = 'about';
  else if (/course|projects|resume|freelancing/.test(p)) t = 'course';
  b.setAttribute('data-v1', t);
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  try {
    var bar = d.createElement('div'); bar.className = 'v1-progress'; b.appendChild(bar);
    var tick = function () { var h = d.documentElement.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')'; };
    addEventListener('scroll', tick, { passive: true }); tick();
  } catch (e) {}
  if (reduce || !('IntersectionObserver' in window)) return;
  var sel = '.am-card,.cv-q,.rvw-c,.aimp-card,.amx-feat-card,.pj-c,.tr-c,.ab-card,.ab-tcard,.aimb-pcard,.au-fc,.md-c,.lab-b,.ak-c,.ac-c,.pp-c,.pl-c,.ph-c,.amx-tablewrap,.aimb-tablewrap,.am-bandcell,.cv-facts li,.cv-s-plan li,.cv-s-projects li,.cv-s-how-we-teach li,.cv-s-what-you-build li,.cv-s-what-sets-aim-apart li,.cv-s-earn li,.am-sec-head,.cv-sec>h2,.aimb-article>h2,.aimb-takeaways,.aimb-toc,.aimb-authors,.aimb-cta,.cv-cta';
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('v1-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  var n = 0;
  d.querySelectorAll(sel).forEach(function (el) {
    if (el.closest('.am-hero,.amx-hero,.cv-hero,.aimh-top,.aimh-header')) return;
    var r = el.getBoundingClientRect(); if (r.top < innerHeight * 0.9 && scrollY < 40) return;
    el.classList.add('v1-rv'); el.style.setProperty('--v1-d', ((n++ % 4) * 70) + 'ms'); io.observe(el);
  });
  /* stacking cards: lists of 3 to 12 plan or module cards that fit on screen when stacked */
  var stackSel = '.cv-s-plan ul,.cv-s-what-you-build ul,.cv-s-projects ul';
  if (innerWidth > 760) d.querySelectorAll(stackSel).forEach(function (ul) {
    var kids = ul.children; if (kids.length < 3 || kids.length > 12) return;
    ul.classList.add('v1-stack');
    Array.prototype.forEach.call(kids, function (k, i) { k.style.setProperty('--v1-i', i); k.classList.remove('v1-rv'); });
    var on = function () {
      var rs = ul.getBoundingClientRect(); if (rs.bottom < 0 || rs.top > innerHeight) return;
      Array.prototype.forEach.call(kids, function (k, i) {
        var nx = kids[i + 1]; var s = 1, br = 1;
        if (nx) { var dist = nx.getBoundingClientRect().top - k.getBoundingClientRect().top; var q = Math.max(0, Math.min(1, 1 - dist / (k.offsetHeight + 40))); s = 1 - q * 0.05; br = 1 - q * 0.08; }
        k.style.setProperty('--v1-s', s.toFixed(3)); k.style.setProperty('--v1-b', br.toFixed(3));
      });
    };
    addEventListener('scroll', on, { passive: true }); on();
  });
  /* cursor glow */
  d.addEventListener('pointermove', function (e) { var c = e.target.closest && e.target.closest('.am-card,.cv-fee,.ab-card,.aimp-card'); if (!c) return; var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }, { passive: true });
})();
