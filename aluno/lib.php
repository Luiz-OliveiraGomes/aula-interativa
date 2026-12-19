<?php
// Conta do aluno com código da turma: turmas, contas, sessão, limite de tentativas e progresso.
// Os dados ficam em aluno/dados/ (fora do git, sem acesso pela web). Em teste, em ALUNO_TESTE_DIR.
// Desenho e decisões: docs/login-aluno.md.
declare(strict_types=1);
require_once dirname(__DIR__) . '/professor/lib.php';

require_once __DIR__ . '/lib-quiz.php'; // quiz da aula (docs/quiz-aula.md)

// Sem letras e números que se confundem (I, L, O, 0, 1).
const ALUNO_ALFABETO = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

function aluno_config(): array
{
    return [
        'sessao_segundos' => (int) (getenv('ALUNO_SESSAO_SEGUNDOS') ?: 12 * 3600), // sem "continuar conectado"
        'lembrar_segundos' => 30 * 86400,                                          // com "continuar conectado"
        'janela' => 15 * 60,          // janela e duração do bloqueio por tentativas erradas
        'tentativas_usuario' => 5,    // senhas erradas por usuário
        'tentativas_ip' => 30,        // senhas erradas por IP (laboratórios dividem o mesmo IP)
        'tentativas_codigo' => 20,    // códigos de turma errados por IP
        'max_atividades' => 400,
        'max_questoes' => 3000,
    ];
}

/** 'dados', 'turmas', 'alunos', 'progresso', 'sessoes' ou 'bloqueios'. */
function aluno_caminho(string $qual): string
{
    $base = getenv('ALUNO_TESTE_DIR') ?: __DIR__ . '/dados';
    $caminho = match ($qual) {
        'dados' => $base,
        'turmas' => "$base/turmas.json",
        'alunos' => "$base/alunos.json",
        'bloqueios' => "$base/bloqueios.json",
        'progresso' => "$base/progresso",
        'sessoes' => "$base/sessoes",
        default => throw new InvalidArgumentException("caminho desconhecido: $qual"),
    };
    if (!is_dir($base)) mkdir($base, 0700, true);
    if (in_array($qual, ['progresso', 'sessoes'], true) && !is_dir($caminho)) mkdir($caminho, 0700, true);
    return $caminho;
}

/** Roda $f com a trava exclusiva $arquivoTrava. */
function aluno_com_trava(string $arquivoTrava, callable $f): mixed
{
    $trava = fopen($arquivoTrava, 'c');
    if ($trava === false || !flock($trava, LOCK_EX)) throw new RuntimeException('Não foi possível travar os dados.');
    try {
        return $f();
    } finally {
        flock($trava, LOCK_UN);
        fclose($trava);
    }
}

// ---------- Turmas e contas (turmas.json e alunos.json, sob a mesma trava) ----------

function aluno_turmas(): array
{
    return prof_json_ler(aluno_caminho('turmas'));
}

function aluno_alunos(): array
{
    return prof_json_ler(aluno_caminho('alunos'));
}

/**
 * Altera turmas e alunos sob uma trava só: $f(&$turmas, &$alunos) devolve o resultado.
 * Grava só o que mudou, sempre por arquivo temporário e rename.
 */
function aluno_contas_alterar(callable $f): mixed
{
    return aluno_com_trava(aluno_caminho('dados') . '/contas.lock', function () use ($f) {
        $turmas = aluno_turmas();
        $alunos = aluno_alunos();
        $antesT = $turmas;
        $antesA = $alunos;
        $resultado = $f($turmas, $alunos);
        if ($turmas !== $antesT) prof_json_gravar(aluno_caminho('turmas'), $turmas);
        if ($alunos !== $antesA) prof_json_gravar(aluno_caminho('alunos'), $alunos);
        return $resultado;
    });
}

