<?php
declare(strict_types=1);

require __DIR__ . '/lib.php';
require __DIR__ . '/sugestoes-lib.php';

const PROF_SUGESTOES_URL = '/professor/sugestoes.php';
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
header('X-Robots-Tag: noindex, nofollow');

$metodo = $_SERVER['REQUEST_METHOD'] ?? '';
if (!in_array($metodo, ['GET', 'HEAD', 'POST'], true)) {
    header('Allow: GET, HEAD, POST');
    http_response_code(405);
    exit;
}
$usuario = prof_sessao();
if ($usuario === null) {
    if ($metodo === 'POST') {
        http_response_code(401);
        exit('Entre novamente no Painel do professor.');
    }
    header('Location: /professor/', true, 303);
    exit;
}
$campo = static fn(array $dados, string $chave): string => is_string($dados[$chave] ?? null) ? $dados[$chave] : '';
$csrf = prof_csrf();
if ($metodo === 'POST' && !prof_csrf_ok($campo($_POST, 'csrf'))) {
    http_response_code(403);
    exit('O formulário expirou. Recarregue a página e tente novamente.');
}

$pagina = '';
$aberta = '';
$estado = '';
$original = '';
$revisao = null;
$textoEditado = '';
$aviso = '';
$erro = '';
$acao = $campo($_POST, 'acao');
$nova = isset($_GET['nova']) || $acao === 'montar';
$id = $campo($metodo === 'POST' ? $_POST : $_GET, 'revisao');
$rascunhos = array_filter($_SESSION['sugestoes_revisao'] ?? [], fn($r) => $r['expira'] > time());
$_SESSION['sugestoes_revisao'] = $rascunhos;

try {
    if ($metodo === 'POST') {
        switch ($acao) {
            case 'montar':
                $original = $campo($_POST, 'original');
                $pagina = $campo($_POST, 'pagina');
                $aberta = $campo($_POST, 'aberta');
                $estado = $campo($_POST, 'estado');
                $pedido = prof_sugestao_texto($original, 2000, 'o pedido original');
                $paginas = prof_sugestoes_paginas();
                if ($pagina === '') $pagina = prof_sugestao_pagina($pedido, $paginas, $aberta);
                if (!isset($paginas[$pagina])) {
                    $aviso = 'Em qual atividade ou página você quer fazer essa mudança? Escolha no catálogo e clique em Contextualizar.';
                    break;
                }
                $estadoRevisao = prof_sugestao_estado($estado, $aberta, $pagina);
                session_write_close();
                $rascunho = prof_sugestao_contextualizar($pedido, $pagina, $paginas, $estadoRevisao, $usuario);
                if (prof_sessao() !== $usuario || !prof_csrf_ok($csrf)) {
                    http_response_code(401);
                    exit('Entre novamente no Painel do professor.');
                }
                $id = bin2hex(random_bytes(16));
                $revisoes = $_SESSION['sugestoes_revisao'] ?? [];
                $revisoes[$id] = $rascunho + ['original' => $pedido, 'expira' => time() + 1800];
                $_SESSION['sugestoes_revisao'] = array_slice($revisoes, -8, null, true);
                header('Location: ' . PROF_SUGESTOES_URL . '?revisao=' . $id, true, 303);
                exit;
            case 'salvar':
                $revisao = $rascunhos[$id] ?? null;
                $textoEditado = $campo($_POST, 'texto');
                if (!$revisao) throw new InvalidArgumentException('Este rascunho expirou ou já foi salvo. Comece uma nova sugestão.');
                $salvo = prof_sugestao_alterar('salvar', $usuario, ['original' => $revisao['original'], 'texto' => $textoEditado]);
                unset($_SESSION['sugestoes_revisao'][$id]);
                header('Location: ' . PROF_SUGESTOES_URL . '?retorno=salva#s-' . $salvo, true, 303);
                exit;
            case 'situacao':
            case 'apagar':
                prof_sugestao_alterar($acao, $usuario, $_POST);
                header('Location: ' . PROF_SUGESTOES_URL . '?retorno=' . $acao, true, 303);
                exit;
            default:
                throw new InvalidArgumentException('Ação inválida.');
        }
    } elseif ($id !== '') {
        $revisao = $rascunhos[$id] ?? null;
        if (!$revisao) throw new InvalidArgumentException('Este rascunho expirou ou já foi salvo. Comece uma nova sugestão.');
        $textoEditado = $revisao['texto'];
    }
} catch (InvalidArgumentException $e) {
    http_response_code(422);
    $erro = $e->getMessage();
} catch (Throwable $e) {
    http_response_code(500);
    $erro = 'Não foi possível concluir a operação. Tente novamente.';
}
if (session_status() === PHP_SESSION_ACTIVE) session_write_close();
$itens = [];
if (!$nova && !$revisao) {
    try {
        $itens = array_reverse(prof_sugestoes_ler(), true);
    } catch (RuntimeException $e) {
        http_response_code(500);
        $erro = 'Não foi possível carregar a lista de sugestões.';
    }
}
$h = 'prof_texto';
$retorno = ['salva' => 'Sugestão salva.', 'situacao' => 'Situação atualizada.', 'apagar' => 'Sugestão apagada.'][$campo($_GET, 'retorno')] ?? '';
?>
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>Sugestões para o site · Aula Interativa</title>
  <link rel="icon" href="/icon/favicon.svg?v=20261201-modern" type="image/svg+xml">
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/home.css?v=20261214z">
  <link rel="stylesheet" href="/css/tema-escuro.css?v=20261201-tema">
  <link rel="stylesheet" href="/css/tema.css?v=20261215-tema">
  <link rel="stylesheet" href="/css/uso.css?v=20261214s">
  <link rel="stylesheet" href="/css/aluno.css?v=20261214a3">
  <link rel="stylesheet" href="/css/sugestoes-professor.css?v=20261219b">
  <script src="/js/navigation.js?v=20261215-painel" defer></script>
  <script src="/js/tema.js?v=20261201-tema" defer></script>
  <script src="/js/sugestoes-professor.js?v=20261219a" defer></script>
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
        <a href="/professor/uso.php">Uso do site</a>
        <a href="<?= PROF_SUGESTOES_URL ?>"<?= ($nova || $revisao) ? '' : ' aria-current="page"' ?>>Sugestões</a>
      </nav>
    </div>
  </header>
