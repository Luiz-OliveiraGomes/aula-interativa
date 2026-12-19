<?php
// Área do professor: quiz da aula com tempo. O professor monta as questões de múltipla escolha,
// define o tempo e os pontos de cada questão, guarda como rascunho e publica para uma turma quando quiser.
// As notas ficam guardadas e saem num CSV. Desenho em docs/quiz-aula.md; dados em aluno/lib-quiz.php.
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
$pegarId = static fn(string $c): string => quizaula_id_valido($_GET[$c] ?? null) ? $_GET[$c] : '';
const QUIZAULA_LETRAS = 'ABCDEFGH';

function quizzes_voltar(string $sufixo = ''): never
{
    header('Location: /professor/quizzes.php' . $sufixo, true, 303);
    exit;
}

function quizzes_data(int $ts, string $formato = 'd/m/Y H:i'): string
{
    if ($ts <= 0) return '—';
    return (new DateTime('@' . $ts))->setTimezone(new DateTimeZone('America/Fortaleza'))->format($formato);
}

function quizzes_situacao(string $s): string
{
    return ['rascunho' => 'Rascunho', 'publicado' => 'No ar', 'encerrado' => 'Encerrado'][$s] ?? $s;
}

// ---------- Ações (POST com CSRF, depois redireciona) ----------
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!prof_csrf_ok($_POST['csrf'] ?? null)) {
        http_response_code(403);
        exit('A página ficou aberta por muito tempo. Volte e tente de novo.');
    }
    $acao = (string) ($_POST['acao'] ?? '');
    $id = quizaula_id_valido($_POST['quiz'] ?? null) ? $_POST['quiz'] : '';
    $voltar = (string) ($_POST['voltar'] ?? '') === 'resultados' && $id !== '' ? '?id=' . $id : '';
    if ($acao === 'salvar' || $acao === 'salvar-publicar') {
        $dados = quizaula_ler_formulario($_POST, $usuario);
        [$novo, $erro] = quizaula_salvar($usuario, $id, $dados);
        if ($novo === '') {
            $_SESSION['flash_quizzes'] = ['erro' => $erro];
            quizzes_voltar($id !== '' ? '?editar=' . $id : '');
        }
        prof_registrar($usuario, 'quiz-salvar', $novo);
        if ($acao === 'salvar-publicar') {
            [$ok, $msg] = quizaula_mudar($usuario, $novo, 'publicar');
            if ($ok) prof_registrar($usuario, 'quiz-publicar', $novo);
            $_SESSION['flash_quizzes'] = [$ok ? 'ok' : 'erro' => $ok ? $msg : 'O rascunho foi salvo, mas ainda não dá para publicar. ' . $msg];
            quizzes_voltar($ok ? '?id=' . $novo : '?editar=' . $novo);
        }
        $falta = quizaula_pendencias(quizaula_do_professor($usuario, $novo) ?? [], $usuario);
        $_SESSION['flash_quizzes'] = ['ok' => 'Rascunho salvo. Ele só aparece para os alunos quando você publicar.'
            . ($falta ? ' Antes de publicar: ' . implode(' ', $falta) : '')];
        quizzes_voltar('?editar=' . $novo);
    }
    if (in_array($acao, ['publicar', 'encerrar', 'reabrir', 'rascunho', 'duplicar', 'apagar'], true)) {
        [$ok, $msg, $novo] = quizaula_mudar($usuario, $id, $acao);
        if ($ok) prof_registrar($usuario, "quiz-$acao", $novo ?: $id);
        $_SESSION['flash_quizzes'] = [$ok ? 'ok' : 'erro' => $msg];
        if ($ok && $acao === 'duplicar') quizzes_voltar('?editar=' . $novo);
        if ($ok && $acao === 'publicar') quizzes_voltar('?id=' . $id);
        if ($acao === 'apagar') quizzes_voltar();
        quizzes_voltar($voltar);
    }
    quizzes_voltar();
}

$flash = $_SESSION['flash_quizzes'] ?? [];
unset($_SESSION['flash_quizzes']);
$csrf = prof_csrf();
$turmas = aluno_turmas_do_professor($usuario);
$idEditar = $pegarId('editar');
$idVer = $pegarId('id');
$novo = isset($_GET['novo']);
$quiz = null;
$vista = 'lista';
if ($novo) {
    $vista = 'editor';
} elseif ($idEditar !== '' || $idVer !== '') {
    $quiz = quizaula_do_professor($usuario, $idEditar ?: $idVer);
    if (!$quiz) {
        http_response_code(404);
        $vista = 'nao-encontrado';
    } else {
        $vista = ($quiz['situacao'] ?? '') === 'rascunho' ? 'editor' : 'resultados';
    }
} elseif (isset($_GET['editar']) || isset($_GET['id'])) {
    http_response_code(404);
    $vista = 'nao-encontrado';
}

// ---------- CSV ----------
if ($vista === 'resultados' && isset($_GET['csv'])) {
    $celula = static function ($v): string {
        $v = (string) $v;
        if ($v !== '' && strpbrk($v[0], "=+-@\t\r") !== false) $v = "'" . $v; // não vira fórmula na planilha
        return preg_match('/[;"\r\n]/', $v) ? '"' . str_replace('"', '""', $v) . '"' : $v;
    };
    $nomes = ['entregue' => 'Entregou', 'tempo' => 'Tempo esgotado', 'respondendo' => 'Respondendo', 'nao-fez' => 'Não fez'];
    $cab = ['Nome', 'Usuário', 'Situação', 'Pontos', 'Total', 'Nota (%)', 'Acertos', 'Início', 'Fim'];
    foreach ($quiz['questoes'] as $i => $q) $cab[] = 'Q' . ($i + 1) . ' (' . quizaula_pontos_exibir((float) $q['pontos']) . ' pt)';
    $linhas = [$cab];
    foreach (quizaula_resultados($quiz) as $l) {
        $situacao = $nomes[$l['situacao']] . ($l['na_turma'] ? '' : ' (saiu da turma)');
        if ($l['situacao'] === 'nao-fez') { $linhas[] = [$l['nome'], $l['usuario'], $situacao]; continue; }
        $n = $l['nota'];
        $linha = [$l['nome'], $l['usuario'], $situacao, quizaula_pontos_exibir($n['pontos']), quizaula_pontos_exibir($n['total']),
            $n['total'] > 0 ? quizaula_pontos_exibir(round(100 * $n['pontos'] / $n['total'], 1)) : '', $n['acertos'] . ' de ' . count($quiz['questoes']),
            quizzes_data($l['inicio']), $l['fim'] ? quizzes_data($l['fim']) : ''];
        foreach ($n['questoes'] as $r) $linha[] = $r['resposta'] === null ? 'em branco' : quizaula_pontos_exibir($r['pontos']);
        $linhas[] = $linha;
    }
    $arquivo = trim((string) preg_replace('/[^a-z0-9]+/', '-', strtolower(aluno_sem_acento((string) $quiz['titulo']))), '-') ?: 'quiz';
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="quiz-' . $arquivo . '.csv"');
    echo "\xEF\xBB\xBF";
    foreach ($linhas as $l) echo implode(';', array_map($celula, $l)), "\r\n";
    exit;
}

$titulo = $vista === 'lista' ? 'Quiz da aula' : ($vista === 'nao-encontrado' ? 'Quiz não encontrado' : ($quiz['titulo'] ?? 'Novo quiz'));
$turmaNome = static fn(string $id): string => (string) (aluno_turmas()[$id]['nome'] ?? '');

