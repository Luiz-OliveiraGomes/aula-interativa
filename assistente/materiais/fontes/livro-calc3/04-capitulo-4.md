---
id: livro-c3-cap4
titulo: Cálculo II · Livro de Cálculo III (Villanueva e Carrion), capítulo 4: máximos e mínimos, ponto de sela e multiplicadores de Lagrange, exercícios resolvidos
disciplina: Cálculo II
assunto: pontos críticos, teste da segunda derivada, extremos absolutos, extremos condicionados, multiplicadores de Lagrange, problemas de otimização
origem: Exercícios propostos 4.1 a 4.26 do capítulo 4 do livro Cálculo III: Funções de Várias Variáveis (Villanueva e Carrion, UFRN, 2024), pp. 176-179, com o gabarito das pp. 454-457. Resoluções escritas passo a passo pelo Claude Code em 20/12/2026 e conferidas numericamente; onde o gabarito impresso difere, o item avisa.
selo: resolução passo a passo baseada no gabarito do livro, não revisada pelo professor
---

Resoluções reescritas com palavras próprias a partir do gabarito do livro. Quando o resultado calculado aqui difere do gabarito impresso, o item traz a marca "Atenção ao gabarito do livro".

## lv-c4-metodos | explicacao | Capítulo 4 do livro: roteiro de extremos livres e condicionados
Páginas: livro, cap. 4 (pp. 145-175)
Enunciado:
Como achar e classificar máximos, mínimos e pontos de sela, com e sem restrição?
Resolução:
**Extremos livres (duas variáveis).**
1. Resolva \(f_x=0\) e \(f_y=0\) (pontos críticos). Inclua pontos onde a derivada não existe.
2. Calcule o determinante do Hessiano \(D=f_{xx}f_{yy}-f_{xy}^2\) em cada ponto.
3. \(D>0\) e \(f_{xx}>0\): mínimo local. \(D>0\) e \(f_{xx}<0\): máximo local. \(D<0\): ponto de sela. \(D=0\): o teste não decide; estude o sinal de \(f(P+h)-f(P)\) por caminhos ou diretamente.

**Extremos absolutos** em região fechada e limitada: compare o valor de \(f\) nos pontos críticos do interior com o maior e o menor valor na fronteira.

**Lagrange** (extremos de \(f\) sujeitos a \(g(x,y,z)=0\)):
1. Resolva \(\nabla f=\lambda\nabla g\) junto com \(g=0\).
2. Calcule \(f\) em todas as soluções e compare. Em conjuntos compactos, o maior valor é o máximo e o menor é o mínimo.
3. Duas restrições: \(\nabla f=\lambda\nabla g+\mu\nabla h\).
4. Alternativa: se a restrição permite isolar uma variável, substitua e derive em uma variável menos.

**Dica de modelagem:** em problemas de caixas e cercas, escreva a quantidade a maximizar (área, volume) e a restrição (material, perímetro) antes de derivar.
Palavras: roteiro extremos pontos críticos hessiano ponto de sela Lagrange restrição máximo mínimo capítulo 4 livro

## lv-c4-ex4-1-2 | exercicio | Exercícios 4.1 e 4.2: mostrar que (0,0) é mínimo, máximo ou sela
Páginas: livro, p. 176 (gabarito p. 454)
Enunciado:
4.1: mostre que \((0,0)\) é (1) ponto de mínimo de \(f=e^{x^2+y^2}\); (2) ponto de máximo de \(f=1-\sqrt{x^2+2y^2}\). 4.2: mostre que \((0,0)\) é ponto de sela de \(f=2+x^2-y^4\).
Resolução:
**Estratégia:** quando o teste do Hessiano não serve (derivada que não existe ou \(D=0\)), compare \(f\) com \(f(0,0)\) por desigualdades ou por caminhos.

**Passo 1 (4.1.1).** \(f(0,0)=e^0=1\). Para todo \((x,y)\), \(x^2+y^2\ge0\) e \(e^{x^2+y^2}\ge1\). A igualdade só ocorre na origem. Logo \((0,0)\) é mínimo (global).

**Passo 2 (4.1.2).** \(f(0,0)=1\) e \(\sqrt{x^2+2y^2}\ge0\), então \(f\le1\), com igualdade só na origem. Máximo (global). Observe que as derivadas parciais não existem na origem (bico de cone), mas a comparação direta resolve.

**Passo 3 (4.2).** \(\nabla f=(2x,-4y^3)\) se anula em \((0,0)\). O Hessiano em \((0,0)\) é \(\operatorname{diag}(2,0)\), com \(D=0\): inconclusivo. Estude caminhos: no eixo \(x\) (\(y=0\)), \(f=2+x^2>2\); no eixo \(y\) (\(x=0\)), \(f=2-y^4<2\). Como \(f\) é maior que \(f(0,0)\) em um caminho e menor em outro, \((0,0)\) é ponto de sela.

**Resposta:** 4.1) mínimo e máximo; 4.2) sela.
Palavras: exercício 4.1 exercício 4.2 mostrar mínimo máximo sela comparação com f(0,0) hessiano inconclusivo

## lv-c4-ex4-3 | exercicio | Exercício 4.3: pontos críticos e classificação de cinco funções
Páginas: livro, p. 177 (gabarito p. 454)
Enunciado:
Determine os pontos críticos de (1) \(x^2+4(y-2)^2\); (2) \(4x^2-4(y-1)^2\); (3) \(4x^2-2xy+y^2\); (4) \(\dfrac{x^2-y^2}{x^2+y^2+1}\); (5) \(y^2-2x^2-2y^3\).
Resolução:
**Estratégia:** resolva \(\nabla f=0\) e classifique com \(D=f_{xx}f_{yy}-f_{xy}^2\).

**Passo 1 (1).** \(\nabla f=(2x,8(y-2))=0\Rightarrow(0,2)\). \(H=\operatorname{diag}(2,8)\), \(D=16>0\), \(f_{xx}>0\): mínimo local.

**Passo 2 (2).** \(\nabla f=(8x,-8(y-1))\Rightarrow(0,1)\). \(H=\operatorname{diag}(8,-8)\), \(D=-64<0\): sela.

