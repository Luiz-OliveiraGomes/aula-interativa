/* Aula Interativa: modo de estudo das listas (ordem e numeração originais). */
(function () {
  'use strict';
  var data = window.AULA_LISTAS || { docs: [], questoes: [] };
  var root = document.getElementById('listas-root');
  var params = new URLSearchParams(location.search);
  var NOMES = window.AULA_ATIVIDADES_NOMES || {};

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function typeset(node) {
    var tries = 0;
    (function go() {
      if (window.MathJax && MathJax.Hub && MathJax.Hub.Queue) MathJax.Hub.Queue(['Typeset', MathJax.Hub, node]);
      else if (++tries < 80) setTimeout(go, 150);
    })();
  }
  function rotulo(q) { return 'Questão ' + q.num + (q.item ? ' ' + q.item + ')' : ''); }

  function linkPdf(url, texto) {
    var a = el('a', 'mat-btn');
    a.textContent = texto;
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }

  function cardQuestao(q, doc) {
    var card = el('article', 'quiz-card lista-q');
    card.id = q.id;
    var head = el('div', 'lista-q-head');
    head.appendChild(el('h3', 'lista-q-title', rotulo(q)));
    if (q.assunto) head.appendChild(el('span', 'lista-tag', q.assunto));
    card.appendChild(head);
    var fonte = doc.titulo + (q.pag ? ', página ' + q.pag : '') + (q.ref ? ' · ' + q.ref : '') + ' · <a href="' + doc.pdf + (q.pag ? '#page=' + q.pag : '') + '" target="_blank" rel="noopener">abrir o original</a>';
    card.appendChild(el('p', 'lista-fonte', 'Fonte: ' + fonte));
    if (q.divergencia) head.appendChild(el('span', 'lista-tag is-warn', 'diverge do gabarito'));
    if (q.enunciado) card.appendChild(el('div', 'quiz-stmt', q.enunciado));
    else card.appendChild(el('div', 'quiz-stmt lista-ref', 'O enunciado deste exercício está na lista original. <a href="' + doc.pdf + (q.pag ? '#page=' + q.pag : '') + '" target="_blank" rel="noopener">Abrir a lista na página ' + (q.pag || '') + '</a>.'));
    if (q.figura) {
      var fig = el('figure', 'lista-fig');
      var img = el('img'); img.src = q.figura; img.alt = q.figuraAlt || 'Figura original do exercício'; img.loading = 'lazy';
      fig.appendChild(img);
      if (q.figuraLegenda) fig.appendChild(el('figcaption', '', q.figuraLegenda));
      card.appendChild(fig);
    }
    var det = el('details', 'quiz-solution');
    det.appendChild(el('summary', '', 'Ver resolução'));
    var body = el('div', 'quiz-solution-body');
    if (q.resposta) body.appendChild(el('p', 'lista-resp', '<strong>Resposta:</strong> ' + q.resposta));
    if (q.passos && q.passos.length) {
      var ol = el('ol', 'quiz-steps');
      q.passos.forEach(function (p) { ol.appendChild(el('li', '', p)); });
      body.appendChild(ol);
    }
    var origem = q.origem === 'professor' ? 'Resolução do professor (transcrita do gabarito).' :
      q.origem === 'gabarito' ? 'A resposta confere com o gabarito do arquivo; passo a passo elaborado para a plataforma.' :
      'Resolução elaborada para a plataforma.';
    body.appendChild(el('p', 'lista-origem', origem));
    if (q.gabarito) body.appendChild(el('p', 'lista-gab' + (q.divergencia ? ' is-diverge' : ''), (q.divergencia ? '⚠ Diverge do gabarito do arquivo, que traz: ' : 'Gabarito do arquivo: ') + q.gabarito));
    if (q.estudo) body.appendChild(el('p', 'lista-estudo', 'Exercício de estudo: a resposta é uma expressão ou depende de interpretação, por isso não tem correção automática no quiz.'));
    if (q.obs) body.appendChild(el('p', 'lista-obs', '<strong>Observação:</strong> ' + q.obs));
    if (q.atividade) body.appendChild(el('p', 'lista-links', '<a href="/' + q.atividade + '/">Atividade relacionada' + (NOMES[q.atividade] ? ': ' + NOMES[q.atividade] : '') + '</a> · <a href="/quiz/?atividade=' + q.atividade + '">Praticar no quiz</a>'));
    det.appendChild(body);
    det.addEventListener('toggle', function () { if (det.open) typeset(det); });
    card.appendChild(det);
    return card;
  }

  function render() {
    root.innerHTML = '';
    root.appendChild(el('h1', '', 'Listas resolvidas'));
    root.appendChild(el('p', 'quiz-lead', 'Escolha uma lista ou prova. O número indica quantas questões podem ser estudadas aqui. A indicação PDF leva aos arquivos do material.'));
    var docId = params.get('doc') || (data.docs[0] && data.docs[0].id);
    var tabs = el('nav', 'lista-tabs'); tabs.setAttribute('aria-label', 'Documentos');
    data.docs.forEach(function (d) {
      var n = data.questoes.filter(function (q) { return q.doc === d.id; }).length;
      var a = el('a', d.id === docId ? 'is-active' : '');
      var label = d.titulo.replace(/ \(.*\)$/, '');
      var badge = el('span');
      badge.textContent = n > 0 ? String(n) : 'PDF';
      a.append(label + ' ', badge);
      a.setAttribute('aria-label', label + (n > 0 ? ', ' + n + (n === 1 ? ' questão no site' : ' questões no site') : ', disponível em PDF'));
      a.href = '?doc=' + d.id; if (d.id === docId) a.setAttribute('aria-current', 'page');
      tabs.appendChild(a);
    });
    root.appendChild(tabs);
    var doc = data.docs.filter(function (d) { return d.id === docId; })[0];
    if (!doc) { root.appendChild(el('p', 'quiz-lead', 'Documento não encontrado.')); return; }
    var info = el('section', 'lista-doc');
    info.appendChild(el('h2', '', doc.titulo));
    info.appendChild(el('p', 'lista-autor', doc.autor));
    info.appendChild(el('p', '', doc.solucoes));
    var arquivos = el('p', 'lista-doc-arquivos');
    if (doc.enunciado) arquivos.appendChild(linkPdf(doc.enunciado, 'Abrir enunciado'));
    arquivos.appendChild(linkPdf(doc.pdf, doc.enunciado ? 'Abrir gabarito' : 'Abrir PDF original'));
    info.appendChild(arquivos);
    root.appendChild(info);
    var qs = data.questoes.filter(function (q) { return q.doc === doc.id; });
    if (!qs.length) return;
    var assuntos = [];
    qs.forEach(function (q) { if (q.assunto && assuntos.indexOf(q.assunto) < 0) assuntos.push(q.assunto); });
    var filtro = null;
    if (assuntos.length > 1) {
      var bar = el('div', 'mat-filter lista-filtro'); bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Filtrar por assunto');
      ['Todos'].concat(assuntos).forEach(function (a, i) {
        var b = el('button', '', a); b.type = 'button'; b.setAttribute('aria-pressed', String(i === 0));
        b.addEventListener('click', function () {
          bar.querySelectorAll('button').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
          filtro = i === 0 ? null : a;
          lista.querySelectorAll('.lista-q').forEach(function (c) { c.hidden = filtro && c.dataset.assunto !== filtro; });
        });
        bar.appendChild(b);
      });
      root.appendChild(bar);
    }
    var lista = el('div', 'lista-questoes');
    qs.forEach(function (q) { var c = cardQuestao(q, doc); c.dataset.assunto = q.assunto || ''; lista.appendChild(c); });
    root.appendChild(lista);
    typeset(lista);
    if (location.hash) { var alvo = document.getElementById(location.hash.slice(1)); if (alvo) { alvo.scrollIntoView(); var d = alvo.querySelector('details'); if (d) d.open = true; } }
  }
  render();
})();
