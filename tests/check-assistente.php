<?php
// Testes do assistente (protótipo): acervo, busca por termos e prompt.
// Uso: php tests/check-assistente.php
declare(strict_types=1);
putenv('NVIDIA_API_KEY='); // a busca por termos não depende do serviço
define('ASSISTENTE_SEM_LOCAL', true);
require __DIR__ . '/../assistente/lib.php';

$falhas = 0;
function confere(bool $ok, string $nome): void
{
    global $falhas;
    if (!$ok) { $falhas++; echo "FALHOU: $nome\n"; }
}

// Um lote de teste usa um contador temporário próprio e não afeta a cota da prévia.
$chaveTeste = 'teste-' . bin2hex(random_bytes(16));
$arquivoLimite = sys_get_temp_dir() . '/aula-assistente-' . sha1($chaveTeste) . '.json';
try {
    $agora = time();
    file_put_contents($arquivoLimite, json_encode(array_fill(0, 60, $agora - 3540)));
    $espera = assistente_limite($chaveTeste);
    confere($espera > 0 && $espera <= 60, 'a cota cheia informa quando a próxima vaga abre');

    file_put_contents($arquivoLimite, json_encode(array_merge([$agora - 3601], array_fill(0, 59, $agora))));
    confere(assistente_limite($chaveTeste) === 0 && assistente_limite($chaveTeste) > 0, 'o registro vencido libera uma única vaga');
} finally {
    if (is_file($arquivoLimite)) unlink($arquivoLimite);
}

// Acervo
$acervo = assistente_acervo('calc1-derivada');
$ids = array_column($acervo['itens'], 'id');
confere(count($ids) === count(array_unique($ids)), 'ids únicos');
foreach ($acervo['itens'] as $item) {
    foreach (['id', 'tipo', 'assunto', 'titulo', 'enunciado', 'resolucao', 'origem', 'revisado', 'versao'] as $campo) {
        confere(array_key_exists($campo, $item), "item {$item['id']} tem $campo");
    }
    confere((bool) preg_match('/^[a-z0-9-]+$/', $item['id']), "id {$item['id']} válido");
}
confere(!assistente_atividade_valida('../config'), 'recusa caminho com ..');
confere(!assistente_atividade_valida('nao-existe'), 'recusa atividade sem acervo');

// Busca: cada pergunta deve trazer o item esperado entre os dois primeiros.
$casos = [
    'o que é a derivada de uma função num ponto?' => 'def-derivada',
    'por que |x| não é derivável em 0?' => 'nao-derivavel',
    'como acho a equação da reta tangente?' => 'reta-tangente',
    'qual a reta normal à parábola x² em x = 1' => 'ex-normal-parabola',
    'como estimar raiz de 4,1 com linearização' => 'ex-linearizacao-raiz',
    'como derivar sen(x²)? regra da cadeia' => 'regra-cadeia',
    'derivada de um produto de funções' => 'regra-produto-quociente',
    'o que acontece com a secante quando h tende a zero' => 'secante-tangente',
    'toda função contínua é derivável?' => 'continuidade-derivabilidade',
    'onde x³ − 3x tem tangente horizontal' => 'ex-cubica-horizontal',
    'como uso os controles desta página' => 'uso-atividade',
    'derivada como velocidade instantânea' => 'taxa-variacao',
];
$acertos = 0;
foreach ($casos as $pergunta => $esperado) {
    [$res, $modo] = assistente_buscar('calc1-derivada', $pergunta);
    $top = array_slice(array_column($res, 'id'), 0, 2);
    $ok = in_array($esperado, $top, true);
    $acertos += $ok ? 1 : 0;
    confere($ok, "busca \"$pergunta\" -> $esperado (veio " . implode(', ', $top) . ')');
    confere($modo === 'termos', 'sem chave a busca é só por termos');
}
echo "Busca: $acertos/" . count($casos) . " perguntas com o item esperado entre os 2 primeiros\n";

// Pergunta fora do assunto não traz material.
[$res] = assistente_buscar('calc1-derivada', 'qual a capital da França?');
confere(count($res) === 0, 'pergunta fora do assunto não traz trechos');

