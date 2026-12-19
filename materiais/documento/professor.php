<?php
// Materiais publicados pelos professores e edições dos materiais do site, só com os campos públicos
// (sem contas). Lido por js/materiais-professor.js na página de Materiais.
declare(strict_types=1);
require __DIR__ . '/../../professor/lib.php';

header('Content-Type: application/json; charset=utf-8');
// Sem cache: o professor salva no painel e já vê a edição ao abrir Materiais (antes levava até 60 s).
header('Cache-Control: no-cache');
header('X-Content-Type-Options: nosniff');
$t = prof_taxonomia();
$ajustes = prof_ajustes_publicos();
$classificacoes = [];
foreach (prof_site_originais() as $id => $original) {
    $c = prof_classificar(prof_site_aplicar($original, $ajustes[$id] ?? null), $t);
    $c['mover'] = $c['secao'] !== prof_secao_principal($original['secao'] ?? '');
    $classificacoes[$id] = $c;
}
$secoes = [];
foreach ($t['secoes'] as $secao) {
    $secao['renomeada'] = $secao['nome'] !== (PROF_SECOES_INICIAIS[$secao['id']] ?? '');
    $secoes[] = $secao;
}
echo json_encode(['materiais' => array_values(prof_catalogo_publico()), 'ajustes' => (object) $ajustes,
    'classificacoes' => (object) $classificacoes, 'secoes' => $secoes, 'disciplinas' => array_values($t['disciplinas'])],
    JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG);
