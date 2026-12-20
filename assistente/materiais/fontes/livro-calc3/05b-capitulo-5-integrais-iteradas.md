---
id: livro-c3-cap5b
titulo: Cálculo II · Livro de Cálculo III (Villanueva e Carrion), capítulo 5: integrais duplas iteradas, inversão de ordem e integrais impróprias, exercícios 5.4 a 5.8 resolvidos
disciplina: Cálculo II
assunto: integrais iteradas, inversão da ordem de integração, integrais impróprias, regiões do tipo I e II, áreas, volumes sob superfícies, coordenadas polares
origem: Exercícios propostos 5.4 a 5.8 do capítulo 5 do livro Cálculo III: Funções de Várias Variáveis (Villanueva e Carrion, UFRN, 2024), pp. 263-264, com o gabarito das pp. 458-459. Resoluções escritas passo a passo pelo Claude Code em 20/12/2026 e conferidas numericamente; onde o gabarito impresso difere, o item avisa.
selo: resolução passo a passo baseada no gabarito do livro, não revisada pelo professor
---

## lv-c5-ex5-4a | exercicio | Exercício 5.4 (itens 1 a 6): integrais iteradas
Páginas: livro, p. 263 (gabarito p. 458)
Enunciado:
Calcule: (1) \(\int_0^1\int_1^2(x^2+y^2)\,dx\,dy\); (2) \(\int_3^4\int_1^2\frac{dx\,dy}{(x+y)^2}\); (3) \(\int_1^2\int_x^{\sqrt3x}xy\,dy\,dx\); (4) \(\int_0^{2\pi}\int_{a\operatorname{sen}\theta}^{a}\rho\,d\rho\,d\theta\); (5) \(\int_0^a\int_{x/a}^{x}\frac{x\,dy\,dx}{x^2+y^2}\); (6) \(\int_0^a\int_{y-a}^{2y}xy\,dx\,dy\).
Resolução:
**Estratégia:** faça a integral de dentro, tratando a outra variável como constante, e depois a de fora.

**Passo 1 (1).** \(\int_1^2(x^2+y^2)dx=\frac73+y^2\). Depois \(\int_0^1(\frac73+y^2)dy=\frac73+\frac13=\frac83\).

**Passo 2 (2).** \(\int_1^2\frac{dx}{(x+y)^2}=\frac1{1+y}-\frac1{2+y}\). Em y, de 3 a 4: \([\ln(1+y)-\ln(2+y)]_3^4=(\ln5-\ln6)-(\ln4-\ln5)=\ln\frac{25}{24}\).

**Passo 3 (3).** \(\int_x^{\sqrt3x}xy\,dy=x\cdot\frac{3x^2-x^2}{2}=x^3\). Depois \(\int_1^2x^3dx=\frac{15}4\).

**Passo 4 (4).** \(\int_{a\operatorname{sen}\theta}^a\rho\,d\rho=\frac{a^2(1-\operatorname{sen}^2\theta)}2=\frac{a^2\cos^2\theta}2\). Em \(\theta\): \(\frac{a^2}2\cdot\pi=\frac{\pi a^2}2\).

**Passo 5 (5).** Em y: \(\int_{x/a}^{x}\frac{x\,dy}{x^2+y^2}=\arctan1-\arctan\frac1a=\frac\pi4-\arctan\frac1a\), constante em x. Multiplique pelo comprimento \(a\): \(a\bigl(\frac\pi4-\arctan\frac1a\bigr)\).

**Passo 6 (6).** \(\int_{y-a}^{2y}xy\,dx=y\cdot\frac{4y^2-(y-a)^2}2=\frac{y(3y^2+2ay-a^2)}2\). Em y: \(\frac12\bigl(\frac{3a^4}4+\frac{2a^4}3-\frac{a^4}2\bigr)=\frac{11a^4}{24}\).

**Resposta:** \(\frac83\); \(\ln\frac{25}{24}\); \(\frac{15}4\); \(\frac{\pi a^2}2\); \(a(\frac\pi4-\arctan\frac1a)\); \(\frac{11a^4}{24}\).
Palavras: exercício 5.4 integral iterada integral dupla integral dupla simples polar arco tangente

