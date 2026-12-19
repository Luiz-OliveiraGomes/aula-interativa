# Revisão das atividades migradas

Revisão pedida pelo Luiz e pendente no `CLAUDE.md`. Nesta fase só se anota: as correções ficam para depois que o Codex juntar o repositório com o 8081 (`docs/consolidacao/README.md`), para ninguém mexer nos mesmos arquivos ao mesmo tempo.

## 1ª passada: varredura automática (14/12/2026, Claude Code)

Feita no 8082 (repositório) sobre as 44 atividades listadas em `/versao-teste/migracao-aulagraph/`. Cada atividade foi aberta em `/versao-teste/<id>/` e em `index-original.html`, numa janela de 1280 × 900, com 3,5 s para carregar. O Codex estava juntando as cópias nesse momento, então o resultado vale para o estado do repositório naquele dia.

Resultado:

- **Erros:** nenhum erro de JavaScript no console nas 88 aberturas.
- **Gráfico:** 43 atividades mostram o gráfico, e nenhum gráfico 2D ficou em branco. A exceção é LILD, que não tem gráfico de propósito: a atividade é uma matriz e o resultado mostra o posto (veja `docs/aulagraph-migracao.md`).
- **Controles:** a versão nova tem os mesmos campos, controles deslizantes e botões visíveis da original em todas as atividades. Em "Limites e continuidade" a primeira contagem deu 17 contra 15, mas uma segunda abertura deu 15 nas duas, com os mesmos controles: era o momento da contagem, não uma diferença.
- **Links:** todas têm o link "Abrir versão original". O link para o quiz aparece nas atividades de Álgebra Linear e de Cálculo II e III. As de Cálculo I e de EDT não têm quiz na nova; falta conferir se a original tinha.
- **Rolagem para o lado:** nenhuma página rola para o lado na largura de 1280 px.

O que essa passada **não** cobre:

- Nas originais, o GeoGebra desenha dentro do próprio quadro. A contagem compara só os controles da página, não os de dentro do GeoGebra.
- Gráficos 3D (WebGL) não foram checados quanto a ficarem em branco.
- A comparação visual, dos pontos arrastáveis e das legendas fica para a 2ª passada.

## Ajustes pedidos pelo Luiz

- **Estilo das quatro disciplinas (14/12/2026).** A referência foi a atividade Limites e continuidade. As 56 atividades passaram a usar a faixa de título e os painéis com a cor da disciplina, o manual e os atalhos do layout existente. A fonte Cabin é usada nas atividades e nos blocos do catálogo. A atividade original arquivada continua acessível pelo link de migração.

- **Teorema da Divergência (14/12/2026):** os parâmetros ficavam em cima do gráfico, fora do padrão do site. Agora ficam numa coluna à esquerda e o gráfico à direita, em telas a partir de 901 px. Mudanças:
  - **HTML:** `.nivel-lado` envolve os controles;
  - **CSS:** no `<style>` da página;
  - **Script:** `divergencia-aulagraph.js?v=20261214a` põe o editor P, Q, R dentro da coluna.

  No celular, os controles continuam em cima. O modo projetor também mantém os parâmetros ao lado.

  Curvas de nível, Superfícies de nível e Derivadas parciais usam o mesmo `.nivel-lab` com controles em cima. O Luiz pediu para mudar **só** a Divergência.

## Ideias para deixar o site mais bonito (14/12/2026, a decidir com o Luiz)

Olhadas no 8081 em 1440 × 900, no celular (375 px) e no tema escuro. Nada foi mudado ainda.

1. **Tema escuro faltando:** 35 das 56 atividades e o quiz não carregam `tema.js`. Quem escolhe o modo escuro na página inicial cai numa atividade clara e sem botão de tema (ex.: integral-dupla, stokes, riemann, quiz).
2. **Duas "famílias" de página de atividade:**
   - As de Cálculo I e EDT (ex.: calc1-limites) têm faixa do título, abas Explorar/Teste-se e manual em sanfona, mas usam um terracota que não conversa com o roxo do site e vira marrom no tema escuro.
   - As de Cálculo II/III e Álgebra Linear (ex.: integral-dupla) são um cartão branco simples.
   - Ideia: um topo único, com a cor da disciplina que a página inicial já usa (pêssego Cálculo I, verde-água Cálculo II e III, lilás EDT).
