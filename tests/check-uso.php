<?php
// Testes do contador de uso (api/uso.php) e da página do professor (professor/uso.php).
// Sobe um servidor PHP temporário numa porta livre, com o arquivo de dados numa pasta temporária.
// Uso: php tests/check-uso.php
declare(strict_types=1);

$raiz = dirname(__DIR__);
$temp = sys_get_temp_dir() . '/aula-uso-' . bin2hex(random_bytes(4));
mkdir($temp, 0700, true);
$arquivo = $temp . '/uso.json';
$porta = 18000 + random_int(0, 999);
$falhas = 0;
$ok = 0;

function confere(bool $cond, string $nome): void
{
    global $falhas, $ok;
    if ($cond) { $ok++; return; }
    $falhas++;
    fwrite(STDERR, "FALHOU: $nome\n");
}

$env = getenv();
$env['AULA_USO_ARQUIVO'] = $arquivo;
$cmd = [PHP_BINARY, '-S', "127.0.0.1:$porta", '-t', $raiz, $raiz . '/tools/router.php'];
$proc = proc_open($cmd, [0 => ['pipe', 'r'], 1 => ['file', $temp . '/out.log', 'w'], 2 => ['file', $temp . '/err.log', 'w']], $pipes, $raiz, $env);
if (!is_resource($proc)) { fwrite(STDERR, "não consegui subir o servidor\n"); exit(1); }
for ($i = 0; $i < 50 && !@fsockopen('127.0.0.1', $porta); $i++) usleep(100000);

function pedir(string $metodo, string $caminho, ?string $corpo = null, array $cab = []): array
{
    global $porta;
    $padrao = ['content-type' => 'Content-Type: application/json', 'origin' => "Origin: http://127.0.0.1:$porta"];
    foreach ($cab as $l) $padrao[strtolower(strstr($l, ':', true))] = $l;
    $cab = array_values($padrao);
    $ctx = stream_context_create(['http' => ['method' => $metodo, 'header' => implode("\r\n", $cab), 'content' => $corpo ?? '',
        'ignore_errors' => true, 'follow_location' => 0, 'timeout' => 5]]);
    $resp = @file_get_contents("http://127.0.0.1:$porta$caminho", false, $ctx);
    $status = 0;
    foreach ($http_response_header ?? [] as $l) if (preg_match('~^HTTP/\S+ (\d+)~', $l, $m)) $status = (int) $m[1];
    return [$status, (string) $resp, $http_response_header ?? []];
}
function dados(): array
{
    global $arquivo;
    return is_file($arquivo) ? (json_decode((string) file_get_contents($arquivo), true) ?: []) : [];
}

