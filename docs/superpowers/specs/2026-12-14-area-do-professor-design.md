# Área do professor: login de administrador e envio de materiais

Data: 14/12/2026. Pedido do Luiz, discutido nesta conversa; aguarda aprovação.

## Intenção

O professor Hector precisa publicar materiais (slides, vídeos e áudios) na página de Materiais sem depender do Luiz nem de alguém editando código. Cada envio vira um cartão igual aos que já existem: capa, disciplina, tipo, título, autor e um texto curto. O professor pode escrever os campos ou pedir ao Aula Assistente que os preencha a partir do conteúdo do arquivo e do que o assistente já conhece dos materiais. Antes de publicar, o professor revisa tudo.

## Objetivos

- Aba **Login** no menu do topo de todas as páginas, que leva à página de entrada.
- Entrada com usuário e senha, **só para administradores** por enquanto. Não existe cadastro nem conta de aluno.
- Envio de:
  - PDF (slides, listas, provas);
  - link de vídeo (YouTube, Google Drive, Vimeo);
  - MP4 e MP3 gravados.
- Botão "Preencher com o Aula Assistente": sugere título, autor, disciplina, tipo, resumo e tópicos, e o professor edita.
- Cartões publicados aparecem na disciplina certa da página de Materiais, com o mesmo visual dos atuais, e abrem na página de documento, que passa a tocar vídeo e áudio.
- O professor edita, oculta e apaga só o que ele mesmo enviou.

## Fora do escopo

- Contas de alunos ou de outros perfis.
- Editar os 46 cartões que já existem no HTML.
- Transcrever áudio e vídeo. Fica como próximo passo.
- Incluir os materiais enviados na busca do Aula Assistente. Fica como próximo passo, pela rotina de transcrição e indexação que já existe.

## O que não pode acontecer

- Alguém sem login conseguir enviar, editar ou apagar.
- Um arquivo enviado ser executado no servidor, por exemplo um `.php` disfarçado.
- A senha aparecer em texto puro em arquivo, log ou conversa. O Luiz define a senha ele mesmo. Nenhum agente digita nem vê a senha.
- Uma atualização do site pelo git apagar o que o professor publicou.
- Os cartões e o filtro atuais da página de Materiais quebrarem.
- Mexer nos arquivos do Aula Assistente que estão com o Codex (`assistente/*.php`, `js/assistente.js`, materiais e testes do assistente).

## Restrições conhecidas

- O servidor real roda PHP e pode gravar arquivos (resposta do Luiz).
- No PHP local, `upload_max_filesize` é 2M e `post_max_size` é 8M. Os limites do servidor real são desconhecidos. Por isso o envio é feito em partes de 1 MB, para não depender desses limites.
- O PHP local não tem as extensões `gd` nem `fileinfo`. Por isso as capas são geradas no navegador, e o servidor confere o tipo do arquivo pelos primeiros bytes.
- O site não tem pdf.js. Uma cópia local será adicionada em `js/vendor/pdfjs/` (licença Apache 2.0), baixada da versão oficial no GitHub da Mozilla. O download será feito só com o OK do Luiz.
- O servidor PHP embutido ignora `.htaccess`. Por isso as pastas privadas também são bloqueadas nos roteadores `tools/router.php` e `work/preview-router.php`.
- A página de cartões (`materiais/index.html` em cartões, `materiais/documento/`, `materiais/capas/`) existe só na cópia do 8081. O repositório ainda tem a versão antiga, em lista.

## Abordagens consideradas

- **A. Cartões do professor num catálogo à parte (escolhida pelo Luiz).** Os 46 cartões continuam no HTML. Os envios ficam em `materiais/documento/professor.json`, e a página de Materiais insere esses cartões na seção da disciplina. O risco é baixo e os cartões dos outros professores ficam protegidos; os antigos continuam editáveis só no código.
- B. Passar todos os cartões para o catálogo. Seria um lugar só para tudo, mas mexe na página inteira e dá ao Hector poder sobre materiais de outros professores.
- C. Página de Materiais montada pelo PHP. Só compensaria se a indexação dos cartões novos no Google fosse prioridade.

