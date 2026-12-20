---
id: livro-c3-cap5d
titulo: Cálculo II · Livro de Cálculo III (Villanueva e Carrion), capítulo 5: mudança de variáveis, volumes e integrais triplas, exercícios 5.21 a 5.31 resolvidos
disciplina: Cálculo II
assunto: mudança de variáveis em integral dupla, jacobiano, volumes sob superfícies, integral tripla em coordenadas cartesianas, volume de sólidos limitados por superfícies
origem: Exercícios propostos 5.21 a 5.31 do capítulo 5 do livro Cálculo III: Funções de Várias Variáveis (Villanueva e Carrion, UFRN, 2024), pp. 266-268, com o gabarito das pp. 460-462. Resoluções escritas passo a passo pelo Claude Code em 20/12/2026 e conferidas numericamente; onde o gabarito impresso difere, o item avisa.
selo: resolução passo a passo baseada no gabarito do livro, não revisada pelo professor
---

## lv-c5-ex5-21-22 | exercicio | Exercícios 5.21 e 5.22: volumes sobre regiões limitadas por retas
Páginas: livro, p. 266 (gabarito p. 460)
Enunciado:
5.21: volume do sólido com base limitada por \(y=x\), \(y=-2x\), \(y=2-2x\), \(y=x-2\), \(z=0\), e topo \(z=x^2+y^2\). 5.22: volume do sólido com base limitada por \(y=x\), \(y=-x\), \(y=x-2\), \(y=2-x\) e topo \(z=x-y\).
Resolução:
**Estratégia:** quando a base é um paralelogramo ou losango, use as próprias retas como novas coordenadas.

**Passo 1 (5.21).** Tome \(u=y-x\) e \(v=y+2x\). As retas \(y=x\) e \(y=x-2\) viram \(u=0\) e \(u=-2\). As retas \(y=-2x\) e \(y=2-2x\) viram \(v=0\) e \(v=2\). Logo \(u\in[-2,0]\), \(v\in[0,2]\). Invertendo, \(x=\frac{v-u}3\), \(y=\frac{2u+v}3\), e \(dx\,dy=\frac13du\,dv\) (o determinante de \((u,v)\) em \((x,y)\) vale 3).

**Passo 2.** \(x^2+y^2=\frac{(v-u)^2+(2u+v)^2}9=\frac{5u^2+2uv+2v^2}9\). Então \(V=\frac1{27}\int_{-2}^0\int_0^2(5u^2+2uv+2v^2)dv\,du\). A integral interna em v é \(10u^2+4u+\frac{16}3\). Em u: \(10\cdot\frac83-8+\frac{32}3=\frac{80-24+32}3=\frac{88}3\). Logo \(V=\frac{88}{81}\).

**Passo 3 (5.22).** A região é o losango de vértices \((0,0),(1,1),(2,0),(1,-1)\), de área 2 e simétrico em torno do eixo x. A integral de \(y\) sobre uma região simétrica em y é 0. Então \(V=\iint x\,dA=\bar x\cdot\text{área}=1\cdot2=2\). Nessa região \(x-y\ge0\), então é de fato altura.

**Resposta:** 5.21) \(\frac{88}{81}\); 5.22) 2.
Palavras: exercício 5.21 exercício 5.22 volume mudança de variáveis jacobiano paralelogramo losango retas simetria

## lv-c5-ex5-23-24 | exercicio | Exercícios 5.23 e 5.24: integrais duplas com mudança de variáveis
Páginas: livro, p. 266 (gabarito p. 460)
Enunciado:
5.23: (1) \(\iint\ln(x^2+y^2)\,dx\,dy\) no 1º quadrante entre \(x^2+y^2=1\) e \(x^2+y^2=4\); (2) \(\iint e^{\frac{y+2x}{y-2x}}dx\,dy\) no triângulo de vértices \((0,0),(-1,0),(0,2)\); (3) \(\iint(x+y)\operatorname{sen}^2(x-y)\,dx\,dy\) no paralelogramo de vértices \((\pi,0),(2\pi,\pi),(\pi,2\pi),(0,\pi)\). 5.24: \(\iint x\,dx\,dy\) na região entre \(y=4-(x-2)^2\) e \(y=x^2-2x\).
Resolução:
**Estratégia:** polares no item 1; no 2 e 3, \(u\) e \(v\) iguais aos argumentos do integrando; no 5.24, limites diretos.

