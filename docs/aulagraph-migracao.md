# Migração para AulaGraph

A primeira rodada colocou a AulaGraph como padrão em 30 atividades, incluindo duas de Cálculo I e as 28 que usavam GeoGebra. Essas páginas estão listadas em `/versao-teste/migracao-aulagraph/`.

Cada atividade usa `index.html` como fonte para o endereço principal e para a rota em `/versao-teste/`. O endereço anterior `index-aulagraph.html` redireciona para a atividade principal. O gráfico usa Canvas 2D ou Three.js r88 com alternativa em Canvas. O quiz retorna à versão pela qual foi aberto.

## Construções atualizadas

| Atividades | Interface e cálculo na AulaGraph |
| --- | --- |
| Independência, soma direta e operadores | Vetores e figuras usam os controles da página. Em LILD, as entradas formam uma matriz cujas colunas representam os vetores. O resultado mostra posto e dimensão das soluções homogêneas. |
| Quádricas, cônicas e plano tangente | Os cortes são calculados na malha escolhida. A curva de interseção fica destacada. As coordenadas do ponto e o gradiente ficam fora do gráfico, junto aos controles. |
| Coordenadas, projeções e curvas | Os controles reconstroem as figuras com Canvas ou Three.js. Pontos arrastáveis exibem coordenadas durante o movimento. |
| Campos elétrico e vetorial | O campo elétrico inclui setas, trajetórias e equipotenciais. O campo vetorial inclui partículas que percorrem trajetórias integradas por RK4. |
| Séries e limites | Somandos e somas parciais são traçados no plano. A atividade de limites compara caminhos com um ponto móvel. |
| Integrais e Stokes | Os cortes e as superfícies são desenhados na AulaGraph. As integrais dupla e tripla preservam seus modelos e controles. Integrais de linha, fluxo de rotacional e alguns valores de referência exibem aproximações numéricas. |
| Riemann 2D e 3D | A tabela registra as últimas três partições. Em 2D os extremos são buscados numericamente. Em 3D a altura segue os valores dos quatro vértices de cada célula, como no original. |

A atualização também levou a AulaGraph a Curvas de Nível, Superfícies de Nível, Derivadas Parciais e Teorema da Divergência. Em Superfícies Quádricas, a grade XY está disponível no painel **Visualização**.

O link **Abrir versão original** leva à cópia arquivada da atividade em `index-original.html`. As construções e dependências do GeoGebra estão disponíveis para essas páginas.

## Cálculo I, EDT, Ciclóides e Frenet

Doze atividades de Cálculo I e de Equações Diferenciais usavam `js/aula-plot.js`, um gráfico 2D próprio. Agora elas carregam `js/aula-graph/aula-plot-aulagraph.js`. Esse arquivo mantém a interface antiga (`new AulaPlot`, `setLayers`, `setView` e as mesmas camadas) e desenha no plano da AulaGraph, que traz grade, eixos, tema escuro, arraste e zoom. O código de cada atividade (`atividade.js`) continua o mesmo.

| Atividades | Observações |
| --- | --- |
| Limites, Taylor, Otimização, Volume de revolução, Comprimento de arco e Integrais impróprias | Gráficos e controles iguais aos do original. A legenda fica abaixo do gráfico. O desenho da caixa em Otimização continua sem eixos. |
| Campo de direções, Oscilador de 2ª ordem, Solução em série, Laplace, Fourier e Equação do calor | O clique no campo de direções traça a solução pelo ponto. O plano de fase, os coeficientes de Fourier e F(s) continuam em gráficos próprios. |
| Ciclóides | Os dois desenhos usam o plano da AulaGraph com as mesmas equações, validações e casos especiais. |
| Triedro de Frenet (`cinematica`) | Curva, partícula, vetores T, N e B, acelerações e círculo osculador são desenhados na cena 3D da AulaGraph. |

O plano ganhou dois recursos usados nessa rodada: o objeto `desenho`, para camadas livres em coordenadas de tela, e `grade(false)`, que esconde as linhas da grade e mantém os eixos. Todas essas páginas também abrem em `/versao-teste/` e aparecem na lista da migração.

## Módulo de álgebra linear

`js/aula-graph/algebra-linear.js` reúne as contas de álgebra linear em `AulaGraph.algebraLinear`, com o mesmo arquivo no repositório da biblioteca. Ele cobre leitura de vetores e matrizes, produto, determinante, inversa, escalonamento com posto, núcleo e imagem, sistemas lineares, Gram-Schmidt, autovalores e as transformações do plano e do espaço. `AL.desenho` desenha no plano a grade transformada, vetores e paralelogramos. Os testes estão em `tests/check-aulagraph-algebra-linear.cjs`, e o laboratório fica em `/versao-teste/aulagraph/algebra-linear/`.

As atividades de Álgebra Linear usam o módulo: posto e independência em LILD e Independência linear, matrizes dos operadores em Operadores lineares, composição de rotações em Rotação de vetores. As páginas que carregam `migracoes-algebra.js` carregam `algebra-linear.js` antes dele. A troca foi conferida com as mesmas entradas antes e depois, com resultados iguais.
