<?php
declare(strict_types=1);

require __DIR__ . '/quiz-assistente-lib.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');

function prof_quiz_responder(array $dados, int $status = 200): never
{
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE | JSON_THROW_ON_ERROR);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    prof_quiz_responder(['erro' => 'Use o editor do quiz para mandar o pedido.'], 405);
}
$professor = prof_sessao();
$csrf = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? null;
$autorizado = $professor !== null && is_string($csrf) && prof_csrf_ok($csrf);
if (session_status() === PHP_SESSION_ACTIVE) session_write_close();
if ($professor === null) prof_quiz_responder(['erro' => 'Entre no Painel do professor.'], 401);
if (!$autorizado) prof_quiz_responder(['erro' => 'A sessão do editor expirou. Recarregue a página.'], 403);

$limite = (int) ceil(PROF_QUIZ_ARQUIVO_MAX / 3) * 4 + 100000;
$bruto = file_get_contents('php://input', false, null, 0, $limite + 1);
if (strlen((string) $bruto) > $limite) prof_quiz_responder(['erro' => 'O arquivo precisa ter até 5 MB.'], 413);
$entrada = json_decode((string) $bruto, true);
$acao = $entrada['acao'] ?? '';
if (!in_array($acao, ['montar', 'alternativas', 'revisar', 'variar'], true)) {
    prof_quiz_responder(['erro' => 'Escolha uma ação do Aula Assistente.'], 400);
}
$pedido = prof_quiz_texto($entrada['pedido'] ?? '', 1500);
$arquivo = $entrada['arquivo'] ?? null;
$transcricao = $acao === 'montar' ? prof_quiz_texto($entrada['transcricao'] ?? '', 14000) : '';
$avisosLocais = [];
try {
    $questoes = $acao === 'montar' ? [] : prof_quiz_questoes($entrada['questoes'] ?? [], false);
    if ($acao === 'montar' && $pedido === '' && !$arquivo && $transcricao === '') throw new InvalidArgumentException('Descreva o tema do quiz ou anexe um arquivo.');
    if ($arquivo && $transcricao !== '') throw new InvalidArgumentException('Envie as imagens ou a transcrição em cada pedido.');
    if ($acao !== 'montar' && !$questoes) throw new InvalidArgumentException('Preencha pelo menos uma questão antes de usar esta ação.');
    if (in_array($acao, ['alternativas', 'variar'], true) && count($questoes) !== 1) {
        throw new InvalidArgumentException('Selecione uma questão do editor.');
    }
    if ($acao === 'alternativas' && ($questoes[0]['enunciado'] === '' || ($questoes[0]['opcoes'][$questoes[0]['correta']] ?? '') === '')) {
        throw new InvalidArgumentException('Escreva o enunciado e marque a resposta certa na questão selecionada.');
    }
    if ($acao === 'variar') {
        $q = $questoes[0];
        $opcoes = array_filter($q['opcoes'], static fn($o) => $o !== '');
        $correta = array_search($q['correta'], array_keys($opcoes), true);
        $q['correta'] = $correta === false ? -1 : $correta;
        $q['opcoes'] = array_values($opcoes);
        $questoes = prof_quiz_questoes([$q], true);
    }
    if ($acao === 'revisar') $avisosLocais = prof_quiz_revisar($questoes);
    if (defined('ASSISTENTE_SEM_LOCAL') || !assistente_tem_chave()) {
        if ($acao === 'revisar') prof_quiz_responder(['avisos' => $avisosLocais, 'revisao_local' => true]);
        prof_quiz_responder(['erro' => 'O Aula Assistente está indisponível. Você ainda pode escrever ou colar as questões no editor.'], 503);
    }
    $espera = assistente_limite('quiz-professor:' . $professor);
    if ($espera > 0) {
        header('Retry-After: ' . $espera);
        if ($acao === 'revisar') prof_quiz_responder(['avisos' => $avisosLocais, 'revisao_local' => true]);
        prof_quiz_responder(['erro' => 'Limite de uso alcançado. Tente novamente em alguns minutos.'], 429);
    }
    $imagens = $acao === 'montar' ? prof_quiz_imagens($arquivo) : [];
    prof_tempo_ia();
    $config = assistente_config();
    try {
        [$resposta] = assistente_chat(['model' => $config['modelo'], 'temperature' => 0.2, 'max_tokens' => 8192,
            'messages' => prof_quiz_prompt($acao, $pedido, $questoes, $imagens, $transcricao)]);
    } catch (Throwable $e) {
        $visaoIndisponivel = $imagens && prof_quiz_visao_indisponivel($e);
        error_log('quiz-assistente: ' . get_class($e) . ' ' . $e->getCode() . ($visaoIndisponivel ? ' visão indisponível' : ''));
        if ($acao === 'revisar') prof_quiz_responder(['avisos' => $avisosLocais, 'revisao_local' => true]);
        if ($visaoIndisponivel) {
            prof_quiz_responder(['usar_ocr' => true, 'erro' => 'A leitura de imagens da IA está indisponível. '
                . 'Recarregue o editor para usar o leitor de texto do navegador.'], 503);
        }
        if ($e->getCode() === 0) {
            prof_quiz_responder(['erro' => 'O Aula Assistente demorou demais para responder. Tente com menos páginas ou um pedido menor.'], 504);
        }
        prof_quiz_responder(['erro' => 'O Aula Assistente não respondeu. Tente novamente em instantes.'], 502);
    }
    $resultado = prof_quiz_resposta($acao, $resposta, $questoes);
    if ($transcricao !== '') array_unshift($resultado['avisos'], 'O navegador reconheceu o texto do anexo. Compare as fórmulas e o gabarito com o original.');
    prof_quiz_responder($resultado);
} catch (InvalidArgumentException $e) {
    prof_quiz_responder(['erro' => $e->getMessage()], 422);
} catch (RuntimeException $e) {
    prof_quiz_responder(['erro' => $e->getMessage()], 502);
}