## Desenho

### Menu e login

- `js/navigation.js` acrescenta um item **Login** ao menu `#home-navigation`, depois de "Contato". O script já é carregado pelas 115 páginas que têm o menu. O item aponta para `/professor/`.
- No celular, o item aparece no menu recolhido, como os outros.
- `/professor/` sem sessão mostra o formulário de entrada (usuário e senha). Com sessão, mostra o painel.
- Contas ficam em `professor/config.local.php`, fora do git:

  ```php
  return ['contas' => ['hector' => ['nome' => 'Prof. Hector …', 'papel' => 'admin', 'hash' => '…']]];
  ```

  Só o papel `admin` entra. Pode haver mais de uma conta admin (por exemplo, uma do Luiz); todas veem o painel, mas cada uma só altera o que enviou.
- `tools/professor-senha.php <usuario> "<nome>"` pede a senha no terminal, com confirmação, e grava só o hash (`password_hash`, padrão do PHP). É o Luiz quem roda e digita.
- **Sessão:**
  - cookie `HttpOnly` e `SameSite=Strict`, e `Secure` quando o site estiver em HTTPS;
  - `session_regenerate_id` ao entrar;
  - expira após 2 h sem uso;
  - botão "Sair".
- **Proteção:**
  - o formulário de entrada, todo envio e toda alteração exigem um token CSRF da sessão;
  - após 5 tentativas erradas em 15 minutos, o mesmo IP fica bloqueado por 15 minutos, com o registro em `professor/dados/`;
  - a mensagem de erro não diz se o usuário existe.

### Painel do professor

Lista dos materiais da conta, com capa, título, disciplina, tipo e estado (publicado ou oculto), e as ações Editar, Ocultar/Mostrar e Apagar. O botão "Novo material" abre o formulário:

```
┌ Novo material ─────────────────────────────────────────────┐
│ O que você vai enviar?  (•) PDF  ( ) Link de vídeo         │
│                         ( ) Vídeo MP4  ( ) Áudio MP3       │
│ [ Escolher arquivo ]  slides-integral-dupla.pdf  12,4 MB    │
│ ▓▓▓▓▓▓▓▓▓▓░░░░ 70% enviado                                  │
│                                                             │
│ [ Preencher com o Aula Assistente ]                         │
│ Disciplina [Cálculo III ▾]   Tipo [Slides ▾]                │
│ Título     [______________________________]                 │
│ Autor      [Prof. Hector … (ECT/UFRN)_____]                 │
│ Resumo     [______________________________]                 │
│ Tópicos    [tag] [tag] [+]                                  │
│ Capa       [miniatura]  [Trocar capa]                       │
│                                                             │
│ [ Pré-visualizar cartão ]   [ Publicar ]                    │
└─────────────────────────────────────────────────────────────┘
```

- **Disciplinas:** as mesmas da página: Cálculo I, Cálculo II, Cálculo III, EDT e Álgebra Linear. Cada uma corresponde a uma seção (`secao`) e a um `data-disc` do filtro.
- **Tipos:** Slides, Lista, Prova, Notas de aula, Vídeo e Áudio.
- **Pré-visualizar** mostra o cartão como vai aparecer na página.

### Envio de arquivos

- **Partes:** o navegador envia o arquivo em partes de 1 MB para `professor/api.php?acao=parte`. O servidor junta as partes em `professor/dados/tmp/` e só no fim move o arquivo para a pasta pública.
- **Tipos aceitos:** só `.pdf`, `.mp4` e `.mp3`.
  - O servidor confere os primeiros bytes: `%PDF` no PDF, `ftyp` nos bytes 4 a 7 do MP4, e `ID3` ou o sincronismo de quadro `0xFFE` no MP3.
  - Qualquer outro tipo é recusado.
  - Cada envio em partes tem um id ligado à sessão; partes órfãs com mais de 24 h são apagadas na próxima chamada à API.
