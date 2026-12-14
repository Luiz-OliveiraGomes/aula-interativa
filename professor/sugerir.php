<?php
// Área do professor: o Aula Assistente sugere os campos do cartão a partir do material.
// Usa as funções de assistente/lib.php só para leitura (os arquivos do assistente são do Codex).
declare(strict_types=1);
require_once __DIR__ . '/lib.php';
// Em teste, nunca usa a chave local nem chama o serviço.
if (getenv('PROF_TESTE_DIR') && !defined('ASSISTENTE_SEM_LOCAL')) define('ASSISTENTE_SEM_LOCAL', true);
require_once PROF_RAIZ . '/assistente/lib.php';

const PROF_CAMPOS_SUGESTAO = ['disciplina' => '', 'tipo' => '', 'titulo' => '', 'autor' => '', 'resumo' => '', 'topicos' => [], 'relacionados' => []];

function prof_cortar(string $texto, int $max): string
{
    return preg_match('/^.{0,' . $max . '}/su', $texto, $m) ? $m[0] : '';
}

/** Atividades do site (pasta e título), lidas dos cartões da página inicial. */
function prof_atividades_site(): array
{
    static $lista = null;
    if ($lista !== null) return $lista;
    $html = (string) @file_get_contents(PROF_RAIZ . '/index.php');
    // Cartões em HTML pronto (<a href="pasta/">…<h3>Título</h3>) ou numa lista PHP (['pasta/', 'imagem', 'Título', …]).
    preg_match_all('~<a[^>]+href="(?:\./)?([a-z0-9][a-z0-9-]+)/"[^>]*>[\s\S]{0,400}?<h3[^>]*>([^<]+)</h3>~', $html, $html_m, PREG_SET_ORDER);
    preg_match_all("~\[\s*'([a-z0-9][a-z0-9-]+)/'\s*,\s*'[^']*'\s*,\s*'([^']+)'~", $html, $php_m, PREG_SET_ORDER);
    $m = array_merge($html_m, $php_m);
    $lista = [];
    foreach ($m as [, $slug, $titulo]) {
        if (!isset($lista[$slug]) && is_dir(PROF_RAIZ . "/$slug")) $lista[$slug] = ['slug' => $slug, 'titulo' => html_entity_decode(trim($titulo), ENT_QUOTES, 'UTF-8')];
    }
    return $lista = array_values($lista);
}

/** Mensagens para assistente_chat. $entrada: texto, imagens, nota, nome_arquivo, link (titulo, autor, servico). */
function prof_sugestao_prompt(array $entrada, array $contexto): array
{
    $disciplinas = implode(', ', array_keys(prof_disciplinas()));
    $tipos = implode(', ', prof_tipos());
    $sistema = "Você ajuda professores a catalogar materiais de aula no site Aula Interativa (ECT/UFRN). "
        . "Leia o material enviado e responda SOMENTE com um objeto JSON, sem texto antes ou depois, com as chaves exatas: "
        . "{\"disciplina\": \"\", \"tipo\": \"\", \"titulo\": \"\", \"autor\": \"\", \"resumo\": \"\", \"topicos\": [], \"relacionados\": []}.\n"
        . "Regras:\n- Escreva em português do Brasil.\n"
        . "- disciplina: uma destas, exatamente como está escrita: $disciplinas. Se não der para saber, deixe vazio.\n"
        . "- tipo: um destes: $tipos.\n"
        . "- titulo: curto e claro, até 80 caracteres, como o assunto aparece no material.\n"
        . "- autor: só se o nome do professor aparecer no material; senão, deixe vazio.\n"
        . "- resumo: uma ou duas frases, até 300 caracteres, dizendo o que o material cobre. Não invente conteúdo que não está no material.\n"
        . "- topicos: de 3 a 6 tópicos curtos tratados no material.\n"
        . "- relacionados: até 3 pastas (slug) de atividades do site, da lista dada, que tratam do mesmo assunto. Use só pastas da lista.";

    $partes = [];
    $texto = "Material enviado pelo professor.\n";
    if (!empty($entrada['nome_arquivo'])) $texto .= "Nome do arquivo: " . prof_cortar((string) $entrada['nome_arquivo'], 200) . "\n";
    if (!empty($entrada['link'])) {
        $l = $entrada['link'];
        $texto .= "Vídeo em link (" . ($l['servico'] ?? '') . ")" . (!empty($l['titulo']) ? ", título: {$l['titulo']}" : '') . (!empty($l['autor']) ? ", canal/autor: {$l['autor']}" : '') . "\n";
    }
    if (!empty($entrada['nota'])) $texto .= "O professor descreveu assim: " . prof_cortar((string) $entrada['nota'], 500) . "\n";
    if (!empty($entrada['texto'])) $texto .= "\nTexto das primeiras páginas:\n" . prof_cortar((string) $entrada['texto'], 8000) . "\n";
    if (!empty($contexto['trechos'])) {
        $texto .= "\nItens parecidos que já estão no acervo do site (para alinhar disciplina e tópicos):\n";
        foreach ($contexto['trechos'] as $t) $texto .= "- {$t['titulo']} (" . ($t['disciplina'] ?? '') . (!empty($t['assunto']) ? "; {$t['assunto']}" : '') . ")\n";
    }
    if (!empty($contexto['atividades'])) {
        $texto .= "\nAtividades do site (pasta: título):\n";
        foreach ($contexto['atividades'] as $a) $texto .= "- {$a['slug']}: {$a['titulo']}\n";
    }
    $partes[] = ['type' => 'text', 'text' => $texto];
    foreach (array_slice($entrada['imagens'] ?? [], 0, 3) as $url) {
        $partes[] = ['type' => 'image_url', 'image_url' => ['url' => $url]];
    }
    return [['role' => 'system', 'content' => $sistema], ['role' => 'user', 'content' => $partes]];
}

