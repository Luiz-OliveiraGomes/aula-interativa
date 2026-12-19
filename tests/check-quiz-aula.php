<?php
// Testes do quiz da aula com tempo (aluno/lib-quiz.php, professor/quizzes.php, aluno/quiz.php).
// Uso: php tests/check-quiz-aula.php
// Roda em pastas temporárias (ALUNO_TESTE_DIR e PROF_TESTE_DIR) e num servidor próprio numa porta livre;
// nada toca os dados reais.
declare(strict_types=1);

$raiz = dirname(__DIR__);
$tmp = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'aula-quiz-teste-' . bin2hex(random_bytes(4));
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

$senhaAna = bin2hex(random_bytes(8));
$senhaBia = bin2hex(random_bytes(8));
$contas = [];
foreach (['ana' => $senhaAna, 'bia' => $senhaBia] as $u => $s) {
    $contas[$u] = ['nome' => "Prof. $u", 'papel' => 'admin', 'hash' => password_hash($s, PASSWORD_DEFAULT)];
}
file_put_contents(prof_caminho('config_local'), '<?php return ' . var_export(['contas' => $contas], true) . ";\n");

// ---------- Núcleo ----------
confere(quizaula_numero('1,5') === 1.5 && quizaula_numero('2') === 2.0 && quizaula_numero('x') === null, 'pontos aceitam vírgula');
confere(quizaula_pontos_exibir(1.5) === '1,5' && quizaula_pontos_exibir(2.0) === '2' && quizaula_pontos_exibir(0.25) === '0,25', 'pontos exibidos sem zeros sobrando');
[$turma] = aluno_turma_criar('ana', 'Cálculo III · teste');
$form = ['titulo' => ' Quiz  relâmpago ', 'turma' => $turma['id'], 'duracao' => '5', 'instrucoes' => "Vale ponto extra.\r\nSem consulta.", 'embaralhar' => '1', 'q' => [
    ['enunciado' => 'Quanto é \(1+1\)?', 'opcoes' => ['1', '2', '', '3'], 'correta' => '1', 'pontos' => '1,5'],
    ['enunciado' => '', 'opcoes' => ['', ''], 'pontos' => '1'], // em branco: some
    ['enunciado' => 'Fluxo de F=(x,y,z) na esfera de raio 1?', 'opcoes' => ['4π', '<b>0</b>', '2π'], 'correta' => '0', 'pontos' => '2'],
]];
$d = quizaula_ler_formulario($form, 'ana');
confere($d['titulo'] === 'Quiz relâmpago' && $d['duracao'] === 5 && $d['embaralhar'] === true, 'título, tempo e embaralhar lidos');
confere(count($d['questoes']) === 2, 'questão em branco descartada');
confere($d['questoes'][0]['opcoes'] === ['1', '2', '3'] && $d['questoes'][0]['correta'] === 1, 'alternativa vazia sai e a correta acompanha');
confere($d['questoes'][0]['pontos'] === 1.5, 'pontos da questão');
confere(quizaula_ler_formulario(['turma' => 'tfalsa000000'] + $form, 'ana')['turma'] === 'tfalsa000000' ? false : true, 'turma inexistente não é aceita');
confere(quizaula_ler_formulario($form, 'bia')['turma'] === '', 'turma de outro professor não é aceita');
confere(quizaula_ler_formulario(['duracao' => '999'] + $form, 'ana')['duracao'] === 180, 'tempo limitado a 180 min');
confere(quizaula_pendencias($d, 'ana') === [], 'quiz completo não tem pendências');
$incompleto = quizaula_ler_formulario(['turma' => '', 'q' => [['enunciado' => 'Sem alternativas', 'opcoes' => ['só uma']]]] + $form, 'ana');
$p = implode(' ', quizaula_pendencias($incompleto, 'ana'));
confere(str_contains($p, 'turma') && str_contains($p, '2 alternativas') && str_contains($p, 'correta'), 'pendências apontam turma, alternativas e correta');

