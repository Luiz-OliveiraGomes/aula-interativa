<?php
// Quiz da aula no projetor (19/12/2026): em letras grandes, onde entrar, o código da turma, quantos já
// terminaram (ao vivo, sem nomes), um cronômetro opcional para a sala e, depois de encerrar, o resultado
// da turma por questão, sem nomes, para discutir em sala. Só leitura: nada é gravado.
declare(strict_types=1);
require dirname(__DIR__) . '/aluno/lib.php';

header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
header('Cache-Control: no-store');
$usuario = prof_sessao();
if (!$usuario) {
    header('Location: /professor/', true, 303);
    exit;
}
$h = static fn(?string $s): string => htmlspecialchars((string) $s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$id = quizaula_id_valido($_GET['id'] ?? null) ? (string) $_GET['id'] : '';
$quiz = $id !== '' ? quizaula_do_professor($usuario, $id) : null;
if (!$quiz || !in_array($quiz['situacao'] ?? '', ['publicado', 'encerrado'], true)) {
    header('Location: /professor/quizzes.php' . ($quiz ? '?editar=' . rawurlencode($id) : ''), true, 303);
    exit;
}
$quiz['id'] = $id;
const PROJETAR_LETRAS = 'ABCDEFGH';

/** Contagem ao vivo e, se o quiz acabou, o resultado por questão (sem nomes). */
function projetar_dados(array $quiz): array
{
    $linhas = quizaula_resultados($quiz);
    $cont = ['entregue' => 0, 'tempo' => 0, 'respondendo' => 0, 'nao-fez' => 0];
    foreach ($linhas as $l) $cont[$l['situacao']]++;
    $dados = ['situacao' => (string) $quiz['situacao'], 'terminaram' => $cont['entregue'] + $cont['tempo'],
        'respondendo' => $cont['respondendo'], 'nao_comecaram' => $cont['nao-fez'], 'alunos' => count($linhas)];
    $analise = quizaula_analise($quiz, $linhas);
    $dados['questoes'] = array_values(array_map(fn($a) => ['responderam' => $a['responderam'], 'acertos' => $a['acertos'],
        'por_opcao' => array_values($a['por_opcao'])], $analise));
    return $dados;
}

if (isset($_GET['dados'])) {
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(projetar_dados($quiz), JSON_UNESCAPED_UNICODE);
    exit;
}

$dados = projetar_dados($quiz);
$turma = aluno_turmas()[(string) ($quiz['turma'] ?? '')] ?? null;
$codigo = $turma ? aluno_codigo_exibir((string) $turma['codigo']) : '';
$host = preg_replace('/[^A-Za-z0-9.:\-\[\]]/', '', (string) ($_SERVER['HTTP_HOST'] ?? '')) ?: 'o site';
$endereco = $host . '/aluno/';
?>
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>Projetar · <?= $h($quiz['titulo']) ?> · Aula Interativa</title>
  <link rel="icon" href="/icon/favicon.svg?v=20261201-modern" type="image/svg+xml">
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/home.css?v=20261214z">
  <link rel="stylesheet" href="/css/tema-escuro.css?v=20261201-tema">
  <link rel="stylesheet" href="/css/tema.css?v=20261215-tema">
  <link rel="stylesheet" href="/css/quiz-projetar.css?v=20261219b">
  <script src="/js/tema.js?v=20261201-tema" defer></script>
  <script type="text/x-mathjax-config">MathJax.Hub.Config({ showMathMenu: false, messageStyle: 'none', tex2jax: { inlineMath: [['\\(', '\\)']], displayMath: [['\\[', '\\]']], processEscapes: true } });</script>
  <script src="/vendor/mathjax/MathJax.js?config=TeX-MML-AM_CHTML" async></script>
</head>
<body class="projetar">
  <header class="projetar-topo">
    <a href="/professor/quizzes.php?id=<?= $h($id) ?>" class="projetar-sair">← Voltar aos resultados</a>
    <span class="projetar-marca">Aula Interativa · Quiz da aula</span>
    <button type="button" class="projetar-botao" id="projetar-tela-cheia">Tela cheia</button>
  </header>
  <main class="projetar-main">
    <h1><?= $h($quiz['titulo']) ?></h1>

    <section class="projetar-entrar" id="projetar-entrar" aria-label="Como entrar"<?= $dados['situacao'] === 'encerrado' ? ' hidden' : '' ?>>
      <div class="projetar-passo">
        <span class="projetar-rotulo">1. Abra no celular</span>
        <strong class="projetar-endereco"><?= $h($endereco) ?></strong>
        <span class="projetar-dica">Faça login (ou crie a conta) e vá em <strong>Minha conta</strong>.</span>
      </div>
<?php if ($codigo !== ''): ?>
      <div class="projetar-passo">
        <span class="projetar-rotulo">2. Código da turma <?= $turma ? '· ' . $h((string) $turma['nome']) : '' ?></span>
        <strong class="projetar-codigo"><?= $h($codigo) ?></strong>
        <span class="projetar-dica">Só para quem ainda não entrou na turma.</span>
      </div>
<?php endif; ?>
      <div class="projetar-passo">
        <span class="projetar-rotulo"><?= $codigo !== '' ? '3' : '2' ?>. Responda</span>
        <strong class="projetar-tempo"><?= (int) $quiz['duracao'] ?> min</strong>
        <span class="projetar-dica"><?= count($quiz['questoes']) ?> questões. O tempo de cada um começa quando ele abre o quiz. Uma tentativa só.</span>
      </div>
    </section>

    <section class="projetar-placar" aria-live="polite" aria-label="Andamento da turma">
      <div><strong id="p-terminaram"><?= $dados['terminaram'] ?></strong><span>terminaram</span></div>
      <div><strong id="p-respondendo"><?= $dados['respondendo'] ?></strong><span>respondendo agora</span></div>
      <div><strong id="p-nao"><?= $dados['nao_comecaram'] ?></strong><span>não começaram</span></div>
    </section>

    <section class="projetar-cronometro" aria-label="Cronômetro da sala">
      <strong id="projetar-relogio" class="projetar-relogio"><?= sprintf('%02d:00', (int) $quiz['duracao']) ?></strong>
      <div class="projetar-cronometro-acoes">
        <button type="button" class="projetar-botao" id="projetar-iniciar">Iniciar cronômetro</button>
        <button type="button" class="projetar-botao" id="projetar-zerar">Zerar</button>
        <label>Minutos <input type="number" id="projetar-minutos" min="1" max="180" value="<?= (int) $quiz['duracao'] ?>"></label>
      </div>
      <p class="projetar-dica">O cronômetro é só para a sala acompanhar. O tempo que vale é o de cada aluno no quiz.</p>
    </section>

    <section class="projetar-resultado" id="projetar-resultado" aria-labelledby="projetar-resultado-titulo">
      <div class="projetar-resultado-topo">
        <h2 id="projetar-resultado-titulo">Resultado da turma, sem nomes</h2>
        <button type="button" class="projetar-botao" id="projetar-mostrar" aria-expanded="false" aria-controls="projetar-questoes">Mostrar resultado</button>
      </div>
      <p class="projetar-dica" id="projetar-aviso"><?= $dados['situacao'] === 'publicado'
          ? 'O quiz ainda está no ar: mostrar agora revela as respostas para quem não terminou. Encerre antes, nos resultados.'
          : 'Mostra, questão por questão, quantos marcaram cada alternativa. Bom para discutir os erros mais comuns.' ?></p>
      <ol class="projetar-questoes" id="projetar-questoes" hidden>
<?php foreach ($quiz['questoes'] as $i => $qq): ?>
        <li data-q="<?= $i ?>">
          <p class="projetar-enunciado"><?= nl2br($h($qq['enunciado'])) ?></p>
          <ul>
<?php foreach ($qq['opcoes'] as $j => $o): ?>
            <li data-o="<?= $j ?>" class="<?= $j === (int) $qq['correta'] ? 'is-certa' : '' ?>">
              <span><strong><?= PROJETAR_LETRAS[$j] ?>)</strong> <?= $h($o) ?></span>
              <span class="projetar-pct">0%</span>
            </li>
