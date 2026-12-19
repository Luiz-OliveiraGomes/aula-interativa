<?php
// Área do professor: turmas com código para os alunos criarem a conta, e o progresso de cada turma pelo nome.
// Cada professor vê e muda só as turmas que ele criou. Desenho em docs/login-aluno.md.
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
$id = is_string($_GET['id'] ?? null) && preg_match('/^t[a-f0-9]{12}$/', $_GET['id']) ? $_GET['id'] : '';

/** O enunciado chega cortado em 160 caracteres. Se o corte caiu dentro de uma fórmula \( … \),
 *  termina antes dela, para o MathJax não deixar código LaTeX cru na tabela. */
function turmas_texto_formula(string $t): string
{
    if (substr_count($t, '\\(') > substr_count($t, '\\)')) {
        $t = rtrim(substr($t, 0, (int) strrpos($t, '\\('))) . ' …';
    }
    return $t;
}

function turmas_voltar(string $id = ''): never
{
    header('Location: /professor/turmas.php' . ($id !== '' ? '?id=' . rawurlencode($id) : ''), true, 303);
    exit;
}

function turmas_data(int $ts): string
{
    if ($ts <= 0) return '—';
    return (new DateTime('@' . $ts))->setTimezone(new DateTimeZone('America/Fortaleza'))->format('d/m/Y H:i');
}

// ---------- Ações (POST com CSRF, depois redireciona) ----------
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!prof_csrf_ok($_POST['csrf'] ?? null)) {
        http_response_code(403);
        exit('A página ficou aberta por muito tempo. Volte e tente de novo.');
    }
    $acao = (string) ($_POST['acao'] ?? '');
    $turmaId = (string) ($_POST['turma'] ?? '');
    $flash = [];
    if ($acao === 'criar') {
        [$turma, $erro] = aluno_turma_criar($usuario, (string) ($_POST['nome'] ?? ''));
        if ($turma) {
            prof_registrar($usuario, 'turma-criar', $turma['id']);
            $_SESSION['flash_turmas'] = ['ok' => 'Turma criada. Passe o código aos alunos.'];
            turmas_voltar($turma['id']);
        }
        $_SESSION['flash_turmas'] = ['erro' => $erro];
        turmas_voltar();
    }
    if (in_array($acao, ['abrir', 'encerrar', 'codigo', 'apagar'], true)) {
        $ok = aluno_turma_mudar($usuario, $turmaId, $acao);
        if ($ok) prof_registrar($usuario, "turma-$acao", $turmaId);
        $_SESSION['flash_turmas'] = $ok
            ? ['ok' => ['abrir' => 'Turma aberta para cadastros.', 'encerrar' => 'Turma encerrada: não aceita cadastros novos, e os dados ficam.',
                'codigo' => 'Código novo gerado. O anterior deixou de valer.', 'apagar' => 'Turma apagada.'][$acao]]
            : ['erro' => 'Turma não encontrada.'];
        turmas_voltar($ok && $acao !== 'apagar' ? $turmaId : '');
    }
    if (in_array($acao, ['remover', 'senha'], true)) {
        $alvo = (string) ($_POST['aluno'] ?? '');
        $nomeAluno = (string) (aluno_alunos()[$alvo]['nome'] ?? '');
        [$ok, $resultado] = aluno_professor_acao($usuario, $turmaId, $alvo, $acao);
        if ($ok) prof_registrar($usuario, "aluno-$acao", "$turmaId $alvo");
        if (!$ok) $_SESSION['flash_turmas'] = ['erro' => $resultado];
        elseif ($acao === 'remover') $_SESSION['flash_turmas'] = ['ok' => "$nomeAluno foi removido da turma. A conta e o progresso continuam com o aluno."];
        else $_SESSION['flash_turmas'] = ['senha' => [$nomeAluno, $alvo, $resultado]];
        turmas_voltar(aluno_turma_do_professor($usuario, $turmaId) ? $turmaId : '');
    }
    turmas_voltar($id);
}

