<?php
// Área do professor: regras comuns (contas, bloqueio, tipos de arquivo, links, catálogo).
declare(strict_types=1);
require_once __DIR__ . '/secoes.php';

const PROF_RAIZ = __DIR__ . '/..';
// Hash de uma senha aleatória descartada: usuário inexistente também passa por password_verify,
// para o tempo de resposta não revelar se a conta existe.
const PROF_HASH_FALSO = '$2y$12$AViQOg2dPMowzt80nAlFP.VFeLc/CoKMw6AHvSATGbUl4wsQzBROW';

function prof_config(): array
{
    static $config = null;
    if ($config !== null) return $config;
    $config = require __DIR__ . '/config.php';
    $local = prof_caminho('config_local');
    if (is_file($local)) {
        $extra = require $local;
        if (is_array($extra)) $config = array_replace($config, $extra);
    }
    if (getenv('PROF_SESSAO_SEGUNDOS')) $config['sessao_segundos'] = (int) getenv('PROF_SESSAO_SEGUNDOS');
    return $config;
}

/** Caminho de 'dados', 'enviados', 'catalogo' ou 'config_local'. Em teste, tudo fica em PROF_TESTE_DIR. */
function prof_caminho(string $qual): string
{
    $teste = getenv('PROF_TESTE_DIR');
    $base = $teste ?: null;
    $caminho = match ($qual) {
        'dados' => $base ? "$base/dados" : __DIR__ . '/dados',
        'enviados' => $base ? "$base/enviados" : PROF_RAIZ . '/materiais/enviados',
        'catalogo' => $base ? "$base/professor.json" : __DIR__ . '/dados/catalogo.json',
        'ajustes' => $base ? "$base/ajustes.json" : __DIR__ . '/dados/ajustes.json',
        'secoes' => $base ? "$base/secoes.json" : __DIR__ . '/dados/secoes.json',
        'config_local' => $base ? "$base/config.local.php" : __DIR__ . '/config.local.php',
        default => throw new InvalidArgumentException("caminho desconhecido: $qual"),
    };
    if (in_array($qual, ['dados', 'enviados'], true) && !is_dir($caminho)) mkdir($caminho, 0775, true);
    return $caminho;
}

function prof_conta(string $usuario): ?array
{
    $conta = prof_config()['contas'][$usuario] ?? null;
    if (!is_array($conta) || ($conta['papel'] ?? '') !== 'admin' || empty($conta['hash'])) return null;
    return $conta + ['usuario' => $usuario];
}

function prof_json_ler(string $arquivo): array
{
    $dados = is_file($arquivo) ? json_decode((string) file_get_contents($arquivo), true) : null;
    return is_array($dados) ? $dados : [];
}

function prof_json_gravar(string $arquivo, array $dados): void
{
    $temporario = $arquivo . '.' . bin2hex(random_bytes(4)) . '.tmp';
    $json = json_encode($dados, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT | JSON_THROW_ON_ERROR);
    if (file_put_contents($temporario, $json) !== strlen($json) || !rename($temporario, $arquivo)) {
        if (is_file($temporario)) unlink($temporario);
        throw new RuntimeException('Não foi possível salvar os dados.');
    }
}

/** @return resource */
function prof_abrir_trava(string $nome)
{
    $trava = fopen(prof_caminho('dados') . "/$nome.lock", 'c');
    if ($trava === false || !flock($trava, LOCK_EX)) throw new RuntimeException('Não foi possível travar os dados.');
    return $trava;
}

/** Roda $f com a trava exclusiva de um arquivo em dados/. */
function prof_com_trava(string $nome, callable $f): mixed
{
    $trava = prof_abrir_trava($nome);
    try {
        return $f();
    } finally {
        flock($trava, LOCK_UN);
        fclose($trava);
    }
}

