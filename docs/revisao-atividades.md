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

- **Teorema da Divergência (14/12/2026):** os parâmetros ficavam em cima do gráfico, fora do padrão do site. Agora ficam numa coluna à esquerda e o gráfico à direita, em telas a partir de 901 px. Mudanças:
  - **HTML:** `.nivel-lado` envolve os controles;
  - **CSS:** no `<style>` da página;
  - **Script:** `divergencia-aulagraph.js?v=20261214a` põe o editor P, Q, R dentro da coluna.

  No celular, os controles continuam em cima. O modo projetor também mantém os parâmetros ao lado.

  Curvas de nível, Superfícies de nível e Derivadas parciais usam o mesmo `.nivel-lab` com controles em cima. O Luiz pediu para mudar **só** a Divergência.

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
| | | |
