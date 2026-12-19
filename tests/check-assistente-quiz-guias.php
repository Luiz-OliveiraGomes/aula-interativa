<?php
// Guias do quiz da aula no acervo do Painel do professor (assistente/acervo/painel-professor.json)
// e o contexto de elaboração (assistente/contexto/quiz-da-aula.md). Não chama a IA.
// Uso: php tests/check-assistente-quiz-guias.php
declare(strict_types=1);

define('ASSISTENTE_MODO_PROFESSOR', true);
require __DIR__ . '/../assistente/lib.php';

$falhas = 0;
$total = 0;
$confere = function (bool $ok, string $nome) use (&$falhas, &$total) {
    $total++;
    if (!$ok) { $falhas++; echo "FALHA: $nome\n"; }
};

// 1. Busca: o guia esperado vem em primeiro lugar (ou entre os 4 trechos, quando outro guia também responde).
$primeiro = [
    'Como crio um quiz com tempo?' => 'quiz-criar',
    'quero fazer uma prova relâmpago no fim da aula' => 'quiz-criar',
    'como subo o quiz para o site?' => 'quiz-publicar',
    'como vejo quem já respondeu?' => 'quiz-acompanhar',
    'como encerro o quiz?' => 'quiz-encerrar',
    'como baixo as notas em planilha?' => 'quiz-csv',
    'como dou ponto extra com a nota do quiz?' => 'quiz-csv',
    'o tempo começa quando eu publico?' => 'quiz-tempo',
    'e se a internet do aluno cair?' => 'quiz-tempo',
    'o que os alunos fazem para responder?' => 'quiz-alunos',
    'como escrevo uma integral sem LaTeX?' => 'quiz-formulas',
    'como faço fração e raiz na questão?' => 'quiz-formulas',
    'posso colar as questões de um arquivo?' => 'quiz-colar-texto',
    'o assistente monta o quiz a partir de uma foto?' => 'quiz-assistente',
    'gerar alternativas erradas automaticamente' => 'quiz-assistente',
    'quantas questões coloco no quiz?' => 'quiz-boas-questoes',
    'o aluno não está vendo o quiz' => 'quiz-problemas',
    'como projeto só o gráfico?' => 'modo-projetor',
    'as setas do fluxo estão grandes demais' => 'setas-fluxo',
    'quero sugerir uma mudança no site' => 'sugestoes-site',
    'aluno esqueceu a senha' => 'senha-aluno',
    // os guias de antes continuam vencendo as perguntas deles
    'Como publico um PDF?' => 'publicar-pdf',
    'Como crio uma turma?' => 'criar-turma',
    'Como troco a capa?' => 'capa',
];
$entre4 = ['errei uma questão depois de publicar, como corrijo?' => 'quiz-publicar'];
$ids = function (string $pergunta): array {
    [$trechos] = assistente_buscar_professor($pergunta);
    return array_map(fn($t) => substr($t['id'], strlen('painel-professor-')), $trechos);
};
foreach ($primeiro as $p => $esperado) $confere(($ids($p)[0] ?? '') === $esperado, "busca \"$p\" -> $esperado");
foreach ($entre4 as $p => $esperado) $confere(in_array($esperado, $ids($p), true), "busca \"$p\" traz $esperado");
[$es] = assistente_buscar_professor('¿Cómo descargo las notas del quiz en CSV?', 'es');
$confere(($es[0]['id'] ?? '') === 'painel-professor-quiz-csv' && str_contains($es[0]['resolucao'] ?? '', 'planilla'), 'busca em espanhol devolve o texto em espanhol');

// 2. Acervo: formato, público privado e nomes de botões que existem de verdade nas páginas.
$acervo = json_decode((string) file_get_contents(__DIR__ . '/../assistente/acervo/painel-professor.json'), true, 512, JSON_THROW_ON_ERROR);
$confere(!str_starts_with((string) file_get_contents(__DIR__ . '/../assistente/acervo/painel-professor.json'), "\xEF\xBB\xBF"), 'acervo sem BOM');
$vistos = [];
foreach ($acervo['itens'] as $item) {
    $id = $item['id'] ?? '';
    $confere(!isset($vistos[$id]), "id único $id");
    $vistos[$id] = true;
    $confere(($item['publico'] ?? '') === 'professor', "$id só para professor");
    foreach (['titulo', 'assunto', 'enunciado', 'resolucao', 'palavras', 'url'] as $campo) {
        $confere(is_string($item[$campo] ?? null) && $item[$campo] !== '', "$id tem $campo");
    }
    $confere(is_array($item['es'] ?? null) && ($item['es']['resolucao'] ?? '') !== '', "$id tem versão em espanhol");
}
$paginas = '';
foreach (['professor/quizzes.php', 'aluno/quiz.php', 'aluno/index.php', 'professor/turmas.php', 'js/modo-projetor.js', 'fluxo-parametrico/js/setas-zoom.js'] as $arq) {
    $paginas .= (string) file_get_contents(__DIR__ . '/../' . $arq);
}
$botoes = ['+ Novo quiz', 'Salvar rascunho', 'Salvar e publicar agora', 'Falta para publicar', 'Duplicar', 'Voltar para rascunho',
    'Encerrar quiz', 'Reabrir', 'Baixar notas (CSV)', 'Notas dos alunos', 'Transformar em questões', 'Montar com o Aula Assistente',
    'Gerar alternativas', 'Revisar o quiz', 'Variar números', 'Responder agora', 'Quiz da aula aberto', 'Começar', 'Entregar',
    'Tempo esgotado', 'Mostrar controles', 'Tamanho das setas', 'Senha temporária', 'Remover', 'Embaralhar a ordem das questões'];
foreach ($botoes as $b) $confere(str_contains($paginas, $b), "nome citado nos guias existe na página: $b");

// 3. Contexto de elaboração: existe, é privado por HTTP (router) e traz as armadilhas conferidas.
$contexto = (string) file_get_contents(__DIR__ . '/../assistente/contexto/quiz-da-aula.md');
$confere(strlen($contexto) > 15000, 'contexto do quiz é extenso');
foreach (['`iint` e `iiint` não existem', '(dr)/(dt)', '"sen"(x)', 'Erros comuns por assunto', 'Ao montar a partir de uma imagem'] as $t) {
    $confere(str_contains($contexto, $t), "contexto cita: $t");
}
$router = (string) file_get_contents(__DIR__ . '/../tools/router.php');
$confere(str_contains($router, "preg_match('~^/assistente(?:/|$)~i'"), 'router bloqueia /assistente/ (contexto privado)');

echo $falhas ? "$falhas de $total verificações falharam\n" : "$total verificações ok\n";
exit($falhas ? 1 : 0);