function aluno_aleatorio(int $n): string
{
    $s = '';
    for ($i = 0; $i < $n; $i++) $s .= ALUNO_ALFABETO[random_int(0, strlen(ALUNO_ALFABETO) - 1)];
    return $s;
}

function aluno_codigo_novo(array $turmas): string
{
    $usados = array_flip(array_column($turmas, 'codigo'));
    do { $codigo = aluno_aleatorio(6); } while (isset($usados[$codigo]));
    return $codigo;
}

/** "k7m-q2p", "K7M Q2P" e "k7mq2p" viram "K7MQ2P". */
function aluno_codigo_normalizar(string $codigo): string
{
    return strtoupper((string) preg_replace('/[\s\-.]+/', '', $codigo));
}

function aluno_codigo_exibir(string $codigo): string
{
    return substr($codigo, 0, 3) . '-' . substr($codigo, 3);
}

/** Texto de uma linha, sem marcação nem caracteres de controle. */
function aluno_linha(string $texto): string
{
    $texto = (string) preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $texto);
    return trim((string) preg_replace('/\s+/u', ' ', $texto));
}

function aluno_turma_do_professor(string $professor, string $id): ?array
{
    $turma = aluno_turmas()[$id] ?? null;
    return is_array($turma) && ($turma['professor'] ?? '') === $professor ? $turma : null;
}

/** Turmas criadas por um professor, da mais nova para a mais antiga. */
function aluno_turmas_do_professor(string $professor): array
{
    $lista = array_filter(aluno_turmas(), fn($t) => is_array($t) && ($t['professor'] ?? '') === $professor);
    uasort($lista, fn($a, $b) => strcmp($b['criada_em'] ?? '', $a['criada_em'] ?? ''));
    return $lista;
}

/** [turma, ''] ou [null, mensagem]. */
function aluno_turma_criar(string $professor, string $nome): array
{
    $nome = aluno_linha($nome);
    $n = prof_caracteres($nome);
    if ($n < 3 || $n > 80) return [null, 'O nome da turma precisa ter de 3 a 80 caracteres.'];
    $turma = aluno_contas_alterar(function (array &$turmas) use ($professor, $nome) {
        do { $id = 't' . bin2hex(random_bytes(6)); } while (isset($turmas[$id]));
        $turmas[$id] = ['id' => $id, 'nome' => $nome, 'codigo' => aluno_codigo_novo($turmas), 'aberta' => true,
            'professor' => $professor, 'criada_em' => date('c'), 'encerrada_em' => null];
        return $turmas[$id];
    });
    return [$turma, ''];
}

/** Muda uma turma do professor: 'abrir', 'encerrar', 'codigo' (gera outro) ou 'apagar'. Devolve false se não é dele. */
function aluno_turma_mudar(string $professor, string $id, string $acao): bool
{
    return aluno_contas_alterar(function (array &$turmas, array &$alunos) use ($professor, $id, $acao) {
        if (($turmas[$id]['professor'] ?? null) !== $professor) return false;
        switch ($acao) {
            case 'abrir':
                $turmas[$id]['aberta'] = true;
                $turmas[$id]['encerrada_em'] = null;
                return true;
            case 'encerrar':
                $turmas[$id]['aberta'] = false;
                $turmas[$id]['encerrada_em'] = date('c');
                return true;
            case 'codigo':
                $turmas[$id]['codigo'] = aluno_codigo_novo($turmas);
                return true;
            case 'apagar':
                unset($turmas[$id]);
                foreach ($alunos as $u => $a) {
                    $alunos[$u]['turmas'] = array_values(array_diff($a['turmas'] ?? [], [$id]));
                }
                return true;
        }
        return false;
    });
}

/** Alunos de uma turma, por nome. */
function aluno_da_turma(string $id): array
{
    $lista = array_filter(aluno_alunos(), fn($a) => is_array($a) && in_array($id, $a['turmas'] ?? [], true));
    uasort($lista, fn($a, $b) => strcasecmp(aluno_sem_acento($a['nome']), aluno_sem_acento($b['nome'])));
    return $lista;
}