/** Formulário de uma ação de uma linha (publicar, encerrar…), com confirmação opcional. */
$botao = static function (string $acao, string $id, string $rotulo, string $classe = '', string $confirmar = '', string $voltar = '') use ($h, $csrf): string {
    return '<form method="post" action="/professor/quizzes.php"' . ($confirmar !== '' ? ' data-confirmar="' . $h($confirmar) . '"' : '') . '>'
        . '<input type="hidden" name="csrf" value="' . $h($csrf) . '"><input type="hidden" name="quiz" value="' . $h($id) . '">'
        . ($voltar !== '' ? '<input type="hidden" name="voltar" value="' . $h($voltar) . '">' : '')
        . '<button class="turma-btn ' . $h($classe) . '" name="acao" value="' . $h($acao) . '" type="submit">' . $h($rotulo) . '</button></form>';
};
?>
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
<?php if ($vista === 'resultados' && ($quiz['situacao'] ?? '') === 'publicado'): ?>
  <meta http-equiv="refresh" content="20">
<?php endif; ?>
  <title><?= $h($titulo) ?> · Aula Interativa</title>
  <link rel="icon" href="/icon/favicon.svg?v=20261201-modern" type="image/svg+xml">
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/home.css?v=20261214z">
  <link rel="stylesheet" href="/css/tema-escuro.css?v=20261201-tema">
  <link rel="stylesheet" href="/css/tema.css?v=20261215-tema">
  <link rel="stylesheet" href="/css/uso.css?v=20261214s">
  <link rel="stylesheet" href="/css/aluno.css?v=20261214a3">
  <link rel="stylesheet" href="/css/quiz-aula.css?v=20261219-analise2">
  <script src="/js/navigation.js?v=20261215-painel" defer></script>
  <script src="/js/tema.js?v=20261201-tema" defer></script>
  <script type="text/x-mathjax-config">MathJax.Hub.Config({ showMathMenu: false, messageStyle: 'none', tex2jax: { inlineMath: [['\\(', '\\)']], displayMath: [['\\[', '\\]']], processEscapes: true }, CommonHTML: { linebreaks: { automatic: true, width: "container" } } });</script>
  <script src="/vendor/mathjax/MathJax.js?config=TeX-MML-AM_CHTML" async></script>
</head>
<body class="homepage uso-pagina quiz-aula-pagina">
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <header class="home-header">
    <div class="home-container header-inner">
      <a class="home-brand" href="/"><span class="brand-orbit" aria-hidden="true"></span>Aula Interativa</a>
      <nav id="home-navigation" aria-label="Navegação principal">
        <a href="/professor/">Painel do professor</a>
        <a href="/professor/turmas.php">Turmas</a>
        <a href="/professor/quizzes.php"<?= $vista === 'lista' ? ' aria-current="page"' : '' ?>>Quiz da aula</a>
        <a href="/professor/uso.php">Uso do site</a>
      </nav>
    </div>
  </header>
  <main id="conteudo" class="home-container uso-main">
<?php if (!empty($flash['ok'])): ?>
    <p class="turma-aviso turma-aviso-ok" role="status"><?= $h($flash['ok']) ?></p>
<?php elseif (!empty($flash['erro'])): ?>
    <p class="turma-aviso turma-aviso-erro" role="alert"><?= $h($flash['erro']) ?></p>
<?php endif; ?>

<?php if ($vista === 'lista'): $lista = quizaula_lista_professor($usuario); ?>
    <p class="uso-voltar"><a href="/professor/">← Voltar ao painel</a></p>
    <h1>Quiz da aula</h1>
    <p class="uso-lead">Monte um quiz de múltipla escolha com tempo e pontos por questão e deixe guardado como rascunho. Quando quiser (por exemplo, nos 10 minutos finais da aula), clique em <strong>Publicar</strong>: os alunos da turma veem o quiz em <strong>Minha conta</strong> e cada um responde uma vez, dentro do tempo. As notas ficam guardadas e saem em CSV.</p>
<?php if (!$turmas): ?>
    <p class="turma-aviso turma-aviso-erro">Para publicar, você precisa de uma turma com alunos. <a href="/professor/turmas.php">Crie uma turma</a> e passe o código aos alunos.</p>
<?php endif; ?>
    <div class="turma-acoes">
      <a class="turma-btn turma-btn-principal" href="/professor/quizzes.php?novo">+ Novo quiz</a>
    </div>
    <section aria-labelledby="quizzes-lista">
      <h2 id="quizzes-lista">Seus quizzes</h2>
<?php if (!$lista): ?>
      <p class="uso-vazio">Você ainda não montou nenhum quiz.</p>
<?php else: ?>
      <div class="uso-tabela-rolagem">
      <table class="uso-tabela quiz-aula-tabela">
        <thead><tr><th scope="col">Quiz</th><th scope="col">Turma</th><th scope="col">Situação</th><th scope="col" class="uso-num">Questões</th><th scope="col" class="uso-num">Tempo</th><th scope="col" class="uso-num">Responderam</th><th scope="col">Ações</th></tr></thead>
        <tbody>
<?php foreach ($lista as $q): $s = (string) ($q['situacao'] ?? 'rascunho'); $n = count(quizaula_tentativas((string) $q['id'])); $falta = $s === 'rascunho' ? quizaula_pendencias($q, $usuario) : []; ?>
          <tr>
            <th scope="row"><a href="/professor/quizzes.php?<?= $s === 'rascunho' ? 'editar' : 'id' ?>=<?= $h($q['id']) ?>"><?= $h($q['titulo']) ?></a>
              <span class="turma-sub">· <?= quizaula_pontos_exibir(quizaula_total($q)) ?> pt</span></th>
            <td><?= $q['turma'] !== '' ? $h($turmaNome($q['turma'])) : '<span class="turma-sub">—</span>' ?></td>
            <td><span class="quiz-aula-situacao quiz-aula-<?= $h($s) ?>"><?= $h(quizzes_situacao($s)) ?></span></td>
            <td class="uso-num"><?= count($q['questoes'] ?? []) ?></td>
            <td class="uso-num"><?= (int) $q['duracao'] ?> min</td>
            <td class="uso-num"><?= $s === 'rascunho' ? '—' : $n ?></td>
            <td class="turma-acoes-aluno">
<?php if ($s === 'rascunho'): ?>
              <a class="turma-btn turma-btn-pequeno" href="/professor/quizzes.php?editar=<?= $h($q['id']) ?>">Editar</a>
              <?= $falta ? '<span class="turma-sub" title="' . $h(implode(' ', $falta)) . '">incompleto</span>'
                : $botao('publicar', $q['id'], 'Publicar', 'turma-btn-pequeno turma-btn-principal', 'Publicar "' . $q['titulo'] . '" agora para a turma ' . $turmaNome($q['turma']) . '? Os alunos já poderão responder.') ?>
<?php elseif ($s === 'publicado'): ?>
              <a class="turma-btn turma-btn-pequeno" href="/professor/quizzes.php?id=<?= $h($q['id']) ?>">Acompanhar</a>
              <?= $botao('encerrar', $q['id'], 'Encerrar', 'turma-btn-pequeno', 'Encerrar o quiz? Quem ainda estiver respondendo fica com as respostas já salvas.') ?>