3. **Gráfico abaixo da dobra:** em integral-dupla, a 1440 × 900, o gráfico só começa no fim da tela; o texto de introdução vem antes. Ideia: introdução recolhida em "Saiba mais" (como em calc1-limites) e os links "Abrir versão original · Ver todas as migrações" discretos no rodapé da atividade.
4. **Coluna de controles com muito texto cinza:** as dicas longas embaixo de cada campo poderiam virar um "?" ou ficar recolhidas.
5. **Capas dos materiais misturadas** (primeira página de cada PDF, com fundos e logos diferentes). Conversa com a proposta de capas já aprovada em `docs/area-do-professor.md`.
6. **Detalhes:**
   - o título "Cálculo II e III" da página inicial usa a fonte Cabin, de propósito (`css/cabin-calculo.css` aplica a Cabin a tudo de Cálculo II e III); fica como está;
   - no celular, o título da página inicial quebra com "ver," sozinho numa linha;
   - o placar do quiz poderia ser uma barra de progresso.

### Passagem para o Codex (14/12/2026, fim da sessão do Claude Code)

O Luiz pediu a volta da aparência anterior a esta rodada. Foram revertidos o novo topo, a inclusão do modo escuro nas páginas que ainda não o carregavam, a barra nova do quiz e a mudança na quebra do título da página inicial. A largura de desktop da versão consolidada foi preservada. As notas a seguir registram o que foi experimentado.

O Luiz aprovou: fazer o item 1 e os detalhes do item 6, e montar uma **versão de teste** do novo topo (itens 2 e 3) para ele aprovar antes de levar às outras atividades. Nada disso foi commitado.

Feito, sem commit:

- **Tema escuro:** o mesmo trecho `<!-- tema claro/escuro --> … <!-- /tema -->` das outras páginas foi posto antes do `</head>` em 35 atividades e em `quiz/index.html`. As 56 atividades e o quiz agora aplicam o tema, e nenhuma rola para o lado a 1280 px. As `index-original.html` não foram tocadas.
- **Título da página inicial no celular:** `index.php` usa `para&nbsp;ver,` para "ver," não ficar sozinho na linha. Falta olhar em 375 px.
- **Placar do quiz com barra de progresso:** `js/quiz-page.js` (`?v=20261214a5`) e `css/quiz.css` (`?v=20261214e2`). Verde para os acertos de primeira, lilás para as outras respondidas. Falta olhar no navegador.
- **Protótipo do novo topo:**
  - `versao-teste/novo-topo/integral-dupla/index.php` serve a página real e acrescenta `novo-topo.css` e `novo-topo.js`;
  - o script está pronto e monta a faixa com a cor da disciplina, o título, a primeira frase da introdução, os botões Explorar / Saiba mais / Fazer o quiz e a ilustração `imagens/inicio/catalogo/<slug>.svg`. Ele recolhe a introdução em "Saiba mais" e leva os links de migração para o fim.

> **Atenção (15/12):** a regravação em massa das páginas feita em 14/12 às 21:16 (versões `?v=20261214-disciplinas`) usou cópias antigas. Ela desfez três mudanças sem commit: o tema escuro em 36 páginas, a barra do quiz (`js/quiz-page.js`, `css/quiz.css`) e o `&nbsp;` do título da página inicial. As três foram refeitas em 15/12. Antes de regravar páginas em massa, parta dos arquivos atuais e rode `tests/check-tema.cjs`, que falha se alguma atividade ficar sem o tema.

Também em 15/12: o aviso "Os valores em cinza…" de `js/learning-ui.js` passou a ficar acima do app em páginas com `#root`, como Transformações lineares. Antes ele ficava espremido dentro de uma linha flexível. `css/learning.css` também ganhou uma regra para esse caso.

A fazer:

1. **Layout anterior restaurado a pedido do Luiz.** O endereço [da prévia da Integral Dupla](/versao-teste/novo-topo/integral-dupla/) voltou a servir a mesma página que `/integral-dupla/`. Os arquivos do protótipo ficaram guardados em `versao-teste/novo-topo/`.
2. **Feito em 15/12 (Claude Code).** O trecho do tema voltou às 36 páginas que o tinham perdido na edição das 21:16. Os ajustes estão no fim de `css/tema.css` (`?v=20261215-tema`), e `projecoes-de-superficies` passou a carregar `tema-escuro.css`. Os quadros 3D continuam claros de propósito, num tom menos claro. Pendência à parte: em Transformações lineares, o aviso "Os valores em cinza…" fica espremido numa coluna estreita, nos dois temas. Lista original: **No tema escuro, o que ainda fica claro:**
   - os botões "Animar" e "Restaurar vista" (ex.: campo-vetorial);
   - os blocos próprios de Cinemática (`.panel.panel-default`, `#tControls`) e de Transformações lineares (classes do Tailwind, como `bg-white/60` e `bg-blue-50/70`);
   - o fundo `#f5f8fb` de `.migracao-palco` em `css/aulagraph-migracoes.css`.

   O 2D (`plano.js`) já desenha no escuro.
3. **Stokes: resolvido** (a edição das 21:16 trouxe `migracoes-calculo.js?v=20261214-stokes4`; em 15/12 a superfície aparece). Antes: o gráfico 3D aparecia preto, só com os rótulos, no navegador do app, nos dois temas. Comparei com a versão do commit `cfed569`, sem o tema, e é igual: o problema já existia. Integrais duplas, também em 3D, desenha normal. Conferir no Chrome e investigar.
4. **Rodar os testes**: `tests/*.cjs`, `check-aluno.php`, `check-uso.php`, `check-professor.php` e `check-assistente.php`. Commitar só quando o Luiz pedir.

## 2ª passada: comparação visual, atividade por atividade (a fazer)

Para cada atividade, abrir a nova e a original lado a lado e conferir:

- o gráfico inicial (mesma vista, mesmas cores e mesmos objetos);
- cada controle (deslizante, campo e botão), mexendo nele e vendo se o gráfico responde igual;
- os pontos arrastáveis;
- as legendas e os textos de resultado;
- a ligação com o quiz;
- o tema escuro e o celular (375 px).

Anote aqui, por atividade, só o que estiver diferente ou quebrado.

| Atividade | O que difere ou quebra | Situação |
| --- | --- | --- |
| Teorema de Stokes | O palco de 320 px deixava um vão abaixo do gráfico em telas largas, e a orientação da borda era difícil de enxergar. | O palco acompanha a altura dos parâmetros no desktop. Pontas laranja com contorno claro percorrem a borda, com controle para pausar. Conferido no 8081 em tela cheia, no desktop e a 375 px. |
| Coordenadas esféricas | Os arcos dos ângulos só mudavam ao soltar o ponto. | Os arcos, as medidas e a projeção acompanham o ponto rosa durante o arraste. Conferido no 8081. |

## Varredura geral (15/12/2026)

Feita num servidor isolado, com dados de uso, visitas, aluno e professor no rascunho, para não sujar os dados reais.

- **Arquivos:** referências locais de 222 páginas e sintaxe de 156 JS, 79 PHP e 39 JSON. Nada quebrado, sem ids repetidos.
- **Abertura:** 119 endereços, contando `/versao-teste/`. Nenhum arquivo faltando e nenhum erro de JavaScript.
- **Controles:** em 63 páginas, todos os botões, controles deslizantes, caixas de marcar, listas e abas foram acionados, de 10 a 80 por página. Nenhum erro.
- **Celular e quizzes:**
  - 56 atividades a 375 px: nenhuma estoura a largura, tem imagem quebrada ou mostra NaN/undefined;
  - todos os 56 quizzes abrem;
  - banco do quiz: 332 questões fixas, 3.160 sorteadas (40 por gerador) e 87 respostas das listas, todas aceitas pelo avaliador.
- **Corrigido:** em Projeções de superfícies, a textura das sombras passou de 384 para 512 px (`_previa/projecoes/atividade.js`). O Three.js r88 reduzia a de 384 para 256 e avisava no console.
- **Não é erro:** `/materiais/documento/` sem código responde 404 de propósito. Aluno e Professor recusam abrir em iframe (X-Frame-Options).
- **Corrigido depois da varredura:** a seção Álgebra Linear de Materiais, com 17 PDFs, estava escondida.
  - **Causa:** `js/materiais-professor.js` escondia toda seção sem `.mat-card`. Essa seção é uma lista `.exam-row`, sem cartões. O link dela também saía do índice.
  - **Correção:** listas `.exam-row` agora contam como conteúdo.
  - **Por que a varredura não pegou:** não houve erro no console. Vale conferir que cada seção do HTML aparece no índice.