## lv-c5-ex5-4b | exercicio | Exercício 5.4 (itens 7 e 8): inversão da ordem e integral com integrando ímpar
Páginas: livro, p. 263 (gabarito p. 458)
Enunciado:
7: inverta a ordem de integração de (a) \(\int_{-2}^{2}\int_{-\sqrt{1-y^2/4}}^{\sqrt{1-y^2/4}}f\,dx\,dy\); (b) \(\int_0^4\int_{-\sqrt x}^{\sqrt x}f\,dy\,dx\); (c) \(\int_{\pi/4}^{\pi/2}\int_{\cos x}^{\operatorname{sen}x}f\,dy\,dx\). 8: calcule \(\int_{-2}^{2}\int_0^1\frac{x\,e^{-x^2}}{1+2y}\,dy\,dx\).
Resolução:
**Estratégia:** desenhe a região, leia os novos limites começando por uma faixa horizontal (ou vertical) que atravessa a região.

**Passo 1 (7a).** A região é a elipse \(x^2+\frac{y^2}4\le1\). Com x por fora: \(x\in[-1,1]\), \(|y|\le2\sqrt{1-x^2}\).

**Passo 2 (7b).** A região é a parte interior da parábola \(y^2=x\), com \(0\le x\le4\). Com y por fora: \(y\in[-2,2]\) e \(x\) de \(y^2\) a 4.

**Passo 3 (7c).** A região está entre \(y=\cos x\) e \(y=\operatorname{sen}x\), com \(x\in[\frac\pi4,\frac\pi2]\). As curvas se cruzam em \((\frac\pi4,\frac{\sqrt2}2)\). Para \(y\in[0,\frac{\sqrt2}2]\), x vai de \(\arccos y\) até \(\frac\pi2\). Para \(y\in[\frac{\sqrt2}2,1]\), x vai de \(\arcsin y\) até \(\frac\pi2\). Logo \(I=\int_0^{\sqrt2/2}\int_{\arccos y}^{\pi/2}f\,dx\,dy+\int_{\sqrt2/2}^1\int_{\arcsin y}^{\pi/2}f\,dx\,dy\).

**Passo 4 (8).** O integrando é produto \(x e^{-x^2}\cdot\frac1{1+2y}\). A integral em x de \(xe^{-x^2}\) (função ímpar) no intervalo simétrico \([-2,2]\) é zero, então o resultado é 0.

**Resposta:** os novos limites acima; a integral do item 8 vale 0.
Palavras: exercício 5.4 inversão da ordem de integração trocar ordem elipse parábola função ímpar simetria

## lv-c5-ex5-5 | exercicio | Exercício 5.5: três integrais com regiões
Páginas: livro, p. 263 (gabarito p. 458)
Enunciado:
Calcule: (1) \(\int_0^2\int_1^3(x-3xy)\,dx\,dy\); (2) \(\int_{-1}^0\int_{y^2}^{-y}\sqrt{-xy}\,dx\,dy\); (3) \(\int_0^{2\pi}\int_0^{\cos x}y^2\,dy\,dx\). Desenhe os domínios.
Resolução:
**Estratégia:** a integral de dentro tem os limites que acompanham o primeiro diferencial. Em (1), dx vai de 1 a 3 e dy de 0 a 2.

**Passo 1 (1).** O retângulo é \(x\in[1,3]\), \(y\in[0,2]\). \(\int_1^3x(1-3y)dx=4(1-3y)\). Depois \(\int_0^24(1-3y)dy=4(2-6)=-16\).

**Passo 2 (2).** A região é \(y\in[-1,0]\), \(y^2\le x\le-y\) (entre a parábola \(x=y^2\) e a reta \(x=-y\)). Nela \(-xy\ge0\). Com \(y<0\), escreva \(-xy=x|y|\): \(\int_{y^2}^{-y}\sqrt{x|y|}\,dx=\sqrt{|y|}\cdot\frac23\bigl(|y|^{3/2}-|y|^3\bigr)=\frac23\bigl(y^2-|y|^{7/2}\bigr)\). Em y: \(\frac23\bigl(\frac13-\frac29\bigr)=\frac23\cdot\frac19=\frac2{27}\).