/** 'ok', 'invalido' ou 'bloqueado'. Erros contam por IP; 5 erros em 15 min bloqueiam o IP por 15 min. */
function prof_login(string $usuario, string $senha, string $ip): string
{
    $regra = prof_config()['bloqueio'];
    $arquivo = prof_caminho('dados') . '/bloqueios.json';
    $chave = hash('sha256', $ip);
    return prof_com_trava('bloqueios', function () use ($usuario, $senha, $regra, $arquivo, $chave) {
        $agora = time();
        $todos = prof_json_ler($arquivo);
        $registro = $todos[$chave] ?? ['falhas' => [], 'ate' => 0];
        if ($registro['ate'] > $agora) return 'bloqueado';

        $conta = prof_conta($usuario);
        $certo = password_verify($senha, $conta['hash'] ?? PROF_HASH_FALSO) && $conta !== null;
        if ($certo) {
            unset($todos[$chave]);
            prof_json_gravar($arquivo, $todos);
            return 'ok';
        }
        $registro['falhas'] = array_values(array_filter($registro['falhas'], fn($t) => $t > $agora - $regra['janela']));
        $registro['falhas'][] = $agora;
        if (count($registro['falhas']) >= $regra['tentativas']) {
            $registro = ['falhas' => [], 'ate' => $agora + $regra['duracao']];
        }
        $todos[$chave] = $registro;
        // Descarta registros vencidos para o arquivo não crescer.
        $todos = array_filter($todos, fn($r) => $r['ate'] > $agora || array_filter($r['falhas'], fn($t) => $t > $agora - $regra['janela']));
        prof_json_gravar($arquivo, $todos);
        return 'invalido';
    });
}

/** 'pdf', 'mp4', 'mp3' ou null, pelos primeiros bytes (o PHP local não tem fileinfo). */
function prof_tipo_arquivo(string $caminho): ?string
{
    $inicio = (string) @file_get_contents($caminho, false, null, 0, 12);
    if (str_starts_with($inicio, '%PDF')) return 'pdf';
    if (strlen($inicio) >= 8 && substr($inicio, 4, 4) === 'ftyp') return 'mp4';
    if (str_starts_with($inicio, 'ID3')) return 'mp3';
    if (strlen($inicio) >= 2 && ord($inicio[0]) === 0xFF && (ord($inicio[1]) & 0xE0) === 0xE0) return 'mp3';
    return null;
}

/** ['servico','id','url','incorporar'] para YouTube, Google Drive e Vimeo; null para o resto. */
function prof_link_video(string $url): ?array
{
    $partes = parse_url(trim($url));
    if (!$partes || !in_array(strtolower($partes['scheme'] ?? ''), ['http', 'https'], true)) return null;
    $host = strtolower($partes['host'] ?? '');
    $caminho = $partes['path'] ?? '';
    parse_str($partes['query'] ?? '', $consulta);
    $id = null;
    $servico = null;
    if (in_array($host, ['youtube.com', 'www.youtube.com', 'm.youtube.com'], true)) {
        $servico = 'youtube';
        if ($caminho === '/watch') $id = is_string($consulta['v'] ?? null) ? $consulta['v'] : null;
        elseif (preg_match('~^/(?:shorts|embed|live)/([^/]+)~', $caminho, $m)) $id = $m[1];
    } elseif ($host === 'youtu.be') {
        $servico = 'youtube';
        $id = ltrim($caminho, '/');
    } elseif ($host === 'drive.google.com' && preg_match('~^/file/d/([A-Za-z0-9_-]+)~', $caminho, $m)) {
        $servico = 'drive';
        $id = $m[1];
    } elseif (in_array($host, ['vimeo.com', 'www.vimeo.com'], true) && preg_match('~^/(\d+)~', $caminho, $m)) {
        $servico = 'vimeo';
        $id = $m[1];
    } elseif ($host === 'player.vimeo.com' && preg_match('~^/video/(\d+)~', $caminho, $m)) {
        $servico = 'vimeo';
        $id = $m[1];
    }
    if ($servico === 'youtube' && !preg_match('/^[A-Za-z0-9_-]{11}$/', (string) $id)) return null;
    if ($servico === null || $id === null || $id === '') return null;
    return match ($servico) {
        'youtube' => ['servico' => 'youtube', 'id' => $id, 'url' => "https://www.youtube.com/watch?v=$id", 'incorporar' => "https://www.youtube-nocookie.com/embed/$id"],
        'drive' => ['servico' => 'drive', 'id' => $id, 'url' => "https://drive.google.com/file/d/$id/view", 'incorporar' => "https://drive.google.com/file/d/$id/preview"],
        'vimeo' => ['servico' => 'vimeo', 'id' => $id, 'url' => "https://vimeo.com/$id", 'incorporar' => "https://player.vimeo.com/video/$id"],
    };
}