<?php else: ?>
              <a class="turma-btn turma-btn-pequeno" href="/professor/quizzes.php?id=<?= $h($q['id']) ?>">Resultados</a>
              <a class="turma-btn turma-btn-pequeno" href="/professor/quizzes.php?id=<?= $h($q['id']) ?>&amp;csv=1">CSV</a>
<?php endif; ?>
              <?= $botao('duplicar', $q['id'], 'Duplicar', 'turma-btn-pequeno') ?>
              <?= $botao('apagar', $q['id'], 'Apagar', 'turma-btn-pequeno turma-btn-perigo', 'Apagar "' . $q['titulo'] . '"' . ($n ? " e as respostas de $n aluno" . ($n === 1 ? '' : 's') : '') . '? Não dá para desfazer.') ?>
            </td>
          </tr>
<?php endforeach; ?>
        </tbody>
      </table>
      </div>
<?php endif; ?>
    </section>

<?php elseif ($vista === 'nao-encontrado'): ?>
    <p class="uso-voltar"><a href="/professor/quizzes.php">← Todos os quizzes</a></p>
    <h1>Quiz não encontrado</h1>
    <p class="uso-vazio" role="alert">Este quiz não existe ou é de outra conta.</p>

<?php elseif ($vista === 'editor'):
    $q = $quiz ?? ['id' => '', 'titulo' => '', 'turma' => (string) (array_key_first($turmas) ?? ''), 'duracao' => 10, 'instrucoes' => '', 'embaralhar' => true,
        'questoes' => [['enunciado' => '', 'opcoes' => ['', '', '', ''], 'correta' => -1, 'pontos' => 1]]];
    $falta = $quiz ? quizaula_pendencias($quiz, $usuario) : [];
    $abrirAssistente = isset($_GET['assistente']);
?>
    <p class="uso-voltar"><a href="/professor/quizzes.php">← Todos os quizzes</a></p>
    <h1><?= $quiz ? 'Editar quiz' : 'Novo quiz' ?></h1>
    <p class="uso-lead">Salvar guarda o quiz como <strong>rascunho</strong>: os alunos ainda não veem. Publique quando quiser, aqui ou na lista. Depois de publicado, o quiz não muda mais (use <strong>Duplicar</strong> para fazer uma versão nova).</p>
<?php if ($falta): ?>
    <div class="turma-aviso quiz-aula-falta"><strong>Falta para publicar:</strong><ul><?php foreach ($falta as $f): ?><li><?= $h($f) ?></li><?php endforeach; ?></ul></div>
<?php endif; ?>
    <form method="post" action="/professor/quizzes.php" class="quiz-aula-editor" id="quiz-editor">
      <input type="hidden" name="csrf" value="<?= $h($csrf) ?>">
      <input type="hidden" name="quiz" value="<?= $h($q['id']) ?>">
      <!-- Aula Assistente no editor. Os ids quiz-ia-* são usados por js/quiz-assistente.js (Codex): não mude.
           Organização em passos e colar/arrastar imagem: pedido do Luiz em 19/12/2026. -->
      <div class="quiz-ia-caixa">
        <div id="quiz-assistente-slot">
          <div class="quiz-ia-topo">
            <div>
              <strong class="quiz-ia-titulo">Aula Assistente</strong>
              <span class="turma-sub">Monta as questões a partir de uma foto, de um PDF ou de um tema. Você confere antes de salvar.</span>
            </div>
            <button type="button" class="turma-btn turma-btn-principal" id="quiz-ia-abrir" aria-controls="quiz-ia-painel" aria-expanded="<?= $abrirAssistente ? 'true' : 'false' ?>">Montar com o Aula Assistente</button>
          </div>
          <div id="quiz-ia-painel" class="quiz-ia-painel"<?= $abrirAssistente ? '' : ' hidden' ?>>
            <div class="quiz-ia-passo">
              <span class="quiz-ia-num" aria-hidden="true"></span>
              <div class="quiz-ia-passo-corpo">
                <label for="quiz-ia-acao">O que fazer</label>
                <select id="quiz-ia-acao">
                  <option value="montar">Montar quiz</option>
                  <option value="alternativas">Gerar alternativas</option>
                  <option value="revisar">Revisar o quiz</option>
                  <option value="variar">Variar números</option>
                </select>
                <p class="turma-sub" id="quiz-ia-orientacao"></p>
                <label id="quiz-ia-questao-campo" hidden>Questão do editor <select id="quiz-ia-questao"></select></label>
              </div>
            </div>
            <div class="quiz-ia-passo" id="quiz-ia-arquivo-campo">
              <span class="quiz-ia-num" aria-hidden="true"></span>
              <div class="quiz-ia-passo-corpo">
                <span class="quiz-ia-rotulo">Imagem ou PDF <span class="turma-sub">(opcional)</span></span>
                <div class="quiz-ia-solta" id="quiz-ia-solta" tabindex="0" role="button" aria-describedby="quiz-ia-solta-dica"
                     aria-label="Colar, arrastar ou escolher uma imagem ou PDF">
                  <span class="quiz-ia-solta-texto"><strong>Cole a imagem aqui (Ctrl+V)</strong>, arraste um arquivo ou <span class="quiz-ia-escolher">escolha no computador</span></span>
                  <span class="turma-sub" id="quiz-ia-solta-dica">PNG, JPEG, WebP ou PDF · até 5 MB · PDF com até 6 páginas</span>
                  <input id="quiz-ia-arquivo" type="file" accept="image/png,image/jpeg,image/webp,application/pdf,.pdf" tabindex="-1">
                </div>
                <div class="quiz-ia-anexo" id="quiz-ia-anexo" hidden>
                  <img id="quiz-ia-anexo-img" alt="Prévia da imagem anexada" hidden>
                  <span class="quiz-ia-anexo-pdf" id="quiz-ia-anexo-pdf" aria-hidden="true" hidden>PDF</span>
                  <span class="quiz-ia-anexo-nome" id="quiz-ia-anexo-nome"></span>
                  <button type="button" class="turma-btn turma-btn-pequeno turma-btn-perigo" id="quiz-ia-anexo-tirar">Tirar</button>
                </div>
              </div>
            </div>
            <div class="quiz-ia-passo">
              <span class="quiz-ia-num" aria-hidden="true"></span>
              <div class="quiz-ia-passo-corpo">
                <label for="quiz-ia-pedido">Pedido</label>
                <textarea id="quiz-ia-pedido" rows="2" maxlength="1500" placeholder="Ex.: 5 questões de Teorema de Stokes, com 4 alternativas e dificuldade média"></textarea>
              </div>
            </div>
            <div class="quiz-ia-rodape">
              <button type="button" id="quiz-ia-executar" class="turma-btn turma-btn-principal">Montar questões</button>
              <span id="quiz-ia-status" role="status"></span>
              <p class="turma-sub quiz-ia-privacidade">O pedido e as questões usadas vão para a IA com a imagem ou o texto reconhecido pelo navegador. Evite dados pessoais.</p>
              <ul id="quiz-ia-avisos" hidden></ul>
            </div>
          </div>
        </div>
      </div>
      <script>
      // Colar (Ctrl+V), arrastar ou escolher a imagem do Aula Assistente. O arquivo vai para o próprio
      // <input id="quiz-ia-arquivo">, que o js/quiz-assistente.js já lê; nada mais muda no envio.
      (function () {
        var input = document.getElementById('quiz-ia-arquivo'), solta = document.getElementById('quiz-ia-solta');
        var painel = document.getElementById('quiz-ia-painel'), campo = document.getElementById('quiz-ia-arquivo-campo');
        var anexo = document.getElementById('quiz-ia-anexo'), img = document.getElementById('quiz-ia-anexo-img');
        var pdf = document.getElementById('quiz-ia-anexo-pdf'), nome = document.getElementById('quiz-ia-anexo-nome');
        var status = document.getElementById('quiz-ia-status');
        if (!input || !solta) return;
        var TIPOS = ['image/png', 'image/jpeg', 'image/webp', 'application/pdf'], url = null;
        function mostrar() {
          var f = input.files && input.files[0];
          if (url) { URL.revokeObjectURL(url); url = null; }
          anexo.hidden = !f; solta.hidden = !!f;
          if (!f) return;
          var ehPdf = f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
          img.hidden = ehPdf; pdf.hidden = !ehPdf;
          if (!ehPdf) { url = URL.createObjectURL(f); img.src = url; }
          nome.textContent = f.name + ' · ' + (f.size < 1048576 ? Math.max(1, Math.round(f.size / 1024)) + ' KB' : (f.size / 1048576).toFixed(1).replace('.', ',') + ' MB');
        }
        function usar(f) {
          if (!f) return false;
          var tipo = f.type || (/\.pdf$/i.test(f.name) ? 'application/pdf' : '');
          if (TIPOS.indexOf(tipo) < 0) { status.textContent = 'Use uma imagem PNG, JPEG, WebP ou um PDF.'; return false; }
          if (f.size > 5 * 1024 * 1024) { status.textContent = 'O arquivo passa de 5 MB. Recorte a imagem ou envie menos páginas.'; return false; }
          // Imagem colada vem sem nome: dá um, com a extensão certa.
          if (!f.name || f.name === 'image.png') {
            f = new File([f], 'imagem-colada.' + (tipo.split('/')[1] === 'jpeg' ? 'jpg' : tipo.split('/')[1]), { type: tipo });
          }
          var dt = new DataTransfer(); dt.items.add(f); input.files = dt.files;
          status.textContent = '';
          mostrar();
          return true;
        }
        input.addEventListener('change', mostrar);
        solta.addEventListener('click', function () { input.click(); });
        solta.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); } });
        document.getElementById('quiz-ia-anexo-tirar').addEventListener('click', function () { input.value = ''; mostrar(); solta.focus(); });
        ['dragenter', 'dragover'].forEach(function (t) { solta.addEventListener(t, function (e) { e.preventDefault(); solta.classList.add('is-sobre'); }); });
        ['dragleave', 'drop'].forEach(function (t) { solta.addEventListener(t, function () { solta.classList.remove('is-sobre'); }); });
        solta.addEventListener('drop', function (e) { e.preventDefault(); usar(e.dataTransfer.files[0]); });
        // Ctrl+V em qualquer lugar com o painel aberto e o passo 2 visível. Texto colado segue o caminho normal.
        document.addEventListener('paste', function (e) {
          if (painel.hidden || campo.hidden || !e.clipboardData) return;
          var itens = Array.prototype.slice.call(e.clipboardData.items || []);
          var item = itens.filter(function (i) { return i.kind === 'file'; })[0];
          if (!item) return;
          e.preventDefault();
          if (usar(item.getAsFile())) status.textContent = 'Imagem colada. Escreva o pedido, se quiser, e clique em Montar questões.';
        });
        // Depois de montar, o quiz-assistente.js limpa o campo: a prévia acompanha.
        new MutationObserver(function () { if (!(input.files && input.files.length) && !anexo.hidden) mostrar(); }).observe(status, { childList: true, characterData: true, subtree: true });
      })();
      </script>

      <div class="quiz-aula-campos">
        <label class="quiz-aula-largo">Título <input name="titulo" required maxlength="120" value="<?= $h($q['titulo']) ?>" placeholder="Ex.: Quiz relâmpago · fluxo"></label>
        <label>Turma
          <select name="turma">
            <option value="">Escolher depois</option>