function aluno_sem_acento(string $s): string
{
    return strtr($s, ['á'=>'a','à'=>'a','â'=>'a','ã'=>'a','é'=>'e','ê'=>'e','í'=>'i','ó'=>'o','ô'=>'o','õ'=>'o','ú'=>'u','ü'=>'u','ç'=>'c',
        'Á'=>'A','À'=>'A','Â'=>'A','Ã'=>'A','É'=>'E','Ê'=>'E','Í'=>'I','Ó'=>'O','Ô'=>'O','Õ'=>'O','Ú'=>'U','Ü'=>'U','Ç'=>'C']);
}

/**
 * Ação do professor sobre um aluno da turma dele: 'remover' (tira da turma) ou 'senha' (gera senha temporária).
 * Devolve [true, senha temporária ou ''] ou [false, mensagem].
 */
function aluno_professor_acao(string $professor, string $turmaId, string $usuario, string $acao): array
{
    $senha = $acao === 'senha' ? aluno_aleatorio(10) : '';
    $hash = $senha !== '' ? password_hash($senha, PASSWORD_DEFAULT) : '';
    return aluno_contas_alterar(function (array &$turmas, array &$alunos) use ($professor, $turmaId, $usuario, $acao, $senha, $hash) {
        if (($turmas[$turmaId]['professor'] ?? null) !== $professor) return [false, 'Turma não encontrada.'];
        if (!isset($alunos[$usuario]) || !in_array($turmaId, $alunos[$usuario]['turmas'] ?? [], true)) return [false, 'Aluno não encontrado nesta turma.'];
        if ($acao === 'remover') {
            $alunos[$usuario]['turmas'] = array_values(array_diff($alunos[$usuario]['turmas'], [$turmaId]));
            return [true, ''];
        }
        if ($acao === 'senha') {
            $alunos[$usuario]['hash'] = $hash;
            $alunos[$usuario]['temporaria'] = true;
            $alunos[$usuario]['ver'] = (int) ($alunos[$usuario]['ver'] ?? 0) + 1; // encerra as sessões abertas
            return [true, $senha];
        }
        return [false, 'Ação desconhecida.'];
    });
}

// ---------- Cadastro, login e conta ----------

function aluno_usuario_normalizar(string $usuario): string
{
    return strtolower(trim($usuario));
}

/** Mensagem de erro ou ''. */
function aluno_validar_senha(string $senha): string
{
    $n = prof_caracteres($senha);
    if ($n < 8) return 'A senha precisa ter pelo menos 8 caracteres.';
    if (strlen($senha) > 200) return 'A senha pode ter até 200 caracteres.';
    return '';
}

/** Turma aberta com esse código: [turma, ''] ou [null, mensagem]. Conta códigos errados por IP. */
function aluno_turma_pelo_codigo(string $codigo, string $ip): array
{
    $chaves = ['codigo:' . hash('sha256', $ip) => aluno_config()['tentativas_codigo']];
    if (aluno_bloqueado($chaves)) return [null, 'Muitas tentativas erradas. Espere 15 minutos e tente de novo.'];
    $codigo = aluno_codigo_normalizar($codigo);
    $turma = null;
    if (preg_match('/^[' . ALUNO_ALFABETO . ']{6}$/', $codigo)) {
        foreach (aluno_turmas() as $t) if (is_array($t) && ($t['codigo'] ?? '') === $codigo) { $turma = $t; break; }
    }
    if ($turma === null) {
        aluno_registrar_tentativa($chaves, false);
        return [null, 'Código da turma não encontrado. Confira com o professor.'];
    }
    if (empty($turma['aberta'])) return [null, 'Esta turma está encerrada e não aceita cadastros novos.'];
    return [$turma, ''];
}

