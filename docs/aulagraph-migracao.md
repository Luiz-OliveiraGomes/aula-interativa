# Migração para AulaGraph

A AulaGraph é a versão principal de 30 atividades. A lista completa está em `/versao-teste/migracao-aulagraph/`. Ela inclui as duas primeiras atividades de Cálculo I e as 28 que usavam GeoGebra.

Cada atividade usa `index.html` como fonte para o endereço principal e para a rota em `/versao-teste/`. O endereço anterior `index-aulagraph.html` redireciona para a atividade principal. O gráfico usa Canvas 2D ou Three.js r88 com alternativa em Canvas. O quiz retorna à versão pela qual foi aberto.

## Diferenças da prévia

| Atividades | Interface e cálculo na AulaGraph |
| --- | --- |
| Independência, soma direta e operadores | Vetores e figuras usam os controles da página. Em LILD, as entradas formam uma matriz cujas colunas representam os vetores. O resultado mostra posto e dimensão das soluções homogêneas. |
| Quádricas, cônicas e plano tangente | Os cortes são calculados na malha escolhida. A curva de interseção fica destacada. As coordenadas do ponto e o gradiente ficam fora do gráfico, junto aos controles. |
| Coordenadas, projeções e curvas | Os controles reconstroem as figuras com Canvas ou Three.js. Pontos arrastáveis exibem coordenadas durante o movimento. |
| Campos elétrico e vetorial | O campo elétrico inclui setas, trajetórias e equipotenciais. O campo vetorial inclui partículas que percorrem trajetórias integradas por RK4. |
| Séries e limites | Somandos e somas parciais são traçados no plano. A atividade de limites compara caminhos com um ponto móvel. |
| Integrais e Stokes | Os cortes e as superfícies são desenhados na AulaGraph. As integrais dupla e tripla preservam seus modelos e controles. Integrais de linha, fluxo de rotacional e alguns valores de referência exibem aproximações numéricas. |
| Riemann 2D e 3D | A tabela registra as últimas três partições. Em 2D os extremos são buscados numericamente. Em 3D a altura segue os valores dos quatro vértices de cada célula, como no original. |

O link **Abrir versão original** leva ao `index-original.html` da atividade, salvo antes da troca. As construções e dependências do GeoGebra estão disponíveis para essas páginas. A cópia integral do 8081 anterior à troca está em `backup-aulagraph-20261213/site-original-8081.tar.gz`, fora da pasta servida pelo PHP.