<?php foreach ($turmas as $tid => $t): ?>
            <option value="<?= $h($tid) ?>"<?= $tid === $q['turma'] ? ' selected' : '' ?>><?= $h($t['nome']) ?></option>
<?php endforeach; ?>
          </select>
        </label>
        <label>Tempo para responder (minutos) <input name="duracao" type="number" min="1" max="180" required value="<?= (int) $q['duracao'] ?>"></label>
        <label class="quiz-aula-largo">Instruções para os alunos (opcional) <textarea name="instrucoes" rows="2" maxlength="1000" placeholder="Ex.: Vale 1 ponto extra na média. Sem consulta."><?= $h($q['instrucoes']) ?></textarea></label>
        <label class="aluno-check quiz-aula-largo"><input type="checkbox" name="embaralhar" value="1"<?= !empty($q['embaralhar']) ? ' checked' : '' ?>> Embaralhar a ordem das questões e das alternativas para cada aluno</label>
      </div>
      <div class="quiz-aula-ajuda">
        <p><strong>Fórmulas sem LaTeX:</strong> escreva a conta entre crases, como numa calculadora. Exemplos:
          <code>`x^2+1`</code>, <code>`sqrt(x)`</code>, <code>`(x+1)/(x-1)`</code>, <code>`int_0^1 x^2 dx`</code>, <code>`lim_(x->0) sin(x)/x`</code>,
          <code>`vec F*vec n`</code>, <code>`(del f)/(del x)`</code>, <code>`pi`</code>, <code>`oo`</code>. Os botões abaixo põem a fórmula no campo em que você está,
          e a prévia de cada questão mostra como o aluno vai ver. LaTeX entre <code>\(</code> e <code>\)</code> continua valendo.</p>
      </div>
      <div class="quiz-aula-simbolos" id="quiz-simbolos" role="toolbar" aria-label="Inserir fórmula no campo selecionado"></div>

      <details class="quiz-aula-colar" id="quiz-colar">
        <summary>Escrever ou colar várias questões de uma vez, em texto</summary>
        <p class="uso-nota">Uma questão por bloco, com uma linha em branco entre elas. As alternativas começam com <code>a)</code>, <code>b)</code>…; ponha <code>*</code> antes da correta. A linha <code>pontos: 1,5</code> é opcional (sem ela, vale 1).</p>
        <textarea id="quiz-colar-texto" rows="9" spellcheck="false" placeholder="1) Quanto vale `int_0^1 x^2 dx`?
a) `1/2`
*b) `1/3`
c) `1`
pontos: 1,5

2) O fluxo de `vec F=(x,y,z)` para fora da esfera de raio 1 é:
*a) `4pi`
b) `0`
c) `2pi`"></textarea>
        <p><button type="button" class="turma-btn turma-btn-principal" id="quiz-colar-ok">Transformar em questões</button> <span class="turma-sub" id="quiz-colar-msg" role="status"></span></p>
      </details>
<?php $banco = quizaula_banco($usuario, (string) $q['id']); if ($banco): ?>
      <!-- Banco de questões (19/12/2026): questões dos outros quizzes do professor; js/quiz-banco.js. -->
      <details class="quiz-aula-colar quiz-banco" id="quiz-banco">
        <summary>Banco de questões: reaproveitar dos seus outros quizzes (<?= count($banco) ?>)</summary>
        <p class="uso-nota">As questões entram no fim da lista, como cópia: mudar aqui não muda o quiz de origem. A taxa de acerto vem dos quizzes já aplicados.</p>
        <div class="quiz-banco-filtros">
          <input type="search" id="quiz-banco-busca" placeholder="Buscar por palavra, fórmula ou quiz de origem" aria-label="Buscar no banco de questões">
          <select id="quiz-banco-ordem" aria-label="Ordem">
            <option value="">Mais recentes</option>
            <option value="dificeis">Mais difíceis primeiro</option>
            <option value="faceis">Mais fáceis primeiro</option>
          </select>
        </div>
        <ul class="quiz-banco-lista" id="quiz-banco-lista"></ul>
        <script type="application/json" id="quiz-banco-dados"><?= json_encode($banco, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_INVALID_UTF8_SUBSTITUTE) ?></script>
      </details>