/** Lê o primeiro objeto JSON da resposta do modelo e aplica os limites de publicar. */
function prof_sugestao_ler(string $resposta, array $atividades = []): array
{
    if (function_exists('assistente_limpar_texto')) $resposta = assistente_limpar_texto($resposta);
    $dados = null;
    if (preg_match('~```(?:json)?\s*(\{.*?\})\s*```~s', $resposta, $m)) $dados = json_decode($m[1], true);
    if (!is_array($dados)) {
        $inicio = strpos($resposta, '{');
        $fim = strrpos($resposta, '}');
        if ($inicio !== false && $fim > $inicio) $dados = json_decode(substr($resposta, $inicio, $fim - $inicio + 1), true);
    }
    if (!is_array($dados)) return PROF_CAMPOS_SUGESTAO;
    $texto = fn($c, $max) => is_string($dados[$c] ?? null) ? prof_cortar(trim($dados[$c]), $max) : '';
    $s = PROF_CAMPOS_SUGESTAO;
    $s['disciplina'] = isset(prof_disciplinas()[$texto('disciplina', 80)]) ? $texto('disciplina', 80) : '';
    $s['tipo'] = in_array($texto('tipo', 40), prof_tipos(), true) ? $texto('tipo', 40) : '';
    $s['titulo'] = $texto('titulo', 120);
    $s['autor'] = $texto('autor', 120);
    $s['resumo'] = $texto('resumo', 300);
    foreach (is_array($dados['topicos'] ?? null) ? $dados['topicos'] : [] as $t) {
        if (is_string($t) && trim($t) !== '' && count($s['topicos']) < 6) $s['topicos'][] = prof_cortar(trim($t), 60);
    }
    $porSlug = array_column($atividades, null, 'slug');
    foreach (is_array($dados['relacionados'] ?? null) ? $dados['relacionados'] : [] as $slug) {
        $slug = is_string($slug) ? trim($slug, " /") : '';
        if (isset($porSlug[$slug]) && count($s['relacionados']) < 3) {
            $s['relacionados'][] = [['rotulo' => $porSlug[$slug]['titulo'], 'url' => "../$slug/"]];
        }
    }
    return $s;
}

/** Baixa um recurso externo pequeno (até $max bytes); null se falhar. */
function prof_baixar(string $url, int $max): ?string
{
    $contexto = stream_context_create(['http' => ['timeout' => 8, 'follow_location' => 1, 'max_redirects' => 3, 'ignore_errors' => false, 'header' => "User-Agent: AulaInterativa/1.0\r\n"]]);
    $f = @fopen($url, 'rb', false, $contexto);
    if (!$f) return null;
    $dados = stream_get_contents($f, $max + 1);
    fclose($f);
    return ($dados === false || strlen($dados) > $max) ? null : $dados;
}

/** Título, autor e miniatura de um vídeo em link (oEmbed do YouTube e do Vimeo). */
function prof_link_dados(array $link): array
{
    $vazio = ['titulo' => '', 'autor' => '', 'miniatura' => ''];
    $oembed = match ($link['servico'] ?? '') {
        'youtube' => 'https://www.youtube.com/oembed?format=json&url=' . rawurlencode($link['url']),
        'vimeo' => 'https://vimeo.com/api/oembed.json?url=' . rawurlencode($link['url']),
        default => null,
    };
    if ($oembed === null) return $vazio;
    $dados = json_decode((string) prof_baixar($oembed, 200000), true);
    $miniatura = $link['servico'] === 'youtube' ? "https://img.youtube.com/vi/{$link['id']}/hqdefault.jpg" : (string) ($dados['thumbnail_url'] ?? '');
    return [
        'titulo' => is_string($dados['title'] ?? null) ? prof_cortar($dados['title'], 200) : '',
        'autor' => is_string($dados['author_name'] ?? null) ? prof_cortar($dados['author_name'], 120) : '',
        'miniatura' => preg_match('~^https://(?:img\.youtube\.com|i\.ytimg\.com|i\.vimeocdn\.com)/~', $miniatura) ? $miniatura : '',
    ];
}

/** Pede ao modelo as sugestões do cartão; null se o serviço falhar ou a resposta vier vazia. */
function prof_sugerir(array $entrada): ?array
{
    $consulta = trim(($entrada['texto'] ?? '') . ' ' . ($entrada['nota'] ?? '') . ' ' . ($entrada['link']['titulo'] ?? '') . ' ' . ($entrada['nome_arquivo'] ?? ''));
    $trechos = [];
    try {
        if ($consulta !== '') [$trechos] = assistente_buscar('site', prof_cortar($consulta, 1500), 3);
    } catch (Throwable $e) {
        $trechos = [];
    }
    $config = assistente_config();
    try {
        [$dados] = assistente_chat([
            'model' => $config['modelo'],
            'messages' => prof_sugestao_prompt($entrada, ['trechos' => $trechos, 'atividades' => prof_atividades_site()]),
            'max_tokens' => (int) $config['max_tokens'],
            'temperature' => 0.2,
        ]);
    } catch (Throwable $e) {
        return null;
    }
    $sugestao = prof_sugestao_ler((string) ($dados['choices'][0]['message']['content'] ?? ''), prof_atividades_site());
    return $sugestao === PROF_CAMPOS_SUGESTAO ? null : $sugestao;
}
