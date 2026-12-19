<?php
// Testa a área autenticada em um PHP local isolado, sem a chave e sem chamar o modelo.
declare(strict_types=1);

$raiz = dirname(__DIR__);
$tmp = sys_get_temp_dir() . '/aula-assistente-prof-' . bin2hex(random_bytes(6));
mkdir($tmp, 0700, true);
$servidor = null;
register_shutdown_function(function () use ($tmp, &$servidor) {
    if (is_resource($servidor)) { proc_terminate($servidor); proc_close($servidor); }
    foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator($tmp, FilesystemIterator::SKIP_DOTS),
        RecursiveIteratorIterator::CHILD_FIRST) as $item) {
        $item->isDir() ? rmdir($item->getPathname()) : unlink($item->getPathname());
    }
    rmdir($tmp);
});

$senha = bin2hex(random_bytes(12));
$contas = ['contas' => ['docente-teste' => ['nome' => 'Docente de teste', 'papel' => 'admin', 'hash' => password_hash($senha, PASSWORD_DEFAULT)]]];
file_put_contents("$tmp/config.local.php", '<?php return ' . var_export($contas, true) . ';');
$endereco = stream_socket_server('tcp://127.0.0.1:0');
if (!$endereco) throw new RuntimeException('Não foi possível reservar a porta de teste.');
$host = stream_socket_get_name($endereco, false);
fclose($endereco);
// Cada execução usa uma chave própria para o limitador. O roteador remove o arquivo ao fim do teste.
$chaveLimite = 'teste-prof-' . basename($tmp);
$limite = sys_get_temp_dir() . '/aula-assistente-' . sha1($chaveLimite) . '.json';
register_shutdown_function(fn() => is_file($limite) ? unlink($limite) : null);
file_put_contents("$tmp/router.php", '<?php define("ASSISTENTE_SEM_LOCAL", true); '
    . '$_SERVER["REMOTE_ADDR"] = ' . var_export($chaveLimite, true) . '; '
    . 'return require ' . var_export($raiz . '/tools/router.php', true) . ';');
$ambiente = ['PROF_TESTE_DIR' => $tmp, 'ALUNO_TESTE_DIR' => "$tmp/aluno", 'AULA_USO_ARQUIVO' => "$tmp/uso.json",
    'NVIDIA_API_KEY' => '', 'PROF_SESSAO_SEGUNDOS' => '600'] + getenv();
$servidor = proc_open([PHP_BINARY, '-S', $host, '-t', $raiz, "$tmp/router.php"],
    [1 => ['file', "$tmp/php.log", 'a'], 2 => ['file', "$tmp/php.log", 'a']], $tubos, $raiz, $ambiente);

function assistente_prof_teste_http(string $url, string $metodo = 'GET', ?array $dados = null, array $cabecalhos = []): array
{
    $contexto = stream_context_create(['http' => ['method' => $metodo, 'header' => implode("\r\n", $cabecalhos),
        'content' => $dados === null ? '' : json_encode($dados, JSON_THROW_ON_ERROR), 'follow_location' => 0,
        'ignore_errors' => true, 'timeout' => 3]]);
    $corpo = @file_get_contents($url, false, $contexto);
    $linhas = $http_response_header ?? [];
    preg_match('~^HTTP/\S+ (\d+)~', $linhas[0] ?? '', $m);
    return [(int) ($m[1] ?? 0), implode("\n", $linhas), (string) $corpo];
}

$testes = $falhas = 0;
$confere = function (bool $ok, string $nome) use (&$testes, &$falhas): void {
    $testes++;
    if (!$ok) { $falhas++; echo "FALHOU: $nome\n"; }
};
$base = 'http://' . $host;
$painel = $base . '/professor/';
$privado = $painel . 'assistente.php';
$publico = $base . '/assistente/api.php';
$json = ['Content-Type: application/json'];
$pergunta = 'Como publico um PDF no painel?';
$buscar = ['acao' => 'buscar', 'atividade' => 'site', 'consulta' => $pergunta];
$conversar = ['acao' => 'conversar', 'atividade' => 'site', 'mensagens' => [['role' => 'user', 'content' => $pergunta]]];
for ($i = 0; $i < 50; $i++) {
    [$status, $headers, $html] = assistente_prof_teste_http($painel);
    if ($status === 200) break;
    usleep(100000);
}
$confere($status === 200 && !str_contains($html, 'data-atividade="painel-professor"'), 'login sem botão do assistente privado');
$confere(assistente_prof_teste_http($privado)[0] === 303, 'nova aba sem sessão volta ao login');
$confere(assistente_prof_teste_http($base . '/assistente/acervo/painel-professor.json')[0] === 404, 'arquivo privado indisponível por HTTP');
$confere(assistente_prof_teste_http($privado, 'POST', $buscar, [...$json, 'Cookie: aula_prof_logado=1; aula_aluno=aluno-teste'])[0] === 401,
    'marca pública e cookie de aluno não concedem acesso');
