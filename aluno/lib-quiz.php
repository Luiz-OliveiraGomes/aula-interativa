<?php
// Quiz da aula (pedido do professor, 19/12/2026): o professor monta um quiz de múltipla escolha com
// tempo e pontos por questão, guarda como rascunho e publica para uma turma quando quiser
// (por exemplo, nos 10 minutos finais da aula). Cada aluno da turma responde uma vez, dentro do tempo;
// o professor vê as notas e baixa o CSV para dar ponto extra.
// Carregado por aluno/lib.php. Dados em aluno/dados/: quiz-aula.json (quizzes) e quiz-aula/<id>.json
// (tentativas, uma trava por quiz). Desenho em docs/quiz-aula.md.
declare(strict_types=1);

function quizaula_limites(): array
{
    return [
        'questoes' => 50, 'opcoes' => 8, 'duracao_max' => 180, 'por_professor' => 300,
        'titulo' => 120, 'instrucoes' => 1000, 'enunciado' => 2000, 'opcao' => 500,
        'pontos_max' => 100,
        'tolerancia' => 15, // segundos aceitos depois do fim do tempo (rede lenta, envio automático)
    ];
}

function quizaula_arquivo(): string
{
    return aluno_caminho('dados') . '/quiz-aula.json';
}

function quizaula_pasta(): string
{
    $pasta = aluno_caminho('dados') . '/quiz-aula';
    if (!is_dir($pasta)) mkdir($pasta, 0700, true);
    return $pasta;
}

function quizaula_id_valido(mixed $id): bool
{
    return is_string($id) && (bool) preg_match('/^z[a-f0-9]{12}$/', $id);
}

function quizaula_todos(): array
{
    return prof_json_ler(quizaula_arquivo());
}

/** Altera a lista de quizzes sob trava: $f(&$quizzes) devolve o resultado. */
function quizaula_alterar(callable $f): mixed
{
    return aluno_com_trava(aluno_caminho('dados') . '/quiz-aula.lock', function () use ($f) {
        $quizzes = quizaula_todos();
        $antes = $quizzes;
        $resultado = $f($quizzes);
        if ($quizzes !== $antes) prof_json_gravar(quizaula_arquivo(), $quizzes);
        return $resultado;
    });
}

function quizaula_tentativas(string $id): array
{
    return quizaula_id_valido($id) ? prof_json_ler(quizaula_pasta() . "/$id.json") : [];
}

/** Altera as tentativas de um quiz sob a trava dele: $f(&$tentativas). */
function quizaula_tentativas_alterar(string $id, callable $f): mixed
{
    if (!quizaula_id_valido($id)) throw new InvalidArgumentException('quiz inválido');
    $pasta = quizaula_pasta();
    return aluno_com_trava("$pasta/$id.lock", function () use ($id, $pasta, $f) {
        $tentativas = quizaula_tentativas($id);
        $antes = $tentativas;
        $resultado = $f($tentativas);
        if ($tentativas !== $antes) prof_json_gravar("$pasta/$id.json", $tentativas);
        return $resultado;
    });
}

// ---------- Textos e números ----------

/** Texto de várias linhas: sem caracteres de controle (fora a quebra de linha), cortado em $max. */
function quizaula_texto(mixed $v, int $max): string
{
    if (!is_string($v)) return '';
    $v = str_replace(["\r\n", "\r"], "\n", $v);
    $v = (string) preg_replace('/[\x00-\x09\x0B-\x1F\x7F]+/u', ' ', $v);
    $v = trim((string) preg_replace("/\n{3,}/", "\n\n", $v));
    if (prof_caracteres($v) > $max) {
        preg_match('/^.{0,' . $max . '}/su', $v, $m);
        $v = rtrim($m[0] ?? '');
    }
    return $v;
}