**Passo 3 (3).** \(\nabla f=(8x-2y,\,-2x+2y)\). Da segunda equação \(y=x\); a primeira vira \(6x=0\). Ponto \((0,0)\). \(H=\begin{pmatrix}8&-2\\-2&2\end{pmatrix}\), \(D=12>0\), \(f_{xx}=8>0\): mínimo local.

**Passo 4 (4).** Com \(Q=x^2+y^2+1\): \(f_x=\dfrac{2x(2y^2+1)}{Q^2}\), \(f_y=-\dfrac{2y(2x^2+1)}{Q^2}\). Como \(2y^2+1>0\) e \(2x^2+1>0\), só \(x=y=0\) anula as duas. Em \((0,0)\): \(f_{xx}=2\), \(f_{yy}=-2\), \(f_{xy}=0\), \(D=-4<0\): sela.

**Passo 5 (5).** \(f_x=-4x=0\Rightarrow x=0\); \(f_y=2y-6y^2=2y(1-3y)=0\Rightarrow y=0\) ou \(y=\tfrac13\). \(f_{xx}=-4\), \(f_{xy}=0\), \(f_{yy}=2-12y\). Em \((0,0)\): \(f_{yy}=2\), \(D=-8<0\): sela. Em \((0,\tfrac13)\): \(f_{yy}=-2\), \(D=8>0\), \(f_{xx}<0\): máximo local.

**Resposta:** 1) \((0,2)\) mínimo; 2) \((0,1)\) sela; 3) \((0,0)\) mínimo; 4) \((0,0)\) sela; 5) \((0,0)\) sela e \((0,\tfrac13)\) máximo local.
Palavras: exercício 4.3 pontos críticos hessiano classificação mínimo local sela máximo local

## lv-c4-ex4-4a | exercicio | Exercício 4.4 (itens 1 a 4): extremos de polinômio, de x²+xy+y²+1/x+1/y, de x³y²(a−x−y) e de sen x+sen y+sen(x+y)
Páginas: livro, p. 177 (gabarito pp. 454-455)
Enunciado:
Estude os extremos de (1) \(x^2+xy+y^2-2x-y\); (2) \(x^2+xy+y^2+\tfrac1x+\tfrac1y\); (3) \(x^3y^2(a-x-y)\) com \(a>0\); (4) \(\operatorname{sen}x+\operatorname{sen}y+\operatorname{sen}(x+y)\).
Resolução:
**Estratégia:** pontos críticos, depois Hessiano. Se \(D=0\), estude o sinal de \(f\) ao redor.

**Passo 1 (item 1).** \(f_x=2x+y-2\), \(f_y=x+2y-1\). Resolvendo: \(y=2-2x\) e \(x+4-4x-1=0\Rightarrow x=1\), \(y=0\). \(H=\begin{pmatrix}2&1\\1&2\end{pmatrix}\), \(D=3>0\), \(f_{xx}>0\): **mínimo** em \((1,0)\), \(f=-1\).

**Passo 2 (item 2).** \(f_x=2x+y-\dfrac1{x^2}\), \(f_y=x+2y-\dfrac1{y^2}\). Subtraindo: \((x-y)\Bigl[1+\dfrac{x+y}{x^2y^2}\Bigr]=0\). Com \(x=y\): \(3x=\dfrac1{x^2}\Rightarrow x^3=\tfrac13\Rightarrow x=y=\dfrac1{\sqrt[3]3}=\dfrac{\sqrt[3]9}{3}\). \(f_{xx}=2+\dfrac2{x^3}=8\), \(f_{yy}=8\), \(f_{xy}=1\): \(D=63>0\), \(f_{xx}>0\): **mínimo local** em \(\bigl(\tfrac{\sqrt[3]9}3,\tfrac{\sqrt[3]9}3\bigr)\), \(f\approx3{,}78\).

**Passo 3 (item 3).** \(f_x=x^2y^2(3a-4x-3y)\), \(f_y=x^3y(2a-2x-3y)\). Soluções: (i) toda a reta \(x=0\) e toda a reta \(y=0\); (ii) \(4x+3y=3a\) e \(2x+3y=2a\), isto é, \(x=\tfrac a2\), \(y=\tfrac a3\). Em \((\tfrac a2,\tfrac a3)\): \(f_{xx}=-4x^2y^2=-\tfrac{a^4}9\), \(f_{yy}=-3x^3y=-\tfrac{a^4}8\), \(f_{xy}=-3x^2y^2=-\tfrac{a^4}{12}\); \(D=\tfrac{a^8}{144}>0\) e \(f_{xx}<0\): **máximo local**, \(f=\tfrac{a^6}{432}\). Nas retas, \(D=0\). Perto de \((0,y_0)\), \(y_0\ne0\), o fator \(x^3\) muda de sinal com \(x\): sela. Perto de \((x_0,0)\), o sinal de \(f\) é o de \(x_0^3(a-x_0)\) (o fator \(y^2\) não muda de sinal): mínimo (não estrito) se \(0<x_0<a\) e máximo (não estrito) se \(x_0<0\) ou \(x_0>a\).

**Passo 4 (item 4).** \(f_x=\cos x+\cos(x+y)=0\) e \(f_y=\cos y+\cos(x+y)=0\) dão \(\cos x=\cos y\), isto é, \(y=x+2k\pi\) ou \(y=-x+2k\pi\). Com \(y=x\): \(\cos x+\cos2x=0\Rightarrow2\cos^2x+\cos x-1=0\Rightarrow\cos x=\tfrac12\) ou \(-1\): \(x=\pm\tfrac\pi3\) ou \(\pi\) (mod \(2\pi\)). Com \(y=-x\): \(\cos x+1=0\Rightarrow x=\pi\). Hessiano: \(f_{xx}=-\operatorname{sen}x-\operatorname{sen}(x+y)\), \(f_{xy}=-\operatorname{sen}(x+y)\), \(f_{yy}=-\operatorname{sen}y-\operatorname{sen}(x+y)\). Em \((\tfrac\pi3,\tfrac\pi3)\): \(f_{xx}=f_{yy}=-\sqrt3\), \(f_{xy}=-\tfrac{\sqrt3}2\), \(D=\tfrac94>0\): **máximo**, \(f=\tfrac{3\sqrt3}2\). Em \((-\tfrac\pi3,-\tfrac\pi3)\) (isto é, \(\tfrac{5\pi}3\)): \(f_{xx}=\sqrt3>0\), \(D>0\): **mínimo**, \(f=-\tfrac{3\sqrt3}2\). Em \((\pi,\pi)\): todas as segundas derivadas se anulam. Com \(x=\pi+u\), \(y=\pi+v\): \(f=\operatorname{sen}(u+v)-\operatorname{sen}u-\operatorname{sen}v\approx-\tfrac12uv(u+v)\), um termo cúbico que muda de sinal: **sela**.

