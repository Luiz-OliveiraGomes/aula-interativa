# Área do professor: plano de construção

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Aba Login para administradores e painel em `/professor/` para enviar PDF, link de vídeo, MP4 e MP3, com preenchimento pelo Aula Assistente e publicação como cartão na página de Materiais.

**Architecture:**
- PHP sem framework, igual ao resto do site.
- `professor/lib.php` concentra as regras (contas, sessão, CSRF, bloqueio, tipos de arquivo, links, catálogo).
- `professor/api.php` expõe as ações em JSON.
- `professor/index.php` é a entrada e o painel.
- O navegador gera as capas (pdf.js, `<video>`, `<canvas>`) e lê o texto dos PDFs.
- O catálogo `materiais/documento/professor.json` é lido pela página de documento (PHP) e pela página de Materiais (`js/materiais-professor.js`).

**Tech Stack:** PHP 8.4 (sem `gd`, `fileinfo` e `mbstring` no local), JavaScript puro, pdf.js (cópia local) e as funções de `assistente/lib.php` só para leitura.

**Spec:** `docs/superpowers/specs/2026-12-14-area-do-professor-design.md`

## Global Constraints

- **Onde construir:** na cópia do 8081, `C:\Users\luizf\Documents\Codex\2026-12-02\https-chatgpt-com-share-6b1099a0-3808\work\previa-otimizada` (chamada `$D` abaixo). O roteador dela é `$D\..\preview-router.php`. A tarefa 7 leva tudo ao repositório.
- **Commits:** nenhum. O Luiz faz o commit quando pedir.
- **Arquivos do Codex:** não editar `assistente/*.php`, `js/assistente.js`, `css/assistente.css`, `assistente/materiais/`, `tests/check-assistente*`, `js/aula-graph/espaco.js` nem `js/manual-atividade.js`.
- **Senhas:** nenhuma senha real em código, teste, log ou conversa. Os testes criam contas temporárias com senha gerada na hora.
- **Escrita de arquivos:** UTF-8 sem BOM.
- **Disciplinas** (nome → `secao`, `data-disc`):
  - `Cálculo I` → `calculo-1`, `calc1`
  - `Cálculo II` → `notas`, `calc2`
  - `Cálculo III` → `notas`, `calc3`
  - `EDT` → `edt`, `edt`
  - `Álgebra Linear` → `algebra-linear`, `algebra`
- **Tipos:** `Slides`, `Lista`, `Prova`, `Notas de aula`, `Vídeo`, `Áudio`.
- **Limites padrão:**
  - PDF 100 MB, MP4 1 GB, MP3 200 MB;
  - pasta de envios 10 GB;
  - partes de 1 MB;
  - sessão de 2 h;
  - bloqueio após 5 erros em 15 min, por 15 min;
  - resumo até 300 caracteres e de 3 a 6 tópicos;
  - capa JPEG de 640×400;
  - marca "Novo" por 30 dias.
- **Caminhos:**
  - `professor/dados/` (privado: bloqueios, partes temporárias, registro);
  - `materiais/enviados/<id>/` (público, sem PHP);
  - `materiais/documento/professor.json` (catálogo);
  - os três ficam fora do git.

## Review Focus

- **Duas abas do professor publicando ao mesmo tempo:** o catálogo não pode perder entradas. Gravação com `flock` e `rename`; o teste está na tarefa 1.
- **Envio interrompido no meio (rede caiu):** a parte repetida é aceita sem duplicar bytes, e partes órfãs com mais de 24 h somem. Testes na tarefa 3.
- **Título repetido ou só com acentos e símbolos ("Integral — Δ"):** o id fica válido e único. Teste na tarefa 1.
- **Link do YouTube com parâmetros extras (`&t=42s`, `si=`) ou de Shorts:** o vídeo é aceito e o id sai certo. Teste na tarefa 1.
- **Sessão expirada no meio do formulário:** a API responde 401 em JSON, e o painel mostra "Sessão expirada, entre de novo" sem perder os campos digitados. Teste de API na tarefa 2; comportamento do painel na tarefa 5.