/** Id curto e único a partir do título; não repete ids do catálogo original nem os passados. */
function prof_slug(string $titulo, array $idsExistentes): string
{
    $troca = ['á'=>'a','à'=>'a','â'=>'a','ã'=>'a','ä'=>'a','é'=>'e','è'=>'e','ê'=>'e','ë'=>'e','í'=>'i','ì'=>'i','î'=>'i','ï'=>'i',
        'ó'=>'o','ò'=>'o','ô'=>'o','õ'=>'o','ö'=>'o','ú'=>'u','ù'=>'u','û'=>'u','ü'=>'u','ç'=>'c','ñ'=>'n',
        'Á'=>'a','À'=>'a','Â'=>'a','Ã'=>'a','Ä'=>'a','É'=>'e','È'=>'e','Ê'=>'e','Ë'=>'e','Í'=>'i','Ì'=>'i','Î'=>'i','Ï'=>'i',
        'Ó'=>'o','Ò'=>'o','Ô'=>'o','Õ'=>'o','Ö'=>'o','Ú'=>'u','Ù'=>'u','Û'=>'u','Ü'=>'u','Ç'=>'c','Ñ'=>'n'];
    $base = strtolower(strtr($titulo, $troca));
    $base = trim((string) preg_replace('/[^a-z0-9]+/', '-', $base), '-');
    if ($base === '') $base = 'material';
    $usados = array_flip(array_merge($idsExistentes, array_keys(prof_json_ler(PROF_RAIZ . '/materiais/documento/materiais.json'))));
    for ($n = 1; ; $n++) {
        $sufixo = $n === 1 ? '' : "-$n";
        $id = rtrim(substr($base, 0, 60 - strlen($sufixo)), '-') . $sufixo;
        if (!isset($usados[$id])) return $id;
    }
}

/** Nome da disciplina => seção da página de Materiais e valor do filtro (data-disc). */
function prof_disciplinas(): array
{
    $disciplinas = [];
    foreach (prof_taxonomia()['disciplinas'] as $id => $d) $disciplinas[$d['nome']] = ['secao' => $d['padrao'] ?? '', 'disc' => $id];
    return $disciplinas;
}

function prof_tipos(): array
{
    return ['Slides', 'Lista', 'Prova', 'Notas de aula', 'Vídeo', 'Áudio'];
}

function prof_catalogo_ler(): array
{
    return prof_json_ler(prof_caminho('catalogo'));
}

/** Altera o catálogo sob trava: $f recebe o catálogo e devolve o novo. */
function prof_catalogo_alterar(callable $f): array
{
    return prof_com_trava('catalogo', function () use ($f) {
        $novo = $f(prof_catalogo_ler());
        prof_json_gravar(prof_caminho('catalogo'), $novo);
        return $novo;
    });
}

function prof_registrar(string $conta, string $acao, string $id): void
{
    $linha = date('c') . "\t$conta\t$acao\t" . str_replace(["\t", "\n", "\r"], ' ', $id) . "\n";
    file_put_contents(prof_caminho('dados') . '/registro.log', $linha, FILE_APPEND | LOCK_EX);
}

// ---------- Sessão ----------

