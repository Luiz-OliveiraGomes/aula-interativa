<?php
// Endpoint do assistente (protótipo).
// POST JSON { acao: 'conversar', atividade, mensagens: [...], estado: [{rotulo, valor}] }
//   -> { mensagem: {role, content, tool_calls?}, fontes: [...], busca, modo }
// POST JSON { acao: 'buscar', atividade, consulta } -> { trechos: [...], fontes: [...], busca }
// A chave do serviço de IA fica só neste servidor (config.local.php ou variável de ambiente).
declare(strict_types=1);
require __DIR__ . '/lib.php';
require_once __DIR__ . '/quiz-integridade.php';

// O PHP corta em 30 s por padrão, e o modelo, quando raciocina para resolver um exercício,
// passa disso. O limite cobre até três esperas pelo serviço (principal, reserva e nova
// tentativa sem ferramentas), cada uma limitada por 'tempo_limite'.
set_time_limit(3 * (int) assistente_config()['tempo_limite'] + 15);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function responder(array $dados, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function texto_limitado($valor, int $max): string
{
    if (!is_string($valor) || !preg_match('//u', $valor)) return ''; // só texto UTF-8 válido
    return assistente_cortar(trim($valor), $max);
}

const MAX_IMAGENS = 3;
const MAX_IMAGEM_CHARS = 2000000; // cerca de 1,5 MB de imagem em base64

// Mensagem do aluno: texto simples ou lista com texto e imagens (formato da API da OpenAI).
// Devolve ['texto' => string, 'imagens' => [data URLs válidos]].
function conteudo_do_aluno($conteudo): array
{
    if (is_string($conteudo)) return ['texto' => texto_limitado($conteudo, 2000), 'imagens' => []];
    $textos = [];
    $imagens = [];
    foreach (is_array($conteudo) ? array_slice($conteudo, 0, 8) : [] as $parte) {
        if (!is_array($parte)) continue;
        if (($parte['type'] ?? '') === 'text') $textos[] = texto_limitado($parte['text'] ?? '', 2000);
        if (($parte['type'] ?? '') === 'image_url' && count($imagens) < MAX_IMAGENS) {
            $url = $parte['image_url']['url'] ?? '';
            if (is_string($url) && strlen($url) <= MAX_IMAGEM_CHARS
                && preg_match('~^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$~', $url)) {
                $imagens[] = $url;
            }
        }
    }
    return ['texto' => assistente_cortar(trim(implode("\n", $textos)), 2000), 'imagens' => $imagens];
}

// Aceita só os papéis e campos esperados. Mensagens de sistema vindas do navegador são descartadas.
// Imagens só seguem na última mensagem do aluno; nas anteriores fica uma nota, para poupar tokens.
function mensagens_validas($mensagens, bool $modoProfessor = false): array
{
    if (!is_array($mensagens)) return [];
    $nomes = array_map(fn($f) => $f['function']['name'], assistente_ferramentas());
    $mensagens = array_slice($mensagens, -24);
    $ultimaDoAluno = null;
    foreach ($mensagens as $i => $m) if (is_array($m) && ($m['role'] ?? '') === 'user') $ultimaDoAluno = $i;
    $limpas = [];
    foreach ($mensagens as $i => $m) {
        if (!is_array($m)) continue;
        $papel = $m['role'] ?? '';
        if ($papel === 'user') {
            $c = conteudo_do_aluno($m['content'] ?? '');
            if (!$c['imagens']) {
                $limpas[] = ['role' => 'user', 'content' => $c['texto']];
            } elseif ($i !== $ultimaDoAluno) {
                $limpas[] = ['role' => 'user', 'content' => trim($c['texto'] . "\n(O aluno anexou " . count($c['imagens']) . ' imagem(ns) nesta mensagem.)')];
            } else {
                $partes = [['type' => 'text', 'text' => $c['texto'] !== '' ? $c['texto'] : 'Veja a imagem que anexei.']];
                foreach ($c['imagens'] as $url) $partes[] = ['type' => 'image_url', 'image_url' => ['url' => $url]];
                $limpas[] = ['role' => 'user', 'content' => $partes];
            }
        } elseif ($papel === 'assistant') {
            $msg = ['role' => 'assistant', 'content' => texto_limitado($m['content'] ?? '', 6000)];
            if ($modoProfessor) { $limpas[] = $msg; continue; }
            $chamadas = [];
            foreach (array_slice(is_array($m['tool_calls'] ?? null) ? $m['tool_calls'] : [], 0, 6) as $c) {
                $nome = $c['function']['name'] ?? '';
                if (!in_array($nome, $nomes, true)) continue;
                // Uma receita pode ter oito camadas, cada uma com até três expressões.
                $limiteArgumentos = $nome === 'desenhar_grafico' ? 16000 : 2000;
                $chamadas[] = ['id' => texto_limitado($c['id'] ?? '', 80), 'type' => 'function', 'function' => [
                    'name' => $nome, 'arguments' => texto_limitado($c['function']['arguments'] ?? '{}', $limiteArgumentos)]];
            }
            if ($chamadas) $msg['tool_calls'] = $chamadas;
            $limpas[] = $msg;
        } elseif ($papel === 'tool' && !$modoProfessor) {
            $limpas[] = ['role' => 'tool', 'tool_call_id' => texto_limitado($m['tool_call_id'] ?? '', 80),
                'content' => texto_limitado($m['content'] ?? '', 6000)];
        }
    }
    return $limpas;
}

function estado_valido($estado): array
{
    if (!is_array($estado)) return [];
    $limpo = [];
    foreach (array_slice($estado, 0, 20) as $campo) {
        if (!is_array($campo)) continue;
        $rotulo = texto_limitado($campo['rotulo'] ?? '', 80);
        $valor = texto_limitado((string) ($campo['valor'] ?? ''), 200);
        if ($rotulo !== '') $limpo[] = ['rotulo' => $rotulo, 'valor' => $valor];
    }
    return $limpo;
}

$es = assistente_idioma($_SERVER['HTTP_X_AULA_IDIOMA'] ?? null) === 'es';
$t = static function (string $pt, string $espanhol) use (&$es): string { return $es ? $espanhol : $pt; };
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') responder(['erro' => $t('Use POST.', 'Usa POST.')], 405);
// Até 3 imagens de ~1,5 MB em base64, mais o texto.
$entrada = json_decode((string) file_get_contents('php://input', false, null, 0, 7000000), true);
if (!is_array($entrada)) responder(['erro' => $t('Pedido inválido.', 'Solicitud no válida.')], 400);
$idioma = assistente_idioma($entrada['idioma'] ?? ($_SERVER['HTTP_X_AULA_IDIOMA'] ?? null));
$es = $idioma === 'es';
$modoProfessor = defined('ASSISTENTE_MODO_PROFESSOR') && ASSISTENTE_MODO_PROFESSOR;
$atividade = $modoProfessor ? ASSISTENTE_PROFESSOR : texto_limitado($entrada['atividade'] ?? '', 80);
if (!$modoProfessor && !assistente_atividade_valida($atividade)) {
    responder(['erro' => $t('O assistente não encontrou esta atividade.', 'El asistente no encontró esta actividad.')], 404);
}
try {
    $espera = assistente_limite($_SERVER['REMOTE_ADDR'] ?? 'local');
} catch (RuntimeException $e) {
    responder(['erro' => $t($e->getMessage(), 'El chat está temporalmente fuera de servicio.')], 503);
}
if ($espera > 0) {
    header('Retry-After: ' . $espera);
    $minutos = (int) ceil($espera / 60);
    $prazo = $minutos === 1 ? '1 minuto' : "$minutos minutos";
    $plazo = $minutos === 1 ? '1 minuto' : "$minutos minutos";
    responder(['erro' => $t("Limite de uso do chat atingido. Tente novamente em cerca de $prazo.",
        "Alcanzaste el límite de uso del chat. Vuelve a intentarlo en unos $plazo."), 'tente_em_segundos' => $espera], 429);
}

try {
    $acervo = !$modoProfessor && assistente_tem_acervo($atividade) ? assistente_acervo($atividade) : null;
    // Modo geral (fora das atividades): só o título da página vem do navegador, curto.
    $geral = $atividade === ASSISTENTE_GERAL;
    $pagina = ($geral || $modoProfessor) ? ['titulo' => $modoProfessor ? 'Painel do professor' : texto_limitado($entrada['titulo_pagina'] ?? '', 120), 'texto' => '']
        : assistente_pagina($atividade);
    $acao = $entrada['acao'] ?? 'conversar';
    if (!in_array($acao, ['buscar', 'conversar'], true)) responder(['erro' => $t('Ação desconhecida.', 'Acción desconocida.')], 400);
    $buscar = $modoProfessor ? fn($consulta) => assistente_buscar_professor($consulta, $idioma)
        : fn($consulta) => assistente_buscar($atividade, $consulta, null, $idioma);
    // Quiz da aula em andamento: nada de resolução (assistente/quiz-integridade.php).
    $quizAberto = $modoProfessor ? null : assistente_quiz_em_andamento();
    if ($quizAberto && $acao === 'buscar') responder(['trechos' => [], 'fontes' => [], 'busca' => 'quiz em andamento', 'quiz_em_andamento' => true]);

    if ($acao === 'buscar') {
        $consulta = texto_limitado($entrada['consulta'] ?? '', 500);
        [$trechos, $busca] = $buscar($consulta);
        responder([
            'trechos' => array_map(fn($t) => ['id' => $t['id'], 'titulo' => $t['titulo'], 'resolucao' => $t['resolucao'],
                'revisado' => $t['revisado']], $trechos),
            'fontes' => array_map('assistente_fonte', $trechos),
            'busca' => $busca,
        ]);
    }

    $mensagens = mensagens_validas($entrada['mensagens'] ?? [], $modoProfessor);
    // Texto de uma mensagem do aluno, com ou sem imagens.
    $textoDe = fn($m) => is_array($m['content']) ? (string) ($m['content'][0]['text'] ?? '') : (string) $m['content'];
    $perguntas = array_values(array_filter($mensagens, fn($m) => $m['role'] === 'user' && ($textoDe($m) !== '' || is_array($m['content']))));
    if (!$perguntas) responder(['erro' => $t('Escreva uma pergunta.', 'Escribe una pregunta.')], 400);
    $ultima = $textoDe(end($perguntas));
    $guia = $pagina['guia'] ?? '';
    $pedidoDeUso = !$geral && $guia !== '' && count($perguntas) === 1
        && !is_array(end($perguntas)['content']) && assistente_pedido_de_uso($ultima);
    if ($quizAberto) {
        // Só o guia de uso da página, sem modelo; qualquer outra pergunta recebe o aviso.
        $usoSo = !$es && $pedidoDeUso ? $guia . "\n\n" : '';
        responder(['mensagem' => ['role' => 'assistant', 'content' => $usoSo . assistente_quiz_aviso($quizAberto, $idioma)],
            'fontes' => $usoSo !== '' ? [assistente_fonte_pagina($atividade)] : [], 'busca' => 'quiz em andamento',
            'modo' => 'quiz em andamento', 'quiz_em_andamento' => true]);
    }
    $consulta = assistente_consulta_conversa(array_map($textoDe, $perguntas));
    [$trechos, $busca] = $pedidoDeUso ? [[], 'guia da atividade'] : $buscar($consulta);
    $fontes = array_map('assistente_fonte', $trechos);
    if (!$geral && ($pagina['texto'] !== '' || $guia !== '')) $fontes[] = assistente_fonte_pagina($atividade);
    $estado = $modoProfessor ? [] : estado_valido($entrada['estado'] ?? []);
    if (!$es && $pedidoDeUso && $atividade === 'integral-dupla') {
        $orientacao = assistente_orientar_integral_dupla($estado);
        if ($orientacao !== '') {
            responder(['mensagem' => ['role' => 'assistant', 'content' => $orientacao],
                'fontes' => $fontes, 'busca' => $busca, 'modo' => 'guia local']);
        }
    }

    // Sem chave: mostra os trechos encontrados, para testar a busca e a interface.
    if (!assistente_tem_chave()) {
        if ($modoProfessor) {
            $guiaPainel = $trechos[0] ?? null;
            $texto = $guiaPainel ? $guiaPainel['resolucao'] . "\n\n[{$guiaPainel['id']}]"
                : $t('Informe o que você quer fazer no painel, por exemplo publicar um PDF, trocar uma capa ou criar uma turma.',
                    'Indica qué quieres hacer en el panel, por ejemplo publicar un PDF, cambiar una portada o crear un curso.');
            responder(['mensagem' => ['role' => 'assistant', 'content' => $texto],
                'fontes' => $fontes, 'busca' => $busca, 'modo' => 'guia local']);
        }
        if (!$es && $pedidoDeUso) {
            responder(['mensagem' => ['role' => 'assistant', 'content' => $guia . "\n\n[pagina]"],
                'fontes' => $fontes, 'busca' => $busca, 'modo' => 'guia local']);
        }
        if ($es) {
            $lista = $trechos ? "\n\nMateriales relacionados en su idioma original:\n"
                . implode("\n", array_map(fn($tr) => "- [{$tr['id']}] {$tr['titulo']}", $trechos)) : '';
            responder(['mensagem' => ['role' => 'assistant', 'content' => 'Modo de demostración. El modelo de IA no está configurado.' . $lista],
                'fontes' => $fontes, 'busca' => $busca, 'modo' => 'sem-modelo']);
        }
        $lista = $trechos
            ? "Materiais do acervo mais próximos da pergunta:\n" . implode("\n", array_map(fn($t) => "- [{$t['id']}] {$t['titulo']}", $trechos))
            : ($geral ? 'Com o modelo ligado, o assistente indica atividades do site e tira dúvidas de matemática.'
                : ($acervo === null ? 'Esta atividade ainda não tem acervo; com o modelo ligado, a resposta usa o texto da página [pagina].'
                : 'Não encontrei material de referência no acervo sobre isso.'));
        responder(['mensagem' => ['role' => 'assistant', 'content' =>
            "Modo de demonstração: a chave do serviço de IA não está configurada no servidor, então não há resposta do modelo.\n\n" . $lista],
            'fontes' => $fontes, 'busca' => $busca, 'modo' => 'sem-modelo']);
    }

    $config = assistente_config();
    $sistema = $modoProfessor ? assistente_prompt_professor($trechos, $idioma)
        : ($geral ? assistente_prompt_geral($estado, $pagina['titulo'], $trechos, $idioma) : assistente_prompt($acervo, $trechos, $estado, $pagina, $idioma));
    $corpo = [
        'model' => $config['modelo'],
        'messages' => array_merge([['role' => 'system', 'content' => $sistema]], $mensagens),
        'max_tokens' => (int) $config['max_tokens'],
        'temperature' => (float) $config['temperatura'],
    ];
    if (!$modoProfessor) {
        $corpo['tools'] = assistente_ferramentas(!$pedidoDeUso && assistente_colecao($atividade) !== []);
        $corpo['tool_choice'] = 'auto';
    }
    try {
        [$dados, $modeloUsado] = assistente_chat($corpo);
        $modo = 'modelo';
    } catch (RuntimeException $e) {
        // Se o modelo não aceitar ferramentas, tenta de novo só com o RAG.
        if ($modoProfessor || $e->getCode() !== 400) throw $e;
        unset($corpo['tools'], $corpo['tool_choice']);
        $corpo['messages'] = array_values(array_filter($corpo['messages'], fn($m) => $m['role'] !== 'tool' && empty($m['tool_calls'])));
        [$dados, $modeloUsado] = assistente_chat($corpo);
        $modo = 'modelo sem ferramentas';
    }
    $mensagem = $dados['choices'][0]['message'] ?? null;
    if (!is_array($mensagem)) throw new RuntimeException('O serviço de IA devolveu uma resposta vazia.');
    $saida = ['role' => 'assistant', 'content' => assistente_limpar_texto($mensagem['content'] ?? '')];
    if (!$modoProfessor && !empty($mensagem['tool_calls'])) $saida['tool_calls'] = $mensagem['tool_calls'];
    $fim = $dados['choices'][0]['finish_reason'] ?? '';
    if ($saida['content'] === '' && empty($saida['tool_calls'])) {
        throw new RuntimeException($fim === 'length'
            ? 'O modelo gastou todo o limite de texto antes de responder. Tente uma pergunta mais curta.'
            : 'O modelo não devolveu texto. Tente de novo.');
    }
    if ($fim === 'length' && empty($saida['tool_calls'])) {
        $saida['content'] .= "\n\n" . $t('(A resposta foi cortada por ser longa demais.)', '(La respuesta se cortó por ser demasiado larga.)');
    }
    responder(['mensagem' => $saida, 'fontes' => $fontes, 'busca' => $busca, 'modo' => $modo,
        'modelo' => $modeloUsado, 'uso' => $dados['usage'] ?? null]);
} catch (Throwable $e) {
    // A mensagem nunca inclui a chave: ela só aparece no cabeçalho do pedido.
    responder(['erro' => $t($e->getMessage(), 'El asistente no pudo responder. Vuelve a intentarlo.')], 502);
}