/** "1,5", "1.5" ou 1.5 viram 1.5; null se não é número. */
function quizaula_numero(mixed $v): ?float
{
    if (is_int($v) || is_float($v)) return (float) $v;
    if (!is_string($v)) return null;
    $v = str_replace(',', '.', trim($v));
    return is_numeric($v) ? (float) $v : null;
}

/** 1.5 vira "1,5"; 2.0 vira "2". */
function quizaula_pontos_exibir(float $p): string
{
    return rtrim(rtrim(number_format($p, 2, ',', ''), '0'), ',');
}

function quizaula_total(array $quiz): float
{
    return round(array_sum(array_map(fn($q) => (float) ($q['pontos'] ?? 0), $quiz['questoes'] ?? [])), 2);
}

// ---------- Professor: montar, guardar e publicar ----------

function quizaula_do_professor(string $professor, string $id): ?array
{
    $quiz = quizaula_id_valido($id) ? (quizaula_todos()[$id] ?? null) : null;
    return is_array($quiz) && ($quiz['professor'] ?? '') === $professor ? $quiz : null;
}

/** Quizzes de um professor, do mais recente para o mais antigo. */
function quizaula_lista_professor(string $professor): array
{
    $lista = array_filter(quizaula_todos(), fn($q) => is_array($q) && ($q['professor'] ?? '') === $professor);
    uasort($lista, fn($a, $b) => ($b['atualizado_em'] ?? 0) <=> ($a['atualizado_em'] ?? 0));
    return $lista;
}

/**
 * Lê o formulário do editor. Um rascunho pode ficar incompleto (ver quizaula_pendencias);
 * questões totalmente em branco são descartadas.
 */
function quizaula_ler_formulario(array $post, string $professor): array
{
    $L = quizaula_limites();
    $titulo = aluno_linha(quizaula_texto($post['titulo'] ?? '', $L['titulo']));
    $turma = is_string($post['turma'] ?? null) ? $post['turma'] : '';
    if ($turma !== '' && !aluno_turma_do_professor($professor, $turma)) $turma = '';
    $duracao = (int) quizaula_numero($post['duracao'] ?? '');
    $duracao = max(1, min($L['duracao_max'], $duracao ?: 10));
    $questoes = [];
    foreach (is_array($post['q'] ?? null) ? $post['q'] : [] as $q) {
        if (!is_array($q) || count($questoes) >= $L['questoes']) continue;
        $enunciado = quizaula_texto($q['enunciado'] ?? '', $L['enunciado']);
        $correta = isset($q['correta']) && is_numeric($q['correta']) ? (string) (int) $q['correta'] : '';
        $opcoes = [];
        $certa = -1;
        foreach (is_array($q['opcoes'] ?? null) ? $q['opcoes'] : [] as $i => $o) {
            $t = quizaula_texto($o, $L['opcao']);
            if ($t === '' || count($opcoes) >= $L['opcoes']) continue;
            if ((string) $i === $correta) $certa = count($opcoes);
            $opcoes[] = $t;
        }
        if ($enunciado === '' && !$opcoes) continue;
        $pontos = quizaula_numero($q['pontos'] ?? null);
        $pontos = $pontos === null ? 1.0 : round(max(0, min($L['pontos_max'], $pontos)), 2);
        $questoes[] = ['enunciado' => $enunciado, 'opcoes' => $opcoes, 'correta' => $certa, 'pontos' => $pontos];
    }
    return [
        'titulo' => $titulo,
        'turma' => $turma,
        'duracao' => $duracao,
        'instrucoes' => quizaula_texto($post['instrucoes'] ?? '', $L['instrucoes']),
        'embaralhar' => !empty($post['embaralhar']),
        'questoes' => $questoes,
    ];
}