<?php endif; ?>

      <div id="quiz-questoes">
<?php foreach ($q['questoes'] as $i => $qq): ?>
        <fieldset class="quiz-aula-questao" data-i="<?= $i ?>">
          <legend>Questão <span class="quiz-aula-num"><?= $i + 1 ?></span></legend>
          <label>Enunciado <textarea name="q[<?= $i ?>][enunciado]" rows="3" maxlength="2000"><?= $h($qq['enunciado']) ?></textarea></label>
          <div class="quiz-aula-opcoes">
<?php foreach ($qq['opcoes'] as $j => $o): ?>
            <div class="quiz-aula-opcao">
              <input type="radio" name="q[<?= $i ?>][correta]" value="<?= $j ?>"<?= $j === (int) $qq['correta'] ? ' checked' : '' ?> aria-label="Alternativa correta">
              <span class="quiz-aula-letra"></span>
              <input name="q[<?= $i ?>][opcoes][<?= $j ?>]" maxlength="500" value="<?= $h($o) ?>" aria-label="Texto da alternativa">
              <button type="button" class="quiz-aula-x" data-remover-opcao aria-label="Remover alternativa">×</button>
            </div>
<?php endforeach; ?>
          </div>
          <div class="quiz-aula-linha">
            <button type="button" class="turma-btn turma-btn-pequeno" data-mais-opcao>+ Alternativa</button>
            <label class="quiz-aula-pontos">Pontos <input name="q[<?= $i ?>][pontos]" inputmode="decimal" value="<?= $h(quizaula_pontos_exibir((float) $qq['pontos'])) ?>" size="5"></label>
            <span class="quiz-aula-mover">
              <button type="button" class="turma-btn turma-btn-pequeno" data-subir aria-label="Subir questão">↑</button>
              <button type="button" class="turma-btn turma-btn-pequeno" data-descer aria-label="Descer questão">↓</button>
              <button type="button" class="turma-btn turma-btn-pequeno turma-btn-perigo" data-remover-questao>Remover questão</button>
            </span>
          </div>
          <div class="quiz-aula-previa" aria-label="Prévia: como o aluno vê a questão"></div>
        </fieldset>
<?php endforeach; ?>
      </div>
      <p><button type="button" class="turma-btn" id="quiz-mais-questao">+ Questão</button> <span class="turma-sub" id="quiz-total"></span></p>
      <div class="quiz-aula-salvar">
        <button class="turma-btn" name="acao" value="salvar" type="submit">Salvar rascunho</button>
        <button class="turma-btn turma-btn-principal" name="acao" value="salvar-publicar" type="submit" data-publicar>Salvar e publicar agora</button>
      </div>
    </form>
<?php if ($quiz): ?>
    <div class="quiz-aula-rodape">
      <?= $botao('duplicar', $quiz['id'], 'Duplicar') ?>
      <?= $botao('apagar', $quiz['id'], 'Apagar rascunho', 'turma-btn-perigo', 'Apagar este rascunho? Não dá para desfazer.') ?>
    </div>