---

### Task 1: Núcleo (`professor/lib.php`), senha e pastas privadas

**Files:**
- Create: `$D\professor\lib.php`, `$D\professor\config.php`, `$D\tools\professor-senha.php`, `$D\professor\dados\.htaccess` (`Require all denied`), `$D\materiais\enviados\.htaccess` (desliga PHP com `RemoveHandler .php .phtml` e `php_flag engine off`, e manda `Options -ExecCGI -Indexes`)
- Modify: `$D\..\preview-router.php`; `.gitignore` do repositório (tarefa 7)
- Test: `$D\tests\check-professor.php`

**Interfaces:**
- Produces (todas em `professor/lib.php`):
  - `prof_config(): array` — junta `config.php` com `config.local.php`. Se `getenv('PROF_TESTE_DIR')` estiver definido, os caminhos de dados, envios e catálogo e o `config.local.php` são lidos dentro dessa pasta.
  - `prof_caminho(string $qual): string` — `$qual` ∈ `dados`, `enviados`, `catalogo`, `config_local`.
  - `prof_conta(string $usuario): ?array` — só devolve conta com `papel === 'admin'`.
  - `prof_login(string $usuario, string $senha, string $ip): string` — `'ok'`, `'invalido'` ou `'bloqueado'`, com bloqueio por IP em `dados/bloqueios.json`.
  - `prof_tipo_arquivo(string $caminho): ?string` — `'pdf'`, `'mp4'`, `'mp3'` ou `null`, pelos primeiros bytes.
  - `prof_link_video(string $url): ?array` — `['servico','id','url','incorporar']`. Incorporação: `https://www.youtube-nocookie.com/embed/<id>`, `https://drive.google.com/file/d/<id>/preview`, `https://player.vimeo.com/video/<id>`.
  - `prof_slug(string $titulo, array $idsExistentes): string` — padrão `^[a-z0-9]+(?:-[a-z0-9]+)*$`, até 60 caracteres, sufixo `-2`, `-3`… Compara também com os ids de `materiais.json`.
  - `prof_disciplinas(): array` — o mapa das Global Constraints.
  - `prof_catalogo_ler(): array` — mapa id → entrada.
  - `prof_catalogo_alterar(callable $f): array` — `$f(array $cat): array`, com trava `flock` em `catalogo.lock` e gravação temporário + `rename`.
  - `prof_registrar(string $conta, string $acao, string $id): void` — grava em `dados/registro.log`.

- [ ] **Step 1: Write the failing test** em `tests/check-professor.php`, no estilo `confere($cond, $msg)` de `tests/check-assistente.php`, com `PROF_TESTE_DIR` numa pasta temporária. Asserções:
  - `prof_tipo_arquivo` de arquivos de teste: `%PDF-1.7…` → `'pdf'`; bytes `\0\0\0\x18ftypmp42` → `'mp4'`; `ID3\x04` → `'mp3'`; `\xFF\xFB\x90` → `'mp3'`; `<?php echo 1;` salvo como `x.pdf` → `null`.
  - Links aceitos:
    - `https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=42s`, `https://youtu.be/dQw4w9WgXcQ?si=abc` e `https://www.youtube.com/shorts/dQw4w9WgXcQ` → id `dQw4w9WgXcQ`;
    - `https://drive.google.com/file/d/1AbC_dEf/view?usp=sharing` → id `1AbC_dEf`;
    - `https://vimeo.com/76979871` → id `76979871`.
  - Links recusados (`null`): `https://evil.example/watch?v=x` e `javascript:alert(1)`.
  - `prof_slug('Integral — Δ dupla', [])` → `integral-dupla`; `prof_slug('Integral dupla', ['integral-dupla'])` → `integral-dupla-2`; `prof_slug('ΔΔΔ', [])` → `material`; um título de 200 letras gera um id de no máximo 60 caracteres.
  - Com uma conta criada no teste (`hash` de uma senha aleatória):
    - senha certa → `'ok'`;
    - errada → `'invalido'`;
    - usuário inexistente → `'invalido'`;
    - depois de 5 erros do mesmo IP → `'bloqueado'`, inclusive com a senha certa;
    - outro IP → `'ok'`;
    - conta com `papel` `'aluno'` → `prof_conta` devolve `null`.
  - Concorrência: 20 processos `php -r` em paralelo, via `proc_open`, cada um com `prof_catalogo_alterar` acrescentando um id. No fim, o catálogo tem os 20 ids e o JSON é válido.