$flash = $_SESSION['flash_turmas'] ?? [];
unset($_SESSION['flash_turmas']);
$csrf = prof_csrf();
$turma = $id !== '' ? aluno_turma_do_professor($usuario, $id) : null;
if ($id !== '' && !$turma) {
    http_response_code(404);
}

// ---------- Dados da turma ----------
$alunos = [];
$abertasPor = [];     // pasta => quantos alunos abriram
$questoes = [];       // atividade|questão => texto, respostas, erros
$min = 1;
if ($turma) {
    foreach (aluno_da_turma($turma['id']) as $u => $a) {
        $r = aluno_resumo($a);
        $alunos[$u] = $a + ['resumo' => $r];
        foreach ($r['progresso']['atividades'] as $slug => $_) $abertasPor[$slug] = ($abertasPor[$slug] ?? 0) + 1;
        foreach ($r['progresso']['quiz'] as $slug => $q) {
            foreach ($q['questoes'] ?? [] as $qid => $resp) {
                $k = "$slug|$qid";
                // g:… é um modelo de questão gerada: cada aluno recebeu números diferentes, e o texto é um exemplo.
                $questoes[$k] ??= ['slug' => (string) $slug, 'gerada' => str_starts_with((string) $qid, 'g:'), 'texto' => '', 'correta' => '', 'respostas' => 0, 'erros' => 0];
                if ($questoes[$k]['texto'] === '' && is_string($resp['texto'] ?? null)) $questoes[$k]['texto'] = $resp['texto'];
                $correta = is_string($resp['correta'] ?? null) ? $resp['correta'] : '';
                if ($questoes[$k]['correta'] === '' && $correta !== '') $questoes[$k]['correta'] = $correta;
                $questoes[$k]['respostas']++;
                if (empty($resp['acertou'])) $questoes[$k]['erros']++;
                // O que cada aluno respondeu na primeira conferência (respostas antigas não têm o valor).
                $questoes[$k]['alunos'][] = ['nome' => (string) $a['nome'], 'resposta' => is_string($resp['resposta'] ?? null) ? $resp['resposta'] : '', 'correta' => $correta, 'acertou' => !empty($resp['acertou'])];
            }
        }
    }
    $min = max(1, min(3, count($alunos)));
    $questoes = array_values(array_filter($questoes, fn($q) => $q['respostas'] >= $min));
    usort($questoes, fn($x, $y) => [$y['erros'] / $y['respostas'], $y['respostas']] <=> [$x['erros'] / $x['respostas'], $x['respostas']]);
    $questoes = array_slice($questoes, 0, 20);
}
$trilhaItens = [];
foreach (aluno_trilhas() as $t) foreach ($t['itens'] as $slug => $titulo) $trilhaItens[$slug] = ['titulo' => $titulo, 'trilha' => $t['nome']];

// ---------- Exportação CSV ----------
if ($turma && isset($_GET['csv'])) {
    $celula = static function ($v): string {
        $v = (string) $v;
        if ($v !== '' && strpbrk($v[0], "=+-@\t\r") !== false) $v = "'" . $v; // não vira fórmula na planilha
        return preg_match('/[;"\r\n]/', $v) ? '"' . str_replace('"', '""', $v) . '"' : $v;
    };
    $colunas = array_values(array_filter(array_keys($trilhaItens), fn($s) => isset($abertasPor[$s])));
    $linhas = [array_merge(['Nome', 'Usuário', 'Atividades abertas', 'Último acesso', 'Nota média no quiz (%)', 'Quizzes concluídos'],
        array_map(fn($s) => $trilhaItens[$s]['titulo'], $colunas))];
    foreach ($alunos as $a) {
        $r = $a['resumo'];
        $linha = [$a['nome'], $a['usuario'], $r['abertas'], turmas_data($r['ultimo']), $r['media'] ?? '', $r['quizzes']];
        foreach ($colunas as $s) {
            $nota = $r['progresso']['quiz'][$s]['melhor'] ?? null;
            $linha[] = $nota !== null ? $nota . '%' : (isset($r['progresso']['atividades'][$s]) ? 'aberta' : '');
        }
        $linhas[] = $linha;
    }
    $arquivo = trim((string) preg_replace('/[^a-z0-9]+/', '-', strtolower(aluno_sem_acento($turma['nome']))), '-') ?: 'turma';
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="turma-' . $arquivo . '.csv"');
    echo "\xEF\xBB\xBF";
    foreach ($linhas as $l) echo implode(';', array_map($celula, $l)), "\r\n";
    exit;
}

