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

// Rodapé: clicar no e-mail copia o endereço (em vez de abrir o app de e-mail). 11/12/2026
(function(){
  function copiaAntiga(texto){
    var t = document.createElement('textarea'); t.value = texto; t.setAttribute('readonly', '');
    t.style.position = 'fixed'; t.style.top = '0'; t.style.opacity = '0'; document.body.appendChild(t); t.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch(e) {}
    document.body.removeChild(t); return ok;
  }
  function copiar(texto){
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto).catch(function(){ if (!copiaAntiga(texto)) throw new Error('x'); });
    }
    return copiaAntiga(texto) ? Promise.resolve() : Promise.reject();
  }
  document.querySelectorAll('.copy-email').forEach(function(a){
    var aviso = a.querySelector('.copied'), timer;
    function mostra(msg, ok){
      aviso.textContent = msg; a.classList.add('is-copied'); a.classList.toggle('copy-ok', ok);
      clearTimeout(timer);
      timer = setTimeout(function(){ a.classList.remove('is-copied', 'copy-ok'); aviso.textContent = ''; }, ok ? 2200 : 4000);
    }
    a.addEventListener('click', function(e){
      e.preventDefault();
      var pt = document.documentElement.classList.contains('pt');
      copiar(a.getAttribute('data-copy')).then(function(){
        mostra(pt ? 'E-mail copiado!' : 'E-mail copied!', true);
      }, function(){
        // não deu para copiar: deixa o e-mail selecionado para copiar pelo teclado
        var r = document.createRange(), n = a.childNodes;
        for (var k = 0; k < n.length; k++) if (n[k].nodeType === 3 && n[k].nodeValue.indexOf('@') > -1) { r.selectNodeContents(n[k]); break; }
        var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
        var mac = /Mac|iPhone|iPad/.test(navigator.platform);
        mostra((pt ? 'Selecionado. Copie com ' : 'Selected. Copy with ') + (mac ? '⌘C' : 'Ctrl+C'), false);
      });
    });
  });
})();