// Prompt
$prompt = assistente_prompt($acervo, array_slice($acervo['itens'], 0, 2), [['rotulo' => 'f(x)', 'valor' => 'x^2']], assistente_pagina('calc1-derivada'));
confere(str_contains($prompt, '[def-derivada]'), 'prompt traz os identificadores');
confere(str_contains($prompt, '- f(x): x^2'), 'prompt traz o estado da atividade');
confere(str_contains($prompt, 'exemplo não revisado'), 'prompt marca material não revisado');
confere(assistente_limpar_texto("<think>rascunho</think>\nResposta") === 'Resposta', 'remove raciocínio');

// Atividades sem acervo: valem se a pasta tem index.html; o texto vem da página.
confere(assistente_atividade_valida('LILD') && !assistente_tem_acervo('LILD'), 'LILD vale sem acervo');
confere(!assistente_atividade_valida('../assistente') && !assistente_atividade_valida('a/b'), 'recusa caminhos');
$pagina = assistente_pagina('LILD');
confere(str_contains($pagina['titulo'], 'independência linear'), 'título da página LILD');
confere(strlen($pagina['texto']) > 200 && !str_contains($pagina['texto'], '<script'), 'texto da página sem scripts');
$fontePagina = assistente_fonte_pagina('LILD');
confere($fontePagina['id'] === 'pagina' && $fontePagina['url'] === '/LILD/', 'citação da atividade com link');
$fonteComAcento = assistente_fonte_pagina('interseçao-hiperboloide2');
confere($fonteComAcento['url'] === '/interse%C3%A7ao-hiperboloide2/', 'citação com nome de pasta codificado');
[$res] = assistente_buscar('LILD', 'qual a capital da França?');
confere($res === [], 'sem acervo próprio, assunto fora dos materiais não traz trechos');
$prompt = assistente_prompt(null, [], [], $pagina);
confere(str_contains($prompt, 'Texto da página [pagina]') && str_contains($prompt, $pagina['titulo']), 'prompt sem acervo usa a página');
$nomes = array_map(fn($f) => $f['function']['name'], assistente_ferramentas(false));
confere(!in_array('buscar_acervo', $nomes, true) && in_array('derivar', $nomes, true), 'sem acervo não oferece busca');

// Modo geral (fora das atividades): catálogo com títulos e endereços reais.
confere(assistente_atividade_valida(ASSISTENTE_GERAL), 'modo geral é aceito');
$catalogo = assistente_catalogo();
$urls = array_column($catalogo, 'url');
confere(count($catalogo) >= 50 && in_array('/calc1-derivada/', $urls, true) && in_array('/LILD/', $urls, true), 'catálogo de atividades');
foreach ($urls as $u) confere(is_file(__DIR__ . '/..' . rawurldecode($u) . 'index.html'), "endereço do catálogo existe: $u");
foreach ($urls as $u) confere(assistente_guia(rawurldecode(trim($u, '/'))) !== '', "guia disponível: $u");

// O mesmo guia serve perguntas de uso nas páginas com e sem acervo próprio.
$dupla = assistente_pagina('integral-dupla');
$modoII = [['rotulo' => 'Tipo da região', 'valor' => 'Tipo II · dx dy'], ['rotulo' => 'Posição do corte', 'valor' => 'y = 1']];
$promptDupla = assistente_prompt(null, [], $modoII, $dupla);
confere(str_contains($promptDupla, 'Triângulo') && str_contains($promptDupla, 'segmento horizontal')
    && str_contains($promptDupla, '- Posição do corte: y = 1'), 'Integral Dupla recebe instruções e estado do Tipo II');
$modoI = [['rotulo' => 'Tipo da região', 'valor' => 'Tipo I · dy dx']];
confere(str_contains(assistente_orientar_integral_dupla($modoI), 'fatia vertical')
    && str_contains(assistente_orientar_integral_dupla($modoII), 'fatia horizontal')
    && assistente_orientar_integral_dupla([]) === '', 'guia imediato respeita o tipo escolhido e depende do estado');