- **Limites,** configuráveis em `professor/config.php`: PDF até 100 MB, MP4 até 1 GB, MP3 até 200 MB, e um teto total da pasta, de 10 GB por padrão.
- **Destino:** `materiais/enviados/<id>/arquivo.<ext>`, com nome gerado pelo servidor. O `<id>` é o título em minúsculas sem acentos, com sufixo numérico se já existir.
- **Pasta `materiais/enviados/`:** fica fora do git. Ela recebe um `.htaccess` que desliga a execução de PHP e serve os arquivos como download estático, e os roteadores recusam `.php` nela.
- **Capas:** saem do navegador como JPEG de 640×400, salvas em `materiais/enviados/<id>/capa.jpg`.
  - **PDF:** primeira página, com pdf.js.
  - **MP4:** quadro em 1 s ou em 10% da duração, via `<video>` e `<canvas>`.
  - **MP3:** um cartão gerado com um ícone de áudio e o título.
  - **Link:** a miniatura do serviço, baixada uma vez pelo servidor (YouTube: `img.youtube.com/vi/<id>/hqdefault.jpg`). Se não houver, entra uma capa gerada.
  - O professor pode trocar a capa por um JPG ou PNG.
- **Links aceitos:**
  - YouTube (`youtube.com/watch?v=`, `youtu.be/`), Google Drive (`/file/d/<id>/`) e Vimeo (`vimeo.com/<número>`);
  - o servidor extrai o id e guarda só o endereço de incorporação montado por ele (`youtube-nocookie.com/embed/<id>`, `drive.google.com/file/d/<id>/preview`, `player.vimeo.com/video/<id>`);
  - nenhum `<iframe>` vem de endereço livre.

### Preencher com o Aula Assistente

- `professor/api.php?acao=sugerir`, só com sessão, monta o pedido ao modelo usando, sem alterar, as funções de `assistente/lib.php` (`assistente_config`, `assistente_chat`, `assistente_buscar`).
- **O que o modelo recebe:**
  - **PDF:** o texto das 5 primeiras páginas (pdf.js `getTextContent`) e imagens JPEG das 3 primeiras, para fórmulas e slides desenhados;
  - **link:** título e autor do vídeo, obtidos pelo servidor via oEmbed do YouTube ou do Vimeo, mais o que o professor tiver escrito;
  - **MP4 e MP3:** o nome do arquivo e uma frase do professor, que o formulário pede ("Do que trata?");
  - **contexto do site:** os 3 itens mais próximos de `assistente_buscar('site', <texto extraído>)`, para alinhar a disciplina e os tópicos, e a lista das atividades do site, para sugerir "relacionados".
- **O que ele devolve:** um JSON com `disciplina`, `tipo`, `titulo`, `autor`, `resumo` (até 300 caracteres) e `topicos` (3 a 6). Também pode sugerir `relacionados` (atividades existentes), que o professor confere.
- O formulário recebe as sugestões nos campos, marcadas como "sugerido". Nada é publicado sem o clique em "Publicar".
- Se o assistente falhar ou não houver chave, o formulário avisa e segue para o preenchimento manual.
- O campo Autor vem preenchido com o nome da conta, se o assistente não achar outro.

### Catálogo e páginas públicas

- `materiais/documento/professor.json` fica fora do git, criado no primeiro envio. Cada entrada segue o formato de `materiais.json` (`id`, `titulo`, `disciplina`, `tipo`, `autor`, `resumo`, `metadados`, `topicos`, `relacionados`, `secao`, `arquivos`) e acrescenta:
  - `conta`, `oculto`, `criado_em` e `capa`;
  - em `arquivos`: `formato` `pdf`, `video`, `audio` ou `link` e, para link, `incorporar`.
- A gravação é atômica: arquivo temporário + `rename`, com trava (`flock`).
- **Página de documento (`materiais/documento/index.php`):**
  - junta `materiais.json` com `professor.json`, sem sobrescrever ids existentes;
  - ignora entradas ocultas;
  - passa a mostrar `<video controls>` para MP4, `<audio controls>` para MP3 e `<iframe>` com o endereço de incorporação para link, além do PDF que já mostra.
