<?php
// Materiais publicados pelos professores e edições dos materiais do site, só com os campos públicos
// (sem contas). Lido por js/materiais-professor.js na página de Materiais.
declare(strict_types=1);
require __DIR__ . '/../../professor/lib.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=60');
header('X-Content-Type-Options: nosniff');
echo json_encode(['materiais' => array_values(prof_catalogo_publico()), 'ajustes' => (object) prof_ajustes_publicos()], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