foreach ([$buscar, $conversar] as $pedido) {
    [$status, , $corpo] = assistente_prof_teste_http($publico, 'POST', $pedido + ['publico' => 'professor', 'modo' => 'professor'], $json);
    $confere($status === 200 && !str_contains($corpo, 'painel-professor-') && !str_contains($corpo, 'Novo material'),
        'busca e conversa públicas ignoram o modo forjado');
    $pedido['atividade'] = 'painel-professor';
    $confere(assistente_prof_teste_http($publico, 'POST', $pedido, $json)[0] === 404, 'API pública recusa o slug reservado');
}

preg_match('~Set-Cookie: (aula_prof=[^;\r\n]+)~i', $headers, $cookie);
preg_match('~name="csrf" value="([^"]+)"~', $html, $token);
$form = http_build_query(['usuario' => 'docente-teste', 'senha' => $senha, 'csrf' => $token[1] ?? '']);
$ctx = stream_context_create(['http' => ['method' => 'POST', 'header' => "Content-Type: application/x-www-form-urlencoded\r\nCookie: " . ($cookie[1] ?? ''),
    'content' => $form, 'ignore_errors' => true, 'follow_location' => 0, 'timeout' => 3]]);
file_get_contents($painel, false, $ctx);
preg_match('~Set-Cookie: (aula_prof=[^;\r\n]+)~i', implode("\n", $http_response_header ?? []), $cookie);
$sessao = 'Cookie: ' . ($cookie[1] ?? '');
[$status, $headers, $html] = assistente_prof_teste_http($privado, 'GET', null, [$sessao]);
preg_match('~data-csrf="([^"]+)"~', $html, $token);
$csrf = 'X-CSRF-Token: ' . ($token[1] ?? '');
$confere($status === 200 && str_contains($html, 'data-modo="pagina"') && isset($token[1]) && str_contains($headers, 'Cache-Control: no-store'), 'nova aba autenticada com token e sem cache');
foreach (['', 'turmas.php', 'uso.php'] as $pagina) {
    [$status, , $html] = assistente_prof_teste_http($painel . $pagina, 'GET', null, [$sessao]);
    $confere($status === 200 && str_contains($html, 'data-atividade="painel-professor"'), 'botão carregado em /professor/' . $pagina);
}
$confere(assistente_prof_teste_http($privado, 'POST', $buscar, [...$json, $sessao])[0] === 403, 'token é obrigatório com sessão');
$confere(assistente_prof_teste_http($privado, 'POST', $buscar, [...$json, $sessao, 'X-CSRF-Token: inválido'])[0] === 403, 'token inválido recusado');
[$status, , $corpo] = assistente_prof_teste_http($privado, 'POST', $buscar, [...$json, $sessao, $csrf]);
$dados = json_decode($corpo, true);
$confere($status === 200 && ($dados['trechos'][0]['id'] ?? '') === 'painel-professor-publicar-pdf', 'busca privada retorna o guia de publicação');
foreach (['Como publico um PDF?' => 'publicar-pdf', 'Como troco a capa?' => 'capa', 'Como crio uma turma?' => 'criar-turma',
    'Como interpreto os números de Uso do site?' => 'uso'] as $texto => $id) {
    $conversar['mensagens'][0]['content'] = $texto;
    [$status, , $corpo] = assistente_prof_teste_http($privado, 'POST', $conversar, [...$json, $sessao, $csrf]);
    $dados = json_decode($corpo, true);
    $confere($status === 200 && ($dados['modo'] ?? '') === 'guia local'
        && str_contains($dados['mensagem']['content'] ?? '', "[painel-professor-$id]")
        && !isset($dados['mensagem']['tool_calls']), "resposta e citação do guia $id");
}
$confere(assistente_prof_teste_http($privado, 'POST', ['acao' => 'publicar'], [...$json, $sessao, $csrf])[0] === 400, 'assistente não aceita ações do painel');
[$status, , $corpo] = assistente_prof_teste_http($publico, 'POST', $buscar, [...$json, $sessao, $csrf]);
$confere($status === 200 && !str_contains($corpo, 'painel-professor-'), 'API pública continua pública mesmo com cookie do professor');