[$idInc, $erro] = quizaula_salvar('ana', '', $incompleto);
confere($idInc !== '' && $erro === '', 'rascunho incompleto pode ser salvo');
[$okPub, $msg] = quizaula_mudar('ana', $idInc, 'publicar');
confere(!$okPub && str_contains($msg, 'Antes de publicar'), 'rascunho incompleto não publica');
[$id, $erro] = quizaula_salvar('ana', '', $d);
confere(quizaula_id_valido($id) && quizaula_do_professor('ana', $id)['situacao'] === 'rascunho', 'rascunho salvo');
confere(quizaula_do_professor('bia', $id) === null, 'outro professor não vê o quiz');
confere(quizaula_mudar('bia', $id, 'publicar')[0] === false, 'outro professor não publica');
confere(quizaula_total(quizaula_do_professor('ana', $id)) === 3.5, 'total de pontos');

// Aluno na turma, e outro fora dela
[$joao] = aluno_cadastrar('João Teste', 'joao.teste', 'senha-do-joao', $turma['codigo'], '127.0.0.1');
[$turmaB] = aluno_turma_criar('bia', 'Outra turma');
[$maria] = aluno_cadastrar('Maria Fora', 'maria.fora', 'senha-da-maria', $turmaB['codigo'], '127.0.0.1');
confere(quizaula_para_aluno($joao) === [], 'rascunho não aparece para o aluno');
confere(quizaula_comecar($joao, $id) !== '', 'aluno não começa um rascunho');
[$okPub] = quizaula_mudar('ana', $id, 'publicar');
confere($okPub && quizaula_do_professor('ana', $id)['situacao'] === 'publicado', 'quiz publicado');
confere(quizaula_salvar('ana', $id, $d)[0] === '', 'quiz publicado não é mais editável');
confere(isset(quizaula_para_aluno($joao)[$id]) && quizaula_para_aluno($maria) === [], 'só a turma do quiz vê');
confere(quizaula_comecar($maria, $id) !== '', 'aluno de outra turma não começa');
confere(quizaula_responder($joao, $id, [0 => 1], false)[0] === false, 'responder antes de começar é recusado');
confere(quizaula_em_andamento($joao) === null, 'quiz publicado mas não começado não está em andamento');
confere(quizaula_comecar($joao, $id) === '', 'aluno começa');
$andamento = quizaula_em_andamento($joao);
confere(($andamento['id'] ?? '') === $id && $andamento['termina'] > time() && quizaula_em_andamento($maria) === null, 'quiz em andamento para quem começou');
confere(quizaula_em_andamento($joao, time() + 3600) === null, 'depois do prazo não está mais em andamento');
$t = quizaula_tentativa($id, $joao);
confere(is_array($t) && count($t['ordem']) === 2 && $t['respostas'] === [], 'tentativa criada com a ordem das questões');
$inicio = $t['inicio'];
confere(quizaula_comecar($joao, $id) === '' && quizaula_tentativa($id, $joao)['inicio'] === $inicio, 'começar de novo não reinicia o tempo');
confere(quizaula_mudar('ana', $id, 'rascunho')[0] === false, 'não volta para rascunho depois que alguém começou');
[$okR, , $rest] = quizaula_responder($joao, $id, [0 => '1', 1 => '7', 9 => '0'], false);
confere($okR && $rest > 280 && $rest <= 300, 'resposta salva, com o tempo restante');
$t = quizaula_tentativa($id, $joao);
confere($t['respostas'] === [0 => 1], 'alternativa e questão inexistentes são ignoradas');
$n = quizaula_nota(quizaula_do_professor('ana', $id), $t);
confere($n['pontos'] === 1.5 && $n['acertos'] === 1 && $n['total'] === 3.5, 'nota parcial');
quizaula_responder($joao, $id, [1 => '1'], true);
$t = quizaula_tentativa($id, $joao);
confere(!empty($t['entregue_em']) && quizaula_nota(quizaula_do_professor('ana', $id), $t)['pontos'] === 1.5, 'entrega: questão errada vale 0');
confere(quizaula_responder($joao, $id, [1 => '0'], true)[0] === false, 'depois de entregar, nada muda');
confere(quizaula_em_andamento($joao) === null, 'depois de entregar não está mais em andamento');

