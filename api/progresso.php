<?php
// Progresso do aluno logado (aluno/lib.php). Só com a sessão do aluno; o POST exige CSRF e mesma origem.
//   GET                → estado: atividades abertas, melhores notas, recentes e o token CSRF
//   POST (JSON, X-CSRF-Token):
//     {"tipo":"abertura","atividade":"calc1-derivada"}
//     {"tipo":"quiz","atividade":"calc1-derivada","questao":"f:abc123","acertou":true,"texto":"Enunciado curto","resposta":"8/3","correta":"8/3"}
//       questao: f:… fixa, l:… da lista, g:… modelo de questão gerada com números sorteados
//     {"tipo":"nota","atividade":"calc1-derivada","nota":80}
declare(strict_types=1);
require dirname(__DIR__) . '/aluno/lib.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function progresso_sair(int $codigo, array $dados): never
{
    http_response_code($codigo);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

$metodo = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($metodo !== 'GET' && $metodo !== 'POST') progresso_sair(405, ['erro' => 'metodo']);
$origem = $_SERVER['HTTP_ORIGIN'] ?? '';
$esperada = (prof_https() ? 'https://' : 'http://') . ($_SERVER['HTTP_HOST'] ?? '');
if (($origem !== '' && $origem !== $esperada) || ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') === 'cross-site') {
    progresso_sair(403, ['erro' => 'origem']);
}
$aluno = aluno_sessao();
if (!$aluno) progresso_sair(401, ['erro' => 'sessao']);
if ($metodo === 'GET') progresso_sair(200, aluno_estado($aluno) + ['csrf' => aluno_csrf()]);

if (!str_starts_with($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) progresso_sair(415, ['erro' => 'tipo']);
if (!aluno_csrf_ok($_SERVER['HTTP_X_CSRF_TOKEN'] ?? null)) progresso_sair(403, ['erro' => 'csrf']);
$corpo = (string) file_get_contents('php://input', false, null, 0, 2049);
if (strlen($corpo) > 2048) progresso_sair(400, ['erro' => 'grande']);
$e = json_decode($corpo, true, 4);
if (!is_array($e) || !aluno_atividade_valida($e['atividade'] ?? null)) progresso_sair(400, ['erro' => 'invalido']);
$atividade = $e['atividade'];
$aid = (string) $aluno['id'];
// A sessão não é mais alterada: libera a trava do arquivo de sessão para os outros pedidos da página.
session_write_close();

switch ($e['tipo'] ?? '') {
    case 'abertura':
        aluno_registrar_abertura($aid, $atividade);
        progresso_sair(200, ['ok' => true]);
    case 'quiz':
        $questao = $e['questao'] ?? null;
        // f: questão fixa, l: da lista, g: modelo de questão gerada com números sorteados.
        if (!is_string($questao) || !preg_match('/^[flg]:[A-Za-z0-9:_.\-]{1,80}$/', $questao) || !is_bool($e['acertou'] ?? null)) {
            progresso_sair(400, ['erro' => 'invalido']);
        }
        $linha = static function (mixed $v, int $max): string {
            $t = is_string($v) ? aluno_linha(strip_tags($v)) : '';
            return (string) preg_replace('/^(.{0,' . $max . '}).*$/us', '$1', $t);
        };
        // A resposta que o aluno deu (valor digitado ou texto da alternativa) e a certa, para o professor ver na turma.
        aluno_registrar_questao($aid, $atividade, $questao, $e['acertou'], $linha($e['texto'] ?? null, 160), $linha($e['resposta'] ?? null, 120), $linha($e['correta'] ?? null, 120));
        progresso_sair(200, ['ok' => true]);
    case 'nota':
        $nota = $e['nota'] ?? null;
        if (!is_int($nota) || $nota < 0 || $nota > 100) progresso_sair(400, ['erro' => 'invalido']);
        aluno_registrar_nota($aid, $atividade, $nota);
        progresso_sair(200, ['ok' => true]);
}
progresso_sair(400, ['erro' => 'invalido']);
