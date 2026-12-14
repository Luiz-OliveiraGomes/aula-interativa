<?php
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}
require __DIR__ . '/../professor/lib.php';
require __DIR__ . '/../professor/capa-remota.php';
try {
    $bytes = prof_capa_baixar((string) stream_get_contents(STDIN, 2049));
    fwrite(STDOUT, "OK\n" . $bytes);
} catch (ProfCapaInvalida $e) {
    fwrite(STDOUT, "ERRO\n" . $e->getMessage());
} catch (Throwable $e) {
    fwrite(STDOUT, "ERRO\nNão foi possível baixar a imagem.");
}
