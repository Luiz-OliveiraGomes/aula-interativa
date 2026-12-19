<?php
// Quiz da aula, lado do aluno: lista os quizzes publicados para as turmas dele, e cada aluno
// responde uma vez, dentro do tempo. As respostas são salvas a cada clique; ao fim do tempo, a página
// entrega sozinha. O gabarito só aparece depois que o professor encerra o quiz. Desenho em docs/quiz-aula.md.
declare(strict_types=1);
require __DIR__ . '/lib.php';

header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
header('Cache-Control: no-store');
$aluno = aluno_sessao();
$h = static fn(?string $s): string => htmlspecialchars((string) $s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
const QUIZAULA_LETRAS_ALUNO = 'ABCDEFGH';

function quizaluno_data(int $ts): string
{
    return $ts > 0 ? (new DateTime('@' . $ts))->setTimezone(new DateTimeZone('America/Fortaleza'))->format('d/m/Y H:i') : '—';
}

function quizaluno_json(array $dados, int $codigo = 200): never
{
    http_response_code($codigo);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

$id = quizaula_id_valido($_GET['id'] ?? null) ? $_GET['id'] : '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    aluno_sessao_abrir();
    $acao = (string) ($_POST['acao'] ?? '');
    $id = quizaula_id_valido($_POST['quiz'] ?? null) ? $_POST['quiz'] : '';
    $cruzado = ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? 'same-origin') === 'cross-site';
    if (!$aluno || $cruzado || !aluno_csrf_ok($_POST['csrf'] ?? null)) {
        if ($acao === 'salvar') quizaluno_json(['ok' => false, 'erro' => 'Sua sessão expirou. Entre de novo; as respostas já salvas continuam valendo.'], 403);
        http_response_code(403);
        exit('A página ficou aberta por muito tempo ou a sessão expirou. Entre de novo em /aluno/.');
    }
    if ($acao === 'comecar') {
        $erro = quizaula_comecar($aluno, $id);
        if ($erro !== '') $_SESSION['flash_quiz'] = $erro;
    } elseif ($acao === 'salvar') {
        $q = (string) ($_POST['q'] ?? '');
        $o = (string) ($_POST['o'] ?? '');
        [$ok, $erro, $restante] = quizaula_responder($aluno, $id, [$q => $o], false);
        quizaluno_json(['ok' => $ok, 'erro' => $erro, 'restante' => $restante], $ok ? 200 : 409);
    } elseif ($acao === 'entregar') {
        $respostas = is_array($_POST['r'] ?? null) ? $_POST['r'] : [];
        [$ok, $erro] = quizaula_responder($aluno, $id, $respostas, true);
        if (!$ok) $_SESSION['flash_quiz'] = $erro;
    }
    header('Location: /aluno/quiz.php' . ($id !== '' ? '?id=' . $id : ''), true, 303);
    exit;
}

$flash = '';
if ($aluno) {
    aluno_sessao_abrir();
    $flash = (string) ($_SESSION['flash_quiz'] ?? '');
    unset($_SESSION['flash_quiz']);
    $csrf = aluno_csrf();
}
$quiz = $aluno && $id !== '' ? quizaula_do_aluno($aluno, $id) : null;
if ($id !== '' && $aluno && !$quiz) http_response_code(404);
$tentativa = $quiz ? quizaula_tentativa($id, $aluno) : null;
$agora = time();
$terminou = $tentativa && quizaula_terminou($quiz, $tentativa, $agora);
$restante = $tentativa && !$terminou ? max(0, quizaula_prazo($quiz, $tentativa) - $agora) : 0;
$titulo = $quiz ? $quiz['titulo'] : 'Quiz da aula';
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
  <script type="text/x-mathjax-config">MathJax.Hub.Config({ showMathMenu: false, messageStyle: 'none', tex2jax: { inlineMath: [['\\(', '\\)']], displayMath: [['\\[', '\\]']], processEscapes: true }, CommonHTML: { linebreaks: { automatic: true, width: "container" } } });</script>
  <script src="/vendor/mathjax/MathJax.js?config=TeX-MML-AM_CHTML" async></script>