**Passo 3 (3).** \(\int_0^{\cos x}y^2dy=\frac{\cos^3x}3\). E \(\int_0^{2\pi}\cos^3x\,dx=0\) (a integral de \(\cos^3\) sobre um período inteiro se anula, pois \(\cos^3=\cos(1-\operatorname{sen}^2)\)).

**Resposta:** −16; \(\frac2{27}\); 0. (Em (3), se \(\cos x<0\) o limite superior é menor que o inferior e a integral interna é negativa, o que faz o resultado ser 0.)
Palavras: exercício 5.5 integral iterada região parábola reta raiz módulo cosseno ao cubo

## lv-c5-ex5-6 | exercicio | Exercício 5.6: integrais impróprias no plano
Páginas: livro, p. 264 (gabarito p. 459)
Enunciado:
Resolva: (a) \(\iint_{\mathbb R^2}\frac{xy}{(x^2+16)(y^2+64)}dx\,dy\); (b) \(\iint_{\mathbb R^2}\frac{xy}{x^4+y^4+4}dx\,dy\); (c) \(\int_{-4}^{5}\int_{-\sqrt3}^{\sqrt3}\frac{x^3y}{x^4+y^4+2}dx\,dy\); (d) \(\int_0^2\int_0^{\sqrt5}\frac{x-2y}{x^3+y^3}dx\,dy\).
Resolução:
**Estratégia:** olhe a simetria primeiro. Depois, em integrais impróprias, cheque se a integral converge de forma absoluta antes de concluir.

**Passo 1 (a).** O integrando é ímpar em x e em y. Em cada variável, \(\int\frac{x}{x^2+16}dx\) cresce como \(\ln|x|\) e não converge no sentido impróprio comum. Só existe o valor principal (limites simétricos \(\int_{-R}^R\)), que é 0 por simetria.

**Passo 2 (b).** Mesmo raciocínio: o integrando é ímpar em x. Em polares, \(|xy|/(x^4+y^4+4)\sim r^{-2}\) e \(\int^\infty r^{-2}\,r\,dr\) diverge (log). Valor principal: 0 por simetria.

**Passo 3 (c).** Aqui a integral é sobre um retângulo simétrico em x (\(-\sqrt3\) a \(\sqrt3\)), o integrando \(\frac{x^3y}{x^4+y^4+2}\) é ímpar em x e contínuo. Logo vale 0.

**Passo 4 (d).** Perto da origem, \(\frac{x-2y}{x^3+y^3}\) se comporta como \(r^{-2}\) vezes uma função do ângulo, \(\frac{\cos\theta-2\operatorname{sen}\theta}{\cos^3\theta+\operatorname{sen}^3\theta}\). Com \(dA=r\,dr\,d\theta\) fica \(\int\frac{dr}r\), que diverge, a menos que a integral do ângulo seja zero. Ela não é: usando a simetria \(\theta\to\frac\pi2-\theta\), o dobro da integral angular é \(-\int_0^{\pi/2}\frac{\cos\theta+\operatorname{sen}\theta}{\cos^3\theta+\operatorname{sen}^3\theta}d\theta<0\). A integral diverge (para \(-\infty\)).

**Resposta:** (a) 0 no sentido de valor principal; (b) 0 no sentido de valor principal; (c) 0; (d) diverge.
**Atenção ao gabarito do livro:** o livro imprime um valor não nulo (da ordem de \(\pi^2/32\)) para o item (a). Pelo cálculo acima, o integrando é ímpar e o resultado só pode ser 0 (valor principal); sem esse sentido, a integral não existe. Confira com o professor o que o enunciado pretende.
Palavras: exercício 5.6 integral imprópria plano R2 valor principal simetria ímpar divergente polar

## lv-c5-ex5-7 | exercicio | Exercício 5.7: função definida por partes
Páginas: livro, p. 264 (gabarito p. 459)
Enunciado:
\(f(x,y)=(x+y)^{-2}\) se \(x\le y\le2x\) e 0 nos demais pontos de \(\Omega=[1,2]\times[1,4]\). Indique onde f é não nula e calcule \(\iint_\Omega f\).
Resolução:
**Estratégia:** f só contribui na faixa entre as retas \(y=x\) e \(y=2x\). Restrinja a faixa ao retângulo.