**Observação:** os extremos se repetem periodicamente (somando \(2\pi\) a cada coordenada).

**Resposta:** 1) mínimo \((1,0)\); 2) mínimo \(\bigl(3^{-1/3},3^{-1/3}\bigr)\); 3) máximo \((\tfrac a2,\tfrac a3)\), além das retas \(x=0\) e \(y=0\); 4) máximos \((\tfrac\pi3,\tfrac\pi3)\), mínimos \((\tfrac{5\pi}3,\tfrac{5\pi}3)\), selas \((\pi,\pi)\) (e as translações por \(2\pi\)).
Palavras: exercício 4.4 extremos hessiano ponto crítico seno inverso mínimo máximo sela degenerado

## lv-c4-ex4-4b | exercicio | Exercício 4.4 (itens 5 a 9): extremos de elipse invertida, raiz, exponenciais e polinômio
Páginas: livro, p. 177 (gabarito p. 455)
Enunciado:
Estude os extremos de (5) \((x-1)^2+2y^2\); (6) \(\sqrt{1-\tfrac{x^2}{a^2}-\tfrac{y^2}{b^2}}\); (7) \(e^{x-y}(x^2-2y^2)\); (8) \(e^{x^2+y^2-x^4}\); (9) \(2y^4+x^2-y^2-2x\).
Resolução:
**Estratégia:** mesmo roteiro; quando a função é \(e^{g}\), os pontos críticos são os de \(g\), e a natureza também (pois \(e^g\) é crescente).

**Passo 1 (5).** \(f_x=2(x-1)\), \(f_y=4y\): ponto \((1,0)\). \(H=\operatorname{diag}(2,4)\): **mínimo**, \(f=0\). (É soma de quadrados.)

**Passo 2 (6).** O gradiente só se anula em \((0,0)\), onde \(f=1\) é o maior valor possível, pois o radicando é \(\le1\). **Máximo** (global) em \((0,0)\). Na fronteira da elipse \(f=0\) é o mínimo.

**Passo 3 (7).** Com \(E=e^{x-y}\): \(f_x=E(x^2-2y^2+2x)\), \(f_y=E(-x^2+2y^2-4y)\). Somando as equações: \(2x-4y=0\Rightarrow x=2y\). Substituindo: \(4y^2-2y^2+4y=0\Rightarrow y=0\) ou \(y=-2\). Pontos \((0,0)\) e \((-4,-2)\). Segundas derivadas: \(f_{xx}=E(x^2-2y^2+4x+2)\), \(f_{xy}=E(-x^2+2y^2-2x-4y)\), \(f_{yy}=E(x^2-2y^2+8y-4)\). Em \((0,0)\): \(2,0,-4\), \(D=-8<0\): **sela**. Em \((-4,-2)\) (\(E=e^{-2}\)): \(f_{xx}=-6E\), \(f_{xy}=8E\), \(f_{yy}=-12E\), \(D=8E^2>0\), \(f_{xx}<0\): **máximo local**, \(f=8e^{-2}\).

**Passo 4 (8).** \(g=x^2+y^2-x^4\): \(g_x=2x-4x^3=2x(1-2x^2)\), \(g_y=2y\). Pontos \((0,0)\) e \((\pm\tfrac{\sqrt2}2,0)\). \(g_{xx}=2-12x^2\), \(g_{yy}=2\), \(g_{xy}=0\). Em \((0,0)\): \(2,2\): **mínimo**, \(f=1\). Em \((\pm\tfrac{\sqrt2}2,0)\): \(g_{xx}=-4\), \(g_{yy}=2\): **sela**, \(f=e^{1/4}\).

**Passo 5 (9).** \(f_x=2x-2\Rightarrow x=1\). \(f_y=8y^3-2y=2y(4y^2-1)\Rightarrow y=0,\pm\tfrac12\). \(f_{xx}=2\), \(f_{xy}=0\), \(f_{yy}=24y^2-2\). Em \((1,0)\): \(f_{yy}=-2\), \(D=-4\): **sela**. Em \((1,\pm\tfrac12)\): \(f_{yy}=4\), \(D=8>0\): **mínimos** (valor \(f=2\cdot\tfrac1{16}+1-\tfrac14-2=-\tfrac98\)).

**Atenção ao gabarito do livro:** no item 7, o ponto de máximo correto é \((-4,-2)\) (o gabarito imprime \((-4,2)\)). No item 8, os pontos de sela são \((\pm\tfrac{\sqrt2}{2},0)\); o gabarito lista também \((0,\tfrac{\sqrt2}2)\), que não é ponto crítico. No item 8, a leitura do enunciado como \(e^{x^2+y^2-x^4}\) é a que reproduz o gabarito (mínimo na origem).

**Resposta:** 5) mínimo \((1,0)\); 6) máximo \((0,0)\); 7) sela \((0,0)\), máximo \((-4,-2)\); 8) mínimo \((0,0)\), selas \((\pm\tfrac{\sqrt2}{2},0)\); 9) selas \((1,0)\), mínimos \((1,\pm\tfrac12)\).
Palavras: exercício 4.4 extremos exponencial raiz elipse máximo mínimo sela pontos críticos hessiano

## lv-c4-ex4-5-6 | exercicio | Exercícios 4.5 e 4.6: extremos absolutos em um disco e único ponto crítico
Páginas: livro, p. 177 (gabarito p. 455)
Enunciado:
4.5: chapa circular de raio \(\sqrt5\) com temperatura \(T(x,y)=4-\sqrt{x^2+y^2+4}\); ache os pontos de temperatura máxima e mínima. 4.6: prove que \(f=4+\sqrt{2x^2+4y^2}\) tem um único ponto crítico e que nele há mínimo local.
Resolução:
**Estratégia (4.5):** extremos absolutos de função contínua em um disco fechado: compare o ponto crítico do interior com a fronteira.

