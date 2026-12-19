<?php
// O cookie da sessão do professor só é enviado aos endereços sob /professor/.
declare(strict_types=1);
require __DIR__ . '/lib.php';

$metodo = $_SERVER['REQUEST_METHOD'] ?? '';
$usuario = prof_sessao();
$csrfValido = $usuario !== null && prof_csrf_ok($_SERVER['HTTP_X_CSRF_TOKEN'] ?? null);
$csrf = $usuario !== null && $metodo === 'GET' ? prof_csrf() : null;
if (session_status() === PHP_SESSION_ACTIVE) session_write_close();

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
header('X-Robots-Tag: noindex, nofollow');

if ($metodo === 'POST') {
    if ($usuario === null || !$csrfValido) {
        http_response_code($usuario === null ? 401 : 403);
        header('Content-Type: application/json; charset=utf-8');
        $erro = ($_SERVER['HTTP_X_AULA_IDIOMA'] ?? '') === 'es'
            ? 'Vuelve a iniciar sesión en el panel docente y recarga esta página.'
            : 'Entre novamente no Painel do professor e recarregue esta página.';
        echo json_encode(['erro' => $erro], JSON_UNESCAPED_UNICODE);
        exit;
    }
    define('ASSISTENTE_MODO_PROFESSOR', true);
    require __DIR__ . '/../assistente/api.php';
} elseif ($metodo === 'GET') {
    if ($usuario === null) {
        header('Location: /professor/', true, 303);
        exit;
    }
    define('ASSISTENTE_MODO_PROFESSOR', true);
    require __DIR__ . '/../assistente/chat.php';
} else {
    header('Allow: GET, POST');
    http_response_code(405);
}