/** Cria a conta: [aluno, ''] ou [null, mensagem]. */
function aluno_cadastrar(string $nome, string $usuario, string $senha, string $codigo, string $ip): array
{
    $nome = aluno_linha($nome);
    $usuario = aluno_usuario_normalizar($usuario);
    $n = prof_caracteres($nome);
    if ($n < 3 || $n > 80 || !preg_match('/\p{L}/u', $nome)) return [null, 'Escreva seu nome, de 3 a 80 caracteres, como o professor deve ver.'];
    if (!preg_match('/^[a-z0-9][a-z0-9._-]{2,31}$/', $usuario)) return [null, 'O usuário precisa ter de 3 a 32 caracteres: letras sem acento, números, ponto, hífen ou sublinhado.'];
    if (($erro = aluno_validar_senha($senha)) !== '') return [null, $erro];
    [$turma, $erro] = aluno_turma_pelo_codigo($codigo, $ip);
    if (!$turma) return [null, $erro];
    $hash = password_hash($senha, PASSWORD_DEFAULT);
    return aluno_contas_alterar(function (array &$turmas, array &$alunos) use ($nome, $usuario, $hash, $turma) {
        if (empty($turmas[$turma['id']]['aberta'])) return [null, 'Esta turma está encerrada e não aceita cadastros novos.'];
        if (isset($alunos[$usuario])) return [null, 'Este usuário já existe. Escolha outro.'];
        $ids = array_flip(array_column($alunos, 'id'));
        do { $id = 'a' . bin2hex(random_bytes(8)); } while (isset($ids[$id]));
        $alunos[$usuario] = ['id' => $id, 'usuario' => $usuario, 'nome' => $nome, 'hash' => $hash, 'turmas' => [$turma['id']],
            'criado_em' => date('c'), 'ultimo_login' => time(), 'temporaria' => false, 'ver' => 1];
        return [$alunos[$usuario], ''];
    });
}

/** Entra com usuário e senha: ['ok'|'invalido'|'bloqueado', aluno ou null]. A mensagem não diz se o usuário existe. */
function aluno_login(string $usuario, string $senha, string $ip): array
{
    $usuario = aluno_usuario_normalizar($usuario);
    $cfg = aluno_config();
    $chaveUsuario = 'u:' . hash('sha256', $usuario);
    $chaves = [$chaveUsuario => $cfg['tentativas_usuario'], 'ip:' . hash('sha256', $ip) => $cfg['tentativas_ip']];
    if (aluno_bloqueado($chaves)) return ['bloqueado', null];
    $aluno = aluno_alunos()[$usuario] ?? null;
    $certo = password_verify($senha, is_array($aluno) ? (string) $aluno['hash'] : PROF_HASH_FALSO) && is_array($aluno);
    aluno_registrar_tentativa($certo ? [$chaveUsuario => 0] : $chaves, $certo);
    if (!$certo) return ['invalido', null];
    aluno_contas_alterar(function (array &$turmas, array &$alunos) use ($usuario) {
        if (isset($alunos[$usuario])) $alunos[$usuario]['ultimo_login'] = time();
    });
    return ['ok', aluno_alunos()[$usuario] ?? $aluno];
}

/** Entra em outra turma com o código: mensagem de erro ou ''. */
function aluno_entrar_turma(string $usuario, string $codigo, string $ip): string
{
    [$turma, $erro] = aluno_turma_pelo_codigo($codigo, $ip);
    if (!$turma) return $erro;
    return aluno_contas_alterar(function (array &$turmas, array &$alunos) use ($usuario, $turma) {
        if (!isset($alunos[$usuario])) return 'Conta não encontrada.';
        if (in_array($turma['id'], $alunos[$usuario]['turmas'] ?? [], true)) return 'Você já está nesta turma.';
        if (count($alunos[$usuario]['turmas'] ?? []) >= 20) return 'Você já está em turmas demais.';
        $alunos[$usuario]['turmas'][] = $turma['id'];
        return '';
    });
}