**Passo 1 (4.5).** \(T\) depende só de \(r^2=x^2+y^2\) e é decrescente em \(r\): \(T=4-\sqrt{r^2+4}\). \(\nabla T=-\dfrac{(x,y)}{\sqrt{r^2+4}}\) só se anula na origem, onde \(T=4-2=2\). Na fronteira \(r^2=5\): \(T=4-\sqrt9=1\), o mesmo em todos os pontos da circunferência.

**Passo 2 (4.5).** Como \(T\) diminui com \(r\), o **máximo absoluto** é \(T=2\) em \((0,0)\) e o **mínimo absoluto** é \(T=1\), atingido em toda a circunferência \(x^2+y^2=5\).

**Passo 3 (4.6).** \(f_x=\dfrac{2x}{\sqrt{2x^2+4y^2}}\), \(f_y=\dfrac{4y}{\sqrt{2x^2+4y^2}}\) para \((x,y)\ne(0,0)\). \(f_x=0\) e \(f_y=0\) exigem \(x=0\) e \(y=0\), que está fora do domínio das derivadas. Logo nenhum ponto \(\ne(0,0)\) é crítico, e o único ponto crítico é a origem (onde a derivada não existe).

**Passo 4 (4.6).** \(f(x,y)=4+\sqrt{2x^2+4y^2}\ge4=f(0,0)\), com igualdade só na origem: **mínimo local (e global)**.

**Resposta:** 4.5) máximo \(2\) em \((0,0)\), mínimo \(1\) na circunferência; 4.6) único ponto crítico \((0,0)\), mínimo.
Palavras: exercício 4.5 exercício 4.6 extremos absolutos temperatura disco fronteira único ponto crítico

## lv-c4-ex4-7 | exercicio | Exercício 4.7: dois cercados retangulares iguais com 180 m de cerca
Páginas: livro, p. 177 (gabarito p. 455)
Enunciado:
Um fazendeiro quer construir dois cercados retangulares idênticos, com um lado em comum, usando 180 m de cerca. Que dimensões dão a maior área cercada, e qual é essa área?
Resolução:
**Estratégia:** modele a cerca como uma figura \(2x\times y\) com uma divisória no meio e maximize a área pela restrição do comprimento de cerca.

**Passo 1.** Cada cercado tem \(x\) (horizontal) por \(y\) (vertical); o lado comum tem comprimento \(y\). Cerca: dois lados horizontais longos de \(2x\), três verticais de \(y\): \(4x+3y=180\). Área total \(A=2xy\).

**Passo 2.** \(y=\dfrac{180-4x}3\). \(A(x)=\dfrac{2x(180-4x)}3=120x-\dfrac83x^2\). \(A'(x)=120-\dfrac{16}3x=0\Rightarrow x=22{,}5\). \(A''<0\): máximo.

**Passo 3.** \(y=\dfrac{180-90}{3}=30\). \(A=2\cdot22{,}5\cdot30=1350\).

**Verificação (Lagrange):** \(\nabla(2xy)=(2y,2x)\) e \(\nabla(4x+3y)=(4,3)\). \(2y=4\lambda\) e \(2x=3\lambda\) dão \(\dfrac yx=\dfrac43\). Com \(x=22{,}5\), \(y=30\): \(\dfrac{30}{22{,}5}=\dfrac43\) ✓.

**Resposta:** cada cercado mede \(22{,}5\ \text{m}\times30\ \text{m}\) (a divisória comum tem 30 m); área máxima \(1350\ \text{m}^2\).
Palavras: exercício 4.7 cercados retangulares cerca 180 metros área máxima otimização

## lv-c4-ex4-8 | exercicio | Exercício 4.8: extremos condicionados de cinco funções
Páginas: livro, p. 177 (gabarito p. 455)
Enunciado:
Ache os extremos condicionados: (1) \(z=xy\) com \(\tfrac{x^2}4+\tfrac{y^2}2=1\); (2) \(z=x^2+y^2\) com \(x+2y=1\); (3) \(z=x+2y\) com \(x^2+y^2=1\); (4) \(z=x^4+y^4\) com \(x^2+y^2=1\); (5) \(z=\cos^2x+\cos^2y\) com \(y-x=\tfrac\pi4\).
Resolução:
**Estratégia:** \(\nabla f=\lambda\nabla g\) com a restrição; em cada caso compare os valores.

**Passo 1 (1).** \(\nabla f=(y,x)\), \(\nabla g=(\tfrac x2,y)\). \(y=\tfrac\lambda2x\) e \(x=\lambda y\) dão \(\lambda^2=2\) (para \(y\ne0\)), \(x=\pm\sqrt2\,y\). Na restrição: \(\tfrac{2y^2}{4}+\tfrac{y^2}2=y^2=1\). Pontos \((\sqrt2,1)\) e \((-\sqrt2,-1)\) com \(z=\sqrt2\) (máximo); \((\sqrt2,-1)\) e \((-\sqrt2,1)\) com \(z=-\sqrt2\) (mínimo).

**Passo 2 (2).** Substituindo \(x=1-2y\): \(z=(1-2y)^2+y^2=5y^2-4y+1\). \(z'=10y-4=0\Rightarrow y=\tfrac25\), \(x=\tfrac15\). \(z=\tfrac15\) é o **mínimo**; não há máximo (a parábola é ilimitada). É a distância ao quadrado da origem à reta.

**Passo 3 (3).** \((1,2)=\lambda(2x,2y)\Rightarrow(x,y)=\tfrac1{2\lambda}(1,2)\). \(\tfrac5{4\lambda^2}=1\Rightarrow\lambda=\pm\tfrac{\sqrt5}2\). **Máximo** \(z=\sqrt5\) em \(\bigl(\tfrac1{\sqrt5},\tfrac2{\sqrt5}\bigr)\); **mínimo** \(z=-\sqrt5\) no ponto oposto.

**Passo 4 (4).** \(4x^3=2\lambda x\), \(4y^3=2\lambda y\). Se \(x=0\): \(y=\pm1\), \(z=1\). Se \(y=0\): \(x=\pm1\), \(z=1\). Se \(x,y\ne0\): \(x^2=y^2=\tfrac\lambda2\) e \(x^2=y^2=\tfrac12\), \(z=\tfrac12\). **Máximo \(1\)** em \((0,\pm1)\), \((\pm1,0)\); **mínimo \(\tfrac12\)** em \((\pm\tfrac{\sqrt2}2,\pm\tfrac{\sqrt2}2)\) (quatro pontos).

**Passo 5 (5).** Substitua \(y=x+\tfrac\pi4\): \(z=\cos^2x+\cos^2(x+\tfrac\pi4)=1+\tfrac12\bigl[\cos2x-\operatorname{sen}2x\bigr]=1+\tfrac{\sqrt2}2\cos\bigl(2x+\tfrac\pi4\bigr)\). **Máximo** \(1+\tfrac{\sqrt2}2\) quando \(2x+\tfrac\pi4=2k\pi\): \(x=-\tfrac\pi8+k\pi\), \(y=\tfrac\pi8+k\pi\). **Mínimo** \(1-\tfrac{\sqrt2}2\) quando \(2x+\tfrac\pi4=\pi+2k\pi\): \(x=\tfrac{3\pi}8+k\pi\), \(y=\tfrac{5\pi}8+k\pi\).

**Atenção ao gabarito do livro:** no item 5 o gabarito dá os pontos \((\tfrac\pi8+k\pi,-\tfrac\pi8+k\pi)\) e \((\tfrac{5\pi}8+k\pi,\tfrac{3\pi}8+k\pi)\), que satisfazem \(x-y=\tfrac\pi4\) (não \(y-x=\tfrac\pi4\)). Com a restrição do enunciado impresso, os pontos são os trocados acima. No item 1 o gabarito está com os pontos repetidos; os quatro pontos certos são os do Passo 1.

**Resposta:** 1) máx. \(\sqrt2\) em \(\pm(\sqrt2,1)\), mín. \(-\sqrt2\) em \(\pm(\sqrt2,-1)\); 2) mín. em \((\tfrac15,\tfrac25)\); 3) máx. em \(\tfrac{(1,2)}{\sqrt5}\), mín. no oposto; 4) máx. \(1\), mín. \(\tfrac12\); 5) como acima.
Palavras: exercício 4.8 extremos condicionados multiplicadores de Lagrange restrição elipse circunferência reta