<?php endif; ?>
    <template id="quiz-modelo-opcao">
      <div class="quiz-aula-opcao">
        <input type="radio" aria-label="Alternativa correta"><span class="quiz-aula-letra"></span>
        <input maxlength="500" aria-label="Texto da alternativa">
        <button type="button" class="quiz-aula-x" data-remover-opcao aria-label="Remover alternativa">×</button>
      </div>
    </template>
    <script>
    (function () {
      var lista = document.getElementById('quiz-questoes'), form = document.getElementById('quiz-editor');
      var modeloOpcao = document.getElementById('quiz-modelo-opcao');
      var proximo = lista.children.length;
      var LETRAS = 'ABCDEFGH';
      function opcao(i, j) {
        var o = modeloOpcao.content.firstElementChild.cloneNode(true);
        var r = o.querySelector('input[type=radio]'); r.name = 'q[' + i + '][correta]'; r.value = j;
        o.querySelector('input:not([type])').name = 'q[' + i + '][opcoes][' + j + ']';
        return o;
      }
      function atualizar() {
        var total = 0;
        Array.prototype.forEach.call(lista.children, function (q, n) {
          q.querySelector('.quiz-aula-num').textContent = n + 1;
          q.querySelectorAll('.quiz-aula-letra').forEach(function (l, k) { l.textContent = LETRAS[k] + ')'; });
          q.querySelector('[data-mais-opcao]').disabled = q.querySelectorAll('.quiz-aula-opcao').length >= 8;
          var p = parseFloat((q.querySelector('.quiz-aula-pontos input').value || '0').replace(',', '.'));
          if (p > 0) total += p;
        });
        document.getElementById('quiz-total').textContent = lista.children.length + (lista.children.length === 1 ? ' questão' : ' questões') +
          ' · total de ' + String(Math.round(total * 100) / 100).replace('.', ',') + ' ponto' + (total === 1 ? '' : 's');
      }
      // Questão nova no fim da lista; dados opcionais: {enunciado, opcoes: [..], correta: índice, pontos: '1,5'}.
      function novaQuestao(dados, reciclar) {
        if (!reciclar && lista.children.length >= 50) return null;
        var base = lista.lastElementChild, i = proximo++;
        var q = base.cloneNode(true);
        q.dataset.i = i;
        q.querySelector('textarea').name = 'q[' + i + '][enunciado]'; q.querySelector('textarea').value = (dados && dados.enunciado) || '';
        var pts = q.querySelector('.quiz-aula-pontos input'); pts.name = 'q[' + i + '][pontos]';
        if (dados) pts.value = dados.pontos || '1'; // importada sem "pontos:" vale 1
        var opcoes = q.querySelector('.quiz-aula-opcoes'); opcoes.innerHTML = '';
        var textos = dados && dados.opcoes && dados.opcoes.length ? dados.opcoes.slice(0, 8) : ['', '', '', ''];
        textos.forEach(function (t, j) {
          var o = opcao(i, j); o.querySelector('input:not([type])').value = t;
          if (dados && dados.correta === j) o.querySelector('input[type=radio]').checked = true;
          opcoes.append(o);
        });
        q.dataset.proxima = textos.length;
        q.querySelector('.quiz-aula-previa').innerHTML = '';
        if (reciclar) reciclar.remove();
        lista.append(q); atualizar(); previa(q);
        return q;
      }
      function vazia(q) {
        return !q.querySelector('textarea').value.trim() && !Array.prototype.some.call(q.querySelectorAll('.quiz-aula-opcao input:not([type])'), function (i) { return i.value.trim(); });
      }
      document.getElementById('quiz-mais-questao').addEventListener('click', function () {
        var q = novaQuestao(); if (q) q.querySelector('textarea').focus();
      });

      // ---- Prévia de cada questão, com as fórmulas como o aluno vê ----
      function escapar(t) { return t.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
      function previa(q) {
        var alvo = q.querySelector('.quiz-aula-previa');
        var enun = q.querySelector('textarea').value.trim();
        var itens = Array.prototype.map.call(q.querySelectorAll('.quiz-aula-opcao'), function (o, k) {
          var t = o.querySelector('input:not([type])').value.trim();
          if (!t) return '';
          var certa = o.querySelector('input[type=radio]').checked;
          return '<li' + (certa ? ' class="is-right"' : '') + '><strong>' + LETRAS[k] + ')</strong> ' + escapar(t) + (certa ? ' <span class="uso-baixo">✓</span>' : '') + '</li>';
        }).join('');
        if (!enun && !itens) { alvo.innerHTML = ''; return; }
        alvo.innerHTML = '<span class="quiz-aula-previa-rotulo">Prévia</span><p class="quiz-aula-enunciado">' + escapar(enun).replace(/\n/g, '<br>') + '</p><ul class="quiz-aula-alternativas">' + itens + '</ul>';
        if (window.MathJax && MathJax.Hub) MathJax.Hub.Queue(['Typeset', MathJax.Hub, alvo]);
      }
      var esperas = new WeakMap();
      function previaDepois(q) {
        clearTimeout(esperas.get(q));
        esperas.set(q, setTimeout(function () { previa(q); }, 450));
      }

      // ---- Botões de fórmula: inserem no campo em que o professor estava ----
      var SIMBOLOS = [
        ['a/b', 'Fração', '(a)/(b)'], ['√', 'Raiz quadrada', 'sqrt(x)'], ['xⁿ', 'Potência', 'x^2'], ['xᵢ', 'Índice', 'x_1'],
        ['∫', 'Integral definida', 'int_a^b f(x) dx'], ['∬', 'Integral dupla', 'int int_D f dA'], ['∭', 'Integral tripla', 'int int int_E f dV'], ['∮', 'Integral de linha fechada', 'oint_C vec F*d vec r'],
        ['Σ', 'Somatório', 'sum_(n=1)^oo a_n'], ['lim', 'Limite', 'lim_(x->0) f(x)'], ['∂', 'Derivada parcial', '(del f)/(del x)'], ['d/dx', 'Derivada', '(dy)/(dx)'],
        ['vec', 'Vetor (seta em cima)', 'vec F'], ['∇', 'Gradiente', 'grad f'], ['∇·', 'Divergente', 'grad * vec F'], ['∇×', 'Rotacional', 'grad xx vec F'],
        ['·', 'Produto escalar', '*'], ['×', 'Produto vetorial', 'xx'], ['π', 'Pi', 'pi'], ['∞', 'Infinito', 'oo'],
        ['θ', 'Teta', 'theta'], ['φ', 'Fi', 'phi'], ['≤', 'Menor ou igual', '<='], ['≥', 'Maior ou igual', '>='], ['≠', 'Diferente', '!='], ['→', 'Tende a', '->'],
        ['(a,b)', 'Ponto ou vetor', '(x, y, z)'], ['|x|', 'Módulo', '|x|'], ['sen', 'Seno', '"sen"(x)'], ['eˣ', 'Exponencial', 'e^x'], ['ln', 'Logaritmo natural', 'ln(x)']
      ];
      var campoAtual = null;
      form.addEventListener('focusin', function (ev) {
        if (ev.target.matches('.quiz-aula-questao textarea, .quiz-aula-opcao input:not([type]), #quiz-colar-texto')) campoAtual = ev.target;
      });
      var barra = document.getElementById('quiz-simbolos');
      SIMBOLOS.forEach(function (s) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'quiz-aula-simbolo'; b.textContent = s[0]; b.title = s[1] + ': ' + s[2]; b.setAttribute('aria-label', s[1]);
        b.addEventListener('mousedown', function (ev) { ev.preventDefault(); }); // não tira o foco do campo
        b.addEventListener('click', function () { inserir(s[2]); });
        barra.append(b);
      });
      function inserir(trecho) {
        var c = campoAtual || document.activeElement;
        if (!c || !c.matches('textarea, input:not([type])')) { alert('Clique primeiro no enunciado ou na alternativa em que a fórmula vai entrar.'); return; }
        var ini = c.selectionStart, fim = c.selectionEnd, v = c.value;
        var dentro = (v.slice(0, ini).split('`').length - 1) % 2 === 1; // já está entre crases?
        var texto = dentro ? trecho : '`' + trecho + '`';
        c.value = v.slice(0, ini) + texto + v.slice(fim);
        // Seleciona a primeira "letra de exemplo" para o professor digitar por cima.
        var pos = ini + (dentro ? 0 : 1), m = /\b(a|b|x|f|y|n|F|D|E|C)\b/.exec(trecho);
        if (m) c.setSelectionRange(pos + m.index, pos + m.index + m[0].length); else c.setSelectionRange(ini + texto.length, ini + texto.length);
        c.focus();
        c.dispatchEvent(new Event('input', { bubbles: true }));
      }

      // ---- Texto -> questões (o mesmo formato que o Aula Assistente pode devolver) ----
      function lerTexto(texto) {
        var blocos = texto.replace(/\r\n?/g, '\n').split(/\n\s*\n/), saida = [];
        blocos.forEach(function (bloco) {
          var enun = [], opcoes = [], correta = -1, pontos = '';
          bloco.split('\n').forEach(function (linha) {
            var l = linha.trim(); if (!l) return;
            var p = /^pontos?\s*[:=]\s*([\d.,]+)/i.exec(l);
            if (p) { pontos = p[1]; return; }
            var o = /^(\*?)\s*\(?([a-hA-H])[).]\s*(.*?)\s*(\*|\(certa\)|\(correta\))?$/.exec(l);
            if (o && (opcoes.length || enun.length)) {
              if (o[1] || o[4]) correta = opcoes.length;
              opcoes.push(o[3]);
              return;
            }
            if (opcoes.length) { opcoes[opcoes.length - 1] += ' ' + l; return; } // alternativa em mais de uma linha
            enun.push(enun.length ? l : l.replace(/^(?:quest[aã]o\s*)?\d+\s*[).:-]\s*/i, ''));
          });
          if (enun.length || opcoes.length) saida.push({ enunciado: enun.join('\n'), opcoes: opcoes, correta: correta, pontos: pontos });
        });
        return saida;
      }
      function importarTexto(texto) {
        var questoes = lerTexto(texto || '');
        if (!questoes.length) return 0;
        // Se o editor só tem questões em branco, elas dão lugar às importadas.
        var vazias = Array.prototype.filter.call(lista.children, vazia);
        var n = 0;
        questoes.forEach(function (d) { if (novaQuestao(d, vazias.shift())) n++; });
        if (n) vazias.forEach(function (q) { if (lista.children.length > 1) q.remove(); });
        mudou = true; atualizar();
        return n;
      }
      document.getElementById('quiz-colar-ok').addEventListener('click', function () {
        var caixa = document.getElementById('quiz-colar-texto'), msg = document.getElementById('quiz-colar-msg');
        var n = importarTexto(caixa.value);
        var semCerta = Array.prototype.filter.call(lista.children, function (q) { return !vazia(q) && !q.querySelector('input[type=radio]:checked'); }).length;
        msg.textContent = n ? n + ' questão(ões) acrescentada(s) no fim da lista.' + (semCerta ? ' Marque a correta onde faltar.' : '') : 'Não encontrei questões nesse texto.';
        if (n) caixa.value = '';
      });
      function lerQuestoes() {
        return Array.from(lista.children).map(function (q, numero) {
          if (vazia(q)) return null;
          const opcoes = Array.from(q.querySelectorAll('.quiz-aula-opcao'));
          return { id: q.dataset.i, numero: numero + 1, enunciado: q.querySelector('textarea').value.trim(),
            opcoes: opcoes.map(o => o.querySelector('input:not([type])').value.trim()),
            correta: opcoes.findIndex(o => o.querySelector('input[type=radio]').checked),
            pontos: q.querySelector('.quiz-aula-pontos input').value };
        }).filter(Boolean);
      }

      function inserirDistratores(questao, distratores) {
        const atual = lerQuestoes().find(q => q.id === questao.id);
        const q = Array.from(lista.children).find(el => el.dataset.i === questao.id);
        if (!atual || !q || JSON.stringify(atual) !== JSON.stringify(questao)) return false;
        const ocupadas = atual.opcoes.filter(Boolean);
        const comparar = t => t.toLocaleLowerCase('pt-BR').replace(/\s+/g, '');
        if (ocupadas.length + distratores.length > LETRAS.length ||
            new Set(ocupadas.concat(distratores).map(comparar)).size !== ocupadas.length + distratores.length) return false;
        const opcoes = q.querySelector('.quiz-aula-opcoes');
        const vazias = Array.from(opcoes.querySelectorAll('input:not([type])')).filter(i => !i.value.trim());
        let proxima = Number(q.dataset.proxima || opcoes.children.length);
        distratores.forEach(function (texto) {
          let campo = vazias.shift();
          if (!campo) {
            while (q.querySelector('[name="q[' + q.dataset.i + '][opcoes][' + proxima + ']"]')) proxima++;
            const item = opcao(q.dataset.i, proxima++);
            campo = item.querySelector('input:not([type])');
            opcoes.append(item);
          }
          campo.value = texto;
        });
        q.dataset.proxima = proxima;
        mudou = true;
        atualizar();
        previa(q);
        return true;
      }

      // O assistente usa o fluxo do colar e mantém o professor no controle do rascunho.
      window.AulaQuizEditor = { importarTexto: importarTexto, lerTexto: lerTexto, lerQuestoes: lerQuestoes, inserirDistratores: inserirDistratores };
      lista.addEventListener('click', function (ev) {
        var b = ev.target.closest('button'); if (!b) return;
        var q = b.closest('.quiz-aula-questao');
        if (b.hasAttribute('data-mais-opcao')) {
          var j = Number(q.dataset.proxima || q.querySelectorAll('.quiz-aula-opcao').length);
          while (q.querySelector('[name="q[' + q.dataset.i + '][opcoes][' + j + ']"]')) j++;
          q.dataset.proxima = j + 1;
          var o = opcao(q.dataset.i, j); q.querySelector('.quiz-aula-opcoes').append(o); o.querySelector('input:not([type])').focus();
        } else if (b.hasAttribute('data-remover-opcao')) {
          if (q.querySelectorAll('.quiz-aula-opcao').length > 2) b.closest('.quiz-aula-opcao').remove();
        } else if (b.hasAttribute('data-remover-questao')) {
          if (lista.children.length > 1 && confirm('Remover esta questão?')) q.remove();
        } else if (b.hasAttribute('data-subir') && q.previousElementSibling) {
          lista.insertBefore(q, q.previousElementSibling);
        } else if (b.hasAttribute('data-descer') && q.nextElementSibling) {
          lista.insertBefore(q.nextElementSibling, q);
        }
        atualizar();
        if (q && q.isConnected) previa(q);
      });
      lista.addEventListener('input', function (ev) {
        atualizar();
        var q = ev.target.closest('.quiz-aula-questao'); if (q) previaDepois(q);
      });
      lista.addEventListener('change', function (ev) {
        var q = ev.target.closest('.quiz-aula-questao'); if (q && ev.target.type === 'radio') previa(q);
      });
      Array.prototype.forEach.call(lista.children, previa);
      // Sair com alterações não salvas pede confirmação.
      var mudou = false;
      form.addEventListener('input', function () { mudou = true; });
      form.addEventListener('submit', function (ev) {
        if (ev.submitter && ev.submitter.hasAttribute('data-publicar') && !confirm('Salvar e publicar agora? Os alunos da turma já poderão responder, e o quiz não poderá mais ser editado.')) { ev.preventDefault(); return; }
        mudou = false;
      });
      window.addEventListener('beforeunload', function (ev) { if (mudou) { ev.preventDefault(); ev.returnValue = ''; } });
      atualizar();
    })();
    </script>
    <script src="/js/quiz-assistente.js?v=20261219-web" defer></script>
    <script src="/js/quiz-banco.js?v=20261219a" defer></script>