$sugestoes = $painel . 'sugestoes.php';
$postarSugestao = static function (array $dados, bool $logado = true) use ($sugestoes, $sessao): array {
    $ctx = stream_context_create(['http' => ['method' => 'POST', 'follow_location' => 0, 'timeout' => 5, 'ignore_errors' => true,
        'header' => "Content-Type: application/x-www-form-urlencoded\r\n" . ($logado ? $sessao : ''),
        'content' => http_build_query($dados)]]);
    $corpo = file_get_contents($sugestoes, false, $ctx);
    $headers = implode("\n", $http_response_header ?? []);
    preg_match('~^HTTP/\S+ (\d+)~', $headers, $status);
    preg_match('~^Location: (\S+)~mi', $headers, $local);
    return [(int) ($status[1] ?? 0), (string) $corpo, $local[1] ?? ''];
};
$confere(assistente_prof_teste_http($sugestoes)[0] === 303 && $postarSugestao(['acao' => 'montar'], false)[0] === 401,
    'sugestões exigem sessão para lista e formulário');
$confere(assistente_prof_teste_http($painel . 'dados/sugestoes.json')[0] === 404, 'arquivo de sugestões bloqueado no servidor');
$confere($postarSugestao(['acao' => 'montar'])[0] === 403 && $postarSugestao(['acao' => 'apagar', 'csrf' => 'forjado'])[0] === 403,
    'sugestões exigem CSRF em qualquer alteração');
$dadosSug = ['csrf' => $token[1], 'acao' => 'montar', 'original' => 'Quero setas menores.'];
[$status, $html] = $postarSugestao($dadosSug);
$confere($status === 200 && str_contains($html, 'Em qual atividade ou página') && !is_file("$tmp/dados/sugestoes.json"),
    'pede a atividade quando o pedido é ambíguo e não grava');
$originalSug = 'Quero setas menores em comparação à superfície no fluxo em superfícies paramétricas.';
$dadosSug['original'] = $originalSug;
$dadosSug['aberta'] = '/fluxo-parametrico/';
$dadosSug['estado'] = json_encode([['rotulo' => 'Exemplo', 'valor' => 'Paraboloide de teste']]);
[$status, , $local] = $postarSugestao($dadosSug);
$confere($status === 303 && str_contains($local, '?revisao=') && !is_file("$tmp/dados/sugestoes.json"),
    'rascunho pronto para revisão sem gravação');
parse_str((string) parse_url($local, PHP_URL_QUERY), $revisaoSug);
[$status, , $html] = assistente_prof_teste_http($base . $local, 'GET', null, [$sessao]);
$confere($status === 200 && str_contains($html, 'Fluxo de Campos Vetoriais') && str_contains($html, 'Paraboloide de teste')
    && str_contains($html, 'Páginas parecidas') && str_contains($html, 'Como validar')
    && str_contains($html, 'Tamanho das setas') && str_contains($html, '/stokes/'), 'fluxo contextualizado com solução, estado e páginas vizinhas');
$textoEditado = "## Proposta\n\nRevisão do professor <script>window.injetado=1</script>";
$salvarSug = ['acao' => 'salvar', 'csrf' => $token[1], 'autor' => 'forjado', 'original' => 'forjado',
    'texto' => $textoEditado, 'revisao' => $revisaoSug['revisao'] ?? ''];
$confere($postarSugestao($salvarSug)[0] === 303 && $postarSugestao($salvarSug)[0] === 422,
    'confirmação salva uma vez, sem duplicar a revisão');
$itensSug = json_decode((string) file_get_contents("$tmp/dados/sugestoes.json"), true) ?? [];
$idSug = array_key_first($itensSug);
$registroSug = $itensSug[$idSug] ?? [];
$confere(($registroSug['autor'] ?? '') === 'docente-teste' && ($registroSug['situacao'] ?? '') === 'nova'
    && ($registroSug['original'] ?? '') === $originalSug && ($registroSug['texto'] ?? '') === $textoEditado
    && strtotime($registroSug['data'] ?? '') !== false, 'grava autor da sessão, data, original, edição e situação');
