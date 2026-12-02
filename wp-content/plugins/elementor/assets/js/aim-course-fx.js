/* Course page motion: reading progress bar, scroll reveal, one open module at a time. No text, no tracking, no network. */
(function () {
  'use strict';
  try {
    var page = document.querySelector('.cv-v2');
    if (!page) return;
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var bar = document.createElement('div');
    bar.className = 'cv-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var tick = false;
    function paint() {
      tick = false;
      var d = document.documentElement;
      var max = d.scrollHeight - d.clientHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, d.scrollTop / max) : 0) + ')';
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(paint); } }, { passive: true });
    paint();
    if (!calm && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('cv-seen'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px' });
      var kids = page.querySelectorAll('.cv-sec .cv-in > *');
      document.documentElement.classList.add('cv-fx');
      kids.forEach(function (k) { io.observe(k); });
      setTimeout(function () { kids.forEach(function (k) { k.classList.add('cv-seen'); }); }, 4000);
    }
    var mods = page.querySelectorAll('.cv-s-syllabus details.cv-q');
    mods.forEach(function (m) {
      m.addEventListener('toggle', function () {
        if (!m.open) return;
        mods.forEach(function (o) { if (o !== m) o.open = false; });
      });
    });
    var all = page.querySelector('.tl-all');
    if (all && window.matchMedia) { var mq = matchMedia('(max-width:820px)'); all.open = !mq.matches; }
  } catch (e) { /* decoration only */ }
})();
