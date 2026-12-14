<?php
declare(strict_types=1);

require __DIR__ . '/lib.php';

$atividade = $_GET['atividade'] ?? ASSISTENTE_GERAL;
if (!is_string($atividade) || !assistente_atividade_valida($atividade)) {
    $atividade = ASSISTENTE_GERAL;
}
$geral = $atividade === ASSISTENTE_GERAL;
$titulo = $geral ? 'Aula Interativa' : assistente_pagina($atividade)['titulo'];
$voltar = $geral ? '/' : '/' . rawurlencode($atividade) . '/';
$escapar = static fn(string $valor): string => htmlspecialchars($valor, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
?>
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Aula Assistente · <?= $escapar($titulo) ?></title>
  <link rel="icon" href="/icon/favicon.svg" type="image/svg+xml">
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/tema.css">
  <link rel="stylesheet" href="/css/assistente.css?v=20261214d">
  <script src="/js/tema.js" defer></script>
  <script src="/js/assistente.js?v=20261214c" data-modo="pagina"
    data-atividade="<?= $escapar($atividade) ?>"
    data-titulo-pagina="<?= $escapar($titulo) ?>"
    data-voltar="<?= $escapar($voltar) ?>" defer></script>
</head>
<body class="assistente-pagina">
  <main aria-label="Aula Assistente">
    <noscript>Ative o JavaScript para usar o Aula Assistente.</noscript>
  </main>
</body>
</html>
