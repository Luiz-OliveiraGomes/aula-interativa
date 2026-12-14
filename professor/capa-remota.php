<?php
declare(strict_types=1);

const PROF_CAPA_MAX = 5 * 1024 * 1024;

final class ProfCapaInvalida extends RuntimeException {}

function prof_capa_prefixo(string $ip, string $rede, int $bits): bool
{
    $a = inet_pton($ip);
    $b = inet_pton($rede);
    if ($a === false || $b === false || strlen($a) !== strlen($b)) return false;
    $bytes = intdiv($bits, 8);
    $resto = $bits % 8;
    return substr($a, 0, $bytes) === substr($b, 0, $bytes)
        && (!$resto || ((ord($a[$bytes]) ^ ord($b[$bytes])) & (255 << (8 - $resto))) === 0);
}

function prof_capa_ip_publico(string $ip): bool
{
    if (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV6)) {
        if (!prof_capa_prefixo($ip, '2000::', 3)) return false;
        $bloqueios = ['2001::/23', '2001:db8::/32', '2002::/16', '3fff::/20'];
    } elseif (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4)) {
        $bloqueios = ['0.0.0.0/8', '10.0.0.0/8', '100.64.0.0/10', '127.0.0.0/8', '169.254.0.0/16',
            '172.16.0.0/12', '192.0.0.0/24', '192.0.2.0/24', '192.88.99.0/24', '192.168.0.0/16',
            '198.18.0.0/15', '198.51.100.0/24', '203.0.113.0/24', '224.0.0.0/3'];
    } else {
        return false;
    }
    foreach ($bloqueios as $cidr) {
        [$rede, $bits] = explode('/', $cidr);
        if (prof_capa_prefixo($ip, $rede, (int) $bits)) return false;
    }
    return !defined('FILTER_FLAG_GLOBAL_RANGE') || filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_GLOBAL_RANGE) !== false;
}

function prof_capa_endereco(string $url): array
{
    if ($url === '' || strlen($url) > 2048 || preg_match('/[\x00-\x20\x7f]/', $url) || str_contains($url, chr(92))) {
        throw new ProfCapaInvalida('Cole um endereço de imagem válido.');
    }
    $partes = parse_url($url);
    $esquema = strtolower($partes['scheme'] ?? '');
    $host = strtolower($partes['host'] ?? '');
    $ipLiteral = str_starts_with($host, '[') && str_ends_with($host, ']') ? substr($host, 1, -1) : $host;
    if (!in_array($esquema, ['http', 'https'], true) || array_key_exists('user', $partes ?: []) || array_key_exists('pass', $partes ?: [])
        || (isset($partes['port']) && $partes['port'] !== ($esquema === 'https' ? 443 : 80))
        || (!filter_var($ipLiteral, FILTER_VALIDATE_IP)
            && !preg_match('/^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,62}$/D', $host))) {
        throw new ProfCapaInvalida('Use um endereço HTTP ou HTTPS público, na porta padrão.');
    }
    if (str_ends_with($host, '.localhost') || str_ends_with($host, '.local')) {
        throw new ProfCapaInvalida('Este endereço não é público.');
    }
    return ['esquema' => $esquema, 'host' => $host, 'dns' => $ipLiteral,
        'caminho' => $partes['path'] ?? '/', 'consulta' => isset($partes['query']) ? '?' . $partes['query'] : ''];
}

function prof_capa_destinos(string $host): array
{
    if (filter_var($host, FILTER_VALIDATE_IP)) return [$host];
    $registros = @dns_get_record($host . '.', DNS_A | DNS_AAAA);
    return array_values(array_unique(array_filter(array_map(fn($r) => $r['ip'] ?? $r['ipv6'] ?? null, $registros ?: []))));
}

function prof_capa_redirecionar(array $base, string $location): string
{
    if (preg_match('/^[a-z][a-z0-9+.-]*:/i', $location)) return $location;
    if (str_starts_with($location, '//')) return $base['esquema'] . ':' . $location;
    $origem = $base['esquema'] . '://' . $base['host'];
    if (str_starts_with($location, '/')) return $origem . $location;
    if (str_starts_with($location, '?')) return $origem . $base['caminho'] . $location;
    if (str_starts_with($location, '#')) return $origem . $base['caminho'] . $base['consulta'];
    $relativo = substr($base['caminho'], 0, strrpos($base['caminho'], '/') + 1) . $location;
    $partes = explode('?', $relativo, 2);
    $caminho = [];
    foreach (explode('/', $partes[0]) as $parte) {
        if ($parte === '..' && count($caminho) > 1) array_pop($caminho);
        elseif ($parte !== '.' && $parte !== '..') $caminho[] = $parte;
    }
    return $origem . (implode('/', $caminho) ?: '/') . (isset($partes[1]) ? '?' . $partes[1] : '');
}

/** O URL de transporte contém só o IP já conferido. Host e TLS mantêm o nome da origem. */
function prof_capa_conectar(array $origem, string $ip, float $tempo): array
{
    $destino = str_contains($ip, ':') ? "[$ip]" : $ip;
    $ctx = stream_context_create([
        'http' => ['method' => 'GET', 'protocol_version' => 1.1, 'follow_location' => 0, 'ignore_errors' => true, 'timeout' => $tempo,
            'header' => ['Host: ' . $origem['host'], 'Accept: image/jpeg, image/png, image/webp', 'Accept-Encoding: identity', 'Connection: close']],
        'ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'peer_name' => $origem['dns'], 'SNI_enabled' => true],
    ]);
    $io = @fopen($origem['esquema'] . '://' . $destino . $origem['caminho'] . $origem['consulta'], 'rb', false, $ctx);
    if ($io === false) throw new ProfCapaInvalida('Não foi possível baixar a imagem.');
    $cabecalhos = stream_get_meta_data($io)['wrapper_data'] ?? [];
    return [$cabecalhos, $io];
}