/** Troca a senha conferindo a atual: mensagem de erro ou ''. Encerra as outras sessões. */
function aluno_trocar_senha(string $usuario, string $atual, string $nova): string
{
    if (($erro = aluno_validar_senha($nova)) !== '') return $erro;
    $aluno = aluno_alunos()[$usuario] ?? null;
    if (!is_array($aluno) || !password_verify($atual, (string) $aluno['hash'])) return 'A senha atual não confere.';
    $hash = password_hash($nova, PASSWORD_DEFAULT);
    $ver = aluno_contas_alterar(function (array &$turmas, array &$alunos) use ($usuario, $hash) {
        if (!isset($alunos[$usuario])) return null;
        $alunos[$usuario]['hash'] = $hash;
        $alunos[$usuario]['temporaria'] = false;
        $alunos[$usuario]['ver'] = (int) ($alunos[$usuario]['ver'] ?? 0) + 1;
        return $alunos[$usuario]['ver'];
    });
    if ($ver === null) return 'Conta não encontrada.';
    if (session_status() === PHP_SESSION_ACTIVE) $_SESSION['ver'] = $ver;
    return '';
}

/** Apaga a conta e todo o progresso, conferindo a senha: mensagem de erro ou ''. */
function aluno_apagar_conta(string $usuario, string $senha): string
{
    $aluno = aluno_alunos()[$usuario] ?? null;
    if (!is_array($aluno) || !password_verify($senha, (string) $aluno['hash'])) return 'A senha não confere.';
    aluno_contas_alterar(function (array &$turmas, array &$alunos) use ($usuario) { unset($alunos[$usuario]); });
    aluno_progresso_apagar((string) $aluno['id']);
    quizaula_apagar_aluno($usuario);
    return '';
}

// ---------- Limite de tentativas (bloqueios.json) ----------

/** $chaves: chave => número de erros que bloqueia. true se alguma chave está bloqueada agora. */
function aluno_bloqueado(array $chaves): bool
{
    $todos = prof_json_ler(aluno_caminho('bloqueios'));
    foreach (array_keys($chaves) as $chave) if ((int) ($todos[$chave]['ate'] ?? 0) > time()) return true;
    return false;
}

/** Acerto apaga as chaves; erro soma uma falha em cada chave e bloqueia a que chegar ao limite. */
function aluno_registrar_tentativa(array $chaves, bool $acertou): void
{
    $arquivo = aluno_caminho('bloqueios');
    aluno_com_trava(aluno_caminho('dados') . '/bloqueios.lock', function () use ($arquivo, $chaves, $acertou) {
        $janela = aluno_config()['janela'];
        $agora = time();
        $todos = prof_json_ler($arquivo);
        foreach ($chaves as $chave => $limite) {
            if ($acertou) { unset($todos[$chave]); continue; }
            $r = $todos[$chave] ?? ['falhas' => [], 'ate' => 0];
            $r['falhas'] = array_values(array_filter($r['falhas'], fn($t) => $t > $agora - $janela));
            $r['falhas'][] = $agora;
            if (count($r['falhas']) >= $limite) $r = ['falhas' => [], 'ate' => $agora + $janela];
            $todos[$chave] = $r;
        }
        $todos = array_filter($todos, fn($r) => $r['ate'] > $agora || array_filter($r['falhas'], fn($t) => $t > $agora - $janela));
        prof_json_gravar($arquivo, $todos);
    });
}

// ---------- Sessão (cookie aula_aluno, separado do aula_prof) ----------

function aluno_sessao_abrir(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) return;
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    ini_set('session.gc_maxlifetime', (string) aluno_config()['lembrar_segundos']);
    ini_set('session.gc_probability', '1');
    ini_set('session.gc_divisor', '100');
    session_save_path(aluno_caminho('sessoes'));
    session_name('aula_aluno');
    session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'httponly' => true, 'samesite' => 'Lax', 'secure' => prof_https()]);
    session_start();
}