/** O que falta para publicar: lista de mensagens (vazia = pronto). */
function quizaula_pendencias(array $quiz, ?string $professor = null): array
{
    $p = [];
    if (($quiz['titulo'] ?? '') === '') $p[] = 'Dê um título ao quiz.';
    if (($quiz['turma'] ?? '') === '') $p[] = 'Escolha a turma que vai responder.';
    elseif ($professor !== null && !aluno_turma_do_professor($professor, (string) $quiz['turma'])) $p[] = 'A turma escolhida não existe mais.';
    $questoes = $quiz['questoes'] ?? [];
    if (!$questoes) $p[] = 'Ponha pelo menos uma questão.';
    foreach ($questoes as $i => $q) {
        $n = $i + 1;
        if (($q['enunciado'] ?? '') === '') $p[] = "Questão $n: escreva o enunciado.";
        if (count($q['opcoes'] ?? []) < 2) $p[] = "Questão $n: ponha pelo menos 2 alternativas.";
        if (!isset($q['opcoes'][(int) ($q['correta'] ?? -1)])) $p[] = "Questão $n: marque a alternativa correta.";
        if ((float) ($q['pontos'] ?? 0) <= 0) $p[] = "Questão $n: os pontos precisam ser maiores que zero.";
    }
    return $p;
}

/** Guarda um rascunho novo ($id = '') ou altera um rascunho. [id, ''] ou ['', erro]. */
function quizaula_salvar(string $professor, string $id, array $dados): array
{
    return quizaula_alterar(function (array &$quizzes) use ($professor, $id, $dados) {
        $agora = time();
        if ($id === '') {
            $meus = array_filter($quizzes, fn($q) => is_array($q) && ($q['professor'] ?? '') === $professor);
            if (count($meus) >= quizaula_limites()['por_professor']) return ['', 'Você chegou ao limite de quizzes guardados. Apague alguns antigos.'];
            do { $id = 'z' . bin2hex(random_bytes(6)); } while (isset($quizzes[$id]));
            $quizzes[$id] = ['id' => $id, 'professor' => $professor, 'situacao' => 'rascunho', 'criado_em' => $agora];
        } else {
            $atual = $quizzes[$id] ?? null;
            if (!is_array($atual) || ($atual['professor'] ?? '') !== $professor) return ['', 'Quiz não encontrado.'];
            if (($atual['situacao'] ?? '') !== 'rascunho') return ['', 'Este quiz já foi publicado e não pode mais ser editado. Use "Duplicar" para fazer outro a partir dele.'];
        }
        if ($dados['titulo'] === '') $dados['titulo'] = 'Quiz sem título';
        $quizzes[$id] = array_merge($quizzes[$id], $dados, ['atualizado_em' => $agora]);
        return [$id, ''];
    });
}

/**
 * Ações da lista: publicar, encerrar, reabrir, rascunho (despublicar antes de alguém começar),
 * duplicar e apagar. Devolve [ok, mensagem, id] (id do quiz novo em "duplicar").
 */