<?php else: // resultados
    $s = (string) $quiz['situacao'];
    $linhas = quizaula_resultados($quiz);
    $cont = ['entregue' => 0, 'tempo' => 0, 'respondendo' => 0, 'nao-fez' => 0];
    foreach ($linhas as $l) $cont[$l['situacao']]++;
    $feitas = array_filter($linhas, fn($l) => isset($l['nota']));
    $total = quizaula_total($quiz);
    $media = $feitas ? round(array_sum(array_map(fn($l) => $l['nota']['pontos'], $feitas)) / count($feitas), 2) : null;
?>
    <p class="uso-voltar"><a href="/professor/quizzes.php">← Todos os quizzes</a></p>
    <h1><?= $h($quiz['titulo']) ?></h1>
    <div class="turma-cabeca">
      <div class="turma-codigo-caixa">
        <span>Situação</span>
        <strong class="quiz-aula-situacao quiz-aula-<?= $h($s) ?>"><?= $h(quizzes_situacao($s)) ?></strong>
        <span><?= $h($turmaNome((string) $quiz['turma'])) ?> · <?= (int) $quiz['duracao'] ?> min · <?= count($quiz['questoes']) ?> questões · <?= quizaula_pontos_exibir($total) ?> pt</span>
        <span class="turma-sub">Publicado em <?= $h(quizzes_data((int) ($quiz['publicado_em'] ?? 0))) ?><?= $s === 'encerrado' ? ' · encerrado em ' . $h(quizzes_data((int) $quiz['encerrado_em'])) : '' ?></span>
      </div>
      <div class="turma-acoes">
<?php if ($s === 'publicado'): ?>
        <?= $botao('encerrar', $quiz['id'], 'Encerrar quiz', 'turma-btn-principal', 'Encerrar o quiz? Quem ainda estiver respondendo fica com as respostas já salvas.', 'resultados') ?>
<?php if (!$feitas && !$cont['respondendo']): ?>
        <?= $botao('rascunho', $quiz['id'], 'Voltar para rascunho', '', 'Tirar o quiz do site e voltar a editá-lo?', 'resultados') ?>
<?php endif; ?>
<?php else: ?>
        <?= $botao('reabrir', $quiz['id'], 'Reabrir', '', 'Reabrir o quiz? Quem ainda não fez poderá começar.', 'resultados') ?>
<?php endif; ?>
        <a class="turma-btn turma-btn-principal" href="/professor/quiz-projetar.php?id=<?= $h($quiz['id']) ?>">Projetar na sala</a>
        <a class="turma-btn" href="/professor/quizzes.php?id=<?= $h($quiz['id']) ?>&amp;csv=1">Baixar notas (CSV)</a>
        <?= $botao('duplicar', $quiz['id'], 'Duplicar') ?>
      </div>
    </div>
