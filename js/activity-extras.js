/*
 * Aula Interativa: trilha sugerida, navegação entre atividades e autoavaliação.
 * Não altera gráficos nem scripts das atividades: só acrescenta blocos fora das construções.
 */
(function () {
  'use strict';
  var AULAGRAPH_PREVIEW = new Set(["IntersecaoPlano", "LILD", "PlanoTangente", "SomaDiretaR2", "SomaDiretaR3", "calc1-area-entre-curvas", "calc1-derivada", "campo-eletrico", "campo-vetorial", "coordenadas-cilindricas", "coordenadas-esfericas", "fluxo", "funcoes-vetoriais", "independencia-linear", "integral-dupla", "integral-linha", "integral-tripla", "intersecao-quadricas", "interseçao-hiperboloide2", "limite-duas-var", "operadores-lineares", "polares-3d", "projecao", "riemann", "riemann-3d", "rotacao-de-vetores", "secoes-conicas", "serie-potencia", "stokes", "superficie-de-revolucao"]);

  // Trilha sugerida (ordem didática). [pasta, título curto, pré-requisitos]
  var TRAILS = {
    algebra: {
      name: 'Álgebra Linear',
      items: [
        ['independencia-linear', 'Independência Linear', 'vetores no plano, múltiplo escalar'],
        ['LILD', 'Dependência e Independência Linear em Rn', 'independência linear, matrizes'],
        ['SomaDiretaR2', 'Soma Direta em R²', 'subespaços, combinação linear'],
        ['SomaDiretaR3', 'Soma Direta em R³', 'soma direta em R², dimensão'],
        ['rotacao-de-vetores', 'Rotação de vetores', 'vetores em R³, seno e cosseno'],
        ['operadores-lineares', 'Operadores Lineares', 'vetores no plano, transformação linear'],
        ['transformacoes-lineares', 'Transformações lineares e não lineares', 'operadores lineares, matrizes 2×2'],
        ['secoes-conicas', 'Seções Cônicas', 'distância entre pontos, equações do 2º grau'],
        ['IntersecaoPlano', 'Interseção de cone duplo com plano', 'seções cônicas, equação do plano'],
        ['intersecao-quadricas', 'Interseção de planos com quádricas', 'seções cônicas, superfícies quádricas'],
        ['interseçao-hiperboloide2', 'Interseção com hiperboloide de duas folhas', 'interseção com quádricas']
      ]
    },
    calculo: {
      name: 'Cálculo',
      items: [
        ['curvasPlanas', 'Curvas planas em coordenadas polares', 'coordenadas polares, seno e cosseno'],
        ['polares-3d', 'Curvas polares em 3D', 'curvas polares planas'],
        ['cicloides', 'Ciclóides', 'equações paramétricas'],
        ['riemann', 'Integração por Soma de Riemann', 'área, noção de integral definida'],
        ['serie-geometrica', 'Séries Geométricas', 'progressão geométrica, limite'],
        ['serie-potencia', 'Série de Potência', 'séries geométricas'],
        ['funcoes-vetoriais', 'Funções Vetoriais', 'equações paramétricas, derivada'],
        ['cinematica', 'Cinemática de partícula no R³', 'funções vetoriais, derivada'],
        ['superficie-de-revolucao', 'Superfície de Revolução', 'gráficos de funções, rotação em torno de um eixo'],
        ['superficies-quadricas', 'Superfícies quádricas', 'cônicas e coordenadas no espaço'],
        ['curvas-de-nivel', 'Curvas de nível', 'funções de duas variáveis'],
        ['superficies-de-nivel', 'Superfícies de nível', 'curvas de nível e coordenadas no espaço'],
        ['projecoes-de-superficies', 'Projeções de superfícies nos planos coordenados', 'superfícies e planos coordenados'],
        ['limite-duas-var', 'Limite de Duas Variáveis', 'limite de uma variável, funções de duas variáveis'],
        ['derivadas-parciais', 'Derivadas parciais', 'derivadas de uma variável'],
        ['PlanoTangente', 'Plano Tangente', 'derivadas parciais, equação do plano'],
        ['coordenadas-cilindricas', 'Coordenadas Cilíndricas', 'coordenadas polares'],
        ['coordenadas-esfericas', 'Coordenadas Esféricas', 'coordenadas cilíndricas'],
        ['projecao', 'Projeção de sólidos', 'sólidos no espaço, planos coordenados'],
        ['riemann-3d', 'Integração dupla por Soma de Riemann', 'Soma de Riemann, funções de duas variáveis'],
        ['integral-dupla', 'Integrais duplas', 'Soma de Riemann dupla, integral definida'],
        ['integral-tripla', 'Integrais triplas', 'integrais duplas'],
        ['campo-vetorial', 'Campo vetorial', 'vetores, funções de duas variáveis'],
        ['campo-eletrico', 'Campo elétrico de um dipolo', 'campos vetoriais'],
        ['integral-linha', 'Integral de linha de campo escalar', 'funções vetoriais, comprimento de arco'],
        ['super-parametrica', 'Superfícies Paramétricas', 'funções vetoriais, produto vetorial'],
        ['fluxo', 'Fluxo através de um plano', 'produto escalar, vetor normal'],
        ['fluxo-parametrico', 'Fluxo em Superfícies Paramétricas', 'fluxo em um plano, superfícies paramétricas'],
        ['teorema-da-divergencia', 'Teorema da Divergência', 'fluxo e integrais triplas'],
        ['stokes', 'Teorema de Stokes', 'integral de linha, fluxo, rotacional'],
        ['conchas-raup', 'Conchas de Raup', 'superfícies paramétricas, crescimento exponencial']
      ]
    },
    calc1: {
      name: 'Cálculo I',
      items: [
        ['calc1-limites', 'Limites e continuidade', 'funções, gráficos'],
        ['calc1-derivada', 'Derivada: da secante à tangente', 'limites, inclinação de retas'],
        ['calc1-taylor', 'Polinômios de Taylor', 'derivadas de ordem superior'],
        ['calc1-otimizacao', 'Otimização', 'derivada, pontos críticos'],
        ['calc1-area-entre-curvas', 'Área entre curvas e centroide', 'integral definida, Teorema Fundamental'],
        ['calc1-volume-revolucao', 'Volume de sólidos de revolução', 'área entre curvas'],
        ['calc1-comprimento-arco', 'Comprimento de arco', 'integral definida, derivada'],
        ['calc1-integrais-improprias', 'Integrais impróprias', 'integral definida, limites no infinito']
      ]
    },
    edt: {
      name: 'Equações Diferenciais',
      items: [
        ['edt-campo-direcoes', 'Campo de direções e EDOs de 1ª ordem', 'derivada, integral'],
        ['edt-segunda-ordem', 'Oscilador de 2ª ordem', 'EDOs de 1ª ordem, números complexos'],
        ['edt-serie-solucao', 'Solução por séries', 'séries de potências, EDOs de 2ª ordem'],
        ['edt-laplace', 'Transformada de Laplace', 'integrais impróprias, EDOs lineares'],
        ['edt-fourier', 'Séries de Fourier', 'integrais de seno e cosseno'],
        ['edt-equacao-calor', 'Equação do calor', 'séries de Fourier, separação de variáveis']
      ]
    }
  };
  var CATALOG_ANCHOR = { algebra: 'algebra-linear', calculo: 'calculo', calc1: 'calculo-1', edt: 'edt' };

  function currentSlug() {
    var atividade = document.body.dataset.activity;
    if (atividade) return atividade.normalize('NFC');
    var parts = location.pathname.split('/').filter(Boolean).map(function (p) {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    }).filter(function (p) { return p !== 'versao-teste'; });
    return (parts[0] || '').normalize('NFC');
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function findTrail(slug) {
    for (var key in TRAILS) {
      var items = TRAILS[key].items;
      for (var i = 0; i < items.length; i++) {
        if (items[i][0].normalize('NFC') === slug) return { key: key, trail: TRAILS[key], index: i };
      }
    }
    return null;
  }

  function activityVersion() {
    if (location.pathname.startsWith('/versao-teste/')) return 'aulagraph';
    return location.pathname.endsWith('/index-original.html') ? 'original' : '';
  }

  // Progresso do aluno: só com login (conta do aluno com código da turma, docs/login-aluno.md).
  // js/aluno-progresso.js traz da conta as atividades abertas e as melhores notas e registra esta abertura.
  // Sem login, nada é pedido nem guardado, e a página fica como antes.
  var progresso = null;

  function visitada(slug) {
    return !!(progresso && progresso.atividades && progresso.atividades[slug.normalize('NFC')]);
  }

  // Carrega js/aluno-progresso.js só quando há a marca de aluno logado.
  function carregarAluno() {
    return new Promise(function (pronto) {
      if (window.AulaAluno) return pronto(window.AulaAluno);
      if (!/(?:^|;\s*)aula_aluno_logado=1(?:;|$)/.test(document.cookie)) return pronto(null);
      var s = document.createElement('script');
      s.src = '/js/aluno-progresso.js?v=20261214a1';
      s.onload = function () { pronto(window.AulaAluno || null); };
      s.onerror = function () { pronto(null); };
      document.head.append(s);
    });
  }

  // Depois de carregar o progresso: "Você já abriu X de N", ✓ em Anterior/Próxima e a melhor nota no quiz.
  function mostrarProgresso(found, slug) {
    if (!found) return;
    var pos = document.querySelector('.aula-trail-top .aula-trail-pos');
    if (pos && !pos.querySelector('.aula-trail-feito')) {
      var feitas = found.trail.items.filter(function (i) { return visitada(i[0]); }).length;
      var feito = el('span', 'aula-trail-feito', 'Você já abriu ' + feitas + ' de ' + found.trail.items.length);
      feito.title = 'Guardado na sua conta';
      pos.append(feito);
    }
    document.querySelectorAll('.aula-trail-nav a[data-atividade]').forEach(function (a) {
      if (!visitada(a.dataset.atividade) || a.querySelector('.aula-trail-visto')) return;
      var visto = el('span', 'aula-trail-visto', '✓');
      visto.title = 'Você já abriu esta atividade';
      visto.setAttribute('aria-label', 'já aberta');
      (a.querySelector('.aula-trail-title') || a).append(visto);
    });
    var melhor = progresso.notas ? progresso.notas[slug] : undefined;
    var card = document.querySelector('.aula-quiz-card');
    if (card && typeof melhor === 'number' && !card.querySelector('.aula-quiz-melhor')) {
      card.querySelector('.aula-quiz-go').after(el('p', 'aula-quiz-melhor', 'Sua melhor nota: ' + melhor + '%'));
    }
  }

  function registrarVisita(slug, found) {
    carregarAluno().then(function (aluno) {
      if (!aluno) return null;
      return aluno.estado().then(function (e) {
        if (!e) return;
        progresso = e;
        aluno.enviar({ tipo: 'abertura', atividade: slug });
        if (!progresso.atividades[slug]) progresso.atividades[slug] = { vezes: 1, ultima: Date.now() };
        mostrarProgresso(found, slug);
      });
    });
  }

  // Contador somado para o painel do professor (api/uso.php): uma abertura por atividade e por sessão da aba.
  // Não manda nada que identifique o aluno.
  function contarAbertura(slug) {
    try {
      var chave = 'aula-uso-aberta:' + slug;
      if (sessionStorage.getItem(chave)) return;
      sessionStorage.setItem(chave, '1');
      fetch('/api/uso.php', { method: 'POST', keepalive: true, credentials: 'omit',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tipo: 'abertura', atividade: slug }) }).catch(function () {});
    } catch (e) {}
  }

  function estilosProgresso() {
    if (document.getElementById('aula-progresso-estilos')) return;
    var s = document.createElement('style');
    s.id = 'aula-progresso-estilos';
    s.textContent = '.aula-trail-feito{display:inline-block;margin-left:8px;padding:1px 9px;border-radius:999px;background:#e8f6ef;color:#1d6b46;font-size:.92em;font-weight:600}'
      + 'html[data-tema="escuro"] .aula-trail-feito{background:#173527;color:#9ce0bd}'
      + '.aula-trail-visto{margin-left:6px;color:#1d6b46;font-weight:700}'
      + 'html[data-tema="escuro"] .aula-trail-visto{color:#9ce0bd}';
    document.head.append(s);
  }

  function carregarProjetor() {
    if (document.querySelector('script[data-modo-projetor]')) return;
    var s = document.createElement('script');
    s.src = '/js/modo-projetor.js?v=20261219p10';
    s.defer = true;
    s.setAttribute('data-modo-projetor', '');
    document.head.append(s);
  }

  function link(item, label, cls) {
    var a = el('a', cls);
    var version = AULAGRAPH_PREVIEW.has(item[0]) ? activityVersion() : '';
    a.href = (version === 'aulagraph' ? '/versao-teste/' : '/') + item[0] + '/'
      + (version === 'original' ? 'index-original.html' : '');
    var small = el('span', 'aula-trail-dir', label);
    var title = el('span', 'aula-trail-title', item[1]);
    a.append(small, title);
    a.dataset.atividade = item[0];
    return a;
  }

  function buildTrailTop(found) {
    var item = found.trail.items[found.index];
    var box = el('nav', 'aula-trail-top');
    box.setAttribute('aria-label', 'Posição na trilha sugerida');
    var pos = el('span', 'aula-trail-pos', 'Trilha sugerida de ' + found.trail.name + ' · ' + (found.index + 1) + ' de ' + found.trail.items.length);
    box.append(pos);
    if (item[2]) box.append(el('span', 'aula-trail-req', 'Requisitos para entender: ' + item[2]));
    return box;
  }

  function buildTrailBottom(found) {
    var items = found.trail.items;
    var nav = el('nav', 'aula-trail-nav');
    nav.setAttribute('aria-label', 'Atividade anterior e próxima');
    if (found.index > 0) nav.append(link(items[found.index - 1], '← Anterior', 'aula-trail-prev'));
    else nav.append(el('span', 'aula-trail-spacer'));
    var catalog = el('a', 'aula-trail-catalog', 'Ver todas as atividades');
    if (['superficies-quadricas','curvas-de-nivel','superficies-de-nivel','derivadas-parciais','teorema-da-divergencia'].includes(items[found.index][0])) {
      catalog.textContent = 'Voltar para Cálculo II e III';
      catalog.href = '/index.php#lista-calculo';
    } else catalog.href = '/index.php#' + (CATALOG_ANCHOR[found.key] || 'calculo');
    nav.append(catalog);
    if (found.index < items.length - 1) nav.append(link(items[found.index + 1], 'Próxima →', 'aula-trail-next'));
    else nav.append(el('span', 'aula-trail-spacer'));
    return nav;
  }

  // Material de apoio por atividade (arquivos em /materiais/)
  var LISTA_VI = ['../listas/?doc=lista-vi', 'Lista VI com resoluções'];
  var EDT_GUIA = ['edt/guias.html', 'Guias de estudo de EDT'];
  var LIVRO = ['livro-calculo-iii-funcoes-de-varias-variaveis.pdf', 'Livro Cálculo III'];
  var MAT = {
    'superficies-quadricas': [['cdi2-funcoes-de-varias-variaveis.pdf', 'Notas: Funções de Várias Variáveis']],
    'curvas-de-nivel': [['cdi2-funcoes-de-varias-variaveis.pdf', 'Notas: Funções de Várias Variáveis']],
    'superficies-de-nivel': [['cdi2-funcoes-de-varias-variaveis.pdf', 'Notas: Funções de Várias Variáveis']],
    'derivadas-parciais': [['cdi2-funcoes-de-varias-variaveis.pdf', 'Notas: Funções de Várias Variáveis']],
    'teorema-da-divergencia': [['campos-vetoriais-modulo-3.pdf', 'Slides: Campos Vetoriais, Módulo 3']],
    'riemann-3d': [['integral-dupla.pdf', 'Slides: Integral Dupla'], LIVRO],
    'integral-dupla': [['integral-dupla.pdf', 'Slides: Integral Dupla'], ['mudanca-de-coordenadas-integrais-duplas.pdf', 'Slides: Mudança de Coordenadas'], LIVRO],
    'curvasPlanas': [['cdi2-sistemas-de-coordenadas.pdf', 'Notas: Sistemas de Coordenadas'], ['mudanca-de-coordenadas-integrais-duplas.pdf', 'Slides: Mudança de Coordenadas (coordenadas polares)']],
    'polares-3d': [['cdi2-sistemas-de-coordenadas.pdf', 'Notas: Sistemas de Coordenadas']],
    'serie-geometrica': [['cdi2-sequencias.pdf', 'Notas: Sequências'], ['cdi2-series-infinitas.pdf', 'Notas: Séries Infinitas'], ['cdi2-series-alternadas.pdf', 'Notas: Séries Alternadas']],
    'serie-potencia': [['cdi2-serie-de-potencia.pdf', 'Notas: Séries de Potências'], ['cdi2-series-alternadas.pdf', 'Notas: Séries Alternadas']],
    'intersecao-quadricas': [['cdi2-funcoes-de-varias-variaveis.pdf', 'Notas: Funções de Várias Variáveis']],
    'integral-tripla': [['integral-tripla.pdf', 'Slides: Integral Tripla'], LIVRO],
    'projecao': [['integral-tripla.pdf', 'Slides: Integral Tripla (método das projeções)']],
    'coordenadas-cilindricas': [['cdi2-sistemas-de-coordenadas.pdf', 'Notas: Sistemas de Coordenadas'], ['integral-tripla.pdf', 'Slides: Integral Tripla'], LIVRO],
    'coordenadas-esfericas': [['cdi2-sistemas-de-coordenadas.pdf', 'Notas: Sistemas de Coordenadas'], ['integral-tripla.pdf', 'Slides: Integral Tripla'], LIVRO],
    'campo-vetorial': [['campos-vetoriais-modulo-1.pdf', 'Slides: Campos Vetoriais, Módulo 1'], ['campos-vetoriais-modulo-2.pdf', 'Slides: Campos Vetoriais, Módulo 2'], LIVRO],
    'campo-eletrico': [['campos-vetoriais-modulo-1.pdf', 'Slides: Campos Vetoriais, Módulo 1'], ['campos-vetoriais-modulo-2.pdf', 'Slides: Campos Vetoriais, Módulo 2']],
    'integral-linha': [['campos-vetoriais-modulo-2.pdf', 'Slides: Campos Vetoriais, Módulo 2'], LIVRO],
    'fluxo': [['campos-vetoriais-modulo-3.pdf', 'Slides: Campos Vetoriais, Módulo 3']],
    'fluxo-parametrico': [['campos-vetoriais-modulo-3.pdf', 'Slides: Campos Vetoriais, Módulo 3'], ['superficies-parametrizadas.pdf', 'Slides: Superfícies Parametrizadas'], LIVRO],
    'stokes': [['campos-vetoriais-modulo-3.pdf', 'Slides: Campos Vetoriais, Módulo 3'], ['superficies-parametrizadas.pdf', 'Slides: Superfícies Parametrizadas'], LIVRO],
    'super-parametrica': [['superficies-parametrizadas.pdf', 'Slides: Superfícies Parametrizadas'], LIVRO],
    'superficie-de-revolucao': [['superficies-parametrizadas.pdf', 'Slides: Superfícies Parametrizadas'], LIVRO],
    'PlanoTangente': [['cdi2-funcoes-de-varias-variaveis.pdf', 'Notas: Funções de Várias Variáveis'], ['superficies-parametrizadas.pdf', 'Slides: Superfícies Parametrizadas'], LIVRO],
    'limite-duas-var': [['cdi2-funcoes-de-varias-variaveis.pdf', 'Notas: Funções de Várias Variáveis'], LIVRO],
    'riemann': [['calc1/026-integral-definida-e-teorema-fundamental.pdf', 'Notas: Integral definida e TFC'], LISTA_VI],
    'calc1-limites': [['calc1/limites-e-continuidade.pdf', 'Notas: Limites e continuidade'], ['calc1/provas/2025-provas-estrela-e-hexagono-gabarito.pdf', 'Provas Estrela e Hexágono']],
    'calc1-derivada': [['calc1/aplicacoes-da-derivada-e-antiderivacao.pdf', 'Notas: Aplicações da derivada'], ['calc1/tabela-derivadas-e-integrais.pdf', 'Tabela de derivadas e integrais']],
    'calc1-taylor': [['calc1/aplicacoes-da-derivada-e-antiderivacao.pdf', 'Notas: Aplicações da derivada'], ['calc1/provas/2025-provas-estrela-e-hexagono-gabarito.pdf', 'Provas Estrela e Hexágono']],
    'calc1-otimizacao': [['calc1/aplicacoes-da-derivada-e-antiderivacao.pdf', 'Notas: Aplicações da derivada'], ['calc1/provas/2025-provas-estrela-e-hexagono-gabarito.pdf', 'Provas Estrela e Hexágono']],
    'calc1-area-entre-curvas': [['calc1/027-calculo-de-areas.pdf', 'Notas: Cálculo de áreas'], ['calc1/030-centro-de-massa.pdf', 'Notas: Centro de massa'], LISTA_VI],
    'calc1-volume-revolucao': [['calc1/028-solidos-de-revolucao.pdf', 'Notas: Sólidos de revolução'], LISTA_VI],
    'calc1-comprimento-arco': [['calc1/029-comprimento-de-arco.pdf', 'Notas: Comprimento de arco'], LISTA_VI],
    'calc1-integrais-improprias': [['calc1/listas/lista-ii-unidade-iii-integrais-improprias.pdf', 'Lista II: Integrais impróprias']],
    'edt-campo-direcoes': [['calc1/030-edo-lineares-de-primeira-ordem.pdf', 'Notas: EDOs lineares de 1ª ordem'], EDT_GUIA],
    'edt-segunda-ordem': [EDT_GUIA],
    'edt-serie-solucao': [EDT_GUIA],
    'edt-laplace': [EDT_GUIA],
    'edt-fourier': [EDT_GUIA],
    'edt-equacao-calor': [EDT_GUIA]
  };

  function addMenuLink() {
    var nav = document.getElementById('home-navigation');
    if (!nav || nav.querySelector('a[href*="materiais"]')) return;
    var a = el('a', '', 'Materiais'); a.href = '/materiais/';
    var contato = nav.querySelector('a[href*="contato"]');
    if (contato) nav.insertBefore(a, contato); else nav.append(a);
  }

  function buildQuizCard(slug) {
    var section = el('section', 'aula-quiz aula-quiz-card');
    section.setAttribute('aria-labelledby', 'aula-quiz-title');
    var h = el('h2', '', 'Teste o que você aprendeu');
    h.id = 'aula-quiz-title';
    var p = el('p', 'aula-quiz-lead', 'Questões sobre esta atividade, com resposta conferida na hora e resolução passo a passo. Algumas vêm do livro do professor ou das listas da disciplina; a fonte aparece em cada questão.');
    var a = el('a', 'aula-quiz-go', 'Fazer o quiz →');
    var version = activityVersion();
    a.href = '/quiz/?atividade=' + encodeURIComponent(slug)
      + (version ? '&versao=' + version : '');
    section.append(h, p, a);
    var mats = MAT[slug];
    if (mats) {
      var box = el('div', 'aula-materials');
      box.append(el('strong', '', 'Material de apoio: '));
      mats.forEach(function (m, i) {
        var link = el('a', '', m[1]); link.href = '/materiais/' + m[0]; if (/\.pdf$/.test(m[0])) { link.target = '_blank'; link.rel = 'noopener'; }
        if (i) box.append(document.createTextNode(' · '));
        box.append(link);
      });
      var all = el('a', 'aula-materials-all', 'todos os materiais'); all.href = '/materiais/';
      box.append(document.createTextNode(' · '), all);
      section.append(box);
    }
    return section;
  }

  function init() {
    if (!document.body || !document.body.classList.contains('activity-page')) return;
    addMenuLink();
    carregarProjetor();
    if (document.querySelector('.aula-quiz, .aula-trail-nav')) return;
    var slug = currentSlug();
    var found = findTrail(slug);
    if (slug && !/\/index-original\.html$/.test(location.pathname)) contarAbertura(slug);
    estilosProgresso();
    var footer = document.querySelector('body > footer');
    var header = document.querySelector('body > header.home-header');
    var wrap = el('div', 'aula-extras');
    if (found) wrap.append(buildQuizCard(found.trail.items[found.index][0]));
    if (found) wrap.append(buildTrailBottom(found));
    if (wrap.childNodes.length) {
      if (footer) footer.before(wrap); else document.body.append(wrap);
    }
    if (found) {
      var top = buildTrailTop(found);
      if (header) header.after(top); else document.body.prepend(top);
    }
    if (slug) registrarVisita(slug, found);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
