<?php
// Área do professor: o Aula Assistente sugere os campos do cartão a partir do material.
// Usa as funções de assistente/lib.php só para leitura (os arquivos do assistente são do Codex).
declare(strict_types=1);
require_once __DIR__ . '/lib.php';
// Em teste, nunca usa a chave local nem chama o serviço.
if (getenv('PROF_TESTE_DIR') && !defined('ASSISTENTE_SEM_LOCAL')) define('ASSISTENTE_SEM_LOCAL', true);
require_once PROF_RAIZ . '/assistente/lib.php';

/**
 * Libera o tempo de execução para uma chamada ao modelo: até 'tempo_limite' (90 s) na NVIDIA,
 * mais a mesma espera no serviço de reserva, como em assistente/api.php. Sem isso o PHP corta
 * a resposta aos 30 s e o painel mostra "O servidor não respondeu como esperado".
 */
function prof_tempo_ia(): int
{
    $segundos = 2 * (int) assistente_config()['tempo_limite'] + 15;
    if (function_exists('set_time_limit')) @set_time_limit($segundos);
    return $segundos;
}

const PROF_CAMPOS_SUGESTAO =['disciplina' => '', 'tipo' => '', 'titulo' => '', 'autor' => '', 'resumo' => '', 'topicos' => [], 'relacionados' => []];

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

// ---------- Arte da capa (docs/assistente-capa.md, caminho A) ----------
// O modelo só gera texto: ele devolve um projeto de capa em JSON e o navegador desenha.
// Nada do que o modelo escreve vira HTML; os textos são desenhados num canvas.

/** Desenhos que o navegador sabe fazer (js/professor.js, desenharMotivo). */
const PROF_ARTE_MOTIVOS = [
    'grafico' => 'curva de uma função num plano com eixos (funções, derivadas, limites, otimização)',
    'integral' => 'área sob uma curva com retângulos de Riemann (integrais definidas, somas)',
    'superficie' => 'malha de uma superfície em 3D (funções de duas variáveis, integrais duplas e triplas, quádricas)',
    'curvas_nivel' => 'curvas de nível concêntricas (funções de várias variáveis, gradiente, mapas)',
    'vetores' => 'campo de setas (campos vetoriais, fluxo, rotacional, divergência, integrais de linha)',
    'espiral' => 'curva paramétrica em espiral ou hélice (curvas no espaço, coordenadas polares, movimento)',
    'ondas' => 'ondas sobrepostas (Fourier, equações diferenciais, oscilações, calor, Laplace)',
    'matriz' => 'matriz entre colchetes e vetores-coluna (álgebra linear, sistemas, autovalores)',
    'pontos' => 'sequência de pontos que converge (sequências, séries, aproximações)',
];
const PROF_ARTE_CORES = ['#2a0f3d', '#8117cb']; // roxo do site
const PROF_ARTE_TEXTO = 24000; // caracteres do PDF enviados ao modelo (≈ 6 a 8 mil tokens)

/** Mensagens para o modelo. $entrada: texto (amostra do PDF inteiro), paginas, titulo, disciplina. */
function prof_arte_prompt(array $entrada): array
{
    $motivos = '';
    foreach (PROF_ARTE_MOTIVOS as $nome => $descricao) $motivos .= "  - $nome: $descricao\n";
    $sistema = "Você cria capas para materiais de aula de matemática do site Aula Interativa (ECT/UFRN). "
        . "Leia o material inteiro e projete uma capa que represente o conteúdo principal, não só a primeira página. "
        . "Responda SOMENTE com um objeto JSON, sem texto antes ou depois, com as chaves exatas:\n"
        . "{\"titulo_curto\": \"\", \"subtitulo\": \"\", \"formula\": \"\", \"motivo\": \"\", \"palavras\": []}\n"
        . "A cor da capa é escolhida pelo professor; não sugira cores.\n"
        . "Regras:\n- Escreva em português do Brasil.\n"
        . "- titulo_curto: o assunto central, em até 40 caracteres.\n"
        . "- subtitulo: uma frase curta, até 70 caracteres, sobre o que o material cobre.\n"
        . "- formula: a fórmula ou equação mais representativa do material, até 50 caracteres, escrita em texto comum com símbolos Unicode "
        . "(por exemplo ∫, ∬, ∂, ∇, Σ, √, π, θ, ², ³, ≤, →). Nunca use LaTeX nem barra invertida. Se não houver fórmula central, deixe vazio.\n"
        . "- motivo: o desenho de fundo que melhor combina com o assunto, exatamente um destes nomes:\n$motivos"
        . "- palavras: até 3 palavras-chave curtas do conteúdo.";
    $texto = "Material em PDF" . (!empty($entrada['paginas']) ? ' com ' . (int) $entrada['paginas'] . ' páginas' : '') . ".\n";
    if (!empty($entrada['disciplina'])) $texto .= 'Disciplina: ' . prof_cortar((string) $entrada['disciplina'], 80) . "\n";
    if (!empty($entrada['titulo'])) $texto .= 'Título informado pelo professor: ' . prof_cortar((string) $entrada['titulo'], 120) . "\n";
    $texto .= "\nTexto de todas as páginas (cada página resumida ao seu começo quando o material é longo):\n"
        . prof_cortar((string) ($entrada['texto'] ?? ''), PROF_ARTE_TEXTO) . "\n";
    return [['role' => 'system', 'content' => $sistema], ['role' => 'user', 'content' => $texto]];
}