$turmas = aluno_turmas_do_professor($usuario);
$contagem = [];
foreach (aluno_alunos() as $a) foreach ($a['turmas'] ?? [] as $t) $contagem[$t] = ($contagem[$t] ?? 0) + 1;
$titulo = $turma ? $turma['nome'] : 'Turmas';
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
  <link rel="stylesheet" href="/css/tema-escuro.css?v=20261201-tema">
  <link rel="stylesheet" href="/css/tema.css?v=20261215-tema">
  <link rel="stylesheet" href="/css/uso.css?v=20261214s">
  <link rel="stylesheet" href="/css/aluno.css?v=20261214a3">
  <link rel="stylesheet" href="/css/assistente.css?v=20261215-ditado-barra">
  <script src="/js/assistente.js?v=20261215-ditado-barra" data-atividade="painel-professor" data-modo="flutuante"
    data-csrf="<?= $h($csrf) ?>" defer></script>
  <script src="/js/navigation.js?v=20261215-painel" defer></script>
  <script src="/js/tema.js?v=20261201-tema" defer></script>
  <!-- Fórmulas das questões do quiz (\( … \)), como na página do quiz. -->
  <script type="text/x-mathjax-config">MathJax.Hub.Config({ showMathMenu: false, messageStyle: 'none', tex2jax: { inlineMath: [['\\(', '\\)']], displayMath: [['\\[', '\\]']], processEscapes: true }, CommonHTML: { linebreaks: { automatic: true, width: "container" } } });</script>
  <script src="/vendor/mathjax/MathJax.js?config=TeX-MML-AM_CHTML" async></script>
</head>
<body class="homepage uso-pagina turmas-pagina">
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <header class="home-header">
    <div class="home-container header-inner">
      <a class="home-brand" href="/"><span class="brand-orbit" aria-hidden="true"></span>Aula Interativa</a>
      <nav id="home-navigation" aria-label="Navegação principal">
        <a href="/professor/">Painel do professor</a>
        <a href="/professor/turmas.php"<?= $turma ? '' : ' aria-current="page"' ?>>Turmas</a>
        <a href="/professor/quizzes.php">Quiz da aula</a>
        <a href="/professor/uso.php">Uso do site</a>
      </nav>
    </div>
  </header>
  <main id="conteudo" class="home-container uso-main">
<?php if (!empty($flash['ok'])): ?>
    <p class="turma-aviso turma-aviso-ok" role="status"><?= $h($flash['ok']) ?></p>
<?php elseif (!empty($flash['erro'])): ?>
    <p class="turma-aviso turma-aviso-erro" role="alert"><?= $h($flash['erro']) ?></p>
<?php elseif (!empty($flash['senha'])): [$nomeS, $usuarioS, $senhaS] = $flash['senha']; ?>
    <div class="turma-aviso turma-aviso-ok" role="status">
      <p>Senha temporária de <strong><?= $h($nomeS) ?></strong> (usuário <code><?= $h($usuarioS) ?></code>):</p>
      <p class="turma-senha"><code><?= $h($senhaS) ?></code></p>
      <p>Passe ao aluno. Ela não aparece de novo, e as sessões abertas dele foram encerradas. Ao entrar, o aluno é convidado a trocar a senha.</p>
    </div>
<?php endif; ?>