</head>
<body class="materials-page professor-page aluno-page quiz-aula-aluno">
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <header class="home-header">
    <div class="home-container header-inner">
      <a class="home-brand" href="/"><span class="brand-orbit" aria-hidden="true"></span>Aula Interativa</a>
      <nav id="home-navigation" aria-label="Navegação principal">
        <a href="/index.php#atividades">Atividades</a>
        <a href="/aluno/">Minha conta</a>
        <a href="/aluno/quiz.php"<?= $quiz ? '' : ' aria-current="page"' ?>>Quiz da aula</a>
      </nav>
    </div>
  </header>

  <main id="conteudo" class="mat-main prof-main">
<?php if (!$aluno): ?>
    <section class="prof-entrada aluno-entrada">
      <h1>Quiz da aula</h1>
      <p class="mat-lead">Entre na sua conta de aluno para responder o quiz da aula.</p>
      <p><a class="mat-btn prof-btn-principal" href="/aluno/">Entrar</a></p>
    </section>

<?php elseif ($id === '' || !$quiz): $lista = quizaula_para_aluno($aluno); ?>
    <p class="mat-artigo-tema">Área do aluno</p>
    <h1>Quiz da aula</h1>
<?php if ($id !== ''): ?>
    <p class="prof-erro" role="alert">Quiz não encontrado. Ele pode ter sido apagado, ou é de uma turma em que você não está.</p>
<?php endif; ?>
<?php if (!$lista): ?>
    <p class="mat-lead">Nenhum quiz publicado para as suas turmas por enquanto. Quando o professor publicar, ele aparece aqui e em <a href="/aluno/">Minha conta</a>.</p>
<?php else: ?>
    <ul class="quiz-aula-lista-aluno">
<?php foreach ($lista as $q): $t = quizaula_tentativa((string) $q['id'], $aluno); $fim = $t && quizaula_terminou($q, $t, $agora); $n = $t ? quizaula_nota($q, $t) : null; ?>
      <li class="aluno-cartao">
        <h2><a href="/aluno/quiz.php?id=<?= $h($q['id']) ?>"><?= $h($q['titulo']) ?></a></h2>
        <p><?= count($q['questoes']) ?> questões · <?= (int) $q['duracao'] ?> min · <?= quizaula_pontos_exibir(quizaula_total($q)) ?> pontos</p>
        <p>
<?php if ($fim): ?>
          <strong>Sua nota: <?= quizaula_pontos_exibir($n['pontos']) ?> de <?= quizaula_pontos_exibir($n['total']) ?></strong>
<?php elseif ($t): ?>
          <a class="mat-btn prof-btn-principal" href="/aluno/quiz.php?id=<?= $h($q['id']) ?>">Continuar respondendo</a>
<?php elseif ($q['situacao'] === 'publicado'): ?>
          <a class="mat-btn prof-btn-principal" href="/aluno/quiz.php?id=<?= $h($q['id']) ?>">Responder</a>
<?php else: ?>
          <span class="aluno-nota">Encerrado. Você não respondeu.</span>
<?php endif; ?>
        </p>
      </li>
<?php endforeach; ?>
    </ul>
<?php endif; ?>

<?php else: $total = quizaula_total($quiz); ?>
    <p class="mat-artigo-tema"><a href="/aluno/quiz.php">← Quiz da aula</a></p>
    <h1><?= $h($quiz['titulo']) ?></h1>
    <p class="mat-lead"><?= count($quiz['questoes']) ?> questões · <?= (int) $quiz['duracao'] ?> minutos · <?= quizaula_pontos_exibir($total) ?> pontos</p>
<?php if ($flash !== ''): ?>
    <p class="prof-erro" role="alert"><?= $h($flash) ?></p>
<?php endif; ?>
<?php if (($quiz['instrucoes'] ?? '') !== ''): ?>
    <div class="aluno-aviso"><?= nl2br($h($quiz['instrucoes'])) ?></div>
<?php endif; ?>

<?php if (!$tentativa): ?>
<?php if ($quiz['situacao'] !== 'publicado'): ?>
    <p class="aluno-nota">Este quiz foi encerrado pelo professor, e você não chegou a responder.</p>
