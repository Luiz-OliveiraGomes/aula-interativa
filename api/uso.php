<?php
// Contador de uso somado, para o painel do professor (/professor/uso.php).
// Guarda só números por atividade e por questão do quiz: nada de IP, cookie, sessão ou identificador de aluno.
// Eventos (POST JSON, mesma origem):
//   {"tipo":"abertura","atividade":"calc1-derivada"}
//   {"tipo":"quiz","atividade":"calc1-derivada","questao":"f:abc123","acertou":false,"texto":"Enunciado curto","resposta":"18","correta":"7,84"}
//   questao: f:… fixa, l:… da lista, g:… modelo de questão gerada (conta só acerto e erro, o texto é um exemplo)
// O navegador manda cada abertura uma vez por sessão da aba e cada questão só na primeira conferência da rodada.
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const USO_MAX_QUESTOES = 3000;   // por arquivo; questões novas além disso são ignoradas
const USO_DIAS = 120;            // dias guardados por atividade
const USO_MAX_ERRADAS = 30;      // respostas erradas diferentes guardadas por questão

function uso_arquivo(): string
{
    $outro = getenv('AULA_USO_ARQUIVO');
    return $outro ?: dirname(__DIR__) . '/professor/dados/uso.json';
}

function uso_sair(int $codigo, string $erro = ''): void
{
    http_response_code($codigo);
    echo $erro === '' ? '{"ok":true}' : json_encode(['erro' => $erro], JSON_UNESCAPED_UNICODE);
    exit;
}

function uso_atividade_valida(mixed $a): bool
{
    if (!is_string($a) || !preg_match('/^[\p{L}\p{N}_-]{1,60}$/u', $a)) return false;
    // Só pastas de atividade: index.html com a classe activity-page no <body>.
    $pagina = dirname(__DIR__) . '/' . $a . '/index.html';
    if (!is_file($pagina)) return false;
    return (bool) preg_match('/<body[^>]*class="[^"]*\bactivity-page\b/i', (string) file_get_contents($pagina, false, null, 0, 65536));
}

/** Lê, altera e grava o arquivo com trava exclusiva; a gravação passa por um arquivo temporário. */
function uso_alterar(callable $mudar): void
{
    $arquivo = uso_arquivo();
    $pasta = dirname($arquivo);
    if (!is_dir($pasta)) mkdir($pasta, 0700, true);
    $trava = fopen($arquivo . '.lock', 'c');
    if (!$trava || !flock($trava, LOCK_EX)) uso_sair(503, 'Tente de novo.');
    try {
        $dados = is_file($arquivo) ? json_decode((string) file_get_contents($arquivo), true) : null;
        if (!is_array($dados)) $dados = ['aberturas' => [], 'quiz' => []];
        $dados = $mudar($dados);
        $temp = $arquivo . '.' . bin2hex(random_bytes(6)) . '.tmp';
        file_put_contents($temp, json_encode($dados, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
        rename($temp, $arquivo);
    } finally {
        flock($trava, LOCK_UN);
        fclose($trava);
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') uso_sair(405, 'Método não permitido.');
$origem = $_SERVER['HTTP_ORIGIN'] ?? '';
$esperada = (empty($_SERVER['HTTPS']) || $_SERVER['HTTPS'] === 'off' ? 'http://' : 'https://') . ($_SERVER['HTTP_HOST'] ?? '');
if (($origem !== '' && $origem !== $esperada) || !str_starts_with($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) {
    uso_sair(403, 'Origem não permitida.');
}
$corpo = (string) file_get_contents('php://input', false, null, 0, 2049);
if (strlen($corpo) > 2048) uso_sair(400, 'Evento grande demais.');
$e = json_decode($corpo, true, 4);
if (!is_array($e) || !uso_atividade_valida($e['atividade'] ?? null)) uso_sair(400, 'Evento inválido.');
$atividade = $e['atividade'];
$hoje = date('Y-m-d');

if (($e['tipo'] ?? '') === 'abertura') {
    uso_alterar(function (array $d) use ($atividade, $hoje): array {
        $a = $d['aberturas'][$atividade] ?? ['total' => 0, 'dias' => []];
        $a['total'] = (int) $a['total'] + 1;
        $a['dias'][$hoje] = (int) ($a['dias'][$hoje] ?? 0) + 1;
        ksort($a['dias']);
        $a['dias'] = array_slice($a['dias'], -USO_DIAS, null, true);
        $d['aberturas'][$atividade] = $a;
        return $d;
    });
    uso_sair(200);
}

if (($e['tipo'] ?? '') === 'quiz') {
    $questao = $e['questao'] ?? null;
    // f: questão fixa, l: da lista, g: modelo de questão gerada com números sorteados.
    if (!is_string($questao) || !preg_match('/^[flg]:[A-Za-z0-9:_.\-]{1,80}$/', $questao) || !is_bool($e['acertou'] ?? null)) {
        uso_sair(400, 'Evento inválido.');
    }
    $linha = static function (mixed $v, int $max): string {
        $t = is_string($v) ? trim((string) preg_replace('/\s+/u', ' ', strip_tags($v))) : '';
        return function_exists('mb_substr') ? mb_substr($t, 0, $max) : (string) preg_replace('/^(.{0,' . $max . '}).*$/us', '$1', $t);
    };
    // Texto só para o professor reconhecer a questão: sem marcação, uma linha, até 160 caracteres.
    $texto = $linha($e['texto'] ?? null, 160);
    $acertou = $e['acertou'];
    // Resposta errada (valor digitado ou texto da alternativa): somada por valor, sem dizer quem respondeu.
    // Nas geradas, a resposta e a certa mudam a cada sorteio: só contam acerto e erro do modelo.
    $gerada = str_starts_with($questao, 'g:');
    $resposta = $gerada ? '' : $linha($e['resposta'] ?? null, 120);
    $correta = $gerada ? '' : $linha($e['correta'] ?? null, 120);
    uso_alterar(function (array $d) use ($atividade, $questao, $texto, $acertou, $resposta, $correta): array {
        $existe = isset($d['quiz'][$atividade][$questao]);
        if (!$existe) {
            $total = 0;
            foreach ($d['quiz'] as $qs) $total += count($qs);
            if ($total >= USO_MAX_QUESTOES) return $d;
        }
        $q = $d['quiz'][$atividade][$questao] ?? ['texto' => $texto, 'respostas' => 0, 'erros' => 0];
        if ($q['texto'] === '' && $texto !== '') $q['texto'] = $texto;
        if ($correta !== '' && ($q['correta'] ?? '') === '') $q['correta'] = $correta;
        $q['respostas'] = (int) $q['respostas'] + 1;
        if (!$acertou) $q['erros'] = (int) $q['erros'] + 1;
        if (!$acertou && $resposta !== '') {
            $erradas = is_array($q['erradas'] ?? null) ? $q['erradas'] : [];
            if (isset($erradas[$resposta]) || count($erradas) < USO_MAX_ERRADAS) $erradas[$resposta] = (int) ($erradas[$resposta] ?? 0) + 1;
            $q['erradas'] = $erradas;
        }
        $d['quiz'][$atividade][$questao] = $q;
        return $d;
    });
    uso_sair(200);
}

uso_sair(400, 'Evento inválido.');