<?php if (!$turma): ?>
    <p class="uso-voltar"><a href="/professor/">← Voltar ao painel</a></p>
    <h1>Turmas</h1>
<?php if ($id !== ''): ?>
    <p class="uso-vazio" role="alert">Turma não encontrada.</p>
<?php endif; ?>
    <p class="uso-lead">Crie uma turma e passe o código aos alunos. Com ele, cada aluno cria a conta em <strong>Login → Aluno</strong>, e o site passa a guardar as atividades que ele abre e as notas no quiz. Você vê cada aluno pelo nome.</p>

    <form method="post" action="/professor/turmas.php" class="turma-criar">
      <input type="hidden" name="csrf" value="<?= $h($csrf) ?>">
      <input type="hidden" name="acao" value="criar">
      <label>Nome da turma <input name="nome" required minlength="3" maxlength="80" placeholder="Ex.: Cálculo II · 2027.1"></label>
      <button class="turma-btn turma-btn-principal" type="submit">Criar turma</button>
    </form>

    <section aria-labelledby="turmas-lista">
      <h2 id="turmas-lista">Suas turmas</h2>
<?php if (!$turmas): ?>
      <p class="uso-vazio">Você ainda não criou nenhuma turma.</p>
<?php else: ?>
      <div class="uso-tabela-rolagem">
      <table class="uso-tabela">
        <thead><tr><th scope="col">Turma</th><th scope="col">Código</th><th scope="col">Situação</th><th scope="col" class="uso-num">Alunos</th><th scope="col">Criada em</th></tr></thead>
        <tbody>
<?php foreach ($turmas as $t): ?>
          <tr>
            <th scope="row"><a href="/professor/turmas.php?id=<?= $h($t['id']) ?>"><?= $h($t['nome']) ?></a></th>
            <td><code class="turma-codigo-curto"><?= $h(aluno_codigo_exibir($t['codigo'])) ?></code></td>
            <td><?= !empty($t['aberta']) ? '<span class="uso-baixo">Aberta</span>' : '<span class="uso-medio">Encerrada</span>' ?></td>
            <td class="uso-num"><?= (int) ($contagem[$t['id']] ?? 0) ?></td>
            <td><?= $h(turmas_data((int) strtotime($t['criada_em']))) ?></td>
          </tr>
<?php endforeach; ?>
        </tbody>
      </table>
      </div>
<?php endif; ?>
    </section>
<?php else: $aberta = !empty($turma['aberta']); ?>
    <p class="uso-voltar"><a href="/professor/turmas.php">← Todas as turmas</a></p>
    <h1><?= $h($turma['nome']) ?></h1>
    <div class="turma-cabeca">
      <div class="turma-codigo-caixa">
        <span>Código da turma</span>
        <strong class="turma-codigo"><?= $h(aluno_codigo_exibir($turma['codigo'])) ?></strong>
        <span class="<?= $aberta ? 'uso-baixo' : 'uso-medio' ?>"><?= $aberta ? 'Aberta para cadastros' : 'Encerrada: não aceita cadastros novos' ?></span>
      </div>
      <div class="turma-acoes">
        <form method="post" action="/professor/turmas.php" data-confirmar="Gerar outro código? O código atual deixa de valer para cadastros novos.">
          <input type="hidden" name="csrf" value="<?= $h($csrf) ?>"><input type="hidden" name="turma" value="<?= $h($turma['id']) ?>">
          <button class="turma-btn" name="acao" value="codigo" type="submit">Gerar outro código</button>
        </form>
        <form method="post" action="/professor/turmas.php">
          <input type="hidden" name="csrf" value="<?= $h($csrf) ?>"><input type="hidden" name="turma" value="<?= $h($turma['id']) ?>">
          <button class="turma-btn" name="acao" value="<?= $aberta ? 'encerrar' : 'abrir' ?>" type="submit"><?= $aberta ? 'Encerrar turma' : 'Reabrir turma' ?></button>
        </form>
        <a class="turma-btn" href="/professor/turmas.php?id=<?= $h($turma['id']) ?>&amp;csv=1">Exportar CSV</a>
        <form method="post" action="/professor/turmas.php" data-confirmar="Apagar a turma? Os alunos saem dela, mas as contas e o progresso de cada um continuam com eles.">
          <input type="hidden" name="csrf" value="<?= $h($csrf) ?>"><input type="hidden" name="turma" value="<?= $h($turma['id']) ?>">
          <button class="turma-btn turma-btn-perigo" name="acao" value="apagar" type="submit">Apagar turma</button>
        </form>
      </div>
    </div>
    <p class="uso-nota">Os alunos criam a conta em <strong>Login → Aluno → Criar conta</strong> com esse código. O código aceita letras maiúsculas ou minúsculas, com ou sem o hífen.</p>

    <section aria-labelledby="turma-alunos">
      <h2 id="turma-alunos">Alunos (<?= count($alunos) ?>)</h2>