<?php else: ?>
    <section class="aluno-cartao quiz-aula-comecar">
      <p>Você tem <strong><?= (int) $quiz['duracao'] ?> minutos</strong> a partir do momento em que clicar em <strong>Começar</strong>. Cada resposta é salva quando você marca a alternativa. Dá para responder uma vez só; quando o tempo acaba, o quiz é entregue sozinho.</p>
      <form method="post" action="/aluno/quiz.php" data-confirmar="Começar agora? O tempo começa a contar.">
        <input type="hidden" name="csrf" value="<?= $h($csrf) ?>">
        <input type="hidden" name="quiz" value="<?= $h($id) ?>">
        <button class="mat-btn prof-btn-principal" name="acao" value="comecar" type="submit">Começar</button>
      </form>
    </section>
<?php endif; ?>

<?php elseif (!$terminou): ?>
    <div class="quiz-aula-relogio" id="quiz-relogio" role="timer" aria-live="off" data-restante="<?= $restante ?>">
      <span>Tempo restante</span> <strong id="quiz-tempo"><?= sprintf('%d:%02d', intdiv($restante, 60), $restante % 60) ?></strong>
      <span class="quiz-aula-salvo" id="quiz-salvo" aria-live="polite"></span>
    </div>
    <form method="post" action="/aluno/quiz.php" id="quiz-form" class="quiz-aula-responder">
      <input type="hidden" name="csrf" value="<?= $h($csrf) ?>">
      <input type="hidden" name="quiz" value="<?= $h($id) ?>">
      <input type="hidden" name="acao" value="entregar">
      <ol class="quiz-aula-gabarito">
<?php foreach ($tentativa['ordem'] as [$qi, $opcoes]): $qq = $quiz['questoes'][$qi] ?? null; if (!$qq) continue; $marcada = $tentativa['respostas'][$qi] ?? null; ?>
        <li>
          <fieldset>
            <legend class="quiz-aula-enunciado"><?= nl2br($h($qq['enunciado'])) ?> <span class="turma-sub">(<?= quizaula_pontos_exibir((float) $qq['pontos']) ?> pt)</span></legend>
<?php foreach ($opcoes as $k => $oi): if (!isset($qq['opcoes'][$oi])) continue; ?>
            <label class="quiz-aula-alternativa"><input type="radio" name="r[<?= (int) $qi ?>]" value="<?= (int) $oi ?>"<?= $marcada !== null && (int) $marcada === (int) $oi ? ' checked' : '' ?>> <strong><?= QUIZAULA_LETRAS_ALUNO[$k] ?>)</strong> <span><?= $h($qq['opcoes'][$oi]) ?></span></label>
<?php endforeach; ?>
          </fieldset>
        </li>
<?php endforeach; ?>
      </ol>
      <p class="quiz-aula-entregar"><button class="mat-btn prof-btn-principal" type="submit">Entregar</button> <span class="aluno-nota" id="quiz-faltam"></span></p>
    </form>
    <script>
    (function () {
      var form = document.getElementById('quiz-form'), tempo = document.getElementById('quiz-tempo');
      var relogio = document.getElementById('quiz-relogio'), salvo = document.getElementById('quiz-salvo');
      var fim = Date.now() + Number(relogio.dataset.restante) * 1000, entregando = false;
      function faltam() {
        var total = form.querySelectorAll('fieldset').length, feitas = form.querySelectorAll('input[type=radio]:checked').length;
        document.getElementById('quiz-faltam').textContent = feitas === total ? 'Todas respondidas.' : 'Respondidas: ' + feitas + ' de ' + total + '.';
        return total - feitas;
      }
      function entregar() { if (entregando) return; entregando = true; window.onbeforeunload = null; form.submit(); }
      function tique() {
        var s = Math.max(0, Math.round((fim - Date.now()) / 1000));
        tempo.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
        relogio.classList.toggle('quiz-aula-pouco', s <= 60);
        if (s <= 0) { salvo.textContent = 'Tempo esgotado: entregando…'; entregar(); return; }
        setTimeout(tique, 250);
      }
      form.addEventListener('change', function (ev) {
        var r = ev.target; if (r.type !== 'radio') return;
        faltam();
        var dados = new FormData();
        dados.append('csrf', form.elements.csrf.value); dados.append('quiz', form.elements.quiz.value);
        dados.append('acao', 'salvar'); dados.append('q', r.name.replace(/\D+/g, '')); dados.append('o', r.value);
        salvo.textContent = 'Salvando…';
        fetch('/aluno/quiz.php', { method: 'POST', body: dados, credentials: 'same-origin' })
          .then(function (resp) { return resp.json(); })
          .then(function (j) {
            salvo.textContent = j.ok ? 'Resposta salva.' : (j.erro || 'Não foi possível salvar.');
            if (j.ok && typeof j.restante === 'number') fim = Date.now() + j.restante * 1000;
          })
          .catch(function () { salvo.textContent = 'Sem conexão: a resposta vai junto na entrega.'; });
      });
      form.addEventListener('submit', function (ev) {
        if (entregando) return;
        var n = faltam();
        if (!confirm(n ? 'Ainda há ' + n + ' questão(ões) sem resposta. Entregar mesmo assim?' : 'Entregar o quiz? Depois não dá para mudar as respostas.')) { ev.preventDefault(); return; }
        entregando = true;
      });
      faltam(); tique();
    })();
    </script>