function prof_https(): bool
{
    return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || ($_SERVER['SERVER_PORT'] ?? '') === '443';
}

/** Abre a sessão da área do professor (cookie aula_prof só em /professor/). */
function prof_sessao_abrir(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) return;
    $pasta = prof_caminho('dados') . '/sessoes';
    if (!is_dir($pasta)) mkdir($pasta, 0700, true);
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    ini_set('session.gc_maxlifetime', (string) prof_config()['sessao_segundos']);
    // A pasta de sessões é própria: a limpeza não pode depender do sistema (no Debian ela vem desligada).
    ini_set('session.gc_probability', '1');
    ini_set('session.gc_divisor', getenv('PROF_SESSAO_GC') ? '1' : '100');
    session_save_path($pasta);
    session_name('aula_prof');
    session_set_cookie_params(['lifetime' => 0, 'path' => '/professor/', 'httponly' => true, 'samesite' => 'Strict', 'secure' => prof_https()]);
    session_start();
}

/**
 * Marca "há alguém logado" para o menu das outras páginas trocar Login por Painel (js/navigation.js).
 * Não guarda segredo nem dá acesso: quem entra no painel é a sessão aula_prof, que só vale em /professor/.
 * Vence junto com a sessão (sessao_segundos sem uso) e é renovada a cada uso do painel.
 */
function prof_marca(bool $logado): void
{
    if (headers_sent()) return;
    if (!$logado && !isset($_COOKIE['aula_prof_logado'])) return;
    setcookie('aula_prof_logado', $logado ? '1' : '', [
        'expires' => $logado ? time() + prof_config()['sessao_segundos'] : time() - 3600,
        'path' => '/', 'httponly' => false, 'samesite' => 'Lax', 'secure' => prof_https(),
    ]);
}

/** Usuário logado ou null. Renova a validade; expira após sessao_segundos sem uso. */
function prof_sessao(): ?string
{
    if (session_status() !== PHP_SESSION_ACTIVE && !isset($_COOKIE['aula_prof'])) { prof_marca(false); return null; }
    prof_sessao_abrir();
    $usuario = $_SESSION['usuario'] ?? null;
    if (!is_string($usuario)) { prof_marca(false); return null; }
    $agora = time();
    if ($agora - (int) ($_SESSION['ultimo'] ?? 0) > prof_config()['sessao_segundos'] || prof_conta($usuario) === null) {
        prof_sair();
        return null;
    }
    $_SESSION['ultimo'] = $agora;
    prof_marca(true);
    return $usuario;
}

function prof_entrar(string $usuario): void
{
    prof_sessao_abrir();
    session_regenerate_id(true);
    $_SESSION = ['usuario' => $usuario, 'ultimo' => time(), 'csrf' => bin2hex(random_bytes(32))];
    prof_marca(true);
}

function prof_sair(): void
{
    prof_sessao_abrir();
    $_SESSION = [];
    setcookie('aula_prof', '', ['expires' => time() - 3600, 'path' => '/professor/', 'httponly' => true, 'samesite' => 'Strict', 'secure' => prof_https()]);
    $_COOKIE['aula_prof_logado'] ??= '1'; // apaga mesmo se o navegador não a mandou
    prof_marca(false);
    session_destroy();
}

function prof_csrf(): string
{
    prof_sessao_abrir();
    if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
    return $_SESSION['csrf'];
}

function prof_csrf_ok(?string $token): bool
{
    return is_string($token) && !empty($_SESSION['csrf']) && hash_equals($_SESSION['csrf'], $token);
}

function prof_texto(?string $valor): string
{
    return htmlspecialchars((string) $valor, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}
// ---------- Envios em partes ----------

const PROF_EXTENSOES = ['pdf' => 'pdf', 'mp4' => 'mp4', 'mp3' => 'mp3'];

function prof_apagar_pasta(string $pasta): void
{
    if (!is_dir($pasta)) return;
    foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator($pasta, FilesystemIterator::SKIP_DOTS), RecursiveIteratorIterator::CHILD_FIRST) as $item) {
        $item->isDir() ? rmdir($item->getPathname()) : unlink($item->getPathname());
    }
    rmdir($pasta);
}