// Tempo esgotado: tentativa com início no passado
quizaula_tentativas_alterar($id, function (array &$ts) { $ts['fulano'] = ['aid' => 'x', 'nome' => 'Fulano', 'inicio' => time() - 600, 'respostas' => [1 => 0], 'entregue_em' => null, 'ordem' => []]; });
$fulano = ['usuario' => 'fulano', 'id' => 'x', 'nome' => 'Fulano', 'turmas' => [$turma['id']]];
confere(quizaula_responder($fulano, $id, [0 => '1'], true)[0] === false, 'depois do tempo (com tolerância) a resposta é recusada');
$linhas = quizaula_resultados(quizaula_do_professor('ana', $id));
confere(($linhas['fulano']['situacao'] ?? '') === 'tempo' && $linhas['fulano']['nota']['pontos'] === 2.0, 'tempo esgotado: valem as respostas salvas');
confere(($linhas['joao.teste']['situacao'] ?? '') === 'entregue' && $linhas['joao.teste']['na_turma'], 'resultados com quem entregou');
confere($linhas['fulano']['na_turma'] === false, 'quem saiu da turma aparece marcado');

// Análise por questão (19/12/2026): só quem terminou; % por alternativa e erro mais comum
$an = quizaula_analise(quizaula_do_professor('ana', $id) + ['id' => $id], $linhas);
confere($an[0]['responderam'] === 1 && $an[0]['acertos'] === 1 && $an[0]['em_branco'] === 1 && $an[0]['erro_comum'] === null, 'análise: questão certa, um em branco, sem erro comum');
confere($an[1]['responderam'] === 2 && $an[1]['acertos'] === 1 && abs($an[1]['taxa'] - 0.5) < 1e-9 && $an[1]['erro_comum'] === 1, 'análise: metade acertou e o erro mais comum é a alternativa b');
confere(array_sum($an[1]['por_opcao']) === $an[1]['responderam'], 'análise: a soma por alternativa bate com quem respondeu');

// Encerrar, reabrir, duplicar
confere(quizaula_mudar('ana', $id, 'encerrar')[0] && quizaula_do_professor('ana', $id)['situacao'] === 'encerrado', 'encerrar');
[$pedro] = aluno_cadastrar('Pedro Atrasado', 'pedro.teste', 'senha-do-pedro', $turma['codigo'], '127.0.0.1');
confere(quizaula_comecar($pedro, $id) !== '', 'quiz encerrado não aceita novas tentativas');
confere(quizaula_resultados(quizaula_do_professor('ana', $id))['pedro.teste']['situacao'] === 'nao-fez', 'quem não fez aparece nos resultados');
confere(quizaula_mudar('ana', $id, 'reabrir')[0] && quizaula_comecar($pedro, $id) === '', 'reabrir deixa começar');
[$okD, , $copia] = quizaula_mudar('ana', $id, 'duplicar');
$c = quizaula_do_professor('ana', $copia);
confere($okD && $c['situacao'] === 'rascunho' && str_ends_with($c['titulo'], '(cópia)') && $c['questoes'] === quizaula_do_professor('ana', $id)['questoes'], 'duplicar cria rascunho igual');
confere(quizaula_tentativas($copia) === [], 'a cópia começa sem respostas');

// Banco de questões (19/12/2026): questões dos outros quizzes do professor, sem repetir
$bancoTodo = quizaula_banco('ana');
confere($bancoTodo !== [] && count($bancoTodo) === count(quizaula_banco('ana', $copia)), 'banco: a cópia idêntica não repete questões');
confere(quizaula_banco('bia') === [] || !array_intersect(array_column(quizaula_banco('bia'), 'enunciado'), array_column($bancoTodo, 'enunciado')), 'banco: só as questões do próprio professor');
$comTaxa = array_filter($bancoTodo, fn($b) => $b['taxa'] !== null);
confere($comTaxa !== [] && min(array_column($comTaxa, 'responderam')) >= 1, 'banco: questões de quiz aplicado trazem a taxa de acerto');

// Aula Assistente público durante o quiz (assistente/quiz-integridade.php)
require_once dirname(__DIR__) . '/assistente/quiz-integridade.php';
$aviso = assistente_quiz_aviso(['titulo' => 'Quiz de fluxo', 'termina' => 1797600000], 'pt');
confere(str_contains($aviso, '«Quiz de fluxo»') && preg_match('/até \d\d:\d\d/', $aviso) === 1 && str_contains($aviso, 'não resolve exercícios'), 'aviso do assistente com título e hora');
confere(str_contains(assistente_quiz_aviso(['titulo' => 'Q', 'termina' => 1797600000], 'es'), 'no resuelve ejercicios'), 'aviso do assistente em espanhol');
$cookieAntes = $_COOKIE;
$_COOKIE = [];
confere(assistente_quiz_em_andamento() === null, 'sem login de aluno, o assistente não procura quiz (nem abre sessão)');
$_COOKIE = $cookieAntes;