<?php else: $nota = quizaula_nota($quiz, $tentativa); $encerrado = $quiz['situacao'] === 'encerrado'; ?>
    <section class="aluno-cartao quiz-aula-nota">
      <h2>Sua nota: <?= quizaula_pontos_exibir($nota['pontos']) ?> de <?= quizaula_pontos_exibir($nota['total']) ?></h2>
      <p><?= $nota['acertos'] ?> de <?= count($quiz['questoes']) ?> questões certas · <?= !empty($tentativa['entregue_em']) ? 'entregue em ' . $h(quizaluno_data((int) $tentativa['entregue_em'])) : 'entregue automaticamente no fim do tempo' ?>.</p>
<?php if (!$encerrado): ?>
      <p class="aluno-nota">O gabarito aparece aqui quando o professor encerrar o quiz.</p>
<?php endif; ?>
    </section>
<?php if ($encerrado): ?>
    <h2>Gabarito</h2>
    <ol class="quiz-aula-gabarito">
<?php foreach ($quiz['questoes'] as $i => $qq): $r = $nota['questoes'][$i]; ?>
      <li class="<?= $r['acertou'] ? 'is-right' : 'is-wrong' ?>">
        <p class="quiz-aula-enunciado"><?= nl2br($h($qq['enunciado'])) ?> <span class="turma-sub">(<?= $r['acertou'] ? 'acertou: ' . quizaula_pontos_exibir((float) $qq['pontos']) . ' pt' : '0 de ' . quizaula_pontos_exibir((float) $qq['pontos']) . ' pt' ?>)</span></p>
        <ul class="quiz-aula-alternativas">
<?php foreach ($qq['opcoes'] as $j => $o): ?>
          <li class="<?= $j === (int) $qq['correta'] ? 'is-right' : ($r['resposta'] === $j ? 'is-wrong' : '') ?>"><strong><?= QUIZAULA_LETRAS_ALUNO[$j] ?>)</strong> <?= $h($o) ?><?= $j === (int) $qq['correta'] ? ' <span class="uso-baixo">✓ correta</span>' : '' ?><?= $r['resposta'] === $j ? ' <span class="turma-sub">(sua resposta)</span>' : '' ?></li>
<?php endforeach; ?>
        </ul>
<?php if ($r['resposta'] === null): ?>
        <p class="turma-sub">Em branco.</p>
<?php endif; ?>
      </li>
<?php endforeach; ?>
    </ol>
<?php endif; ?>
<?php endif; ?>
<?php endif; ?>
  </main>
  <script>
    document.querySelectorAll('form[data-confirmar]').forEach(function (f) {
      f.addEventListener('submit', function (e) { if (!window.confirm(f.dataset.confirmar)) e.preventDefault(); });
    });
  </script>
</body>
</html>
