/* Whitcombe & Harrow — main.js (~2KB)
   Progressive enhancement only: content is fully readable without JS.
   - IntersectionObserver reveal (respecting prefers-reduced-motion)
   - Keeps the open FAQ item inside the viewport on expand
*/
(function () {
  'use strict';

  try {
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var revealed = document.querySelectorAll('.reveal');

    if (reduced || !('IntersectionObserver' in window)) {
      revealed.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        sections.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

      revealed.forEach(function (el) { io.observe(el); });
    }

    /* Keep the open FAQ item inside view on expand (native details/summary). */
    document.querySelectorAll('.faq details').forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) {
          window.setTimeout(function () {
            var r = d.getBoundingClientRect();
            if (r.bottom > window.innerHeight) {
              d.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
            }
          }, 120);
        }
      });
    });
  } catch (err) {
    /* Never let enhancement break the document; content already rendered. */
    if (window.console && console.warn) { console.warn('enhancement skipped:', err); }
  }
})();
