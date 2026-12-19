<?php
// Integridade do quiz da aula no Aula Assistente público (docs/quiz-aula.md, 19/12/2026).
// Enquanto o aluno logado tem uma tentativa aberta, o assistente não resolve exercícios nem tira dúvidas
// de conteúdo; só os guias de uso da página continuam. É um cuidado, não uma garantia: o aluno ainda pode
// usar outra IA ou outro aparelho. Nada novo é guardado. Arquivo privado (tools/router.php e .htaccess).
declare(strict_types=1);

const ASSISTENTE_QUIZ_FOLGA = 15; // segundos depois do fim do tempo, para o relógio do aluno

/** Quiz em andamento do aluno logado: ['id','titulo','termina'] ou null. Sem cookie de aluno, nem abre sessão. */
function assistente_quiz_em_andamento(): ?array
{
    if (!isset($_COOKIE['aula_aluno']) || !is_string($_COOKIE['aula_aluno'])) return null;
    try {
        require_once dirname(__DIR__) . '/aluno/lib.php';
        $aluno = aluno_sessao();
        // Libera a sessão já: a chamada ao modelo leva segundos e travaria o salvamento automático do quiz.
        if (session_status() === PHP_SESSION_ACTIVE) session_write_close();
        return $aluno ? quizaula_em_andamento($aluno, time() - ASSISTENTE_QUIZ_FOLGA) : null;
    } catch (Throwable $e) {
        return null;
    }
}

function assistente_quiz_aviso(array $quiz, string $idioma): string
{
    $hora = (new DateTime('@' . ((int) $quiz['termina'])))->setTimezone(new DateTimeZone('America/Fortaleza'))->format('H:i');
    $titulo = trim((string) ($quiz['titulo'] ?? '')) ?: 'quiz da aula';
    if ($idioma === 'es') {
        return "Estás respondiendo el quiz «{$titulo}» hasta las {$hora}. Mientras tanto, el Aula Assistente no resuelve ejercicios "
            . 'ni responde dudas de contenido. Vuelve en cuanto entregues o se acabe el tiempo. Las dudas sobre cómo usar el sitio siguen disponibles.';
    }
    return "Você está respondendo o quiz da aula «{$titulo}» até {$hora}. Enquanto isso, o Aula Assistente não resolve exercícios "
        . 'nem tira dúvidas de conteúdo. Ele volta assim que você entregar ou o tempo acabar. Dúvidas sobre como usar o site continuam valendo.';
}