/** Lê o projeto de capa e aplica os limites; null se não houver um título utilizável. */
function prof_arte_ler(string $resposta): ?array
{
    if (function_exists('assistente_limpar_texto')) $resposta = assistente_limpar_texto($resposta);
    $dados = null;
    if (preg_match('~```(?:json)?\s*(\{.*?\})\s*```~s', $resposta, $m)) $dados = json_decode($m[1], true);
    if (!is_array($dados)) {
        $inicio = strpos($resposta, '{');
        $fim = strrpos($resposta, '}');
        if ($inicio !== false && $fim > $inicio) $dados = json_decode(substr($resposta, $inicio, $fim - $inicio + 1), true);
    }
    if (!is_array($dados)) return null;
    // Texto simples de uma linha: sem caracteres de controle nem < >, espaços normalizados, cortado.
    $limpo = function ($valor, int $max): string {
        if (!is_string($valor)) return '';
        $valor = preg_replace(['/[\x00-\x1f\x7f<>]/u', '/\s+/u'], ['', ' '], $valor) ?? '';
        return trim(prof_cortar(trim($valor), $max));
    };
    $arte = [
        'titulo_curto' => $limpo($dados['titulo_curto'] ?? null, 48),
        'subtitulo' => $limpo($dados['subtitulo'] ?? null, 80),
        'formula' => $limpo($dados['formula'] ?? null, 60),
        'motivo' => is_string($dados['motivo'] ?? null) && isset(PROF_ARTE_MOTIVOS[$dados['motivo']]) ? $dados['motivo'] : 'grafico',
        'cores' => PROF_ARTE_CORES,
        'palavras' => [],
    ];
    if ($arte['titulo_curto'] === '') return null;
    if (str_contains($arte['formula'], '\\')) $arte['formula'] = ''; // LaTeX sairia ilegível no desenho
    $cores = is_array($dados['cores'] ?? null) ? array_values($dados['cores']) : [];
    if (count($cores) >= 2 && is_string($cores[0]) && is_string($cores[1])
        && preg_match('/^#[0-9a-f]{6}$/i', $cores[0]) && preg_match('/^#[0-9a-f]{6}$/i', $cores[1])) {
        $arte['cores'] = [strtolower($cores[0]), strtolower($cores[1])];
    }
    foreach (is_array($dados['palavras'] ?? null) ? $dados['palavras'] : [] as $p) {
        $p = $limpo($p, 24);
        if ($p !== '' && count($arte['palavras']) < 3) $arte['palavras'][] = $p;
    }
    return $arte;
}

/**
 * Pedido da arte. O Nemotron raciocina antes de responder, e o raciocínio gasta o mesmo limite de tokens:
 * com o PDF inteiro no pedido, ele podia gastar tudo pensando e não escrever o projeto (16/12/2026).
 * Por isso pede raciocínio desligado e dá mais folga de tokens que o chat.
 */
function prof_arte_corpo(array $mensagens): array
{
    $config = assistente_config();
    return [
        'model' => $config['modelo'],
        'messages' => $mensagens,
        'max_tokens' => max(8192, (int) $config['max_tokens']),
        'temperature' => 0.4,
        'chat_template_kwargs' => ['enable_thinking' => false],
    ];
}

/**
 * Lê a resposta do serviço: [projeto ou null, motivo da falha ('' se deu certo)].
 * Aproveita o projeto mesmo quando ele vem no campo de raciocínio.
 */
function prof_arte_resposta(array $dados): array
{
    $mensagem = $dados['choices'][0]['message'] ?? [];
    $fim = $dados['choices'][0]['finish_reason'] ?? '';
    foreach (['content', 'reasoning_content', 'reasoning'] as $campo) {
        $texto = is_array($mensagem) && is_string($mensagem[$campo] ?? null) ? $mensagem[$campo] : '';
        if ($texto !== '' && ($arte = prof_arte_ler($texto)) !== null) return [$arte, ''];
    }
    return [null, $fim === 'length'
        ? 'O Aula Assistente gastou todo o limite de texto antes de terminar a arte.'
        : 'O Aula Assistente respondeu, mas sem um projeto de capa que desse para usar.'];
}

/**
 * Pede o projeto de capa ao modelo: ['arte' => projeto ou null, 'motivo' => por que falhou].
 * $chat existe para os testes; o padrão é assistente_chat (NVIDIA, com o serviço de reserva).
 */
function prof_arte(array $entrada, ?callable $chat = null): array
{
    $chat ??= 'assistente_chat';
    $corpo = prof_arte_corpo(prof_arte_prompt($entrada));
    try {
        try {
            [$dados] = $chat($corpo);
        } catch (RuntimeException $e) {
            // Serviço que não conhece o pedido de raciocínio desligado: tenta de novo sem ele.
            if ($e->getCode() !== 400) throw $e;
            unset($corpo['chat_template_kwargs']);
            [$dados] = $chat($corpo);
        }
        [$arte, $motivo] = prof_arte_resposta(is_array($dados) ? $dados : []);
    } catch (Throwable $e) {
        // A mensagem nunca traz a chave: ela só vai no cabeçalho do pedido.
        [$arte, $motivo] = [null, prof_cortar(trim($e->getMessage()), 300)];
    }
    if ($arte === null) error_log('Aula Interativa, arte da capa: ' . $motivo);
    return ['arte' => $arte, 'motivo' => $motivo];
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