## lv-c4-ex4-9-23 | exercicio | Exercícios 4.9 e 4.23: provar que o extremo condicionado é mínimo (teste de segunda ordem)
Páginas: livro, pp. 178-179 (gabarito pp. 456 e 465)
Enunciado:
4.9: demonstre que o extremo condicionado do Exemplo 4.13 é um mínimo condicionado, seguindo o procedimento do Exemplo 4.15. 4.23: demonstre que o ponto do Exemplo 4.21 (perda de calor \(T(x,y,z)\) com volume fixo \(g=xyz-V=0\)) é de mínimo.
Resolução:
**Estratégia:** os exemplos citados (4.13, 4.15 e 4.21) não estão no texto deste material; aqui vai o procedimento geral de segunda ordem para extremos condicionados, que é o que os exercícios pedem.

**Passo 1.** Monte \(L=f-\lambda g\) com o \(\lambda\) do ponto crítico \(P\).

**Passo 2.** Diferencie a restrição: \(dg=g_xdx+g_ydy+g_zdz=0\) e isole uma diferencial. Para \(g=xyz-V\): \(dz=-\dfrac zx\,dx-\dfrac zy\,dy\).

**Passo 3.** Calcule \(d^2L=L_{xx}dx^2+L_{yy}dy^2+L_{zz}dz^2+2L_{xy}dxdy+2L_{xz}dxdz+2L_{yz}dydz\) em \(P\) e substitua a diferencial isolada. O resultado é uma forma quadrática \(A\,dx^2+B\,dy^2+C\,dx\,dy\) nas diferenciais livres.

**Passo 4.** Se \(d^2L>0\) para todo \((dx,dy)\ne(0,0)\) (isto é, \(A>0\) e \(4AB-C^2>0\)), o ponto é **mínimo condicionado**. Se \(d^2L<0\), máximo. Se muda de sinal, nem um nem outro.

**Dica para 4.23:** se \(T\) é soma de termos do tipo \(c_1xy+c_2xz+c_3yz\) ou lineares em cada variável, as derivadas puras \(L_{xx},L_{yy},L_{zz}\) são nulas, e só aparecem as mistas \(L_{xy}=T_{xy}-\lambda z\), \(L_{xz}=T_{xz}-\lambda y\), \(L_{yz}=T_{yz}-\lambda x\). Ao substituir \(dz\), os coeficientes que sobram são positivos.

**Observação:** para resolver os dois itens, o enunciado completo dos Exemplos 4.13 e 4.21 do livro é necessário. Quem os tiver pode aplicar o roteiro acima e conferir o sinal de \(d^2L\).
Palavras: exercício 4.9 exercício 4.23 segunda ordem condicionado d2L forma quadrática mínimo condicionado Lagrangiana

## lv-c4-ex4-10-12 | exercicio | Exercícios 4.10 a 4.12: distância a uma esfera, ponto da superfície mais próximo da origem e extremo na interseção
Páginas: livro, p. 178 (gabarito p. 456)
Enunciado:
4.10: menor distância do ponto \((1,-1,1)\) à esfera \(x^2+y^2+z^2=4\). 4.11: pontos da superfície \(z=\tfrac1{xy}\) mais próximos da origem. 4.12: extremos de \(f=x^2yz+1\) na interseção do plano \(z=1\) com a esfera \(x^2+y^2+z^2=10\).
Resolução:
**Estratégia:** minimize o quadrado da distância sujeito à restrição.