$promptDerivada = assistente_prompt($acervo, [], [], assistente_pagina('calc1-derivada'));
confere(str_contains($promptDerivada, 'Guia para interagir com esta atividade [pagina]') && str_contains($promptDerivada, 'secante'), 'guia também entra no prompt com acervo próprio');
confere(assistente_pedido_de_uso('O que eu devo fazer aqui?') && assistente_pedido_de_uso('Como uso este gráfico?')
    && !assistente_pedido_de_uso('Como calcular a integral pelo gráfico?'), 'atalho do guia distingue navegação de uma pergunta de matemática');

// A referência ao subitem completa a consulta sem tirar da busca as outras partes da questão.
$primeira = 'Q3.2 (a) domínio e imagem de f(t) = (t, 4 + t, -3t).';
$consulta = assistente_consulta_conversa([$primeira, 'E o item b?']);
[$trechos] = assistente_buscar('funcoes-vetoriais', $consulta);
$idsConsulta = array_column($trechos, 'id');
confere($idsConsulta[0] === 'c2-lhv-3-2-b-semielipse' && in_array('c2-lhv-3-2-c-elipse', $idsConsulta, true), 'continuação encontra o subitem e inclui contexto da mesma questão');
confere(count($trechos) <= 8 && strlen(assistente_texto_trechos($trechos)) <= 15000, 'respeita limites de quantidade e de tamanho');
confere(assistente_consulta_conversa([$primeira, 'Calcule a derivada de x^2.']) === 'Calcule a derivada de x^2.', 'preserva uma nova pergunta completa');
confere(str_starts_with(assistente_consulta_conversa(['Q3.2 de funções vetoriais.', 'E o item b?']), 'Questão 3.2, item b.'), 'recupera o número mesmo quando a pergunta anterior não cita uma letra');
confere(assistente_disciplina_pagina('funcoes-vetoriais') === 'Cálculo II' && assistente_disciplina_pagina('integral-dupla') === 'Cálculo III'
    && assistente_disciplina_pagina('transformacoes-lineares') === 'Álgebra Linear' && assistente_disciplina_pagina('site') === '', 'mapeia as disciplinas a partir da atividade');

$geral = assistente_prompt_geral([], 'Materiais de estudo');
confere(str_contains($geral, '/integral-dupla/') && str_contains($geral, 'Materiais de estudo') && str_contains($geral, 'Nunca invente endereços'), 'prompt geral');

// A orientação de estudo acompanha o aluno nas páginas gerais e nas atividades.
$prompts = [
    'geral' => $geral,
    'atividade com acervo' => assistente_prompt($acervo, [], [], assistente_pagina('calc1-derivada')),
    'atividade sem acervo' => $prompt,
];
foreach ($prompts as $modo => $texto) {
    confere(str_contains($texto, 'Bacharelado em Ciências e Tecnologia (C&T)')
        && str_contains($texto, 'uma ação prática') && str_contains($texto, 'ciência ou engenharia')
        && str_contains($texto, 'SIGAA da UFRN'), "orientação de estudo no modo $modo");
}

// Materiais do curso: estrutura e busca a partir de qualquer página.
$materiais = assistente_materiais();
confere(isset($materiais['cdi2-series-alternadas']), 'material de séries alternadas carregado');
$todosIds = array_merge($ids, array_column(array_merge(...array_column(array_values($materiais), 'itens')), 'id'));
confere(count($todosIds) === count(array_unique($todosIds)), 'ids únicos entre acervo e materiais');