<?php endforeach; ?>
          </ul>
        </li>
<?php endforeach; ?>
      </ol>
    </section>
  </main>
  <script>
  (function () {
    'use strict';
    var url = '/professor/quiz-projetar.php?id=<?= rawurlencode($id) ?>&dados=1';
    var situacao = <?= json_encode($dados['situacao']) ?>;
    var ultimo = <?= json_encode($dados, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) ?>;
    var questoes = document.getElementById('projetar-questoes');
    var mostrar = document.getElementById('projetar-mostrar');
    function pintar(d) {
      ultimo = d;
      document.getElementById('p-terminaram').textContent = d.terminaram;
      document.getElementById('p-respondendo').textContent = d.respondendo;
      document.getElementById('p-nao').textContent = d.nao_comecaram;
      if (d.situacao !== situacao) {
        situacao = d.situacao;
        if (situacao === 'encerrado') {
          document.getElementById('projetar-entrar').hidden = true;
          document.getElementById('projetar-aviso').textContent = 'Quiz encerrado. Mostra, questão por questão, quantos marcaram cada alternativa.';
        }
      }
      d.questoes.forEach(function (q, i) {
        var li = questoes.querySelector('li[data-q="' + i + '"]');
        if (!li) return;
        q.por_opcao.forEach(function (n, j) {
          var o = li.querySelector('li[data-o="' + j + '"]');
          if (!o) return;
          var p = q.responderam ? Math.round(100 * n / q.responderam) : 0;
          o.style.setProperty('--p', p + '%');
          o.querySelector('.projetar-pct').textContent = p + '% (' + n + ')';
        });
      });
    }
    pintar(ultimo);
    function atualizar() {
      fetch(url, { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { if (d) pintar(d); }).catch(function () {});
    }
    setInterval(atualizar, 5000);
    mostrar.addEventListener('click', function () {
      var abrir = questoes.hidden;
      if (abrir && situacao === 'publicado' && !confirm('O quiz ainda está no ar. Mostrar o resultado agora revela as respostas certas para quem ainda não terminou. Mostrar mesmo assim?')) return;
      questoes.hidden = !abrir;
      mostrar.setAttribute('aria-expanded', String(abrir));
      mostrar.textContent = abrir ? 'Esconder resultado' : 'Mostrar resultado';
      if (abrir && window.MathJax && MathJax.Hub) MathJax.Hub.Queue(['Typeset', MathJax.Hub, questoes]);
    });
    // Cronômetro da sala (só no navegador do professor).
    var relogio = document.getElementById('projetar-relogio'), minutos = document.getElementById('projetar-minutos');
    var iniciar = document.getElementById('projetar-iniciar'), fim = 0, pausado = 0, timer = null;
    function mostrarTempo(s) {
      s = Math.max(0, Math.round(s));
      relogio.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
      relogio.classList.toggle('is-acabando', s > 0 && s <= 60);
      relogio.classList.toggle('is-acabou', s === 0 && fim > 0);
    }
    function tique() {
      var s = (fim - Date.now()) / 1000;
      mostrarTempo(s);
      if (s <= 0) { clearInterval(timer); timer = null; iniciar.textContent = 'Iniciar cronômetro'; }
    }
    iniciar.addEventListener('click', function () {
      if (timer) { pausado = fim - Date.now(); clearInterval(timer); timer = null; iniciar.textContent = 'Continuar'; return; }
      fim = Date.now() + (pausado > 0 ? pausado : Math.max(1, Number(minutos.value) || 1) * 60000);
      pausado = 0;
      timer = setInterval(tique, 250); tique();
      iniciar.textContent = 'Pausar';
    });
    document.getElementById('projetar-zerar').addEventListener('click', function () {
      clearInterval(timer); timer = null; fim = 0; pausado = 0; iniciar.textContent = 'Iniciar cronômetro';
      mostrarTempo((Number(minutos.value) || 1) * 60);
    });
    minutos.addEventListener('change', function () { if (!timer && !pausado) mostrarTempo((Number(minutos.value) || 1) * 60); });
    document.getElementById('projetar-tela-cheia').addEventListener('click', function () {
      if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () {});
    });
  })();
  </script>
</body>
</html>
