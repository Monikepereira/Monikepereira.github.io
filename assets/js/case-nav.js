// Menu do case: marca a parte em que a pessoa está e mantém o item visível no celular.
(function () {
  var navs = document.querySelectorAll('.case-nav');
  if (!navs.length) return;
  function update() {
    navs.forEach(function (nav) {
      if (!nav.offsetParent) return; // idioma escondido
      var links = nav.querySelectorAll('a');
      var current = null;
      links.forEach(function (a) {
        var t = document.querySelector(a.getAttribute('href'));
        if (t && t.getBoundingClientRect().top <= 120) current = a;
      });
      if (!current) current = links[0];
      links.forEach(function (a) {
        var on = a === current;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      var ul = nav.querySelector('ul');
      if (ul.scrollWidth > ul.clientWidth && current.dataset.seen !== '1') {
        links.forEach(function (a) { a.dataset.seen = ''; });
        current.dataset.seen = '1';
        ul.scrollTo({ left: current.offsetLeft - 24, behavior: 'smooth' });
      }
    });
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); }
  }, { passive: true });
  window.addEventListener('resize', update);
  document.querySelectorAll('[data-lang-btn]').forEach(function (b) { b.addEventListener('click', function () { setTimeout(update, 0); }); });
  update();
})();