// Apagar conta apaga as respostas
confere(aluno_apagar_conta('pedro.teste', 'senha-do-pedro') === '' && !isset(quizaula_tentativas($id)['pedro.teste']), 'apagar a conta apaga as respostas do quiz');
confere(isset(quizaula_tentativas($id)['joao.teste']), 'as respostas dos outros ficam');

// Concorrência: vários processos respondendo ao mesmo tempo
[$id2] = quizaula_salvar('ana', '', ['questoes' => array_fill(0, 20, ['enunciado' => 'Q', 'opcoes' => ['a', 'b'], 'correta' => 0, 'pontos' => 1])] + $d);
quizaula_mudar('ana', $id2, 'publicar');
quizaula_comecar($joao, $id2);
$codigoPhp = 'putenv("PROF_TESTE_DIR=' . addslashes("$tmp/prof") . '"); putenv("ALUNO_TESTE_DIR=' . addslashes("$tmp/aluno") . '"); require "' . addslashes("$raiz/aluno/lib.php") . '";'
    . '$a = aluno_alunos()["joao.teste"]; $n = (int) $argv[1]; for ($i = 0; $i < 5; $i++) quizaula_responder($a, "' . $id2 . '", [$n * 5 + $i % 5 => 1], false);';
$processos = [];
for ($k = 0; $k < 4; $k++) $processos[] = proc_open([PHP_BINARY, '-r', $codigoPhp, (string) $k], [], $tubos2);
foreach ($processos as $pr) proc_close($pr);
confere(count(quizaula_tentativa($id2, $joao)['respostas']) === 20, '4 processos gravando ao mesmo tempo não perdem respostas');

// ---------- Servidor de teste ----------
$porta = 0;
for ($i = 0; $i < 20 && !$porta; $i++) {
    $pp = 18500 + random_int(0, 999);
    if (!@fsockopen('127.0.0.1', $pp, $e1, $e2, 0.1)) $porta = $pp;
}
define('PORTA', $porta);
$servidor = proc_open([PHP_BINARY, '-S', '127.0.0.1:' . PORTA, '-t', $raiz, "$raiz/tools/router.php"],
    [1 => ['file', "$tmp/servidor.log", 'a'], 2 => ['file', "$tmp/servidor.log", 'a']], $tubos, $raiz,
    ['PROF_TESTE_DIR' => "$tmp/prof", 'ALUNO_TESTE_DIR' => "$tmp/aluno", 'AULA_USO_ARQUIVO' => "$tmp/uso.json", 'NVIDIA_API_KEY' => ''] + getenv());
for ($i = 0; $i < 50 && !@fsockopen('127.0.0.1', PORTA, $e1, $e2, 0.1); $i++) usleep(100000);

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
function local_de(array $hs): string
{
    foreach ($hs as $h) if (preg_match('~^Location:\s*(\S+)~i', $h, $m)) return $m[1];
    return '';
}