$guias = [
    'calc1-guia' => 8,
    'calculo-curvas-guia' => 12,
    'calculo-varias-guia' => 19,
    'edt-guia' => 6,
    'algebra-guia' => 11,
];
$cobertura = [];
foreach ($guias as $guia => $total) {
    $itensGuia = $materiais[$guia]['itens'] ?? [];
    confere(count($itensGuia) === $total, "total de exemplos em $guia");
    foreach ($itensGuia as $item) {
        $id = $item['id'];
        $url = $item['url'] ?? '';
        confere((bool) preg_match('/^[a-z0-9-]+$/', $id) && str_starts_with($id, "$guia-"), "id de $id");
        confere(str_starts_with($url, '/') && is_file(__DIR__ . '/..' . rawurldecode($url) . 'index.html'), "atividade citada em $id existe");
        confere($item['revisado'] === false && !empty($item['selo']), "estado de revisão de $id");
        $texto = $item['enunciado'] . $item['resolucao'];
        confere(substr_count($texto, '\\(') > 0 && substr_count($texto, '\\(') === substr_count($texto, '\\)'), "fórmulas fechadas em $id");
        $cobertura[$url] = true;
    }
}
// A página de projeções de superfícies existe apenas no 8081. A referência comum é Projeção de sólidos.
if (isset($cobertura['/projecao/'])) $cobertura['/projecoes-de-superficies/'] = true;
foreach ($urls as $u) {
    confere(isset($cobertura[rawurldecode($u)]), "atividade com exemplo no acervo: $u");
}

$casosGuias = [
    ['calc1-limites', 'como verificar limites laterais e continuidade por partes', 'calc1-guia-limite-lateral'],
    ['calc1-volume-revolucao', 'volume girando a região, como escolher discos ou arruelas?', 'calc1-guia-volume-revolucao'],
    ['serie-potencia', 'raio e intervalo de convergência de série de potências nos extremos', 'calculo-curvas-guia-potencia'],
    ['integral-dupla', 'trocar a ordem da integral dupla no triângulo tipo I tipo II', 'calculo-varias-guia-integral-dupla'],
    ['projecao', 'projeção de superfície nos planos coordenados xy e xz', 'calculo-varias-guia-projecao-superficies'],
    ['stokes', 'calcular circulação da borda com teorema de Stokes e rotacional', 'calculo-varias-guia-stokes'],
    ['teorema-da-divergencia', 'fluxo para fora pela superfície fechada com Gauss', 'calculo-varias-guia-divergencia'],
    ['edt-equacao-calor', 'temperatura da barra na equação do calor com contorno zero', 'edt-guia-equacao-calor'],
    ['edt-laplace', 'transformada de Laplace da derivada com condição inicial no PVI', 'edt-guia-laplace-pvi'],
    ['LILD', 'como saber se há dependência linear quando há mais vetores que a dimensão', 'algebra-guia-lild'],
    ['transformacoes-lineares', 'determinar se matriz de transformação preserva área e orientação', 'algebra-guia-transformacoes'],
    ['SomaDiretaR3', 'plano e reta fazem soma direta em R3?', 'algebra-guia-soma-r3'],
];
$acertosGuias = 0;
foreach ($casosGuias as [$atividade, $pergunta, $esperado]) {
    foreach ([ASSISTENTE_GERAL, $atividade] as $onde) {
        [$res] = assistente_buscar($onde, $pergunta);
        $top = array_slice(array_column($res, 'id'), 0, 2);
        $ok = in_array($esperado, $top, true);
        $acertosGuias += $ok ? 1 : 0;
        confere($ok, "[$onde] busca \"$pergunta\" -> $esperado (veio " . implode(', ', $top) . ')');
    }
}
echo "Busca nas quatro disciplinas: $acertosGuias/" . (2 * count($casosGuias)) . " perguntas com o item esperado entre os 2 primeiros\n";

