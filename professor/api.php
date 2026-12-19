<?php
// API da área do professor: POST /professor/api.php?acao=<acao>, com o header X-CSRF-Token.
// Resposta sempre em JSON: {ok: bool, erro?: string, ...}.
declare(strict_types=1);
require __DIR__ . '/lib.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function responde(int $status, array $dados): never
{
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function falha(int $status, string $erro, string $mensagem = ''): never
{
    responde($status, ['ok' => false, 'erro' => $erro] + ($mensagem !== '' ? ['mensagem' => $mensagem] : []));
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') falha(405, 'metodo');
$usuario = prof_sessao();
if ($usuario === null) falha(401, 'sessao', 'Sessão expirada, entre de novo.');
if (!prof_csrf_ok($_SERVER['HTTP_X_CSRF_TOKEN'] ?? null)) falha(403, 'csrf');
// A sessão só é lida daqui em diante: libera a trava para envios em paralelo.
session_write_close();

$acao = (string) ($_GET['acao'] ?? '');
$conta = prof_conta($usuario);
// Validação e gravação do material usam a mesma classificação, mesmo com outro administrador editando as seções.
if (in_array($acao, ['publicar', 'site_salvar', 'site_restaurar'], true)) $travaSecoes = prof_abrir_trava('secoes');

/** Corpo JSON da requisição (exceto em acao=parte, que é binário). */
function corpo_json(): array
{
    $dados = json_decode((string) file_get_contents('php://input'), true);
    return is_array($dados) ? $dados : [];
}

switch ($acao) {
    case 'estado':
        responde(200, ['ok' => true, 'usuario' => $usuario, 'nome' => $conta['nome'], 'csrf' => $_SESSION['csrf']]);
    case 'secoes_estado':
        responde(200, ['ok' => true, 'taxonomia' => prof_taxonomia_painel(prof_taxonomia())]);
    case 'secoes_alterar':
        $d = corpo_json();
        try {
            $resultado = prof_taxonomia_alterar($d);
        } catch (InvalidArgumentException $e) {
            falha(400, 'secoes', $e->getMessage());
        }
        prof_registrar($usuario, 'taxonomia-' . $d['operacao'], $resultado['id']);
        responde(200, ['ok' => true] + $resultado);
    case 'capa_link':
        require __DIR__ . '/capa-remota.php';
        $url = corpo_json()['url'] ?? '';
        try {
            $bytes = prof_capa_baixar_com_prazo(is_string($url) ? trim($url) : '');
        } catch (ProfCapaInvalida $e) {
            falha(400, 'capa', $e->getMessage());
        }
        responde(200, ['ok' => true, 'capa' => 'data:image/' . prof_capa_tipo($bytes) . ';base64,' . base64_encode($bytes)]);
    case 'iniciar':
        prof_limpar_envios();
        $d = corpo_json();
        $tipo = (string) ($d['tipo'] ?? '');
        $tamanho = (int) ($d['tamanho'] ?? 0);
        $limites = prof_config()['limites'];
        if (!isset($limites[$tipo])) falha(400, 'tipo', 'Envie um PDF, um vídeo MP4 ou um áudio MP3.');
        if ($tamanho < 1 || $tamanho > $limites[$tipo]) falha(400, 'limite', 'O arquivo passa do limite de ' . prof_tamanho_legivel($limites[$tipo]) . '.');
        if (prof_tamanho_pasta(prof_caminho('enviados')) + $tamanho > prof_config()['teto_envios']) falha(507, 'espaco', 'Não há espaço para este arquivo no servidor.');
        $envio = bin2hex(random_bytes(8));
        $pasta = prof_pasta_envio($envio);
        mkdir($pasta, 0775, true);
        prof_json_gravar("$pasta/info.json", ['usuario' => $usuario, 'tipo' => $tipo, 'tamanho' => $tamanho, 'criado' => time(), 'concluido' => false]);
        responde(200, ['ok' => true, 'envio' => $envio, 'parte' => prof_config()['parte']]);

    case 'parte':
        $info = prof_envio_info((string) ($_GET['envio'] ?? ''), $usuario);
        if ($info === null) falha(403, 'envio', 'Envio não encontrado.');
        $parte = prof_config()['parte'];
        $total = (int) ceil($info['tamanho'] / $parte);
        $indice = filter_var($_GET['indice'] ?? null, FILTER_VALIDATE_INT);
        if ($info['concluido'] || $indice === false || $indice < 0 || $indice >= $total) falha(400, 'envio', 'Parte fora do arquivo.');
        $destino = "{$info['pasta']}/p$indice";
        $entrada = fopen('php://input', 'rb');
        $saida = fopen("$destino.tmp", 'wb');
        $copiados = stream_copy_to_stream($entrada, $saida, $parte + 1);
        fclose($saida);
        $esperado = $indice === $total - 1 ? $info['tamanho'] - $parte * ($total - 1) : $parte;
        if ($copiados !== $esperado) {
            unlink("$destino.tmp");
            falha(400, 'envio', 'A parte chegou incompleta; tente de novo.');
        }
        rename("$destino.tmp", $destino); // repetir uma parte substitui a anterior
        responde(200, ['ok' => true]);

    case 'descartar':
        // Botão × ou troca de arquivo: apaga o envio que não vai ser publicado.
        // Só envios temporários da própria conta; um material publicado não passa por aqui.
        $info = prof_envio_info((string) (corpo_json()['envio'] ?? ''), $usuario);
        if ($info !== null) prof_apagar_pasta($info['pasta']);
        responde(200, ['ok' => true]);

    case 'concluir':
        $d = corpo_json();
        $info = prof_envio_info((string) ($d['envio'] ?? ''), $usuario);
        if ($info === null) falha(403, 'envio', 'Envio não encontrado.');
        $total = (int) ceil($info['tamanho'] / prof_config()['parte']);
        if ((int) ($d['total'] ?? 0) !== $total) falha(400, 'envio', 'Número de partes diferente do esperado.');
        $arquivo = "{$info['pasta']}/arquivo";
        $saida = fopen($arquivo, 'wb');
        for ($i = 0; $i < $total; $i++) {
            if (!is_file("{$info['pasta']}/p$i")) { fclose($saida); falha(400, 'envio', "Falta a parte $i."); }
            $entrada = fopen("{$info['pasta']}/p$i", 'rb');
            stream_copy_to_stream($entrada, $saida);
            fclose($entrada);
        }
        fclose($saida);
        if (filesize($arquivo) !== $info['tamanho'] || prof_tipo_arquivo($arquivo) !== $info['tipo']) {
            prof_apagar_pasta($info['pasta']);
            falha(400, 'tipo', 'O conteúdo do arquivo não é um ' . strtoupper($info['tipo']) . ' válido.');
        }
        for ($i = 0; $i < $total; $i++) unlink("{$info['pasta']}/p$i");
        $info['concluido'] = true;
        $pasta = $info['pasta'];
        unset($info['pasta']);
        prof_json_gravar("$pasta/info.json", $info);
        responde(200, ['ok' => true, 'arquivo' => (string) $d['envio']]);

    case 'publicar':
        prof_limpar_envios();
        $d = corpo_json();
        $id = is_string($d['id'] ?? null) ? $d['id'] : '';
        $existente = $id !== '' ? (prof_catalogo_ler()[$id] ?? null) : null;
        if ($id !== '' && $existente === null) falha(404, 'naoencontrado', 'Material não encontrado.');
        if ($existente && $existente['conta'] !== $usuario) falha(403, 'dono', 'Este material é de outra conta.');
        [$campos, $erro] = prof_validar_campos($d, ['atual' => $existente]);
        if ($erro !== '') falha(400, 'campos', $erro);
        if ($campos['autor'] === '') $campos['autor'] = $conta['nome'];

        $envio = is_string($d['arquivo'] ?? null) && $d['arquivo'] !== '' ? prof_envio_info($d['arquivo'], $usuario) : null;
        if (!empty($d['arquivo']) && ($envio === null || !$envio['concluido'])) falha(400, 'campos', 'O envio do arquivo não terminou.');
        $link = null;
        if (is_string($d['link'] ?? null) && trim($d['link']) !== '') {
            $link = prof_link_video($d['link']);
            if ($link === null) falha(400, 'campos', 'Use um link do YouTube, do Google Drive ou do Vimeo.');
        }
        if (!$existente && !$envio && !$link) falha(400, 'campos', 'Envie um arquivo ou cole um link de vídeo.');
        $capa = null;
        if (is_string($d['capa'] ?? null) && $d['capa'] !== '') {
            $capa = prof_capa_bytes($d['capa']);
            if ($capa === null) falha(400, 'campos', 'A capa precisa ser uma imagem JPG, PNG ou WebP de até 1 MB.');
        }
        if (!$existente && $capa === null) falha(400, 'campos', 'Falta a capa.');

        $id = null;
        $entrada = prof_catalogo_alterar(function (array $cat) use ($campos, $existente, $envio, $link, $capa, $usuario, $d, &$id) {
            $id = $existente['id'] ?? prof_slug($campos['titulo'], array_keys($cat));
            $pasta = prof_caminho('enviados') . "/$id";
            if (!is_dir($pasta)) mkdir($pasta, 0775, true);
            $agora = date('c');
            $e = ($existente ?? ['id' => $id, 'conta' => $usuario, 'oculto' => false, 'criado_em' => $agora]);
            $e = array_replace($e, $campos, ['atualizado_em' => $agora]);
            if ($capa !== null) $e['capa'] = "enviados/$id/capa." . prof_capa_gravar("$pasta/capa", $capa);
            if ($envio || $link) {
                foreach (glob("$pasta/arquivo.*") ?: [] as $velho) unlink($velho);
            }
            if ($envio) {
                $ext = PROF_EXTENSOES[$envio['tipo']];
                rename("{$envio['pasta']}/arquivo", "$pasta/arquivo.$ext");
                prof_apagar_pasta($envio['pasta']);
                $tamanho = prof_tamanho_legivel($envio['tamanho']);
                [$formato, $rotulo, $meta] = match ($envio['tipo']) {
                    'pdf' => ['pdf', 'PDF original', "PDF · $tamanho"],
                    'mp4' => ['video', 'Vídeo', "Vídeo MP4 · $tamanho"],
                    'mp3' => ['audio', 'Áudio', "Áudio MP3 · $tamanho"],
                };
                $paginas = (int) ($d['paginas'] ?? 0);
                if ($formato === 'pdf' && $paginas > 0 && $paginas < 10000) $meta = ($paginas === 1 ? '1 página' : "$paginas páginas") . " · $meta";
                $e['arquivos'] = [['url' => "enviados/$id/arquivo.$ext", 'formato' => $formato, 'rotulo' => $rotulo]];
                $e['metadados'] = $meta;
            } elseif ($link) {
                $nome = ['youtube' => 'YouTube', 'drive' => 'Google Drive', 'vimeo' => 'Vimeo'][$link['servico']];
                $e['arquivos'] = [['url' => $link['url'], 'formato' => 'link', 'rotulo' => "Vídeo ($nome)", 'incorporar' => $link['incorporar']]];
                $e['metadados'] = "Vídeo do $nome";
            }
            $cat[$id] = $e;
            return $cat;
        });
        prof_registrar($usuario, $existente ? 'editar' : 'publicar', (string) $id);
        responde(200, ['ok' => true, 'id' => $id, 'material' => $entrada[$id]]);

    case 'listar':
        prof_limpar_envios();
        $meus = array_values(array_filter(prof_catalogo_ler(), fn($e) => ($e['conta'] ?? '') === $usuario));
        $t = prof_taxonomia();
        $meus = array_map(function ($m) use ($t) {
            $c = prof_classificar($m, $t);
            unset($c['oculto']);
            return array_replace($m, $c);
        }, $meus);
        usort($meus, fn($a, $b) => strcmp($b['criado_em'], $a['criado_em']));
        responde(200, ['ok' => true, 'materiais' => $meus]);

    case 'ocultar':
    case 'apagar':
        $d = corpo_json();
        $id = (string) ($d['id'] ?? '');
        $resultado = null;
        prof_catalogo_alterar(function (array $cat) use ($id, $usuario, $acao, $d, &$resultado) {
            if (!isset($cat[$id])) { $resultado = 'naoencontrado'; return $cat; }
            if ($cat[$id]['conta'] !== $usuario) { $resultado = 'dono'; return $cat; }
            if ($acao === 'ocultar') {
                $cat[$id]['oculto'] = (bool) ($d['oculto'] ?? true);
            } else {
                unset($cat[$id]);
                if (preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $id)) prof_apagar_pasta(prof_caminho('enviados') . "/$id");
            }
            $resultado = 'ok';
            return $cat;
        });
        if ($resultado === 'naoencontrado') falha(404, 'naoencontrado', 'Material não encontrado.');
        if ($resultado === 'dono') falha(403, 'dono', 'Este material é de outra conta.');
        prof_registrar($usuario, $acao === 'ocultar' ? (!empty($d['oculto']) ? 'ocultar' : 'mostrar') : 'apagar', $id);
        responde(200, ['ok' => true]);

    // ---------- Materiais que já estavam no site: qualquer conta de administrador edita ----------
    case 'site_listar':
        $ajustes = prof_ajustes_ler();
        $t = prof_taxonomia();
        $lista = [];
        foreach (prof_site_originais() as $id => $e) {
            $a = is_array($ajustes[$id] ?? null) ? $ajustes[$id] : null;
            $m = prof_site_aplicar($e, $a);
            $c = prof_classificar($m, $t);
            $capaOriginal = preg_match('/^[a-z0-9-]+$/', (string) $id) && is_file(PROF_RAIZ . "/materiais/capas/$id.jpg") ? "capas/$id.jpg" : '';
            $lista[] = [
                'id' => $id, 'titulo' => $m['titulo'] ?? '', 'disciplina' => $c['disciplina'], 'disciplina_id' => $c['disciplina_id'], 'tipo' => $m['tipo'] ?? '',
                'autor' => $m['autor'] ?? '', 'resumo' => $m['resumo'] ?? '', 'topicos' => $m['topicos'] ?? [], 'relacionados' => $m['relacionados'] ?? [],
                'secao' => $c['secao'], 'metadados' => $e['metadados'] ?? '', 'arquivos' => $e['arquivos'] ?? [],
                'capa' => $m['capa'] ?? $capaOriginal, 'capa_original' => $capaOriginal,
                'oculto' => !empty($a['oculto']), 'ajustado' => $a !== null,
                'atualizado_em' => $a['atualizado_em'] ?? null,
                'atualizado_por' => $a ? (prof_conta((string) ($a['conta'] ?? ''))['nome'] ?? (string) ($a['conta'] ?? '')) : null,
            ];
        }
        responde(200, ['ok' => true, 'materiais' => $lista, 'pagina' => prof_pagina_itens(), 'tipos' => prof_site_tipos()]);

    case 'site_salvar':
    case 'site_ocultar':
    case 'site_restaurar':
        $d = corpo_json();
        $id = is_string($d['id'] ?? null) ? $d['id'] : '';
        $original = prof_site_originais()[$id] ?? null;
        if ($original === null || !preg_match('/^[a-z0-9-]+$/D', $id)) falha(404, 'naoencontrado', 'Material não encontrado.');
        $capaSite = prof_caminho('enviados') . "/_site/$id";
        $campos = null;
        $capa = null;
        if ($acao === 'site_salvar') {
            $atual = prof_site_aplicar($original, prof_ajustes_ler()[$id] ?? null);
            [$campos, $erro] = prof_validar_campos($d, ['site' => true, 'atual' => $atual, 'tipos' => prof_site_tipos(), 'max_topicos' => 8]);
            if ($erro !== '') falha(400, 'campos', $erro);
            if (is_string($d['capa'] ?? null) && $d['capa'] !== '') {
                $capa = prof_capa_bytes($d['capa']);
                if ($capa === null) falha(400, 'campos', 'A capa precisa ser uma imagem JPG, PNG ou WebP de até 1 MB.');
            }
        }
        prof_ajustes_alterar(function (array $ajustes) use ($acao, $id, $d, $campos, $capa, $capaSite, $usuario) {
            if ($acao === 'site_restaurar') {
                unset($ajustes[$id]);
                prof_capa_apagar($capaSite);
                return $ajustes;
            }
            $a = is_array($ajustes[$id] ?? null) ? $ajustes[$id] : ['oculto' => false];
            if ($acao === 'site_ocultar') {
                $a['oculto'] = (bool) ($d['oculto'] ?? true);
            } else {
                $a = array_replace($a, $campos);
                if ($capa !== null) {
                    if (!is_dir(dirname($capaSite))) mkdir(dirname($capaSite), 0775, true);
                    $a['capa'] = "enviados/_site/$id." . prof_capa_gravar($capaSite, $capa);
                } elseif (!empty($d['capa_original'])) {
                    unset($a['capa']);
                    prof_capa_apagar($capaSite);
                }
            }
            $ajustes[$id] = array_replace($a, ['conta' => $usuario, 'atualizado_em' => date('c')]);
            return $ajustes;
        });
        $registro = ['site_salvar' => 'editar-site', 'site_restaurar' => 'restaurar-site', 'site_ocultar' => !empty($d['oculto']) ? 'ocultar-site' : 'mostrar-site'][$acao];
        prof_registrar($usuario, $registro, $id);
        responde(200, ['ok' => true]);

    case 'sugerir':
        require __DIR__ . '/sugerir.php';
        prof_tempo_ia();
        $d = corpo_json();
        $imagens = array_values(array_filter(is_array($d['imagens'] ?? null) ? array_slice($d['imagens'], 0, 3) : [],
            fn($u) => is_string($u) && strlen($u) <= 560000 && preg_match('~^data:image/jpeg;base64,[A-Za-z0-9+/]+={0,2}$~', $u)));
        $entrada = [
            'texto' => is_string($d['texto'] ?? null) ? prof_cortar($d['texto'], 8000) : '',
            'nota' => is_string($d['nota'] ?? null) ? prof_cortar($d['nota'], 500) : '',
            'nome_arquivo' => is_string($d['nome_arquivo'] ?? null) ? prof_cortar($d['nome_arquivo'], 200) : '',
            'imagens' => $imagens,
        ];
        if (is_string($d['link'] ?? null) && ($link = prof_link_video($d['link']))) {
            $entrada['link'] = $link + (assistente_tem_chave() ? prof_link_dados($link) : []);
        }
        if (!assistente_tem_chave()) falha(200, 'assistente', 'O Aula Assistente não está disponível agora; preencha os campos.');
        $sugestao = prof_sugerir($entrada);
        if ($sugestao === null) falha(200, 'assistente', 'Não foi possível gerar sugestões agora; preencha os campos.');
        responde(200, ['ok' => true, 'sugestao' => $sugestao]);

    case 'capa_arte':
        // ✦ Arte do Aula Assistente: projeto de capa a partir do PDF inteiro. Não grava nada;
        // o navegador desenha e a capa só vale ao salvar o material.
        require __DIR__ . '/sugerir.php';
        prof_tempo_ia();
        $d = corpo_json();
        $entrada = [
            'texto' => is_string($d['texto'] ?? null) ? prof_cortar($d['texto'], PROF_ARTE_TEXTO) : '',
            'paginas' => max(0, min(5000, (int) ($d['paginas'] ?? 0))),
            'titulo' => is_string($d['titulo'] ?? null) ? prof_cortar($d['titulo'], 120) : '',
            'disciplina' => is_string($d['disciplina'] ?? null) ? prof_cortar($d['disciplina'], 80) : '',
        ];
        if (trim($entrada['texto']) === '') falha(200, 'campos', 'Este PDF não tem texto que o Aula Assistente consiga ler (pode ser só imagem). Use outra opção de capa.');
        if (!assistente_tem_chave()) falha(200, 'assistente', 'O Aula Assistente não está disponível agora. Use outra opção de capa.');
        ['arte' => $arte, 'motivo' => $motivo] = prof_arte($entrada);
        if ($arte === null) falha(200, 'assistente', 'O Aula Assistente não conseguiu criar a arte agora'
            . ($motivo !== '' ? ' (' . rtrim($motivo, '.') . ')' : '') . '. Tente de novo ou use outra opção de capa.');
        prof_registrar($usuario, 'capa-arte', $entrada['titulo']);
        responde(200, ['ok' => true, 'arte' => $arte]);

    case 'miniatura':
        require __DIR__ . '/sugerir.php';
        $d = corpo_json();
        $link = is_string($d['link'] ?? null) ? prof_link_video($d['link']) : null;
        if ($link === null) falha(400, 'campos', 'Use um link do YouTube, do Google Drive ou do Vimeo.');
        $info = getenv('PROF_TESTE_DIR') ? ['titulo' => '', 'autor' => '', 'miniatura' => ''] : prof_link_dados($link);
        $bytes = $info['miniatura'] !== '' ? prof_baixar($info['miniatura'], 1024 * 1024) : null;
        $tipo = $bytes === null ? null : (str_starts_with($bytes, "\xFF\xD8\xFF") ? 'jpeg' : (str_starts_with($bytes, "\x89PNG") ? 'png' : null));
        if ($tipo === null) falha(200, 'miniatura', 'Este link não tem miniatura; uma capa será gerada.');
        responde(200, ['ok' => true, 'capa' => "data:image/$tipo;base64," . base64_encode($bytes), 'titulo' => $info['titulo'], 'autor' => $info['autor']]);

    // ACOES_SEGUINTES
    default:
        falha(400, 'acao');
}
