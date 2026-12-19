<?php
declare(strict_types=1);

const PROF_DISCIPLINAS_INICIAIS = [
    'calc1' => ['Cálculo I', 'calculo-1'],
    'calc2' => ['Cálculo II', 'notas'],
    'calc3' => ['Cálculo III', 'notas'],
    'edt' => ['EDT', 'edt'],
    'algebra' => ['Álgebra Linear', 'algebra-linear'],
    'outros' => ['Outros', 'seminarios'],
];
// Cor de cada disciplina, usada pela "✦ Arte do Aula Assistente". O professor troca na aba "Disciplinas e seções".
const PROF_DISCIPLINAS_CORES = [
    'calc1' => '#1d4ed8', // azul
    'calc2' => '#0f766e', // verde-azulado
    'calc3' => '#7e22ce', // roxo
    'edt' => '#c2410c',   // laranja queimado
    'algebra' => '#be123c', // vinho
    'outros' => '#475569', // cinza-azulado
];
const PROF_COR_PADRAO = '#8117cb'; // roxo do site, para disciplinas novas
const PROF_SECOES_INICIAIS = [
    'calculo-1' => 'Cálculo I',
    'livro' => 'Livro',
    'notas' => 'Cálculo II e III: notas e slides',
    'provas' => 'Cálculo II e III: provas',
    'edt' => 'Equações Diferenciais e Transformadas',
    'algebra-linear' => 'Álgebra Linear',
    'seminarios' => 'Seminários',
    'listas' => 'Listas resolvidas',
    'resolucoes-hector' => 'Resoluções do livro',
];

function prof_taxonomia(): array
{
    $gravado = prof_json_ler(prof_caminho('secoes'));
    $resultado = ['disciplinas' => [], 'secoes' => []];
    foreach (PROF_DISCIPLINAS_INICIAIS as $id => [$nome, $padrao]) {
        $resultado['disciplinas'][$id] = ['id' => $id, 'nome' => $nome, 'padrao' => $padrao, 'oculto' => false];
    }
    foreach (PROF_SECOES_INICIAIS as $id => $nome) {
        $resultado['secoes'][$id] = ['id' => $id, 'nome' => $nome, 'oculto' => false, 'fixa' => true];
    }
    foreach ($resultado as $grupo => $inicial) {
        if (is_array($gravado[$grupo] ?? null)) $resultado[$grupo] = $gravado[$grupo];
    }
    return $resultado;
}

function prof_secao_principal(string $secao): string
{
    return in_array($secao, ['sem-2024-2', 'sem-2025-2', 'provas-calculo-3'], true) ? 'provas' : $secao;
}

function prof_disciplina_id(string $valor, array $disciplinas, bool $legado = false): string
{
    if (isset($disciplinas[$valor])) return $valor;
    $atual = array_search($valor, array_column($disciplinas, 'nome', 'id'), true);
    if (!$legado && $atual !== false) return $atual;
    foreach (PROF_DISCIPLINAS_INICIAIS as $id => [$nome]) {
        if (isset($disciplinas[$id]) && ($valor === $nome || str_starts_with($valor, "$nome · "))) return $id;
    }
    if ($atual !== false) return $atual;
    return $valor === 'Seminários' && isset($disciplinas['outros']) ? 'outros' : '';
}

/** Resolve dados antigos sem regravar os materiais e conserva o período das provas originais. */
function prof_classificar(array $material, array $t): array
{
    $legado = (string) ($material['disciplina'] ?? '');
    $id = prof_disciplina_id((string) ($material['disciplina_id'] ?? $legado), $t['disciplinas'], empty($material['disciplina_id']));
    $d = $t['disciplinas'][$id] ?? null;
    $secao = prof_secao_principal((string) ($material['secao'] ?? ($d['padrao'] ?? '')));
    $nome = $d['nome'] ?? $legado;
    if (empty($material['disciplina_id']) && $legado === 'Seminários' && $nome === 'Outros') $nome = $legado;
    if (empty($material['disciplina_id']) && preg_match('/ · \d{4}\.\d+$/u', $legado, $m)) $nome .= $m[0];
    return [
        'disciplina_id' => $id,
        'disciplina' => $nome,
        'secao' => $secao,
        'oculto' => !empty($material['oculto']) || !empty($d['oculto']) || !empty($t['secoes'][$secao]['oculto']),
    ];
}

function prof_taxonomia_painel(array $t): array
{
    // Todo material da página de Materiais está no catálogo (contado abaixo); só o botão de Listas resolvidas é fixo.
    $uso = ['disciplinas' => [], 'secoes' => ['listas' => 1]];
    $ajustes = prof_ajustes_ler();
    $materiais = prof_catalogo_ler();
    foreach (prof_site_originais() as $id => $original) $materiais[$id] = prof_site_aplicar($original, $ajustes[$id] ?? null);
    foreach ($materiais as $material) {
        $c = prof_classificar($material, $t);
        foreach (['disciplinas' => 'disciplina_id', 'secoes' => 'secao'] as $grupo => $campo) {
            $id = $c[$campo];
            $uso[$grupo][$id] = ($uso[$grupo][$id] ?? 0) + 1;
        }
    }
    $painel = ['disciplinas' => [], 'secoes' => []];
    foreach ($t as $grupo => $itens) {
        foreach ($itens as $id => $item) {
            if ($grupo === 'disciplinas') $item['cor'] = $item['cor'] ?? PROF_DISCIPLINAS_CORES[$id] ?? PROF_COR_PADRAO;
            $painel[$grupo][] = $item + ['materiais' => $uso[$grupo][$id] ?? 0];
        }
    }
    return $painel;
}