foreach ($materiais['cdi2-series-alternadas']['itens'] as $item) {
    confere((bool) preg_match('/^[a-z0-9-]+$/', $item['id']), "id {$item['id']} válido");
    confere($item['url'] === '/materiais/cdi2-series-alternadas.pdf' && is_file(__DIR__ . '/..' . $item['url']), "item {$item['id']} aponta para o PDF");
    confere($item['revisado'] === false && $item['selo'] !== '', "item {$item['id']} marcado como não revisado");
    // LaTeX equilibrado: cada \( tem seu \).
    $texto = $item['enunciado'] . $item['resolucao'];
    confere(substr_count($texto, '\\(') === substr_count($texto, '\\)'), "fórmulas fechadas em {$item['id']}");
}
$casosSeries = [
    'o que é uma série alternada?' => 'sa-definicao',
    'quais as condições do teste de Leibniz' => 'sa-leibniz',
    'a série harmônica alternada converge?' => 'sa-ex-harmonica',
    'diferença entre convergência absoluta e condicional' => 'sa-condicional',
    'como usar o teste da razão com fatorial 2^n/n!' => 'sa-ex-fatorial',
    'a série cos(nx)/n^2 converge?' => 'sa-ex-cosseno',
    'como mostrar que u_n é decrescente' => 'sa-decrescente',
    'quanto erro ao parar a soma parcial de uma série alternada' => 'sa-erro',
    'qual teste usar para classificar uma série alternada' => 'sa-roteiro',
];
$acertos = 0;
foreach ([ASSISTENTE_GERAL, 'calc1-derivada', 'serie-potencia'] as $onde) {
    foreach ($casosSeries as $pergunta => $esperado) {
        [$res] = assistente_buscar($onde, $pergunta);
        $top = array_slice(array_column($res, 'id'), 0, 2);
        $ok = in_array($esperado, $top, true);
        $acertos += $ok ? 1 : 0;
        confere($ok, "[$onde] busca \"$pergunta\" -> $esperado (veio " . implode(', ', $top) . ')');
    }
}
echo "Busca nos materiais: $acertos/" . (3 * count($casosSeries)) . " perguntas com o item esperado entre os 2 primeiros\n";
// Só por termos, a fórmula sozinha não distingue os itens que citam a mesma série; basta que venha um deles.
[$res] = assistente_buscar(ASSISTENTE_GERAL, 'a série (-1)^(n+1)/n converge?');
confere((bool) array_intersect(array_column(array_slice($res, 0, 2), 'id'), ['sa-ex-harmonica', 'sa-ex-harmonica-absoluta', 'sa-absoluta', 'sa-condicional']), 'fórmula da harmônica alternada traz um item sobre ela');
[$res] = assistente_buscar('calc1-derivada', 'como acho a equação da reta tangente?');
confere(($res[0]['id'] ?? '') === 'reta-tangente', 'materiais não atrapalham o acervo da atividade');
$fonte = assistente_fonte(assistente_buscar(ASSISTENTE_GERAL, 'teste de Leibniz')[0][0]);
confere($fonte['url'] === '/materiais/cdi2-series-alternadas.pdf' && str_contains($fonte['selo'], 'Aula 06'), 'fonte do material leva endereço e selo');
$geral = assistente_prompt_geral([], 'Início', assistente_buscar(ASSISTENTE_GERAL, 'teste de Leibniz')[0]);
confere(str_contains($geral, '[sa-leibniz]') && str_contains($geral, 'resolva por completo') && str_contains($geral, 'analisar_serie'), 'prompt geral com trechos e regras do agente');
$nomes = array_map(fn($f) => $f['function']['name'], assistente_ferramentas(true));
confere($nomes === ['buscar_acervo', 'derivar', 'avaliar', 'analisar_serie', 'desenhar_grafico'], 'ferramentas do agente: ' . implode(', ', $nomes));
confere(str_contains($geral, 'Use desenhar_grafico') && str_contains(assistente_regras_agente(), 'pontos de interseção'), 'prompt orienta quando desenhar gráficos');
$ferramentasSemAcervo = assistente_ferramentas(false);
$grafico = end($ferramentasSemAcervo)['function'];
confere($grafico['name'] === 'desenhar_grafico' && $grafico['parameters']['properties']['camadas']['maxItems'] === 8, 'gráfico também disponível sem acervo, com até oito camadas');

// Cosseno
$casosPdfs = [
    ['alpdf-lista3-gram-matriz', 'Lista 3 exercício 1 produto interno termo repetido 2u_1v_1'],
    ['calc1-pdf-volume-discos', 'Qual o volume por discos de y=x² de 0 a 2 em torno de x?'],
    ['calc2-pdf-raio', 'Qual o intervalo de convergência da série de potência centrada em 2 com razão -(x-2)/2?'],
    ['calc3-pdf-polares', 'Qual o jacobiano polar ao integrar x²+y² no disco unitário?'],
    ['hector-sup-8-17', 'Hector 8.17 fluxo de (x³,y³,z³) pelo hemisfério de raio 2'],
    ['hector-sup-8-22', 'Hector 8.25 da versão de sala, fluxo do rotacional no paraboloide z=x²+y² dentro do cilindro'],
    ['hector-sup-8-13-cd', 'Hector 8.13 c: fluxo pela face x=1 do cubo unitário'],
];
foreach ($casosPdfs as [$id, $consulta]) {
    [$res, $modo] = assistente_buscar(ASSISTENTE_GERAL, $consulta, 2);
    confere($modo === 'termos' && in_array($id, array_column($res, 'id'), true), "busca a referência $id");
}

