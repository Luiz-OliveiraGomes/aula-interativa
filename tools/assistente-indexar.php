<?php
// Gera os vetores da busca semântica do assistente.
// Uso: php tools/assistente-indexar.php calc1-derivada   (acervo de uma atividade)
//      php tools/assistente-indexar.php materiais        (todos os assistente/materiais/*.json)
//      php tools/assistente-indexar.php material-<id>    (um único material)
// Precisa da chave (assistente/config.local.php ou variável de ambiente). Rode de novo sempre
// que o acervo ou um material mudar: o índice antigo é ignorado quando o texto dos itens não confere.
// A busca só fica híbrida quando todas as partes que uma página alcança têm índice válido.
declare(strict_types=1);
require __DIR__ . '/../assistente/lib.php';

$alvo = $argv[1] ?? '';
if (!assistente_tem_chave()) {
    fwrite(STDERR, "A chave do serviço de IA não está configurada (veja assistente/config.local.example.php).\n");
    exit(1);
}
$partes = [];
if ($alvo === 'materiais') {
    foreach (assistente_materiais() as $id => $m) $partes["material-$id"] = $m['itens'];
} elseif (assistente_tem_acervo($alvo)) {
    $partes[$alvo] = assistente_acervo($alvo)['itens'];
} elseif (str_starts_with($alvo, 'material-') && isset(assistente_materiais()[substr($alvo, 9)])) {
    $partes[$alvo] = assistente_materiais()[substr($alvo, 9)]['itens'];
} else {
    fwrite(STDERR, "Informe uma atividade com acervo, \"materiais\" ou \"material-<id>\".\n");
    exit(1);
}

foreach ($partes as $nome => $itens) {
    $vetores = [];
    foreach (array_chunk($itens, 16) as $lote) {
        $emb = assistente_embeddings(array_map('assistente_texto_item', $lote), 'passage');
        foreach ($lote as $i => $item) $vetores[$item['id']] = array_map(fn($v) => round($v, 6), $emb[$i]);
    }
    $arquivo = assistente_arquivo_indice($nome);
    if (!is_dir(dirname($arquivo))) mkdir(dirname($arquivo), 0775, true);
    file_put_contents($arquivo, json_encode([
        'modelo' => assistente_config()['modelo_embeddings'],
        'assinatura' => assistente_assinatura($itens),
        'criado' => date('c'),
        'vetores' => $vetores,
    ]));
    echo count($vetores) . " itens indexados em $arquivo\n";
}
