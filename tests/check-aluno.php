<?php
// Testes da conta do aluno com código da turma (aluno/, api/progresso.php, professor/turmas.php).
// Uso: php tests/check-aluno.php
// Tudo roda em pastas temporárias (ALUNO_TESTE_DIR e PROF_TESTE_DIR) e num servidor próprio numa porta livre;
// nada toca as contas, as turmas nem o progresso reais.
declare(strict_types=1);

$raiz = dirname(__DIR__);
$tmp = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'aula-aluno-teste-' . bin2hex(random_bytes(4));
mkdir("$tmp/prof", 0777, true);
mkdir("$tmp/aluno", 0777, true);
putenv("PROF_TESTE_DIR=$tmp/prof");
putenv("ALUNO_TESTE_DIR=$tmp/aluno");
require $raiz . '/aluno/lib.php';

$falhas = 0;
$ok = 0;
function confere(bool $cond, string $nome): void
{
    global $falhas, $ok;
    if ($cond) { $ok++; return; }
    $falhas++;
    echo "FALHOU: $nome\n";
}

function apaga_pasta(string $pasta): void
{
    if (!is_dir($pasta)) return;
    foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator($pasta, FilesystemIterator::SKIP_DOTS), RecursiveIteratorIterator::CHILD_FIRST) as $item) {
        $item->isDir() ? rmdir($item->getPathname()) : unlink($item->getPathname());
    }
    rmdir($pasta);
}

$servidor = null;
register_shutdown_function(function () use ($tmp, &$servidor) {
    if (is_resource($servidor)) { proc_terminate($servidor); proc_close($servidor); }
    apaga_pasta($tmp);
});

// Contas de professor de teste: senhas aleatórias, só em memória.
$senhaAna = bin2hex(random_bytes(8));
$senhaBia = bin2hex(random_bytes(8));
$contas = [];
foreach (['ana' => $senhaAna, 'bia' => $senhaBia] as $u => $s) {
    $contas[$u] = ['nome' => "Prof. $u", 'papel' => 'admin', 'hash' => password_hash($s, PASSWORD_DEFAULT)];
}
file_put_contents(prof_caminho('config_local'), '<?php return ' . var_export(['contas' => $contas], true) . ";\n");

// ---------- Núcleo ----------
$codigo = aluno_codigo_novo([]);
confere(preg_match('/^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/', $codigo) === 1, 'código com 6 caracteres sem letras ambíguas');
$amostra = '';
for ($i = 0; $i < 200; $i++) $amostra .= aluno_codigo_novo([]);
confere(!preg_match('/[IL O01]/', $amostra), 'nenhum código usa I, L, O, 0 ou 1');
confere(aluno_codigo_normalizar(' k7m-q2p ') === 'K7MQ2P' && aluno_codigo_exibir('K7MQ2P') === 'K7M-Q2P', 'código aceita minúsculas e hífen');
confere(count(aluno_trilhas()) >= 4 && (aluno_trilhas()[0]['itens'] ?? []) !== [], 'trilhas lidas de activity-extras.js');
confere(aluno_titulo('calc1-derivada') === 'Derivada: da secante à tangente', 'título curto da trilha');
confere(aluno_atividade_valida('calc1-derivada') && !aluno_atividade_valida('professor') && !aluno_atividade_valida('../professor'), 'só pastas de atividade');

// ---------- Servidor de teste ----------
$porta = 0;
for ($i = 0; $i < 20 && !$porta; $i++) {
    $p = 18500 + random_int(0, 999);
    if (!@fsockopen('127.0.0.1', $p, $e1, $e2, 0.1)) $porta = $p;
}
define('PORTA', $porta);
$servidor = proc_open([PHP_BINARY, '-S', '127.0.0.1:' . PORTA, '-t', $raiz, "$raiz/tools/router.php"],
    [1 => ['file', "$tmp/servidor.log", 'a'], 2 => ['file', "$tmp/servidor.log", 'a']], $tubos, $raiz,
    ['PROF_TESTE_DIR' => "$tmp/prof", 'ALUNO_TESTE_DIR' => "$tmp/aluno", 'AULA_USO_ARQUIVO' => "$tmp/uso.json", 'NVIDIA_API_KEY' => ''] + getenv());
for ($i = 0; $i < 50 && !@fsockopen('127.0.0.1', PORTA, $e1, $e2, 0.1); $i++) usleep(100000);