**Passo 1 (1).** \(\int_0^{\pi/2}\int_1^2\ln(r^2)\,r\,dr\,d\theta=\frac\pi2\cdot2\int_1^2r\ln r\,dr\). \(\int r\ln r=\frac{r^2}2\ln r-\frac{r^2}4\), de 1 a 2: \(2\ln2-1+\frac14\). Total \(\pi(2\ln2-\frac34)=\frac\pi4(4\ln4-3)\).

**Passo 2 (2).** Com \(u=y+2x\) e \(v=y-2x\): os vértices vão a \((0,0)\), \((-2,2)\), \((2,2)\), então \(v\in[0,2]\), \(u\in[-v,v]\). O determinante de \((u,v)\) em \((x,y)\) é 4, logo \(dx\,dy=\frac14du\,dv\). \(\int_{-v}^ve^{u/v}du=v(e-e^{-1})\). \(\frac14\int_0^2v(e-e^{-1})dv=\frac{e-e^{-1}}2\).

**Passo 3 (3).** Com \(u=x+y\) e \(v=x-y\): \(u\in[\pi,3\pi]\), \(v\in[-\pi,\pi]\), \(dx\,dy=\frac12du\,dv\). \(\frac12\int_\pi^{3\pi}u\,du\int_{-\pi}^\pi\operatorname{sen}^2v\,dv=\frac12\cdot4\pi^2\cdot\pi=2\pi^3\).

**Passo 4 (5.24).** As curvas se cruzam em \(x=0\) e \(x=3\) (de \(4-(x-2)^2=x^2-2x\) sai \(2x^2-6x=0\)). Para \(0\le x\le3\), a parábola de cima é \(4-(x-2)^2=4x-x^2\), então a altura é \((4x-x^2)-(x^2-2x)=6x-2x^2\). \(\int_0^3x(6x-2x^2)dx=\bigl[2x^3-\frac{x^4}2\bigr]_0^3=54-\frac{81}2=\frac{27}2\).

**Resposta:** \(\frac\pi4(4\ln4-3)\); \(\frac{e-e^{-1}}2\); \(2\pi^3\); \(\frac{27}2\).
Palavras: exercício 5.23 exercício 5.24 mudança de variáveis polares logaritmo exponencial paralelogramo triângulo jacobiano

## lv-c5-ex5-25-28 | exercicio | Exercícios 5.25 a 5.28: volumes e áreas variadas
Páginas: livro, pp. 266-267 (gabarito p. 461)
Enunciado:
5.25: volume do sólido dentro do cilindro de raio 2, acima de \(z=0\) e abaixo de \(z=4-y\). 5.26: área limitada por \(y+6=x^2\), \(y=x\) e o eixo x (figura 5.86). 5.27: volume entre \(z=a\cos x\) e \(z=a-a\cos x\), \(0\le y\le1\). 5.28: volume do cilindro vertical, \(z\in[-4,4]\), cuja seção é a cardioide \(r=a(1-\cos\theta)\).
Resolução:
**Estratégia:** descreva a base, depois integre a altura sobre ela.

**Passo 1 (5.25).** \(\iint_{r\le2}(4-y)dA=4\cdot4\pi-\iint y\,dA=16\pi-0=16\pi\), pois \(y\) é ímpar no disco.

**Passo 2 (5.26).** A região da figura fica acima da parábola \(y=x^2-6\), abaixo do eixo x e, para \(x<0\), abaixo da reta \(y=x\); isto é, \(x^2-6\le y\le\min(x,0)\). A reta cruza a parábola em \(x=-2\) (e em \(x=3\), fora da região). Para \(-2\le x\le0\): \(\int(x-x^2+6)dx=-2-\frac83+12=\frac{22}3\). Para \(0\le x\le\sqrt6\): \(\int(6-x^2)dx=6\sqrt6-2\sqrt6=4\sqrt6\). Área \(=\frac{22}3+4\sqrt6=\frac{22+12\sqrt6}3\).

**Passo 3 (5.27).** As superfícies se cruzam em \(\cos x=\frac12\), isto é, \(x=\pm\frac\pi3\). Entre elas, \(a\cos x\ge a-a\cos x\). Volume \(=1\cdot\int_{-\pi/3}^{\pi/3}(2a\cos x-a)dx=4a\operatorname{sen}\frac\pi3-\frac{2\pi a}3=2a\sqrt3-\frac{2\pi a}3\).

**Passo 4 (5.28).** Área da cardioide: \(\frac12\int_0^{2\pi}a^2(1-\cos\theta)^2d\theta=\frac{3\pi a^2}2\). Altura 8: volume \(=8\cdot\frac{3\pi a^2}2=12\pi a^2\).