try {
    confere(http('GET', '/aluno/lib-quiz.php')[0] === 404, 'lib-quiz.php não é servida');
    confere(http('GET', '/aluno/dados/quiz-aula.json')[0] === 404, 'dados do quiz não são servidos');
    $semLogin = [];
    [$st, $hs] = http('GET', '/professor/quizzes.php', [], '', $semLogin);
    confere($st === 303 && local_de($hs) === '/professor/', 'sem login, quizzes.php volta para a entrada');
    $apiQuiz = '/professor/quiz-assistente.php';
    $jsonQuiz = 'Content-Type: application/json';
    confere(http('POST', $apiQuiz, [$jsonQuiz], '{"acao":"montar"}', $semLogin)[0] === 401, 'assistente do quiz exige professor logado');
    confere(http('GET', '/professor/quiz-assistente-lib.php')[0] === 404, 'biblioteca do assistente do quiz não é servida');

    // Professor entra e monta um quiz pelo formulário
    $ana = [];
    [, , $html] = http('GET', '/professor/', [], '', $ana);
    http('POST', '/professor/', [FORM], http_build_query(['usuario' => 'ana', 'senha' => $senhaAna, 'csrf' => csrf_de($html)]), $ana);
    [$st, , $html] = http('GET', '/professor/quizzes.php?novo', [], '', $ana);
    confere($st === 200 && str_contains($html, 'Salvar rascunho') && str_contains($html, 'Cálculo III · teste'), 'editor abre com as turmas');
    [, , $comAssistente] = http('GET', '/professor/quizzes.php?novo&assistente=1', [], '', $ana);
    confere(str_contains($comAssistente, 'aria-controls="quiz-ia-painel" aria-expanded="true"')
        && strpos($html, 'id="quiz-ia-abrir"') < strpos($html, 'id="quiz-colar"'), 'atalho abre o assistente e o botão fica visível fora da seção de colar');
    $quizCsrf = 'X-CSRF-Token: ' . csrf_de($html);
    $quizRevisar = json_encode(['acao' => 'revisar', 'questoes' => [['enunciado' => 'Falta o gabarito', 'opcoes' => ['1', '2']]]]);
    confere(http('POST', $apiQuiz, [$jsonQuiz], $quizRevisar, $ana)[0] === 403, 'assistente do quiz exige CSRF');
    [$st, , $corpoQuiz] = http('POST', $apiQuiz, [$jsonQuiz, $quizCsrf], $quizRevisar, $ana);
    confere($st === 200 && str_contains($corpoQuiz, 'revisao_local') && str_contains($corpoQuiz, 'marque a alternativa correta'), 'revisão local aponta gabarito faltante sem usar IA');
    confere(http('POST', $apiQuiz, [$jsonQuiz, $quizCsrf], '{"acao":"montar","pedido":"Teorema de Stokes"}', $ana)[0] === 503,
        'geração de quiz tem erro claro com IA desativada');
    $campos = ['acao' => 'salvar', 'quiz' => '', 'csrf' => csrf_de($html), 'titulo' => 'Quiz <script>alert(1)</script>', 'turma' => $turma['id'], 'duracao' => '2', 'embaralhar' => '1',
        'q' => [['enunciado' => 'A <b>negrito</b>?', 'opcoes' => ['sim', 'não'], 'correta' => '0', 'pontos' => '0,5']]];
    [$st] = http('POST', '/professor/quizzes.php', [FORM], http_build_query(['csrf' => 'errado'] + $campos), $ana);
    confere($st === 403, 'CSRF errado dá 403');
    [$st, $hs] = http('POST', '/professor/quizzes.php', [FORM], http_build_query($campos), $ana);
    $local = local_de($hs);
    confere($st === 303 && preg_match('~\?editar=(z[a-f0-9]{12})$~', $local, $m) === 1, 'salvar volta ao editor');
    $idWeb = $m[1] ?? '';
    [, , $html] = http('GET', $local, [], '', $ana);
    confere(str_contains($html, 'Rascunho salvo') && !str_contains($html, '<script>alert(1)</script>') && str_contains($html, '&lt;script&gt;'), 'aviso de rascunho e título escapado');
    [, , $lista] = http('GET', '/professor/quizzes.php', [], '', $ana);
    confere(str_contains($lista, 'Rascunho') && str_contains($lista, 'Publicar'), 'lista mostra o rascunho com Publicar');
    [$st, $hs] = http('POST', '/professor/quizzes.php', [FORM], http_build_query(['acao' => 'publicar', 'quiz' => $idWeb, 'csrf' => csrf_de($lista)]), $ana);
    confere(local_de($hs) === '/professor/quizzes.php?id=' . $idWeb, 'publicar leva aos resultados');
    [, , $res] = http('GET', '/professor/quizzes.php?id=' . $idWeb, [], '', $ana);
    confere(str_contains($res, 'No ar') && str_contains($res, 'João Teste') && str_contains($res, 'Não fez'), 'resultados listam a turma');

    $bia = [];
    [, , $html] = http('GET', '/professor/', [], '', $bia);
    http('POST', '/professor/', [FORM], http_build_query(['usuario' => 'bia', 'senha' => $senhaBia, 'csrf' => csrf_de($html)]), $bia);
    confere(http('GET', '/professor/quizzes.php?id=' . $idWeb, [], '', $bia)[0] === 404, 'outro professor recebe 404');
    confere(http('GET', '/professor/quizzes.php?id=' . $idWeb . '&csv=1', [], '', $bia)[0] === 404, 'outro professor não baixa o CSV');

    // Aluno responde pela página
    $jj = [];
    [, , $html] = http('GET', '/aluno/', [], '', $jj);
    http('POST', '/aluno/', [FORM], http_build_query(['acao' => 'entrar', 'usuario' => 'joao.teste', 'senha' => 'senha-do-joao', 'csrf' => csrf_de($html)]), $jj);
    [, , $conta] = http('GET', '/aluno/', [], '', $jj);
    confere(str_contains($conta, 'Quiz da aula aberto') && str_contains($conta, '/aluno/quiz.php?id=' . $idWeb), 'Minha conta chama para o quiz aberto');
    [$st, , $pag] = http('GET', '/aluno/quiz.php?id=' . $idWeb, [], '', $jj);
    confere($st === 200 && str_contains($pag, 'Começar') && !str_contains($pag, 'negrito</b>'), 'página do quiz antes de começar');
    $tk = csrf_de($pag);
    [$st] = http('POST', '/aluno/quiz.php', [FORM, 'Sec-Fetch-Site: cross-site'], http_build_query(['acao' => 'comecar', 'quiz' => $idWeb, 'csrf' => $tk]), $jj);
    confere($st === 403, 'POST cross-site do aluno dá 403');
    http('POST', '/aluno/quiz.php', [FORM], http_build_query(['acao' => 'comecar', 'quiz' => $idWeb, 'csrf' => $tk]), $jj);
    [, , $pag] = http('GET', '/aluno/quiz.php?id=' . $idWeb, [], '', $jj);
    confere(str_contains($pag, 'Tempo restante') && preg_match('~data-restante="(\d+)"~', $pag, $mm) === 1 && (int) $mm[1] > 100, 'cronômetro com o tempo do servidor');
    confere(!str_contains($pag, 'correta'), 'a página do aluno não traz a resposta certa');
    [$st, , $j] = http('POST', '/aluno/quiz.php', [FORM], http_build_query(['acao' => 'salvar', 'quiz' => $idWeb, 'csrf' => $tk, 'q' => '0', 'o' => '0']), $jj);
    $j = json_decode($j, true);
    confere($st === 200 && !empty($j['ok']) && $j['restante'] > 100, 'salvamento automático responde JSON');
    [$st, , $j] = http('POST', '/aluno/quiz.php', [FORM], http_build_query(['acao' => 'salvar', 'quiz' => $idWeb, 'csrf' => 'x', 'q' => '0', 'o' => '1']), $jj);
    confere($st === 403, 'salvamento sem CSRF recusado');
    http('POST', '/aluno/quiz.php', [FORM], http_build_query(['acao' => 'entregar', 'quiz' => $idWeb, 'csrf' => $tk, 'r' => [0 => '0']]), $jj);
    [, , $pag] = http('GET', '/aluno/quiz.php?id=' . $idWeb, [], '', $jj);
    confere(str_contains($pag, 'Sua nota: 0,5 de 0,5') && str_contains($pag, 'quando o professor encerrar'), 'nota depois de entregar, gabarito só no fim');
    [, , $res] = http('GET', '/professor/quizzes.php?id=' . $idWeb, [], '', $ana);
    http('POST', '/professor/quizzes.php', [FORM], http_build_query(['acao' => 'encerrar', 'quiz' => $idWeb, 'csrf' => csrf_de($res), 'voltar' => 'resultados']), $ana);
    [, , $pag] = http('GET', '/aluno/quiz.php?id=' . $idWeb, [], '', $jj);
    confere(str_contains($pag, 'Gabarito') && str_contains($pag, '✓ correta'), 'gabarito depois de encerrar');
    [$st, $hs, $csv] = http('GET', '/professor/quizzes.php?id=' . $idWeb . '&csv=1', [], '', $ana);
    confere($st === 200 && str_starts_with($csv, "\xEF\xBB\xBF") && str_contains($csv, 'João Teste;joao.teste;Entregou;0,5;0,5;100;1 de 1'), 'CSV com a nota do aluno');
    confere(str_contains($csv, 'Q1 (0,5 pt)') && str_contains($csv, "Maria") === false, 'CSV com colunas das questões e só a turma');
    $outro = [];
    [$st] = http('GET', '/aluno/quiz.php?id=' . $idWeb, [], '', $outro);
    confere($st === 200, 'sem login a página pede para entrar');
} finally {
    if (is_resource($servidor)) { proc_terminate($servidor); proc_close($servidor); }
}

echo "$ok verificações ok, $falhas falha(s)\n";
exit($falhas ? 1 : 0);
