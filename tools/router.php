<?php
// Roteamento do ambiente local.
$requestPath = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?? '/';
$path = preg_replace('~/+~', '/', str_replace(chr(92), '/', rawurldecode($requestPath)));
header('Cache-Control: no-store');
if (preg_match('~(?:^|/)\.~', $path)) {
    http_response_code(404);
    exit('Não encontrado');
}
// O servidor embutido não aplica o .htaccess.
if (preg_match('~^/assistente(?:/|$)~i', $path)
    && !in_array($path, ['/assistente/api.php', '/assistente/chat.php'], true)) {
    http_response_code(404);
    exit('Não encontrado');
}
// Área do professor: dados, configuração, bibliotecas e PHP enviado nunca são servidos
// (o servidor embutido ignora .htaccess; o Windows não diferencia maiúsculas).
if (preg_match('~^/professor/(?:dados(?:/|$)|(?:lib|config|config\.local|sugerir|secoes|capa-remota|sugestoes-lib|quiz-assistente-lib)\.php$)~i', $path)
    || preg_match('~^/aluno/(?:dados(?:/|$)|(?:lib|lib-quiz|config|config\.local)\.php$)~i', $path)
    || preg_match('~^/materiais/enviados/.*\.(?:php\d?|phtml|phar)$~i', $path)) {
    http_response_code(404);
    exit('Não encontrado');
}
// O servidor embutido pode servir index.html sem acrescentar a barra final.
// Sem ela, o navegador procura os JS/CSS relativos na pasta pai.
if (substr($path, -1) !== '/' && is_dir($_SERVER['DOCUMENT_ROOT'] . $path)) {
    $query = parse_url($_SERVER['REQUEST_URI'], PHP_URL_QUERY);
    header('Location: ' . $requestPath . '/' . ($query !== null ? '?' . $query : ''), true, 308);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'GET' && $_SERVER['REQUEST_METHOD'] !== 'HEAD' && !in_array($path, ['/api/visits.php', '/api/uso.php', '/api/progresso.php', '/assistente/api.php', '/professor/', '/professor/index.php', '/professor/api.php', '/professor/assistente.php', '/professor/sugestoes.php', '/professor/turmas.php', '/professor/quizzes.php', '/professor/quiz-assistente.php', '/aluno/', '/aluno/index.php', '/aluno/quiz.php'], true)) {
    http_response_code(503);
    header('Content-Type: text/html; charset=utf-8');
    exit('<h1>Ambiente local</h1><p>O envio de contato depende do banco de dados original e está desativado nesta cópia.</p><a href="/">Voltar ao site</a>');
}

$target = rtrim($_SERVER['DOCUMENT_ROOT'], '/\\') . $path;
if ($path !== '/' && !is_file($target) && !is_file($target . '/index.html') && !is_file($target . '/index.php')) {
    http_response_code(404);
    header('Content-Type: text/html; charset=utf-8');
    $address = htmlspecialchars($path, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    exit('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Página não encontrada</title>'
        . '<main><h1>Página não encontrada</h1><p>O endereço <code>' . $address . '</code> não existe nesta cópia local.</p>'
        . '<p><a href="/">Voltar ao início</a></p></main></html>');
}
if (in_array($path, ['/assistente/api.php', '/professor/assistente.php'], true) && PHP_SAPI === 'cli-server'
    && in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true)) {
    define('ASSISTENTE_PREVIA_LOCAL', true);
    require $target;
    return true;
}
return false;