- [ ] **Step 2:** Rode `& $php tests\check-professor.php`. Esperado: falha com `Call to undefined function prof_...`.
- [ ] **Step 3: Implementar `professor/config.php`, `professor/lib.php` e `tools/professor-senha.php`.**
  - `config.php` traz os limites das Global Constraints.
  - Senha: `password_hash($senha, PASSWORD_DEFAULT)` e `password_verify`.
  - Usuário inexistente também roda `password_verify` contra um hash fixo, para o tempo de resposta não revelar se a conta existe.
  - `tools/professor-senha.php <usuario> "<nome>"`:
    - lê a senha duas vezes do terminal, sem eco (`stty -echo` onde houver; no Windows, um aviso para digitar com ninguém olhando);
    - recusa menos de 10 caracteres;
    - grava `professor/config.local.php` com `var_export`, mantendo as outras contas;
    - nunca imprime a senha nem o hash.
- [ ] **Step 4: Roteador.** Em `preview-router.php`:
  - aceitar POST em `/professor/` e `/professor/api.php`;
  - responder 404 para `/professor/dados/*`, `/professor/lib.php`, `/professor/config.php`, `/professor/config.local.php` e qualquer `.php` dentro de `/materiais/enviados/`.

  Acrescente ao teste, com um `php -S 127.0.0.1:8093` iniciado por ele e encerrado no fim, as asserções de que essas URLs dão 404.
- [ ] **Step 5:** Rode `& $php tests\check-professor.php`. Esperado: `ok`.

### Task 2: Entrada, sessão e porta da API

**Files:**
- Create: `$D\professor\index.php`, `$D\professor\api.php`
- Test: `$D\tests\check-professor.php`

**Interfaces:**
- Consumes: Tarefa 1.
- Produces:
  - `prof_sessao(): ?string` — usuário logado ou `null`; renova a validade e expira após 2 h sem uso.
  - `prof_entrar(string $usuario): void` — `session_regenerate_id(true)`.
  - `prof_sair(): void`.
  - `prof_csrf(): string` e `prof_csrf_ok(?string $t): bool` (com `hash_equals`).
  - Cookie de sessão `aula_prof`: `path=/professor/`, `HttpOnly`, `SameSite=Strict` e `Secure` quando `HTTPS` estiver ligado.
  - **API:**
    - `POST /professor/api.php?acao=<x>`, com o header `X-CSRF-Token`;
    - resposta sempre JSON `{ok: bool, erro?: string, ...}`;
    - sem sessão → 401 `{"ok":false,"erro":"sessao"}`;
    - sem token → 403 `{"ok":false,"erro":"csrf"}`;
    - `acao=estado` → `{ok:true, usuario, nome, csrf}`.

- [ ] **Step 1: Teste com o servidor de teste** (mantendo um arquivo de cookies):
  - `GET /professor/` mostra um formulário com `name="usuario"`, `name="senha"` e `name="csrf"`;
  - POST com a senha errada mostra "Usuário ou senha incorretos." e não cria sessão;
  - POST sem o token CSRF dá 403;
  - POST com a senha certa redireciona (303) para `/professor/` e mostra "Sair";
  - `api.php?acao=estado` sem cookie → 401 `erro=sessao`;
  - com cookie e sem o header → 403 `erro=csrf`;
  - com os dois → `usuario` certo;
  - depois de "Sair", `estado` → 401.
  - Sessão expirada: com `PROF_SESSAO_SEGUNDOS=1` no ambiente do servidor de teste, esperar 2 s → 401.