/** Pedido HTTP com cookies em $jar. Devolve [status, cabeçalhos, corpo]. */
function http(string $metodo, string $caminho, array $cabecalhos = [], string $corpo = '', ?array &$jar = null): array
{
    $linhas = $cabecalhos;
    if ($jar) $linhas[] = 'Cookie: ' . implode('; ', array_map(fn($k, $v) => "$k=$v", array_keys($jar), $jar));
    $contexto = stream_context_create(['http' => ['method' => $metodo, 'header' => implode("\r\n", $linhas), 'content' => $corpo,
        'ignore_errors' => true, 'follow_location' => 0, 'timeout' => 30]]);
    $resposta = @file_get_contents('http://127.0.0.1:' . PORTA . $caminho, false, $contexto);
    $status = 0;
    $hs = $http_response_header ?? [];
    foreach ($hs as $h) {
        if (preg_match('~^HTTP/\S+ (\d+)~', $h, $m)) $status = (int) $m[1];
        if ($jar !== null && preg_match('~^Set-Cookie:\s*([^=]+)=([^;]*)~i', $h, $m)) {
            if ($m[2] === '' || $m[2] === 'deleted') unset($jar[$m[1]]); else $jar[$m[1]] = $m[2];
        }
    }
    return [$status, $hs, (string) $resposta];
}
const FORM = 'Content-Type: application/x-www-form-urlencoded';
function csrf_de(string $html): string
{
    return preg_match('~name="csrf" value="([^"]+)"~', $html, $m) ? $m[1] : '';
}
function cookie_de(array $hs, string $nome): string
{
    $l = array_values(array_filter($hs, fn($h) => stripos($h, "Set-Cookie: $nome=") === 0));
    return $l ? end($l) : '';
}

/** Professor entra; devolve o jar. */
function professor(string $usuario, string $senha): array
{
    $jar = [];
    [, , $html] = http('GET', '/professor/', [], '', $jar);
    http('POST', '/professor/', [FORM], http_build_query(['usuario' => $usuario, 'senha' => $senha, 'csrf' => csrf_de($html)]), $jar);
    return $jar;
}
/** POST em /professor/turmas.php com o token da página; devolve [status, cabeçalhos, corpo da página seguinte]. */
function turmas_post(array &$jar, array $campos, string $pagina = '/professor/turmas.php'): array
{
    [, , $html] = http('GET', $pagina, [], '', $jar);
    [$st, $hs] = http('POST', '/professor/turmas.php', [FORM], http_build_query($campos + ['csrf' => csrf_de($html)]), $jar);
    $local = '';
    foreach ($hs as $h) if (preg_match('~^Location:\s*(\S+)~i', $h, $m)) $local = $m[1];
    [, , $seguinte] = $local !== '' ? http('GET', $local, [], '', $jar) : [0, [], ''];
    return [$st, $local, $seguinte];
}
/** Formulário de /aluno/: GET para o token, depois POST. Devolve [status, cabeçalhos, corpo]. */
function aluno_post(array &$jar, array $campos, string $pagina = '/aluno/'): array
{
    [, , $html] = http('GET', $pagina, [], '', $jar);
    return http('POST', $pagina, [FORM], http_build_query($campos + ['csrf' => csrf_de($html)]), $jar);
}
function cadastra(array &$jar, string $nome, string $usuario, string $senha, string $codigo): array
{
    return aluno_post($jar, ['acao' => 'criar', 'nome' => $nome, 'usuario' => $usuario, 'senha' => $senha, 'senha2' => $senha, 'codigo' => $codigo], '/aluno/?criar');
}
function entra(array &$jar, string $usuario, string $senha): array
{
    return aluno_post($jar, ['acao' => 'entrar', 'usuario' => $usuario, 'senha' => $senha]);
}
/** API de progresso. $token null = sem cabeçalho. */
function api(array &$jar, string $metodo, ?array $evento = null, ?string $token = null, array $extra = []): array
{
    $cab = array_merge($evento !== null ? ['Content-Type: application/json'] : [], $token !== null ? ["X-CSRF-Token: $token"] : [], $extra);
    [$st, , $corpo] = http($metodo, '/api/progresso.php', $cab, $evento !== null ? json_encode($evento) : '', $jar);
    return [$st, json_decode($corpo, true) ?? ['bruto' => $corpo]];
}
$origem = 'Origin: http://127.0.0.1:' . PORTA;

