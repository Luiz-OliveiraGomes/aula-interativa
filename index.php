<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Explore Cálculo, Equações Diferenciais e Álgebra Linear com gráficos, superfícies e atividades interativas do projeto Aula Interativa da ECT/UFRN.">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="Aula Interativa">
  <meta property="og:title" content="Aula Interativa · Matemática para explorar">
  <meta property="og:description" content="Atividades interativas de Cálculo, Equações Diferenciais e Álgebra Linear da ECT/UFRN: gráficos, superfícies e autoavaliação.">
  <meta property="og:url" content="https://aulainterativa.ect.ufrn.br/">
  <meta property="og:image" content="https://aulainterativa.ect.ufrn.br/imagens/inicio/matematica.png">
  <meta property="og:image:width" content="960">
  <meta property="og:image:height" content="640">
  <meta property="og:image:alt" content="Superfície dourada, fita de Möbius violeta e superfície ondulada verde-água">
  <meta name="twitter:card" content="summary_large_image">
  <title>Aula Interativa · Matemática para explorar</title>
  <link rel="icon" href="/icon/favicon.ico?v=20261201-modern" sizes="any">
  <link rel="icon" type="image/svg+xml" href="/icon/favicon.svg?v=20261201-modern">
  <link rel="icon" type="image/png" sizes="96x96" href="/icon/favicon-96.png?v=20261201-modern">
  <link rel="apple-touch-icon" sizes="180x180" href="/icon/apple-touch-icon.png?v=20261201-modern">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/vendor/bootstrap/css/bootstrap.min.css">
  <link rel="stylesheet" href="/css/local.css?v=20261127-visitantes-2">
  <link rel="stylesheet" href="/css/home.css?v=20261214z">
  <script src="/js/navigation.js?v=20261215-painel" defer></script>
  <script src="/js/home.js?v=20261214z" defer></script>
  <?php /* Progresso na página inicial: só com login do aluno, vindo da conta (docs/login-aluno.md). */ ?>
  <script src="/js/aluno-progresso.js?v=20261214a1" defer></script>
  <script src="/js/progresso-inicio.js?v=20261214a1" defer></script>
  <script src="/js/visitor-map.js?v=20261127-visitantes-2" defer></script>
  <script src="/js/visits.js?v=20261127-visitantes-2" defer></script>
  <!-- tema claro/escuro --><script>(function(){try{var t=localStorage.getItem("aula-tema");if(t!=="claro"&&t!=="escuro")t=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"escuro":"claro";document.documentElement.setAttribute("data-tema",t)}catch(e){}})();</script><link rel="stylesheet" href="/css/tema-escuro.css?v=20261201-tema"><link rel="stylesheet" href="/css/tema.css?v=20261215-tema"><script src="/js/tema.js?v=20261201-tema" defer></script><!-- /tema -->
  <link rel="stylesheet" href="/_previa/carrossel.css?v=20261213-capas"><script src="/_previa/carrossel.js?v=20261204-menu" defer></script>
<link rel="stylesheet" href="/css/ajuda.css?v=20261214z"><script src="/js/ajuda-dados.js" defer></script><script src="/js/ajuda-interface.js?v=20261214z" defer></script><script src="/js/ajuda-quiz.js" defer></script><script src="/js/ajuda.js?v=20261214z" defer></script><link rel="stylesheet" href="/css/movimento.css?v=20261204-cabecalho2"><script src="/js/movimento.js?v=20261215-transicao3" defer></script><link rel="stylesheet" href="/css/assistente.css?v=20261215-ditado-barra">
<link rel="stylesheet" href="/css/cabin-calculo.css?v=20261214-disciplinas">
<link rel="stylesheet" href="/css/leitura.css?v=20261213c">
</head>
<body class="homepage" id="myPage">
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <header class="home-header">
    <div class="home-container header-inner">
      <a class="home-brand" href="#myPage"><span class="brand-orbit" aria-hidden="true"></span>Aula Interativa</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="home-navigation" aria-label="Abrir menu"><span></span><span></span><span></span></button>
      <nav id="home-navigation" aria-label="Navegação principal" data-menu-agrupado>
        <a href="sobre-o-projeto/">Sobre</a>
        <details class="previa-menu-grupo">
          <summary>Disciplinas</summary>
          <div>
            <a href="#calculo-1">Cálculo I</a>
            <a href="#calculo">Cálculo II e III</a>
            <a href="#edt">EDT</a>
            <a href="#algebra-linear">Álgebra Linear</a>
          </div>
        </details>
        <details class="previa-menu-grupo">
          <summary>Materiais</summary>
          <div>
            <a href="materiais/">Materiais de estudo</a>
            <a href="materiais/#provas">Provas e gabaritos</a>
            <a href="listas/">Listas resolvidas</a>
          </div>
        </details>
        <a href="#contato">Contato</a>
        <a class="button button-small" href="#atividades">Explorar atividades</a>
      </nav>
    </div>
  </header>
  <main id="conteudo">
    <section class="hero home-container" aria-labelledby="hero-title">
      <div class="hero-content">
        <h1 id="hero-title">Matemática para&nbsp;ver,<br><span>explorar e entender.</span></h1>
        <p>Experimente gráficos e superfícies. Mude os parâmetros e descubra a matemática em movimento.</p>
        <div class="hero-actions"><a class="button" href="#atividades">Explorar atividades <span aria-hidden="true">↓</span></a></div>
      </div>
      <div class="hero-art"><img src="/imagens/inicio/matematica.png" width="960" height="640" alt="Superfície dourada, fita de Möbius violeta e superfície ondulada verde-água"></div>
    </section>
    <section id="sobre" class="project home-container" aria-labelledby="project-title">
      <h2 id="project-title">Sobre o projeto</h2>
      <div><p>Projeto em desenvolvimento que visa auxiliar estudantes das disciplinas de Álgebra Linear, Cálculo e Equações Diferenciais e Transformadas, com ênfase nos temas de difícil compreensão, facilitando sua visualização na prática.</p>
      <p class="project-credit">Projeto do professor Hector Carrion (ECT/UFRN), desenvolvido originalmente por Maciel Barbosa (ex-aluno do curso de Ciências e Tecnologia da UFRN). Esta versão é desenvolvida por <a href="https://github.com/Luiz-OliveiraGomes" target="_blank" rel="noopener noreferrer">Luiz Felipe</a>.</p>
      <p><a class="text-link" href="sobre-o-projeto/">Conheça a história e a equipe do projeto →</a></p>
      </div>
    </section>
    <section id="atividades" class="activities home-container" aria-labelledby="activities-title">
      <h2 id="activities-title">O que você quer explorar?</h2>
      <div class="catalog-tools">
        <label class="activity-search"><span aria-hidden="true">⌕</span><span class="sr-only">Buscar uma atividade</span><input id="activity-search" type="search" placeholder="Buscar uma atividade" autocomplete="off" aria-controls="catalog"></label>
        <div class="category-filters" role="group" aria-label="Filtrar por disciplina">
          <button type="button" data-category="all" aria-pressed="true">Todas</button>
          <button type="button" data-category="calc1" aria-pressed="false">Cálculo I</button>
          <button type="button" data-category="calculo" aria-pressed="false">Cálculo II e III</button>
          <button type="button" data-category="edt" aria-pressed="false">EDT</button>
          <button type="button" data-category="algebra" aria-pressed="false">Álgebra Linear</button>
        </div>
        <label class="filtro-recurso"><span class="sr-only">Filtrar por recurso</span><select id="filtro-recurso" aria-controls="catalog">
  <option value="">Todos os recursos</option>
  <option value="listas">Com exercícios resolvidos</option>
  <option value="material">Com material de apoio</option>
