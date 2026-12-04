// Troca de idioma EN | PT, menu do celular e filtros da Home.
(function () {
  var root = document.documentElement;

  function setLang(lang) {
    root.classList.toggle('pt', lang === 'pt');
    root.lang = lang === 'pt' ? 'pt-BR' : 'en';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.langBtn === lang));
    });
    var t = document.querySelector('meta[name="title-' + lang + '"]');
    if (t) document.title = t.content;
  }
  document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.langBtn); });
  });
  setLang(root.classList.contains('pt') ? 'pt' : 'en');

  // Menu do celular
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('main-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Filtros
  var filters = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('[data-cat]');
  var empty = document.querySelector('.empty');
  filters.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.href) { location.href = b.dataset.href; return; }
      var f = b.dataset.filter, shown = 0;
      filters.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      cards.forEach(function (c) {
        var ok = f === 'all' || c.dataset.cat.split(' ').indexOf(f) !== -1;
        c.hidden = !ok; if (ok) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    });
  });

  // Filtro vindo do menu (index.html?f=ux#work)
  function applyFilter(k) {
    var b = document.querySelector('[data-filter="' + k + '"]');
    if (b && !b.dataset.href) {
      b.click();
      var row = b.parentNode;
      if (row.scrollWidth > row.clientWidth) row.scrollLeft = b.offsetLeft - row.offsetLeft - 16;
    }
    return !!b;
  }
  var q = (location.search.match(/[?&]f=([a-z]+)/) || [])[1];
  if (q) applyFilter(q);
  document.querySelectorAll('[data-go-filter]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!filters.length) return;
      e.preventDefault();
      applyFilter(a.dataset.goFilter);
      if (history.replaceState) history.replaceState(null, '', a.getAttribute('href'));
      var w = document.getElementById('work');
      if (w) w.scrollIntoView({ behavior: 'smooth' });
    });
  });
})();
