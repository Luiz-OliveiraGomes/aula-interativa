/*
 * Aula Interativa: progresso do aluno na página inicial, de forma discreta.
 * Só com login: lê da conta (js/aluno-progresso.js → api/progresso.php) as atividades abertas, as recentes e as notas.
 * Mostra uma linha "↻ Continuar: ..." acima da busca e um pequeno ✓ nos cartões já abertos.
 * Sem login, não pede nada ao servidor e a página fica como antes.
 */
(function () {
  'use strict';

  function el(tag, cls, texto) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (texto !== undefined) n.textContent = texto;
    return n;
  }
  function slugDoCartao(a) {
    var href = (a.getAttribute('href') || '').replace(/^\.?\//, '').replace(/index\.html$/, '').replace(/\/$/, '');
    try { href = decodeURIComponent(href); } catch (e) {}
    return href.indexOf('/') === -1 ? href.normalize('NFC') : '';
  }
  function haQuanto(ms) {
    var min = Math.max(0, Math.round((Date.now() - ms) / 60000));
    if (min < 1) return 'agora há pouco';
    if (min < 60) return 'há ' + min + ' min';
    var h = Math.round(min / 60);
    if (h < 24) return 'há ' + h + ' h';
    var d = Math.round(h / 24);
    return d === 1 ? 'ontem' : 'há ' + d + ' dias';
  }

  var CSS = [
    '.progresso-linha{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:-6px 0 16px;color:#6b5a78;font-size:14px;line-height:1.5}',
    'html[data-tema="escuro"] .progresso-linha{color:#b8a8c6}',
    '.progresso-linha-rotulo{font-weight:600}',
    '.progresso-linha a{color:#5b1491;text-decoration:none;border-bottom:1px solid rgba(129,23,203,.25)}',
    '.progresso-linha a:hover{border-bottom-color:currentColor}',
    '.progresso-linha a:focus-visible{outline:2px solid #a64ae2;outline-offset:2px;border-radius:3px}',
    'html[data-tema="escuro"] .progresso-linha a{color:#d2b4ff;border-bottom-color:rgba(210,180,255,.3)}',
    '.progresso-linha-sep{opacity:.5}',
    '.progresso-linha-total{margin-left:auto;font-size:13px}',
    '.activity-card .activity-image{position:relative}',
    '.progresso-visto{position:absolute;right:10px;top:10px;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.9);color:#1d6b46;font:700 12px/1 "DM Sans",sans-serif;box-shadow:0 1px 3px rgba(0,0,0,.12)}',
    'html[data-tema="escuro"] .progresso-visto{background:rgba(19,37,32,.9);color:#9ce0bd}',
    '@media (max-width:600px){.progresso-linha-total{margin-left:0}}'
  ].join('\n');

  function mostrar(conta) {
    var secao = document.getElementById('atividades');
    if (!secao || !conta) return;
    var estilo = el('style'); estilo.textContent = CSS; document.head.append(estilo);
    var abertasConta = conta.atividades || {}, notas = conta.notas || {};

    // Cartões do catálogo: título de cada atividade e um pequeno ✓ nas já abertas.
    var info = {}, abertas = 0;
    document.querySelectorAll('[data-catalog-category] .activity-card').forEach(function (a) {
      var slug = slugDoCartao(a);
      if (!slug) return;
      if (!info[slug]) {
        info[slug] = { titulo: a.dataset.title || (a.querySelector('h3') || {}).textContent || slug };
        if (abertasConta[slug]) abertas++;
      }
      if (!abertasConta[slug]) return;
      var img = a.querySelector('.activity-image');
      if (!img || img.querySelector('.progresso-visto')) return;
      var n = typeof notas[slug] === 'number' ? notas[slug] : null;
      var visto = el('span', 'progresso-visto', '✓');
      visto.title = 'Você já abriu esta atividade' + (n === null ? '' : ' · melhor nota no quiz: ' + n + '%');
      visto.setAttribute('aria-label', visto.title);
      img.append(visto);
    });

    var lista = (conta.recentes || []).filter(function (r) { return r && info[r.slug]; }).slice(0, 3);
    if (!lista.length) return;

    var linha = el('p', 'progresso-linha');
    linha.append(el('span', 'progresso-linha-rotulo', '↻ Continuar:'));
    lista.forEach(function (r, i) {
      if (i) linha.append(el('span', 'progresso-linha-sep', '·'));
      var a = el('a', '', info[r.slug].titulo);
      a.href = '/' + encodeURIComponent(r.slug) + '/';
      a.title = 'Aberta ' + haQuanto(Number(r.em) || 0);
      linha.append(a);
    });
    var total = el('a', 'progresso-linha-total', abertas + ' de ' + Object.keys(info).length + ' atividades abertas');
    total.href = '/aluno/';
    total.title = 'Guardado na sua conta · Minha conta';
    linha.append(total);

    var ferramentas = secao.querySelector('.catalog-tools');
    if (ferramentas) ferramentas.before(linha);
    else secao.prepend(linha);
  }

  function iniciar() {
    if (!window.AulaAluno || !document.getElementById('atividades')) return;
    window.AulaAluno.estado().then(mostrar);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