[$status, , $html] = assistente_prof_teste_http($sugestoes, 'GET', null, [$sessao]);
$confere($status === 200 && str_contains($html, 'Copiar para quem programa') && str_contains($html, '## Pedido original registrado')
    && str_contains($html, '&lt;script&gt;window.injetado=1&lt;/script&gt;') && !str_contains($html, '<script>window.injetado=1</script>'),
    'lista e exportação preservam Markdown e escapam o texto');
$mudancaSug = ['acao' => 'situacao', 'csrf' => $token[1], 'id' => $idSug];
$confere($postarSugestao($mudancaSug + ['situacao' => 'arbitraria'])[0] === 422, 'situação fora da lista recusada');
$confere($postarSugestao($mudancaSug + ['situacao' => 'em andamento'])[0] === 303
    && str_contains((string) file_get_contents("$tmp/dados/sugestoes.json"), 'em andamento'), 'atualiza situação válida');
$confere($postarSugestao(['acao' => 'apagar', 'csrf' => $token[1], 'id' => $idSug])[0] === 303
    && json_decode((string) file_get_contents("$tmp/dados/sugestoes.json"), true) === [], 'apaga a sugestão selecionada');

$travaSug = fopen("$tmp/dados/sugestoes.lock", 'c');
flock($travaSug, LOCK_EX);
$scriptSug = "$tmp/teste-trava-sugestoes.php";
file_put_contents($scriptSug, '<?php require ' . var_export($raiz . '/professor/lib.php', true)
    . '; require ' . var_export($raiz . '/professor/sugestoes-lib.php', true)
    . '; file_put_contents($argv[1], "pronto"); prof_sugestao_alterar("salvar", "teste de trava", ["original" => "pedido", "texto" => "proposta"]);');
$processosSug = [];
for ($i = 0; $i < 2; $i++) $processosSug[] = proc_open([PHP_BINARY, $scriptSug, "$tmp/pronto-$i"],
    [1 => ['file', "$tmp/php.log", 'a'], 2 => ['file', "$tmp/php.log", 'a']], $tubos, $raiz, $ambiente);
for ($i = 0; $i < 30 && (!is_file("$tmp/pronto-0") || !is_file("$tmp/pronto-1")); $i++) usleep(50000);
$confere(is_file("$tmp/pronto-0") && is_file("$tmp/pronto-1")
    && json_decode((string) file_get_contents("$tmp/dados/sugestoes.json"), true) === [], 'gravadores aguardam a trava exclusiva');
flock($travaSug, LOCK_UN);
fclose($travaSug);
foreach ($processosSug as $p) if (is_resource($p)) proc_close($p);
$confere(count(json_decode((string) file_get_contents("$tmp/dados/sugestoes.json"), true) ?? []) === 2,
    'duas gravações concorrentes preservam os dois registros');

$sair = stream_context_create(['http' => ['method' => 'POST', 'header' => "Content-Type: application/x-www-form-urlencoded\r\n$sessao",
    'content' => http_build_query(['acao' => 'sair', 'csrf' => $token[1]]), 'ignore_errors' => true, 'follow_location' => 0, 'timeout' => 3]]);
file_get_contents($painel, false, $sair);
$confere(assistente_prof_teste_http($privado, 'POST', $buscar, [...$json, $sessao, $csrf])[0] === 401, 'cookie e token anteriores deixam de funcionar ao sair');

define('ASSISTENTE_SEM_LOCAL', true);
require $raiz . '/assistente/lib.php';
$confere(assistente_buscar_professor($pergunta)[0] === [], 'a busca interna exige o modo autorizado pelo servidor');
define('ASSISTENTE_MODO_PROFESSOR', true);
[$trechos] = assistente_buscar_professor($pergunta);
$confere(str_contains(assistente_prompt_professor($trechos), '[painel-professor-publicar-pdf]')
    && !str_contains(assistente_prompt_geral([], 'Aula Interativa'), '[painel-professor-publicar-pdf]'),
    'guias citáveis entram só no prompt do painel');

echo "$testes verificações, $falhas falhas\n";
exit($falhas ? 1 : 0);