<?php if (!$alunos): ?>
      <p class="uso-vazio">Nenhum aluno entrou nesta turma ainda.</p>
<?php else: ?>
      <div class="uso-tabela-rolagem">
      <table class="uso-tabela">
        <thead><tr><th scope="col">Nome</th><th scope="col">Usuário</th><th scope="col" class="uso-num">Atividades abertas</th><th scope="col">Último acesso</th><th scope="col" class="uso-num">Nota média</th><th scope="col">Ações</th></tr></thead>
        <tbody>
<?php foreach ($alunos as $u => $a): $r = $a['resumo']; ?>
          <tr>
            <th scope="row"><?= $h($a['nome']) ?><?= !empty($a['temporaria']) ? ' <span class="turma-etiqueta">senha temporária</span>' : '' ?></th>
            <td><code><?= $h($u) ?></code></td>
            <td class="uso-num"><?= $r['abertas'] ?></td>
            <td><?= $h(turmas_data($r['ultimo'])) ?></td>
            <td class="uso-num"><?= $r['media'] === null ? '—' : $r['media'] . '% <span class="turma-sub">(' . $r['quizzes'] . ' quiz' . ($r['quizzes'] === 1 ? '' : 'zes') . ')</span>' ?></td>
            <td class="turma-acoes-aluno">
              <form method="post" action="/professor/turmas.php" data-confirmar="Gerar uma senha temporária para <?= $h($a['nome']) ?>? A senha atual deixa de valer.">
                <input type="hidden" name="csrf" value="<?= $h($csrf) ?>"><input type="hidden" name="turma" value="<?= $h($turma['id']) ?>"><input type="hidden" name="aluno" value="<?= $h($u) ?>">
                <button class="turma-btn turma-btn-pequeno" name="acao" value="senha" type="submit">Senha temporária</button>
              </form>
              <form method="post" action="/professor/turmas.php" data-confirmar="Remover <?= $h($a['nome']) ?> da turma? A conta e o progresso continuam com o aluno.">
                <input type="hidden" name="csrf" value="<?= $h($csrf) ?>"><input type="hidden" name="turma" value="<?= $h($turma['id']) ?>"><input type="hidden" name="aluno" value="<?= $h($u) ?>">
                <button class="turma-btn turma-btn-pequeno turma-btn-perigo" name="acao" value="remover" type="submit">Remover</button>
              </form>
            </td>
          </tr>
<?php endforeach; ?>
        </tbody>
      </table>
      </div>
<?php endif; ?>
    </section>

<?php if ($alunos):
    $menos = [];
    foreach ($trilhaItens as $slug => $i) $menos[] = ['slug' => $slug, 'n' => $abertasPor[$slug] ?? 0] + $i;
    usort($menos, fn($x, $y) => $x['n'] <=> $y['n']);
    $menos = array_slice($menos, 0, 10);