**Passo 1 (4.10).** O ponto está a \(\sqrt3\) da origem, dentro da esfera de raio 2. Pela geometria (ou Lagrange), o ponto da esfera mais próximo fica na semirreta da origem por \(P\). A menor distância é \(2-\sqrt3\approx0{,}268\) e a maior é \(2+\sqrt3\) (ponto oposto).

**Passo 2 (4.11).** Minimize \(x^2+y^2+z^2\) com \(xyz=1\). \(\nabla:\ (2x,2y,2z)=\lambda(yz,xz,xy)\). Multiplicando cada equação pela variável correspondente: \(2x^2=2y^2=2z^2=\lambda xyz=\lambda\). Logo \(x^2=y^2=z^2\), e como \(|xyz|=1\), \(x^2=y^2=z^2=1\). Com \(xyz=1\): \((1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)\). Distância mínima \(\sqrt3\). Não há distância máxima: a superfície se afasta indefinidamente.

**Passo 3 (4.12).** Com \(z=1\), \(x^2+y^2=9\) e \(f=x^2y+1=(9-y^2)y+1=9y-y^3+1\), \(y\in[-3,3]\). \(f'=9-3y^2=0\Rightarrow y=\pm\sqrt3\). \(f(\sqrt3)=6\sqrt3+1\) (máximo), \(f(-\sqrt3)=1-6\sqrt3\) (mínimo); nos extremos \(y=\pm3\), \(f=1\). Pontos: máximo em \((\pm\sqrt6,\sqrt3,1)\), mínimo em \((\pm\sqrt6,-\sqrt3,1)\).

**Resposta:** 4.10) \(2-\sqrt3\); 4.11) os quatro pontos acima, distância \(\sqrt3\); 4.12) máx. \(1+6\sqrt3\), mín. \(1-6\sqrt3\).
Palavras: exercício 4.10 exercício 4.11 exercício 4.12 distância mínima esfera superfície mais próxima da origem interseção plano esfera

## lv-c4-ex4-13 | exercicio | Exercício 4.13: lei de Snell pelo princípio de Fermat e Lagrange
Páginas: livro, p. 178 (gabarito p. 456)
Enunciado:
Um raio de luz vai de \(A\) (no ar, velocidade \(V_1\)) até \(B\) (na água, velocidade \(V_2\)) passando pela interface. Pelo princípio de Fermat o tempo é mínimo. Demonstre a lei de Snell \(\dfrac{\operatorname{sen}\alpha}{\operatorname{sen}\beta}=\dfrac{V_1}{V_2}\).
Resolução:
**Estratégia:** escreva o tempo como função dos deslocamentos horizontais em cada meio, com a soma fixada, e use Lagrange.

**Passo 1.** Seja \(a\) a altura de \(A\) acima da interface, \(b\) a profundidade de \(B\) e \(d\) o afastamento horizontal total. Se o raio percorre \(x_1\) na horizontal no ar e \(x_2\) na água, então \(x_1+x_2=d\). O tempo: \(t=\dfrac{\sqrt{a^2+x_1^2}}{V_1}+\dfrac{\sqrt{b^2+x_2^2}}{V_2}\).

**Passo 2.** Lagrange com \(g=x_1+x_2-d=0\): \(\dfrac{x_1}{V_1\sqrt{a^2+x_1^2}}=\lambda\) e \(\dfrac{x_2}{V_2\sqrt{b^2+x_2^2}}=\lambda\).

**Passo 3.** Como \(\operatorname{sen}\alpha=\dfrac{x_1}{\sqrt{a^2+x_1^2}}\) (ângulo com a normal no ar) e \(\operatorname{sen}\beta=\dfrac{x_2}{\sqrt{b^2+x_2^2}}\), as duas equações dizem \(\dfrac{\operatorname{sen}\alpha}{V_1}=\dfrac{\operatorname{sen}\beta}{V_2}\), isto é, \(\dfrac{\operatorname{sen}\alpha}{\operatorname{sen}\beta}=\dfrac{V_1}{V_2}\).

**Passo 4 (mínimo).** \(t\) é convexa em \((x_1,x_2)\), então o ponto crítico é mínimo.

**Resposta:** \(\dfrac{\operatorname{sen}\alpha}{\operatorname{sen}\beta}=\dfrac{V_1}{V_2}\).
Palavras: exercício 4.13 lei de Snell princípio de Fermat refração tempo mínimo Lagrange

## lv-c4-ex4-14-18 | exercicio | Exercícios 4.14 a 4.18: caixas inscritas, caixa no plano, caixas com papelão e triângulo de área máxima
Páginas: livro, p. 178 (gabarito pp. 456-457)
Enunciado:
4.14: maior caixa inscrita em \(\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}+\tfrac{z^2}{c^2}=1\) e a razão entre volumes. 4.15: maior caixa no 1º octante com um vértice em \(x+2y+3z=6\). 4.16: dois caixotes iguais com uma face comum feitos com 900 cm² de papelão; volume máximo. 4.17: triângulo de área máxima com perímetro fixo é equilátero. 4.18: maior retângulo inscrito na elipse e razão das áreas.
Resolução:
**Estratégia:** maximize volume ou área com a restrição dada.

**Passo 1 (4.14).** \(V=8xyz\). \(\nabla V=\lambda\nabla g\): \(8yz=\lambda\tfrac{2x}{a^2}\), \(8xz=\lambda\tfrac{2y}{b^2}\), \(8xy=\lambda\tfrac{2z}{c^2}\). Multiplicando cada uma pela variável: \(\tfrac{x^2}{a^2}=\tfrac{y^2}{b^2}=\tfrac{z^2}{c^2}=\tfrac13\). \(V=8\cdot\tfrac{abc}{3\sqrt3}\). Razão: \(\dfrac{\tfrac43\pi abc}{\tfrac{8abc}{3\sqrt3}}=\dfrac{\pi\sqrt3}{2}\).

**Passo 2 (4.15).** \(V=xyz\), \(x+2y+3z=6\). \(yz=\lambda\), \(xz=2\lambda\), \(xy=3\lambda\). Então \(x=2y\) e \(x=3z\); \(x=2y=3z=t\) e \(3t=6\Rightarrow t=2\): \(x=2\), \(y=1\), \(z=\tfrac23\). \(V=\tfrac43\).

