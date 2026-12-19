<?php
// Catálogo original (materiais.json) com as edições feitas na área do professor por cima,
// mais os materiais publicados por lá, que nunca substituem ids do catálogo original.
require_once __DIR__ . '/../../professor/lib.php';
$catalogo = prof_site_publico();
$catalogo += prof_catalogo_publico();
$id = $_GET['id'] ?? '';
$material = is_string($id) ? ($catalogo[$id] ?? null) : null;
if (!$material) {
    http_response_code(404);
}

function texto($valor) {
    return htmlspecialchars($valor, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

$titulo = $material['titulo'] ?? 'Material não encontrado';
$secao = $material['secao'] ?? 'calculo-1';
if ($id === '030-edo-lineares-de-primeira-ordem' && $secao === 'calculo-1' && ($_GET['origem'] ?? '') === 'edt') {
    $secao = 'edt';
}
?>
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= texto($titulo) ?> · Aula Interativa</title>
  <link rel="icon" href="../../icon/favicon.svg?v=20261201-modern" type="image/svg+xml">
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/home.css?v=20261214z">
  <link rel="stylesheet" href="../../css/materiais.css?v=20261214-prof">
  <link rel="stylesheet" href="../../css/tema-escuro.css?v=20261201-tema">
  <link rel="stylesheet" href="../../css/tema.css?v=20261215-tema">
  <link rel="stylesheet" href="../../css/movimento.css?v=20261204-cabecalho2">
  <link rel="stylesheet" href="../../css/artigos.css?v=20261215-sem-imagem">
  <link rel="stylesheet" href="/css/ajuda.css?v=20261214z">
  <script src="/js/ajuda-dados.js" defer></script>
  <script src="/js/ajuda-interface.js?v=20261214z" defer></script>
  <script src="/js/ajuda.js?v=20261214z" defer></script>
  <script src="../../js/navigation.js?v=20261215-painel" defer></script>
  <script src="../../js/tema.js?v=20261201-tema" defer></script>
  <script src="../../js/movimento.js?v=20261215-transicao3" defer></script>
<link rel="stylesheet" href="/css/assistente.css?v=20261215-ditado-barra">
<?php $calculoAvancado = in_array($material['disciplina'] ?? '', ['Cálculo II', 'Cálculo III'], true) || in_array($secao, ['provas-calculo-3', 'sem-2024-2', 'sem-2025-2'], true); ?>
<?php if ($calculoAvancado): ?>
<link rel="stylesheet" href="/css/cabin-calculo.css?v=20261213">
<?php endif; ?>
<link rel="stylesheet" href="/css/leitura.css?v=20261213c">
</head>
<body class="materials-page"<?= $calculoAvancado ? ' data-fonte="cabin"' : '' ?>>
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <header class="home-header">
    <div class="home-container header-inner">
      <a class="home-brand" href="../../"><span class="brand-orbit" aria-hidden="true"></span>Aula Interativa</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="home-navigation" aria-label="Abrir menu"><span></span><span></span><span></span></button>
      <nav id="home-navigation" aria-label="Navegação principal" data-menu-agrupado>
        <a href="../../sobre-o-projeto/">Sobre</a>
        <details class="previa-menu-grupo">
          <summary>Disciplinas</summary>
          <div>
            <a href="../../index.php#calculo-1">Cálculo I</a>
            <a href="../../index.php#calculo">Cálculo II e III</a>
            <a href="../../index.php#edt">EDT</a>
            <a href="../../index.php#algebra-linear">Álgebra Linear</a>
          </div>
        </details>
        <details class="previa-menu-grupo">
          <summary>Materiais</summary>
          <div>
            <a href="../">Materiais de estudo</a>
            <a href="../#provas">Provas e gabaritos</a>
            <a href="../../listas/">Listas resolvidas</a>
          </div>
        </details>
        <a href="../../index.php#contato">Contato</a>
        <a class="button button-small" href="../../index.php#atividades">Explorar atividades</a>
      </nav>
    </div>
  </header>

  <main id="conteudo" class="mat-main mat-documento">
    <a class="mat-artigo-voltar" href="../#<?= texto($secao) ?>"><span aria-hidden="true">←</span> Voltar a Materiais</a>
    <?php if ($material): ?>
      <p class="mat-artigo-tema"><?= texto($material['disciplina']) ?> · <?= texto($material['tipo']) ?></p>
    <?php endif; ?>
    <h1><?= texto($titulo) ?></h1>
    <?php if ($material): ?>
      <div class="mat-doc-creditos">
        <?php if ($material['autor']): ?><p><strong><?= texto($material['autor']) ?></strong></p><?php endif; ?>
        <?php if ($material['metadados']): ?><p><?= texto($material['metadados']) ?></p><?php endif; ?>
      </div>
      <?php if ($material['resumo']): ?><p class="mat-lead"><?= texto($material['resumo']) ?></p><?php endif; ?>
      <?php if ($material['topicos']): ?>
        <ul class="mat-topicos mat-doc-topicos" aria-label="Tópicos do material">
          <?php foreach ($material['topicos'] as $topico): ?><li><?= texto($topico) ?></li><?php endforeach; ?>
        </ul>
      <?php endif; ?>

      <?php if (!empty($material['acoes'])): ?>
        <div class="mat-actions mat-doc-atalhos">
          <?php foreach ($material['acoes'] as $acao): ?>
            <a class="mat-btn" href="../<?= texto($acao['url']) ?>"><?= texto($acao['rotulo']) ?> <span aria-hidden="true">→</span></a>
          <?php endforeach; ?>
        </div>
      <?php endif; ?>

      <?php foreach ($material['arquivos'] as $posicao => $arquivo): ?>
        <?php
        $formato = $arquivo['formato'];
        $externo = $formato === 'link';
        $url = $externo ? (prof_link_video((string) $arquivo['url'])['url'] ?? '') : '../' . $arquivo['url'];
        $incorporar = $externo ? prof_incorporar_seguro((string) ($arquivo['incorporar'] ?? '')) : null;
        $rotulo = $arquivo['rotulo'];
        $arquivoTitulo = 'arquivo-' . $posicao;
        $tipoArquivo = ['pdf' => 'PDF', 'video' => 'vídeo', 'audio' => 'áudio', 'link' => 'vídeo'][$formato] ?? 'imagem';
        ?>
        <?php if ($posicao > 0): ?>
          <details class="mat-artigo-conta mat-doc-arquivo-extra">
            <summary>Ver <?= texto(strtolower($rotulo)) ?></summary>
        <?php endif; ?>
        <section class="mat-doc-leitor" aria-labelledby="<?= texto($arquivoTitulo) ?>">
          <div class="mat-doc-leitor-topo">
            <div>
              <h2 id="<?= texto($arquivoTitulo) ?>"><?= texto($rotulo) ?></h2>
              <?php if (!empty($arquivo['metadados'])): ?><p class="mat-meta"><?= texto($arquivo['metadados']) ?></p><?php endif; ?>
            </div>
            <div class="mat-actions">
              <?php if ($externo): ?>
                <?php if ($url !== ''): ?><a class="mat-btn" href="<?= texto($url) ?>" target="_blank" rel="noopener">Abrir o vídeo no site original <span aria-hidden="true">↗</span></a><?php endif; ?>
              <?php else: ?>
              <a class="mat-btn" href="<?= texto($url) ?>" target="_blank" rel="noopener">Abrir <?= texto($tipoArquivo) ?> <span aria-hidden="true">↗</span></a>
              <a class="mat-btn mat-btn-ghost" href="<?= texto($url) ?>" download>Baixar <?= texto($tipoArquivo) ?> <span aria-hidden="true">↓</span></a>
              <?php endif; ?>
            </div>
          </div>
          <?php if ($formato === 'pdf'): ?>
            <iframe src="<?= texto($url) ?>" title="<?= texto($rotulo . ' de ' . $titulo) ?>" loading="lazy"></iframe>
          <?php elseif ($formato === 'video'): ?>
            <video controls preload="metadata" src="<?= texto($url) ?>"<?php if (!empty($material['capa'])): ?> poster="../<?= texto($material['capa']) ?>"<?php endif; ?> class="mat-doc-midia"><p>Este navegador não toca o vídeo. Use o botão Baixar vídeo.</p></video>
          <?php elseif ($formato === 'audio'): ?>
            <audio controls preload="metadata" src="<?= texto($url) ?>" class="mat-doc-midia"><p>Este navegador não toca o áudio. Use o botão Baixar áudio.</p></audio>
          <?php elseif ($externo): ?>
            <?php if ($incorporar): ?>
              <div class="mat-doc-video"><iframe src="<?= texto($incorporar) ?>" title="<?= texto($rotulo . ' de ' . $titulo) ?>" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
            <?php else: ?>
              <p class="mat-meta">Este vídeo não pode ser mostrado aqui.</p>
            <?php endif; ?>
          <?php else: ?>
            <img class="mat-doc-imagem" src="<?= texto($url) ?>" alt="<?= texto($arquivo['alternativo']) ?>" loading="lazy">
          <?php endif; ?>
        </section>
        <?php if ($posicao > 0): ?></details><?php endif; ?>
      <?php endforeach; ?>

      <?php if ($material['relacionados']): ?>
        <section class="mat-doc-relacionados" aria-labelledby="relacionados-titulo">
          <h2 id="relacionados-titulo">Atividades e quizzes relacionados</h2>
          <ul>
            <?php foreach ($material['relacionados'] as $grupo): ?>
            <li>
              <?php foreach ($grupo as $ordem => $link): ?>
                <?php if ($ordem > 0): ?> · <?php endif; ?>
                <?php if (strtolower($link['rotulo']) === 'quiz'): ?>
                  <a href="../<?= texto($link['url']) ?>" aria-label="Quiz de <?= texto($grupo[0]['rotulo']) ?>">Quiz <span aria-hidden="true">→</span></a>
                <?php else: ?>
                  <a href="../<?= texto($link['url']) ?>"><?= texto($link['rotulo']) ?> <span aria-hidden="true">→</span></a>
                <?php endif; ?>
              <?php endforeach; ?>
            </li>
            <?php endforeach; ?>
          </ul>
        </section>
      <?php endif; ?>
    <?php else: ?>
      <p class="mat-lead">O material deste endereço não está no catálogo. Volte a Materiais para escolher outro arquivo.</p>
    <?php endif; ?>
  </main>
  <footer class="mat-footer">Aula Interativa · ECT/UFRN</footer>
<script src="/js/assistente.js?v=20261215-ditado-barra" data-atividade="site" data-modo="flutuante" defer></script>
</body>
</html>
