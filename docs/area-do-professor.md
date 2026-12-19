# Área do professor

Aba **Login** no menu de todas as páginas, que leva a `/professor/`. Só contas de administrador entram; não há cadastro nem conta de aluno. No painel, o professor envia PDF, link de vídeo (YouTube, Google Drive, Vimeo), MP4 ou MP3. Cada envio vira um cartão na página de Materiais, na disciplina escolhida, e abre em `materiais/documento/?id=…`, que mostra o PDF, toca o vídeo ou o áudio, ou incorpora o link.

O botão **Preencher com o Aula Assistente** lê as primeiras páginas do PDF (texto e imagens) ou a descrição do vídeo e sugere disciplina, tipo, título, autor, resumo, tópicos e atividades relacionadas. O professor confere tudo antes de publicar. Cada professor edita, oculta e apaga só o que ele mesmo enviou.

## Materiais que já estavam no site

Abaixo de "Publicados por você", o painel lista em **Materiais do site** os 43 cartões de `materiais/documento/materiais.json`, agrupados como na página de Materiais e com busca. Qualquer conta de administrador pode:

- **Editar** permite mudar disciplina, seção, tipo, título, autor, resumo, tópicos (até 8), atividades relacionadas e capa. O Aula Assistente usa o PDF original.
- **Ocultar ou mostrar:** o cartão some da página e o documento passa a dar 404.
- **Restaurar original:** apaga as edições e a capa nova, e volta ao cartão de antes.

As edições ficam em `professor/dados/ajustes.json`. A página do documento aplica os ajustes no servidor e `js/materiais-professor.js` atualiza os cartões em Materiais. Os cartões estáticos do Livro, das resoluções e dos PDFs de Álgebra Linear acompanham a visibilidade da seção e da disciplina. A edição individual usa o catálogo `materiais.json`.

Desenho: `docs/superpowers/specs/2026-12-14-area-do-professor-design.md`. Plano: `docs/superpowers/plans/2026-12-14-area-do-professor.md`.

## Contas

A senha nunca fica em texto. Quem cria a conta roda o comando num terminal, na pasta do site, e digita a senha (ela não aparece na tela):

```
php tools/professor-senha.php hector "Prof. Hector L. Carrion Salazar (ECT/UFRN)"
```

- O nome entre aspas aparece como autor padrão dos materiais.
- Rodar de novo com o mesmo usuário troca a senha. A senha precisa de pelo menos 10 caracteres.
- Para remover uma conta: `php tools/professor-senha.php --remover hector`.
- O comando grava só o hash em `professor/config.local.php`, que fica fora do git.

## Segurança

- **Sessão:** cookie `aula_prof` restrito a `/professor/`, `HttpOnly` e `SameSite=Strict`, e também `Secure` em HTTPS. Expira após 2 h sem uso.
- **Login no menu:** com alguém logado, o link do menu vira **Painel**. Para isso a área do professor grava um segundo cookie, `aula_prof_logado=1`, que vale no site todo (`path=/`), é lido pelo `js/navigation.js` e não guarda segredo nem dá acesso, porque o acesso continua sendo só o da sessão `aula_prof`. Ele vence junto com a sessão (2 h sem uso, renovado a cada uso do painel) e é apagado no Sair. Se a sessão acabar sem passar pelo painel, o menu pode mostrar "Painel" até esse prazo acabar, e o link leva à tela de Login.
- **Formulários:** a entrada e todas as ações exigem um token CSRF.
- **Tentativas erradas:** 5 erros em 15 minutos bloqueiam o IP por 15 minutos. A mensagem de erro não diz se o usuário existe.
- **Arquivos enviados:** o servidor confere o tipo pelos primeiros bytes (`%PDF`, `ftyp`, `ID3` ou o sincronismo do MP3) e grava com nome próprio. Os nomes enviados nunca são usados nos caminhos.
- **`.htaccess` e roteadores:** `materiais/enviados/.htaccess` desliga o PHP e `professor/dados/.htaccess` nega todo acesso. Os roteadores locais (`tools/router.php` e o do 8081) repetem essas regras, porque o servidor embutido do PHP ignora `.htaccess`.
- **Links de vídeo:** só YouTube (`youtube-nocookie.com`), Google Drive e Vimeo viram vídeo incorporado. O endereço é montado pelo servidor e conferido de novo ao mostrar.
- **Página pública:** lê `materiais/documento/professor.php`, que não mostra as contas nem os materiais ocultos.
- **Registro:** cada ação grava uma linha em `professor/dados/registro.log` (data, conta, ação, id).