foreach (['algebra-pdfs', 'calculo-1-pdfs', 'calculo-2-pdfs', 'calculo-3-pdfs', 'superficies-hector-resolucoes'] as $id) {
    $itensPdf = $materiais[$id]['itens'] ?? [];
    confere((bool) $itensPdf, "carrega o material $id");
    foreach ($itensPdf as $item) {
        $fontePdf = assistente_fonte($item);
        $linkPdf = parse_url($fontePdf['url'] ?? '');
        confere(preg_match('/^page=[1-9][0-9]*$/', $linkPdf['fragment'] ?? '') === 1
            && is_file(__DIR__ . '/..' . ($linkPdf['path'] ?? ''))
            && $fontePdf['revisado'] === false, "fonte com página do PDF em {$item['id']}");
    }
}
echo "Busca e links dos novos PDFs: " . count($casosPdfs) . " consultas\n";

// Cálculo III: listas e anotações transcritas (assistente/materiais/fontes/c3).
$c3 = array_filter($materiais, fn($id) => str_starts_with($id, 'c3-'), ARRAY_FILTER_USE_KEY);
confere(count($c3) >= 8, 'materiais de Cálculo III carregados');
foreach ($c3 as $idMaterial => $material) {
    foreach ($material['itens'] as $item) {
        $texto = $item['enunciado'] . $item['resolucao'];
        confere(str_starts_with($item['id'], 'c3-') && $item['revisado'] === false, "item {$item['id']} de $idMaterial com prefixo e não revisado");
        confere(substr_count($texto, '\\(') === substr_count($texto, '\\)') && substr_count($texto, '\\[') === substr_count($texto, '\\]'), "fórmulas fechadas em {$item['id']}");
        confere(!preg_match('/Matr[ií]cula|20\d{7,}/u', $texto), "sem dados pessoais em {$item['id']}");
    }
}
$casosC3 = [
    'massa de um aro com densidade a sen² θ' => 'c3-l3-8-13-a-aro',
    'cargas a e -4a dentro de superfície fechada, o fluxo é positivo?' => 'c3-l3-8-13-b-gauss',
    'integral de linha de x^(4/3) + y^(4/3) na astroide' => 'c3-l2-6-17-3-astroide',
    'função potencial do campo (2y+3z, 2x+4z, 3x+4y)' => 'c3-l2-6-13-2-potencial-linear',
    'integral de (x+y) cos²(x−y) no paralelogramo com mudança de variáveis' => 'c3-pq4-paralelogramo',
    'trabalho da força ao longo da hélice circular 2 cos t, 2 sen t, 3t' => 'c3-u2a-ex-6-36-trabalho-helice',
    'área pelo teorema de Green entre a elipse x²+4y²=16 e a circunferência de raio 4' => 'c3-l2-6-20-2-area-elipse-circulo',
    'φ(x+vt)+φ(x−vt) satisfaz a equação de onda unidimensional' => 'c3-l2-6-8-onda',
    'integral de superfície de raiz de x²+y² no cone lateral' => 'c3-l3-8-1-3-cone',
    // O mesmo exercício está também nas resoluções do Hector; vale qualquer um dos dois.
    'fluxo de (x+y, y+z, z+x) pelo plano x+y+z=4 dentro do cilindro x²+y²=16' => ['c3-l3-8-5-1-fluxo-plano-cilindro', 'hector-sup-8-5-1'],
];
$acertosC3 = 0;
foreach ($casosC3 as $pergunta => $esperado) {
    [$res] = assistente_buscar(ASSISTENTE_GERAL, $pergunta);
    $top = array_slice(array_column($res, 'id'), 0, 2);
    $ok = (bool) array_intersect((array) $esperado, $top);
    $acertosC3 += $ok ? 1 : 0;
    confere($ok, "[C3] busca \"$pergunta\" -> " . implode(' ou ', (array) $esperado) . ' (veio ' . implode(', ', $top) . ')');
}
echo "Busca em Cálculo III: $acertosC3/" . count($casosC3) . " perguntas com o item esperado entre os 2 primeiros\n";