- [ ] **Step 2:** Rode o teste. Esperado: falhas nas novas asserções.
- [ ] **Step 3: Implementar `index.php` e `api.php`.**
  - `index.php` sem sessão mostra a entrada; com sessão, a casca do painel (`<div id="painel" data-csrf="…">`), carregando `css/professor.css` e `js/professor.js`.
  - Use o mesmo cabeçalho e menu das outras páginas (copiar de `materiais/documento/index.php`) e `<meta name="robots" content="noindex">`.
- [ ] **Step 4:** Rode o teste. Esperado: `ok`.

### Task 3: Envio em partes, catálogo e ações do material

**Files:**
- Modify: `$D\professor\api.php`, `$D\professor\lib.php`
- Test: `$D\tests\check-professor.php`

**Interfaces:**
- Consumes: Tarefas 1 e 2.
- Produces (ações da API):
  - **`iniciar`** — recebe `{nome, tamanho, tipo}` (tipo ∈ `pdf`, `mp4`, `mp3`).
    - Confere o limite do tipo e o espaço livre da pasta de envios.
    - Devolve `{envio}`: id aleatório de 16 hex, ligado à sessão.
  - **`parte`** — recebe `envio`, `indice` e o corpo binário, de até 1 MB.
    - Grava em `dados/tmp/<envio>/<indice>`.
    - Repetir um índice substitui a parte.
    - Toda chamada à API apaga pastas de `tmp` com mais de 24 h.
  - **`concluir`** — recebe `{envio, total}`.
    - Junta as partes `0..total-1` em `dados/tmp/<envio>/arquivo`.
    - Confere o tamanho e `prof_tipo_arquivo`; se o tipo for diferente do declarado, apaga e responde `erro=tipo`.
    - Devolve `{arquivo: <envio>}`.
  - **`publicar`** — recebe `{arquivo?, link?, capa (dataURL JPEG ou PNG), disciplina, tipo, titulo, autor, resumo, topicos[], relacionados[], id?}`.
    - Valida os campos: disciplina e tipo das listas; título de 3 a 120 caracteres; resumo até 300; tópicos de 3 a 6, cada um até 60; relacionados só com URLs relativas do próprio site.
    - Sem `id`, é material novo: cria o id com `prof_slug` e move o arquivo para `materiais/enviados/<id>/arquivo.<ext>`. A capa vai para `capa.jpg`, conferindo PNG ou JPEG pelos bytes e no máximo 1 MB.
    - Com `id`, é edição, e só se `conta` for o usuário logado.
    - Grava a entrada no formato de `materiais.json`, acrescentando `conta`, `oculto:false`, `criado_em` (ISO 8601), `capa` e `metadados` (por exemplo "PDF · 12,4 MB", "Vídeo MP4 · 310 MB" ou "Vídeo do YouTube").
    - Em `arquivos[0]`, o `formato` é `pdf`, `video`, `audio` ou `link`, e o `rotulo` é "PDF original", "Vídeo", "Áudio" ou "Vídeo (YouTube)".
  - **`listar`** — devolve os materiais da conta logada.
  - **`ocultar`** — recebe `{id, oculto}`. Só o dono.
  - **`apagar`** — recebe `{id}`. Só o dono; remove a entrada e a pasta.
  - Toda alteração chama `prof_registrar`.

- [ ] **Step 1: Teste pelo servidor de teste.**
  - Um PDF de 2,5 MB gerado pelo teste vai em 3 partes, com a parte 1 enviada duas vezes; o arquivo final tem o hash do original.
  - Um `.php` declarado como `pdf` → `erro=tipo`, e nada fica em `enviados`.
  - Um tamanho acima do limite no `iniciar` → `erro=limite`.
  - `publicar` com um link do YouTube cria uma entrada `formato=link` com `incorporar` em `youtube-nocookie.com`.
  - `publicar` com disciplina "Física" → `erro=campos`.
  - A conta B não consegue `ocultar` nem `apagar` o material da conta A (403 `erro=dono`).
  - `apagar` remove a pasta.
  - Uma pasta em `tmp` com data de 25 h atrás some na próxima chamada.