## Limites

Os limites ficam em `professor/config.php`:

- PDF até 100 MB, MP4 até 1 GB e MP3 até 200 MB;
- até 10 GB no total em `materiais/enviados/`;
- envio em partes de 1 MB, então basta `post_max_size` de 2 MB no servidor;
- sessão de 2 h e marca "Novo" por 30 dias.

## Onde ficam os dados (fora do git; faça backup)

| Caminho | Conteúdo |
|---|---|
| `professor/config.local.php` | Contas: nome, papel e hash da senha |
| `professor/dados/catalogo.json` | Catálogo dos materiais enviados, com a conta de cada um |
| `professor/dados/ajustes.json` | Edições nos materiais do site (por id), com a conta e a data |
| `professor/dados/secoes.json` | Disciplinas (com a cor das capas do Aula Assistente), seções, ordem e visibilidade |
| `materiais/enviados/_site/<id>.<ext>` | Capas novas dos materiais do site |
| `professor/dados/` (resto) | Sessões, bloqueios, registro e envios em andamento (apagados após 24 h) |
| `materiais/enviados/<id>/` | Arquivo (`arquivo.pdf`, `.mp4` ou `.mp3`) e capa de cada material |

Um `git pull` não apaga essas pastas. Uma cópia do site por cima, em vez de `git pull`, precisa preservá-las.

## O que o servidor real precisa

- **PHP 8.1 ou mais novo**, com sessões. O site usa `match`, `never` e `str_starts_with`. Não precisa de `gd`, `fileinfo` nem `mbstring`.
- **`allow_url_fopen` ligado:** para o Aula Assistente e para buscar título e miniatura de links do YouTube e do Vimeo.
- **Capa por link** usa o PHP CLI, `proc_open`, streams HTTP e OpenSSL para HTTPS. O processo auxiliar impõe o prazo total, inclusive durante a resolução DNS. No servidor web, o executável `php` deve estar no PATH do processo.
- **Permissão de escrita** em `professor/` (para `config.local.php` e `dados/`) e em `materiais/enviados/`.
- **Apache respeitando `.htaccess`** (`AllowOverride`). Em nginx, é preciso repetir as regras: negar `/professor/dados/`, `lib.php`, `config*.php` e `sugerir.php`, e não executar PHP em `/materiais/enviados/`.
- **HTTPS** no site publicado, para o cookie da sessão sair com `Secure`.
- **Bibliotecas incluídas:** o painel usa o pdf.js 6.5.438 da Mozilla (licença Apache 2.0), em `js/vendor/pdfjs/`, para gerar capas e ler o texto dos PDFs no navegador.

## Testes

```
php tests/check-professor.php
```

O teste roda numa pasta temporária e num servidor próprio na porta 8093, sem tocar as contas nem os materiais reais. Ele cobre:

- tipos de arquivo, links de vídeo e ids;
- senha, bloqueio, sessão, expiração e CSRF;
- envio em partes, com parte repetida e envio abandonado;
- botão × do arquivo (ação `descartar`): apaga na hora o envio temporário da própria conta. Também é usado ao trocar de arquivo, ao mudar o tipo de envio e em "Cancelar", para o arquivo anterior não ficar 24 h no servidor;
- publicação, edição, ocultar e apagar, cada conta mexendo só no que é seu;
- catálogo gravado por 20 processos ao mesmo tempo;
- a página do documento (PDF, vídeo, áudio, link, oculto e id repetido) e o catálogo público.

## Estado em 14/12/2026

- **Prévia 8081:** pronta e testada no navegador. O teste cobriu PDF com capa e sugestões do assistente, MP4, MP3, link do YouTube, editar, ocultar, apagar, sessão expirada, tema escuro e celular. Depois vieram os materiais do site: lista, busca, edição com o assistente, cartão e documento atualizados, ocultar e restaurar. Todos os materiais e edições de teste foram apagados.
- **Conta provisória:** existe no 8081 a conta `aulainterativa`, pedida pelo Luiz para testar, com senha fraca. Antes de publicar, troque a senha (rodando o comando de novo) ou remova a conta, e crie a do professor Hector.
- **Repositório:** recebeu os arquivos novos e os acréscimos em `js/navigation.js`, `js/materiais.js`, `css/materiais.css`, `tools/router.php` e `.gitignore`. Também recebeu `css/artigos.css` e a página de Materiais em cartões (`materiais/index.html`), com a página do documento, as capas, os 23 PDFs que faltavam e o guia de EDT (`materiais/edt/`).
- **Diferenças da página de Materiais do repositório em relação à do 8081:**
  - mantém a seção "Livro" (Cálculo III), que só o repositório tinha;
  - usa o menu de cima simples do repositório, porque o menu agrupado do 8081 depende de um `css/home.css` que também muda a página inicial;
  - não tem o link "Listas resolvidas", porque a página `listas/` ainda não está no repositório.