try {
    [$s] = pedir('POST', '/api/uso.php', '{"tipo":"abertura","atividade":"calc1-derivada"}');
    confere($s === 200, 'abertura válida aceita');
    pedir('POST', '/api/uso.php', '{"tipo":"abertura","atividade":"calc1-derivada"}');
    $d = dados();
    confere(($d['aberturas']['calc1-derivada']['total'] ?? 0) === 2, 'abertura soma 2');
    confere(($d['aberturas']['calc1-derivada']['dias'][date('Y-m-d')] ?? 0) === 2, 'abertura conta no dia de hoje');

    [$s] = pedir('POST', '/api/uso.php', '{"tipo":"abertura","atividade":"nao-existe"}');
    confere($s === 400, 'atividade inexistente recusada');
    [$s] = pedir('POST', '/api/uso.php', '{"tipo":"abertura","atividade":"../professor"}');
    confere($s === 400, 'caminho com .. recusado');
    [$s] = pedir('POST', '/api/uso.php', '{"tipo":"abertura","atividade":"professor"}');
    confere($s === 400, 'pasta que não é atividade recusada');
    [$s] = pedir('POST', '/api/uso.php', '{"tipo":"abertura","atividade":"calc1-derivada"}', ['Origin: https://outro.exemplo']);
    confere($s === 403, 'outra origem recusada');
    [$s] = pedir('POST', '/api/uso.php', 'tipo=abertura', ['Content-Type: application/x-www-form-urlencoded']);
    confere($s === 403, 'formulário (não JSON) recusado');
    [$s] = pedir('GET', '/api/uso.php');
    confere($s === 405, 'GET recusado');

    [$s] = pedir('POST', '/api/uso.php', json_encode(['tipo' => 'quiz', 'atividade' => 'calc1-derivada', 'questao' => 'f:abc', 'acertou' => false, 'texto' => '<b>Qual</b> é   a derivada <script>x</script>?']));
    confere($s === 200, 'resposta do quiz aceita');
    pedir('POST', '/api/uso.php', json_encode(['tipo' => 'quiz', 'atividade' => 'calc1-derivada', 'questao' => 'f:abc', 'acertou' => true, 'texto' => 'outro']));
    $q = dados()['quiz']['calc1-derivada']['f:abc'] ?? [];
    confere(($q['respostas'] ?? 0) === 2 && ($q['erros'] ?? 0) === 1, 'quiz soma respostas e erros');
    confere(($q['texto'] ?? '') === 'Qual é a derivada x?', 'texto do quiz sem marcação, numa linha e o primeiro fica');
    // Respostas erradas: somadas por valor, sem marcação; as certas não entram.
    $resp = fn($acertou, $r) => pedir('POST', '/api/uso.php', json_encode(['tipo' => 'quiz', 'atividade' => 'calc1-derivada', 'questao' => 'f:resp', 'acertou' => $acertou, 'texto' => 'Q', 'resposta' => $r, 'correta' => '<b>7,84</b>']));
    $resp(false, '<b>18</b>'); $resp(false, '18'); $resp(false, "  2pi \n"); $resp(true, '7,84');
    $q = dados()['quiz']['calc1-derivada']['f:resp'] ?? [];
    $erradas = [];
    foreach ($q['erradas'] ?? [] as $k => $n) $erradas[(string) $k] = $n;
    confere($erradas === ['18' => 2, '2pi' => 1] && ($q['erros'] ?? 0) === 3, 'respostas erradas somadas por valor; as certas não entram');
    [$s] = $resp(false, ['x']);
    $q = dados()['quiz']['calc1-derivada']['f:resp'] ?? [];
    confere($s === 200 && ($q['erros'] ?? 0) === 4 && count($q['erradas'] ?? []) === 2, 'resposta que não é texto é ignorada, o erro conta');
    confere(($q['correta'] ?? '') === '7,84', 'questão fixa guarda a resposta certa, sem marcação');
    // Questão gerada: entra pelo modelo (g:), sem somar respostas nem guardar a certa, que mudam a cada sorteio.
    [$s] = pedir('POST', '/api/uso.php', json_encode(['tipo' => 'quiz', 'atividade' => 'calc1-derivada', 'questao' => 'g:modelo1', 'acertou' => false, 'texto' => 'Calcule 2+3', 'resposta' => '6', 'correta' => '5']));
    $g = dados()['quiz']['calc1-derivada']['g:modelo1'] ?? [];
    confere($s === 200 && ($g['erros'] ?? 0) === 1 && !isset($g['erradas']) && !isset($g['correta']), 'questão gerada conta pelo modelo, sem respostas');
    [$s] = pedir('POST', '/api/uso.php', json_encode(['tipo' => 'quiz', 'atividade' => 'calc1-derivada', 'questao' => 'x"><img', 'acertou' => true]));
    confere($s === 400, 'id de questão inválido recusado');
    [$s] = pedir('POST', '/api/uso.php', json_encode(['tipo' => 'quiz', 'atividade' => 'calc1-derivada', 'questao' => 'f:abc', 'acertou' => 'sim']));
    confere($s === 400, 'acertou precisa ser verdadeiro ou falso');
    [$s] = pedir('POST', '/api/uso.php', str_repeat(' ', 2100) . '{"tipo":"abertura","atividade":"calc1-derivada"}');
    confere($s === 400, 'corpo acima de 2 KB recusado');

    $texto = (string) file_get_contents($arquivo);
    confere(!preg_match('/127\.0\.0\.1|ip|sess/i', $texto), 'arquivo não guarda IP nem sessão');

    [$s, , $cab] = pedir('GET', '/professor/uso.php');
    confere($s === 303 && (bool) preg_grep('~^Location: /professor/~i', $cab), 'página do professor exige login');
    [$s] = pedir('GET', '/professor/dados/uso.json');
    confere($s === 404, 'dados não são servidos');
} finally {
    proc_terminate($proc);
    proc_close($proc);
    foreach (glob($temp . '/*') ?: [] as $f) @unlink($f);
    @rmdir($temp);
}

echo "uso: $ok ok, $falhas falhas\n";
exit($falhas ? 1 : 0);
