# Progresso do aluno, modo projetor e uso do site

Feitos pelo Claude Code em 14/12/2026, a pedido do Luiz (sugestões 2, 3 e 6). Testados no 8081.

## Progresso do aluno (sem login)

O progresso fica só no navegador do aluno (`localStorage`). Nada vai para o servidor.

- **Chaves:**
  - `aula-visitada:<atividade>` = `'1'`;
  - `aula-recentes` = lista JSON `[{slug, titulo, em}]`, da mais recente para a mais antiga, até 8 itens;
  - `aula-melhor-nota:<atividade>` = nota de 0 a 100 do quiz (essa já existia).
- **Quem grava:**
  - `js/activity-extras.js` (`registrarVisita`) grava as visitas ao abrir uma atividade;
  - `js/quiz-page.js` grava a nota.
- **Na atividade:** a trilha mostra "Você já abriu X de N", e os links Anterior e Próxima ganham um ✓ quando a atividade já foi aberta.
- **Na página inicial:** `js/progresso-inicio.js`, carregado pelo `index.php`, mostra em letra pequena, acima da busca:
  - uma linha discreta "↻ Continuar:" com as 3 últimas atividades;
  - "X de N atividades abertas";
  - um "×" para apagar o progresso (pede confirmação).

  Os cartões já abertos ganham um ✓ pequeno no canto. A nota do quiz aparece ao passar o mouse. A primeira versão, uma caixa grande com barras, foi trocada por essa linha porque o Luiz a achou chamativa demais: **mantenha discreto**.

## Modo projetor

`js/modo-projetor.js`, carregado pelo `activity-extras.js`, põe o botão **Modo projetor** na barra de cada gráfico, ao lado de "Tela cheia". Ao ligar:

- abre a tela cheia que já existe, com o gráfico e a gaveta de parâmetros;
- aumenta só a letra dos controles (18 px nos campos e 16 px nos rótulos e botões da barra). Os textos ficam no tamanho normal. A primeira versão aumentava tudo e espremia o gráfico na integral dupla, e o Luiz achou desproporcional;
- esconde a dica da barra e as explicações longas (parágrafos com mais de 120 caracteres, sem controles, dentro do painel);
- quando o painel tem blocos de informação além do gráfico, como a fórmula e o valor da integral, passa o painel para uma grade (classe `projetor-grade`): a barra fica em cima, o gráfico ocupa a altura que sobra e os blocos ficam lado a lado embaixo, com até 3 colunas e até 28 % da altura. Sem blocos, a "Tela cheia" original fica como está, porque alguns gráficos mantêm proporção fixa. Foi conferido que nenhum gráfico passa da tela em integral-dupla, integral-tripla, calc1-derivada, riemann-3d, cicloides, edt-laplace, stokes e campo-vetorial;
- engrossa os traços (×1,8) e aumenta os textos (×1,35) dos gráficos 2D. Para isso, troca temporariamente `lineWidth` e `font` do `CanvasRenderingContext2D`, sem mexer na AulaGraph; ao sair, as propriedades originais voltam;
- se o navegador não responder ao pedido de tela cheia em 1,5 s (acontece no navegador embutido do app), usa o modo ampliado da própria página (`local-graph-expanded`);
- sai com Esc, com o mesmo botão ou junto com a tela cheia;
- também funciona nos painéis `.nivel-lab`, onde o botão fica ao lado de `[data-tela-cheia]`. Esses painéis estão em Curvas de nível, Superfícies de nível, Derivadas parciais e Teorema da Divergência. Neles, os controles ficam em cima e o gráfico ocupa a altura que sobra. Em Curvas e Superfícies de nível, o 3D e o corte 2D ficam lado a lado. Quando o navegador não abre a tela cheia, o modo ampliado usa `nivel-tela-cheia`, a classe que essas páginas já têm, e o próprio projetor a retira ao sair. Até 14/12, essas páginas só tinham o botão solto, perto do título;
- enquanto está ligado, esconde o botão "Tela cheia", para que os dois não fiquem ativos ao mesmo tempo. Se a tela cheia comum já estava aberta, o projetor se soma a ela, e "Sair do modo projetor" volta para a tela cheia comum.

Gráficos 3D (WebGL) ficam com a espessura normal. As 56 atividades com `activity-extras.js` ganharam o botão. Também foram conferidas atividades com dois gráficos, 3D e sem `canvas`.

## Uso do site (painel do professor)

- **`api/uso.php`:** recebe POST JSON da mesma origem, com até 1 KB. Aceita dois eventos:
  - `{"tipo":"abertura","atividade":…}`: o navegador manda uma vez por atividade e por sessão da aba (`sessionStorage`), e não manda nas páginas `index-original.html`;
  - `{"tipo":"quiz","atividade":…,"questao":"f:…|l:…","acertou":bool,"texto":…,"resposta":…}`: só a primeira conferência de cada questão na rodada, e só questões com identificador estável (as geradas na hora não entram).

  A atividade precisa ser uma pasta com `index.html` de `body.activity-page`. O texto da questão é limpo de marcação e cortado em 160 caracteres. O contador guarda até 3.000 questões e 120 dias por atividade. As respostas **erradas** são somadas por valor (até 30 valores diferentes por questão, 120 caracteres cada), sem dizer quem respondeu; `/professor/uso.php` mostra as 5 mais comuns em cada questão e a resposta certa (campo `correta`). As questões geradas com números sorteados chegam pelo modelo (`g:` + assinatura do gerador) e contam só acerto e erro, com o primeiro enunciado como exemplo. A mensagem de resposta errada no quiz é "Errado." (antes era "Ainda não.").
- **Privacidade:** guarda só números somados em `professor/dados/uso.json`, que fica fora do git e o roteador e o `.htaccess` não servem. Não guarda IP, cookie, sessão nem identificador de aluno.
- **`professor/uso.php`:** só abre com o professor logado; sem login, leva ao login. Mostra:
  - as atividades mais abertas (últimos 30 dias, 7 dias e total);
  - as questões com maior percentual de primeiras respostas erradas (pelo menos 3 respostas, até 20 questões).
- **Visual:** `css/uso.css`, com tema escuro.
- **Roteador:** `tools/router.php` passou a aceitar POST em `/api/uso.php`.
- **Testes:** `php tests/check-uso.php`, com 18 verificações. O teste sobe um servidor temporário com `AULA_USO_ARQUIVO` apontando para uma pasta temporária.

### Pendente

- **Link no painel:** feito em 14/12, junto com o login do aluno. O painel tem os links "Turmas e progresso dos alunos" e "Uso do site" (`docs/login-aluno.md`).
- **Progresso do aluno:** a seção "Progresso do aluno (sem login)" acima é histórica. Hoje o progresso vem da conta do aluno (`docs/login-aluno.md`).
- **Abuso:** qualquer pessoa pode mandar eventos falsos e inflar a contagem, porque não há login de aluno. Os números servem como tendência, não como medida exata. Se virar problema, dá para pôr um limite por minuto.
- **Servidor real:** confira se `professor/dados/` aceita escrita pelo PHP. O contador cria `uso.json` e `uso.json.lock`.