- **Cache do menu:** no 8081, as 115 páginas pedem `navigation.js?v=20261214-login`. No repositório, 40 páginas ainda pedem `?v=20261204-aba` e 69 não pedem versão. Ao publicar, convém trocar a versão, para os navegadores buscarem o menu novo com o Login.

## Página inicial por categorias (19/12/2026)

O Luiz achou a página inicial do painel cheia demais. Ela foi reorganizada, e todas as funções continuam lá.

- **Topo:** o título passou a ser "Painel do professor", seguido da saudação e do botão Sair.
- **Três cartões de atalhos**, em `nav.prof-links.prof-categorias` dentro de `professor/index.php`:
  - **Em sala de aula:** Turmas e progresso dos alunos, e Quiz da aula (com tempo).
  - **Materiais:** Publicar material (`#novo`), Publicados por você (`#publicados`), Materiais do site (`#site`), e Disciplinas e seções (`#secoes`).
  - **Acompanhar o site:** Uso do site e Sugestões para o site.
- **Classe `prof-links`:** foi mantida porque o `js/assistente.js` procura ali o link de Sugestões. O link já vem no cartão, então ele não é acrescentado de novo.
- **Área "Materiais":** mostra uma aba de cada vez, entre Publicados por você, Materiais do site e Disciplinas e seções. Antes, as duas listas vinham empilhadas.
  - O formulário de publicar ou editar fica acima das abas.
  - `alternarAba('publicados' | 'site' | 'secoes')` em `js/professor.js` ainda aceita `true`/`false`, como antes.
  - Os atalhos `#…` abrem a aba certa, também com o endereço direto (`/professor/#site`) e com um segundo clique no mesmo atalho.
- **Versões:** `professor.js` e `professor.css` estão em `?v=20261219-categorias`.

## Capa e seções aprovadas pelo Luiz em 14/12/2026

Os dois formulários usam o mesmo controle de capa. A imagem é preparada no navegador e passa a valer ao publicar ou salvar. Em **Materiais do site**, **Voltar à original** restaura apenas a capa. **Restaurar original** na lista restaura o cartão inteiro.

### 1. Escolher a capa como no Google Imagens

O campo "Trocar capa" vira uma caixa única, nos formulários de material novo e de material do site:

```
┌───────────────────────────────────────────────┐
│   [prévia da capa atual]                      │
│   Arraste uma imagem aqui, cole com Ctrl+V    │
│   ou  escolha um arquivo do computador        │
│ ─────────────────── OU ────────────────────── │
│  [ Cole o link de uma imagem          ] [Usar]│
│  ✦ Arte do Aula Assistente · 1ª página do PDF │
│  · Voltar à original                          │
└───────────────────────────────────────────────┘
```

- **✦ Arte do Aula Assistente** (desde 16/12/2026): o assistente lê o PDF inteiro e o navegador desenha uma capa a partir do projeto que ele devolve. Veja `docs/assistente-capa.md`.

- **Arrastar ou escolher arquivo:** o mesmo envio de hoje, dentro da caixa. A caixa muda de cor quando há um arquivo em cima dela.
- **Ctrl+V:** aceita imagem colada (PNG, JPEG ou WebP), como no Aula Assistente (`paste` no painel, `getAsFile`). É o caminho para o Google: no Google Imagens, botão direito, "Copiar imagem", e colar na caixa.
- **Link** solicita o download ao servidor pela ação `capa_link`, protegida por sessão e CSRF.
  - só `http` e `https`, porta padrão;
  - resolver o nome e recusar endereços privados, de loopback, link-local e reservados (IPv4 e IPv6), contra SSRF; conferir de novo a cada redirecionamento, com no máximo 3;
  - tempo limite curto (por exemplo 8 s) e no máximo 5 MB, cortando a leitura nesse ponto;
  - aceitar só JPG, PNG ou WebP pela assinatura dos bytes, não pelo cabeçalho;
  - gravar no mesmo lugar e do mesmo jeito que o envio de arquivo.

  O download conecta ao IP público que passou pela validação e mantém a verificação TLS pelo nome de origem. A suíte `tests/check-professor.php` cobre destinos internos, DNS com respostas mistas, redirecionamentos, tamanho e tipo real por bytes. [Guia de prevenção de SSRF da OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)