function prof_tamanho_pasta(string $pasta): int
{
    $total = 0;
    if (!is_dir($pasta)) return 0;
    foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator($pasta, FilesystemIterator::SKIP_DOTS)) as $item) {
        if ($item->isFile()) $total += $item->getSize();
    }
    return $total;
}

function prof_pasta_envio(string $envio): ?string
{
    return preg_match('/^[a-f0-9]{16}$/', $envio) ? prof_caminho('dados') . "/tmp/$envio" : null;
}

/** Apaga envios iniciados há mais de 24 h. */
function prof_limpar_envios(): void
{
    $base = prof_caminho('dados') . '/tmp';
    if (!is_dir($base)) return;
    foreach (glob("$base/*", GLOB_ONLYDIR) ?: [] as $pasta) {
        $info = prof_json_ler("$pasta/info.json");
        if ((int) ($info['criado'] ?? 0) < time() - 24 * 3600) prof_apagar_pasta($pasta);
    }
}

/** Lê o info.json de um envio da conta; null se não existe ou é de outra conta. */
function prof_envio_info(string $envio, string $usuario): ?array
{
    $pasta = prof_pasta_envio($envio);
    $info = $pasta ? prof_json_ler("$pasta/info.json") : [];
    return ($info['usuario'] ?? null) === $usuario ? $info + ['pasta' => $pasta] : null;
}

// ---------- Publicação ----------

function prof_caracteres(string $texto): int
{
    return (int) preg_match_all('/./su', $texto);
}

function prof_tamanho_legivel(int $bytes): string
{
    if ($bytes < 1024 * 1024) return max(1, (int) round($bytes / 1024)) . ' KB';
    if ($bytes < 1024 * 1024 * 1024) return str_replace('.', ',', (string) round($bytes / 1024 / 1024, 1)) . ' MB';
    return str_replace('.', ',', (string) round($bytes / 1024 / 1024 / 1024, 1)) . ' GB';
}

function prof_capa_tipo(string $bytes): ?string
{
    if (str_starts_with($bytes, "\xFF\xD8\xFF")) return 'jpeg';
    if (str_starts_with($bytes, "\x89PNG\r\n\x1A\n")) return 'png';
    if (str_starts_with($bytes, 'RIFF') && substr($bytes, 8, 4) === 'WEBP') return 'webp';
    return null;
}

/** O painel normaliza as capas no navegador antes de salvar. */
function prof_capa_bytes(string $dataUrl): ?string
{
    if (strlen($dataUrl) > 1400000 || !preg_match('~^data:image/(jpeg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$~D', $dataUrl, $m)) return null;
    $bytes = base64_decode($m[2], true);
    return $bytes !== false && strlen($bytes) <= 1024 * 1024 && prof_capa_tipo($bytes) === $m[1] ? $bytes : null;
}

function prof_capa_apagar(string $base): void
{
    foreach (['jpg', 'png', 'webp'] as $ext) {
        if (is_file("$base.$ext")) unlink("$base.$ext");
    }
}

function prof_capa_gravar(string $base, string $bytes): string
{
    $tipo = prof_capa_tipo($bytes);
    $ext = $tipo === 'jpeg' ? 'jpg' : $tipo;
    if ($ext === null) throw new InvalidArgumentException('Imagem inválida.');
    $temporario = $base . '.' . bin2hex(random_bytes(6)) . '.tmp';
    if (file_put_contents($temporario, $bytes) !== strlen($bytes) || !rename($temporario, "$base.$ext")) {
        if (is_file($temporario)) unlink($temporario);
        throw new RuntimeException('Não foi possível salvar a capa.');
    }
    foreach (array_diff(['jpg', 'png', 'webp'], [$ext]) as $antiga) {
        if (is_file("$base.$antiga")) unlink("$base.$antiga");
    }
    return $ext . '?v=' . substr(hash('sha256', $bytes), 0, 12);
}