// Cálculo II: provas, listas e anotações transcritas (assistente/materiais/fontes/c2).
$c2 = array_filter($materiais, fn($id) => str_starts_with($id, 'c2-'), ARRAY_FILTER_USE_KEY);
confere(count($c2) >= 15, 'materiais de Cálculo II carregados');
foreach ($c2 as $idMaterial => $material) {
    // O carregador guarda só id, título e itens; a disciplina aparece no começo do título.
    confere(str_starts_with($material['titulo'], 'Cálculo II ·'), "título de $idMaterial começa pela disciplina");
    foreach ($material['itens'] as $item) {
        $texto = $item['enunciado'] . $item['resolucao'];
        confere(str_starts_with($item['id'], 'c2-') && $item['revisado'] === false, "item {$item['id']} de $idMaterial com prefixo e não revisado");
        confere(substr_count($texto, '\\(') === substr_count($texto, '\\)') && substr_count($texto, '\\[') === substr_count($texto, '\\]'), "fórmulas fechadas em {$item['id']}");
        confere(!preg_match('/Matr[ií]cula|20\d{7,}|\bNome\s*:|\bTurma\s*:/u', $texto), "sem dados pessoais em {$item['id']}");
    }
}
$casosC2 = [
    'série de Taylor de cos(3x) em torno de x = π' => 'c2-pav-q4-taylor-cos3x',
    'raio e intervalo de convergência de (−1)^(k+1)(x−2)^(2k+1)/4^(2k)' => 'c2-pav-q3-serie-potencias-geometrica',
    'resolver y\' = −6y com y(0) = 6 por série de potências' => 'c2-ted-b-edo-serie-potencias',
    'cercados com multiplicadores de Lagrange e área máxima' => 'c2-pq4-cercados-lagrange',
    'direção de maior crescimento de raiz de 6 − x² − y² no ponto (1,1)' => 'c2-lvv-3-18-direcoes-crescimento',
    'comprimento de arco de (2, −6 sen 2t, 6 cos 2t) de 0 a 2π' => 'c2-vpd-comprimento-arco',
    'vetor normal à hélice circular cos t, sen t, t' => 'c2-vpd-normal-helice',
    'transformar x² + y² = 4x em coordenadas polares' => 'c2-vpd-polar-circunferencia',
    'regra LIATE para integração por partes' => 'c2-tin-por-partes-liate',
    'sequência de Fibonacci e razão áurea' => 'c2-fib-fibonacci-aurea',
    'erro máximo na área da superfície da caixa usando diferenciais' => 'c2-dif-caixa-erro-area',
    'hiperboloide de duas folhas: cortes horizontais e verticais' => 'c2-squ-tabela-quadricas',
];
$acertosC2 = 0;
foreach ($casosC2 as $pergunta => $esperado) {
    [$res] = assistente_buscar(ASSISTENTE_GERAL, $pergunta);
    $top = array_slice(array_column($res, 'id'), 0, 2);
    $ok = (bool) array_intersect((array) $esperado, $top);
    $acertosC2 += $ok ? 1 : 0;
    confere($ok, "[C2] busca \"$pergunta\" -> " . implode(' ou ', (array) $esperado) . ' (veio ' . implode(', ', $top) . ')');
}
echo "Busca em Cálculo II: $acertosC2/" . count($casosC2) . " perguntas com o item esperado entre os 2 primeiros\n";

confere(abs(assistente_cosseno([1, 0], [1, 0]) - 1) < 1e-12, 'cosseno de vetores iguais');
confere(abs(assistente_cosseno([1, 0], [0, 1])) < 1e-12, 'cosseno de ortogonais');

echo $falhas ? "$falhas falha(s)\n" : "ok\n";
exit($falhas ? 1 : 0);