- [ ] **Step 2:** Rode o teste e confirme as falhas.
- [ ] **Step 3: Implemente as ações.**
  - Leia o corpo com `php://input`, em pedaços.
  - Nunca use o nome original do arquivo para montar caminhos.
- [ ] **Step 4:** Rode o teste. Esperado: `ok`.

### Task 4: Sugestões do Aula Assistente e dados de links

**Files:**
- Create: `$D\professor\sugerir.php` (funções, incluído por `api.php`)
- Modify: `$D\professor\api.php`
- Test: `$D\tests\check-professor.php`

**Interfaces:**
- Consumes: `assistente_config()`, `assistente_tem_chave()`, `assistente_chat(array $corpo): array` e `assistente_buscar(string $atividade, string $consulta, ?int $quantos)`, de `assistente/lib.php`, incluído só para leitura.
- Produces:
  - `prof_sugestao_prompt(array $entrada, array $contexto): array` — as mensagens no formato aceito por `assistente_chat`. Veja como `assistente/api.php` monta anexos de imagem e use o mesmo formato.
  - `prof_sugestao_ler(string $resposta): array` — extrai do texto do modelo o primeiro objeto JSON e o normaliza para os mesmos limites de `publicar`. Disciplina ou tipo fora da lista vira `''`.
  - `prof_link_dados(array $link): array` — `{titulo, autor, miniatura}`, via oEmbed do YouTube (`https://www.youtube.com/oembed?format=json&url=…`) ou do Vimeo (`https://vimeo.com/api/oembed.json?url=…`), com curl e timeout de 8 s. Para o Drive, devolve campos vazios.
  - **Ação `sugerir`** — recebe `{texto (até 8000 caracteres), imagens[] (até 3 dataURLs JPEG de no máximo 400 KB cada), link?, nota?, nome_arquivo?}`.
    - Devolve `{ok, sugestao:{disciplina,tipo,titulo,autor,resumo,topicos,relacionados}}`.
    - Sem chave ou com falha do modelo → `{ok:false, erro:"assistente"}`.
    - O contexto leva os 3 primeiros resultados de `assistente_buscar('site', texto ou nota)` e a lista de atividades do site, com nome e URL, tirada dos links do menu "Disciplinas" de `index.html`.
  - **Ação `miniatura`** — recebe `{link}`. Baixa a miniatura do serviço, confere JPEG ou PNG pelos bytes e no máximo 1 MB, e devolve uma dataURL. Assim a capa segue pelo mesmo caminho de `publicar`.

- [ ] **Step 1: Testes sem rede.**
  - `prof_sugestao_ler` com uma resposta que tem texto antes e depois de um bloco ```json``` válido → campos certos.
  - Com resumo de 500 caracteres → cortado em 300.
  - Com disciplina "Física" → `''`.
  - Com 8 tópicos → 6.
  - Com JSON inválido → todos os campos vazios.
  - `prof_sugestao_prompt` inclui o texto, até 3 imagens, os títulos do contexto e a instrução de responder só em JSON com as chaves exatas.
- [ ] **Step 2:** Rode o teste e confirme as falhas.
- [ ] **Step 3: Implemente.**
  - A instrução ao modelo, em português, pede: português do Brasil; disciplina e tipo escolhidos só entre as listas; resumo de uma ou duas frases sem inventar conteúdo que não está no material; autor só se aparecer no material, senão vazio.
  - No painel, o autor vazio vira o nome da conta.