**Passo 1.** Com \(x\in[1,2]\), temos \(y\in[x,2x]\subset[1,4]\). Então a região não nula é o trapézio de vértices \((1,1),(2,2),(2,4),(1,2)\) e o retângulo não corta nada a mais.

**Passo 2.** \(\int_x^{2x}\frac{dy}{(x+y)^2}=\frac1{2x}-\frac1{3x}=\frac1{6x}\).

**Passo 3.** \(\int_1^2\frac{dx}{6x}=\frac{\ln2}6\).

**Resposta:** \(\frac{\ln2}{6}\).
Palavras: exercício 5.7 função por partes região não nula trapézio integral dupla retângulo

## lv-c5-ex5-8 | exercicio | Exercício 5.8: cinco integrais duplas
Páginas: livro, p. 264 (gabarito p. 459)
Enunciado:
Calcule \(\iint_\Omega f\,dx\,dy\): (1) \(f=x^3y^2\), \(0\le x\le4\), \(-1\le y\le1\); (2) \(f=y^{-1}\ln(x+1)\), \(0\le x\le y-1\), \(1\le y\le4\); (3) \(f=e^{x+2y}\), \(0\le x\le2\), \(0\le y\le2x\); (4) \(f=xy\) no triângulo \(O(0,0)\), \(A(2,0)\), \(B(2,1)\); (5) \(f=y\cos(x+y)\), \(0\le x\le\pi\), \(0\le y\le x\).
Resolução:
**Estratégia:** monte os limites como o enunciado dá e escolha a ordem que deixa a integral de dentro fácil.

**Passo 1 (1).** \(\int_0^4x^3dx\cdot\int_{-1}^1y^2dy=64\cdot\frac23=\frac{128}3\).

**Passo 2 (2).** Troque a ordem: a região é \(0\le x\le3\), \(x+1\le y\le4\). Em y: \(\int_{x+1}^4\frac{dy}y=\ln4-\ln(x+1)\). Então \(\int_0^3\ln(x+1)(\ln4-\ln(x+1))dx\). Com \(u=x+1\): \(\ln4\int_1^4\ln u\,du-\int_1^4\ln^2u\,du\). \(\int\ln u=u\ln u-u\) dá \(4\ln4-3\). \(\int\ln^2u=u\ln^2u-2u\ln u+2u\) dá \(4\ln^24-8\ln4+8-2=4\ln^24-8\ln4+6\). Resultado: \(4\ln^24-3\ln4-4\ln^24+8\ln4-6=5\ln4-6=10\ln2-6\).

**Passo 3 (3).** \(\int_0^{2x}e^{2y}dy=\frac{e^{4x}-1}2\). Depois \(\int_0^2e^x\frac{e^{4x}-1}2dx=\frac12\bigl[\frac{e^{10}-1}5-(e^2-1)\bigr]=\frac25+\frac{e^{10}}{10}-\frac{e^2}2\).

**Passo 4 (4).** A região é \(0\le x\le2\), \(0\le y\le\frac x2\). \(\int_0^{x/2}xy\,dy=\frac{x^3}8\). Então \(\int_0^2\frac{x^3}8dx=\frac12\).

**Passo 5 (5).** \(\int_0^x y\cos(x+y)dy\): por partes, \(y\operatorname{sen}(x+y)+\cos(x+y)\) avaliado de 0 a x dá \(x\operatorname{sen}2x+\cos2x-\cos x\). Em x de 0 a \(\pi\): \(\int x\operatorname{sen}2x\,dx=-\frac{x\cos2x}2+\frac{\operatorname{sen}2x}4\to-\frac\pi2\); \(\int\cos2x=0\); \(\int\cos x=0\). Resultado: \(-\frac\pi2\).

**Resposta:** \(\frac{128}3\); \(10\ln2-6\); \(\frac25+\frac{e^{10}}{10}-\frac{e^2}2\); \(\frac12\); \(-\frac\pi2\).
Palavras: exercício 5.8 integral dupla inversão logaritmo exponencial triângulo partes cosseno
