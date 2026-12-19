/* Protótipo do novo topo das atividades (só em /versao-teste/novo-topo/).
   Monta uma faixa com a cor da disciplina, o título, um resumo de uma frase, os botões
   Explorar / Saiba mais / Quiz e a mesma ilustração do cartão da página inicial.
   A introdução longa fica recolhida em "Saiba mais"; os links de migração vão para o fim da página.
   Nada do conteúdo didático é apagado: só muda de lugar. */
(function () {
  'use strict';
  var DISCIPLINAS = {
    'calculo-1': { nome: 'Cálculo I', cor: 'pessego', link: '/index.php#calculo-1' },
    calculo: { nome: 'Cálculo II e III', cor: 'menta', link: '/index.php#calculo' },
    edt: { nome: 'Equações Diferenciais e Transformadas', cor: 'lilas', link: '/index.php#edt' },
    'algebra-linear': { nome: 'Álgebra Linear', cor: 'azul', link: '/index.php#algebra-linear' }
  };

  function el(tag, cls, texto) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto) e.textContent = texto;
    return e;
  }

  function primeiraFrase(p) {
    var t = (p && p.textContent || '').replace(/\s+/g, ' ').trim();
    var m = t.match(/^.+?[.!?](\s|$)/);
    return m ? m[0].trim() : t;
  }

  function montar() {
    var main = document.querySelector('main');
    var h1 = main && main.querySelector('h1');
    if (!h1 || document.querySelector('.nt-topo')) return;
    var slug = document.body.getAttribute('data-activity') || '';
    var disc = DISCIPLINAS[document.body.getAttribute('data-nav-section')] || DISCIPLINAS.calculo;
    var intro = main.querySelector(':scope > .learning-intro');
    var migracao = main.querySelector(':scope > .aulagraph-point-help');
    var area = main.querySelector('.integral-workspace, .activity-workspace, .local-graph-panel, .activity-controls');

    var topo = el('header', 'nt-topo nt-' + disc.cor);
    var texto = el('div', 'nt-texto');
    var chip = el('a', 'nt-disciplina', disc.nome); chip.href = disc.link;
    var resumo = el('p', 'nt-resumo', primeiraFrase(intro && intro.querySelector('p')));
    var acoes = el('div', 'nt-acoes');

    var explorar = el('a', 'nt-btn nt-btn-principal', 'Explorar');
    explorar.href = '#' + (area && area.id ? area.id : 'nt-area');
    if (area && !area.id) area.id = 'nt-area';
    acoes.append(explorar);

    if (intro) {
      var saiba = el('button', 'nt-btn', 'Saiba mais'); saiba.type = 'button';
      saiba.setAttribute('aria-expanded', 'false');
      var painel = el('div', 'nt-saiba'); painel.id = 'nt-saiba'; painel.hidden = true;
      saiba.setAttribute('aria-controls', painel.id);
      intro.parentNode.insertBefore(painel, intro);
      painel.append(intro);
      saiba.addEventListener('click', function () {
        var abrir = painel.hidden;
        painel.hidden = !abrir;
        saiba.setAttribute('aria-expanded', String(abrir));
        saiba.textContent = abrir ? 'Fechar o texto' : 'Saiba mais';
      });
      acoes.append(saiba);
    }

    var quiz = el('a', 'nt-btn', 'Fazer o quiz'); quiz.href = '/quiz/?atividade=' + encodeURIComponent(slug);
    acoes.append(quiz);

    h1.classList.add('nt-titulo');
    texto.append(chip, h1, resumo, acoes);
    topo.append(texto);

    if (slug) {
      var arte = el('div', 'nt-arte');
      var img = el('img'); img.alt = ''; img.src = '/imagens/inicio/catalogo/' + slug + '.svg';
      img.addEventListener('error', function () { arte.remove(); topo.classList.add('nt-sem-arte'); });
      arte.append(img); topo.append(arte);
    }
    main.insertBefore(topo, main.firstChild);

    // Links de desenvolvimento (versão original, migrações) discretos no fim da atividade.
    if (migracao) { migracao.classList.add('nt-links-fim'); main.append(migracao); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar);
  else montar();
})();