?>
    <section aria-labelledby="turma-menos">
      <h2 id="turma-menos">Atividades da trilha que a turma menos abriu</h2>
      <div class="uso-tabela-rolagem">
      <table class="uso-tabela">
        <thead><tr><th scope="col">Atividade</th><th scope="col">Trilha</th><th scope="col" class="uso-num">Alunos que abriram</th></tr></thead>
        <tbody>
<?php foreach ($menos as $m): ?>
          <tr>
            <th scope="row"><a href="/<?= $h(rawurlencode($m['slug'])) ?>/"><?= $h($m['titulo']) ?></a></th>
            <td><?= $h($m['trilha']) ?></td>
            <td class="uso-num"><?= $m['n'] ?> de <?= count($alunos) ?></td>
          </tr>
<?php endforeach; ?>
        </tbody>
      </table>
      </div>
    </section>

    <section aria-labelledby="turma-quiz">
      <h2 id="turma-quiz">Questões do quiz que mais derrubam a turma</h2>
      <p class="uso-nota">Percentual de alunos que erraram na primeira resposta. Entram questões respondidas por pelo menos <?= $min ?> aluno<?= $min === 1 ? '' : 's' ?>. As questões geradas com números sorteados entram agrupadas pelo modelo: o enunciado mostrado é um exemplo, e cada aluno recebeu números diferentes.</p>
<?php if (!$questoes): ?>
      <p class="uso-vazio">Ainda não há respostas suficientes.</p>
<?php else: ?>
      <div class="uso-tabela-rolagem">
      <table class="uso-tabela">
        <thead><tr><th scope="col">Questão</th><th scope="col">Atividade</th><th scope="col" class="uso-num">Responderam</th><th scope="col" class="uso-num">Erraram</th></tr></thead>
        <tbody>
<?php foreach ($questoes as $q): $pct = (int) round(100 * $q['erros'] / $q['respostas']); ?>
          <tr>
            <td><?php if ($q['gerada']): ?><span class="turma-gerada">Gerada com números sorteados · exemplo:</span> <?php endif; ?><?= $h($q['texto'] !== '' ? turmas_texto_formula($q['texto']) : '(sem enunciado)') ?>
<?php if (!$q['gerada'] && $q['correta'] !== ''): ?>
              <p class="uso-correta">Resposta certa: <?= $h(turmas_texto_formula($q['correta'])) ?></p>
<?php endif; ?>
<?php $lista = $q['alunos']; usort($lista, fn($x, $y) => [$x['acertou'], $x['nome']] <=> [$y['acertou'], $y['nome']]); ?>
              <details class="turma-respostas">
                <summary>Ver o que cada aluno respondeu</summary>
                <ul>
<?php foreach ($lista as $r): ?>
                  <li class="<?= $r['acertou'] ? 'is-right' : 'is-wrong' ?>"><span class="turma-resposta-marca" aria-label="<?= $r['acertou'] ? 'acertou' : 'errou' ?>"><?= $r['acertou'] ? '✓' : '✗' ?></span> <strong><?= $h($r['nome']) ?></strong>: <?= $r['resposta'] !== '' ? $h(turmas_texto_formula($r['resposta'])) : '<em>resposta não registrada</em>' ?><?php if ($q['gerada'] && !$r['acertou'] && $r['correta'] !== ''): ?> <span class="turma-certa">(certa: <?= $h(turmas_texto_formula($r['correta'])) ?>)</span><?php endif; ?></li>
<?php endforeach; ?>
                </ul>
              </details>
            </td>
            <td><a href="/quiz/?atividade=<?= $h(rawurlencode($q['slug'])) ?>"><?= $h(aluno_titulo($q['slug'])) ?></a></td>
            <td class="uso-num"><?= $q['respostas'] ?></td>
            <td class="uso-num"><strong class="<?= $pct >= 60 ? 'uso-alto' : ($pct >= 35 ? 'uso-medio' : 'uso-baixo') ?>"><?= $pct ?>%</strong></td>
          </tr>
<?php endforeach; ?>
        </tbody>
      </table>
      </div>
<?php endif; ?>
    </section>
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