/**
 * Confere os campos de publicar. Devolve [campos normalizados, mensagem de erro ou ''].
 * O material atual fornece a classificação para clientes que ainda omitem esses campos.
 */
function prof_validar_campos(array $d, array $opcoes = []): array
{
    $maxTopicos = $opcoes['max_topicos'] ?? 6;
    $texto = fn($c) => trim(is_string($d[$c] ?? null) ? $d[$c] : '');
    $c = ['disciplina' => $texto('disciplina'), 'tipo' => $texto('tipo'), 'titulo' => $texto('titulo'), 'autor' => $texto('autor'), 'resumo' => $texto('resumo')];
    $t = prof_taxonomia();
    $anterior = isset($opcoes['atual']) ? prof_classificar($opcoes['atual'], $t) : [];
    $disc = $texto('disciplina_id') ?: $c['disciplina'] ?: ($anterior['disciplina_id'] ?? '');
    $id = prof_disciplina_id($disc, $t['disciplinas']);
    if ($id === '') return [$c, 'Escolha a disciplina.'];
    $secao = prof_secao_principal($texto('secao') ?: ($anterior['secao'] ?? $t['disciplinas'][$id]['padrao'] ?? ''));
    if (!isset($t['secoes'][$secao])) return [$c, 'Escolha a seção.'];
    $c['secao'] = $secao;
    $c['disciplina_id'] = $id;
    $c['disciplina'] = $t['disciplinas'][$id]['nome'];
    if (!empty($opcoes['site']) && $id === ($anterior['disciplina_id'] ?? '')) {
        unset($c['disciplina_id'], $c['disciplina']);
    }
    if (!empty($opcoes['site']) && $secao === ($anterior['secao'] ?? '')) unset($c['secao']);
    if (!in_array($c['tipo'], $opcoes['tipos'] ?? prof_tipos(), true)) return [$c, 'Escolha o tipo.'];
    $n = prof_caracteres($c['titulo']);
    if ($n < 3 || $n > 120) return [$c, 'O título precisa ter de 3 a 120 caracteres.'];
    if (prof_caracteres($c['autor']) > 120) return [$c, 'O autor pode ter até 120 caracteres.'];
    $n = prof_caracteres($c['resumo']);
    if ($n < 1 || $n > 300) return [$c, 'O resumo precisa ter de 1 a 300 caracteres.'];
    $topicos = is_array($d['topicos'] ?? null) ? $d['topicos'] : [];
    $topicos = array_values(array_filter(array_map(fn($t) => is_string($t) ? trim($t) : '', $topicos), fn($t) => $t !== ''));
    if (count($topicos) > $maxTopicos) return [$c, "Use até $maxTopicos tópicos."];
    foreach ($topicos as $t) if (prof_caracteres($t) > 60) return [$c, 'Cada tópico pode ter até 60 caracteres.'];
    $c['topicos'] = $topicos;
    $grupos = [];
    foreach ((is_array($d['relacionados'] ?? null) ? $d['relacionados'] : []) as $grupo) {
        if (!is_array($grupo)) return [$c, 'Atividade relacionada inválida.'];
        $links = [];
        foreach ($grupo as $link) {
            $rotulo = is_string($link['rotulo'] ?? null) ? trim($link['rotulo']) : '';
            $url = is_string($link['url'] ?? null) ? $link['url'] : '';
            if ($rotulo === '' || prof_caracteres($rotulo) > 80 || !preg_match('~^\.\./[a-z0-9][a-z0-9/_-]*(?:\?[a-z0-9=&_-]*)?$~i', $url) || strpos($url, '..', 3) !== false) {
                return [$c, 'As atividades relacionadas precisam ser páginas do próprio site.'];
            }
            $links[] = ['rotulo' => $rotulo, 'url' => $url];
        }
        if ($links) $grupos[] = $links;
    }
    // 12: o livro de Cálculo III tem 10 atividades relacionadas, e editar não pode cortar nenhuma.
    $c['relacionados'] = array_slice($grupos, 0, 12);
    return [$c, ''];
}
// ---------- Páginas públicas ----------