- [ ] **Step 4:** Rode o teste. Esperado: `ok`.
- [ ] **Step 5: Teste real.** Com o servidor 8081 livre, faça `sugerir` com o texto das 5 primeiras páginas de `materiais/cdi2-series-alternadas.pdf`. Esperado: disciplina "Cálculo II", tipo "Slides" e tópicos de séries alternadas. Filtre a saída com `-replace 'nvapi-[\w-]+','nvapi-…'`.

### Task 5: Painel do professor no navegador

**Files:**
- Create: `$D\js\professor.js`, `$D\css\professor.css`, `$D\js\vendor\pdfjs\` (com o OK do Luiz: `pdf.min.mjs` e `pdf.worker.min.mjs` da versão estável mais recente em `github.com/mozilla/pdf.js/releases`, com `LICENSE`)
- Test: navegador

**Interfaces:**
- Consumes: as ações das tarefas 2 a 4, sempre com `X-CSRF-Token` tirado de `#painel[data-csrf]`.
- Produces: o painel descrito na spec (lista, "Novo material", formulário, pré-visualização). O cartão de pré-visualização usa a mesma marcação de `js/materiais-professor.js` (tarefa 6); exporte `window.AulaCartao.montar(entrada)` desse arquivo e carregue-o também no painel.

- [ ] **Step 1: Funções do navegador, em `professor.js`.**
  - `capaDePdf(file) → Promise<Blob>`: pdf.js, página 1 em escala para 640 px, recorte centralizado de 640×400, JPEG 0,85.
  - `textoDePdf(file, paginas=5) → Promise<string>` e `imagensDePdf(file, 3) → Promise<string[]>` (dataURL, JPEG 0,7, 1024 px de largura).
  - `capaDeVideo(file)`: quadro em `min(1, duração×0,1)` s.
  - `capaDeAudio(titulo)`: canvas no tema do site, com ícone e título.
  - `enviarEmPartes(file, tipo, aoProgresso)`: partes de 1 MB, até 3 tentativas por parte.
- [ ] **Step 2: Formulário.**
  - As escolhas de tipo mostram o campo de arquivo ou o de link.
  - "Preencher com o Aula Assistente" chama `sugerir` e marca os campos preenchidos com a etiqueta "sugerido", que some ao editar.
  - Um erro do assistente mostra "Não foi possível gerar sugestões agora; preencha os campos." e não bloqueia a publicação.
  - A resposta 401 mostra "Sessão expirada, entre de novo", com um link para abrir a entrada em nova aba, e mantém os campos.
  - "Apagar" usa `confirm` com o texto da spec.
- [ ] **Step 3: Teste no navegador (8081).**
  - Crie uma conta de teste com `tools/professor-senha.php` usando uma senha aleatória gerada no terminal, que não é mostrada. Use-a pelo campo de senha e apague a conta no fim.
  - Envie um PDF pequeno, um MP4 curto e um MP3 gerados para o teste, e um link do YouTube; confira as capas.
  - Use as sugestões e publique.
  - Edite, oculte, mostre e apague.
  - Simule a sessão expirada com o cookie apagado.
  - Confira o painel no tema escuro e em 375 px de largura.

### Task 6: Login no menu, cartões na página de Materiais e documento com vídeo e áudio

**Files:**
- Create: `$D\js\materiais-professor.js`
- Modify:
  - `$D\js\navigation.js`;
  - `$D\js\materiais.js` (o filtro consulta `[data-disc]` no clique);
  - `$D\materiais\index.html` (script novo, `defer`, depois de `materiais.js`);
  - `$D\materiais\documento\index.php`;
  - `$D\css\materiais.css`;
  - os `?v=` dos arquivos alterados nas páginas que os carregam.
- Test: `$D\tests\check-professor.php` (documento) e navegador