/**
 * Marca "há um aluno logado" (aula_aluno_logado=1), lida por js/navigation.js e js/aluno-progresso.js
 * para só então pedir o progresso. Não guarda segredo nem dá acesso.
 */
function aluno_marca(bool $logado, int $expira = 0): void
{
    if (headers_sent()) return;
    if (!$logado && !isset($_COOKIE['aula_aluno_logado'])) return;
    setcookie('aula_aluno_logado', $logado ? '1' : '', [
        'expires' => $logado ? $expira : time() - 3600,
        'path' => '/', 'httponly' => false, 'samesite' => 'Lax', 'secure' => prof_https(),
    ]);
}

/** Com "continuar conectado", o cookie da sessão dura lembrar_segundos; sem, acaba ao fechar o navegador. */
function aluno_cookie_renovar(): void
{
    if (headers_sent()) return;
    $expira = !empty($_SESSION['lembrar']) ? time() + aluno_config()['lembrar_segundos'] : 0;
    setcookie('aula_aluno', session_id(), ['expires' => $expira, 'path' => '/', 'httponly' => true, 'samesite' => 'Lax', 'secure' => prof_https()]);
    aluno_marca(true, $expira);
}

/** Aluno logado (registro de alunos.json) ou null. Renova a validade. */
function aluno_sessao(): ?array
{
    if (session_status() !== PHP_SESSION_ACTIVE && !isset($_COOKIE['aula_aluno'])) { aluno_marca(false); return null; }
    aluno_sessao_abrir();
    $usuario = $_SESSION['usuario'] ?? null;
    if (!is_string($usuario)) { aluno_marca(false); return null; }
    $aluno = aluno_alunos()[$usuario] ?? null;
    $limite = !empty($_SESSION['lembrar']) ? aluno_config()['lembrar_segundos'] : aluno_config()['sessao_segundos'];
    if (!is_array($aluno) || ($aluno['id'] ?? '') !== ($_SESSION['aid'] ?? null) || (int) ($aluno['ver'] ?? 0) !== (int) ($_SESSION['ver'] ?? -1)
        || time() - (int) ($_SESSION['ultimo'] ?? 0) > $limite) {
        aluno_sair();
        return null;
    }
    // Renova no máximo uma vez por minuto, para não reenviar cookies a cada evento.
    if (time() - (int) ($_SESSION['ultimo'] ?? 0) > 60) {
        $_SESSION['ultimo'] = time();
        aluno_cookie_renovar();
    }
    return $aluno;
}

function aluno_entrar(array $aluno, bool $lembrar): void
{
    aluno_sessao_abrir();
    session_regenerate_id(true);
    $_SESSION = ['usuario' => $aluno['usuario'], 'aid' => $aluno['id'], 'ver' => (int) ($aluno['ver'] ?? 0),
        'ultimo' => time(), 'lembrar' => $lembrar, 'csrf' => bin2hex(random_bytes(32))];
    aluno_cookie_renovar();
}

function aluno_sair(): void
{
    aluno_sessao_abrir();
    $_SESSION = [];
    setcookie('aula_aluno', '', ['expires' => time() - 3600, 'path' => '/', 'httponly' => true, 'samesite' => 'Lax', 'secure' => prof_https()]);
    $_COOKIE['aula_aluno_logado'] ??= '1'; // apaga mesmo se o navegador não a mandou
    aluno_marca(false);
    session_destroy();
}

function aluno_csrf(): string
{
    aluno_sessao_abrir();
    if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
    return $_SESSION['csrf'];
}

function aluno_csrf_ok(?string $token): bool
{
    return is_string($token) && !empty($_SESSION['csrf']) && hash_equals($_SESSION['csrf'], $token);
}

// ---------- Atividades ----------