/** Materiais publicados (sem ocultos e sem ids do catálogo original), só com os campos públicos. */
function prof_catalogo_publico(): array
{
    $originais = prof_json_ler(PROF_RAIZ . '/materiais/documento/materiais.json');
    $limiteNovo = time() - prof_config()['novo_dias'] * 86400;
    $lista = [];
    $t = prof_taxonomia();
    foreach (prof_catalogo_ler() as $id => $e) {
        $c = prof_classificar($e, $t);
        if ($c['oculto'] || isset($originais[$id])) continue;
        $publico = array_intersect_key($e, array_flip(['id', 'titulo', 'disciplina', 'tipo', 'autor', 'resumo', 'metadados', 'topicos', 'relacionados', 'secao', 'arquivos', 'capa', 'criado_em']));
        $publico['disciplina'] = $c['disciplina'];
        $publico['secao'] = $c['secao'];
        $publico['disc'] = $c['disciplina_id'];
        $publico['novo'] = strtotime($e['criado_em'] ?? '') >= $limiteNovo;
        $lista[$id] = $publico;
    }
    uasort($lista, fn($a, $b) => strcmp($a['criado_em'], $b['criado_em']));
    return $lista;
}

// ---------- Materiais do site (materiais/documento/materiais.json) ----------
// O arquivo original nunca é alterado: as edições do painel ficam em dados/ajustes.json, aplicadas por cima.

const PROF_CAMPOS_AJUSTE = ['disciplina', 'disciplina_id', 'secao', 'tipo', 'titulo', 'autor', 'resumo', 'topicos', 'relacionados', 'capa', 'oculto'];

function prof_site_originais(): array
{
    return prof_json_ler(PROF_RAIZ . '/materiais/documento/materiais.json');
}

/** Tipos do painel mais os que os materiais do site já usam (Enunciado, Gabarito…). */
function prof_site_tipos(): array
{
    $tipos = prof_tipos();
    foreach (prof_site_originais() as $e) if (is_string($e['tipo'] ?? null)) $tipos[] = $e['tipo'];
    return array_values(array_unique($tipos));
}

function prof_ajustes_ler(): array
{
    return prof_json_ler(prof_caminho('ajustes'));
}

/** Altera os ajustes sob trava: $f recebe os ajustes e devolve os novos. */
function prof_ajustes_alterar(callable $f): array
{
    return prof_com_trava('ajustes', function () use ($f) {
        $novo = $f(prof_ajustes_ler());
        prof_json_gravar(prof_caminho('ajustes'), $novo);
        return $novo;
    });
}

/** Material do site com o ajuste por cima (só os campos editáveis). */
function prof_site_aplicar(array $original, ?array $ajuste): array
{
    foreach (PROF_CAMPOS_AJUSTE as $campo) {
        if (is_array($ajuste) && array_key_exists($campo, $ajuste)) $original[$campo] = $ajuste[$campo];
    }
    return $original;
}

/** Catálogo do site como o público vê: ajustes aplicados, ocultos fora. */
function prof_site_publico(): array
{
    $ajustes = prof_ajustes_ler();
    $lista = [];
    $t = prof_taxonomia();
    foreach (prof_site_originais() as $id => $e) {
        $m = prof_site_aplicar($e, $ajustes[$id] ?? null);
        $c = prof_classificar($m, $t);
        if (!$c['oculto']) $lista[$id] = array_replace($m, ['disciplina' => $c['disciplina']]);
    }
    return $lista;
}