/** Valida o destino de cada salto antes de abrir a conexão. Injeção de transporte só nos testes locais. */
function prof_capa_baixar(string $url, ?callable $resolver = null, ?callable $conectar = null): string
{
    $resolver ??= 'prof_capa_destinos';
    $conectar ??= 'prof_capa_conectar';
    $prazo = hrtime(true) + 8_000_000_000;
    for ($salto = 0; $salto <= 3; $salto++) {
        $origem = prof_capa_endereco($url);
        $ips = $resolver($origem['dns']);
        if (!$ips) throw new ProfCapaInvalida('Não foi possível localizar o endereço da imagem.');
        foreach ($ips as $ip) {
            if (!prof_capa_ip_publico($ip)) throw new ProfCapaInvalida('Este endereço não é público.');
        }
        $tempo = ($prazo - hrtime(true)) / 1e9;
        if ($tempo <= 0) throw new ProfCapaInvalida('O download demorou mais de 8 segundos.');
        usort($ips, fn($a, $b) => str_contains($a, ':') <=> str_contains($b, ':'));
        [$cabecalhos, $io] = $conectar($origem, $ips[0], $tempo);
        try {
            $status = 0;
            $location = [];
            foreach ($cabecalhos as $linha) {
                if (preg_match('~^HTTP/\S+\s+(\d{3})~i', $linha, $m)) $status = (int) $m[1];
                if (stripos($linha, 'Location:') === 0) $location[] = trim(substr($linha, 9));
            }
            if (in_array($status, [301, 302, 303, 307, 308], true)) {
                if ($salto === 3 || count($location) !== 1 || $location[0] === '') throw new ProfCapaInvalida('A imagem passou por redirecionamentos demais ou inválidos.');
                $url = prof_capa_redirecionar($origem, $location[0]);
                continue;
            }
            if ($status !== 200) throw new ProfCapaInvalida('O endereço não devolveu uma imagem disponível.');
            foreach ($cabecalhos as $linha) {
                if (preg_match('/^Content-Length:\s*(\d+)\s*$/i', $linha, $m) && (float) $m[1] > PROF_CAPA_MAX) {
                    throw new ProfCapaInvalida('A imagem passa do limite de 5 MB.');
                }
            }
            $bytes = stream_get_contents($io, PROF_CAPA_MAX + 1);
            if (hrtime(true) > $prazo || !empty(stream_get_meta_data($io)['timed_out'])) throw new ProfCapaInvalida('O download demorou mais de 8 segundos.');
            if (!is_string($bytes) || strlen($bytes) > PROF_CAPA_MAX) throw new ProfCapaInvalida('A imagem passa do limite de 5 MB.');
            $tipo = prof_capa_tipo($bytes);
            $info = $tipo === null ? false : @getimagesizefromstring($bytes);
            if ($info === false || $info['mime'] !== "image/$tipo" || $info[0] * $info[1] > 40_000_000) {
                throw new ProfCapaInvalida('Use uma imagem JPG, PNG ou WebP válida.');
            }
            return $bytes;
        } finally {
            fclose($io);
        }
    }
    throw new ProfCapaInvalida('Não foi possível baixar a imagem.');
}

/** O relógio do processo pai também limita DNS, TLS e cabeçalhos lentos. */
function prof_capa_baixar_com_prazo(string $url): string
{
    prof_capa_endereco($url);
    if (!function_exists('proc_open')) throw new ProfCapaInvalida('A capa por link está indisponível neste servidor.');
    $arquivo = tempnam(sys_get_temp_dir(), 'aula-capa-');
    if ($arquivo === false) throw new ProfCapaInvalida('Não foi possível preparar o download.');
    $php = in_array(PHP_SAPI, ['cli', 'cli-server'], true) ? PHP_BINARY : 'php';
    $prazo = hrtime(true) + 8_000_000_000;
    $processo = null;
    try {
        $processo = @proc_open([$php, PROF_RAIZ . '/tools/professor-baixar-capa.php'],
            [0 => ['pipe', 'r'], 1 => ['file', $arquivo, 'wb'], 2 => ['file', PHP_OS_FAMILY === 'Windows' ? 'NUL' : '/dev/null', 'w']], $pipes);
        if (!is_resource($processo)) throw new ProfCapaInvalida('Não foi possível iniciar o download.');
        fwrite($pipes[0], $url);
        fclose($pipes[0]);
        do {
            if (hrtime(true) >= $prazo) {
                proc_terminate($processo, 9);
                throw new ProfCapaInvalida('O download demorou mais de 8 segundos.');
            }
            if (!proc_get_status($processo)['running']) break;
            usleep(20000);
        } while (true);
        $saida = file_get_contents($arquivo, false, null, 0, PROF_CAPA_MAX + 6);
        if (is_string($saida) && str_starts_with($saida, "OK\n") && strlen($saida) <= PROF_CAPA_MAX + 3) return substr($saida, 3);
        throw new ProfCapaInvalida(is_string($saida) && str_starts_with($saida, "ERRO\n")
            ? substr($saida, 5, 240) : 'Não foi possível baixar a imagem.');
    } finally {
        if (is_resource($processo)) proc_close($processo);
        unlink($arquivo);
    }
}