/** Pasta de atividade: index.html com body.activity-page. */
function aluno_atividade_valida(mixed $a): bool
{
    if (!is_string($a) || !preg_match('/^[\p{L}\p{N}_-]{1,60}$/u', $a)) return false;
    $pagina = PROF_RAIZ . '/' . $a . '/index.html';
    if (!is_file($pagina)) return false;
    return (bool) preg_match('/<body[^>]*class="[^"]*\bactivity-page\b/i', (string) file_get_contents($pagina, false, null, 0, 65536));
}

/** Trilhas sugeridas, lidas de js/activity-extras.js: [['nome' => …, 'itens' => [pasta => título]]]. */
function aluno_trilhas(): array
{
    static $trilhas = null;
    if ($trilhas !== null) return $trilhas;
    $trilhas = [];
    $js = (string) @file_get_contents(PROF_RAIZ . '/js/activity-extras.js');
    preg_match_all("~name:\s*'([^']+)',\s*items:\s*\[(.*?)\n\s*\]~s", $js, $blocos, PREG_SET_ORDER);
    foreach ($blocos as $b) {
        preg_match_all("~\['([^']+)',\s*'([^']+)'~", $b[2], $itens, PREG_SET_ORDER);
        $lista = [];
        foreach ($itens as $i) $lista[$i[1]] = $i[2];
        if ($lista) $trilhas[] = ['nome' => $b[1], 'itens' => $lista];
    }
    return $trilhas;
}

/** Título curto da atividade: o da trilha ou o <title> da página. */
function aluno_titulo(string $slug): string
{
    static $cache = [];
    if (isset($cache[$slug])) return $cache[$slug];
    foreach (aluno_trilhas() as $t) if (isset($t['itens'][$slug])) return $cache[$slug] = $t['itens'][$slug];
    $titulo = $slug;
    $pagina = PROF_RAIZ . '/' . $slug . '/index.html';
    if (preg_match('/^[\p{L}\p{N}_-]+$/u', $slug) && is_file($pagina)) {
        $html = (string) file_get_contents($pagina, false, null, 0, 8192);
        if (preg_match('~<title>(.*?)</title>~is', $html, $m)) {
            $titulo = trim(preg_split('/\s+·\s+/u', html_entity_decode($m[1], ENT_QUOTES | ENT_HTML5, 'UTF-8'))[0]);
        }
    }
    return $cache[$slug] = $titulo;
}

// ---------- Progresso (progresso/<id>.json, um arquivo e uma trava por aluno) ----------

function aluno_progresso_arquivo(string $aid): string
{
    if (!preg_match('/^a[a-f0-9]{16}$/', $aid)) throw new InvalidArgumentException('aluno inválido');
    return aluno_caminho('progresso') . "/$aid.json";
}

function aluno_progresso_ler(string $aid): array
{
    $p = prof_json_ler(aluno_progresso_arquivo($aid));
    return $p + ['atividades' => [], 'quiz' => [], 'ultimo' => 0];
}

/** Altera o progresso sob trava: $f recebe o progresso e devolve o novo. */
function aluno_progresso_alterar(string $aid, callable $f): array
{
    $arquivo = aluno_progresso_arquivo($aid);
    return aluno_com_trava("$arquivo.lock", function () use ($aid, $arquivo, $f) {
        $novo = $f(aluno_progresso_ler($aid));
        $novo['ultimo'] = time();
        prof_json_gravar($arquivo, $novo);
        return $novo;
    });
}

function aluno_progresso_apagar(string $aid): void
{
    $arquivo = aluno_progresso_arquivo($aid);
    aluno_com_trava("$arquivo.lock", function () use ($arquivo) { if (is_file($arquivo)) unlink($arquivo); });
    @unlink("$arquivo.lock");
}

