<?php
// Conta do aluno: entrar, criar conta com o código da turma e "Minha conta".
// O progresso (atividades abertas e quiz) só é guardado com login. Desenho em docs/login-aluno.md.
declare(strict_types=1);
require __DIR__ . '/lib.php';

header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
header('Cache-Control: no-store');
$aluno = aluno_sessao();
$ip = $_SERVER['REMOTE_ADDR'] ?? '';
$erro = '';
$modo = isset($_GET['criar']) ? 'criar' : 'entrar';

function aluno_pagina_voltar(string $sufixo = ''): never
{
    header('Location: /aluno/' . $sufixo, true, 303);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    aluno_sessao_abrir();
    $acao = (string) ($_POST['acao'] ?? '');
    $texto = static fn(string $c): string => is_string($_POST[$c] ?? null) ? $_POST[$c] : '';
    if (!aluno_csrf_ok($_POST['csrf'] ?? null)) {
        http_response_code(403);
        $erro = 'A página ficou aberta por muito tempo. Tente de novo.';
        if ($acao === 'criar') $modo = 'criar';
    } elseif (!$aluno && $acao === 'entrar') {
        [$resultado, $conta] = aluno_login($texto('usuario'), $texto('senha'), $ip);
        if ($resultado === 'ok') {
            aluno_entrar($conta, !empty($_POST['lembrar']));
            aluno_pagina_voltar();
        }
        $erro = $resultado === 'bloqueado' ? 'Muitas tentativas erradas. Espere 15 minutos e tente de novo.' : 'Usuário ou senha incorretos.';
    } elseif (!$aluno && $acao === 'criar') {
        $modo = 'criar';
        if ($texto('senha') !== $texto('senha2')) {
            $erro = 'As duas senhas não são iguais.';
        } else {
            [$conta, $erro] = aluno_cadastrar($texto('nome'), $texto('usuario'), $texto('senha'), $texto('codigo'), $ip);
            if ($conta) {
                aluno_entrar($conta, !empty($_POST['lembrar']));
                $_SESSION['flash_aluno'] = ['ok' => 'Conta criada. A partir de agora o site guarda as atividades que você abrir e suas notas no quiz.'];
                aluno_pagina_voltar();
            }
        }
    } elseif ($aluno) {
        $usuario = (string) $aluno['usuario'];
        $flash = null;
        switch ($acao) {
            case 'sair':
                aluno_sair();
                aluno_pagina_voltar();
            case 'turma':
                $e = aluno_entrar_turma($usuario, $texto('codigo'), $ip);
                // O aviso aparece no próprio cartão "Suas turmas", perto do campo do código.
                $flash = ($e === '' ? ['ok' => 'Você entrou na turma.'] : ['erro' => $e]) + ['onde' => 'turma'];
                break;
            case 'senha':
                $e = $texto('nova') !== $texto('nova2') ? 'As duas senhas novas não são iguais.' : aluno_trocar_senha($usuario, $texto('atual'), $texto('nova'));
                $flash = $e === '' ? ['ok' => 'Senha trocada. As outras sessões abertas com a senha antiga foram encerradas.'] : ['erro' => $e];
                break;
            case 'apagar':
                $e = empty($_POST['confirmo']) ? 'Marque a caixa de confirmação para apagar a conta.' : aluno_apagar_conta($usuario, $texto('senha'));
                if ($e === '') {
                    aluno_sair();
                    aluno_pagina_voltar('?apagada=1');
                }
                $flash = ['erro' => $e];
                break;
        }
        if ($flash) $_SESSION['flash_aluno'] = $flash;
        aluno_pagina_voltar();
    } else {
        aluno_pagina_voltar();
    }
}