**Resposta:** \(16\pi\); \(\frac{22+12\sqrt6}3\); \(2\sqrt3a-\frac{2\pi a}3\); \(12\pi a^2\).
Palavras: exercício 5.25 exercício 5.26 exercício 5.27 exercício 5.28 volume cilindro plano inclinado área parábola cardioide

## lv-c5-ex5-29 | exercicio | Exercício 5.29: verdadeiro ou falso
Páginas: livro, p. 267 (gabarito p. 461)
Enunciado:
(a) Para \(x=ar\cos\theta,\ y=br\operatorname{sen}\theta\), o jacobiano é \(J=abr\). (b) O volume do sólido limitado pelo cilindro parabólico \(x=-1+y^2\), \(-4\le z\le4\) e o plano \(x=8\) é \(\int_{-3}^3\int_{-1+y^2}^8dx\,dy\). (c) \(\int_{-1/\sqrt2}^{1/\sqrt2}\int_{x^2}^{1-x^2}dy\,dx=\int_{1/2}^1\int_{-\sqrt{1-y}}^{\sqrt{1-y}}dx\,dy+\int_0^{1/2}\int_{-\sqrt y}^{\sqrt y}dx\,dy\) e representa a área de uma região plana entre duas curvas.
Resolução:
**Estratégia:** teste cada afirmação com o cálculo ou com a figura.

**Passo 1 (a): verdadeira.** \(\frac{\partial(x,y)}{\partial(r,\theta)}=\begin{vmatrix}a\cos\theta&-ar\operatorname{sen}\theta\\b\operatorname{sen}\theta&br\cos\theta\end{vmatrix}=abr(\cos^2\theta+\operatorname{sen}^2\theta)=abr\).

**Passo 2 (b): falsa.** A integral dupla dada calcula só a área da região do plano xy (\(\int_{-3}^3(9-y^2)dy=36\)), sem a altura. O volume pedido exige multiplicar pela altura 8: \(8\cdot36=288\). O limite \(y\in[-3,3]\) está certo (\(8=-1+y^2\Rightarrow y=\pm3\)).

**Passo 3 (c): verdadeira.** A região está entre \(y=x^2\) e \(y=1-x^2\), \(|x|\le\frac1{\sqrt2}\). As curvas se cruzam em \(y=\frac12\). Cortando por faixas horizontais: para \(0\le y\le\frac12\), x vai de \(-\sqrt y\) a \(\sqrt y\); para \(\frac12\le y\le1\), x vai de \(-\sqrt{1-y}\) a \(\sqrt{1-y}\). A soma é a mesma região. Sua área é \(2\int_0^{1/\sqrt2}(1-2x^2)dx=2\bigl(\frac1{\sqrt2}-\frac{2}{3\cdot2\sqrt2}\bigr)=\frac{2\sqrt2}3\).

**Resposta:** (a) V; (b) F (falta a altura; o volume é 288); (c) V (área \(\frac{2\sqrt2}3\)).
Palavras: exercício 5.29 verdadeiro falso jacobiano elíptico cilindro parabólico volume área inversão da ordem

## lv-c5-ex5-30 | exercicio | Exercício 5.30: quatro integrais triplas
Páginas: livro, p. 267 (gabarito p. 461)
Enunciado:
Calcule \(\iiint_Df\,dV\): (1) \(f=xyz\), \(D=[0,2]\times[0,4]\times[0,6]\); (2) \(f=x^2y^2\), \(-2\le x\le2\), \(x^2\le y\le4\), \(0\le z\le x+y\); (3) \(f=(x+y)z\), \(-1\le y\le1\), \(y-1\le x\le1-y\), \(0\le z\le3\); (4) \(f=x^2+y^2\), \(x^2+y^2\le4\), \(-4\le z\le4\).
Resolução:
**Estratégia:** integre de dentro para fora; no último item, use cilíndricas.

**Passo 1 (1).** Em caixa, o integrando é produto: \(\int_0^2x\,dx\cdot\int_0^4y\,dy\cdot\int_0^6z\,dz=2\cdot8\cdot18=288\).

**Passo 2 (2).** Em z: o fator é \(x+y\). \(\int_{x^2}^4x^2y^2(x+y)dy=x^3\frac{64-x^6}3+x^2\frac{256-x^8}4\). A parte com \(x^3\) é ímpar e se anula em \([-2,2]\). Resta \(\int_{-2}^2\bigl(64x^2-\frac{x^{10}}4\bigr)dx=2\bigl(\frac{512}3-\frac{512}{11}\bigr)=\frac{8192}{33}\). (Observação: para \(-1<x<0\), há pontos com \(x+y<0\), em que a "altura" é negativa; a integral calcula o valor com sinal.)

