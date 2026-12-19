<?php
// Testes da área do professor (login de administrador e envio de materiais).
// Uso: php tests/check-professor.php
// Tudo roda numa pasta temporária (PROF_TESTE_DIR) e num servidor próprio na porta 8093;
// nada toca as contas, o catálogo ou os envios reais.
declare(strict_types=1);

$raiz = dirname(__DIR__);
$tmp = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'aula-prof-teste-' . bin2hex(random_bytes(4));
mkdir($tmp, 0777, true);
putenv("PROF_TESTE_DIR=$tmp");
require $raiz . '/professor/lib.php';

$falhas = 0;
function confere(bool $ok, string $nome): void
{
    global $falhas;
    if (!$ok) { $falhas++; echo "FALHOU: $nome\n"; }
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

// Contas de teste: senhas aleatórias, só em memória.
function cria_contas(array $contas): void
{
    $lista = [];
    foreach ($contas as $usuario => [$senha, $papel]) {
        $lista[$usuario] = ['nome' => "Conta $usuario", 'papel' => $papel, 'hash' => password_hash($senha, PASSWORD_DEFAULT)];
    }
    file_put_contents(prof_caminho('config_local'), '<?php return ' . var_export(['contas' => $lista], true) . ";\n");
}
$senhaA = bin2hex(random_bytes(8));
$senhaB = bin2hex(random_bytes(8));
cria_contas(['ana' => [$senhaA, 'admin'], 'bia' => [$senhaB, 'admin'], 'aluno' => [bin2hex(random_bytes(8)), 'aluno']]);

// ---------- Tarefa 1: núcleo ----------
$amostras = [
    'a.pdf' => ['%PDF-1.7 resto', 'pdf'],
    'a.mp4' => ["\0\0\0\x18ftypmp42resto", 'mp4'],
    'a.mp3' => ["ID3\x04\0\0resto", 'mp3'],
    'b.mp3' => ["\xFF\xFB\x90\x44resto", 'mp3'],
    'x.pdf' => ['<?php echo 1;', null],
];
foreach ($amostras as $nome => [$bytes, $esperado]) {
    $arquivo = "$tmp/$nome";
    file_put_contents($arquivo, $bytes);
    confere(prof_tipo_arquivo($arquivo) === $esperado, "tipo de $nome pelos primeiros bytes");
    unlink($arquivo);
}

foreach ([
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=42s' => ['youtube', 'dQw4w9WgXcQ'],
    'https://youtu.be/dQw4w9WgXcQ?si=abc' => ['youtube', 'dQw4w9WgXcQ'],
    'https://www.youtube.com/shorts/dQw4w9WgXcQ' => ['youtube', 'dQw4w9WgXcQ'],
    'https://drive.google.com/file/d/1AbC_dEf/view?usp=sharing' => ['drive', '1AbC_dEf'],
    'https://vimeo.com/76979871' => ['vimeo', '76979871'],
] as $url => [$servico, $id]) {
    $link = prof_link_video($url);
    confere(($link['servico'] ?? '') === $servico && ($link['id'] ?? '') === $id, "link $url");
}
confere(str_starts_with(prof_link_video('https://youtu.be/dQw4w9WgXcQ')['incorporar'], 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ'), 'incorporação do YouTube sem cookies');
confere(prof_link_video('https://drive.google.com/file/d/1AbC_dEf/view')['incorporar'] === 'https://drive.google.com/file/d/1AbC_dEf/preview', 'incorporação do Drive');
confere(prof_link_video('https://vimeo.com/76979871')['incorporar'] === 'https://player.vimeo.com/video/76979871', 'incorporação do Vimeo');
confere(prof_link_video('https://evil.example/watch?v=x') === null, 'host desconhecido recusado');
confere(prof_link_video('javascript:alert(1)') === null, 'javascript: recusado');

confere(prof_slug('Teste — Δ quíntuplo', []) === 'teste-quintuplo', 'slug sem acentos e símbolos');
confere(prof_slug('Teste quíntuplo', ['teste-quintuplo']) === 'teste-quintuplo-2', 'slug repetido ganha sufixo');
confere(prof_slug('Teste quíntuplo', ['teste-quintuplo', 'teste-quintuplo-2']) === 'teste-quintuplo-3', 'slug repetido duas vezes');
confere(prof_slug('ΔΔΔ', []) === 'material', 'slug só de símbolos');
confere(prof_slug('Ação de Cálculo', []) === 'acao-de-calculo', 'slug troca acentos');
$longo = prof_slug(str_repeat('a', 200), []);
confere(strlen($longo) <= 60 && preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $longo) === 1, 'slug longo cortado em 60');
confere(prof_slug('Integral dupla', []) === 'integral-dupla-2', 'slug não repete id do catálogo original');

confere(prof_conta('ana')['nome'] === 'Conta ana', 'conta admin encontrada');
confere(prof_conta('aluno') === null, 'conta sem papel admin não entra');
confere(prof_conta('ninguem') === null, 'conta inexistente');

confere(prof_login('ana', $senhaA, '10.0.0.1') === 'ok', 'senha certa');
confere(prof_login('ana', 'errada', '10.0.0.1') === 'invalido', 'senha errada');
confere(prof_login('ninguem', 'qualquer', '10.0.0.1') === 'invalido', 'usuário inexistente dá o mesmo erro');
confere(prof_login('aluno', 'qualquer', '10.0.0.1') === 'invalido', 'conta de aluno dá o mesmo erro');
for ($i = 0; $i < 5; $i++) prof_login('ana', 'errada', '10.0.0.2');
confere(prof_login('ana', $senhaA, '10.0.0.2') === 'bloqueado', 'bloqueio após 5 erros, mesmo com a senha certa');
confere(prof_login('ana', $senhaA, '10.0.0.3') === 'ok', 'outro IP não é bloqueado');

// Comando de senha: entrada por pipe, só o hash gravado, remoção.
function roda_senha(array $args, string $entrada): int
{
    $p = proc_open(array_merge([PHP_BINARY, dirname(__DIR__) . '/tools/professor-senha.php'], $args), [0 => ['pipe', 'r'], 1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $t, null, getenv());
    fwrite($t[0], $entrada);
    fclose($t[0]);
    stream_get_contents($t[1]);
    stream_get_contents($t[2]);
    return proc_close($p);
}
$senhaC = bin2hex(random_bytes(10));
confere(roda_senha(['cleo', 'Conta cleo'], "$senhaC\n") === 0, 'comando grava a conta');
$texto = (string) file_get_contents(prof_caminho('config_local'));
$gravado = require prof_caminho('config_local');
confere(password_verify($senhaC, $gravado['contas']['cleo']['hash'] ?? '') && !str_contains($texto, $senhaC), 'só o hash da senha é gravado');
confere(isset($gravado['contas']['ana']), 'comando mantém as outras contas');
confere(roda_senha(['dani', 'Conta dani'], "curta\n") === 1, 'senha curta recusada');
$senhaD = bin2hex(random_bytes(10));
roda_senha(['dani', 'Conta dani'], "\xEF\xBB\xBF$senhaD\r\n");
confere(password_verify($senhaD, (require prof_caminho('config_local'))['contas']['dani']['hash'] ?? ''), 'BOM do PowerShell não entra na senha');
roda_senha(['--remover', 'dani'], '');
confere(roda_senha(['--remover', 'cleo'], '') === 0 && !isset((require prof_caminho('config_local'))['contas']['cleo']), 'comando remove a conta');

$disc = prof_disciplinas();
confere(($disc['Cálculo I']['secao'] ?? '') === 'calculo-1' && ($disc['Cálculo III']['disc'] ?? '') === 'calc3'
    && ($disc['Outros']['disc'] ?? '') === 'outros', 'mapa de disciplinas, inclusive Outros');

// Concorrência: 20 processos acrescentam um id cada ao catálogo.
$processos = [];
$codigo = 'require ' . var_export($raiz . '/professor/lib.php', true) . '; $n = $argv[1]; prof_catalogo_alterar(function ($c) use ($n) { $c["m$n"] = ["id" => "m$n"]; return $c; });';
$ambiente = getenv();
foreach (range(1, 20) as $n) {
    $processos[] = proc_open([PHP_BINARY, '-r', $codigo, (string) $n], [], $tubos, null, $ambiente);
}
foreach ($processos as $p) proc_close($p);
$catalogo = prof_catalogo_ler();
confere(count($catalogo) === 20 && isset($catalogo['m1'], $catalogo['m20']), 'catálogo com os 20 ids gravados em paralelo');
confere(is_array(json_decode((string) file_get_contents(prof_caminho('catalogo')), true)), 'catálogo continua JSON válido');
prof_catalogo_alterar(fn() => []);

prof_registrar('ana', 'teste', 'm1');
confere(str_contains((string) file_get_contents(prof_caminho('dados') . '/registro.log'), "\tana\tteste\tm1"), 'registro de ações');

// ---------- Servidor de teste ----------
function roteador(string $raiz): string
{
    if (getenv('PROF_ROUTER')) return getenv('PROF_ROUTER');
    return is_file("$raiz/tools/router.php") ? "$raiz/tools/router.php" : dirname($raiz) . '/preview-router.php';
}
const PORTA = 8093;
$servidor = proc_open([PHP_BINARY, '-S', '127.0.0.1:' . PORTA, '-t', $raiz, roteador($raiz)], [1 => ['file', "$tmp/servidor.log", 'a'], 2 => ['file', "$tmp/servidor.log", 'a']], $tubos, $raiz, ['PROF_SESSAO_SEGUNDOS' => '4', 'NVIDIA_API_KEY' => ''] + getenv());
for ($i = 0; $i < 50 && !@fsockopen('127.0.0.1', PORTA, $e1, $e2, 0.1); $i++) usleep(100000);

// Cliente HTTP mínimo, com cookies.
$cookies = [];
function http(string $metodo, string $caminho, array $cabecalhos = [], string $corpo = '', ?array &$jar = null): array
{
    $linhas = $cabecalhos;
    if ($jar) $linhas[] = 'Cookie: ' . implode('; ', array_map(fn($k, $v) => "$k=$v", array_keys($jar), $jar));
    $contexto = stream_context_create(['http' => ['method' => $metodo, 'header' => implode("\r\n", $linhas), 'content' => $corpo, 'ignore_errors' => true, 'follow_location' => 0, 'timeout' => 30]]);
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

foreach (['/professor/lib.php', '/professor/config.php', '/professor/config.local.php', '/professor/dados/registro.log', '/professor/dados/', '/materiais/enviados/x/teste.php', '/Professor/LIB.php', '/professor//dados/.htaccess', '/professor/sugerir.php'] as $privado) {
    confere(http('GET', $privado)[0] === 404, "$privado dá 404");
}

// ---------- Tarefa 2: entrada, sessão e porta da API ----------
function csrf_de(string $html): string
{
    return preg_match('~name="csrf" value="([^"]+)"~', $html, $m) ? $m[1] : '';
}
function form(array $campos): string
{
    return http_build_query($campos);
}
const FORM = 'Content-Type: application/x-www-form-urlencoded';

/** Entra com usuário e senha; devolve [jar, token CSRF do painel]. */
function entra(string $usuario, string $senha): array
{
    $jar = [];
    [, , $html] = http('GET', '/professor/', [], '', $jar);
    http('POST', '/professor/', [FORM], form(['usuario' => $usuario, 'senha' => $senha, 'csrf' => csrf_de($html)]), $jar);
    [, , $painel] = http('GET', '/professor/', [], '', $jar);
    return [$jar, preg_match('~data-csrf="([^"]+)"~', $painel, $m) ? $m[1] : ''];
}
function api(string $acao, array $jar, string $token, array $dados = [], array $extra = []): array
{
    $cab = array_merge(['Content-Type: application/json'], $token !== '' ? ["X-CSRF-Token: $token"] : [], $extra);
    [$status, , $corpo] = http('POST', "/professor/api.php?acao=$acao", $cab, json_encode($dados), $jar);
    return [$status, json_decode($corpo, true) ?? ['bruto' => $corpo]];
}

$jar = [];
[$st, $hsEntrada, $html] = http('GET', '/professor/', [], '', $jar);
$cookie = implode("\n", array_filter($hsEntrada, fn($h) => stripos($h, 'Set-Cookie: aula_prof=') === 0));
confere(stripos($cookie, 'HttpOnly') !== false && stripos($cookie, 'SameSite=Strict') !== false && stripos($cookie, 'path=/professor/') !== false, 'cookie de sessão HttpOnly, SameSite=Strict, só em /professor/');
confere($st === 200 && str_contains($html, 'name="usuario"') && str_contains($html, 'name="senha"') && csrf_de($html) !== '', 'página de entrada com usuário, senha e token');
confere(str_contains($html, 'noindex'), 'página de entrada fora dos buscadores');
[$st, , $html2] = http('POST', '/professor/', [FORM], form(['usuario' => 'ana', 'senha' => 'errada', 'csrf' => csrf_de($html)]), $jar);
confere(str_contains($html2, 'Usuário ou senha incorretos.') && !str_contains($html2, 'data-csrf'), 'senha errada não entra');
[$st] = http('POST', '/professor/', [FORM], form(['usuario' => 'ana', 'senha' => $senhaA]), $jar);
confere($st === 403, 'entrada sem token CSRF dá 403');
[$st, $hs] = http('POST', '/professor/', [FORM], form(['usuario' => 'ana', 'senha' => $senhaA, 'csrf' => csrf_de($html2)]), $jar);
confere($st === 303 && in_array('Location: /professor/', $hs, true), 'senha certa redireciona ao painel');
/** Última linha Set-Cookie da marca de login (aula_prof_logado), a que o navegador aplica; ou ''. */
function marca_de(array $hs): string
{
    $linhas = array_values(array_filter($hs, fn($h) => stripos($h, 'Set-Cookie: aula_prof_logado=') === 0));
    return $linhas ? end($linhas) : '';
}
confere(marca_de($hsEntrada) === '', 'sem login, nenhuma marca de login');
$marca = marca_de($hs);
confere(str_starts_with($marca, 'Set-Cookie: aula_prof_logado=1;') && stripos($marca, 'path=/;') !== false && stripos($marca, 'Max-Age=') !== false
    && stripos($marca, 'HttpOnly') === false && stripos($marca, 'SameSite=Lax') !== false, 'login grava a marca para o menu do site (path=/, sem segredo)');
[, $hsPainel, $painel] = http('GET', '/professor/', [], '', $jar);
confere(str_starts_with(marca_de($hsPainel), 'Set-Cookie: aula_prof_logado=1;'), 'usar o painel renova a marca');
confere(str_contains($painel, 'Sair') && str_contains($painel, 'id="painel"'), 'painel com botão Sair');
preg_match('~data-csrf="([^"]+)"~', $painel, $m);
$tokenA = $m[1] ?? '';
$semCookie = [];
[$st, $r] = api('estado', $semCookie, $tokenA);
confere($st === 401 && ($r['erro'] ?? '') === 'sessao', 'API sem sessão dá 401');
[$st, $r] = api('estado', $jar, '');
confere($st === 403 && ($r['erro'] ?? '') === 'csrf', 'API sem token dá 403');
[$st, $r] = api('estado', $jar, $tokenA);
confere($st === 200 && ($r['usuario'] ?? '') === 'ana' && ($r['nome'] ?? '') === 'Conta ana', 'API com sessão e token');
[$st] = http('GET', '/professor/api.php?acao=estado', ["X-CSRF-Token: $tokenA"], '', $jar);
confere($st === 405, 'API só aceita POST');
[, $hsSair] = http('POST', '/professor/', [FORM], form(['acao' => 'sair', 'csrf' => $tokenA]), $jar);
confere(preg_match('~^Set-Cookie: aula_prof_logado=(?:deleted)?;~i', marca_de($hsSair)) === 1, 'Sair apaga a marca de login');
[$st] = api('estado', $jar, $tokenA);
confere($st === 401, 'depois de Sair a sessão acaba');

[$jarA, $tokenA] = entra('ana', $senhaA);
[$jarB, $tokenB] = entra('bia', $senhaB);
confere(api('estado', $jarA, $tokenA)[1]['usuario'] === 'ana' && api('estado', $jarB, $tokenB)[1]['usuario'] === 'bia', 'duas contas com sessões separadas');
confere(api('estado', $jarA, $tokenB)[0] === 403, 'token de outra sessão é recusado');

// ---------- Tarefa 3: envio em partes, catálogo e ações ----------
const PARTE = 1024 * 1024;
function parte(array $jar, string $token, string $envio, int $indice, string $bytes): array
{
    [$st, , $corpo] = http('POST', "/professor/api.php?acao=parte&envio=$envio&indice=$indice", ['Content-Type: application/octet-stream', "X-CSRF-Token: $token"], $bytes, $jar);
    return [$st, json_decode($corpo, true) ?? []];
}
/** Envia $bytes em partes de 1 MB; a parte 1 vai duas vezes, como numa nova tentativa. */
function envia(array $jar, string $token, string $bytes, string $tipo): array
{
    [, $r] = api('iniciar', $jar, $token, ['nome' => "x.$tipo", 'tamanho' => strlen($bytes), 'tipo' => $tipo]);
    $envio = $r['envio'] ?? '';
    $partes = str_split($bytes, PARTE);
    foreach ($partes as $i => $p) {
        parte($jar, $token, $envio, $i, $p);
        if ($i === 1) parte($jar, $token, $envio, $i, $p);
    }
    return api('concluir', $jar, $token, ['envio' => $envio, 'total' => count($partes)]);
}
$jpeg = 'data:image/jpeg;base64,' . base64_encode("\xFF\xD8\xFF\xE0" . random_bytes(200) . "\xFF\xD9");
$campos = ['disciplina' => 'Cálculo III', 'tipo' => 'Slides', 'titulo' => 'Integrais triplas em coordenadas esféricas', 'autor' => '', 'resumo' => 'Mudança de variáveis para coordenadas esféricas.', 'topicos' => ['Jacobiano', 'Coordenadas esféricas', 'Volume'], 'relacionados' => [], 'capa' => $jpeg];

$pdf = '%PDF-1.4' . random_bytes((int) (2.5 * PARTE));
[$st, $r] = envia($jarA, $tokenA, $pdf, 'pdf');
$envioPdf = $r['arquivo'] ?? '';
confere($st === 200 && $envioPdf !== '', 'envio em 3 partes concluído');
confere(@sha1_file(prof_caminho('dados') . "/tmp/$envioPdf/arquivo") === sha1($pdf), 'arquivo montado igual ao original, mesmo com uma parte repetida');

[$st, $r] = envia($jarA, $tokenA, "<?php echo 'oi';" . str_repeat(' ', 100), 'pdf');
confere(($r['erro'] ?? '') === 'tipo', 'PHP declarado como PDF é recusado');
[, $r] = api('iniciar', $jarA, $tokenA, ['nome' => 'grande.pdf', 'tamanho' => 101 * 1024 * 1024, 'tipo' => 'pdf']);
confere(($r['erro'] ?? '') === 'limite', 'PDF acima de 100 MB recusado no início');
[, $r] = api('iniciar', $jarA, $tokenA, ['nome' => 'x.exe', 'tamanho' => 10, 'tipo' => 'exe']);
confere(($r['erro'] ?? '') === 'tipo', 'tipo fora da lista recusado no início');
[, $r] = api('iniciar', $jarA, $tokenA, ['nome' => 'x.pdf', 'tamanho' => 10, 'tipo' => 'pdf']);
[$st, $r2] = parte($jarB, $tokenB, $r['envio'], 0, '%PDF-1.4..');
confere($st === 403, 'outra conta não envia partes num envio alheio');
[$st, $r2] = parte($jarA, $tokenA, $r['envio'], 5, '%PDF');
confere(($r2['erro'] ?? '') === 'envio', 'índice de parte fora do arquivo recusado');
// Botão × do arquivo: o envio abandonado sai do servidor na hora, não só depois de 24 h.
$abandonado = $r['envio'];
confere(api('descartar', $jarB, $tokenB, ['envio' => $abandonado])[0] === 200 && is_dir(prof_caminho('dados') . "/tmp/$abandonado"),
    'outra conta não descarta um envio alheio');
[$st, $r2] = api('descartar', $jarA, $tokenA, ['envio' => $abandonado]);
confere($st === 200 && ($r2['ok'] ?? false) && !is_dir(prof_caminho('dados') . "/tmp/$abandonado"), 'descartar apaga o envio temporário');
confere(api('descartar', $jarA, $tokenA, ['envio' => '../../dados'])[0] === 200 && is_dir(prof_caminho('dados')), 'descartar ignora nomes de envio inválidos');

[$st, $r] = api('publicar', $jarA, $tokenA, $campos + ['arquivo' => $envioPdf, 'paginas' => 12]);
$idPdf = $r['id'] ?? '';
$entrada = prof_catalogo_ler()[$idPdf] ?? [];
confere($st === 200 && $idPdf === 'integrais-triplas-em-coordenadas-esfericas', 'publicar cria o id pelo título');
confere(is_file(prof_caminho('enviados') . "/$idPdf/arquivo.pdf") && is_file(prof_caminho('enviados') . "/$idPdf/capa.jpg"), 'arquivo e capa na pasta do material');
confere(!is_dir(prof_caminho('dados') . "/tmp/$envioPdf"), 'pasta temporária apagada depois de publicar');
confere(($entrada['conta'] ?? '') === 'ana' && ($entrada['autor'] ?? '') === 'Conta ana' && ($entrada['secao'] ?? '') === 'notas' && ($entrada['oculto'] ?? null) === false, 'entrada com conta, autor padrão, seção e estado');
confere(($entrada['arquivos'][0]['formato'] ?? '') === 'pdf' && ($entrada['arquivos'][0]['url'] ?? '') === "enviados/$idPdf/arquivo.pdf", 'arquivo do PDF no catálogo');
confere(($entrada['metadados'] ?? '') === '12 páginas · PDF · 2,5 MB', 'metadados do PDF');

[$st, $r] = api('publicar', $jarA, $tokenA, ['link' => 'https://youtu.be/dQw4w9WgXcQ?si=x', 'tipo' => 'Vídeo', 'titulo' => 'Vídeo de teste'] + $campos);
$video = prof_catalogo_ler()[$r['id'] ?? ''] ?? [];
confere(($video['arquivos'][0]['formato'] ?? '') === 'link' && str_starts_with($video['arquivos'][0]['incorporar'] ?? '', 'https://www.youtube-nocookie.com/embed/'), 'publicar link do YouTube');
confere(($video['metadados'] ?? '') === 'Vídeo do YouTube', 'metadados do link');
[, $r] = api('publicar', $jarA, $tokenA, ['link' => 'https://evil.example/v', 'titulo' => 'Outro'] + $campos);
confere(($r['erro'] ?? '') === 'campos', 'link de outro site recusado');
[, $r] = api('publicar', $jarA, $tokenA, ['disciplina' => 'Física', 'link' => 'https://youtu.be/dQw4w9WgXcQ'] + $campos);
confere(($r['erro'] ?? '') === 'campos', 'disciplina fora da lista recusada');
[, $r] = api('publicar', $jarA, $tokenA, ['resumo' => str_repeat('a', 301), 'link' => 'https://youtu.be/dQw4w9WgXcQ'] + $campos);
confere(($r['erro'] ?? '') === 'campos', 'resumo acima de 300 caracteres recusado');
[, $r] = api('publicar', $jarA, $tokenA, ['relacionados' => [[['rotulo' => 'x', 'url' => 'https://evil.example/']]], 'link' => 'https://youtu.be/dQw4w9WgXcQ'] + $campos);
confere(($r['erro'] ?? '') === 'campos', 'relacionado fora do site recusado');
[, $r] = api('publicar', $jarA, $tokenA, ['capa' => 'data:image/jpeg;base64,' . base64_encode('<?php ?>'), 'link' => 'https://youtu.be/dQw4w9WgXcQ'] + $campos);
confere(($r['erro'] ?? '') === 'campos', 'capa que não é imagem recusada');

[$st, $r] = api('publicar', $jarA, $tokenA, ['id' => $idPdf, 'titulo' => 'Integrais triplas (esféricas)'] + $campos);
confere($st === 200 && (prof_catalogo_ler()[$idPdf]['titulo'] ?? '') === 'Integrais triplas (esféricas)' && is_file(prof_caminho('enviados') . "/$idPdf/arquivo.pdf"), 'editar mantém o id e o arquivo');
[, $r] = api('listar', $jarA, $tokenA);
confere(count($r['materiais'] ?? []) === 2, 'listar mostra os materiais da conta');
[, $r] = api('listar', $jarB, $tokenB);
confere(($r['materiais'] ?? null) === [], 'outra conta não vê os materiais alheios');

[$st, $r] = api('publicar', $jarB, $tokenB, ['id' => $idPdf] + $campos);
confere($st === 403 && ($r['erro'] ?? '') === 'dono', 'outra conta não edita');
[$st, $r] = api('ocultar', $jarB, $tokenB, ['id' => $idPdf, 'oculto' => true]);
confere($st === 403 && ($r['erro'] ?? '') === 'dono', 'outra conta não oculta');
[$st, $r] = api('apagar', $jarB, $tokenB, ['id' => $idPdf]);
confere($st === 403 && ($r['erro'] ?? '') === 'dono', 'outra conta não apaga');
api('ocultar', $jarA, $tokenA, ['id' => $idPdf, 'oculto' => true]);
confere((prof_catalogo_ler()[$idPdf]['oculto'] ?? null) === true, 'ocultar');
api('ocultar', $jarA, $tokenA, ['id' => $idPdf, 'oculto' => false]);
confere((prof_catalogo_ler()[$idPdf]['oculto'] ?? null) === false, 'mostrar de novo');

$velha = prof_caminho('dados') . '/tmp/' . str_repeat('ab', 8);
@mkdir($velha, 0777, true);
file_put_contents("$velha/info.json", json_encode(['usuario' => 'ana', 'criado' => time() - 25 * 3600]));
api('listar', $jarA, $tokenA);
confere(!is_dir($velha), 'envio abandonado há mais de 24 h é apagado');

$registro = (string) file_get_contents(prof_caminho('dados') . '/registro.log');
confere(str_contains($registro, "\tana\tpublicar\t$idPdf") && str_contains($registro, "\tana\tocultar\t$idPdf"), 'ações registradas');

// ---------- Tarefa 4: sugestões do Aula Assistente (sem rede) ----------
putenv('NVIDIA_API_KEY=');
require_once $raiz . '/professor/sugerir.php';
$atividades = prof_atividades_site();
$slugs = array_column($atividades, 'slug');
confere(count($atividades) >= 20 && in_array('riemann', $slugs, true) && count($slugs) === count(array_unique($slugs)), 'lista de atividades do site, sem repetição');
$resposta = "Pensei um pouco.\n```json\n" . json_encode([
    'disciplina' => 'Cálculo II', 'tipo' => 'Slides', 'titulo' => 'Séries alternadas', 'autor' => 'Prof. X',
    'resumo' => str_repeat('r', 500), 'topicos' => ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 'relacionados' => ['riemann', 'nao-existe'],
], JSON_UNESCAPED_UNICODE) . "\n```\nEspero ter ajudado.";
$s = prof_sugestao_ler($resposta, $atividades);
confere($s['disciplina'] === 'Cálculo II' && $s['tipo'] === 'Slides' && $s['titulo'] === 'Séries alternadas' && $s['autor'] === 'Prof. X', 'sugestão lida de um bloco json no meio do texto');
confere(prof_caracteres($s['resumo']) === 300, 'resumo sugerido cortado em 300');
confere(count($s['topicos']) === 6, 'até 6 tópicos sugeridos');
confere(count($s['relacionados']) === 1 && $s['relacionados'][0][0]['url'] === '../riemann/', 'só atividades que existem viram relacionadas');
$s = prof_sugestao_ler('{"disciplina":"Física","tipo":"Livro","titulo":"T"}', $atividades);
confere($s['disciplina'] === '' && $s['tipo'] === '' && $s['titulo'] === 'T', 'disciplina e tipo fora da lista ficam vazios');
$s = prof_sugestao_ler('não é json {', $atividades);
confere($s === ['disciplina' => '', 'tipo' => '', 'titulo' => '', 'autor' => '', 'resumo' => '', 'topicos' => [], 'relacionados' => []], 'resposta inválida dá campos vazios');

$img = 'data:image/jpeg;base64,' . base64_encode("\xFF\xD8\xFF" . 'x');
$msgs = prof_sugestao_prompt(
    ['texto' => 'Teorema de Leibniz para séries alternadas', 'imagens' => [$img, $img, $img, $img], 'nota' => 'aula 6', 'nome_arquivo' => 'aula6.pdf'],
    ['trechos' => [['titulo' => 'Converge? Série harmônica alternada', 'disciplina' => 'Cálculo II', 'assunto' => 'teste da série alternada']], 'atividades' => array_slice($atividades, 0, 3)]
);
$sistema = $msgs[0]['content'];
$usuarioMsg = $msgs[1]['content'];
$textos = implode("\n", array_column(array_filter($usuarioMsg, fn($p) => $p['type'] === 'text'), 'text'));
confere($msgs[0]['role'] === 'system' && str_contains($sistema, 'JSON') && str_contains($sistema, '"disciplina"') && str_contains($sistema, '"relacionados"') && str_contains($sistema, 'Cálculo III'), 'instrução pede JSON com as chaves e as listas');
confere(str_contains($textos, 'Teorema de Leibniz') && str_contains($textos, 'Converge? Série harmônica alternada') && str_contains($textos, 'aula6.pdf') && str_contains($textos, $atividades[0]['slug']), 'prompt com texto, contexto, nome do arquivo e atividades');
confere(count(array_filter($usuarioMsg, fn($p) => $p['type'] === 'image_url')) === 3, 'no máximo 3 imagens');

[$st, $r] = api('sugerir', $jarA, $tokenA, ['texto' => 'Séries alternadas']);
confere($st === 200 && ($r['ok'] ?? null) === false && ($r['erro'] ?? '') === 'assistente', 'sem chave, sugerir avisa e segue para o manual');
// ---------- Arte da capa pelo Aula Assistente (caminho A: o modelo devolve um projeto em JSON) ----------
$arte = prof_arte_ler("Raciocinei.\n```json\n" . json_encode([
    'titulo_curto' => 'Integrais triplas', 'subtitulo' => 'Coordenadas esféricas e o jacobiano',
    'formula' => '∭ f dV = ∭ f ρ² sen φ dρ dφ dθ', 'motivo' => 'superficie', 'cores' => ['#1B0A33', '#7A2FD0'],
    'palavras' => ['jacobiano', 'volume', 'esferas', 'quarta palavra demais'],
], JSON_UNESCAPED_UNICODE) . "\n```");
confere($arte !== null && $arte['titulo_curto'] === 'Integrais triplas' && $arte['motivo'] === 'superficie'
    && $arte['cores'] === ['#1b0a33', '#7a2fd0'] && $arte['formula'] === '∭ f dV = ∭ f ρ² sen φ dρ dφ dθ', 'projeto de capa lido do bloco json');
confere(count($arte['palavras']) === 3, 'no máximo 3 palavras-chave na capa');
$arte = prof_arte_ler(json_encode([
    'titulo_curto' => str_repeat('T', 200) . "\u{0007}<script>", 'subtitulo' => ['não é texto'], 'formula' => '\\iiint f\\,dV',
    'motivo' => 'javascript:alert(1)', 'cores' => ['red', 'url(x)', '#12345'], 'palavras' => 'solta',
]));
confere($arte !== null && prof_caracteres($arte['titulo_curto']) <= 48 && !preg_match('/[\x00-\x1f<>]/', $arte['titulo_curto'])
    && $arte['subtitulo'] === '' && $arte['palavras'] === [], 'textos cortados, sem controle nem < >, campos de tipo errado ficam vazios');
confere($arte['formula'] === '', 'fórmula em LaTeX é descartada (a capa desenha só texto legível)');
confere($arte['motivo'] === 'grafico' && $arte['cores'] === PROF_ARTE_CORES, 'motivo fora da lista e cores inválidas voltam ao padrão');
confere(prof_arte_ler('não é json') === null && prof_arte_ler('{"motivo":"vetores"}') === null, 'sem título não há capa');
$msgs = prof_arte_prompt(['texto' => "[p. 1] Integrais triplas\n[p. 40] Exercícios finais", 'paginas' => 40, 'titulo' => 'Aula 9', 'disciplina' => 'Cálculo III']);
$textoArte = $msgs[1]['content'];
confere(str_contains($msgs[0]['content'], 'JSON') && str_contains($msgs[0]['content'], 'superficie') && str_contains($msgs[0]['content'], 'curvas_nivel')
    && str_contains($textoArte, '[p. 40] Exercícios finais') && str_contains($textoArte, '40 páginas') && str_contains($textoArte, 'Cálculo III'),
    'prompt da arte com a lista de motivos e o texto do PDF inteiro');
confere(!str_contains($msgs[0]['content'], '"cores"') && str_contains($msgs[0]['content'], 'não sugira cores'), 'a cor vem do professor, não do modelo');
// Resposta real da NVIDIA: o Nemotron raciocina antes, e o raciocínio gasta o mesmo limite de tokens (16/12/2026).
$projeto = json_encode(['titulo_curto' => 'Integrais triplas', 'motivo' => 'superficie'], JSON_UNESCAPED_UNICODE);
[$a, $motivo] = prof_arte_resposta(['choices' => [['message' => ['content' => $projeto], 'finish_reason' => 'stop']]]);
confere($a !== null && $a['titulo_curto'] === 'Integrais triplas' && $motivo === '', 'resposta normal vira projeto de capa');
[$a, $motivo] = prof_arte_resposta(['choices' => [['message' => ['content' => '', 'reasoning_content' => 'pensando…'], 'finish_reason' => 'length']]]);
confere($a === null && str_contains($motivo, 'limite'), 'raciocínio que gasta o limite é explicado ao professor');
[$a, $motivo] = prof_arte_resposta(['choices' => [['message' => ['content' => null, 'reasoning_content' => "Vou montar.\n$projeto"], 'finish_reason' => 'stop']]]);
confere($a !== null && $a['motivo'] === 'superficie', 'projeto que veio só no raciocínio é aproveitado');
[$a, $motivo] = prof_arte_resposta(['choices' => [['message' => ['content' => 'Não sei.'], 'finish_reason' => 'stop']]]);
confere($a === null && $motivo !== '', 'resposta sem projeto tem motivo');
$corpoArte = prof_arte_corpo([['role' => 'user', 'content' => 'x']]);
confere(($corpoArte['chat_template_kwargs']['enable_thinking'] ?? null) === false && $corpoArte['max_tokens'] >= 8192,
    'arte pede para o modelo não raciocinar longamente e dá folga de tokens');
// Serviço simulado: se não aceitar o pedido de raciocínio curto (400), tenta de novo sem ele.
$pedidos = [];
$falso = function (array $corpo) use (&$pedidos, $projeto) {
    $pedidos[] = $corpo;
    if (isset($corpo['chat_template_kwargs'])) throw new RuntimeException('O serviço de IA respondeu com erro 400.', 400);
    return [['choices' => [['message' => ['content' => $projeto], 'finish_reason' => 'stop']]], 'modelo'];
};
$res = prof_arte(['texto' => 'x', 'paginas' => 1], $falso);
confere(count($pedidos) === 2 && !isset($pedidos[1]['chat_template_kwargs']) && ($res['arte']['titulo_curto'] ?? '') === 'Integrais triplas',
    'serviço que recusa o raciocínio curto recebe o pedido de novo sem ele');
$res = prof_arte(['texto' => 'x', 'paginas' => 1], fn() => throw new RuntimeException('Não foi possível falar com o serviço de IA.'));
confere($res['arte'] === null && str_contains($res['motivo'], 'Não foi possível falar'), 'falha do serviço chega ao professor com o motivo');
[$st, $r] = api('capa_arte', $jarA, $tokenA, ['texto' => 'Integrais triplas', 'paginas' => 3]);
confere($st === 200 && ($r['ok'] ?? null) === false && ($r['erro'] ?? '') === 'assistente', 'sem chave, a arte avisa e os outros botões seguem valendo');
[$st, $r] = api('capa_arte', $jarA, $tokenA, ['texto' => '', 'paginas' => 0]);
confere(($r['erro'] ?? '') === 'campos', 'arte sem texto do PDF é recusada');
// O Nemotron pode levar até 'tempo_limite' (90 s) por chamada, mais a reserva; o padrão do PHP (30 s)
// cortava a resposta no meio ("O servidor não respondeu como esperado", 16/12/2026).
$fonteApi = file_get_contents($raiz . '/professor/api.php');
foreach (['sugerir', 'capa_arte'] as $acaoIa) {
    $bloco = preg_match("~case '$acaoIa':(.*?)(?:\n    case '|\n    default:)~s", $fonteApi, $m) ? $m[1] : '';
    confere(str_contains($bloco, 'prof_tempo_ia()'), "$acaoIa libera o tempo de espera do serviço de IA");
}
require_once $raiz . '/professor/sugerir.php';
confere(prof_tempo_ia() >= 2 * (int) assistente_config()['tempo_limite'] + 15, 'tempo liberado cobre a chamada e a reserva');

[$st, $r] = api('miniatura', $jarA, $tokenA, ['link' => 'https://drive.google.com/file/d/1AbC_dEf/view']);
confere(($r['ok'] ?? null) === false && ($r['erro'] ?? '') === 'miniatura', 'Drive não tem miniatura');
[$st, $r] = api('miniatura', $jarA, $tokenA, ['link' => 'https://evil.example/x']);
confere(($r['erro'] ?? '') === 'campos', 'miniatura recusa link de outro site');

// ---------- Tarefa 6: página do documento e catálogo público ----------
$base = ['disciplina' => 'Cálculo II', 'tipo' => 'Vídeo', 'autor' => 'Conta ana', 'resumo' => 'Resumo.', 'metadados' => 'Vídeo MP4 · 3 MB', 'topicos' => ['a'], 'relacionados' => [], 'secao' => 'notas', 'conta' => 'ana', 'oculto' => false, 'criado_em' => date('c'), 'atualizado_em' => date('c'), 'capa' => 'enviados/t-video/capa.jpg'];
prof_catalogo_alterar(function ($cat) use ($base) {
    $cat['t-video'] = ['id' => 't-video', 'titulo' => 'Vídeo <script>alert(1)</script>', 'arquivos' => [['url' => 'enviados/t-video/arquivo.mp4', 'formato' => 'video', 'rotulo' => 'Vídeo']]] + $base;
    $cat['t-audio'] = ['id' => 't-audio', 'titulo' => 'Áudio teste', 'tipo' => 'Áudio', 'arquivos' => [['url' => 'enviados/t-audio/arquivo.mp3', 'formato' => 'audio', 'rotulo' => 'Áudio']]] + $base;
    $cat['t-link'] = ['id' => 't-link', 'titulo' => 'Link teste', 'arquivos' => [['url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'formato' => 'link', 'rotulo' => 'Vídeo (YouTube)', 'incorporar' => 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ']]] + $base;
    $cat['t-mau'] = ['id' => 't-mau', 'titulo' => 'Link adulterado', 'arquivos' => [['url' => 'https://evil.example/', 'formato' => 'link', 'rotulo' => 'x', 'incorporar' => 'https://evil.example/embed']]] + $base;
    $cat['t-oculto'] = ['id' => 't-oculto', 'titulo' => 'Oculto', 'oculto' => true] + $cat['t-audio'];
    $cat['limites-e-continuidade'] = ['id' => 'limites-e-continuidade', 'titulo' => 'SUBSTITUÍDO'] + $cat['t-audio'];
    return $cat;
});
[$st, , $html] = http('GET', '/materiais/documento/?id=t-video');
confere($st === 200 && str_contains($html, '<video controls') && str_contains($html, 'src="../enviados/t-video/arquivo.mp4"'), 'documento toca vídeo MP4');
confere(!str_contains($html, '<script>alert(1)</script>') && str_contains($html, '&lt;script&gt;'), 'título escapado no documento');
[, , $html] = http('GET', '/materiais/documento/?id=t-audio');
confere(str_contains($html, '<audio controls') && str_contains($html, 'src="../enviados/t-audio/arquivo.mp3"'), 'documento toca áudio MP3');
[, , $html] = http('GET', '/materiais/documento/?id=t-link');
confere(str_contains($html, '<iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"') && str_contains($html, 'href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"'), 'documento incorpora o link');
[, , $html] = http('GET', '/materiais/documento/?id=t-mau');
confere(!str_contains($html, 'evil.example/embed'), 'incorporação fora da lista não vira iframe');
confere(http('GET', '/materiais/documento/?id=t-oculto')[0] === 404, 'material oculto dá 404');
[, , $html] = http('GET', '/materiais/documento/?id=limites-e-continuidade');
confere(!str_contains($html, 'SUBSTITUÍDO') && str_contains($html, 'Limites e Continuidade'), 'id do catálogo original não é substituído');
[, , $html] = http('GET', '/materiais/documento/?id=cdi2-sequencias');
confere(str_contains($html, '<iframe') && str_contains($html, 'Sequências Numéricas'), 'documentos antigos continuam iguais');

[$st, $hs, $json] = http('GET', '/materiais/documento/professor.php');
$publico = json_decode($json, true)['materiais'] ?? [];
$ids = array_column($publico, 'id');
confere($st === 200 && in_array('t-video', $ids, true) && in_array('t-link', $ids, true), 'catálogo público lista os materiais');
confere(!in_array('t-oculto', $ids, true) && !in_array('limites-e-continuidade', $ids, true), 'catálogo público sem ocultos nem ids repetidos');
confere(!str_contains($json, '"conta"') && !str_contains($json, '"ana"'), 'catálogo público não expõe as contas');
$video = array_values(array_filter($publico, fn($e) => $e['id'] === 't-video'))[0] ?? [];
confere(($video['disc'] ?? '') === 'calc2' && ($video['novo'] ?? null) === true, 'catálogo público com filtro e marca Novo');
confere(http('GET', '/professor/dados/catalogo.json')[0] === 404, 'catálogo completo não é servido');

// ---------- Materiais do site: ajustes feitos no painel (o materiais.json original não muda) ----------
$jsonOriginal = PROF_RAIZ . '/materiais/documento/materiais.json';
$hashOriginal = md5_file($jsonOriginal);
[$st, $r] = api('site_listar', $jarA, $tokenA);
$site = array_column($r['materiais'] ?? [], null, 'id');
confere($st === 200 && count($site) >= 40 && isset($site['limites-e-continuidade'], $site['cdi2-2024-2-p1']), 'painel lista os materiais do site');
$lim = $site['limites-e-continuidade'] ?? [];
confere(($lim['titulo'] ?? '') === 'Limites e Continuidade (Limites e Derivadas)' && ($lim['capa'] ?? '') === 'capas/limites-e-continuidade.jpg'
    && ($lim['ajustado'] ?? null) === false && ($lim['oculto'] ?? null) === false && count($lim['topicos'] ?? []) === 7, 'material do site vem com os dados originais');
confere(!isset($site['t-video']) && !isset($site['t-link']), 'lista do site não mistura os materiais enviados');
// Os 17 PDFs de Álgebra Linear e a Teoria de Superfícies são cartões do catálogo: editáveis como os outros.
$algebra = array_values(array_filter($site, fn($m) => ($m['secao'] ?? '') === 'algebra-linear'));
$arquivosAlgebra = array_map(fn($m) => $m['arquivos'][0]['url'] ?? '', $algebra);
confere(count($algebra) === 17 && in_array('algebra-linear/espacos-vetoriais.pdf', $arquivosAlgebra, true), 'os 17 PDFs de Álgebra Linear são materiais editáveis');
$esp = $site['algebra-espacos-vetoriais'] ?? [];
confere(($esp['titulo'] ?? '') === 'Espaços vetoriais' && ($esp['disciplina_id'] ?? '') === 'algebra' && empty($esp['capa']), 'PDF de Álgebra Linear vem com título, disciplina e sem capa');
$sup = $site['teoria-de-superficies-resolucoes'] ?? [];
confere(($sup['secao'] ?? '') === 'resolucoes-hector' && ($sup['arquivos'][0]['url'] ?? '') === 'calculo-3/teoria-de-superficies-resolucoes.pdf', 'Teoria de Superfícies é material editável');
foreach (array_merge($algebra, [$sup]) as $m) {
    confere(is_file(PROF_RAIZ . '/materiais/' . ($m['arquivos'][0]['url'] ?? '-')), 'PDF existe: ' . ($m['id'] ?? '?'));
}
$htmlMateriais = (string) file_get_contents(PROF_RAIZ . '/materiais/index.html');
foreach (array_merge($algebra, [$sup]) as $m) {
    confere(str_contains($htmlMateriais, 'documento/?id=' . ($m['id'] ?? '-') . '"'), 'cartão na página de Materiais: ' . ($m['id'] ?? '?'));
}
confere(isset($site['livro-calculo-iii'], $site['guias-de-estudo-edt']) && count($site['livro-calculo-iii']['relacionados'] ?? []) === 10, 'Livro de Cálculo III e Guias de EDT são materiais editáveis');
// Regra para quem publica (Claude, Codex): material novo entra em materiais.json, nunca como PDF escrito à mão na página.
confere(!preg_match('/href="[^"]+\.pdf"/i', $htmlMateriais), 'nenhum PDF escrito direto na página de Materiais (todo material é editável no painel)');
// Itens escritos direto na página de Materiais (fora do catálogo) também aparecem, lidos da própria página.
$pagina = $r['pagina'] ?? [];
confere(!array_filter($pagina, fn($p) => in_array($p['secao'] ?? '', ['algebra-linear', 'resolucoes-hector'], true)), 'Álgebra Linear e Resoluções não aparecem mais como "escrito na página"');
confere(array_column($pagina, 'secao') === ['listas'], 'só o botão de Listas resolvidas fica como "escrito na página"');
confere(!array_filter($pagina, fn($p) => str_contains((string) ($p['url'] ?? ''), 'documento/?id=')), 'itens da página não repetem os cartões do catálogo');

$ajuste = ['id' => 'limites-e-continuidade', 'tipo' => 'Slides', 'titulo' => 'Limites e continuidade <b>revisto</b>', 'autor' => 'Prof. Darlan',
    'resumo' => 'Resumo novo.', 'topicos' => ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 'relacionados' => [[['rotulo' => 'Limites', 'url' => '../calc1-limites/']]],
    'capa' => 'data:image/jpeg;base64,' . base64_encode("\xFF\xD8\xFF\xE0capa de teste")];
[$st, $r] = api('site_salvar', $jarA, $tokenA, $ajuste);
confere($st === 200 && ($r['ok'] ?? false) === true, 'professor salva ajuste num material do site');
$capaSite = prof_caminho('enviados') . '/_site/limites-e-continuidade.jpg';
confere(is_file($capaSite) && str_starts_with((string) file_get_contents($capaSite), "\xFF\xD8\xFF"), 'capa nova do material do site gravada');
confere(md5_file($jsonOriginal) === $hashOriginal, 'materiais.json original fica intacto');
[$st, $r] = api('site_salvar', $jarA, $tokenA, ['id' => 'nao-existe'] + $ajuste);
confere($st === 404 && ($r['erro'] ?? '') === 'naoencontrado', 'ajuste só em material que existe');
[, $r] = api('site_salvar', $jarA, $tokenA, ['topicos' => array_map(fn($n) => "tópico $n", range(1, 9))] + $ajuste);
confere(($r['erro'] ?? '') === 'campos', 'material do site aceita até 8 tópicos');
[, $r] = api('site_salvar', $jarA, $tokenA, ['tipo' => 'Qualquer coisa'] + $ajuste);
confere(($r['erro'] ?? '') === 'campos', 'tipo fora da lista é recusado');
[, $r] = api('site_salvar', $jarA, $tokenA, ['relacionados' => [[['rotulo' => 'x', 'url' => 'https://evil.example/']]]] + $ajuste);
confere(($r['erro'] ?? '') === 'campos', 'relacionados do site só com páginas do próprio site');
[$st, $r] = api('site_salvar', $jarA, $tokenA, ['id' => 'cdi2-2024-2-p1', 'tipo' => 'Enunciado', 'titulo' => 'P1 de 2024.2', 'autor' => '', 'resumo' => 'Prova.', 'topicos' => [], 'relacionados' => []]);
confere(($r['ok'] ?? false) === true, 'tipos que o site já usa (Enunciado) são aceitos');

[$st, , $html] = http('GET', '/materiais/documento/?id=limites-e-continuidade');
confere($st === 200 && str_contains($html, 'Limites e continuidade &lt;b&gt;revisto&lt;/b&gt;') && str_contains($html, 'Resumo novo.') && str_contains($html, 'calc1/limites-e-continuidade.pdf'), 'documento mostra o ajuste e o mesmo PDF');
[$st, , $json] = http('GET', '/materiais/documento/professor.php');
$ajustesPublicos = json_decode($json, true)['ajustes'] ?? [];
confere(($ajustesPublicos['limites-e-continuidade']['titulo'] ?? '') === 'Limites e continuidade <b>revisto</b>'
    && str_starts_with($ajustesPublicos['limites-e-continuidade']['capa'] ?? '', 'enviados/_site/limites-e-continuidade.jpg'), 'cartões recebem o ajuste pelo catálogo público');
confere(!str_contains($json, '"conta"') && !str_contains($json, '"ana"'), 'ajustes públicos não expõem as contas');
[, $r] = api('site_listar', $jarB, $tokenB);
$siteB = array_column($r['materiais'] ?? [], null, 'id');
confere(($siteB['limites-e-continuidade']['ajustado'] ?? null) === true && ($siteB['limites-e-continuidade']['titulo'] ?? '') === 'Limites e continuidade <b>revisto</b>', 'outra conta vê o ajuste');

[$st, $r] = api('site_ocultar', $jarB, $tokenB, ['id' => 'limites-e-continuidade', 'oculto' => true]);
confere(($r['ok'] ?? false) === true && http('GET', '/materiais/documento/?id=limites-e-continuidade')[0] === 404, 'material do site pode ser ocultado');
$ajustesPublicos = json_decode(http('GET', '/materiais/documento/professor.php')[2], true)['ajustes'] ?? [];
confere(($ajustesPublicos['limites-e-continuidade']['oculto'] ?? null) === true, 'cartão oculto avisado no catálogo público');
[$st, $r] = api('site_restaurar', $jarA, $tokenA, ['id' => 'limites-e-continuidade']);
[$st2, , $html] = http('GET', '/materiais/documento/?id=limites-e-continuidade');
confere(($r['ok'] ?? false) === true && $st2 === 200 && str_contains($html, 'Limites e Continuidade (Limites e Derivadas)') && !is_file($capaSite), 'restaurar volta ao original e apaga a capa nova');
api('site_restaurar', $jarA, $tokenA, ['id' => 'cdi2-2024-2-p1']);
confere(prof_ajustes_ler() === [], 'sem ajustes depois de restaurar');
confere(http('GET', '/professor/dados/ajustes.json')[0] === 404, 'arquivo de ajustes não é servido');

// ---------- Capa por link: rede simulada, mais a rejeição de endereços internos na API ----------
require_once $raiz . '/professor/capa-remota.php';
$png = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/l2sAAAAASUVORK5CYII=', true);
function capa_resposta(array $headers, string $body = ''): array
{
    $stream = fopen('php://temp', 'w+b');
    fwrite($stream, $body);
    rewind($stream);
    return [$headers, $stream];
}
function capa_recusada(callable $f, string $mensagem): bool
{
    try { $f(); } catch (ProfCapaInvalida $e) { return str_contains($e->getMessage(), $mensagem); }
    return false;
}
$publicoDns = fn($host) => ['93.184.216.34'];
$acessos = [];
$transporte = function ($origem, $ip) use (&$acessos, $png) {
    $acessos[] = [$origem['host'], $ip, $origem['caminho']];
    return count($acessos) === 1
        ? capa_resposta(['HTTP/1.1 302 Found', 'Location: /imagem.png'])
        : capa_resposta(['HTTP/1.1 200 OK', 'Content-Type: text/html'], $png);
};
confere(prof_capa_baixar('https://imagens.example/primeira', $publicoDns, $transporte) === $png
    && $acessos[1] === ['imagens.example', '93.184.216.34', '/imagem.png'], 'capa valida os bytes e fixa o IP a cada salto');
$semConexao = function () { throw new LogicException('A validação não deveria abrir uma conexão.'); };
foreach (['127.0.0.1', '10.1.2.3', '169.254.10.1', '100.64.0.1', '192.0.2.1', '224.0.0.1',
    '::1', 'fe80::1', 'fc00::1', '::ffff:127.0.0.1', '2001:db8::1'] as $ip) {
    confere(!prof_capa_ip_publico($ip), "endereço não público recusado: $ip");
}
confere(prof_capa_ip_publico('2606:4700::1111') && prof_capa_ip_publico('93.184.216.34'), 'aceita destinos globais IPv6 e IPv4');
confere(capa_recusada(fn() => prof_capa_baixar('https://imagens.example/', fn() => ['93.184.216.34', '10.0.0.5'], $semConexao), 'não é público'),
    'DNS com endereço misto é recusado antes da conexão');
$redirectInterno = fn($origem) => capa_resposta(['HTTP/1.1 302 Found', 'Location: https://privado.example/imagem.png']);
confere(capa_recusada(fn() => prof_capa_baixar('https://imagens.example/', fn($host) => $host === 'privado.example' ? ['10.0.0.5'] : ['93.184.216.34'], $redirectInterno),
    'não é público'), 'redirecionamento confere novamente o destino');
$sempreRedireciona = fn() => capa_resposta(['HTTP/1.1 302 Found', 'Location: /outra']);
confere(capa_recusada(fn() => prof_capa_baixar('https://imagens.example/', $publicoDns, $sempreRedireciona), 'redirecionamentos'),
    'cadeia com mais de três redirecionamentos é recusada');
$falso = fn() => capa_resposta(['HTTP/1.1 200 OK', 'Content-Type: image/png'], '<h1>Texto</h1>');
confere(capa_recusada(fn() => prof_capa_baixar('https://imagens.example/', $publicoDns, $falso), 'imagem JPG, PNG ou WebP'), 'tipo declarado não substitui os bytes');
$grande = fn() => capa_resposta(['HTTP/1.1 200 OK'], str_repeat('x', PROF_CAPA_MAX + 1));
confere(capa_recusada(fn() => prof_capa_baixar('https://imagens.example/', $publicoDns, $grande), '5 MB'), 'corta leitura acima de 5 MB mesmo sem Content-Length');
[$st, $r] = api('capa_link', $jarA, $tokenA, ['url' => 'http://127.0.0.1/imagem.png']);
confere($st === 400 && ($r['erro'] ?? '') === 'capa', 'endpoint de capa recusa endereço interno');

// ---------- Classificação e persistência das capas ----------
function mudar_classificacao(string $grupo, string $operacao, array $campos = []): array
{
    global $jarA, $tokenA;
    return api('secoes_alterar', $jarA, $tokenA, ['grupo' => $grupo, 'operacao' => $operacao] + $campos);
}
[$st, $res] = mudar_classificacao('secoes', 'criar', ['nome' => 'Minicursos']);
$secaoNova = $res['id'] ?? '';
confere($st === 200 && $secaoNova === 'minicursos', 'cria seção com id estável');
confere(mudar_classificacao('secoes', 'criar', ['nome' => '  MINICURSOS  '])[0] === 400
    && mudar_classificacao('secoes', 'criar', ['nome' => ''])[0] === 400, 'recusa nomes repetidos e vazios');
[$st, $res] = mudar_classificacao('secoes', 'renomear', ['id' => $secaoNova, 'nome' => 'Minicursos <b>2026</b>']);
confere($st === 200 && $res['id'] === $secaoNova, 'renomear não troca o id');
[$st, $res] = mudar_classificacao('secoes', 'ordenar', ['id' => $secaoNova, 'direcao' => 'subir']);
confere($st === 200 && array_slice(array_column($res['taxonomia']['secoes'], 'id'), -2) === [$secaoNova, 'resolucoes-hector'], 'move a seção para cima');
// Arrastar e soltar: o painel manda a posição final (0 = primeira).
[$st, $res] = mudar_classificacao('secoes', 'ordenar', ['id' => $secaoNova, 'posicao' => 0]);
$ordem = array_column($res['taxonomia']['secoes'] ?? [], 'id');
confere($st === 200 && ($ordem[0] ?? '') === $secaoNova && ($ordem[1] ?? '') === 'calculo-1', 'arrastar leva a seção para a primeira posição');
[$st, $res] = mudar_classificacao('secoes', 'ordenar', ['id' => $secaoNova, 'posicao' => 999]);
$ordem = array_column($res['taxonomia']['secoes'] ?? [], 'id');
confere($st === 200 && end($ordem) === $secaoNova && count($ordem) === 10, 'posição além do fim vai para o fim, sem perder itens');
confere(mudar_classificacao('secoes', 'ordenar', ['id' => $secaoNova, 'posicao' => 'x'])[0] === 400
    && mudar_classificacao('secoes', 'ordenar', ['id' => $secaoNova, 'posicao' => -1])[0] === 400, 'posição inválida é recusada');
[$st, $res] = mudar_classificacao('secoes', 'ordenar', ['id' => $secaoNova, 'posicao' => 8]);
confere($st === 200 && array_slice(array_column($res['taxonomia']['secoes'], 'id'), -2) === [$secaoNova, 'resolucoes-hector'], 'arrastar para o meio da lista');
[$st, $res] = mudar_classificacao('disciplinas', 'criar', ['nome' => 'Computação']);
$discNova = $res['id'] ?? '';
confere($st === 200 && $discNova === 'computacao', 'cria disciplina independente da seção');
// Cor de cada disciplina: a arte do Aula Assistente usa essa cor (pedido do Luiz em 16/12/2026).
$cores = array_column($res['taxonomia']['disciplinas'], 'cor', 'id');
confere(count(array_unique(array_intersect_key($cores, PROF_DISCIPLINAS_INICIAIS))) === count(PROF_DISCIPLINAS_INICIAIS)
    && ($cores[$discNova] ?? '') === PROF_COR_PADRAO, 'disciplinas iniciais com cores diferentes; disciplina nova com o roxo do site');
[$st, $res] = mudar_classificacao('disciplinas', 'cor', ['id' => $discNova, 'cor' => '#1D4ED8']);
confere($st === 200 && array_column($res['taxonomia']['disciplinas'], 'cor', 'id')[$discNova] === '#1d4ed8', 'professor escolhe a cor da disciplina');
confere(mudar_classificacao('disciplinas', 'cor', ['id' => $discNova, 'cor' => 'red'])[0] === 400
    && mudar_classificacao('disciplinas', 'cor', ['id' => $discNova, 'cor' => '#12345'])[0] === 400
    && mudar_classificacao('secoes', 'cor', ['id' => $secaoNova, 'cor' => '#123456'])[0] === 400, 'cor só em #rrggbb e só em disciplinas');
[, $res] = mudar_classificacao('disciplinas', 'renomear', ['id' => $discNova, 'nome' => 'Computação']);
confere(array_column($res['taxonomia']['disciplinas'], 'cor', 'id')[$discNova] === '#1d4ed8', 'renomear mantém a cor');
[$st, $res] = api('publicar', $jarA, $tokenA, ['disciplina_id' => $discNova, 'secao' => $secaoNova,
    'link' => 'https://youtu.be/dQw4w9WgXcQ', 'titulo' => 'Teste de minicursos'] + $campos);
$idNovo = $res['id'] ?? '';
confere($st === 200 && ($res['material']['secao'] ?? '') === $secaoNova && ($res['material']['disciplina_id'] ?? '') === $discNova,
    'publica com disciplina e seção separadas');
confere(mudar_classificacao('secoes', 'apagar', ['id' => $secaoNova])[0] === 400
    && mudar_classificacao('disciplinas', 'apagar', ['id' => $discNova])[0] === 400, 'bloqueia apagar seção ou disciplina com material');
$json = http('GET', '/materiais/documento/professor.php')[2];
$p = json_decode($json, true);
$classificados = array_column($p['materiais'], null, 'id');
confere(($classificados[$idNovo]['secao'] ?? '') === $secaoNova && !str_contains($json, '<b>2026</b>'), 'catálogo envia o material à seção certa e escapa HTML no nome');
confere(mudar_classificacao('secoes', 'ocultar', ['id' => $secaoNova])[0] === 200
    && http('GET', "/materiais/documento/?id=$idNovo")[0] === 404, 'esconder seção remove materiais da vista pública');
mudar_classificacao('secoes', 'ocultar', ['id' => $secaoNova, 'oculto' => false]);
confere(mudar_classificacao('disciplinas', 'renomear', ['id' => $discNova, 'nome' => 'Computação aplicada'])[0] === 200
    && str_contains(http('GET', "/materiais/documento/?id=$idNovo")[2], 'Computação aplicada'), 'renomear disciplina atualiza material já publicado');
[$st, $r] = api('site_salvar', $jarA, $tokenA, ['disciplina_id' => $discNova, 'secao' => $secaoNova] + $ajuste);
confere($st === 200, 'muda a classificação de material do site');
$publicados = json_decode(http('GET', '/materiais/documento/professor.php')[2], true);
confere(($publicados['classificacoes']['limites-e-continuidade']['mover'] ?? false)
    && $publicados['classificacoes']['limites-e-continuidade']['secao'] === $secaoNova, 'cartão original deve ser movido para a seção nova');
$semCapa = $ajuste;
unset($semCapa['capa']);
[$st, $r] = api('site_salvar', $jarA, $tokenA, ['capa_original' => true] + $semCapa);
$aj = prof_ajustes_ler()['limites-e-continuidade'];
confere($st === 200 && !is_file($capaSite) && !isset($aj['capa']) && $aj['secao'] === $secaoNova && $aj['titulo'] === $ajuste['titulo'],
    'voltar à capa original mantém o texto e a classificação');
api('site_restaurar', $jarA, $tokenA, ['id' => 'limites-e-continuidade']);
api('apagar', $jarA, $tokenA, ['id' => $idNovo]);
confere(mudar_classificacao('secoes', 'apagar', ['id' => $secaoNova])[0] === 200
    && mudar_classificacao('disciplinas', 'apagar', ['id' => $discNova])[0] === 200, 'apaga classificações criadas quando vazias');
confere(http('GET', '/professor/dados/secoes.json')[0] === 404 && is_file(prof_caminho('secoes')), 'seções são persistidas em área privada');

// Sessão expirada (o servidor de teste usa PROF_SESSAO_SEGUNDOS=4).
[$jarX, $tokenX] = entra('ana', $senhaA);
sleep(5);
$jarX['aula_prof_logado'] = '1';
[$st, $hsX, $corpoX] = http('POST', '/professor/api.php?acao=estado', ['Content-Type: application/json', "X-CSRF-Token: $tokenX"], '{}', $jarX);
$r = json_decode($corpoX, true) ?? [];
confere($st === 401 && ($r['erro'] ?? '') === 'sessao', 'sessão expira sem uso');
confere(preg_match('~^Set-Cookie: aula_prof_logado=(?:deleted)?;~i', marca_de($hsX)) === 1, 'sessão vencida apaga a marca de login');
$soMarca = ['aula_prof_logado' => '1'];
[, $hsSoMarca] = http('GET', '/professor/', [], '', $soMarca);
confere(preg_match('~^Set-Cookie: aula_prof_logado=(?:deleted)?;~i', marca_de($hsSoMarca)) === 1, 'marca sem sessão é apagada ao abrir o Login');

// Sessões antigas são apagadas pela própria área do professor (no Debian a limpeza do PHP vem desligada).
$antiga = prof_caminho('dados') . '/sessoes/sess_' . str_repeat('a', 26);
@mkdir(dirname($antiga), 0700, true);
file_put_contents($antiga, '');
touch($antiga, time() - 3 * 3600);
putenv('PROF_SESSAO_GC=1');
ob_start();
prof_sessao_abrir();
session_write_close();
ob_end_clean();
clearstatcache();
confere(!is_file($antiga), 'sessões vencidas são apagadas');

echo $falhas ? "$falhas falha(s)\n" : "ok\n";
exit($falhas ? 1 : 0);