**Passo 3 (4.16).** Cada caixote mede \(x\times y\times z\) e eles compartilham uma face \(y\times z\). O material é o da caixa externa \(2x\times y\times z\) mais a divisória: \(S=4xy+4xz+3yz=900\). Maximize \(V=2xyz\): \(2yz=\lambda(4y+4z)\), \(2xz=\lambda(4x+3z)\), \(2xy=\lambda(4x+3y)\). As duas últimas dão \(z=y\). Da primeira, \(\lambda=\tfrac y4\); da segunda, \(x=\tfrac34y\). Em \(S\): \(8xy+3y^2=9y^2=900\Rightarrow y=z=10\), \(x=7{,}5\). **Volume total** \(=2\cdot7{,}5\cdot10\cdot10=1500\) cm³.

**Passo 4 (4.17).** Pela fórmula de Heron, \(A^2=s(s-a)(s-b)(s-c)\) com \(s=\tfrac p2\) fixo. Seja \(u=s-a\), \(v=s-b\), \(w=s-c\); \(u+v+w=3s-2s=s\) (constante). Maximizar \(uvw\) com \(u+v+w=s\): \(vw=\lambda\), \(uw=\lambda\), \(uv=\lambda\), logo \(u=v=w=\tfrac s3\) e \(a=b=c=\tfrac p3\): equilátero.

**Passo 5 (4.18).** \(A=4xy\) com \(\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}=1\): \(\tfrac{x^2}{a^2}=\tfrac{y^2}{b^2}=\tfrac12\), \(x=\tfrac a{\sqrt2}\), \(y=\tfrac b{\sqrt2}\), \(A=2ab\). Razão elipse/retângulo: \(\dfrac{\pi ab}{2ab}=\dfrac\pi2\).

**Resposta:** 4.14) \(V=\tfrac{8abc}{3\sqrt3}\), razão \(\tfrac{\pi\sqrt3}2\); 4.15) \(\tfrac43\); 4.16) caixotes \(7{,}5\times10\times10\) cm (a face comum \(10\times10\)), volume total \(1500\ \text{cm}^3\); 4.17) equilátero; 4.18) \(2ab\) e razão \(\tfrac\pi2\).
Palavras: exercício 4.14 exercício 4.15 exercício 4.16 exercício 4.17 exercício 4.18 caixa inscrita elipsoide maior volume papelão Heron triângulo equilátero retângulo inscrito na elipse

## lv-c4-ex4-19-21 | exercicio | Exercícios 4.19 a 4.21: distância na interseção, cone de volume máximo e extremos de 9xyz no elipsoide
Páginas: livro, p. 178 (gabarito p. 457)
Enunciado:
4.19: no paraboloide \(z=x^2+y^2-2\) e no plano \(x+y+z=4\), os pontos de menor e maior distância à origem. 4.20: cone sólido de volume máximo feito com 100 u² de papelão. 4.21: extremos de \(f=9xyz\) no elipsoide \(\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}+\tfrac{z^2}{c^2}=1\).
Resolução:
**Estratégia (4.19):** a interseção é uma curva fechada (elipse); os extremos da distância estão nos eixos de simetria \(x=y\) e \(x=-y\). Em 4.20 e 4.21 use Lagrange.

**Passo 1 (4.19).** Com \(x=y=t\): \(z=2t^2-2\) e o plano dá \(2t+2t^2-2=4\Rightarrow t^2+t-3=0\Rightarrow t=\tfrac{-1\pm\sqrt{13}}{2}\). Então \(z=2t^2-2=4-2t=5\mp\sqrt{13}\). Distância ao quadrado \(2t^2+z^2\): para \(t=\tfrac{-1+\sqrt{13}}2\), cerca de \(5{,}34\) (**mínimo**); para \(t=\tfrac{-1-\sqrt{13}}2\), cerca de \(84{,}7\) (**máximo**). Com \(y=-x\): \(z=4\), \(x^2=3\), distância ao quadrado \(22\), valor intermediário.

**Passo 2 (4.20).** Considere o cone fechado (lateral + base): \(S=\pi r^2+\pi r\,l=100\) com \(l=\sqrt{r^2+h^2}\) e \(V=\tfrac13\pi r^2h\). A condição de Lagrange leva a \(h=2\sqrt2\,r\) (e \(l=3r\)). Então \(S=4\pi r^2=100\Rightarrow r=\tfrac5{\sqrt\pi}\) e \(h=\tfrac{10\sqrt2}{\sqrt\pi}\). \(V=\tfrac13\pi\cdot\tfrac{25}{\pi}\cdot\tfrac{10\sqrt2}{\sqrt\pi}=\dfrac{250\sqrt2}{3\sqrt\pi}\approx66{,}5\) u³.

**Passo 3 (4.21).** Como em 4.14: \(\tfrac{x^2}{a^2}=\tfrac{y^2}{b^2}=\tfrac{z^2}{c^2}=\tfrac13\). \(|xyz|=\tfrac{abc}{3\sqrt3}\), então \(f_{\max}=9\cdot\tfrac{abc}{3\sqrt3}=\sqrt3\,abc\) (com sinais de \(x,y,z\) de produto positivo) e \(f_{\min}=-\sqrt3\,abc\) (produto negativo).

**Resposta:** 4.19) mínimo em \(\bigl(\tfrac{-1+\sqrt{13}}2,\tfrac{-1+\sqrt{13}}2,5-\sqrt{13}\bigr)\), máximo em \(\bigl(\tfrac{-1-\sqrt{13}}2,\tfrac{-1-\sqrt{13}}2,5+\sqrt{13}\bigr)\); 4.20) \(V_{\max}=\tfrac{250\sqrt2}{3\sqrt\pi}\); 4.21) \(\pm\sqrt3\,abc\).
Palavras: exercício 4.19 exercício 4.20 exercício 4.21 paraboloide plano distância cone volume máximo área de papelão elipsoide Lagrange

