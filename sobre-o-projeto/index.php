<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <base href="/">
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="História, equipe e desenvolvedores do Aula Interativa, projeto da Escola de Ciências e Tecnologia da UFRN.">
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
  <title>Sobre o projeto · Aula Interativa</title>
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
  <!-- tema claro/escuro --><script>(function(){try{var t=localStorage.getItem("aula-tema");if(t!=="claro"&&t!=="escuro")t=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"escuro":"claro";document.documentElement.setAttribute("data-tema",t)}catch(e){}})();</script><link rel="stylesheet" href="/css/tema-escuro.css?v=20261201-tema"><link rel="stylesheet" href="/css/tema.css?v=20261215-tema"><script src="/js/tema.js?v=20261201-tema" defer></script><!-- /tema -->
  <link rel="stylesheet" href="/_previa/carrossel.css?v=20261213-capas"><script src="/_previa/carrossel.js?v=20261204-menu" defer></script>
<link rel="stylesheet" href="/css/ajuda.css?v=20261214z"><script src="/js/ajuda-dados.js" defer></script><script src="/js/ajuda-interface.js?v=20261214z" defer></script><script src="/js/ajuda-quiz.js" defer></script><script src="/js/ajuda.js?v=20261214z" defer></script><link rel="stylesheet" href="/css/movimento.css?v=20261204-cabecalho2"><script src="/js/movimento.js?v=20261215-transicao3" defer></script><link rel="stylesheet" href="/css/assistente.css?v=20261215-ditado-barra">
<link rel="stylesheet" href="/css/leitura.css?v=20261213c">
</head>
<body class="homepage sobre-page" id="myPage">
  <a class="skip-link" href="sobre-o-projeto/#conteudo">Pular para o conteúdo</a>
  <header class="home-header">
    <div class="home-container header-inner">
      <a class="home-brand" href="index.php#myPage"><span class="brand-orbit" aria-hidden="true"></span>Aula Interativa</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="home-navigation" aria-label="Abrir menu"><span></span><span></span><span></span></button>
      <nav id="home-navigation" aria-label="Navegação principal" data-menu-agrupado>
        <a href="sobre-o-projeto/">Sobre</a>
        <details class="previa-menu-grupo">
          <summary>Disciplinas</summary>
          <div>
            <a href="index.php#calculo-1">Cálculo I</a>
            <a href="index.php#calculo">Cálculo II e III</a>
            <a href="index.php#edt">EDT</a>
            <a href="index.php#algebra-linear">Álgebra Linear</a>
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
        <a href="index.php#contato">Contato</a>
        <a class="button button-small" href="index.php#atividades">Explorar atividades</a>
      </nav>
    </div>
  </header>
  <style>
    .sobre-page main { padding-bottom: 56px; }
    .sobre-hero { margin-top: 26px; border-radius: 26px; background: #ffeadf; padding: 46px 48px 42px; }
    .sobre-hero .sobre-rotulo { display: inline-block; font-size: 13px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #8117cb; margin-bottom: 10px; }
    .sobre-hero h1 { font: 700 clamp(34px, 4.6vw, 58px)/1.02 "Bricolage Grotesque", "DM Sans", sans-serif; letter-spacing: -.04em; margin: 0 0 18px; color: var(--ink); }
    .sobre-hero p { max-width: 62ch; font-size: 17px; color: #4b3c57; margin: 0 0 12px; }
    .sobre-numeros { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin-top: 28px; }
    .sobre-numero { background: #fffaf3; border-radius: 14px; padding: 16px 18px; }
    .sobre-numero strong { display: block; font: 700 32px/1.1 "Bricolage Grotesque", sans-serif; color: #8117cb; }
    .sobre-numero span { font-size: 14px; color: #5c4370; }
    .sobre-secao { margin-top: 54px; }
    .sobre-secao > h2 { margin-bottom: 12px; }
    .sobre-secao > p.sobre-lead { max-width: 70ch; color: #4b3c57; margin: 0 0 22px; }
    .sobre-linha { list-style: none; margin: 0; padding: 0 0 0 26px; border-left: 2px solid #e6d6f2; display: grid; gap: 22px; }
    .sobre-linha li { position: relative; }
    .sobre-linha li::before { content: ""; position: absolute; left: -34px; top: 5px; width: 14px; height: 14px; border-radius: 50%; background: #8117cb; box-shadow: 0 0 0 4px #f1e7f8; }
    .sobre-linha strong { display: block; font-family: "Bricolage Grotesque", sans-serif; font-size: 19px; color: var(--ink); }
    .sobre-linha p { margin: 4px 0 0; color: #4b3c57; max-width: 70ch; }
    .equipe-grade { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
    .pessoa { display: flex; flex-direction: column; gap: 12px; background: #fff; border: 1px solid #ece3f2; border-radius: 18px; padding: 22px; }
    .pessoa-topo { display: flex; align-items: center; gap: 14px; }
    .pessoa-foto { flex: 0 0 76px; width: 76px; height: 76px; border-radius: 50%; overflow: hidden; background: #f1e7f8; display: grid; place-items: center; font: 700 24px "Bricolage Grotesque", sans-serif; color: #8117cb; }
    .pessoa-foto img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .pessoa h3 { font-size: 19px; line-height: 1.2; margin: 0; letter-spacing: -.02em; }
    .pessoa-papel { display: inline-block; margin-top: 5px; font-size: 12.5px; font-weight: 700; color: #6b1aa8; background: #f4ebfb; border-radius: 6px; padding: 2px 8px; }
    .pessoa ul { margin: 0; padding-left: 18px; color: #4b3c57; font-size: 14.5px; }
    .pessoa ul li + li { margin-top: 3px; }
    .pessoa-contrib { margin: 0; font-size: 14.5px; color: #4b3c57; }
    .pessoa-contrib a { color: #7019af; text-decoration: underline; text-underline-offset: 3px; }
    .pessoa-links { display: flex; flex-wrap: wrap; gap: 8px; margin-top: auto; padding-top: 4px; }
    .pessoa-links a { font-size: 13.5px; font-weight: 600; color: #5b1790; border: 1px solid #dccbe9; border-radius: 8px; padding: 5px 10px; text-decoration: none; }
    .pessoa-links a:hover, .pessoa-links a:focus-visible { border-color: #8117cb; color: #8117cb; }
    .sobre-colunas { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
    .sobre-bloco { background: #f6f1fa; border-radius: 16px; padding: 20px 22px; }
    .sobre-bloco h3 { font-size: 18px; margin: 0 0 8px; }
    .sobre-bloco p { margin: 0; color: #4b3c57; font-size: 15px; }
    .sobre-bloco a { color: #7019af; text-decoration: underline; text-underline-offset: 3px; }
    .sobre-acoes { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 18px; }
    @media (max-width: 980px) { .equipe-grade, .sobre-colunas { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 680px) {
      .sobre-hero { padding: 30px 22px; }
      .sobre-numeros { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .equipe-grade, .sobre-colunas { grid-template-columns: minmax(0, 1fr); }
    }
    html[data-tema="escuro"] .sobre-hero { background: #3a261e; }
    html[data-tema="escuro"] .sobre-hero p, html[data-tema="escuro"] .sobre-secao > p.sobre-lead, html[data-tema="escuro"] .sobre-linha p,
    html[data-tema="escuro"] .pessoa ul, html[data-tema="escuro"] .pessoa-contrib, html[data-tema="escuro"] .sobre-bloco p { color: #d8cde0; }
    html[data-tema="escuro"] .sobre-numero { background: #2a2131; }
    html[data-tema="escuro"] .sobre-numero strong, html[data-tema="escuro"] .sobre-hero .sobre-rotulo { color: #d3a8f5; }
    html[data-tema="escuro"] .sobre-numero span { color: #c9b8d6; }
    html[data-tema="escuro"] .pessoa { background: #221a28; border-color: #3d3047; }
    html[data-tema="escuro"] .pessoa-papel { background: #3a2a47; color: #e2c6f8; }
    html[data-tema="escuro"] .pessoa-foto { background: #3a2a47; color: #e2c6f8; }
    html[data-tema="escuro"] .pessoa-links a { color: #e2c6f8; border-color: #55445f; }
    html[data-tema="escuro"] .pessoa-contrib a, html[data-tema="escuro"] .sobre-bloco a { color: #d3a8f5; }
    html[data-tema="escuro"] .sobre-bloco { background: #2a2131; }
    html[data-tema="escuro"] .sobre-linha { border-left-color: #4a3a56; }
    html[data-tema="escuro"] .sobre-linha li::before { box-shadow: 0 0 0 4px #2e2238; }
  </style>

  <main id="conteudo">
    <section class="sobre-hero home-container" aria-labelledby="sobre-titulo">
      <span class="sobre-rotulo">Sobre o projeto</span>
      <h1 id="sobre-titulo">Matemática para ver, explorar e entender</h1>
      <p>O Aula Interativa é um projeto da Escola de Ciências e Tecnologia da UFRN que transforma os temas mais abstratos de Cálculo, Equações Diferenciais e Álgebra Linear em gráficos, superfícies e construções que o aluno manipula com as próprias mãos.</p>
      <p>Cada atividade parte de uma dificuldade real de sala de aula: o aluno muda os parâmetros, observa o que acontece e confere o que aprendeu em quizzes com resolução passo a passo.</p>
      <div class="sobre-numeros">
        <div class="sobre-numero"><strong>56</strong><span>atividades interativas</span></div>
        <div class="sobre-numero"><strong>4</strong><span>disciplinas</span></div>
        <div class="sobre-numero"><strong>6</strong><span>pessoas na equipe</span></div>
        <div class="sobre-numero"><strong>2017</strong><span>primeira versão</span></div>
      </div>
    </section>

    <section class="sobre-secao home-container" aria-labelledby="historia-titulo">
      <h2 id="historia-titulo">Como o projeto começou</h2>
      <p class="sobre-lead">A plataforma nasceu como apoio às aulas do professor Hector Carrion e cresceu com a contribuição de alunos da UFRN ao longo dos anos.</p>
      <ol class="sobre-linha">
        <li><strong>2017 · A primeira versão</strong><p>O professor Hector registra a "Aula interativa para alunos de graduação: Cálculo III e Álgebra Linear". O desenvolvimento original da plataforma é de Maciel Barbosa, ex-aluno de Ciências e Tecnologia da UFRN.</p></li>
        <li><strong>Novas atividades</strong><p>Outros alunos ampliam o catálogo: Danilo Medeiros cria as atividades de Cinemática e Ciclóides, e Maria Eduarda desenvolve a de Transformações lineares.</p></li>
        <li><strong>2022 · Livros de apoio</strong><p>Os professores Hector Carrion e David Villanueva publicam "Cálculo II e aplicações". O livro "Cálculo III: Funções de Várias Variáveis", dos mesmos autores, também passa a apoiar os exercícios da plataforma.</p></li>
        <li><strong>2026 · A versão atual</strong><p>Luiz Felipe moderniza a plataforma: nova interface, com atividades de Cálculo I, Cálculo II e III, Equações Diferenciais e Transformadas e Álgebra Linear, além de quizzes, listas comentadas, materiais de estudo e modo claro/escuro.</p></li>
      </ol>
    </section>

    <section class="sobre-secao home-container" aria-labelledby="equipe-titulo">
      <h2 id="equipe-titulo">Quem faz o Aula Interativa</h2>
      <p class="sobre-lead">Todas as pessoas que já contribuíram com a plataforma, do idealizador aos desenvolvedores de cada versão.</p>
      <div class="equipe-grade">
                <article class="pessoa" aria-labelledby="p-HC">
          <div class="pessoa-topo">
            <div class="pessoa-foto" aria-hidden="true">
                            <img src="/_previa/equipe/hector.png" alt="" width="76" height="76" onerror="this.replaceWith(document.createTextNode('HC'))">
                          </div>
            <div>
              <h3 id="p-HC">Hector Leny Carrion Salazar</h3>
              <span class="pessoa-papel">Coordenador e idealizador</span>
            </div>
          </div>
                    <ul><li>Professor de Matemática da Escola de Ciências e Tecnologia (ECT/UFRN) desde 2009</li><li>Doutorado e mestrado em Física pelo Centro Brasileiro de Pesquisas Físicas (CBPF)</li><li>Pós-doutorados na UFRJ (2003–2005) e na USP (2005–2008), em física matemática</li></ul>
                    <p class="pessoa-contrib">Idealizou o Aula Interativa para os alunos de Cálculo e Álgebra Linear da ECT e é coautor de livros de Cálculo.</p>
                    <div class="pessoa-links">
                        <a href="https://www.escavador.com/sobre/442524/hector-leny-carrion-salazar" target="_blank" rel="noopener noreferrer">Escavador (Lattes) <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>
                      </div>
                  </article>
                <article class="pessoa" aria-labelledby="p-DV">
          <div class="pessoa-topo">
            <div class="pessoa-foto" aria-hidden="true">
                            <img src="/_previa/equipe/david.png" alt="" width="76" height="76" onerror="this.replaceWith(document.createTextNode('DV'))">
                          </div>
            <div>
              <h3 id="p-DV">David Armando Zavaleta Villanueva</h3>
              <span class="pessoa-papel">Coautor do material de estudo</span>
            </div>
          </div>
                    <ul><li>Professor do Departamento de Matemática (CCET/UFRN)</li><li>Doutorado em Matemática Pura (2006) e mestrado em Matemática (2002) pelo IME-USP</li><li>Graduação em Mecânica e Matemática pela Universidade Estadual de Moscou (1992)</li></ul>
                    <p class="pessoa-contrib">Coautor, com o professor Hector, dos livros "Cálculo III: Funções de Várias Variáveis" (base dos exercícios do quiz) e "Cálculo II e aplicações" (Ciência Moderna, 2022). Pesquisa análise, equações diferenciais ordinárias e estocásticas e teoria do caos.</p>
                    <div class="pessoa-links">
                        <a href="https://www.escavador.com/sobre/370374/david-armando-zavaleta-villanueva" target="_blank" rel="noopener noreferrer">Escavador (Lattes) <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>
                      </div>
                  </article>
                <article class="pessoa" aria-labelledby="p-MB">
          <div class="pessoa-topo">
            <div class="pessoa-foto" aria-hidden="true">
                            <img src="https://github.com/macielbarbosa.png?size=240" alt="" width="76" height="76" onerror="this.replaceWith(document.createTextNode('MB'))">
                          </div>
            <div>
              <h3 id="p-MB">Maciel Barbosa</h3>
              <span class="pessoa-papel">Desenvolvedor da versão original</span>
            </div>
          </div>
                    <ul><li>Ciências e Tecnologia, UFRN</li></ul>
                    <p class="pessoa-contrib">Construiu a primeira versão da plataforma, com as atividades de Álgebra Linear e Cálculo que deram origem ao site.</p>
                    <div class="pessoa-links">
                        <a href="https://github.com/macielbarbosa" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>
                        <a href="https://www.linkedin.com/in/macielbarbosa/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>
                        <a href="https://github.com/macielbarbosa/aulainterativa" target="_blank" rel="noopener noreferrer">Repositório original <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>
                      </div>
                  </article>
                <article class="pessoa" aria-labelledby="p-DM">
          <div class="pessoa-topo">
            <div class="pessoa-foto" aria-hidden="true">
                            <img src="https://github.com/medeirosDanilo.png?size=240" alt="" width="76" height="76" onerror="this.replaceWith(document.createTextNode('DM'))">
                          </div>
            <div>
              <h3 id="p-DM">Danilo Augusto M. Medeiros</h3>
              <span class="pessoa-papel">Desenvolvedor de atividades</span>
            </div>
          </div>
                    <p class="pessoa-contrib">Desenvolveu as atividades <a href="cinematica/">Cinemática de partícula no R³</a> e <a href="cicloides/">Ciclóides</a>.</p>
                    <div class="pessoa-links">
                        <a href="https://github.com/medeirosDanilo" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>
                      </div>
                  </article>
                <article class="pessoa" aria-labelledby="p-ME">
          <div class="pessoa-topo">
            <div class="pessoa-foto" aria-hidden="true">
                            <img src="https://github.com/Dudarng.png?size=240" alt="" width="76" height="76" onerror="this.replaceWith(document.createTextNode('ME'))">
                          </div>
            <div>
              <h3 id="p-ME">Maria Eduarda</h3>
              <span class="pessoa-papel">Desenvolvedora de atividades</span>
            </div>
          </div>
                    <ul><li>Engenharia de Computação, UFRN</li></ul>
                    <p class="pessoa-contrib">Desenvolveu a atividade <a href="transformacoes-lineares/">Transformações lineares e não lineares</a>.</p>
                    <div class="pessoa-links">
                        <a href="https://github.com/Dudarng" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>
                        <a href="https://www.linkedin.com/in/maria-eduarda-137778201" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>
                      </div>
                  </article>
                <article class="pessoa" aria-labelledby="p-LF">
          <div class="pessoa-topo">
            <div class="pessoa-foto" aria-hidden="true">
                            <img src="https://github.com/Luiz-OliveiraGomes.png?size=240" alt="" width="76" height="76" onerror="this.replaceWith(document.createTextNode('LF'))">
                          </div>
            <div>
              <h3 id="p-LF">Luiz Felipe de Oliveira Gomes</h3>
              <span class="pessoa-papel">Desenvolvedor da versão atual</span>
            </div>
          </div>
                    <ul><li>Ciências e Tecnologia, UFRN, com ênfase em Tecnologia da Computação</li></ul>
                    <p class="pessoa-contrib">Modernizou a plataforma: nova interface, atividades de Cálculo I, Cálculo II e III e EDT, quizzes com resolução, listas comentadas, materiais de estudo e modo claro/escuro.</p>
                    <div class="pessoa-links">
                        <a href="https://github.com/Luiz-OliveiraGomes" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>
                        <a href="https://www.linkedin.com/in/luiz-felipe-086b02240/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>
                        <a href="https://github.com/Luiz-OliveiraGomes/aula-interativa" target="_blank" rel="noopener noreferrer">Repositório desta versão <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>
                      </div>
                  </article>
              </div>
    </section>

    <section class="sobre-secao home-container" aria-labelledby="como-titulo">
      <h2 id="como-titulo">Como a plataforma funciona</h2>
      <div class="sobre-colunas">
        <div class="sobre-bloco"><h3>Explorar</h3><p>Cada atividade traz um gráfico ou uma superfície com parâmetros editáveis. As construções usam GeoGebra, desenho em canvas e visualização 3D, com as fórmulas escritas em MathJax.</p></div>
        <div class="sobre-bloco"><h3>Praticar</h3><p>Os <a href="quiz/?atividade=riemann">quizzes</a> corrigem a resposta na hora e mostram a resolução passo a passo. As <a href="listas/">listas</a> trazem os exercícios das disciplinas com a fonte de cada questão.</p></div>
        <div class="sobre-bloco"><h3>Estudar</h3><p>Os <a href="materiais/">materiais de estudo</a> reúnem notas de aula, slides, provas anteriores com gabarito e guias de EDT, organizados por disciplina.</p></div>
      </div>
      <div class="sobre-acoes">
        <a class="button" href="#atividades">Explorar atividades <span aria-hidden="true">→</span></a>
        <a class="button button-small" href="#contato">Fale com a equipe</a>
      </div>
    </section>
  </main>

  <footer class="home-footer">
    <div class="home-container footer-inner">
      <div class="institution"><img src="/imagens/ect-logo.png" alt="ECT" width="100" height="42"><span>Escola de Ciências e Tecnologia · UFRN</span><img src="/imagens/ufrn-logo.png" alt="UFRN" width="34" height="42"></div>
      <div class="footer-credit"><span>Projeto do professor Hector Carrion<br>Desenvolvimento original por Maciel Barbosa</span><span>Desenvolvimento desta versão<br><a href="https://github.com/Luiz-OliveiraGomes" target="_blank" rel="noopener noreferrer">Luiz Felipe · GitHub ↗</a></span></div>
      <a class="back-top" href="sobre-o-projeto/#myPage">Voltar ao início ↑</a>
    </div>
  </footer><script src="/js/assistente.js?v=20261215-ditado-barra" data-atividade="site" data-modo="flutuante" defer></script>
</body>
</html>