<main id="conteudo" class="home-container uso-main sugestoes-professor">
  <p class="uso-voltar"><?php if ($nova || $revisao): ?><a href="<?= PROF_SUGESTOES_URL ?>">← Todas as sugestões</a><?php else: ?><a href="/professor/">← Voltar ao painel</a><?php endif; ?></p>
  <h1><?= $revisao ? 'Revisar sugestão' : ($nova ? 'Sugerir mudança no site' : 'Sugestões para o site') ?></h1>
  <?php if ($erro !== ''): ?><p class="turma-aviso turma-aviso-erro" role="alert"><?= $h($erro) ?></p><?php endif; ?>
  <?php if ($retorno !== ''): ?><p class="turma-aviso turma-aviso-ok" role="status"><?= $h($retorno) ?></p><?php endif; ?>
  <?php if ($revisao): ?>
    <?php if (empty($revisao['com_modelo'])): ?><p class="uso-lead">Rascunho montado com o catálogo e as evidências disponíveis no site. Confira os pontos marcados para verificação.</p><?php endif; ?>
    <section class="sugestoes-cartao">
      <details><summary>Pedido original</summary><p class="sugestoes-texto"><?= $h($revisao['original']) ?></p></details>
      <form method="post" action="<?= PROF_SUGESTOES_URL ?>" class="sugestoes-formulario">
        <input type="hidden" name="csrf" value="<?= $h($csrf) ?>">
        <input type="hidden" name="acao" value="salvar">
        <input type="hidden" name="revisao" value="<?= $h($id) ?>">
        <label for="sugestao-texto">Texto da sugestão em Markdown</label>
        <textarea id="sugestao-texto" name="texto" rows="16" maxlength="<?= PROF_SUGESTAO_TAMANHO ?>" required><?= $h("\n" . $textoEditado) ?></textarea>
        <div class="sugestoes-acoes"><button type="submit" class="turma-btn turma-btn-principal">Salvar sugestão</button><a class="turma-btn" href="<?= PROF_SUGESTOES_URL ?>">Voltar à lista</a></div>
      </form>
    </section>
  <?php elseif ($nova): ?>
    <p class="uso-lead">Descreva a mudança, o que você viu e o resultado que espera. Você poderá editar o rascunho antes de salvar.</p>
    <?php if ($aviso !== ''): ?><p class="turma-aviso" role="status"><?= $h($aviso) ?></p><?php endif; ?>
    <section class="sugestoes-cartao">
      <form method="post" action="<?= PROF_SUGESTOES_URL ?>" class="sugestoes-formulario" id="sugestao-montar">
        <input type="hidden" name="csrf" value="<?= $h($csrf) ?>">
        <input type="hidden" name="acao" value="montar">
        <input type="hidden" name="aberta" value="<?= $h($aberta) ?>">
        <input type="hidden" name="estado" value="<?= $h($estado) ?>">
        <label for="sugestao-original">O que você gostaria de mudar?</label>
        <textarea id="sugestao-original" name="original" rows="5" maxlength="2000" required><?= $h("\n" . $original) ?></textarea>
        <label for="sugestao-pagina">Atividade ou página</label>
        <select id="sugestao-pagina" name="pagina"<?= $aviso !== '' ? ' required' : '' ?>>
          <option value=""><?= $aviso !== '' ? 'Escolha no catálogo' : 'Identificar pelo pedido' ?></option>
          <?php foreach (($paginas ?? prof_sugestoes_paginas()) as $url => $entrada): ?>
            <option value="<?= $h($url) ?>"<?= $url === $pagina ? ' selected' : '' ?>><?= $h($entrada['titulo']) ?></option>
          <?php endforeach; ?>
        </select>
        <label id="sugestao-contexto" class="sugestoes-contexto" hidden>
          <input type="checkbox" id="sugestao-usar-estado" checked> Incluir os parâmetros da atividade que estava aberta
        </label>
        <p class="sugestoes-nota">O Aula Assistente pode usar um serviço de IA para montar o rascunho. Evite dados de alunos e informações pessoais.</p>
        <div class="sugestoes-acoes"><button type="submit" class="turma-btn turma-btn-principal">Contextualizar</button><span role="status" id="sugestao-andamento"></span></div>
      </form>
    </section>
  <?php else: ?>
    <p class="uso-lead">Peça uma correção ou uma melhoria em qualquer atividade ou página. O Aula Assistente junta o contexto (o que acontece hoje, uma proposta e como conferir), e você revisa o texto antes de salvar. As sugestões salvas ficam aqui, para copiar e mandar a quem programa.</p>
    <p class="sugestoes-topo"><a class="turma-btn turma-btn-principal sugestoes-nova" href="<?= PROF_SUGESTOES_URL ?>?nova=1">+ Sugerir mudança no site</a></p>
    <?php if (!$itens): ?><p class="uso-vazio">Ainda não há sugestões salvas. Você também pode sugerir pelo botão <strong>Aula Assistente</strong>, no chat de qualquer atividade, em <strong>Sugerir mudança no site</strong>.</p><?php endif; ?>
    <?php foreach ($itens as $itemId => $item): ?>
      <?php
      $criado = (new DateTimeImmutable($item['data']))->setTimezone(new DateTimeZone('America/Fortaleza'));
      $markdown = "# Sugestão para o Aula Interativa\n\n{$item['texto']}\n\n## Pedido original registrado\n\n{$item['original']}";
      ?>
      <article class="sugestoes-cartao" id="s-<?= $h($itemId) ?>">
        <header class="sugestoes-cabeca">
          <span class="sugestoes-situacao" data-situacao="<?= $h($item['situacao']) ?>"><?= $h(PROF_SUGESTOES_SITUACOES[$item['situacao']] ?? 'Nova') ?></span>
          <strong><?= $h($item['autor']) ?></strong>
          <time datetime="<?= $h($item['data']) ?>"><?= $h($criado->format('d/m/Y H:i')) ?></time>
        </header>
        <details><summary>Ver sugestão</summary><p class="sugestoes-texto"><?= $h($item['texto']) ?></p></details>
        <div class="sugestoes-acoes">
          <button type="button" class="turma-btn sugestoes-copiar">Copiar para quem programa</button>
          <span role="status"></span>
        </div>
        <details class="sugestoes-exportar">
          <summary>Ver Markdown</summary>
          <textarea rows="6" readonly aria-label="Sugestão em Markdown"><?= $h("\n" . $markdown) ?></textarea>
        </details>
        <div class="sugestoes-acoes sugestoes-rodape">
          <form method="post" action="<?= PROF_SUGESTOES_URL ?>" class="sugestoes-acoes">
            <input type="hidden" name="csrf" value="<?= $h($csrf) ?>">
            <input type="hidden" name="acao" value="situacao">
            <input type="hidden" name="id" value="<?= $h($itemId) ?>">
            <label for="situacao-<?= $h($itemId) ?>">Situação</label>
            <select id="situacao-<?= $h($itemId) ?>" name="situacao">
              <?php foreach (PROF_SUGESTOES_SITUACOES as $valor => $rotulo): ?>
                <option value="<?= $h($valor) ?>"<?= $valor === $item['situacao'] ? ' selected' : '' ?>><?= $h($rotulo) ?></option>
              <?php endforeach; ?>
            </select>
            <button type="submit" class="turma-btn turma-btn-pequeno">Atualizar</button>
          </form>
          <form method="post" action="<?= PROF_SUGESTOES_URL ?>" class="sugestoes-apagar">
            <input type="hidden" name="csrf" value="<?= $h($csrf) ?>">
            <input type="hidden" name="acao" value="apagar">
            <input type="hidden" name="id" value="<?= $h($itemId) ?>">
            <button type="submit" class="turma-btn turma-btn-pequeno turma-btn-perigo">Apagar</button>
          </form>
        </div>
      </article>
    <?php endforeach; ?>
  <?php endif; ?>
</main>
</body>
</html>