**Passo 3 (3).** Em z: \(\int_0^3z\,dz=\frac92\). Em x, \(\int_{y-1}^{1-y}(x+y)dx=2y(1-y)\). Em y: \(\int_{-1}^1(2y-2y^2)dy=-\frac43\). Resultado: \(\frac92\cdot\bigl(-\frac43\bigr)=-6\).

**Passo 4 (4).** \(\int_{-4}^4dz\int_0^{2\pi}\int_0^2r^2\cdot r\,dr\,d\theta=8\cdot2\pi\cdot4=64\pi\).

**Resposta:** 288; \(\frac{8192}{33}\); −6; \(64\pi\).
**Atenção ao gabarito do livro:** o livro imprime 288 no item 1 e o valor do item 2 na forma \(2^{10}\bigl(\frac13-\frac1{11}\bigr)=\frac{8192}{33}\); ambos conferem com o cálculo acima.
Palavras: exercício 5.30 integral tripla caixa região parábola cilíndricas produto simetria ímpar

## lv-c5-ex5-31 | exercicio | Exercício 5.31: volumes por integral tripla
Páginas: livro, pp. 267-268 (gabarito p. 461)
Enunciado:
Calcule \(\iiint_Ddx\,dy\,dz\) (o volume) para: (1) \(0\le z\le\sqrt{4-x^2-y^2}\); (2) \(0\le z\le h\), \(4\le x^2+y^2\le9\); (3) sólido limitado por \(x=-1+y^2\), \(x=8\), \(-4\le z\le4\); (4) limitado pelo cilindro hiperbólico \(\frac{y^2}{a^2}-\frac{x^2}{b^2}=1\), \(0\le z\le h\) e \(|y|=2a\); (5) limitado por \(z=4-4\sqrt{x^2+y^2}\) e \(z=0\); (6) limitado por \(z=x^2+2y^2\) e \(z+4y+2x=4\).
Resolução:
**Estratégia:** volume é o produto da área da base pela altura em casos simples, ou a integral da diferença entre as superfícies.

**Passo 1 (1).** Meia bola de raio 2: \(\frac12\cdot\frac43\pi\cdot8=\frac{16\pi}3\).

**Passo 2 (2).** Coroa circular de área \(\pi(9-4)=5\pi\), altura h: \(5\pi h\).

**Passo 3 (3).** Base no plano xy: \(-1+y^2\le x\le8\), com \(y\in[-3,3]\), de área 36. Altura 8: volume 288.

**Passo 4 (4).** A região do plano é \(a\sqrt{1+x^2/b^2}\le|y|\le2a\), que exige \(|x|\le\sqrt3b\). Área \(=2\int_{-\sqrt3b}^{\sqrt3b}\bigl(2a-a\sqrt{1+x^2/b^2}\bigr)dx\). Com \(x=bt\): \(2ab\int_{-\sqrt3}^{\sqrt3}(2-\sqrt{1+t^2})dt=2ab\bigl(4\sqrt3-2\sqrt3-\ln(2+\sqrt3)\bigr)=ab\bigl(4\sqrt3-2\ln(2+\sqrt3)\bigr)\). Multiplique por h.

**Passo 5 (5).** Cone de altura 4 e raio 1: \(\frac13\pi\cdot1\cdot4=\frac{4\pi}3\).

**Passo 6 (6).** As superfícies se cruzam em \(x^2+2x+2y^2+4y=4\), isto é, \((x+1)^2+2(y+1)^2=7\). O volume é \(\iint[7-(x+1)^2-2(y+1)^2]dA\) sobre essa elipse, de semieixos \(\sqrt7\) e \(\sqrt{7/2}\). Para um paraboloide elíptico, vale metade do cilindro: \(\frac12\cdot\pi\sqrt7\sqrt{7/2}\cdot7=\frac{49\pi}{2\sqrt2}=\frac{49\sqrt2\pi}4\).

**Resposta:** \(\frac{16\pi}3\); \(5\pi h\); 288; \(abh(4\sqrt3-2\ln(2+\sqrt3))\); \(\frac{4\pi}3\); \(\frac{49\sqrt2\pi}4\).
**Atenção ao gabarito do livro:** o livro imprime, no item (4), uma expressão com \(14\sqrt{13}\) e, no item (6), "1,49\(\pi\sqrt2/2\)", que parecem erros de impressão. A conta acima, conferida numericamente, dá os valores da resposta.
Palavras: exercício 5.31 volume integral tripla meia esfera coroa cilindro parabólico cilindro hiperbólico cone paraboloide elíptico
