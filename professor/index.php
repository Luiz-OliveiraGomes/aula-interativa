<?php
// Área do professor: entrada (usuário e senha, só administradores) e painel de materiais.
declare(strict_types=1);
require __DIR__ . '/lib.php';

header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
$usuario = prof_sessao();
$erro = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    prof_sessao_abrir();
    if (!prof_csrf_ok($_POST['csrf'] ?? null)) {
        http_response_code(403);
        $erro = 'A página ficou aberta por muito tempo. Tente de novo.';
    } elseif (($_POST['acao'] ?? '') === 'sair') {
        if ($usuario) prof_registrar($usuario, 'sair', '-');
        prof_sair();
        header('Location: /professor/', true, 303);
        exit;
    } else {
        $nome = trim((string) ($_POST['usuario'] ?? ''));
        $resultado = prof_login($nome, (string) ($_POST['senha'] ?? ''), $_SERVER['REMOTE_ADDR'] ?? '');
        if ($resultado === 'ok') {
            prof_entrar($nome);
            prof_registrar($nome, 'entrar', '-');
            header('Location: /professor/', true, 303);
            exit;
        }
        $erro = $resultado === 'bloqueado'
            ? 'Muitas tentativas erradas. Espere 15 minutos e tente de novo.'
            : 'Usuário ou senha incorretos.';
    }
}
$conta = $usuario ? prof_conta($usuario) : null;
$csrf = prof_csrf();
header('Cache-Control: no-store');
$versao = '20261214-capas-secoes2';
?>
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title><?= $conta ? 'Painel do professor' : 'Login' ?> · Aula Interativa</title>
  <link rel="icon" href="/icon/favicon.svg?v=20261201-modern" type="image/svg+xml">
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/home.css?v=20261214z">
  <link rel="stylesheet" href="/css/materiais.css?v=<?= $versao ?>">
  <link rel="stylesheet" href="/css/tema-escuro.css?v=20261201-tema">
  <link rel="stylesheet" href="/css/tema.css?v=20261215-tema">
  <link rel="stylesheet" href="/css/movimento.css?v=20261204-cabecalho2">
  <link rel="stylesheet" href="/css/artigos.css?v=20261215-sem-imagem">
  <link rel="stylesheet" href="/css/professor.css?v=20261219-categorias">
  <link rel="stylesheet" href="/css/aluno.css?v=20261214a3">
  <script src="/js/navigation.js?v=20261215-painel" defer></script>
  <script src="/js/tema.js?v=20261201-tema" defer></script>
  <script src="/js/movimento.js?v=20261215-transicao3" defer></script>
<?php if ($conta): ?>
  <link rel="stylesheet" href="/css/assistente.css?v=20261215-ditado-barra">
  <script src="/js/assistente.js?v=20261215-ditado-barra" data-atividade="painel-professor" data-modo="flutuante"
    data-csrf="<?= prof_texto($csrf) ?>" defer></script>
  <script src="/js/materiais-professor.js?v=20261215-sem-imagem" defer></script>
  <script src="/js/professor.js?v=20261219-categorias" type="module"></script>
<?php endif; ?>
</head>
<body class="materials-page professor-page">
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <header class="home-header">
    <div class="home-container header-inner">
      <a class="home-brand" href="/"><span class="brand-orbit" aria-hidden="true"></span>Aula Interativa</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="home-navigation" aria-label="Abrir menu"><span></span><span></span><span></span></button>
      <nav id="home-navigation" aria-label="Navegação principal" data-menu-agrupado>
        <a href="/sobre-o-projeto/">Sobre</a>
        <details class="previa-menu-grupo">
          <summary>Disciplinas</summary>
          <div>
            <a href="/index.php#calculo-1">Cálculo I</a>
            <a href="/index.php#calculo">Cálculo II e III</a>
            <a href="/index.php#edt">EDT</a>
            <a href="/index.php#algebra-linear">Álgebra Linear</a>
          </div>
        </details>
        <details class="previa-menu-grupo">
          <summary>Materiais</summary>
          <div>
            <a href="/materiais/">Materiais de estudo</a>
            <a href="/materiais/#provas">Provas e gabaritos</a>
            <a href="/listas/">Listas resolvidas</a>
          </div>
        </details>
        <a href="/index.php#contato">Contato</a>
        <a class="button button-small" href="/index.php#atividades">Explorar atividades</a>
      </nav>
    </div>
  </header>

  <main id="conteudo" class="mat-main prof-main">