function quizaula_mudar(string $professor, string $id, string $acao): array
{
    if (!quizaula_id_valido($id)) return [false, 'Quiz não encontrado.', ''];
    $tentativas = count(quizaula_tentativas($id));
    $r = quizaula_alterar(function (array &$quizzes) use ($professor, $id, $acao, $tentativas) {
        $quiz = $quizzes[$id] ?? null;
        if (!is_array($quiz) || ($quiz['professor'] ?? '') !== $professor) return [false, 'Quiz não encontrado.', ''];
        $situacao = $quiz['situacao'] ?? 'rascunho';
        $agora = time();
        switch ($acao) {
            case 'publicar':
                if ($situacao !== 'rascunho') return [false, 'Este quiz já foi publicado.', ''];
                $falta = quizaula_pendencias($quiz, $professor);
                if ($falta) return [false, 'Antes de publicar: ' . implode(' ', $falta), ''];
                $quizzes[$id]['situacao'] = 'publicado';
                $quizzes[$id]['publicado_em'] = $agora;
                unset($quizzes[$id]['encerrado_em']);
                break;
            case 'encerrar':
                if ($situacao !== 'publicado') return [false, 'Só um quiz publicado pode ser encerrado.', ''];
                $quizzes[$id]['situacao'] = 'encerrado';
                $quizzes[$id]['encerrado_em'] = $agora;
                break;
            case 'reabrir':
                if ($situacao !== 'encerrado') return [false, 'Só um quiz encerrado pode ser reaberto.', ''];
                $quizzes[$id]['situacao'] = 'publicado';
                unset($quizzes[$id]['encerrado_em']);
                break;
            case 'rascunho':
                if ($situacao !== 'publicado') return [false, 'Só um quiz publicado volta a ser rascunho.', ''];
                if ($tentativas > 0) return [false, 'Alguns alunos já começaram este quiz: encerre-o em vez de voltar para rascunho.', ''];
                $quizzes[$id]['situacao'] = 'rascunho';
                unset($quizzes[$id]['publicado_em']);
                break;
            case 'duplicar':
                $meus = array_filter($quizzes, fn($q) => is_array($q) && ($q['professor'] ?? '') === $professor);
                if (count($meus) >= quizaula_limites()['por_professor']) return [false, 'Você chegou ao limite de quizzes guardados. Apague alguns antigos.', ''];
                do { $novo = 'z' . bin2hex(random_bytes(6)); } while (isset($quizzes[$novo]));
                $copia = array_intersect_key($quiz, array_flip(['titulo', 'turma', 'duracao', 'instrucoes', 'embaralhar', 'questoes']));
                preg_match('/^.{0,' . (quizaula_limites()['titulo'] - 9) . '}/su', (string) $copia['titulo'], $m);
                $copia['titulo'] = rtrim($m[0] ?? '') . ' (cópia)';
                $quizzes[$novo] = ['id' => $novo, 'professor' => $professor, 'situacao' => 'rascunho', 'criado_em' => $agora] + $copia + ['atualizado_em' => $agora];
                return [true, 'Cópia criada como rascunho.', $novo];
            case 'apagar':
                unset($quizzes[$id]);
                return [true, 'Quiz apagado, com as respostas dos alunos.', ''];
            default:
                return [false, 'Ação desconhecida.', ''];
        }
        $quizzes[$id]['atualizado_em'] = $agora;
        return [true, ['publicar' => 'Quiz publicado: os alunos da turma já podem responder.', 'encerrar' => 'Quiz encerrado: ninguém mais responde, e as notas estão fechadas.',
            'reabrir' => 'Quiz reaberto.', 'rascunho' => 'O quiz voltou a ser rascunho e saiu do site.'][$acao], ''];
    });
    if ($r[0] && $acao === 'apagar') {
        foreach (['json', 'lock'] as $ext) {
            $arquivo = quizaula_pasta() . "/$id.$ext";
            if (is_file($arquivo)) @unlink($arquivo);
        }
    }
    return $r;
}

// ---------- Tentativas e notas ----------

/** Fim do tempo da tentativa: início + duração, ou antes, se o professor encerrou o quiz. */
function quizaula_prazo(array $quiz, array $t): int
{
    $prazo = (int) ($t['inicio'] ?? 0) + 60 * (int) ($quiz['duracao'] ?? 0);
    if (($quiz['situacao'] ?? '') === 'encerrado') $prazo = min($prazo, (int) ($quiz['encerrado_em'] ?? $prazo));
    return $prazo;
}

function quizaula_terminou(array $quiz, array $t, ?int $agora = null): bool
{
    return !empty($t['entregue_em']) || ($agora ?? time()) > quizaula_prazo($quiz, $t);
}

/** Quando a tentativa acabou: a entrega, ou o fim do tempo para quem não entregou. */
function quizaula_fim(array $quiz, array $t): int
{
    return !empty($t['entregue_em']) ? (int) $t['entregue_em'] : quizaula_prazo($quiz, $t);
}

