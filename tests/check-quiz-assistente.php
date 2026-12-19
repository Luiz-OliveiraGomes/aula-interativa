<?php
// Uso: php tests/check-quiz-assistente.php
declare(strict_types=1);
define('ASSISTENTE_SEM_LOCAL', true);
require dirname(__DIR__) . '/professor/quiz-assistente-lib.php';

$ok = 0;
function confere(bool $condicao, string $nome): void
{
    global $ok;
    if (!$condicao) throw new RuntimeException($nome);
    $ok++;
}
function resposta(array $objeto): array
{
    return ['choices' => [['message' => ['content' => json_encode($objeto, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR)]]]];
}
function recusa(callable $f, string $mensagem): void
{
    try {
        $f();
    } catch (RuntimeException | InvalidArgumentException $e) {
        confere(str_contains($e->getMessage(), $mensagem), $e->getMessage());
        return;
    }
    throw new RuntimeException('Esperava recusa: ' . $mensagem);
}

$png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aBRcAAAAASUVORK5CYII=';
$imagem = prof_quiz_imagens($png);
confere($imagem === [$png], 'PNG convertido para entrada de visão');
recusa(fn() => prof_quiz_imagens('https://exemplo.org/prova.png'), 'abra o PDF no editor atualizado');
recusa(fn() => prof_quiz_imagens('data:image/png;base64,' . base64_encode('texto')), 'imagem é inválida');

$questoes = [
    ['enunciado' => 'Calcule `iint_D 1 dA` no quadrado unitário.', 'opcoes' => ['0', '1', '2'], 'correta' => 1, 'pontos' => '1,5'],
    ['enunciado' => 'Qual é a divergência de `vec F=(x,y,z)`?', 'opcoes' => ['3', '1', '0'], 'correta' => 0],
    ['enunciado' => 'Qual é a circulação de `vec F=(-y/2,x/2,0)` no círculo unitário anti-horário?',
        'opcoes' => ['`0`', '`2pi`', '`pi`'], 'correta' => 2],
];
$prompt = prof_quiz_prompt('montar', 'Três questões de Cálculo III', [], $imagem);
confere($prompt[1]['content'][1]['image_url']['url'] === $png
    && str_contains($prompt[0]['content'], 'gabarito faltar'), 'prompt envia imagem e orienta sinalização de gabarito inferido');
$ocr = prof_quiz_prompt('montar', 'Use as questões da foto.', [], [], '1. Integral dupla. 2. Divergência. 3. Stokes.');
confere(count($ocr[1]['content']) === 1 && str_contains($ocr[1]['content'][0]['text'], 'transcricao_local'),
    'pedido com OCR manda somente a transcrição');
confere(prof_quiz_visao_indisponivel(new RuntimeException('Content safety screening is temporarily unavailable', 503))
    && !prof_quiz_visao_indisponivel(new RuntimeException('Content safety screening is temporarily unavailable', 400)),
    'somente indisponibilidade do provedor habilita OCR no navegador');
confere(prof_quiz_imagens([$png, $png]) === [$png, $png], 'PDF preparado no navegador chega como imagens');
recusa(fn() => prof_quiz_imagens(array_fill(0, 7, $png)), 'até seis páginas');
recusa(fn() => prof_quiz_imagens('data:application/pdf;base64,JVBERi0='), 'abra o PDF no editor atualizado');
$texto = prof_quiz_resposta('montar', resposta(['questoes' => $questoes, 'avisos' => ['Confira o gabarito calculado.']]), []);
confere($texto['quantidade'] === 3 && count(explode("\n\n", $texto['texto'])) === 3
    && str_contains($texto['texto'], "*b) 1\nc) 2\npontos: 1,5") && str_contains($texto['texto'], '*c) `pi`'), 'serializa as três questões do exemplo no formato de colar');
recusa(fn() => prof_quiz_resposta('montar', resposta(['questoes' => [['correta' => 8] + $questoes[0]]]), []), 'sem gabarito válido');
recusa(fn() => prof_quiz_resposta('montar', resposta(['questoes' => [['opcoes' => ['1', '1']] + $questoes[0]]]), []), 'alternativas repetidas');
recusa(fn() => prof_quiz_resposta('montar', resposta(['questoes' => array_fill(0, 51, $questoes[0])]), []), 'até 50');
recusa(fn() => prof_quiz_resposta('montar', resposta(['questoes' => [['opcoes' => array_fill(0, 9, '0')] + $questoes[0]]]), []), 'até oito');
recusa(fn() => prof_quiz_resposta('montar', resposta(['questoes' => [['enunciado' => str_repeat('x', 2001)] + $questoes[0]]]), []), 'limite de texto');

$base = prof_quiz_questoes([$questoes[0]], true);
$distratores = prof_quiz_resposta('alternativas', resposta(['distratores' => ['0', '2', '4']]), $base);
confere(count($distratores['alternativas']) === 3, 'gera apenas as novas alternativas');
recusa(fn() => prof_quiz_resposta('alternativas', resposta(['distratores' => ['0', '2', '1']]), $base), 'repetiu');
$variacao = ['enunciado' => 'Calcule `iint_D 1 dA` no quadrado de lado 2.', 'opcoes' => ['0', '1', '4'], 'correta' => 2];
$variado = prof_quiz_resposta('variar', resposta(['questoes' => [$variacao]]), $base);
confere(str_contains($variado['texto'], 'lado 2') && str_contains($variado['texto'], "*c) 4\npontos: 1,5"), 'variação preserva os pontos da original');
$revisao = prof_quiz_resposta('revisar', resposta(['avisos' => ['Questão 4: explicite a orientação.']]), prof_quiz_questoes([
    ['enunciado' => 'Calcule `iint_D', 'numero' => 4, 'opcoes' => ['2', '2']],
], false));
confere(count($revisao['avisos']) === 4 && str_contains($revisao['avisos'][0], 'Questão 4'), 'revisão combina gabarito, repetição, fórmula e ambiguidade');

echo "$ok verificações do Aula Assistente no quiz.\n";