/** Registra a abertura de uma atividade. Reaberturas em menos de 5 min não somam vezes. */
function aluno_registrar_abertura(string $aid, string $slug): void
{
    aluno_progresso_alterar($aid, function (array $p) use ($slug) {
        $agora = time();
        $a = $p['atividades'][$slug] ?? null;
        if ($a === null) {
            if (count($p['atividades']) >= aluno_config()['max_atividades']) return $p;
            $a = ['primeira' => $agora, 'ultima' => 0, 'vezes' => 0];
        }
        if ($agora - (int) $a['ultima'] >= 300) $a['vezes'] = (int) $a['vezes'] + 1;
        $a['ultima'] = $agora;
        $p['atividades'][$slug] = $a;
        return $p;
    });
}

/** Guarda se acertou a questão na primeira resposta (respostas seguintes não mudam). */
function aluno_registrar_questao(string $aid, string $slug, string $questao, bool $acertou, string $texto, string $resposta = '', string $correta = ''): void
{
    aluno_progresso_alterar($aid, function (array $p) use ($slug, $questao, $acertou, $texto, $resposta, $correta) {
        if (isset($p['quiz'][$slug]['questoes'][$questao])) return $p;
        $total = 0;
        foreach ($p['quiz'] as $q) $total += count($q['questoes'] ?? []);
        if ($total >= aluno_config()['max_questoes']) return $p;
        $p['quiz'][$slug] ??= ['melhor' => null, 'rodadas' => 0, 'questoes' => []];
        $p['quiz'][$slug]['questoes'][$questao] = ['acertou' => $acertou, 'texto' => $texto, 'resposta' => $resposta, 'correta' => $correta, 'em' => time()];
        return $p;
    });
}

/** Guarda a nota de uma rodada completa do quiz (0 a 100) e fica com a melhor. */
function aluno_registrar_nota(string $aid, string $slug, int $nota): void
{
    aluno_progresso_alterar($aid, function (array $p) use ($slug, $nota) {
        $p['quiz'][$slug] ??= ['melhor' => null, 'rodadas' => 0, 'questoes' => []];
        $q = $p['quiz'][$slug];
        $q['melhor'] = isset($q['melhor']) ? max($nota, (int) $q['melhor']) : $nota;
        $q['rodadas'] = (int) ($q['rodadas'] ?? 0) + 1;
        $p['quiz'][$slug] = $q;
        return $p;
    });
}

/** Estado que a página recebe: atividades abertas, melhores notas e as 8 mais recentes. */
function aluno_estado(array $aluno): array
{
    $p = aluno_progresso_ler((string) $aluno['id']);
    $atividades = [];
    foreach ($p['atividades'] as $slug => $a) $atividades[$slug] = ['vezes' => (int) $a['vezes'], 'ultima' => (int) $a['ultima'] * 1000];
    $notas = [];
    foreach ($p['quiz'] as $slug => $q) if (isset($q['melhor'])) $notas[$slug] = (int) $q['melhor'];
    $recentes = $atividades;
    uasort($recentes, fn($x, $y) => $y['ultima'] <=> $x['ultima']);
    $lista = [];
    foreach (array_slice($recentes, 0, 8, true) as $slug => $a) $lista[] = ['slug' => (string) $slug, 'titulo' => aluno_titulo((string) $slug), 'em' => $a['ultima']];
    return ['logado' => true, 'nome' => $aluno['nome'], 'usuario' => $aluno['usuario'], 'atividades' => (object) $atividades,
        'notas' => (object) $notas, 'recentes' => $lista];
}

/** Resumo de um aluno para o professor. */
function aluno_resumo(array $aluno): array
{
    $p = aluno_progresso_ler((string) $aluno['id']);
    $notas = [];
    foreach ($p['quiz'] as $q) if (isset($q['melhor'])) $notas[] = (int) $q['melhor'];
    return [
        'abertas' => count($p['atividades']),
        'ultimo' => max((int) $p['ultimo'], (int) ($aluno['ultimo_login'] ?? 0)),
        'media' => $notas ? (int) round(array_sum($notas) / count($notas)) : null,
        'quizzes' => count($notas),
        'progresso' => $p,
    ];
}
