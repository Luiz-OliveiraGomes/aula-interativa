<?php
// Área do professor: uso do site, com números somados de api/uso.php (sem identificar alunos).
declare(strict_types=1);
require __DIR__ . '/lib.php';

header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
header('Cache-Control: no-store');
$usuario = prof_sessao();
if (!$usuario) {
    header('Location: /professor/', true, 303);
    exit;
}

$h = static fn(string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$arquivo = getenv('AULA_USO_ARQUIVO') ?: __DIR__ . '/dados/uso.json';
$dados = is_file($arquivo) ? json_decode((string) file_get_contents($arquivo), true) : null;
if (!is_array($dados)) $dados = [];
$aberturas = is_array($dados['aberturas'] ?? null) ? $dados['aberturas'] : [];
$quiz = is_array($dados['quiz'] ?? null) ? $dados['quiz'] : [];

/** O enunciado chega cortado em 160 caracteres. Se o corte caiu dentro de uma fórmula \( … \),
 *  termina antes dela, para o MathJax não deixar código LaTeX cru na tabela. */
function uso_texto_formula(string $t): string
{
    if (substr_count($t, '\\(') > substr_count($t, '\\)')) {
        $t = rtrim(substr($t, 0, (int) strrpos($t, '\\('))) . ' …';
    }
    return $t;
}

/** Título da atividade, lido do <title> da página (sem o " · Aula Interativa"). */
function uso_titulo(string $slug): string
{
    static $cache = [];
    if (isset($cache[$slug])) return $cache[$slug];
    $titulo = $slug;
    $pagina = PROF_RAIZ . '/' . $slug . '/index.html';
    if (preg_match('/^[\p{L}\p{N}_-]+$/u', $slug) && is_file($pagina)) {
        $html = (string) file_get_contents($pagina, false, null, 0, 8192);
        if (preg_match('~<title>(.*?)</title>~is', $html, $m)) {
            $titulo = trim(preg_split('/\s+·\s+/u', html_entity_decode($m[1], ENT_QUOTES | ENT_HTML5, 'UTF-8'))[0]);
        }
    }
    return $cache[$slug] = $titulo;
}

function uso_desde(array $dias, int $quantos): int
{
    $limite = date('Y-m-d', strtotime('-' . ($quantos - 1) . ' days'));
    $soma = 0;
    foreach ($dias as $dia => $n) if (is_string($dia) && $dia >= $limite) $soma += (int) $n;
    return $soma;
}

$linhas = [];
foreach ($aberturas as $slug => $a) {
    if (!is_string($slug) || !is_array($a)) continue;
    $dias = is_array($a['dias'] ?? null) ? $a['dias'] : [];
    $linhas[] = ['slug' => $slug, 'sete' => uso_desde($dias, 7), 'trinta' => uso_desde($dias, 30), 'total' => (int) ($a['total'] ?? 0)];
}
usort($linhas, fn($x, $y) => [$y['trinta'], $y['total']] <=> [$x['trinta'], $x['total']]);
$maior = max(1, ...array_map(fn($l) => $l['trinta'], $linhas ?: [['trinta' => 1]]));

$MIN_RESPOSTAS = 3;
$questoes = [];
foreach ($quiz as $slug => $qs) {
    if (!is_string($slug) || !is_array($qs)) continue;
    foreach ($qs as $id => $q) {
        $r = (int) ($q['respostas'] ?? 0);
        if ($r < $MIN_RESPOSTAS) continue;
        // Respostas erradas mais comuns (sem dizer quem respondeu): as 5 mais frequentes.
        $erradas = [];
        foreach (is_array($q['erradas'] ?? null) ? $q['erradas'] : [] as $valor => $n) $erradas[] = ['valor' => (string) $valor, 'n' => (int) $n];
        usort($erradas, fn($x, $y) => $y['n'] <=> $x['n']);
        $questoes[] = ['slug' => $slug, 'gerada' => str_starts_with((string) $id, 'g:'), 'texto' => (string) ($q['texto'] ?? ''), 'correta' => (string) ($q['correta'] ?? ''),
            'respostas' => $r, 'erros' => (int) ($q['erros'] ?? 0), 'erradas' => array_slice($erradas, 0, 5)];
    }
}
usort($questoes, fn($x, $y) => [$y['erros'] / $y['respostas'], $y['respostas']] <=> [$x['erros'] / $x['respostas'], $x['respostas']]);
$questoes = array_slice($questoes, 0, 20);
?>
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>Uso do site · Aula Interativa</title>
  <link rel="icon" href="/icon/favicon.svg?v=20261201-modern" type="image/svg+xml">
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/home.css?v=20261214z">
  <link rel="stylesheet" href="/css/tema-escuro.css?v=20261201-tema">
  <link rel="stylesheet" href="/css/tema.css?v=20261215-tema">
  <link rel="stylesheet" href="/css/uso.css?v=20261214s">
  <link rel="stylesheet" href="/css/assistente.css?v=20261215-ditado-barra">
  <script src="/js/assistente.js?v=20261215-ditado-barra" data-atividade="painel-professor" data-modo="flutuante"
    data-csrf="<?= $h(prof_csrf()) ?>" defer></script>
  <script src="/js/navigation.js?v=20261215-painel" defer></script>
  <script src="/js/tema.js?v=20261201-tema" defer></script>
  <!-- Fórmulas das questões do quiz (\( … \)), como na página do quiz. -->
  <script type="text/x-mathjax-config">MathJax.Hub.Config({ showMathMenu: false, messageStyle: 'none', tex2jax: { inlineMath: [['\\(', '\\)']], displayMath: [['\\[', '\\]']], processEscapes: true }, CommonHTML: { linebreaks: { automatic: true, width: "container" } } });</script>
  <script src="/vendor/mathjax/MathJax.js?config=TeX-MML-AM_CHTML" async></script>
</head>
<body class="homepage uso-pagina">
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <header class="home-header">
    <div class="home-container header-inner">
      <a class="home-brand" href="/"><span class="brand-orbit" aria-hidden="true"></span>Aula Interativa</a>
      <nav id="home-navigation" aria-label="Navegação principal">
        <a href="/professor/">Painel do professor</a>
        <a href="/professor/turmas.php">Turmas</a>
        <a href="/professor/quizzes.php">Quiz da aula</a>
        <a href="/professor/uso.php" aria-current="page">Uso do site</a>
      </nav>
    </div>
  </header>
  <main id="conteudo" class="home-container uso-main">
    <p class="uso-voltar"><a href="/professor/">← Voltar ao painel</a></p>
    <h1>Uso do site</h1>
    <p class="uso-lead">Números somados de todos os visitantes. O site não guarda nome, IP nem nada que identifique um aluno. Cada aba conta uma abertura por atividade, e cada questão do quiz conta só a primeira resposta da rodada.</p>

    <section aria-labelledby="uso-atividades">
      <h2 id="uso-atividades">Atividades mais abertas</h2>
<?php if (!$linhas): ?>
      <p class="uso-vazio">Ainda não há aberturas registradas.</p>
<?php else: ?>
      <div class="uso-tabela-rolagem">
      <table class="uso-tabela">
        <thead><tr><th scope="col">Atividade</th><th scope="col">Últimos 30 dias</th><th scope="col" class="uso-num">7 dias</th><th scope="col" class="uso-num">Total</th></tr></thead>
        <tbody>
<?php foreach ($linhas as $l): ?>
          <tr>
            <th scope="row"><a href="/<?= $h(rawurlencode($l['slug'])) ?>/"><?= $h(uso_titulo($l['slug'])) ?></a></th>
            <td><span class="uso-barra"><span style="width:<?= round(100 * $l['trinta'] / $maior) ?>%"></span></span> <span class="uso-num-inline"><?= $l['trinta'] ?></span></td>
            <td class="uso-num"><?= $l['sete'] ?></td>
            <td class="uso-num"><?= $l['total'] ?></td>
          </tr>
<?php endforeach; ?>
        </tbody>
      </table>
      </div>
<?php endif; ?>
    </section>

    <section aria-labelledby="uso-quiz">
      <h2 id="uso-quiz">Questões do quiz que mais derrubam a turma</h2>
      <p class="uso-nota">Percentual de primeiras respostas erradas. Entram só questões com pelo menos <?= $MIN_RESPOSTAS ?> respostas. As questões geradas com números sorteados entram agrupadas pelo modelo: o enunciado mostrado é um exemplo.</p>
<?php if (!$questoes): ?>
      <p class="uso-vazio">Ainda não há respostas suficientes.</p>
<?php else: ?>
      <div class="uso-tabela-rolagem">
      <table class="uso-tabela">
        <thead><tr><th scope="col">Questão</th><th scope="col">Atividade</th><th scope="col" class="uso-num">Respostas</th><th scope="col" class="uso-num">Erraram</th></tr></thead>
        <tbody>
<?php foreach ($questoes as $q): $pct = (int) round(100 * $q['erros'] / $q['respostas']); ?>
          <tr>
            <td><?php if ($q['gerada']): ?><span class="turma-gerada">Gerada com números sorteados · exemplo:</span> <?php endif; ?><?= $h($q['texto'] !== '' ? uso_texto_formula($q['texto']) : '(sem enunciado)') ?>
<?php if ($q['correta'] !== ''): ?>
              <p class="uso-correta">Resposta certa: <?= $h(uso_texto_formula($q['correta'])) ?></p>
<?php endif; ?>
<?php if ($q['erradas']): ?>
              <div class="uso-erradas">
                <span>Respostas erradas mais comuns:</span>
                <ul>
<?php foreach ($q['erradas'] as $e): ?>
                  <li><?= $h(uso_texto_formula($e['valor'])) ?> <span class="uso-vezes"><?= $e['n'] ?>×</span></li>
<?php endforeach; ?>
                </ul>
              </div>
<?php endif; ?>
            </td>
            <td><a href="/quiz/?atividade=<?= $h(rawurlencode($q['slug'])) ?>"><?= $h(uso_titulo($q['slug'])) ?></a></td>
            <td class="uso-num"><?= $q['respostas'] ?></td>
            <td class="uso-num"><strong class="<?= $pct >= 60 ? 'uso-alto' : ($pct >= 35 ? 'uso-medio' : 'uso-baixo') ?>"><?= $pct ?>%</strong></td>
          </tr>
<?php endforeach; ?>
        </tbody>
      </table>
      </div>
<?php endif; ?>
    </section>
  </main>
</body>
</html>