- **Página de Materiais:**
  - um script novo (`js/materiais-professor.js`) lê `professor.json` e insere os cartões no fim da grade da `secao` certa, com a mesma marcação `mat-card mat-doc-card` e o `data-disc` da disciplina;
  - os novos cartões levam uma marca discreta "Novo" nos primeiros 30 dias;
  - o filtro de `js/materiais.js` passa a consultar os alvos no clique, em vez de guardá-los no carregamento, para enxergar os cartões inseridos;
  - sem JavaScript, a página continua com os 46 cartões atuais.

### Apagar e ocultar

- **Ocultar** marca `oculto: true`: o cartão some da página e o endereço do documento dá 404.
- **Apagar** pede confirmação ("O arquivo será removido do servidor e não poderá ser recuperado") e remove a entrada e a pasta `materiais/enviados/<id>/`.
- Toda ação grava uma linha em `professor/dados/registro.log` com data, conta, ação e id.

## Arquivos

| Novo | Alterado |
|---|---|
| `professor/index.php`, `professor/api.php`, `professor/config.php`, `professor/lib.php` | `js/navigation.js` (item Login) |
| `professor/config.local.php` (gerado, fora do git), `professor/dados/` (fora do git, com `.htaccess` negando acesso) | `js/materiais.js` (filtro) |
| `js/professor.js`, `css/professor.css`, `js/materiais-professor.js` | `materiais/index.html` (inclui o script novo) |
| `js/vendor/pdfjs/` | `materiais/documento/index.php` (junta catálogos, vídeo, áudio e link) |
| `tools/professor-senha.php` | `css/materiais.css` (marca "Novo", leitores de vídeo e áudio) |
| `materiais/enviados/.htaccess` | `.gitignore`, `tools/router.php`, `work/preview-router.php` (pastas privadas) |
| `tests/check-professor.php` | `docs/` (documentação da área) |

## Testes

- **`tests/check-professor.php`:**
  - página de entrada sem sessão;
  - senha errada, sem revelar se o usuário existe;
  - bloqueio após 5 tentativas;
  - API recusa sem sessão e sem token CSRF;
  - montagem das partes;
  - recusa de `.php` renomeado para `.pdf` e de tipo errado;
  - conversão de links do YouTube, Drive e Vimeo, e recusa de outros hosts;
  - gravação atômica do catálogo;
  - conta A não edita o material da conta B;
  - ocultar e apagar;
  - o documento junta os catálogos e mostra vídeo, áudio e link.
- **Navegador (8081):**
  - entrar com uma conta de teste criada só para o teste e apagada depois;
  - enviar um PDF pequeno, um MP4 curto, um MP3 e um link do YouTube;
  - usar "Preencher com o Aula Assistente";
  - publicar e ver o cartão na disciplina, com o filtro funcionando;
  - abrir o documento e tocar o vídeo e o áudio;
  - ocultar, apagar e sair;
  - conferir o item Login no menu de várias páginas, inclusive no celular.
- Os testes atuais do site continuam passando.

## Onde construir

Primeiro na cópia do 8081, que tem a página de cartões e é onde o Luiz testa. Depois, levar ao repositório os arquivos novos e a página de cartões, que o repositório ainda não tem, conferindo `git status` para não misturar com o trabalho de outras sessões. Nada é commitado sem o Luiz pedir.

## Decisões que ficam com o construtor

- Textos de interface e mensagens de erro, no tom do site.
- Detalhes de layout do painel, seguindo `css/materiais.css` e o tema escuro.
- O nome exato do item de menu no celular e a ordem dos campos do formulário.

## Pendências para o Luiz

- O nome completo e o usuário do professor Hector para a conta. A senha, ele mesmo define com o comando.
- Se o Luiz também terá uma conta admin.
- OK para baixar a cópia local do pdf.js (versão oficial da Mozilla, cerca de 1 MB).
- Os limites reais de envio e o espaço no servidor real, se forem menores que os limites padrão acima.