## lv-c4-ex4-22-25 | exercicio | Exercícios 4.22 a 4.25: extremos pela definição, caixa cilíndrica de menor custo e forma quadrática geral
Páginas: livro, p. 179 (gabarito pp. 457-458)
Enunciado:
4.22: pontos extremais de \(x^2+y^4\) e de \(4-x^4\). 4.24: caixa cilíndrica de volume \(100\) cm³; lateral custa 2 reais/cm², base e tampa 3 reais/cm²; dimensões de custo mínimo. 4.25: para \(F=ax^2+2bxy+cy^2+2dx+2ey+f\), prove (A) \(ac-b^2>0,a>0\Rightarrow\) mínimo; (B) \(ac-b^2>0,a<0\Rightarrow\) máximo; (C) \(ac-b^2<0\Rightarrow\) sela; (D) \(F(x_0,y_0)=dx_0+ey_0+f\).
Resolução:
**Estratégia:** use a definição de extremo quando o teste do Hessiano é inconclusivo; modele o custo com Lagrange ou substituição.

**Passo 1 (4.22a).** \(f=x^2+y^4\ge0=f(0,0)\): \((0,0)\) é **mínimo** (global).

**Passo 2 (4.22b).** \(f=4-x^4\le4\), e \(f(0,y)=4\) para todo \(y\). Todos os pontos da reta \(x=0\) são **máximos** (locais e globais, não estritos).

**Passo 3 (4.24).** \(V=\pi r^2h=100\Rightarrow h=\tfrac{100}{\pi r^2}\). Custo \(C=2\cdot2\pi rh+3\cdot2\pi r^2=4\pi rh+6\pi r^2=\tfrac{400}{r}+6\pi r^2\). \(C'=-\tfrac{400}{r^2}+12\pi r=0\Rightarrow r^3=\tfrac{100}{3\pi}\Rightarrow r=\sqrt[3]{\tfrac{100}{3\pi}}\approx2{,}2\) cm. \(\tfrac hr=\tfrac{100}{\pi r^3}=3\Rightarrow h=3r\approx6{,}6\) cm. \(C''>0\): mínimo.

**Passo 4 (4.25).** \(F_x=2(ax+by+d)\), \(F_y=2(bx+cy+e)\). O sistema \(ax+by=-d\), \(bx+cy=-e\) tem solução única \((x_0,y_0)\) quando \(ac-b^2\ne0\). O Hessiano é constante: \(\begin{pmatrix}2a&2b\\2b&2c\end{pmatrix}\), de determinante \(4(ac-b^2)\). (A) \(\det>0\) e \(F_{xx}=2a>0\): mínimo. (B) \(\det>0\) e \(a<0\): máximo. (C) \(\det<0\): sela. (D) Usando \(ax_0+by_0=-d\) e \(bx_0+cy_0=-e\): \(F(x_0,y_0)=x_0(ax_0+by_0)+y_0(bx_0+cy_0)+2dx_0+2ey_0+f=-dx_0-ey_0+2dx_0+2ey_0+f=dx_0+ey_0+f\).

**Resposta:** 4.22) mínimo \((0,0)\); reta \(x=0\) de máximos; 4.24) \(r=\sqrt[3]{\tfrac{100}{3\pi}}\), \(h=3r\); 4.25) demonstrado.
Palavras: exercício 4.22 exercício 4.24 exercício 4.25 extremos pela definição custo mínimo cilindro forma quadrática teste do hessiano geral

## lv-c4-ex4-26 | exercicio | Exercício 4.26: foguete de três estágios (roteiro de otimização)
Páginas: livro, p. 179
Enunciado:
Um foguete de três estágios precisa atingir uma velocidade desejada com a menor massa total. Determine as massas dos três estágios (veja a referência [21] do livro).
Resolução:
**Estratégia:** o enunciado remete a uma referência do livro e não traz os dados numéricos; aqui está a estrutura de resolução com multiplicadores de Lagrange.

**Passo 1 (modelo).** Seja \(M_i\) a massa do foguete quando o estágio \(i\) é ligado (estágio \(i\), os de cima e a carga útil), com \(M_4=m_P\). O estágio \(i\) tem massa \(S_i=M_i-M_{i+1}\), da qual uma fração \(\varepsilon_i\) é estrutura (o resto é combustível). Seja \(c_i\) a velocidade de exaustão. Depois de queimar o combustível, a massa é \(\varepsilon_iS_i+M_{i+1}\), e a razão de massas do estágio é \(N_i=\dfrac{M_i}{\varepsilon_iS_i+M_{i+1}}\).

**Passo 2 (restrição).** A velocidade final é a soma dos ganhos (equação do foguete): \(v=\sum_{i=1}^3c_i\ln N_i\). Esta é a restrição \(g=0\).

**Passo 3 (objetivo).** Isolando, \(\dfrac{M_i}{M_{i+1}}=\dfrac{N_i(1-\varepsilon_i)}{1-\varepsilon_iN_i}\). Logo \(\ln M_1=\ln m_P+\sum_{i=1}^3\bigl[\ln N_i+\ln(1-\varepsilon_i)-\ln(1-\varepsilon_iN_i)\bigr]\). Minimizar \(M_1\) equivale a minimizar esta soma.

**Passo 4 (Lagrange).** \(\dfrac{\partial\ln M_1}{\partial N_i}=\dfrac1{N_i}+\dfrac{\varepsilon_i}{1-\varepsilon_iN_i}=\dfrac1{N_i(1-\varepsilon_iN_i)}\) e \(\dfrac{\partial g}{\partial N_i}=\dfrac{c_i}{N_i}\). A condição \(\nabla\ln M_1=\lambda\nabla g\) dá \(\dfrac1{1-\varepsilon_iN_i}=\lambda c_i\), isto é, \(N_i=\dfrac1{\varepsilon_i}\Bigl(1-\dfrac1{\lambda c_i}\Bigr)\). O valor de \(\lambda\) sai da restrição \(\sum c_i\ln N_i=v\). Se os três estágios têm o mesmo \(c\) e o mesmo \(\varepsilon\), as razões são iguais: \(N_1=N_2=N_3=e^{v/(3c)}\).

**Observação:** para dar números, use os valores de \(c\), \(\varepsilon\), \(v\) e \(m_P\) do material de apoio do livro. A estrutura de multiplicadores de Lagrange acima é o que o exercício pede.
Palavras: exercício 4.26 foguete de três estágios otimização massa total Lagrange velocidade de exaustão razão de massa