/**
 * Itens escritos direto na página de Materiais, fora do catálogo: listas de PDFs (.exam-row), blocos
 * article.mat-card e botões de recurso da seção (Listas resolvidas). São lidos da própria página a cada
 * pedido, então o que for acrescentado ao HTML aparece no painel sem outro passo, mas só para consulta.
 * Material novo vai para materiais.json (cartão documento/?id=), para o professor poder editá-lo.
 * Os cartões do catálogo (a.mat-card → documento/?id=) ficam de fora: o painel já os lista com edição.
 */
function prof_pagina_itens(): array
{
    $arquivo = PROF_RAIZ . '/materiais/index.html';
    if (!is_file($arquivo)) return [];
    $doc = new DOMDocument();
    $anterior = libxml_use_internal_errors(true);
    $doc->loadHTML('<?xml encoding="utf-8"?>' . file_get_contents($arquivo), LIBXML_NONET);
    libxml_clear_errors();
    libxml_use_internal_errors($anterior);
    $xp = new DOMXPath($doc);
    $classe = fn(string $c) => "contains(concat(' ', normalize-space(@class), ' '), ' $c ')";
    $texto = fn(?DOMNode $n) => $n ? trim(preg_replace('/\s+/u', ' ', $n->textContent)) : '';
    $url = function (string $href): string {
        if ($href === '' || preg_match('~^(?:[a-z]+:|//|/)~i', $href)) return $href;
        return '/materiais/' . ltrim($href, './');
    };
    $itens = [];
    foreach ($xp->query("//section[@id and {$classe('mat-section')}]") as $secao) {
        $id = $secao->getAttribute('id');
        $nos = $xp->query(".//*[{$classe('exam-row')}] | .//article[{$classe('mat-card')}] | .//a[@data-recurso-secao]", $secao);
        foreach ($nos as $no) {
            $link = $no->nodeName === 'a' ? $no : $xp->query('.//a[@href]', $no)->item(0);
            $href = $link ? $url($link->getAttribute('href')) : '';
            if (str_contains($href, 'documento/?id=')) continue;
            if ($no->nodeName === 'a') { $titulo = $texto($xp->query('.//h2', $secao)->item(0)) ?: $texto($no); $descricao = $texto($no); }
            elseif ($no->nodeName === 'article') { $titulo = $texto($xp->query('.//h3', $no)->item(0)); $descricao = $texto($xp->query('.//p[not(@class)]', $no)->item(0)); }
            else { $titulo = $texto($xp->query('.//strong', $no)->item(0)); $descricao = $texto($xp->query('.//p', $no)->item(0)); }
            $grupo = $xp->query("ancestor::article[{$classe('exam-sem')}]/h4", $no)->item(0);
            if ($titulo === '') continue;
            $itens[] = ['secao' => $id, 'secao_nome' => $texto($xp->query('.//h2', $secao)->item(0)),
                'grupo' => $texto($grupo), 'titulo' => $titulo, 'descricao' => preg_match('/^.{0,200}/us', $descricao, $m) ? $m[0] : '', 'url' => $href];
        }
    }
    return $itens;
}

/** Ajustes só com os campos públicos, para os cartões da página de Materiais. */
function prof_ajustes_publicos(): array
{
    $originais = prof_site_originais();
    $lista = [];
    foreach (prof_ajustes_ler() as $id => $a) {
        if (!isset($originais[$id]) || !is_array($a)) continue;
        $lista[$id] = array_intersect_key($a, array_flip(PROF_CAMPOS_AJUSTE));
        $lista[$id]['oculto'] = !empty($a['oculto']);
    }
    return $lista;
}

/** Endereço de incorporação só se for de um serviço aceito (defesa contra catálogo adulterado). */
function prof_incorporar_seguro(string $url): ?string
{
    return preg_match('~^https://(?:www\.youtube-nocookie\.com/embed/[A-Za-z0-9_-]{11}|drive\.google\.com/file/d/[A-Za-z0-9_-]+/preview|player\.vimeo\.com/video/\d+)$~', $url) ? $url : null;
}