try {
    // ---------- Pastas e arquivos privados ----------
    file_put_contents("$tmp/aluno/alunos.json", '{}');
    foreach (['/aluno/dados/', '/aluno/dados/alunos.json', '/aluno/dados/.htaccess', '/aluno/lib.php', '/Aluno/LIB.php', '/aluno//dados/turmas.json', '/aluno/config.php'] as $privado) {
        confere(http('GET', $privado)[0] === 404, "$privado dá 404");
    }
    [$st, , $html] = http('GET', '/aluno/');
    confere($st === 200 && str_contains($html, 'name="usuario"') && str_contains($html, 'href="/professor/"') && str_contains($html, 'aria-current="page">Aluno'), 'Login com abas Aluno e Professor');
    [, , $html] = http('GET', '/professor/');
    confere(str_contains($html, 'href="/aluno/"') && str_contains($html, 'aria-current="page">Professor'), 'Login do professor mostra as mesmas abas');
    [, , $html] = http('GET', '/aluno/?criar');
    confere(str_contains($html, 'O professor da turma vê seu nome, as atividades que você abriu, suas notas nos quizzes e a primeira resposta que você deu em cada questão.'),'aviso no cadastro diz o que o professor vê');
    confere(!preg_match('/e-?mail|matr[íi]cula/i', strip_tags(preg_replace('~<p>O site guarda.*?</p>~s', '', $html))) && !str_contains($html, 'name="email"'), 'cadastro não pede e-mail nem matrícula');

    // ---------- Turmas do professor ----------
    [$st, $hs] = http('GET', '/professor/turmas.php');
    confere($st === 303 && in_array('Location: /professor/', $hs, true), 'Turmas sem login leva ao Login');
    $ana = professor('ana', $senhaAna);
    [, , $painel] = http('GET', '/professor/', [], '', $ana);
    confere(str_contains($painel, 'href="/professor/turmas.php"') && str_contains($painel, 'href="/professor/uso.php"'), 'painel com links Turmas e Uso do site');
    [$st] = http('POST', '/professor/turmas.php', [FORM], http_build_query(['acao' => 'criar', 'nome' => 'Sem token']), $ana);
    confere($st === 403 && aluno_turmas() === [], 'criar turma sem CSRF dá 403');
    [, $local, $pagina] = turmas_post($ana, ['acao' => 'criar', 'nome' => 'Cálculo II <b>2027.1</b>']);
    $turmaA = (string) preg_replace('~.*id=~', '', $local);
    $codigoA = aluno_turmas()[$turmaA]['codigo'] ?? '';
    confere(preg_match('/^t[a-f0-9]{12}$/', $turmaA) === 1 && str_contains($pagina, aluno_codigo_exibir($codigoA)), 'turma criada mostra o código');
    confere(str_contains($pagina, 'Cálculo II &lt;b&gt;2027.1&lt;/b&gt;') && !str_contains($pagina, '<b>2027.1</b>'), 'nome da turma escapado');
    $bia = professor('bia', $senhaBia);
    [, $local] = turmas_post($bia, ['acao' => 'criar', 'nome' => 'Turma da Bia']);
    $turmaB = (string) preg_replace('~.*id=~', '', $local);
    $codigoB = aluno_turmas()[$turmaB]['codigo'] ?? '';
    [$st, , $html] = http('GET', "/professor/turmas.php?id=$turmaB", [], '', $ana);
    confere($st === 404 && !str_contains($html, aluno_codigo_exibir($codigoB)), 'professor não abre turma de outro professor');
    [, , $lista] = http('GET', '/professor/turmas.php', [], '', $ana);
    confere(str_contains($lista, 'Cálculo II') && !str_contains($lista, 'Turma da Bia'), 'lista mostra só as turmas do professor');
    turmas_post($ana, ['acao' => 'encerrar', 'turma' => $turmaB]);
    confere(!empty(aluno_turmas()[$turmaB]['aberta']), 'professor não encerra turma de outro professor');

    // ---------- Cadastro ----------
    $jarX = [];
    [, , $html] = cadastra($jarX, 'Aluno X', 'alunox', 'senha-boa-1', 'ZZZZZZ');
    confere(str_contains($html, 'Código da turma não encontrado') && aluno_alunos() === [], 'código errado não cria conta');
    [$st] = http('POST', '/aluno/?criar', [FORM], http_build_query(['acao' => 'criar', 'nome' => 'Aluno X', 'usuario' => 'alunox', 'senha' => 'senha-boa-1', 'senha2' => 'senha-boa-1', 'codigo' => $codigoA]), $jarX);
    confere($st === 403 && aluno_alunos() === [], 'cadastro sem CSRF dá 403');
    [, , $html] = cadastra($jarX, 'Aluno X', 'alunox', 'curta', $codigoA);
    confere(str_contains($html, 'pelo menos 8 caracteres') && aluno_alunos() === [], 'senha curta recusada');
    [, , $html] = cadastra($jarX, 'Aluno X', 'a b', 'senha-boa-1', $codigoA);
    confere(str_contains($html, 'O usuário precisa ter') && aluno_alunos() === [], 'usuário inválido recusado');
    $senhaJoao = 'senha-do-joao-1';
    $joao = [];
    [$st, $hs] = cadastra($joao, 'João <script>x</script> da Silva', 'Joao.Silva', $senhaJoao, strtolower(aluno_codigo_exibir($codigoA)));
    confere($st === 303 && isset(aluno_alunos()['joao.silva']), 'cadastro com código certo (minúsculo e com hífen)');
    $cookie = cookie_de($hs, 'aula_aluno');
    confere(stripos($cookie, 'HttpOnly') !== false && stripos($cookie, 'SameSite=Lax') !== false && stripos($cookie, 'path=/;') !== false, 'cookie aula_aluno HttpOnly e SameSite=Lax');
    $marca = cookie_de($hs, 'aula_aluno_logado');
    confere(str_starts_with($marca, 'Set-Cookie: aula_aluno_logado=1') && stripos($marca, 'HttpOnly') === false, 'marca de aluno logado para o menu (sem segredo)');
    confere(!isset($joao['aula_prof']) && !isset($joao['aula_prof_logado']), 'sessão do aluno separada da do professor');
    $registro = aluno_alunos()['joao.silva'];
    confere(password_verify($senhaJoao, $registro['hash']) && !str_contains((string) file_get_contents("$tmp/aluno/alunos.json"), $senhaJoao), 'senha guardada só como hash');
    [, , $conta] = http('GET', '/aluno/', [], '', $joao);
    confere(str_contains($conta, 'Minha conta') && str_contains($conta, 'João &lt;script&gt;') && !str_contains($conta, '<script>x'), 'Minha conta com o nome escapado');
    $outro = [];
    [, , $html] = cadastra($outro, 'Outro', 'joao.silva', 'senha-boa-2', $codigoA);
    confere(str_contains($html, 'Este usuário já existe'), 'usuário repetido recusado');
    turmas_post($ana, ['acao' => 'encerrar', 'turma' => $turmaA], "/professor/turmas.php?id=$turmaA");
    confere(empty(aluno_turmas()[$turmaA]['aberta']), 'professor encerra a turma');
    [, , $html] = cadastra($outro, 'Maria', 'maria', 'senha-da-maria', $codigoA);
    confere(str_contains($html, 'turma está encerrada') && !isset(aluno_alunos()['maria']), 'turma encerrada não aceita cadastro');
    turmas_post($ana, ['acao' => 'abrir', 'turma' => $turmaA], "/professor/turmas.php?id=$turmaA");
    [, , $html] = turmas_post($ana, ['acao' => 'codigo', 'turma' => $turmaA], "/professor/turmas.php?id=$turmaA");
    $novoA = aluno_turmas()[$turmaA]['codigo'];
    confere($novoA !== $codigoA && str_contains($html, aluno_codigo_exibir($novoA)), 'gerar outro código');
    [, , $html] = cadastra($outro, 'Maria', 'maria', 'senha-da-maria', $codigoA);
    confere(str_contains($html, 'Código da turma não encontrado'), 'código antigo deixa de valer');
    $maria = [];
    $senhaMaria = 'senha-da-maria';
    cadastra($maria, 'Maria Souza', 'maria', $senhaMaria, $codigoB);
    confere(isset(aluno_alunos()['maria']), 'aluna se cadastra na turma da Bia');

    // ---------- Login ----------
    [, , $html] = http('GET', '/aluno/', [], '', $joao);
    http('POST', '/aluno/', [FORM], http_build_query(['acao' => 'sair', 'csrf' => csrf_de($html)]), $joao);
    confere(!isset($joao['aula_aluno']) && !isset($joao['aula_aluno_logado']), 'Sair apaga o cookie e a marca');
    [$st, , $html] = entra($joao, 'joao.silva', 'errada-123');
    confere(str_contains($html, 'Usuário ou senha incorretos.') && !isset($joao['aula_aluno_logado']), 'senha errada não entra');
    [, , $html] = entra($joao, 'ninguem', 'qualquer-123');
    confere(str_contains($html, 'Usuário ou senha incorretos.'), 'usuário inexistente dá o mesmo erro');
    [$st] = entra($joao, 'JOAO.SILVA', $senhaJoao);
    confere($st === 303 && isset($joao['aula_aluno_logado']), 'senha certa entra (usuário sem diferenciar maiúsculas)');
    $atacante = [];
    for ($i = 0; $i < 5; $i++) entra($atacante, 'maria', 'errada-' . $i);
    [, , $html] = entra($atacante, 'maria', $senhaMaria);
    confere(str_contains($html, 'Muitas tentativas erradas'), 'bloqueio após 5 senhas erradas no mesmo usuário');
    confere(aluno_login('joao.silva', $senhaJoao, '10.9.9.9')[0] === 'ok', 'bloqueio de um usuário não afeta outro');

    // ---------- API de progresso ----------
    $anon = [];
    [$st, $r] = api($anon, 'GET');
    confere($st === 401 && ($r['erro'] ?? '') === 'sessao', 'GET sem login dá 401');
    [$st, $r] = api($anon, 'POST', ['tipo' => 'abertura', 'atividade' => 'calc1-derivada'], 'x', [$origem]);
    confere($st === 401, 'POST sem login dá 401');
    [$st, $estado] = api($joao, 'GET');
    $token = $estado['csrf'] ?? '';
    confere($st === 200 && ($estado['usuario'] ?? '') === 'joao.silva' && $token !== '', 'GET com login devolve o estado e o token');
    [$st, $r] = api($joao, 'POST', ['tipo' => 'abertura', 'atividade' => 'calc1-derivada'], null, [$origem]);
    confere($st === 403 && ($r['erro'] ?? '') === 'csrf', 'POST sem token dá 403');
    [$st] = api($joao, 'POST', ['tipo' => 'abertura', 'atividade' => 'calc1-derivada'], 'token-errado', [$origem]);
    confere($st === 403, 'POST com token errado dá 403');
    [$st, $r] = api($joao, 'POST', ['tipo' => 'abertura', 'atividade' => 'calc1-derivada'], $token, ['Origin: https://outro.exemplo']);
    confere($st === 403 && ($r['erro'] ?? '') === 'origem', 'POST de outra origem dá 403');
    [$st] = api($joao, 'POST', ['tipo' => 'abertura', 'atividade' => 'calc1-derivada'], $token, [$origem, 'Sec-Fetch-Site: cross-site']);
    confere($st === 403, 'POST cross-site dá 403');
    [$st] = http('POST', '/api/progresso.php', [FORM, "X-CSRF-Token: $token", $origem], 'tipo=abertura&atividade=calc1-derivada', $joao);
    confere($st === 415, 'POST que não é JSON recusado');
    foreach (['calc1-derivada', 'calc1-derivada', 'integral-dupla', 'interseçao-hiperboloide2'] as $a) {
        [$st] = api($joao, 'POST', ['tipo' => 'abertura', 'atividade' => $a], $token, [$origem]);
        confere($st === 200, "abertura de $a aceita");
    }
    [$st] = api($joao, 'POST', ['tipo' => 'abertura', 'atividade' => 'professor'], $token, [$origem]);
    confere($st === 400, 'pasta que não é atividade recusada');
    [$st] = api($joao, 'POST', ['tipo' => 'abertura', 'atividade' => '../aluno/dados'], $token, [$origem]);
    confere($st === 400, 'caminho com .. recusado');
    api($joao, 'POST', ['tipo' => 'quiz', 'atividade' => 'calc1-derivada', 'questao' => 'f:q1', 'acertou' => false, 'texto' => '<b>Qual</b> é a derivada?', 'resposta' => '<i>18</i>', 'correta' => '<b>7,84</b>'], $token, [$origem]);
    [$st] = api($joao, 'POST', ['tipo' => 'quiz', 'atividade' => 'calc1-derivada', 'questao' => 'g:modelo1', 'acertou' => false, 'texto' => 'Calcule 2+3', 'resposta' => '6', 'correta' => '5'], $token, [$origem]);
    confere($st === 200, 'questão gerada aceita pelo modelo (g:)');
    api($joao, 'POST', ['tipo' => 'quiz', 'atividade' => 'calc1-derivada', 'questao' => 'f:q1', 'acertou' => true, 'texto' => 'outra', 'resposta' => '7,84'], $token, [$origem]);
    [$st] = api($joao, 'POST', ['tipo' => 'quiz', 'atividade' => 'calc1-derivada', 'questao' => 'x"><img', 'acertou' => true], $token, [$origem]);
    confere($st === 400, 'id de questão inválido recusado');
    api($joao, 'POST', ['tipo' => 'nota', 'atividade' => 'calc1-derivada', 'nota' => 60], $token, [$origem]);
    api($joao, 'POST', ['tipo' => 'nota', 'atividade' => 'calc1-derivada', 'nota' => 40], $token, [$origem]);
    [$st] = api($joao, 'POST', ['tipo' => 'nota', 'atividade' => 'calc1-derivada', 'nota' => 101], $token, [$origem]);
    confere($st === 400, 'nota fora de 0 a 100 recusada');
    [$st] = api($joao, 'POST', ['tipo' => 'nota', 'atividade' => 'calc1-derivada', 'nota' => 50, 'x' => str_repeat('a', 2100)], $token, [$origem]);
    confere($st === 400, 'corpo acima de 2 KB recusado');
    $p = aluno_progresso_ler($registro['id']);
    confere(($p['atividades']['calc1-derivada']['vezes'] ?? 0) === 1 && count($p['atividades']) === 3, 'aberturas guardadas, reabertura rápida não soma');
    confere(($p['quiz']['calc1-derivada']['questoes']['f:q1']['acertou'] ?? null) === false, 'questão guarda a primeira resposta');
    confere(($p['quiz']['calc1-derivada']['questoes']['f:q1']['texto'] ?? '') === 'Qual é a derivada?', 'texto da questão sem marcação');
    confere(($p['quiz']['calc1-derivada']['questoes']['f:q1']['resposta'] ?? '') === '18', 'questão guarda a primeira resposta dada, sem marcação');
    confere(($p['quiz']['calc1-derivada']['questoes']['f:q1']['correta'] ?? '') === '7,84', 'questão guarda a resposta certa, sem marcação');
    confere(($p['quiz']['calc1-derivada']['melhor'] ?? null) === 60 && ($p['quiz']['calc1-derivada']['rodadas'] ?? 0) === 2, 'melhor nota e rodadas');
    [, $estado] = api($joao, 'GET');
    confere(isset($estado['atividades']['integral-dupla']) && ($estado['notas']['calc1-derivada'] ?? null) === 60 && count($estado['recentes'] ?? []) === 3, 'estado com atividades, notas e recentes');

    // Isolamento: o token de um aluno não vale na sessão de outro, e cada um só mexe no próprio progresso.
    [, $estadoM] = api($maria, 'GET');
    [$st] = api($maria, 'POST', ['tipo' => 'abertura', 'atividade' => 'stokes'], $token, [$origem]);
    confere($st === 403, 'token de outro aluno não vale');
    api($maria, 'POST', ['tipo' => 'abertura', 'atividade' => 'stokes'], $estadoM['csrf'] ?? '', [$origem]);
    confere(!isset(aluno_progresso_ler($registro['id'])['atividades']['stokes']) && isset(aluno_progresso_ler(aluno_alunos()['maria']['id'])['atividades']['stokes']), 'cada aluno grava só no próprio progresso');

    // ---------- Página do professor por turma ----------
    [, , $html] = http('GET', "/professor/turmas.php?id=$turmaA", [], '', $ana);
    confere(str_contains($html, 'João &lt;script&gt;') && !str_contains($html, 'Maria Souza'), 'turma mostra o aluno pelo nome, sem alunos de outra turma');
    confere(str_contains($html, 'Qual é a derivada?') && str_contains($html, '100%'), 'questões que mais derrubam a turma');
    confere((bool) preg_match('~class="turma-respostas".*?João &lt;script&gt;.*?18.*?</details>~s', $html), 'turma mostra a resposta que cada aluno deu');
    confere((bool) preg_match('~Qual é a derivada\?.*?Resposta certa:.*?7,84~s', $html), 'turma mostra a resposta certa da questão');
    confere((bool) preg_match('~números sorteados.*?Calcule 2\+3.*?João &lt;script&gt;.*?6.*?certa: 5~s', $html), 'questão gerada aparece pelo modelo, com a certa de cada aluno');
    // Uso do site: as respostas erradas mais comuns, sem nome.
    file_put_contents("$tmp/uso.json", json_encode(['aberturas' => [], 'quiz' => ['calc1-derivada' => ['f:x' => ['texto' => 'Quanto vale?', 'respostas' => 4, 'erros' => 3, 'erradas' => ['18' => 2, '19' => 1], 'correta' => '7,84']]]]));
    [, , $htmlUso] = http('GET', '/professor/uso.php', [], '', $ana);
    confere((bool) preg_match('~class="uso-erradas".*?18.*?2×.*?19.*?1×~s', $htmlUso), 'uso do site mostra as respostas erradas mais comuns');
    confere((bool) preg_match('~Quanto vale\?.*?Resposta certa:.*?7,84~s', $htmlUso), 'uso do site mostra a resposta certa');
    confere(str_contains($html, 'menos abriu') && str_contains($html, 'Independência Linear') && str_contains($html, '0 de 1'),'atividades da trilha menos abertas');
    [$st, $hs, $csv] = http('GET', "/professor/turmas.php?id=$turmaA&csv=1", [], '', $ana);
    confere($st === 200 && (bool) preg_grep('~^Content-Type: text/csv~i', $hs) && str_starts_with($csv, "\xEF\xBB\xBF") && str_contains($csv, 'joao.silva;3;'), 'exportação CSV');
    confere(str_contains($csv, 'Derivada: da secante à tangente') && str_contains($csv, ';60%'), 'CSV com a nota por atividade');
    [$st, , $csvB] = http('GET', "/professor/turmas.php?id=$turmaB&csv=1", [], '', $ana);
    confere(!str_contains($csvB, 'maria'), 'CSV de turma alheia não sai');
    // Fórmula no nome não vira fórmula na planilha.
    $f = [];
    cadastra($f, '=HYPERLINK("x")', 'formula', 'senha-formula', $novoA);
    [, , $csv] = http('GET', "/professor/turmas.php?id=$turmaA&csv=1", [], '', $ana);
    confere(str_contains($csv, "\"'=HYPERLINK(\"\"x\"\")\""), 'CSV protege contra fórmula');

    // Senha temporária: só para aluno da própria turma; encerra a sessão aberta.
    turmas_post($ana, ['acao' => 'senha', 'turma' => $turmaA, 'aluno' => 'maria'], "/professor/turmas.php?id=$turmaA");
    confere(password_verify($senhaMaria, aluno_alunos()['maria']['hash']), 'professor não troca senha de aluno de outra turma');
    turmas_post($ana, ['acao' => 'senha', 'turma' => $turmaB, 'aluno' => 'maria'], "/professor/turmas.php?id=$turmaA");
    confere(password_verify($senhaMaria, aluno_alunos()['maria']['hash']), 'professor não age em turma de outro professor');
    [, , $html] = turmas_post($ana, ['acao' => 'senha', 'turma' => $turmaA, 'aluno' => 'joao.silva'], "/professor/turmas.php?id=$turmaA");
    preg_match('~class="turma-senha"><code>([A-Z0-9]{10})</code>~', $html, $m);
    $temporaria = $m[1] ?? '';
    confere($temporaria !== '' && password_verify($temporaria, aluno_alunos()['joao.silva']['hash']), 'senha temporária mostrada uma vez');
    [, , $html2] = http('GET', "/professor/turmas.php?id=$turmaA", [], '', $ana);
    confere(!str_contains($html2, $temporaria), 'senha temporária não aparece de novo');
    [$st] = api($joao, 'GET');
    confere($st === 401, 'senha temporária encerra a sessão do aluno');
    entra($joao, 'joao.silva', $temporaria);
    [, , $conta] = http('GET', '/aluno/', [], '', $joao);
    confere(str_contains($conta, 'senha temporária'), 'aluno com senha temporária é avisado para trocar');
    [, , $html] = aluno_post($joao, ['acao' => 'senha', 'atual' => 'errada', 'nova' => 'nova-senha-1', 'nova2' => 'nova-senha-1']);
    [, , $conta] = http('GET', '/aluno/', [], '', $joao);
    confere(str_contains($conta, 'A senha atual não confere.'), 'trocar senha confere a atual');
    aluno_post($joao, ['acao' => 'senha', 'atual' => $temporaria, 'nova' => 'nova-senha-1', 'nova2' => 'nova-senha-1']);
    [$st] = api($joao, 'GET');
    confere($st === 200 && password_verify('nova-senha-1', aluno_alunos()['joao.silva']['hash']) && empty(aluno_alunos()['joao.silva']['temporaria']), 'trocar senha mantém a sessão atual');

    // Entrar em outra turma.
    aluno_post($joao, ['acao' => 'turma', 'codigo' => $codigoB]);
    confere(in_array($turmaB, aluno_alunos()['joao.silva']['turmas'], true), 'aluno entra em outra turma com o código');
    [, , $conta] = http('GET', '/aluno/', [], '', $joao);
    confere((bool) preg_match('~id="conta-turmas".*?Você entrou na turma\.~s', $conta), 'aviso de entrada aparece no cartão das turmas');
    // O mesmo código de novo: avisa, no cartão, que já está na turma, e não duplica.
    aluno_post($joao, ['acao' => 'turma', 'codigo' => $codigoB]);
    [, , $conta] = http('GET', '/aluno/', [], '', $joao);
    $vezes = count(array_keys(aluno_alunos()['joao.silva']['turmas'], $turmaB, true));
    confere($vezes === 1 && (bool) preg_match('~id="conta-turmas".*?Você já está nesta turma\.~s', $conta), 'mesmo código avisa no cartão que o aluno já está na turma');
    // Remover da turma.
    turmas_post($ana, ['acao' => 'remover', 'turma' => $turmaA, 'aluno' => 'joao.silva'], "/professor/turmas.php?id=$turmaA");
    [, , $html] = http('GET', "/professor/turmas.php?id=$turmaA", [], '', $ana);
    confere(!in_array($turmaA, aluno_alunos()['joao.silva']['turmas'], true) && !str_contains($html, 'joao.silva'), 'professor remove aluno da turma');

    // Apagar a conta.
    [, , $html] = aluno_post($joao, ['acao' => 'apagar', 'senha' => 'nova-senha-1']);
    confere(isset(aluno_alunos()['joao.silva']), 'apagar exige marcar a confirmação');
    $aid = aluno_alunos()['joao.silva']['id'];
    [$st, $hs] = aluno_post($joao, ['acao' => 'apagar', 'senha' => 'nova-senha-1', 'confirmo' => '1']);
    confere(!isset(aluno_alunos()['joao.silva']) && !is_file("$tmp/aluno/progresso/$aid.json") && in_array('Location: /aluno/?apagada=1', $hs, true), 'apagar conta remove conta e progresso');
    confere(entra($joao, 'joao.silva', 'nova-senha-1')[0] === 200 && !isset($joao['aula_aluno_logado']), 'conta apagada não entra');

    // Apagar a turma tira os alunos dela, sem apagar as contas.
    turmas_post($bia, ['acao' => 'apagar', 'turma' => $turmaB], "/professor/turmas.php?id=$turmaB");
    confere(!isset(aluno_turmas()[$turmaB]) && isset(aluno_alunos()['maria']) && aluno_alunos()['maria']['turmas'] === [], 'apagar turma tira os alunos e mantém as contas');

    // Gravações simultâneas no mesmo progresso (flock + escrita atômica).
    $aidM = aluno_alunos()['maria']['id'];
    $codigoPhp = 'putenv("PROF_TESTE_DIR=' . addslashes("$tmp/prof") . '"); putenv("ALUNO_TESTE_DIR=' . addslashes("$tmp/aluno") . '");'
        . 'require "' . addslashes("$raiz/aluno/lib.php") . '"; for ($i = 0; $i < 5; $i++) aluno_registrar_questao("' . $aidM . '", "calc1-limites", "f:p" . $argv[1] . "-" . $i, true, "q");';
    $processos = [];
    for ($n = 0; $n < 8; $n++) $processos[] = proc_open([PHP_BINARY, '-r', $codigoPhp, (string) $n], [], $tubos2);
    foreach ($processos as $pr) proc_close($pr);
    confere(count(aluno_progresso_ler($aidM)['quiz']['calc1-limites']['questoes'] ?? []) === 40, '8 processos gravando ao mesmo tempo não perdem respostas');
} finally {
    if (is_resource($servidor)) { proc_terminate($servidor); proc_close($servidor); }
}

echo "aluno: $ok ok, $falhas falhas\n";
exit($falhas ? 1 : 0);