$csrf = aluno_csrf();
$flash = $_SESSION['flash_aluno'] ?? [];
unset($_SESSION['flash_aluno']);
$h = static fn(?string $s): string => htmlspecialchars((string) $s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$v = static fn(string $c): string => is_string($_POST[$c] ?? null) ? htmlspecialchars($_POST[$c], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8') : '';
$turmas = aluno_turmas();
$titulo = $aluno ? 'Minha conta' : ($modo === 'criar' ? 'Criar conta de aluno' : 'Login');
?>
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title><?= $h($titulo) ?> · Aula Interativa</title>
  <link rel="icon" href="/icon/favicon.svg?v=20261201-modern" type="image/svg+xml">
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/home.css?v=20261214z">
  <link rel="stylesheet" href="/css/materiais.css?v=20261214-capas-secoes2">
  <link rel="stylesheet" href="/css/tema-escuro.css?v=20261201-tema">
  <link rel="stylesheet" href="/css/tema.css?v=20261215-tema">
  <link rel="stylesheet" href="/css/professor.css?v=20261219-categorias">
  <link rel="stylesheet" href="/css/aluno.css?v=20261214a3">
  <link rel="stylesheet" href="/css/quiz-aula.css?v=20261219-analise2">
  <script src="/js/navigation.js?v=20261215-painel" defer></script>
  <script src="/js/tema.js?v=20261201-tema" defer></script>
</head>
<body class="materials-page professor-page aluno-page">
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
<?php if (!$aluno): ?>
    <section class="prof-entrada aluno-entrada" aria-labelledby="entrada-titulo">
      <h1 id="entrada-titulo">Login</h1>
      <nav class="login-abas" aria-label="Tipo de conta">
        <a href="/aluno/" aria-current="page">Aluno</a>
        <a href="/professor/">Professor</a>
      </nav>
<?php if (isset($_GET['apagada'])): ?>
      <p class="aluno-ok" role="status">Sua conta e todos os seus dados foram apagados.</p>
<?php endif; ?>
      <div class="login-subabas" role="tablist" aria-label="Entrar ou criar conta">
        <a role="tab" href="/aluno/" aria-selected="<?= $modo === 'entrar' ? 'true' : 'false' ?>">Entrar</a>
        <a role="tab" href="/aluno/?criar" aria-selected="<?= $modo === 'criar' ? 'true' : 'false' ?>">Criar conta</a>
      </div>
      <?php if ($erro): ?><p class="prof-erro" role="alert"><?= $h($erro) ?></p><?php endif; ?>
<?php if ($modo === 'entrar'): ?>
      <p class="mat-lead">Entre para o site guardar as atividades que você abre e suas notas no quiz. Sem login, tudo continua aberto, mas nada fica guardado.</p>
      <form method="post" action="/aluno/" class="prof-form">
        <input type="hidden" name="csrf" value="<?= $h($csrf) ?>">
        <input type="hidden" name="acao" value="entrar">
        <label>Usuário <input name="usuario" autocomplete="username" required autocapitalize="none" spellcheck="false" value="<?= $v('usuario') ?>"></label>
        <label>Senha <input name="senha" type="password" autocomplete="current-password" required></label>
        <label class="aluno-check"><input type="checkbox" name="lembrar" value="1"> Continuar conectado neste computador (não marque em computador compartilhado)</label>
        <button class="mat-btn prof-btn-principal" type="submit">Entrar</button>
      </form>
      <p class="aluno-nota">Esqueceu a senha? Peça ao professor da turma uma senha temporária.</p>
<?php else: ?>
      <p class="mat-lead">Use o código da turma que o professor passou.</p>
      <div class="aluno-aviso">
        <strong>O que fica guardado e quem vê</strong>
        <p>O professor da turma vê seu nome, as atividades que você abriu, suas notas nos quizzes e a primeira resposta que você deu em cada questão. No quiz da aula, ele vê as alternativas que você marcou, a nota e o horário de início e de entrega.</p>
        <p>O site guarda seu nome, o usuário, a senha cifrada, as atividades abertas (primeira e última vez, quantas vezes) e, no quiz, a melhor nota e a primeira resposta de cada questão, certa ou errada. Não pedimos e-mail nem matrícula. Em "Minha conta" você pode apagar a conta e todos esses dados.</p>
      </div>
      <form method="post" action="/aluno/?criar" class="prof-form">
        <input type="hidden" name="csrf" value="<?= $h($csrf) ?>">
        <input type="hidden" name="acao" value="criar">
        <label>Código da turma <input name="codigo" required autocapitalize="characters" spellcheck="false" autocomplete="off" placeholder="Ex.: K7M-Q2P" value="<?= $v('codigo') ?>"></label>
        <label>Seu nome, como o professor vai ver <input name="nome" required minlength="3" maxlength="80" autocomplete="name" value="<?= $v('nome') ?>"></label>
        <label>Usuário <input name="usuario" required minlength="3" maxlength="32" pattern="[A-Za-z0-9][A-Za-z0-9._\-]{2,31}" autocomplete="username" autocapitalize="none" spellcheck="false" value="<?= $v('usuario') ?>">
          <small>De 3 a 32 caracteres: letras sem acento, números, ponto, hífen ou sublinhado.</small></label>
        <label>Senha <input name="senha" type="password" required minlength="8" autocomplete="new-password"><small>Pelo menos 8 caracteres.</small></label>
        <label>Repita a senha <input name="senha2" type="password" required minlength="8" autocomplete="new-password"></label>
        <label class="aluno-check"><input type="checkbox" name="lembrar" value="1"> Continuar conectado neste computador</label>
        <button class="mat-btn prof-btn-principal" type="submit">Criar conta</button>
      </form>
<?php endif; ?>
    </section>
<?php else:
    $resumo = aluno_resumo($aluno);
    $minhas = array_values(array_filter(array_map(fn($id) => $turmas[$id] ?? null, $aluno['turmas'] ?? [])));
?>
    <div class="prof-topo">
      <div>
        <p class="mat-artigo-tema">Área do aluno</p>
        <h1>Minha conta</h1>
        <p class="mat-lead">Olá, <?= $h($aluno['nome']) ?> (usuário <code><?= $h($aluno['usuario']) ?></code>).</p>
      </div>
      <form method="post" action="/aluno/">
        <input type="hidden" name="csrf" value="<?= $h($csrf) ?>">
        <input type="hidden" name="acao" value="sair">
        <button class="mat-btn mat-btn-ghost" type="submit">Sair</button>
      </form>
    </div>
<?php $flashTurma = ($flash['onde'] ?? '') === 'turma'; ?>
<?php if ($flashTurma): ?>
<?php elseif (!empty($flash['ok'])): ?>
    <p class="aluno-ok" role="status"><?= $h($flash['ok']) ?></p>
<?php elseif (!empty($flash['erro'])): ?>
    <p class="prof-erro" role="alert"><?= $h($flash['erro']) ?></p>
<?php endif; ?>
<?php if (!empty($aluno['temporaria'])): ?>
    <p class="prof-erro aluno-temporaria" role="alert">Você entrou com uma senha temporária dada pelo professor. Troque a senha abaixo.</p>
<?php endif; ?>
<?php
    // Quiz da aula publicado pelo professor e que o aluno ainda não terminou: aparece no topo.
    $quizzesAbertos = array_filter(quizaula_para_aluno($aluno), function ($q) use ($aluno) {
        if (($q['situacao'] ?? '') !== 'publicado') return false;
        $t = quizaula_tentativa((string) $q['id'], $aluno);
        return !$t || !quizaula_terminou($q, $t);
    });
?>
<?php foreach ($quizzesAbertos as $q): $comecou = (bool) quizaula_tentativa((string) $q['id'], $aluno); ?>
    <section class="aluno-cartao quiz-aula-chamada" aria-label="Quiz da aula aberto">
      <p><strong>Quiz da aula aberto:</strong> <?= $h($q['titulo']) ?> · <?= count($q['questoes']) ?> questões · <?= (int) $q['duracao'] ?> min</p>
      <a class="mat-btn prof-btn-principal" href="/aluno/quiz.php?id=<?= $h($q['id']) ?>"><?= $comecou ? 'Continuar respondendo' : 'Responder agora' ?></a>
    </section>
<?php endforeach; ?>

    <div class="aluno-grade">
      <section class="aluno-cartao" aria-labelledby="conta-progresso">
        <h2 id="conta-progresso">Seu progresso</h2>
        <p><?= $resumo['abertas'] ?> atividade<?= $resumo['abertas'] === 1 ? '' : 's' ?> aberta<?= $resumo['abertas'] === 1 ? '' : 's' ?> · <?= $resumo['quizzes'] ?> quiz<?= $resumo['quizzes'] === 1 ? '' : 'zes' ?> concluído<?= $resumo['quizzes'] === 1 ? '' : 's' ?><?= $resumo['media'] !== null ? ' · nota média ' . $resumo['media'] . '%' : '' ?></p>
        <p><a href="/index.php#atividades">Ir para as atividades →</a></p>
        <p><a href="/aluno/quiz.php">Quiz da aula: notas e gabaritos →</a></p>
      </section>

      <section class="aluno-cartao" aria-labelledby="conta-turmas">
        <h2 id="conta-turmas">Suas turmas</h2>
<?php if (!$minhas): ?>
        <p>Você não está em nenhuma turma.</p>
<?php else: ?>
        <ul class="aluno-turmas">
<?php foreach ($minhas as $t): $prof = prof_conta((string) $t['professor']); ?>
          <li><strong><?= $h($t['nome']) ?></strong><?= $prof ? ' · ' . $h($prof['nome']) : '' ?></li>
<?php endforeach; ?>
        </ul>
<?php endif; ?>
        <form method="post" action="/aluno/" class="prof-form aluno-form-linha">
          <input type="hidden" name="csrf" value="<?= $h($csrf) ?>">
          <input type="hidden" name="acao" value="turma">
          <label>Entrar em outra turma <input name="codigo" required autocapitalize="characters" spellcheck="false" autocomplete="off" placeholder="Código da turma"></label>
          <button class="mat-btn" type="submit">Entrar na turma</button>
        </form>
<?php if ($flashTurma && !empty($flash['ok'])): ?>
        <p class="aluno-ok" role="status"><?= $h($flash['ok']) ?></p>
<?php elseif ($flashTurma && !empty($flash['erro'])): ?>
        <p class="prof-erro" role="alert"><?= $h($flash['erro']) ?></p>
<?php endif; ?>
        <p class="aluno-nota">O professor de cada turma vê seu nome, as atividades que você abriu, suas notas nos quizzes e a primeira resposta que você deu em cada questão.</p>
      </section>

      <section class="aluno-cartao" aria-labelledby="conta-senha">
        <h2 id="conta-senha">Trocar a senha</h2>
        <form method="post" action="/aluno/" class="prof-form">
          <input type="hidden" name="csrf" value="<?= $h($csrf) ?>">
          <input type="hidden" name="acao" value="senha">
          <input type="text" name="usuario" value="<?= $h($aluno['usuario']) ?>" autocomplete="username" hidden>
          <label>Senha atual <input name="atual" type="password" required autocomplete="current-password"></label>
          <label>Senha nova <input name="nova" type="password" required minlength="8" autocomplete="new-password"><small>Pelo menos 8 caracteres.</small></label>
          <label>Repita a senha nova <input name="nova2" type="password" required minlength="8" autocomplete="new-password"></label>
          <button class="mat-btn" type="submit">Trocar a senha</button>
        </form>
      </section>

      <section class="aluno-cartao aluno-perigo" aria-labelledby="conta-apagar">
        <h2 id="conta-apagar">Apagar a conta</h2>
        <p>Apaga sua conta, as atividades abertas e as notas do quiz. Os professores deixam de ver seus dados. Não dá para desfazer.</p>
        <form method="post" action="/aluno/" class="prof-form">
          <input type="hidden" name="csrf" value="<?= $h($csrf) ?>">
          <input type="hidden" name="acao" value="apagar">
          <label>Sua senha <input name="senha" type="password" required autocomplete="current-password"></label>
          <label class="aluno-check"><input type="checkbox" name="confirmo" value="1" required> Quero apagar minha conta e todos os meus dados</label>
          <button class="mat-btn aluno-btn-perigo" type="submit">Apagar conta e dados</button>
        </form>
      </section>
    </div>
<?php endif; ?>
  </main>
  <footer class="mat-footer">Aula Interativa · ECT/UFRN</footer>
</body>
</html>