function prof_taxonomia_alterar(array $d): array
{
    $grupo = $d['grupo'] ?? '';
    $acao = $d['operacao'] ?? '';
    if (!in_array($grupo, ['disciplinas', 'secoes'], true) || !in_array($acao, ['criar', 'renomear', 'ordenar', 'ocultar', 'apagar', 'cor'], true)
        || ($acao === 'cor' && $grupo !== 'disciplinas')) {
        throw new InvalidArgumentException('Escolha o que deseja alterar.');
    }
    if ($acao === 'cor' && !preg_match('/^#[0-9a-f]{6}$/i', is_string($d['cor'] ?? null) ? $d['cor'] : '')) {
        throw new InvalidArgumentException('Use uma cor no formato #rrggbb, por exemplo #1d4ed8.');
    }
    return prof_com_trava('secoes', function () use ($d, $grupo, $acao) {
        $t = prof_taxonomia();
        $itens = &$t[$grupo];
        $id = is_string($d['id'] ?? null) ? $d['id'] : '';
        if ($acao !== 'criar' && !isset($itens[$id])) throw new InvalidArgumentException('Este item não existe mais.');
        if (in_array($acao, ['criar', 'renomear'], true)) {
            $nome = preg_replace('/\s+/u', ' ', trim(is_string($d['nome'] ?? null) ? $d['nome'] : ''));
            if ($nome === null || $nome === '' || prof_caracteres($nome) > 80) throw new InvalidArgumentException('Use um nome de 1 a 80 caracteres.');
            foreach ($itens as $existente) {
                if ($existente['id'] !== $id && !strcasecmp(prof_taxonomia_nome($existente['nome']), prof_taxonomia_nome($nome))) {
                    throw new InvalidArgumentException('Já existe um item com esse nome.');
                }
            }
            if ($acao === 'criar') {
                $reservados = [];
                if ($grupo === 'secoes') {
                    preg_match_all('/\bid="([^"]+)"/', file_get_contents(PROF_RAIZ . '/materiais/index.html'), $ids);
                    $reservados = $ids[1];
                }
                $usados = [...array_keys($itens), ...$reservados];
                $id = prof_slug($nome, $usados);
                if (ctype_digit($id)) $id = prof_slug(($grupo === 'secoes' ? 'secao ' : 'disciplina ') . $nome, $usados);
                $itens[$id] = ['id' => $id, 'nome' => $nome, 'oculto' => false];
            } else {
                $itens[$id]['nome'] = $nome;
            }
        } elseif ($acao === 'cor') {
            $itens[$id]['cor'] = strtolower($d['cor']);
        } elseif ($acao === 'ocultar') {
            $itens[$id]['oculto'] = (bool) ($d['oculto'] ?? true);
        } elseif ($acao === 'ordenar') {
            $ids = array_keys($itens);
            $indice = array_search($id, $ids, true);
            if (array_key_exists('posicao', $d)) {
                // Arrastar e soltar no painel: posição final, 0 = primeira; além do fim vai para o fim.
                $posicao = $d['posicao'];
                if (!is_int($posicao) || $posicao < 0) throw new InvalidArgumentException('Posição inválida.');
                array_splice($ids, $indice, 1);
                array_splice($ids, min($posicao, count($ids)), 0, [$id]);
            } else {
                $distancia = match ($d['direcao'] ?? '') { 'subir' => -1, 'descer' => 1, default => 0 };
                if (isset($ids[$indice + $distancia])) [$ids[$indice], $ids[$indice + $distancia]] = [$ids[$indice + $distancia], $ids[$indice]];
            }
            $itens = array_replace(array_fill_keys($ids, null), $itens);
        } else {
            $painel = array_column(prof_taxonomia_painel($t)[$grupo], null, 'id');
            if ($painel[$id]['materiais']) throw new InvalidArgumentException('Mova os materiais antes de apagar este item.');
            if (!empty($itens[$id]['fixa'])) throw new InvalidArgumentException('Esta seção mantém um endereço do site. Você pode ocultá-la.');
            unset($itens[$id]);
        }
        prof_json_gravar(prof_caminho('secoes'), $t);
        return ['id' => $id, 'taxonomia' => prof_taxonomia_painel($t)];
    });
}

function prof_taxonomia_nome(string $nome): string
{
    return strtr(strtolower($nome), ['Á'=>'á','À'=>'à','Â'=>'â','Ã'=>'ã','É'=>'é','Ê'=>'ê','Í'=>'í','Ó'=>'ó','Ô'=>'ô','Õ'=>'õ','Ú'=>'ú','Ç'=>'ç']);
}