/** ['pontos', 'total', 'acertos', 'questoes' => [i => ['resposta', 'acertou', 'pontos']]]. */
function quizaula_nota(array $quiz, array $t): array
{
    $pontos = 0.0;
    $acertos = 0;
    $por = [];
    foreach ($quiz['questoes'] ?? [] as $i => $q) {
        $r = $t['respostas'][$i] ?? null;
        $ok = $r !== null && (int) $r === (int) $q['correta'];
        $por[$i] = ['resposta' => $r === null ? null : (int) $r, 'acertou' => $ok, 'pontos' => $ok ? (float) $q['pontos'] : 0.0];
        if ($ok) { $pontos += (float) $q['pontos']; $acertos++; }
    }
    return ['pontos' => round($pontos, 2), 'total' => quizaula_total($quiz), 'acertos' => $acertos, 'questoes' => $por];
}

/** Quizzes publicados ou encerrados das turmas do aluno, do mais recente para o mais antigo. */
function quizaula_para_aluno(array $aluno): array
{
    $turmas = $aluno['turmas'] ?? [];
    $lista = array_filter(quizaula_todos(), fn($q) => is_array($q) && in_array($q['situacao'] ?? '', ['publicado', 'encerrado'], true)
        && in_array($q['turma'] ?? '', $turmas, true));
    uasort($lista, fn($a, $b) => ($b['publicado_em'] ?? 0) <=> ($a['publicado_em'] ?? 0));
    return $lista;
}

function quizaula_do_aluno(array $aluno, string $id): ?array
{
    if (!quizaula_id_valido($id)) return null;
    return quizaula_para_aluno($aluno)[$id] ?? null;
}

/** Tentativa do aluno (conferindo o id da conta, caso o usuário tenha sido recriado) ou null. */
function quizaula_tentativa(string $id, array $aluno): ?array
{
    $t = quizaula_tentativas($id)[$aluno['usuario']] ?? null;
    return is_array($t) && ($t['aid'] ?? '') === ($aluno['id'] ?? '') ? $t : null;
}

/**
 * Quiz que o aluno está respondendo agora (começou, não entregou e o tempo não acabou) ou null:
 * ['id', 'titulo', 'termina' => timestamp]. Serve para o Aula Assistente público não resolver
 * as questões de um quiz em andamento (pedido ao Codex em docs/pedido-codex-quiz-imagem.md).
 */
function quizaula_em_andamento(array $aluno, ?int $agora = null): ?array
{
    foreach (quizaula_para_aluno($aluno) as $id => $quiz) {
        if (($quiz['situacao'] ?? '') !== 'publicado') continue;
        $t = quizaula_tentativa((string) $id, $aluno);
        if ($t && !quizaula_terminou($quiz, $t, $agora)) {
            return ['id' => (string) $id, 'titulo' => (string) ($quiz['titulo'] ?? ''), 'termina' => quizaula_prazo($quiz, $t)];
        }
    }
    return null;
}

/** Começa a tentativa (uma por aluno). Erro ou ''. */
function quizaula_comecar(array $aluno, string $id): string
{
    $quiz = quizaula_do_aluno($aluno, $id);
    if (!$quiz) return 'Quiz não encontrado.';
    return quizaula_tentativas_alterar($id, function (array &$tentativas) use ($aluno, $quiz) {
        $u = (string) $aluno['usuario'];
        if (isset($tentativas[$u]) && ($tentativas[$u]['aid'] ?? '') === $aluno['id']) return '';
        if (($quiz['situacao'] ?? '') !== 'publicado') return 'Este quiz foi encerrado pelo professor.';
        $ordem = array_keys($quiz['questoes']);
        if (!empty($quiz['embaralhar'])) shuffle($ordem);
        $ordem = array_map(function ($qi) use ($quiz) {
            $opcoes = array_keys($quiz['questoes'][$qi]['opcoes']);
            if (!empty($quiz['embaralhar'])) shuffle($opcoes);
            return [$qi, $opcoes];
        }, $ordem);
        $tentativas[$u] = ['aid' => $aluno['id'], 'nome' => $aluno['nome'], 'inicio' => time(), 'respostas' => [], 'entregue_em' => null, 'ordem' => $ordem];
        return '';
    });
}