**Interfaces:**
- Consumes: `materiais/documento/professor.json`, da tarefa 3.
- Produces:
  - `window.AulaCartao.montar(entrada): HTMLElement`, um `a.mat-card.mat-doc-card` com a mesma estrutura dos cartões de `materiais/index.html` e a marca `span.mat-novo` "Novo" nos primeiros 30 dias depois de `criado_em`.
  - **Inserção:**
    - para cada `secao`, o script cria no fim da `section#<secao>` um `h3.mat-subtitle` "Enviados pelo professor" e um `div.mat-grid`;
    - na seção `notas`, há um par por disciplina, com o `data-disc` dela nos dois elementos;
    - entradas `oculto` são ignoradas.
  - **Item Login em `navigation.js`:** `<a href="/professor/">Login</a>` com a mesma classe dos links irmãos, inserido depois do link de "Contato" em `#home-navigation`; se ele já existir, não é duplicado.

- [ ] **Step 1: Testes do documento**, pelo servidor de teste, com um `professor.json` de exemplo:
  - `documento/?id=<id de vídeo mp4>` contém `<video controls` com `src` em `../enviados/`;
  - mp3 → `<audio controls`;
  - link → `<iframe` com `youtube-nocookie.com/embed/`;
  - uma entrada oculta → 404;
  - uma entrada com id igual a um de `materiais.json` não substitui o original;
  - um título com `<script>` sai escapado.
- [ ] **Step 2:** Rode o teste e confirme as falhas.
- [ ] **Step 3: Altere `documento/index.php`.**
  - Junte os catálogos com `$catalogo += $professor`, sem trocar ids existentes, filtrando as entradas ocultas.
  - Inclua os ramos `video`, `audio` e `link`, com texto alternativo e o título no `title` do iframe.
- [ ] **Step 4:** Rode o teste. Esperado: `ok`.
- [ ] **Step 5: Navegador (8081).**
  - O item Login aparece em 5 páginas variadas (início, uma atividade, Materiais, Sobre e um documento), no computador e em 375 px, e leva a `/professor/`.
  - Um cartão publicado na tarefa 5 aparece na seção certa, e o filtro Cálculo II/III o esconde e mostra.
  - Sem `professor.json`, a página não mostra erro no console.
  - O documento toca vídeo e áudio.

### Task 7: Levar ao repositório e documentar

**Files:**
- Copy to the repository: tudo o que as tarefas 1 a 6 criaram e alteraram, além da página de cartões que o repositório ainda não tem: `materiais/index.html`, `materiais/documento/`, `materiais/capas/`, os PDFs que os cartões citam e `css/materiais.css`.
- Modify:
  - `tools/router.php`, com as mesmas regras da tarefa 1;
  - `.gitignore`: `professor/config.local.php`, `professor/dados/`, `materiais/enviados/*` (mantendo `materiais/enviados/.htaccess`) e `materiais/documento/professor.json`.
- Create: `docs/area-do-professor.md`.

- [ ] **Step 1: Copiar com cuidado.**
  - Antes, rode `git status --short` e compare cada arquivo do repositório com o do 8081.
  - Quando o repositório tiver uma alteração que o 8081 não tem, junte as duas em vez de sobrescrever.
  - Liste o que foi copiado.
- [ ] **Step 2:** No repositório, rode `& $php tests\check-professor.php` e os testes que já existem (`tests/check-assistente.php`, `tests/check-assistente-anexos.php`, `tests/*.cjs`). Esperado: tudo `ok`.
- [ ] **Step 3: `git check-ignore` confirma que ficam fora do git:**
  - `professor/config.local.php`;
  - `professor/dados/x`;
  - `materiais/enviados/x/arquivo.pdf`;
  - `materiais/documento/professor.json`.
- [ ] **Step 4: `docs/area-do-professor.md`**, com:
  - como criar e trocar a conta (`php tools/professor-senha.php hector "Prof. Hector …"`, rodado pelo Luiz);
  - os limites e onde mudá-los;
  - o que o servidor real precisa: PHP com curl, escrita em `professor/dados/`, `materiais/enviados/` e `materiais/documento/`, e Apache respeitando `.htaccess`;
  - como fazer backup das três pastas fora do git;
  - os próximos passos: transcrição e indexação dos envios no Aula Assistente.

  Acrescente uma linha no `CLAUDE.md` apontando para esse arquivo.