<?php if (!$conta): ?>
    <section class="prof-entrada" aria-labelledby="entrada-titulo">
      <h1 id="entrada-titulo">Login</h1>
      <nav class="login-abas" aria-label="Tipo de conta">
        <a href="/aluno/">Aluno</a>
        <a href="/professor/" aria-current="page">Professor</a>
      </nav>
      <p class="mat-lead">Área dos professores, para publicar materiais e acompanhar as turmas.</p>
      <?php if ($erro): ?><p class="prof-erro" role="alert"><?= prof_texto($erro) ?></p><?php endif; ?>
      <form method="post" action="/professor/" class="prof-form">
        <input type="hidden" name="csrf" value="<?= prof_texto($csrf) ?>">
        <label>Usuário <input name="usuario" autocomplete="username" required autocapitalize="none" spellcheck="false" value="<?= prof_texto($_POST['usuario'] ?? '') ?>"></label>
        <label>Senha <input name="senha" type="password" autocomplete="current-password" required></label>
        <button class="mat-btn prof-btn-principal" type="submit">Entrar</button>
      </form>
    </section>
<?php else: ?>
    <div class="prof-topo">
      <div>
        <p class="mat-artigo-tema">Área do professor</p>
        <h1>Painel do professor</h1>
        <p class="mat-lead">Olá, <?= prof_texto($conta['nome']) ?>. Escolha o que quer fazer.</p>
      </div>
      <form method="post" action="/professor/">
        <input type="hidden" name="csrf" value="<?= prof_texto($csrf) ?>">
        <input type="hidden" name="acao" value="sair">
        <button class="mat-btn mat-btn-ghost" type="submit">Sair</button>
      </form>
    </div>
    <!-- Categorias do painel (pedido do Luiz em 19/12/2026: menos coisa na tela, mesmas funções).
         A classe prof-links fica porque o assistente.js procura ali o link de Sugestões. -->
    <nav class="prof-links prof-categorias" aria-label="Áreas do painel">
      <section class="prof-categoria" aria-labelledby="cat-sala">
        <h2 id="cat-sala">Em sala de aula</h2>
        <a href="/professor/turmas.php"><strong>Turmas e progresso dos alunos</strong><span>Código da turma, alunos, atividades abertas e notas</span></a>
        <a href="/professor/quizzes.php"><strong>Quiz da aula (com tempo)</strong><span>Montar, publicar no fim da aula e baixar as notas</span></a>
      </section>
      <section class="prof-categoria" aria-labelledby="cat-materiais">
        <h2 id="cat-materiais">Materiais</h2>
        <a href="#novo" data-aba="novo"><strong>Publicar material</strong><span>PDF, vídeo, áudio ou página</span></a>
        <a href="#publicados" data-aba="publicados"><strong>Publicados por você</strong><span>Editar, ocultar ou apagar</span></a>
        <a href="#site" data-aba="site"><strong>Materiais do site</strong><span>Todos os cartões da página de Materiais</span></a>
        <a href="#secoes" data-aba="secoes"><strong>Disciplinas e seções</strong><span>Criar, renomear e ordenar</span></a>
      </section>
      <section class="prof-categoria" aria-labelledby="cat-site">
        <h2 id="cat-site">Acompanhar o site</h2>
        <a href="/professor/uso.php"><strong>Uso do site</strong><span>Aberturas das atividades e erros no quiz</span></a>
        <a href="/professor/sugestoes.php"><strong>Sugestões para o site</strong><span>Pedir mudanças e acompanhar os pedidos</span></a>
      </section>
    </nav>
    <div id="painel" data-csrf="<?= prof_texto($csrf) ?>" data-usuario="<?= prof_texto($usuario) ?>" data-nome="<?= prof_texto($conta['nome']) ?>"
         data-taxonomia="<?= prof_texto(json_encode(prof_taxonomia_painel(prof_taxonomia()), JSON_UNESCAPED_UNICODE)) ?>"
         data-tipos="<?= prof_texto(json_encode(prof_tipos(), JSON_UNESCAPED_UNICODE)) ?>"
         data-parte="<?= (int) prof_config()['parte'] ?>"
         data-limites="<?= prof_texto(json_encode(prof_config()['limites'])) ?>">
      <p>Carregando o painel…</p>
      <noscript><p>O painel precisa de JavaScript ligado.</p></noscript>
    </div>
<?php endif; ?>
  </main>
  <footer class="mat-footer">Aula Interativa · ECT/UFRN</footer>
</body>
</html>