/**
 * Grava respostas ([questão => alternativa], índices do quiz) e, com $entregar, entrega.
 * Depois do tempo (com tolerância), nada muda. [ok, erro, segundos restantes].
 */
function quizaula_responder(array $aluno, string $id, array $respostas, bool $entregar): array
{
    $quiz = quizaula_do_aluno($aluno, $id);
    if (!$quiz) return [false, 'Quiz não encontrado.', 0];
    return quizaula_tentativas_alterar($id, function (array &$tentativas) use ($aluno, $quiz, $respostas, $entregar) {
        $u = (string) $aluno['usuario'];
        $t = $tentativas[$u] ?? null;
        if (!is_array($t) || ($t['aid'] ?? '') !== $aluno['id']) return [false, 'Comece o quiz antes de responder.', 0];
        if (!empty($t['entregue_em'])) return [false, 'Você já entregou este quiz.', 0];
        $agora = time();
        $prazo = quizaula_prazo($quiz, $t);
        if ($agora > $prazo + quizaula_limites()['tolerancia']) return [false, 'O tempo acabou. Valem as respostas que já estavam salvas.', 0];
        foreach ($respostas as $q => $o) {
            if (!is_int($q) && !preg_match('/^\d{1,3}$/', (string) $q)) continue;
            $q = (int) $q;
            if (!isset($quiz['questoes'][$q])) continue;
            if ($o === null || $o === '') { unset($t['respostas'][$q]); continue; }
            if (!is_numeric($o) || !isset($quiz['questoes'][$q]['opcoes'][(int) $o])) continue;
            $t['respostas'][$q] = (int) $o;
        }
        if ($entregar) $t['entregue_em'] = min($agora, $prazo);
        $tentativas[$u] = $t;
        return [true, '', max(0, $prazo - $agora)];
    });
}

/**
 * Linhas da página de resultados e do CSV: todos os alunos da turma (quem não fez também)
 * e quem respondeu e depois saiu da turma. Ordem por nome.
 */
function quizaula_resultados(array $quiz): array
{
    $tentativas = quizaula_tentativas((string) $quiz['id']);
    $agora = time();
    $linhas = [];
    foreach (aluno_da_turma((string) ($quiz['turma'] ?? '')) as $u => $a) {
        $linhas[$u] = ['nome' => (string) $a['nome'], 'usuario' => (string) $u, 'na_turma' => true, 'tentativa' => null];
    }
    foreach ($tentativas as $u => $t) {
        if (!is_array($t)) continue;
        $linhas[$u] ??= ['nome' => (string) ($t['nome'] ?? $u), 'usuario' => (string) $u, 'na_turma' => false];
        $linhas[$u]['tentativa'] = $t;
    }
    foreach ($linhas as &$l) {
        $t = $l['tentativa'];
        if (!$t) { $l['situacao'] = 'nao-fez'; continue; }
        $l['nota'] = quizaula_nota($quiz, $t);
        $l['situacao'] = !empty($t['entregue_em']) ? 'entregue' : (quizaula_terminou($quiz, $t, $agora) ? 'tempo' : 'respondendo');
        $l['inicio'] = (int) $t['inicio'];
        $l['fim'] = $l['situacao'] === 'respondendo' ? 0 : quizaula_fim($quiz, $t);
    }
    unset($l);
    uasort($linhas, fn($a, $b) => strcasecmp(aluno_sem_acento($a['nome']), aluno_sem_acento($b['nome'])));
    return $linhas;
}

/**
 * Análise por questão (19/12/2026), só com quem terminou (entregou ou o tempo acabou):
 * [i => ['terminaram', 'responderam', 'acertos', 'taxa' (0–1 ou null), 'por_opcao' => [j => n],
 *        'erro_comum' (índice da errada mais marcada, ou null), 'em_branco']].
 * $linhas é o que quizaula_resultados() devolveu (para não ler os arquivos de novo).
 */