<?php if ($s === 'publicado'): ?>
    <p class="uso-nota" role="status">O quiz está no ar: os alunos da turma o encontram em <strong>Login → Minha conta</strong>. Esta página se atualiza sozinha a cada 20 segundos.</p>
<?php endif; ?>
    <p class="quiz-aula-resumo">
      <span><strong><?= $cont['entregue'] + $cont['tempo'] ?></strong> terminaram</span>
      <span><strong><?= $cont['respondendo'] ?></strong> respondendo agora</span>
      <span><strong><?= $cont['nao-fez'] ?></strong> não começaram</span>
      <span>Média: <strong><?= $media === null ? '—' : quizaula_pontos_exibir($media) . ' de ' . quizaula_pontos_exibir($total) ?></strong></span>
    </p>

    <section aria-labelledby="quiz-notas">
      <h2 id="quiz-notas">Notas dos alunos</h2>
<?php if (!$linhas): ?>
      <p class="uso-vazio">A turma ainda não tem alunos.</p>
<?php else: ?>
      <div class="uso-tabela-rolagem">
      <table class="uso-tabela">
        <thead><tr><th scope="col">Aluno</th><th scope="col">Situação</th><th scope="col" class="uso-num">Pontos</th><th scope="col" class="uso-num">Acertos</th><th scope="col">Começou</th><th scope="col">Terminou</th></tr></thead>
        <tbody>
<?php foreach ($linhas as $l): $st = $l['situacao']; ?>
          <tr>
            <th scope="row"><?= $h($l['nome']) ?> <span class="turma-sub"><?= $h($l['usuario']) ?></span><?= $l['na_turma'] ? '' : ' <span class="turma-etiqueta">saiu da turma</span>' ?></th>
            <td><?= ['entregue' => '<span class="uso-baixo">Entregou</span>', 'tempo' => '<span class="uso-medio">Tempo esgotado</span>', 'respondendo' => '<span class="quiz-aula-agora">Respondendo…</span>', 'nao-fez' => '<span class="turma-sub">Não fez</span>'][$st] ?></td>
            <td class="uso-num"><?= isset($l['nota']) ? '<strong>' . quizaula_pontos_exibir($l['nota']['pontos']) . '</strong> / ' . quizaula_pontos_exibir($total) : '—' ?></td>
            <td class="uso-num"><?= isset($l['nota']) ? $l['nota']['acertos'] . ' de ' . count($quiz['questoes']) : '—' ?></td>
            <td><?= isset($l['inicio']) ? $h(quizzes_data($l['inicio'], 'H:i:s')) : '—' ?></td>
            <td><?= !empty($l['fim']) ? $h(quizzes_data($l['fim'], 'H:i:s')) : '—' ?></td>
          </tr>
<?php endforeach; ?>
        </tbody>
      </table>
      </div>
<?php endif; ?>
    </section>

<?php
    // Análise por questão (19/12/2026): % por alternativa, erro mais comum e o que revisar na próxima aula.
    $analise = quizaula_analise($quiz, $linhas);
    $pct = static fn(int $n, int $de): int => $de ? (int) round(100 * $n / $de) : 0;
    $revisar = array_filter($analise, fn($a) => $a['taxa'] !== null && $a['taxa'] < 0.5);
    uasort($revisar, fn($a, $b) => $a['taxa'] <=> $b['taxa']);
?>
<?php if ($revisar): ?>
    <section class="quiz-analise-revisar" aria-labelledby="quiz-revisar">
      <h2 id="quiz-revisar">Para revisar na próxima aula</h2>
      <p class="turma-sub">Questões em que menos da metade de quem respondeu acertou, da mais difícil para a menos difícil.</p>
      <ul>
<?php foreach ($revisar as $i => $a): $qq = $quiz['questoes'][$i]; ?>
        <li>
          <a href="#quiz-q<?= $i + 1 ?>"><strong>Questão <?= $i + 1 ?></strong></a>: <?= $pct($a['acertos'], $a['responderam']) ?>% acertaram.
<?php if ($a['erro_comum'] !== null): ?>
          Erro mais comum: <strong><?= QUIZAULA_LETRAS[$a['erro_comum']] ?>)</strong> <?= $h($qq['opcoes'][$a['erro_comum']]) ?>
          <span class="turma-sub">(<?= $pct($a['por_opcao'][$a['erro_comum']], $a['responderam']) ?>% marcaram)</span>
<?php endif; ?>
        </li>
<?php endforeach; ?>
      </ul>
    </section>
<?php endif; ?>

    <section aria-labelledby="quiz-questoes-acertos">
      <h2 id="quiz-questoes-acertos">Questão por questão</h2>
      <p class="turma-sub">Contam só os alunos que já terminaram<?= $cont['respondendo'] ? ' (quem está respondendo agora entra quando entregar)' : '' ?>. A barra mostra quantos marcaram cada alternativa.</p>
      <ol class="quiz-aula-gabarito quiz-analise">
<?php foreach ($quiz['questoes'] as $i => $qq):
    $a = $analise[$i];
    $nivel = $a['taxa'] === null ? '' : ($a['taxa'] < 0.4 ? 'dificil' : ($a['taxa'] >= 0.8 ? 'facil' : 'media'));
?>
        <li id="quiz-q<?= $i + 1 ?>">
          <p class="quiz-aula-enunciado"><?= nl2br($h($qq['enunciado'])) ?> <span class="turma-sub">(<?= quizaula_pontos_exibir((float) $qq['pontos']) ?> pt)</span>
<?php if ($nivel): ?>
            <span class="quiz-analise-nivel quiz-analise-<?= $nivel ?>"><?= ['dificil' => 'Difícil', 'media' => 'Média', 'facil' => 'Fácil'][$nivel] ?> · <?= $pct($a['acertos'], $a['responderam']) ?>% acertaram</span>
<?php endif; ?>
          </p>
          <ul class="quiz-aula-alternativas">
<?php foreach ($qq['opcoes'] as $j => $o): $n = (int) ($a['por_opcao'][$j] ?? 0); $certa = $j === (int) $qq['correta']; ?>
            <li class="<?= $certa ? 'is-right' : ($j === $a['erro_comum'] ? 'is-erro-comum' : '') ?>" style="--quiz-pct: <?= $pct($n, $a['responderam']) ?>%">
              <span class="quiz-analise-texto"><strong><?= QUIZAULA_LETRAS[$j] ?>)</strong> <?= $h($o) ?><?= $certa ? ' <span class="uso-baixo">✓ correta</span>' : ($j === $a['erro_comum'] ? ' <span class="quiz-analise-erro">erro mais comum</span>' : '') ?></span>
              <span class="quiz-analise-conta"><?= $pct($n, $a['responderam']) ?>% · <?= $n ?> aluno<?= $n === 1 ? '' : 's' ?></span>
            </li>
<?php endforeach; ?>
          </ul>
          <p class="turma-sub"><?= $a['responderam'] ? "Acertaram {$a['acertos']} de {$a['responderam']} que responderam" : 'Ninguém respondeu ainda' ?><?= $a['em_branco'] ? " · {$a['em_branco']} deixaram em branco" : '' ?>.</p>
        </li>
<?php endforeach; ?>
      </ol>
    </section>
<?php endif; ?>
  </main>
  <script>
    document.querySelectorAll('form[data-confirmar]').forEach(function (f) {
      f.addEventListener('submit', function (e) { if (!window.confirm(f.dataset.confirmar)) e.preventDefault(); });
    });
  </script>
</body>
</html>