</select></label>
<style>
.filtro-recurso select{height:100%;min-height:46px;border:1px solid #d9d0e0;border-radius:12px;background:#fff;color:#361044;font:500 14px "DM Sans",sans-serif;padding:0 14px;cursor:pointer}
.filtro-recurso select:focus-visible{outline:3px solid #a64ae2;outline-offset:2px}
html[data-tema="escuro"] .filtro-recurso select{background:#1f1927;color:#efe8f4;border-color:#4b3f57}
</style>
<script>
(function () {
  var REC = {
    listas: ['riemann/','calc1-area-entre-curvas/','calc1-volume-revolucao/','calc1-comprimento-arco/','edt-campo-direcoes/'],
    material: ['riemann/','riemann-3d/','integral-dupla/','integral-tripla/','curvasPlanas/','polares-3d/','serie-geometrica/','serie-potencia/','intersecao-quadricas/','projecao/','coordenadas-cilindricas/','coordenadas-esfericas/','campo-vetorial/','campo-eletrico/','integral-linha/','fluxo/','fluxo-parametrico/','stokes/','super-parametrica/','superficie-de-revolucao/','PlanoTangente/','limite-duas-var/','calc1-limites/','calc1-derivada/','calc1-taylor/','calc1-otimizacao/','calc1-area-entre-curvas/','calc1-volume-revolucao/','calc1-comprimento-arco/','calc1-integrais-improprias/','edt-campo-direcoes/','edt-segunda-ordem/','edt-serie-solucao/','edt-laplace/','edt-fourier/','edt-equacao-calor/']
  };
  function aplicar() {
    var sel = document.getElementById('filtro-recurso'); if (!sel) return;
    var v = sel.value, total = 0;
    document.querySelectorAll('#catalog [data-catalog-category]').forEach(function (sec) {
      var vis = 0;
      sec.querySelectorAll('.activity-card').forEach(function (c) {
        if (v && !c.hidden && REC[v].indexOf(c.getAttribute('href')) < 0) c.hidden = true;
        if (!c.hidden) vis++;
      });
      if (v) sec.hidden = vis === 0;
      total += sec.hidden ? 0 : vis;
    });
    if (!v) return;
    document.body.classList.add('previa-busca');
    var f = document.getElementById('featured-activities'); if (f) f.hidden = true;
    var st = document.getElementById('search-status');
    if (st) { st.hidden = false; st.textContent = total === 0 ? 'Nenhuma atividade encontrada com esse recurso.' : total + (total === 1 ? ' atividade encontrada.' : ' atividades encontradas.'); }
  }
  function reaplicar() { setTimeout(function () {
    var busca = document.getElementById('activity-search');
    if (busca) busca.dispatchEvent(new Event('input')); // home.js recalcula; depois o recurso restringe
    setTimeout(aplicar, 20);
  }, 0); }
  document.addEventListener('DOMContentLoaded', function () {
    var sel = document.getElementById('filtro-recurso');
    sel.addEventListener('change', reaplicar);
    document.getElementById('activity-search').addEventListener('input', function () { setTimeout(aplicar, 20); });
    document.querySelectorAll('[data-category]').forEach(function (b) { b.addEventListener('click', function () { setTimeout(aplicar, 20); }); });
  });
})();
</script>
      </div>
      <div class="featured-grid" id="featured-activities" aria-label="Atividades em destaque">

        <a class="featured-card" href="conchas-raup/">
          <div class="featured-image"><img src="imagens/inicio/catalogo/conchas-raup.svg" alt="" width="560" height="340"></div>
          <div class="featured-content">
            <span class="subject-label">Cálculo</span>
            <h3>Conchas de Raup</h3>
            <p>Explore a família de superfícies de Raup e veja como os parâmetros controlam a forma da concha.</p>
            <span class="explore-link">Explorar <span aria-hidden="true">→</span></span>
          </div>
        </a>

        <a class="featured-card" href="riemann/">
          <div class="featured-image"><img src="imagens/inicio/riemann.png" alt="" width="560" height="340"></div>
          <div class="featured-content">
            <span class="subject-label">Cálculo</span>
            <h3>Soma de Riemann</h3>
            <p>Aproxime a área sob uma curva por somas de Riemann e observe como a aproximação melhora ao refinar a partição.</p>
            <span class="explore-link">Explorar <span aria-hidden="true">→</span></span>
          </div>
        </a>

        <a class="featured-card" href="transformacoes-lineares/">
          <div class="featured-image"><img src="imagens/inicio/catalogo/transformacoes.png" alt="" width="560" height="340"></div>
          <div class="featured-content">
            <span class="subject-label">Álgebra Linear</span>
            <h3>Transformações lineares</h3>
            <p>Manipule matrizes e veja como elas transformam vetores e figuras no plano.</p>
            <span class="explore-link">Explorar <span aria-hidden="true">→</span></span>
          </div>
        </a>
      </div>
      <div class="capas" id="capas"><section class="capa capa-pessego" id="calculo-1" aria-labelledby="calculo-1-capa-titulo"><div class="capa-texto"><h2 id="calculo-1-capa-titulo">Cálculo I</h2><p>Explore limites, derivadas e integrais com gráficos e atividades interativas.</p><p class="capa-total">8 atividades</p><a class="button capa-ver-mais" href="#lista-calculo-1" data-abrir-lista="lista-calculo-1">Ver mais <span aria-hidden="true">→</span></a></div><div class="carrossel" role="region" aria-roledescription="carrossel" aria-label="Atividades de Cálculo I" data-grupos="2"><div class="carrossel-janela"><div class="carrossel-trilho"><div class="carrossel-grupo" role="group" aria-roledescription="grupo" aria-label="Grupo 1 de 2"><a class="capa-cartao" href="calc1-limites/" title="Limites e continuidade"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/calc1-limites.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Limites e continuidade</span></a><a class="capa-cartao" href="calc1-derivada/" title="Derivada: da secante à tangente"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/calc1-derivada.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Derivada: da secante à tangente</span></a><a class="capa-cartao" href="calc1-taylor/" title="Polinômios de Taylor"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/calc1-taylor.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Polinômios de Taylor</span></a><a class="capa-cartao" href="calc1-otimizacao/" title="Otimização: caixa de volume fixo"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/calc1-otimizacao.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Otimização</span></a></div><div class="carrossel-grupo" role="group" aria-roledescription="grupo" aria-label="Grupo 2 de 2"><a class="capa-cartao" href="calc1-area-entre-curvas/" title="Área entre curvas e centroide"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/calc1-area-entre-curvas.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Área entre curvas</span></a><a class="capa-cartao" href="calc1-volume-revolucao/" title="Volume de sólidos de revolução"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/calc1-volume-revolucao.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Sólidos de revolução</span></a><a class="capa-cartao" href="calc1-comprimento-arco/" title="Comprimento de arco"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/calc1-comprimento-arco.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Comprimento de arco</span></a><a class="capa-cartao" href="calc1-integrais-improprias/" title="Integrais impróprias"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/calc1-integrais-improprias.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Integrais impróprias</span></a></div></div></div><div class="carrossel-controles"><button type="button" class="carrossel-anterior" aria-label="Grupo anterior"><span aria-hidden="true">‹</span></button><div class="carrossel-pontos" role="group" aria-label="Escolher grupo"><button type="button" class="carrossel-ponto" aria-label="Grupo 1 de 2" aria-current="true"></button><button type="button" class="carrossel-ponto" aria-label="Grupo 2 de 2"></button></div><button type="button" class="carrossel-proximo" aria-label="Próximo grupo"><span aria-hidden="true">›</span></button><button type="button" class="carrossel-pausa" aria-label="Pausar a troca automática">Pausar</button><span class="carrossel-status sr-only" aria-live="polite"></span></div></div></section><section class="capa capa-menta" id="calculo" aria-labelledby="calculo-capa-titulo"><div class="capa-texto"><h2 id="calculo-capa-titulo">Cálculo II e III</h2><p>Integrais múltiplas, sistemas de coordenadas, séries e campos vetoriais em construções 2D e 3D.</p><p class="capa-total">31 atividades</p><a class="button capa-ver-mais" href="#lista-calculo" data-abrir-lista="lista-calculo">Ver mais <span aria-hidden="true">→</span></a></div><div class="carrossel" role="region" aria-roledescription="carrossel" aria-label="Atividades de Cálculo II e III" data-grupos="8"><div class="carrossel-janela"><div class="carrossel-trilho"><div class="carrossel-grupo" role="group" aria-label="Grupo 1 de 8"><a class="capa-cartao" href="integral-dupla/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/integral-dupla.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Integrais duplas: regiões dos tipos I e II</span></a><a class="capa-cartao" href="integral-tripla/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/integral-tripla.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Integrais triplas</span></a><a class="capa-cartao" href="coordenadas-cilindricas/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/coordenadas-cilindricas.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Coordenadas Cilíndricas</span></a><a class="capa-cartao" href="polares-3d/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/polares-3d.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Curvas polares em 3D</span></a></div><div class="carrossel-grupo" role="group" aria-label="Grupo 2 de 8" inert aria-hidden="true"><a tabindex="-1" class="capa-cartao" href="curvasPlanas/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/curvasPlanas.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Gráfico de curvas planas em coordenadas polares</span></a><a tabindex="-1" class="capa-cartao" href="riemann/"><span class="capa-cartao-img"><img src="imagens/inicio/riemann.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Integração por Soma de Riemann</span></a><a tabindex="-1" class="capa-cartao" href="cicloides/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/cicloides.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Ciclóides</span></a><a tabindex="-1" class="capa-cartao" href="riemann-3d/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/riemann-3d.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Integração dupla por Soma de Riemann</span></a></div><div class="carrossel-grupo" role="group" aria-label="Grupo 3 de 8" inert aria-hidden="true"><a tabindex="-1" class="capa-cartao" href="projecao/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/projecao.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Projeção de sólidos nos planos cartesianos</span></a><a tabindex="-1" class="capa-cartao" href="projecoes-de-superficies/"><span class="capa-cartao-img"><img src="/_previa/projecoes/miniatura.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Projeções de superfícies nos planos coordenados</span></a><a tabindex="-1" class="capa-cartao" href="fluxo/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/fluxo.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Fluxo através de um plano</span></a><a tabindex="-1" class="capa-cartao" href="campo-vetorial/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/campo-vetorial.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Campo vetorial em movimento</span></a></div><div class="carrossel-grupo" role="group" aria-label="Grupo 4 de 8" inert aria-hidden="true"><a tabindex="-1" class="capa-cartao" href="integral-linha/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/integral-linha.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Integral de linha de campo escalar</span></a><a tabindex="-1" class="capa-cartao" href="campo-eletrico/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/campo-eletrico.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Campo elétrico de um dipolo</span></a><a tabindex="-1" class="capa-cartao" href="super-parametrica/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/super-parametrica.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Superfícies Paramétricas</span></a><a tabindex="-1" class="capa-cartao" href="fluxo-parametrico/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/fluxo-parametrico.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Fluxo em Superfícies Paramétricas</span></a></div><div class="carrossel-grupo" role="group" aria-label="Grupo 5 de 8" inert aria-hidden="true"><a tabindex="-1" class="capa-cartao" href="stokes/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/stokes.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Teorema de Stokes</span></a><a tabindex="-1" class="capa-cartao" href="serie-geometrica/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/serie-geometrica.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Séries Geométricas</span></a><a tabindex="-1" class="capa-cartao" href="serie-potencia/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/serie-potencia.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Série de Potência</span></a><a tabindex="-1" class="capa-cartao" href="superficie-de-revolucao/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/superficie-de-revolucao.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Superfície de Revolução</span></a></div><div class="carrossel-grupo" role="group" aria-label="Grupo 6 de 8" inert aria-hidden="true"><a tabindex="-1" class="capa-cartao" href="funcoes-vetoriais/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/funcoes-vetoriais.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Funções Vetoriais</span></a><a tabindex="-1" class="capa-cartao" href="coordenadas-esfericas/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/coordenadas-esfericas.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Coordenadas Esféricas</span></a><a tabindex="-1" class="capa-cartao" href="PlanoTangente/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/PlanoTangente.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Plano Tangente</span></a><a tabindex="-1" class="capa-cartao" href="limite-duas-var/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/limite-duas-var.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Limite de Duas Variáveis</span></a></div><div class="carrossel-grupo" role="group" aria-label="Grupo 7 de 8" inert aria-hidden="true"><a tabindex="-1" class="capa-cartao" href="cinematica/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/cinematica.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Cinemática de partícula no R³</span></a><a tabindex="-1" class="capa-cartao" href="conchas-raup/"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/conchas-raup.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Conchas de Raup</span></a><a tabindex="-1" class="capa-cartao" href="superficies-quadricas/"><span class="capa-cartao-img"><img src="/_previa/quadricas/miniatura.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Superfícies quádricas</span></a><a tabindex="-1" class="capa-cartao" href="curvas-de-nivel/"><span class="capa-cartao-img"><img src="/_previa/quadricas/curvas-de-nivel.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Curvas de nível</span></a></div><div class="carrossel-grupo" role="group" aria-label="Grupo 8 de 8" inert aria-hidden="true"><a tabindex="-1" class="capa-cartao" href="superficies-de-nivel/"><span class="capa-cartao-img"><img src="/_previa/quadricas/superficies-de-nivel.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Superfícies de nível</span></a><a tabindex="-1" class="capa-cartao" href="derivadas-parciais/"><span class="capa-cartao-img"><img src="/_previa/quadricas/derivadas-parciais.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Derivadas parciais</span></a><a tabindex="-1" class="capa-cartao" href="teorema-da-divergencia/"><span class="capa-cartao-img"><img src="/_previa/quadricas/teorema-da-divergencia.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Teorema da Divergência</span></a><span class="capa-cartao capa-cartao-vazio" aria-hidden="true"></span></div></div></div><div class="carrossel-controles"><button type="button" class="carrossel-anterior" aria-label="Grupo anterior"><span aria-hidden="true">‹</span></button><div class="carrossel-pontos" role="group" aria-label="Escolher grupo"><button type="button" class="carrossel-ponto" aria-label="Grupo 1 de 8" aria-current="true"></button><button type="button" class="carrossel-ponto" aria-label="Grupo 2 de 8"></button><button type="button" class="carrossel-ponto" aria-label="Grupo 3 de 8"></button><button type="button" class="carrossel-ponto" aria-label="Grupo 4 de 8"></button><button type="button" class="carrossel-ponto" aria-label="Grupo 5 de 8"></button><button type="button" class="carrossel-ponto" aria-label="Grupo 6 de 8"></button><button type="button" class="carrossel-ponto" aria-label="Grupo 7 de 8"></button><button type="button" class="carrossel-ponto" aria-label="Grupo 8 de 8"></button></div><button type="button" class="carrossel-proximo" aria-label="Próximo grupo"><span aria-hidden="true">›</span></button><button type="button" class="carrossel-pausa" aria-label="Pausar a troca automática">Pausar</button><span class="carrossel-status sr-only" aria-live="polite"></span></div></div></section><section class="capa capa-lavanda" id="edt" aria-labelledby="edt-capa-titulo"><div class="capa-texto"><h2 id="edt-capa-titulo">Equações Diferenciais e Transformadas</h2><p>Veja soluções de EDOs ganharem forma, de campos de direções a Laplace, Fourier e a equação do calor.</p><p class="capa-total">6 atividades</p><a class="button capa-ver-mais" href="#lista-edt" data-abrir-lista="lista-edt">Ver mais <span aria-hidden="true">→</span></a></div><div class="carrossel" role="region" aria-roledescription="carrossel" aria-label="Atividades de Equações Diferenciais e Transformadas" data-grupos="2"><div class="carrossel-janela"><div class="carrossel-trilho"><div class="carrossel-grupo" role="group" aria-roledescription="grupo" aria-label="Grupo 1 de 2"><a class="capa-cartao" href="edt-campo-direcoes/" title="Campo de direções e EDOs de 1ª ordem"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/edt-campo-direcoes.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Campo de direções</span></a><a class="capa-cartao" href="edt-segunda-ordem/" title="Oscilador de 2ª ordem"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/edt-segunda-ordem.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Oscilador de 2ª ordem</span></a><a class="capa-cartao" href="edt-serie-solucao/" title="Solução de EDO por séries"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/edt-serie-solucao.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Solução por séries</span></a><a class="capa-cartao" href="edt-laplace/" title="Transformada de Laplace"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/edt-laplace.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Transformada de Laplace</span></a></div><div class="carrossel-grupo" role="group" aria-roledescription="grupo" aria-label="Grupo 2 de 2"><a class="capa-cartao" href="edt-fourier/" title="Séries de Fourier"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/edt-fourier.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Séries de Fourier</span></a><a class="capa-cartao" href="edt-equacao-calor/" title="Equação do calor"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/edt-equacao-calor.svg" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Equação do calor</span></a><span class="capa-cartao capa-cartao-vazio" aria-hidden="true"></span><span class="capa-cartao capa-cartao-vazio" aria-hidden="true"></span></div></div></div><div class="carrossel-controles"><button type="button" class="carrossel-anterior" aria-label="Grupo anterior"><span aria-hidden="true">‹</span></button><div class="carrossel-pontos" role="group" aria-label="Escolher grupo"><button type="button" class="carrossel-ponto" aria-label="Grupo 1 de 2" aria-current="true"></button><button type="button" class="carrossel-ponto" aria-label="Grupo 2 de 2"></button></div><button type="button" class="carrossel-proximo" aria-label="Próximo grupo"><span aria-hidden="true">›</span></button><button type="button" class="carrossel-pausa" aria-label="Pausar a troca automática">Pausar</button><span class="carrossel-status sr-only" aria-live="polite"></span></div></div></section><section class="capa capa-azul" id="algebra-linear" aria-labelledby="algebra-linear-capa-titulo"><div class="capa-texto"><h2 id="algebra-linear-capa-titulo">Álgebra Linear</h2><p>Vetores, subespaços e transformações lineares que você move e observa em tempo real.</p><p class="capa-total">11 atividades</p><a class="button capa-ver-mais" href="#lista-algebra-linear" data-abrir-lista="lista-algebra-linear">Ver mais <span aria-hidden="true">→</span></a></div><div class="carrossel" role="region" aria-roledescription="carrossel" aria-label="Atividades de Álgebra Linear" data-grupos="3"><div class="carrossel-janela"><div class="carrossel-trilho"><div class="carrossel-grupo" role="group" aria-roledescription="grupo" aria-label="Grupo 1 de 3"><a class="capa-cartao" href="independencia-linear/" title="Independência Linear"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/independencia-linear.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Independência Linear</span></a><a class="capa-cartao" href="rotacao-de-vetores/" title="Rotação de vetores"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/rotacao-de-vetores.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Rotação de vetores</span></a><a class="capa-cartao" href="operadores-lineares/" title="Operadores Lineares"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/operadores-lineares.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Operadores Lineares</span></a><a class="capa-cartao" href="transformacoes-lineares/" title="Transformações lineares e não lineares"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/transformacoes.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Transformações lineares</span></a></div><div class="carrossel-grupo" role="group" aria-roledescription="grupo" aria-label="Grupo 2 de 3"><a class="capa-cartao" href="LILD/" title="Dependência e Independência Linear em Rn"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/dependencia.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Dependência linear em Rⁿ</span></a><a class="capa-cartao" href="SomaDiretaR2/" title="Soma Direta em R²"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/soma-r2.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Soma Direta em R²</span></a><a class="capa-cartao" href="SomaDiretaR3/" title="Soma Direta em R³"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/soma-r3.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Soma Direta em R³</span></a><a class="capa-cartao" href="secoes-conicas/" title="Seções Cônicas"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/secoes-conicas.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Seções Cônicas</span></a></div><div class="carrossel-grupo" role="group" aria-roledescription="grupo" aria-label="Grupo 3 de 3"><a class="capa-cartao" href="IntersecaoPlano/" title="Interseção Cone duplo no Plano no R³"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/cone-plano.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Cone duplo e plano</span></a><a class="capa-cartao" href="intersecao-quadricas/" title="Interseção de planos cartesianos com quádricas"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/intersecao-quadricas.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Planos e quádricas</span></a><a class="capa-cartao" href="interseçao-hiperboloide2/" title="Interseção de planos em Hiperbolóide de 2 folhas"><span class="capa-cartao-img"><img src="imagens/inicio/catalogo/hiperboloide.png" alt="" width="320" height="200" loading="lazy"></span><span class="capa-cartao-titulo">Hiperboloide de 2 folhas</span></a><span class="capa-cartao capa-cartao-vazio" aria-hidden="true"></span></div></div></div><div class="carrossel-controles"><button type="button" class="carrossel-anterior" aria-label="Grupo anterior"><span aria-hidden="true">‹</span></button><div class="carrossel-pontos" role="group" aria-label="Escolher grupo"><button type="button" class="carrossel-ponto" aria-label="Grupo 1 de 3" aria-current="true"></button><button type="button" class="carrossel-ponto" aria-label="Grupo 2 de 3"></button><button type="button" class="carrossel-ponto" aria-label="Grupo 3 de 3"></button></div><button type="button" class="carrossel-proximo" aria-label="Próximo grupo"><span aria-hidden="true">›</span></button><button type="button" class="carrossel-pausa" aria-label="Pausar a troca automática">Pausar</button><span class="carrossel-status sr-only" aria-live="polite"></span></div></div></section></div>
      <p id="search-status" class="search-status" role="status" hidden></p>
      <div id="catalog">
                <section class="catalog-section lista-completa" id="lista-calculo-1" data-catalog-category="calc1" aria-labelledby="calculo-1-title">
          <a class="lista-voltar" href="#calculo-1" data-fechar-lista>← Voltar à capa</a><h2 id="calculo-1-title">Todas as atividades · Cálculo I</h2>
          <div class="activity-grid">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    <a class="activity-card" href="calc1-limites/" data-title="Limites e continuidade">
              <div class="activity-image"><img src="imagens/inicio/catalogo/calc1-limites.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Limites e continuidade</h3><p>Aproxime x de a pelos dois lados, compare os limites laterais com f(a) e classifique as descontinuidades.</p><p class="card-prereq"><span>Requisitos para entender:</span> funções e gráficos</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="calc1-derivada/" data-title="Derivada: da secante à tangente">
              <div class="activity-image"><img src="imagens/inicio/catalogo/calc1-derivada.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Derivada: da secante à tangente</h3><p>Veja a reta secante virar tangente quando h tende a zero e compare com o gráfico de f′.</p><p class="card-prereq"><span>Requisitos para entender:</span> limites</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="calc1-taylor/" data-title="Polinômios de Taylor">
              <div class="activity-image"><img src="imagens/inicio/catalogo/calc1-taylor.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Polinômios de Taylor</h3><p>Aproxime funções por polinômios de grau crescente e meça o erro, como na questão da prova.</p><p class="card-prereq"><span>Requisitos para entender:</span> derivadas de ordem superior</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="calc1-otimizacao/" data-title="Otimização: caixa de volume fixo">
              <div class="activity-image"><img src="imagens/inicio/catalogo/calc1-otimizacao.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Otimização: caixa de volume fixo</h3><p>Encontre a caixa de base quadrada e volume dado que usa menos material.</p><p class="card-prereq"><span>Requisitos para entender:</span> derivada, pontos críticos</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="calc1-area-entre-curvas/" data-title="Área entre curvas e centroide">
              <div class="activity-image"><img src="imagens/inicio/catalogo/calc1-area-entre-curvas.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Área entre curvas e centroide</h3><p>Calcule a área entre dois gráficos, os cruzamentos e o centroide da região.</p><p class="card-prereq"><span>Requisitos para entender:</span> integral definida, Teorema Fundamental do Cálculo</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="calc1-volume-revolucao/" data-title="Volume de sólidos de revolução">
              <div class="activity-image"><img src="imagens/inicio/catalogo/calc1-volume-revolucao.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Volume de sólidos de revolução</h3><p>Gire uma região em torno do eixo x e compare a soma de discos e arruelas com a integral.</p><p class="card-prereq"><span>Requisitos para entender:</span> integral definida, área entre curvas</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="calc1-comprimento-arco/" data-title="Comprimento de arco">
              <div class="activity-image"><img src="imagens/inicio/catalogo/calc1-comprimento-arco.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Comprimento de arco</h3><p>Meça uma curva com uma poligonal de n segmentos e compare com a integral do comprimento.</p><p class="card-prereq"><span>Requisitos para entender:</span> derivada, integral definida</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="calc1-integrais-improprias/" data-title="Integrais impróprias">
              <div class="activity-image"><img src="imagens/inicio/catalogo/calc1-integrais-improprias.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Integrais impróprias</h3><p>Veja a área até o infinito, ou perto de uma assíntota, convergir ou divergir.</p><p class="card-prereq"><span>Requisitos para entender:</span> integral definida, limites no infinito</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                                                                              </div>
        </section>
                <section class="catalog-section lista-completa" id="lista-calculo" data-catalog-category="calculo" aria-labelledby="calculo-title">
          <a class="lista-voltar" href="#calculo" data-fechar-lista>← Voltar à capa</a><h2 id="calculo-title">Todas as atividades · Cálculo II e III</h2>
          <div class="activity-grid">
                                    <a class="activity-card" href="integral-dupla/" data-title="Integrais duplas: regiões dos tipos I e II">
              <div class="activity-image"><img src="imagens/inicio/catalogo/integral-dupla.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Integrais duplas: regiões dos tipos I e II</h3><p>Compare faixas verticais e horizontais, entenda os limites e visualize a mesma integral em duas ordens.</p><p class="card-prereq"><span>Requisitos para entender:</span> Soma de Riemann dupla, integral definida</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="integral-tripla/" data-title="Integrais triplas">
              <div class="activity-image"><img src="imagens/inicio/catalogo/integral-tripla.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Integrais triplas</h3><p>Explore cortes de caixas, tetraedros e cilindros para entender a integração de dentro para fora.</p><p class="card-prereq"><span>Requisitos para entender:</span> integrais duplas</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="coordenadas-cilindricas/" data-title="Coordenadas Cilíndricas">
              <div class="activity-image"><img src="imagens/inicio/catalogo/coordenadas-cilindricas.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Coordenadas Cilíndricas</h3><p>Explore a distância ao eixo, o ângulo e a altura com um ponto interativo no espaço.</p><p class="card-prereq"><span>Requisitos para entender:</span> coordenadas polares</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="polares-3d/" data-title="Curvas polares em 3D">
              <div class="activity-image"><img src="imagens/inicio/catalogo/polares-3d.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Curvas polares em 3D</h3><p>Explore cardioides, espirais e rosáceas no espaço, alterando o raio e a altura.</p><p class="card-prereq"><span>Requisitos para entender:</span> curvas polares planas</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                                                                                                                                                        <a class="activity-card" href="curvasPlanas/" data-title="Gráfico de curvas planas em coordenadas polares">
              <div class="activity-image"><img src="imagens/inicio/catalogo/curvasPlanas.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Gráfico de curvas planas em coordenadas polares</h3><p>Altere a expressão em coordenadas polares e acompanhe a construção da curva.</p><p class="card-prereq"><span>Requisitos para entender:</span> coordenadas polares, seno e cosseno</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="riemann/" data-title="Integração por Soma de Riemann">
              <div class="activity-image"><img src="imagens/inicio/riemann.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Integração por Soma de Riemann</h3><p>Varie a partição e compare somas de retângulos que aproximam a área sob uma curva.</p><p class="card-prereq"><span>Requisitos para entender:</span> área, noção de integral definida</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="cicloides/" data-title="Ciclóides">
              <div class="activity-image"><img src="imagens/inicio/catalogo/cicloides.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Ciclóides</h3><p>Acompanhe a trajetória de um ponto ligado a uma circunferência em movimento.</p><p class="card-prereq"><span>Requisitos para entender:</span> equações paramétricas</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="riemann-3d/" data-title="Integração dupla por Soma de Riemann">
              <div class="activity-image"><img src="imagens/inicio/catalogo/riemann-3d.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Integração dupla por Soma de Riemann</h3><p>Explore como a soma dos volumes de pequenos prismas aproxima uma integral dupla.</p><p class="card-prereq"><span>Requisitos para entender:</span> Soma de Riemann, funções de duas variáveis</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="projecao/" data-title="Projeção de sólidos nos planos cartesianos">
              <div class="activity-image"><img src="imagens/inicio/catalogo/projecao.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Projeção de sólidos nos planos cartesianos</h3><p>Observe as projeções de um sólido e relacione sua forma às regiões nos planos cartesianos.</p><p class="card-prereq"><span>Requisitos para entender:</span> sólidos no espaço, planos coordenados</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a><a class="activity-card" href="projecoes-de-superficies/" data-title="Projeções de superfícies nos planos coordenados"><div class="activity-image"><img src="/_previa/projecoes/miniatura.svg" alt="" width="320" height="200" loading="lazy"></div><div class="activity-content"><h3>Projeções de superfícies nos planos coordenados</h3><p>Digite superfícies e explore as regiões que elas projetam nos três planos.</p><span class="explore-link">Explorar →</span></div></a>
                                    <a class="activity-card" href="fluxo/" data-title="Fluxo através de um plano">
              <div class="activity-image"><img src="imagens/inicio/catalogo/fluxo.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Fluxo através de um plano</h3><p>Ajuste o campo e o plano para investigar como a orientação influencia o fluxo.</p><p class="card-prereq"><span>Requisitos para entender:</span> produto escalar, vetor normal</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="campo-vetorial/" data-title="Campo vetorial em movimento">
              <div class="activity-image"><img src="imagens/inicio/catalogo/campo-vetorial.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Campo vetorial em movimento</h3><p>Observe a direção e a intensidade dos vetores e acompanhe o movimento no campo.</p><p class="card-prereq"><span>Requisitos para entender:</span> vetores, funções de duas variáveis</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="integral-linha/" data-title="Integral de linha de campo escalar">
              <div class="activity-image"><img src="imagens/inicio/catalogo/integral-linha.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Integral de linha de campo escalar</h3><p>Defina a curva e a função escalar para visualizar a integral ao longo do caminho.</p><p class="card-prereq"><span>Requisitos para entender:</span> funções vetoriais, comprimento de arco</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="campo-eletrico/" data-title="Campo elétrico de um dipolo">
              <div class="activity-image"><img src="imagens/inicio/catalogo/campo-eletrico.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Campo elétrico de um dipolo</h3><p>Explore a orientação do campo elétrico produzido por duas cargas de sinais opostos.</p><p class="card-prereq"><span>Requisitos para entender:</span> campos vetoriais</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="super-parametrica/" data-title="Superfícies Paramétricas">
              <div class="activity-image"><img src="imagens/inicio/catalogo/super-parametrica.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Superfícies Paramétricas</h3><p>Edite as três coordenadas e seus intervalos para gerar uma superfície e calcular sua área.</p><p class="card-prereq"><span>Requisitos para entender:</span> funções vetoriais, produto vetorial</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="fluxo-parametrico/" data-title="Fluxo em Superfícies Paramétricas">
              <div class="activity-image"><img src="imagens/inicio/catalogo/fluxo-parametrico.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Fluxo em Superfícies Paramétricas</h3><p>Defina o campo e a superfície parametrizada para visualizar e calcular o fluxo.</p><p class="card-prereq"><span>Requisitos para entender:</span> fluxo em um plano, superfícies paramétricas</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="stokes/" data-title="Teorema de Stokes">
              <div class="activity-image"><img src="imagens/inicio/catalogo/stokes.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Teorema de Stokes</h3><p>Relacione a circulação na borda ao fluxo do rotacional através de uma superfície.</p><p class="card-prereq"><span>Requisitos para entender:</span> integral de linha, fluxo, rotacional</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="serie-geometrica/" data-title="Séries Geométricas">
              <div class="activity-image"><img src="imagens/inicio/catalogo/serie-geometrica.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Séries Geométricas</h3><p>Acompanhe as somas parciais de uma série geométrica em uma representação visual.</p><p class="card-prereq"><span>Requisitos para entender:</span> progressão geométrica, limite</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="serie-potencia/" data-title="Série de Potência">
              <div class="activity-image"><img src="imagens/inicio/catalogo/serie-potencia.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Série de Potência</h3><p>Explore a aproximação de uma função por somas de potências e observe sua convergência.</p><p class="card-prereq"><span>Requisitos para entender:</span> séries geométricas</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="superficie-de-revolucao/" data-title="Superfície de Revolução">
              <div class="activity-image"><img src="imagens/inicio/catalogo/superficie-de-revolucao.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Superfície de Revolução</h3><p>Veja a superfície formada quando uma curva gira em torno de um eixo.</p><p class="card-prereq"><span>Requisitos para entender:</span> gráficos de funções, rotação em torno de um eixo</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="funcoes-vetoriais/" data-title="Funções Vetoriais">
              <div class="activity-image"><img src="imagens/inicio/catalogo/funcoes-vetoriais.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Funções Vetoriais</h3><p>Visualize uma curva no espaço e investigue como suas coordenadas variam com o parâmetro.</p><p class="card-prereq"><span>Requisitos para entender:</span> equações paramétricas, derivada</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="coordenadas-esfericas/" data-title="Coordenadas Esféricas">
              <div class="activity-image"><img src="imagens/inicio/catalogo/coordenadas-esfericas.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Coordenadas Esféricas</h3><p>Altere o raio e os ângulos para relacionar coordenadas esféricas e cartesianas.</p><p class="card-prereq"><span>Requisitos para entender:</span> coordenadas cilíndricas</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="PlanoTangente/" data-title="Plano Tangente">
              <div class="activity-image"><img src="imagens/inicio/catalogo/PlanoTangente.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Plano Tangente</h3><p>Mova o ponto sobre a superfície e observe a posição e a inclinação do plano tangente.</p><p class="card-prereq"><span>Requisitos para entender:</span> derivadas parciais, equação do plano</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="limite-duas-var/" data-title="Limite de Duas Variáveis">
              <div class="activity-image"><img src="imagens/inicio/catalogo/limite-duas-var.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Limite de Duas Variáveis</h3><p>Compare caminhos de aproximação para investigar o limite de uma função de duas variáveis.</p><p class="card-prereq"><span>Requisitos para entender:</span> limite de uma variável, funções de duas variáveis</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="cinematica/" data-title="Cinemática de partícula no R³">
              <div class="activity-image"><img src="imagens/inicio/catalogo/cinematica.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Cinemática de partícula no R³</h3><p>Defina uma trajetória no espaço e acompanhe posição, velocidade e aceleração da partícula.</p><p class="card-prereq"><span>Requisitos para entender:</span> funções vetoriais, derivada</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="conchas-raup/" data-title="Conchas de Raup">
              <div class="activity-image"><img src="imagens/inicio/catalogo/conchas-raup.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Conchas de Raup</h3><p>Explore a família de superfícies de Raup e veja como D, T e W controlam a forma da concha.</p><p class="card-prereq"><span>Requisitos para entender:</span> superfícies paramétricas, crescimento exponencial</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
            <a class="activity-card" href="superficies-quadricas/" data-title="Superfícies quádricas">
              <div class="activity-image"><img src="/_previa/quadricas/miniatura.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Superfícies quádricas</h3><p>Gire as nove quádricas em 3D, mude a, b e c e veja os cortes horizontais e verticais virarem elipses, parábolas e hipérboles.</p><p class="card-prereq"><span>Requisitos para entender:</span> cônicas, coordenadas no espaço</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a><a class="activity-card" href="curvas-de-nivel/" data-title="Curvas de nível"><div class="activity-image"><img src="/_previa/quadricas/curvas-de-nivel.svg" alt="" width="320" height="200" loading="lazy"></div><div class="activity-content"><h3>Curvas de nível</h3><p>Varie o nível e veja os contornos no plano xy.</p><p class="card-prereq"><span>Requisitos para entender:</span> funções de duas variáveis</p><span class="explore-link">Explorar →</span></div></a><a class="activity-card" href="superficies-de-nivel/" data-title="Superfícies de nível"><div class="activity-image"><img src="/_previa/quadricas/superficies-de-nivel.svg" alt="" width="320" height="200" loading="lazy"></div><div class="activity-content"><h3>Superfícies de nível</h3><p>Varie o nível de uma função de três variáveis e observe a esfera resultante.</p><p class="card-prereq"><span>Requisitos para entender:</span> coordenadas no espaço</p><span class="explore-link">Explorar →</span></div></a><a class="activity-card" href="derivadas-parciais/" data-title="Derivadas parciais"><div class="activity-image"><img src="/_previa/quadricas/derivadas-parciais.svg" alt="" width="320" height="200" loading="lazy"></div><div class="activity-content"><h3>Derivadas parciais</h3><p>Alterne entre os cortes verticais e observe a inclinação da reta tangente.</p><p class="card-prereq"><span>Requisitos para entender:</span> derivadas de uma variável</p><span class="explore-link">Explorar →</span></div></a><a class="activity-card" href="teorema-da-divergencia/" data-title="Teorema da Divergência"><div class="activity-image"><img src="/_previa/quadricas/teorema-da-divergencia.svg" alt="" width="320" height="200" loading="lazy"></div><div class="activity-content"><h3>Teorema da Divergência</h3><p>Compare o fluxo pela esfera com a divergência no volume.</p><p class="card-prereq"><span>Requisitos para entender:</span> fluxo e integrais triplas</p><span class="explore-link">Explorar →</span></div></a>
                                                                                                                                                                                              </div>
        </section>
                <section class="catalog-section lista-completa" id="lista-edt" data-catalog-category="edt" aria-labelledby="edt-title">
          <a class="lista-voltar" href="#edt" data-fechar-lista>← Voltar à capa</a><h2 id="edt-title">Todas as atividades · Equações Diferenciais e Transformadas</h2>
          <div class="activity-grid">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    <a class="activity-card" href="edt-campo-direcoes/" data-title="Campo de direções e EDOs de 1ª ordem">
              <div class="activity-image"><img src="imagens/inicio/catalogo/edt-campo-direcoes.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Campo de direções e EDOs de 1ª ordem</h3><p>Trace soluções de y′ = f(t, y) com um clique, encontre equilíbrios e compare com o método de Euler.</p><p class="card-prereq"><span>Requisitos para entender:</span> derivada, integral</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="edt-segunda-ordem/" data-title="Oscilador de 2ª ordem">
              <div class="activity-image"><img src="imagens/inicio/catalogo/edt-segunda-ordem.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Oscilador de 2ª ordem</h3><p>Explore amortecimento, batimentos e ressonância em m u″ + γ u′ + k u = F₀ cos(ωt).</p><p class="card-prereq"><span>Requisitos para entender:</span> EDOs de 1ª ordem, números complexos</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="edt-serie-solucao/" data-title="Solução de EDO por séries">
              <div class="activity-image"><img src="imagens/inicio/catalogo/edt-serie-solucao.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Solução de EDO por séries</h3><p>Construa a solução termo a termo pela recorrência e compare com a solução numérica.</p><p class="card-prereq"><span>Requisitos para entender:</span> séries de potências, EDOs de 2ª ordem</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="edt-laplace/" data-title="Transformada de Laplace">
              <div class="activity-image"><img src="imagens/inicio/catalogo/edt-laplace.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Transformada de Laplace</h3><p>Compare f(t) com F(s) e veja a integral que define a transformada como uma área.</p><p class="card-prereq"><span>Requisitos para entender:</span> integrais impróprias, frações parciais</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="edt-fourier/" data-title="Séries de Fourier">
              <div class="activity-image"><img src="imagens/inicio/catalogo/edt-fourier.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Séries de Fourier</h3><p>Some senos e cossenos para aproximar funções periódicas e observe o fenômeno de Gibbs.</p><p class="card-prereq"><span>Requisitos para entender:</span> integral definida, funções periódicas</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="edt-equacao-calor/" data-title="Equação do calor">
              <div class="activity-image"><img src="imagens/inicio/catalogo/edt-equacao-calor.svg" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Equação do calor</h3><p>Veja a temperatura de uma barra evoluir pela solução em série de senos.</p><p class="card-prereq"><span>Requisitos para entender:</span> séries de Fourier, derivadas parciais</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                      </div>
        </section>
                <section class="catalog-section lista-completa" id="lista-algebra-linear" data-catalog-category="algebra" aria-labelledby="algebra-linear-title">
          <a class="lista-voltar" href="#algebra-linear" data-fechar-lista>← Voltar à capa</a><h2 id="algebra-linear-title">Todas as atividades · Álgebra Linear</h2>
          <div class="activity-grid">
                                                                                    <a class="activity-card" href="independencia-linear/" data-title="Independência Linear">
              <div class="activity-image"><img src="imagens/inicio/catalogo/independencia-linear.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Independência Linear</h3><p>Mova os vetores e observe quando um deles pode ser escrito como combinação dos demais.</p><p class="card-prereq"><span>Requisitos para entender:</span> vetores no plano, múltiplo escalar</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="rotacao-de-vetores/" data-title="Rotação de vetores">
              <div class="activity-image"><img src="imagens/inicio/catalogo/rotacao-de-vetores.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Rotação de vetores</h3><p>Varie o ângulo e acompanhe a mudança de posição de um vetor durante a rotação.</p><p class="card-prereq"><span>Requisitos para entender:</span> vetores em R³, seno e cosseno</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="operadores-lineares/" data-title="Operadores Lineares">
              <div class="activity-image"><img src="imagens/inicio/catalogo/operadores-lineares.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Operadores Lineares</h3><p>Explore como um operador transforma vetores e figuras, relacionando a matriz ao resultado.</p><p class="card-prereq"><span>Requisitos para entender:</span> vetores no plano, transformação linear</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="secoes-conicas/" data-title="Seções Cônicas">
              <div class="activity-image"><img src="imagens/inicio/catalogo/secoes-conicas.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Seções Cônicas</h3><p>Explore elipses, parábolas e hipérboles e observe como os parâmetros alteram suas formas.</p><p class="card-prereq"><span>Requisitos para entender:</span> distância entre pontos, equações do 2º grau</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="intersecao-quadricas/" data-title="Interseção de planos cartesianos com quádricas">
              <div class="activity-image"><img src="imagens/inicio/catalogo/intersecao-quadricas.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Interseção de planos cartesianos com quádricas</h3><p>Mova os planos cartesianos e observe as curvas obtidas ao cortar uma superfície quádrica.</p><p class="card-prereq"><span>Requisitos para entender:</span> seções cônicas, superfícies quádricas</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="interseçao-hiperboloide2/" data-title="Interseção de planos em Hiperbolóide de 2 folhas">
              <div class="activity-image"><img src="imagens/inicio/catalogo/hiperboloide.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Interseção de planos em Hiperbolóide de 2 folhas</h3><p>Ajuste o plano e visualize as curvas de interseção com um hiperboloide de duas folhas.</p><p class="card-prereq"><span>Requisitos para entender:</span> interseção com quádricas</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="IntersecaoPlano/" data-title="Interseção Cone duplo no Plano no R³">
              <div class="activity-image"><img src="imagens/inicio/catalogo/cone-plano.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Interseção Cone duplo no Plano no R³</h3><p>Varie os coeficientes do plano e veja as seções cônicas formadas no cone duplo.</p><p class="card-prereq"><span>Requisitos para entender:</span> seções cônicas, equação do plano</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="SomaDiretaR2/" data-title="Soma Direta em R²">
              <div class="activity-image"><img src="imagens/inicio/catalogo/soma-r2.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Soma Direta em R²</h3><p>Observe como vetores de dois subespaços se combinam para representar pontos do plano.</p><p class="card-prereq"><span>Requisitos para entender:</span> subespaços, combinação linear</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="SomaDiretaR3/" data-title="Soma Direta em R³">
              <div class="activity-image"><img src="imagens/inicio/catalogo/soma-r3.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Soma Direta em R³</h3><p>Visualize a decomposição de vetores do espaço em componentes de subespaços complementares.</p><p class="card-prereq"><span>Requisitos para entender:</span> soma direta em R², dimensão</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="LILD/" data-title="Dependência e Independência Linear em Rn">
              <div class="activity-image"><img src="imagens/inicio/catalogo/dependencia.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Dependência e Independência Linear em Rn</h3><p>Escolha um conjunto de vetores e investigue as relações de dependência linear entre eles.</p><p class="card-prereq"><span>Requisitos para entender:</span> independência linear, matrizes</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                    <a class="activity-card" href="transformacoes-lineares/" data-title="Transformações lineares e não lineares">
              <div class="activity-image"><img src="imagens/inicio/catalogo/transformacoes.png" alt="" width="320" height="200" loading="lazy"></div>
              <div class="activity-content"><h3>Transformações lineares e não lineares</h3><p>Compare transformações definidas por matrizes, como rotação, escala e cisalhamento, com transformações não lineares, como z², aplicadas a figuras do plano.</p><p class="card-prereq"><span>Requisitos para entender:</span> operadores lineares, matrizes 2×2</p><span class="explore-link">Explorar <span aria-hidden="true">→</span></span></div>
            </a>
                                                                                                                                                                                                                                                                                                                                                                                                                                                          </div>
        </section>
              </div>
    </section>
    <section id="materiais" class="materials-teaser home-container" aria-labelledby="materials-title">
      <div><h2 id="materials-title">Materiais de estudo</h2>
      <p>Notas de aula, slides e provas anteriores com gabarito de Cálculo, livres para estudar antes da disciplina ou revisar o que já viu.</p></div>
      <a class="button" href="materiais/">Ver materiais <span aria-hidden="true">→</span></a>
    </section>
    <section id="contato" class="contact home-container" aria-labelledby="contact-title">
      <div class="contact-copy"><h2 id="contact-title">Contato</h2><h3>Envie-nos o seu feedback</h3>
        <p>Campus Universitário UFRN, s/n · Lagoa Nova<br>59078-970 · Natal/RN · Brasil</p>
        <a class="text-link" href="mailto:leny.carrion@ufrn.br">leny.carrion@ufrn.br <span aria-hidden="true">↗</span></a>
      </div>
      <form id="contact-form" class="contact-form">
        <div class="contact-fields"><label>Nome<input name="name" autocomplete="name" required maxlength="120"></label><label>E-mail<input name="email" type="email" autocomplete="email" required maxlength="254"></label></div>
        <label>Mensagem<textarea name="message" rows="3" required maxlength="4000"></textarea></label>
        <div class="contact-submit"><p>O envio será feito pelo seu aplicativo de e-mail.</p><button type="submit" class="button">Preparar e-mail <span aria-hidden="true">↗</span></button></div>
        <p id="contact-status" class="contact-status" role="status" hidden></p>
      </form>
    </section>
    <section id="visitor-counter" class="visitor-counter geo-counter" aria-labelledby="visitor-counter-title">
  <div class="container">
    <h3 id="visitor-counter-title">Visitantes do Aula Interativa</h3>
    <div class="geo-counter-frame">
      <div class="geo-map-column">
        <div class="geo-map-toolbar"><span>Origem dos visitantes</span><div><button type="button" data-map-zoom="out" class="btn btn-default btn-xs" aria-label="Afastar mapa">−</button><button type="button" data-map-zoom="in" class="btn btn-default btn-xs" aria-label="Aproximar mapa">+</button><button type="button" data-map-reset class="btn btn-default btn-xs">Mapa-múndi</button></div></div>
        <div id="visitor-map" class="geo-map"><p class="geo-map-message">Carregando mapa…</p></div>
        <p class="geo-map-legend"><span><i class="geo-dot geo-dot-history" aria-hidden="true"></i> Visitas registradas</span><span><i class="geo-dot geo-dot-online" aria-hidden="true"></i> Ativos agora</span><small>Arraste o mapa ou use + e −.</small></p>
      </div>
      <div class="geo-list-column">
        <div class="geo-counter-totals" aria-live="polite"><span>Visitas <strong data-visitor-stat="visits">—</strong></span><span title="Sessões com uma página visível, com expiração após 45 segundos sem sinal.">Ativos <strong data-visitor-stat="online">—</strong></span></div>
        <div class="geo-counter-filters" role="group" aria-label="Filtrar visitantes"><button type="button" data-visitor-filter="all" class="btn btn-default btn-xs active" aria-pressed="true">Todos</button><button type="button" data-visitor-filter="online" class="btn btn-default btn-xs" aria-pressed="false">Ativos agora</button></div>
        <div class="geo-country-scroll"><table class="geo-country-table"><thead><tr><th scope="col">País / cidade</th><th scope="col">Visitas</th><th scope="col">Ativos</th></tr></thead><tbody id="visitor-country-rows"><tr><td colspan="3">Carregando visitas…</td></tr></tbody></table></div>
        <p class="geo-list-help">Clique em um país para ver as cidades.</p>
      </div>
    </div>
    <p class="geo-counter-summary">Hoje: <strong data-visitor-stat="today">—</strong> visitas · <strong data-visitor-stat="countries_count">—</strong> países · <span title="Soma de aberturas e recarregamentos de todas as atividades, incluindo repetições e testes."><strong data-visitor-stat="pageviews">—</strong> aberturas de páginas</span>.</p>
    <p class="visitor-status" role="status">Carregando o contador…</p>
    <p class="visitor-notice">Localização aproximada por cidade, sem solicitar GPS nem exibir endereços IP. <a href="https://ipwhois.io/" target="_blank" rel="noopener noreferrer">Geolocalização: IPWho.is</a> · Mapa: Natural Earth.</p>
  </div>
</section>
  </main>
  <footer class="home-footer">
    <div class="home-container footer-inner">
      <div class="institution"><img src="/imagens/ect-logo.png" alt="ECT" width="100" height="42"><span>Escola de Ciências e Tecnologia · UFRN</span><img src="/imagens/ufrn-logo.png" alt="UFRN" width="34" height="42"></div>
      <div class="footer-credit"><span>Projeto do professor Hector Carrion<br>Desenvolvimento original por Maciel Barbosa</span><span>Desenvolvimento desta versão<br><a href="https://github.com/Luiz-OliveiraGomes" target="_blank" rel="noopener noreferrer">Luiz Felipe · GitHub ↗</a></span></div>
      <a class="back-top" href="#myPage">Voltar ao início ↑</a>
    </div>
  </footer>
<script src="/js/assistente.js?v=20261215-ditado-barra" data-atividade="site" data-modo="flutuante" defer></script>
</body>
</html>