- **1ª página do PDF** desenha a primeira página num canvas e usa o resultado como capa.
- **Voltar à original:** só nos materiais do site; equivale a tirar a capa do ajuste.
- Linha curta embaixo da caixa: "Use imagens que você pode publicar."

Pesquisar no Google de dentro do painel fica de fora: o Google não deixa embutir a busca de imagens, e a API de busca é paga e pede chave.

### 2. Disciplina e Seção, as duas editáveis

Cada material tem dois campos.

- **Disciplina:** a matéria (Cálculo I, II e III, EDT, Álgebra Linear, Outros). Serve para filtrar e para o assistente.
- **Seção:** onde o material aparece em Materiais. São os botões do topo da página: Cálculo I; Cálculo II e III: notas e slides; Cálculo II e III: provas; Equações Diferenciais e Transformadas; Seminários; Listas resolvidas; Resoluções do livro; Álgebra Linear; além do Livro, que só o repositório tem.

```
Disciplina  [ Cálculo III           ▾ ]   (última opção: + Nova disciplina…)
Seção       [ Seminários            ▾ ]   (última opção: + Nova seção…)
```

- "+ Nova disciplina…" e "+ Nova seção…" pedem o nome e criam na hora. Uma seção nova ganha um id sem acento (por exemplo `minicursos`) e vira um botão e um bloco no fim da página Materiais, montados por `js/materiais-professor.js`.
- **Aba "Disciplinas e seções" no painel:** renomear, mudar a ordem e esconder. Desde 15/12/2026, a ordem muda arrastando pela alça ⋮⋮ (mouse ou dedo), com animação. Pelo teclado, as setas para cima e para baixo na alça fazem o mesmo, e Esc cancela o arraste. O painel manda `operacao: ordenar` com `posicao` (0 = primeira). A forma antiga, com `direcao` (subir ou descer), continua aceita.
- **Proteções:**
  - não dá para apagar uma seção ou disciplina que ainda tem material;
  - seções vazias não aparecem para os alunos.
- **Seções que já existem:** continuam no HTML com os mesmos ids (`#calculo-1`, `#notas`, `#provas`, `#edt`, `#seminarios`, `#algebra-linear`, `#livro`…), para não quebrar links. O professor pode renomeá-las e reordená-las, mas o id não muda.
- **Dados:** um arquivo novo, `professor/dados/secoes.json`, com escrita atômica e trava, como os outros. Ele guarda a lista de disciplinas e de seções, com nome, ordem e oculto. Os materiais enviados e os ajustes dos materiais do site ganham o campo `secao`. A validação (`prof_validar_campos`) passa a aceitar as disciplinas e seções desse arquivo em vez da lista fixa.
- **Testes:** criar, renomear, reordenar e esconder seção; recusar apagar seção com material; nome vazio ou repetido recusado; HTML no nome escapado na página; material de seção nova aparece no bloco certo.

As seções originais podem ser renomeadas, reordenadas e ocultadas. Seus identificadores continuam reservados para os links existentes. As seções criadas no painel podem ser apagadas depois de mover seus materiais. Os períodos das provas continuam identificados nos cartões já publicados.

A suíte do professor cobre a publicação em seção nova, a proteção de disciplinas e seções com materiais e a restauração da capa preservando os outros ajustes. No Chrome, a conta de teste publicou um cartão de exemplo na seção certa. No painel autenticado do 8081, foram conferidos a capa gerada pela primeira página de um PDF do site, o retorno à capa original e o formulário de material novo em modo escuro a 375 px.

## Próximos passos possíveis

- Transcrever e indexar os materiais enviados no Aula Assistente, pela rotina de `tools/assistente-transcricao.cjs` e `tools/assistente-indexar.php` (está com o Codex).
- Transcrever áudio e vídeo.
- Contas de outros perfis, se um dia houver.