function quizaula_analise(array $quiz, ?array $linhas = null): array
{
    $linhas ??= quizaula_resultados($quiz);
    $terminaram = array_filter($linhas, fn($l) => in_array($l['situacao'] ?? '', ['entregue', 'tempo'], true));
    $saida = [];
    foreach ($quiz['questoes'] ?? [] as $i => $q) {
        $por = array_fill_keys(array_keys($q['opcoes'] ?? []), 0);
        $branco = 0;
        foreach ($terminaram as $l) {
            $r = $l['nota']['questoes'][$i]['resposta'] ?? null;
            if ($r === null || !isset($por[$r])) { $branco++; continue; }
            $por[$r]++;
        }
        $responderam = array_sum($por);
        $correta = (int) ($q['correta'] ?? -1);
        $acertos = (int) ($por[$correta] ?? 0);
        $erros = $por;
        unset($erros[$correta]);
        arsort($erros);
        $erroComum = $erros && reset($erros) > 0 ? (int) array_key_first($erros) : null;
        $saida[$i] = ['terminaram' => count($terminaram), 'responderam' => $responderam, 'acertos' => $acertos,
            'taxa' => $responderam ? $acertos / $responderam : null, 'por_opcao' => $por, 'erro_comum' => $erroComum, 'em_branco' => $branco];
    }
    return $saida;
}

/**
 * Banco de questões do professor: as questões dos outros quizzes dele (rascunhos também), sem repetir.
 * Cada item: ['enunciado', 'opcoes', 'correta', 'pontos', 'origem' (título), 'taxa' (0–1 ou null), 'responderam'].
 * Quizzes publicados ou encerrados trazem a taxa de acerto, para o professor escolher.
 */
function quizaula_banco(string $professor, string $excluir = ''): array
{
    $banco = [];
    foreach (quizaula_lista_professor($professor) as $id => $quiz) {
        if ((string) $id === $excluir || !is_array($quiz['questoes'] ?? null)) continue;
        $analise = in_array($quiz['situacao'] ?? '', ['publicado', 'encerrado'], true) ? quizaula_analise($quiz + ['id' => (string) $id]) : [];
        foreach ($quiz['questoes'] as $i => $q) {
            $enunciado = trim((string) ($q['enunciado'] ?? ''));
            $opcoes = array_values(array_map('strval', $q['opcoes'] ?? []));
            if ($enunciado === '' || count(array_filter($opcoes, fn($o) => trim($o) !== '')) < 2) continue;
            // Sem mbstring neste servidor: strtolower basta para achar a mesma questão repetida.
            $chave = md5(preg_replace('/\s+/u', ' ', strtolower($enunciado . '|' . implode('|', $opcoes))) ?? '');
            if (isset($banco[$chave])) continue; // a versão mais recente fica (a lista já vem da mais nova)
            $a = $analise[$i] ?? null;
            $banco[$chave] = ['enunciado' => $enunciado, 'opcoes' => $opcoes, 'correta' => (int) ($q['correta'] ?? -1),
                'pontos' => (float) ($q['pontos'] ?? 1), 'origem' => (string) ($quiz['titulo'] ?? ''),
                'taxa' => $a['taxa'] ?? null, 'responderam' => (int) ($a['responderam'] ?? 0)];
        }
    }
    return array_values($banco);
}

/** Ao apagar a conta, as respostas do aluno nos quizzes da aula também saem. */
function quizaula_apagar_aluno(string $usuario): void
{
    foreach (array_keys(quizaula_todos()) as $id) {
        if (!quizaula_id_valido((string) $id) || !is_file(quizaula_pasta() . "/$id.json")) continue;
        quizaula_tentativas_alterar((string) $id, function (array &$tentativas) use ($usuario) { unset($tentativas[$usuario]); });
    }
}
