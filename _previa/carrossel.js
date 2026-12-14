/* Prévia 8081: carrossel paginado (4 cartões por grupo) em cada capa de disciplina. */
(function () {
  'use strict';
  var TEMPO = 4000;
  var reduzido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function iniciarCarrossel(raiz) {
    var n = Number(raiz.dataset.grupos);
    if (n < 2) return;
    var trilho = raiz.querySelector('.carrossel-trilho');
    var grupos = Array.prototype.slice.call(raiz.querySelectorAll('.carrossel-grupo'));
    var pontos = Array.prototype.slice.call(raiz.querySelectorAll('.carrossel-ponto'));
    var botaoPausa = raiz.querySelector('.carrossel-pausa');
    var status = raiz.querySelector('.carrossel-status');
    var atual = 0, timer = null;
    var pausaManual = reduzido, focado = false, sobre = false, visivel = false;

    function mostrar(i, anunciar) {
      atual = (i + n) % n;
      trilho.style.transform = 'translateX(' + (-100 * atual) + '%)';
      grupos.forEach(function (g, k) {
        var ativo = k === atual;
        if (ativo) { g.removeAttribute('inert'); g.removeAttribute('aria-hidden'); }
        else { g.setAttribute('inert', ''); g.setAttribute('aria-hidden', 'true'); }
        // Reforço para navegadores sem "inert": cartões ocultos fora do Tab.
        g.querySelectorAll('a').forEach(function (a) { if (ativo) a.removeAttribute('tabindex'); else a.setAttribute('tabindex', '-1'); });
      });
      pontos.forEach(function (p, k) { if (k === atual) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current'); });
      if (anunciar && status) status.textContent = 'Grupo ' + (atual + 1) + ' de ' + n;
    }
    function rodando() { return !pausaManual && !focado && !sobre && visivel && !document.hidden; }
    function agendar() {
      clearTimeout(timer); timer = null;
      if (rodando()) timer = setTimeout(function () { mostrar(atual + 1, false); agendar(); }, TEMPO);
    }
    function atualizarPausa() {
      botaoPausa.textContent = pausaManual ? 'Reproduzir' : 'Pausar';
      botaoPausa.setAttribute('aria-label', pausaManual ? 'Retomar a troca automática' : 'Pausar a troca automática');
      botaoPausa.setAttribute('aria-pressed', pausaManual ? 'true' : 'false');
    }

    raiz.querySelector('.carrossel-anterior').addEventListener('click', function () { mostrar(atual - 1, true); agendar(); });
    raiz.querySelector('.carrossel-proximo').addEventListener('click', function () { mostrar(atual + 1, true); agendar(); });
    pontos.forEach(function (p, k) { p.addEventListener('click', function () { mostrar(k, true); agendar(); }); });
    botaoPausa.addEventListener('click', function () { pausaManual = !pausaManual; atualizarPausa(); agendar(); });
    raiz.addEventListener('keydown', function (ev) {
      if (ev.target.closest('.carrossel-pontos') || ev.target.closest('.carrossel-grupo')) {
        if (ev.key === 'ArrowRight') { ev.preventDefault(); mostrar(atual + 1, true); agendar(); }
        if (ev.key === 'ArrowLeft') { ev.preventDefault(); mostrar(atual - 1, true); agendar(); }
      }
    });
    // Pausa durante foco ou interação na área e quando a capa sai da tela.
    var capa = raiz.closest('.capa') || raiz;
    capa.addEventListener('focusin', function () { focado = true; agendar(); });
    capa.addEventListener('focusout', function (ev) { if (!capa.contains(ev.relatedTarget)) { focado = false; agendar(); } });
    capa.addEventListener('pointerenter', function () { sobre = true; agendar(); });
    capa.addEventListener('pointerleave', function () { sobre = false; agendar(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visivel = es[0].isIntersecting && es[0].intersectionRatio === 1; agendar(); }, { threshold: 1 }).observe(capa);
    }
    document.addEventListener('visibilitychange', agendar);

    atualizarPausa();
    mostrar(0, false);
    agendar();
  }

  // "Ver mais": abre a lista completa da disciplina (o catálogo original).
  var listaAberta = null;
  var origemLista = null;

  function fecharLista() {
    if (!listaAberta) return;
    listaAberta.classList.remove('is-aberta');
    origemLista.replaceWith(listaAberta);
    listaAberta = null;
    origemLista = null;
  }

  function abrirLista(id, rolar) {
    var lista = document.getElementById(id);
    var capa = document.getElementById(id.replace(/^lista-/, ''));
    if (!lista || !capa) return;
    if (lista !== listaAberta) {
      fecharLista();
      origemLista = document.createComment('Posição original da lista');
      lista.before(origemLista);
      capa.after(lista);
      lista.classList.add('is-aberta');
      listaAberta = lista;
    }
    if (rolar) lista.scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth', block: 'start' });
  }

  function agruparMenu(titulo, itens) {
    var nav = document.getElementById('home-navigation');
    if (!nav || nav.hasAttribute('data-menu-agrupado')) return;
    var links = itens.map(function (item) { return nav.querySelector('a[href="' + item[0] + '"]'); });
    if (links.some(function (link) { return !link; })) return;
    var grupo = document.createElement('details');
    grupo.className = 'previa-menu-grupo';
    var resumo = document.createElement('summary');
    resumo.textContent = titulo;
    var submenu = document.createElement('div');
    grupo.append(resumo, submenu);
    links[0].before(grupo);
    links.forEach(function (link, i) {
      link.textContent = itens[i][1];
      submenu.append(link);
      link.addEventListener('click', function () { grupo.open = false; });
    });
    grupo.addEventListener('toggle', function () {
      if (grupo.open) nav.querySelectorAll('.previa-menu-grupo[open]').forEach(function (outro) {
        if (outro !== grupo) outro.open = false;
      });
    });
    grupo.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && grupo.open) {
        ev.preventDefault();
        grupo.open = false;
        resumo.focus();
      }
    });
    document.addEventListener('click', function (ev) {
      if (!grupo.contains(ev.target)) grupo.open = false;
    });
  }

  function montarDestaques() {
    var destaque = document.getElementById('featured-activities');
    if (!destaque) return;
    var cards = Array.from(destaque.querySelectorAll('.featured-card'));
    var controlesOriginais = document.querySelector('#capas .carrossel-controles');
    if (!cards.length || !controlesOriginais) return;
    var rotulos = {calc1: 'Cálculo I', calculo: 'Cálculo II e III', edt: 'EDT', algebra: 'Álgebra Linear'};
    var links = [
      'calc1-limites/', 'integral-dupla/', 'edt-laplace/',
      'calc1-derivada/', 'coordenadas-cilindricas/', 'independencia-linear/',
      'calc1-volume-revolucao/', 'stokes/', 'edt-segunda-ordem/'
    ];
    links.forEach(function (href) {
      var original = document.querySelector('#catalog .activity-card[href="' + href + '"]');
      if (!original) return;
      var card = cards[0].cloneNode(true);
      card.href = original.href;
      card.querySelector('.featured-image').replaceChildren(original.querySelector('img').cloneNode(true));
      card.querySelector('.subject-label').textContent = rotulos[original.closest('[data-catalog-category]').dataset.catalogCategory];
      card.querySelector('h3').textContent = original.querySelector('h3').textContent;
      card.querySelector('p').textContent = original.querySelector('p').textContent;
      cards.push(card);
    });
    if (cards.length <= 3) return;
    var carrossel = document.createElement('div');
    carrossel.className = 'carrossel destaque-carrossel';
    carrossel.dataset.grupos = Math.ceil(cards.length / 3);
    var janela = document.createElement('div');
    janela.className = 'carrossel-janela';
    var trilho = document.createElement('div');
    trilho.className = 'carrossel-trilho';
    var controles = controlesOriginais.cloneNode(true);
    var pontos = controles.querySelector('.carrossel-pontos');
    var modeloPonto = pontos.firstElementChild;
    pontos.replaceChildren();
    for (var i = 0; i < cards.length; i += 3) {
      var grupo = document.createElement('div');
      grupo.className = 'carrossel-grupo featured-grid';
      grupo.append(...cards.slice(i, i + 3));
      trilho.append(grupo);
      var ponto = modeloPonto.cloneNode(true);
      ponto.setAttribute('aria-label', 'Grupo ' + (i / 3 + 1) + ' de ' + carrossel.dataset.grupos);
      pontos.append(ponto);
    }
    janela.append(trilho);
    carrossel.append(janela, controles);
    destaque.classList.remove('featured-grid');
    destaque.replaceChildren(carrossel);
  }

  function iniciar() {
    agruparMenu('Cálculo', [['#calculo-1', 'Cálculo I'], ['#calculo', 'Cálculo II e III']]);
    agruparMenu('Materiais', [['materiais/', 'Materiais de estudo'], ['listas/', 'Listas']]);
    montarDestaques();
    document.querySelectorAll('.carrossel').forEach(iniciarCarrossel);
    document.querySelectorAll('[data-abrir-lista]').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        abrirLista(a.dataset.abrirLista, true);
        history.replaceState(null, '', '#' + a.dataset.abrirLista);
      });
    });
    document.querySelectorAll('[data-fechar-lista]').forEach(function (a) {
      a.textContent = '↑';
      a.setAttribute('aria-label', 'Recolher atividades e voltar à capa');
      a.title = 'Recolher atividades';
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        var capa = document.getElementById(a.hash.slice(1));
        history.replaceState(null, '', a.hash);
        fecharLista();
        if (capa) {
          capa.querySelector('[data-abrir-lista]')?.focus({ preventScroll: true });
          capa.scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth', block: 'start' });
        }
      });
    });
    if (/^#lista-/.test(location.hash)) abrirLista(location.hash.slice(1), true);

    // Busca e filtros do catálogo: mostram as listas completas e escondem as capas.
    var busca = document.getElementById('activity-search');
    function modoBusca() {
      var filtro = document.querySelector('[data-category][aria-pressed="true"]');
      var ativo = (busca && busca.value.trim() !== '') || (filtro && filtro.dataset.category !== 'all');
      if (ativo && listaAberta) { history.replaceState(null, '', '#atividades'); fecharLista(); }
      document.body.classList.toggle('previa-busca', !!ativo);
    }
    if (busca) busca.addEventListener('input', function () { setTimeout(modoBusca, 0); });
    document.querySelectorAll('[data-category]').forEach(function (b) { b.addEventListener('click', function () { setTimeout(modoBusca, 0); }); });
    document.querySelectorAll('#home-navigation a[href^="#"]').forEach(function (a) { a.addEventListener('click', function () { setTimeout(modoBusca, 0); }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
