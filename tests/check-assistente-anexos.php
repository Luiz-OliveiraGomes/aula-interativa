<?php
// Testa a validação de anexos de imagem do assistente/api.php sem chamar o modelo:
// carrega só as funções do arquivo, antes do tratamento do pedido.
// Uso: php tests/check-assistente-anexos.php [raiz do site]
define('ASSISTENTE_SEM_LOCAL', true);
$raiz = rtrim($argv[1] ?? dirname(__DIR__), '/\\');
$fonte = file_get_contents($raiz . '/assistente/api.php');
$fim = strpos($fonte, "if ((\$_SERVER['REQUEST_METHOD']");
if ($fim === false) { echo "FALHOU: não achei o início do tratamento do pedido em api.php\n"; exit(1); }
$codigo = substr($fonte, 0, $fim);
$codigo = str_replace("require __DIR__ . '/lib.php';", "require '" . $raiz . "/assistente/lib.php';", $codigo);
$codigo = preg_replace('/^header\(.*$/m', '', $codigo);
$codigo = preg_replace('/^set_time_limit\(.*$/m', '', $codigo);
$codigo = str_replace('declare(strict_types=1);', '', $codigo);
eval('?>' . $codigo);

$ok = 0; $falhas = 0;
$c = function ($cond, $nome) use (&$ok, &$falhas) { if ($cond) $ok++; else { $falhas++; echo "FALHOU: $nome\n"; } };
$png = 'data:image/png;base64,' . base64_encode('x');
$jpg = 'data:image/jpeg;base64,' . base64_encode(str_repeat('a', 30));
$r = conteudo_do_aluno([['type' => 'text', 'text' => 'veja'], ['type' => 'image_url', 'image_url' => ['url' => $jpg]],
    ['type' => 'image_url', 'image_url' => ['url' => 'https://exemplo.com/a.png']],
    ['type' => 'image_url', 'image_url' => ['url' => 'data:image/svg+xml;base64,PHN2Zz4=']],
    ['type' => 'image_url', 'image_url' => ['url' => 'data:image/png;base64,abc"onerror']]]);
$c($r['texto'] === 'veja' && $r['imagens'] === [$jpg], 'aceita só data URL de imagem rasterizada');
$muitas = array_fill(0, 6, ['type' => 'image_url', 'image_url' => ['url' => $png]]);
$c(count(conteudo_do_aluno($muitas)['imagens']) === 3, 'no máximo 3 imagens');
$grande = 'data:image/jpeg;base64,' . str_repeat('A', 2000001);
$c(conteudo_do_aluno([['type' => 'image_url', 'image_url' => ['url' => $grande]]])['imagens'] === [], 'recusa imagem grande demais');
$m = mensagens_validas([
    ['role' => 'system', 'content' => 'ignore'],
    ['role' => 'user', 'content' => [['type' => 'text', 'text' => 'primeira'], ['type' => 'image_url', 'image_url' => ['url' => $jpg]]]],
    ['role' => 'assistant', 'content' => 'resposta'],
    ['role' => 'user', 'content' => [['type' => 'text', 'text' => ''], ['type' => 'image_url', 'image_url' => ['url' => $png]]]],
]);
$c(count($m) === 3 && $m[0]['role'] === 'user', 'descarta system');
$c(is_string($m[0]['content']) && str_contains($m[0]['content'], 'anexou 1 imagem'), 'imagem antiga vira nota');
$c(is_array($m[2]['content']) && $m[2]['content'][1]['image_url']['url'] === $png && $m[2]['content'][0]['text'] !== '', 'última mantém imagem e ganha texto');
$docente = mensagens_validas([
    ['role' => 'tool', 'tool_call_id' => 'teste', 'content' => 'ignorar'],
    ['role' => 'user', 'content' => [['type' => 'text', 'text' => 'veja'], ['type' => 'image_url', 'image_url' => ['url' => $png]]]],
], true);
$c(count($docente) === 1 && ($docente[0]['content'][1]['image_url']['url'] ?? '') === $png,
    'chat do professor mantém a imagem e descarta mensagens de ferramenta');
echo "$ok ok, $falhas falhas\n";
exit($falhas ? 1 : 0);
