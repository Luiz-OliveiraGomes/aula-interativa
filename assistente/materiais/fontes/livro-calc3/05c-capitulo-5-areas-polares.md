---
id: livro-c3-cap5c
titulo: Cálculo II · Livro de Cálculo III (Villanueva e Carrion), capítulo 5: áreas, volumes sob superfícies e coordenadas polares, exercícios 5.9 a 5.20 resolvidos
disciplina: Cálculo II
assunto: regiões entre curvas, áreas, volume sob uma superfície, lâmina com densidade, polares, lemniscata, cardioide, rosácea
origem: Exercícios propostos 5.9 a 5.20 do capítulo 5 do livro Cálculo III: Funções de Várias Variáveis (Villanueva e Carrion, UFRN, 2024), pp. 264-266, com o gabarito das pp. 459-461. Resoluções escritas passo a passo pelo Claude Code em 20/12/2026 e conferidas numericamente; onde o gabarito impresso difere, o item avisa.
selo: resolução passo a passo baseada no gabarito do livro, não revisada pelo professor
---

## lv-c5-ex5-9-11 | exercicio | Exercícios 5.9 a 5.11: integral em região, volume sob plano e massa de lâmina
Páginas: livro, pp. 264 (gabarito p. 459)
Enunciado:
5.9: \(\iint_\Omega(y+2)\,dA\) com \(\Omega\) limitada por (a) \(y=7\) e \(y=-1+2x^2\); (b) \(y=x\) e \(y=\sqrt x\). 5.10: volume sob \(f=3x+4y+4\) no retângulo \([1,2]\times[3,6]\). 5.11: massa da lâmina \(-1\le x\le1\), \(-2\le y\le2\) com densidade \(\sigma=|\cos x||y|\).
Resolução:
**Estratégia:** ache as interseções das curvas; integre primeiro na variável cujos limites são as curvas.

**Passo 1 (5.9a).** \(7=-1+2x^2\Rightarrow x=\pm2\). Para \(x\in[-2,2]\), y vai de \(2x^2-1\) até 7. \(\int(y+2)dy=\frac{(y+2)^2}2\), então a integral interna é \(\frac{81-(2x^2+1)^2}2\). Em x: \(\frac12\int_{-2}^2(80-4x^2-4x^4)dx=\frac12\bigl(320-\frac{64}3-\frac{256}5\bigr)\). Resultado \(\frac{1856}{15}\).

**Passo 2 (5.9b).** As curvas se cruzam em \(x=0\) e \(x=1\); nela \(x\le y\le\sqrt x\). \(\int_x^{\sqrt x}(y+2)dy=\frac{x-x^2}2+2(\sqrt x-x)\). Em x de 0 a 1: \(\frac12(\frac12-\frac13)+2(\frac23-\frac12)=\frac1{12}+\frac13=\frac5{12}\).

**Passo 3 (5.10).** Volume \(=\int_1^2\int_3^6(3x+4y+4)dy\,dx\). Em y: \(3x\cdot3+2(36-9)+12=9x+66\). Em x: \(\int_1^2(9x+66)dx=\frac{27}2+66=\frac{159}2\).

**Passo 4 (5.11).** A densidade se separa: \(\int_{-1}^1|\cos x|dx=2\operatorname{sen}1\) (pois \(\cos x>0\) em \([-1,1]\)) e \(\int_{-2}^2|y|dy=4\). Massa \(=8\operatorname{sen}1\).

**Resposta:** 5.9) \(\frac{1856}{15}\) e \(\frac5{12}\); 5.10) \(\frac{159}2\); 5.11) \(8\operatorname{sen}1\).
Palavras: exercício 5.9 exercício 5.10 exercício 5.11 integral dupla região entre curvas volume sob plano massa lâmina densidade módulo

## lv-c5-ex5-12 | exercicio | Exercício 5.12: áreas de cinco regiões
Páginas: livro, p. 264 (gabarito p. 459)
Enunciado:
Calcule a área limitada por: (a) \(y^2=2x\) e \(y=x\); (b) \(y^2=4ax\), \(y+x=3a\) e \(y=0\); (c) a lemniscata \(\rho^2=a^2\cos2\varphi\); (d) \(y=\operatorname{sen}x\), \(y=\cos x\) e \(x=0\); (e) \(r=1+2\cos\theta\) (\(-\frac{2\pi}3\le\theta\le\frac{2\pi}3\)) e \(r=-1+2\cos\theta\) (\(-\frac\pi3\le\theta\le\frac\pi3\)).
Resolução:
**Estratégia:** área \(=\iint dA\). Em coordenadas polares, a área limitada por \(r=r(\theta)\) é \(\frac12\int r^2d\theta\).

**Passo 1 (a).** Interseção: \(y^2=2y\Rightarrow y=0\) ou \(2\). Com y por fora, x vai de \(y^2/2\) até y: \(\int_0^2(y-\frac{y^2}2)dy=2-\frac43=\frac23\).

**Passo 2 (b).** A reta \(x=3a-y\) corta a parábola \(x=\frac{y^2}{4a}\) em \(y=2a\) (positivo). Com \(0\le y\le2a\): \(\int_0^{2a}\bigl(3a-y-\frac{y^2}{4a}\bigr)dy=6a^2-2a^2-\frac{2a^2}3=\frac{10a^2}3\).

**Passo 3 (c).** A lemniscata tem duas folhas; cada quarto é \(0\le\varphi\le\frac\pi4\). Área \(=4\cdot\frac12\int_0^{\pi/4}a^2\cos2\varphi\,d\varphi=2a^2\cdot\frac12=a^2\).

**Passo 4 (d).** As curvas se cruzam em \(x=\frac\pi4\). Para \(0\le x\le\frac\pi4\), \(\cos x\ge\operatorname{sen}x\). Área \(=\int_0^{\pi/4}(\cos x-\operatorname{sen}x)dx=\sqrt2-1\).

**Passo 5 (e).** A primeira curva é um limaçon cujo laço externo vai de \(-\frac{2\pi}3\) a \(\frac{2\pi}3\); a segunda é o laço interno, de \(-\frac\pi3\) a \(\frac\pi3\). A área pedida está entre os dois. Pela simetria em torno do eixo x: área \(=2\bigl[\frac12\int_0^{2\pi/3}(1+2\cos\theta)^2d\theta-\frac12\int_0^{\pi/3}(-1+2\cos\theta)^2d\theta\bigr]\). Primeiro termo: \(\frac12\bigl[3\theta+4\operatorname{sen}\theta+\operatorname{sen}2\theta\bigr]_0^{2\pi/3}=\pi+\frac{3\sqrt3}4\). Segundo: \(\frac12\bigl[3\theta-4\operatorname{sen}\theta+\operatorname{sen}2\theta\bigr]_0^{\pi/3}=\frac\pi2-\frac{3\sqrt3}4\). A área é \(2\bigl(\frac\pi2+\frac{3\sqrt3}2\bigr)=\pi+3\sqrt3\).

**Resposta:** (a) \(\frac23\); (b) \(\frac{10a^2}3\); (c) \(a^2\); (d) \(\sqrt2-1\); (e) \(\pi+3\sqrt3\).
**Atenção ao gabarito do livro:** o livro imprime \(\frac83\) no item (a); a conta acima, conferida numericamente, dá \(\frac23\). No item (e) o livro imprime \(3\sqrt3+3\) (ou algo próximo); o valor que a conta e a integração numérica dão é \(\pi+3\sqrt3\approx8{,}34\).
Palavras: exercício 5.12 área parábola reta lemniscata seno cosseno limaçon polar integral dupla

## lv-c5-ex5-13-17 | exercicio | Exercícios 5.13 a 5.17: áreas, volume e integral polar
Páginas: livro, pp. 264-265 (gabarito p. 460)
Enunciado:
5.13: área entre \(y=x^2\) e \(y=4x-x^2\). 5.14: área limitada por \(y^2-x=1\) e \(y^2+x=1\). 5.15: volume sob \(z=e^{x+y}\) sobre o triângulo \(x+y\le2\) do 1º quadrante. 5.16: área de uma lâmina elíptica de semieixos a e b. 5.17: \(\iint_\Omega\cos\theta\,dA\) na região entre \(r=2\) e \(r=2+2\cos\theta\) no 1º quadrante.
Resolução:
**Estratégia:** ache as interseções, escolha a ordem e integre; use polares quando a fronteira é círculo ou cardioide.

**Passo 1 (5.13).** \(x^2=4x-x^2\Rightarrow x=0,2\). Área \(=\int_0^2(4x-2x^2)dx=8-\frac{16}3=\frac83\).

**Passo 2 (5.14).** As parábolas \(x=y^2-1\) e \(x=1-y^2\) se cruzam em \(y=\pm1\). Área \(=\int_{-1}^1\bigl[(1-y^2)-(y^2-1)\bigr]dy=2\int_{-1}^1(1-y^2)dy=\frac83\).

**Passo 3 (5.15).** \(\int_0^2\int_0^{2-x}e^{x+y}dy\,dx=\int_0^2(e^2-e^x)dx=2e^2-(e^2-1)=e^2+1\).

**Passo 4 (5.16).** A elipse \(\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1\). Com \(x=ar\cos\theta\), \(y=br\operatorname{sen}\theta\) o jacobiano é \(abr\): \(\int_0^{2\pi}\int_0^1abr\,dr\,d\theta=\pi ab\).

**Passo 5 (5.17).** No primeiro quadrante \(\theta\in[0,\frac\pi2]\) e \(r\) vai de 2 a \(2+2\cos\theta\). \(\int_2^{2+2\cos\theta}r\,dr=\frac12[(2+2\cos\theta)^2-4]=4\cos\theta+2\cos^2\theta\). Multiplique por \(\cos\theta\): \(4\cos^2\theta+2\cos^3\theta\). Em \(\theta\): \(4\cdot\frac\pi4+2\cdot\frac23=\pi+\frac43\).

**Resposta:** \(\frac83\); \(\frac83\); \(e^2+1\); \(\pi ab\); \(\frac43+\pi\).
Palavras: exercício 5.13 exercício 5.14 exercício 5.15 exercício 5.16 exercício 5.17 área entre parábolas volume exponencial elipse jacobiano limaçon

## lv-c5-ex5-18-19 | exercicio | Exercícios 5.18 e 5.19: polares e área da rosácea
Páginas: livro, p. 265 (gabarito p. 460)
Enunciado:
5.18: use polares em (1) \(\int_0^a\int_0^{\sqrt{a^2-x^2}}\sqrt{a^2-x^2-y^2}\,dy\,dx\); (2) \(\int_0^a\int_0^{\sqrt{a^2-y^2}}(x^2+y^2)dx\,dy\); (3) \(\int_0^\infty\int_0^\infty e^{-(x^2+y^2)}dy\,dx\). 5.19: área da rosácea \(r=2\operatorname{sen}2\theta\).
Resolução:
**Estratégia:** nos três itens a região é o quarto de disco do 1º quadrante, \(0\le r\le a\), \(0\le\theta\le\frac\pi2\) (no item 3, \(r\to\infty\)).

**Passo 1 (1).** \(\int_0^{\pi/2}\int_0^a\sqrt{a^2-r^2}\,r\,dr\,d\theta=\frac\pi2\cdot\frac{a^3}3=\frac{\pi a^3}6\).

**Passo 2 (2).** \(\int_0^{\pi/2}\int_0^ar^2\cdot r\,dr\,d\theta=\frac\pi2\cdot\frac{a^4}4=\frac{\pi a^4}8\).

**Passo 3 (3).** \(\int_0^{\pi/2}\int_0^\infty e^{-r^2}r\,dr\,d\theta=\frac\pi2\cdot\frac12=\frac\pi4\). Isso mostra que \(\int_0^\infty e^{-x^2}dx=\frac{\sqrt\pi}2\).

**Passo 4 (5.19).** A rosácea \(r=2\operatorname{sen}2\theta\) tem 4 pétalas. Cada pétala é traçada em um intervalo de \(\frac\pi2\) e tem área \(\frac12\int_0^{\pi/2}4\operatorname{sen}^22\theta\,d\theta=2\cdot\frac\pi4=\frac\pi2\). Com 4 pétalas, área total \(2\pi\).

**Resposta:** \(\frac{\pi a^3}6\); \(\frac{\pi a^4}8\); \(\frac\pi4\); \(2\pi\).
**Atenção ao gabarito do livro:** o livro imprime \(\pi\) para 5.19, que é a área de duas pétalas. A rosácea \(r=2\operatorname{sen}2\theta\) tem quatro, então a área total é \(2\pi\) (uma pétala vale \(\frac\pi2\)).
Palavras: exercício 5.18 exercício 5.19 coordenadas polares integral gaussiana rosácea pétalas área quarto de disco

## lv-c5-ex5-20 | exercicio | Exercício 5.20: área dentro da cardioide e fora da rosácea
Páginas: livro, p. 266 (gabarito p. 460)
Enunciado:
Considere a rosácea \(r=2\cos2\theta\) (as duas pétalas horizontais da figura) e a cardioide \(r=1+\cos\theta\). Determine a área da região limitada internamente pela rosácea e externamente pela cardioide.
Resolução:
**Estratégia:** a figura mostra a cardioide envolvendo as pétalas horizontais da rosácea só em parte. A região pedida é a que fica dentro da cardioide e fora das pétalas. Ache primeiro onde as curvas se cruzam.

**Passo 1.** \(2\cos2\theta=1+\cos\theta\Rightarrow4\cos^2\theta-\cos\theta-3=0\Rightarrow\cos\theta=1\) ou \(\cos\theta=-\frac34\). No lado direito, a pétala toca a cardioide só em \(\theta=0\) (ponto \((2,0)\)): a pétala direita fica toda dentro da cardioide. No lado esquerdo as curvas se cruzam em \(\cos\theta=-\frac34\).

**Passo 2.** Área da cardioide: \(\frac12\int_0^{2\pi}(1+\cos\theta)^2d\theta=\frac{3\pi}2\). Área de uma pétala: \(\frac12\int_{-\pi/4}^{\pi/4}4\cos^22\theta\,d\theta=\frac\pi2\).

**Passo 3.** Na pétala esquerda, com \(\theta_1=\arccos(-\frac34)\approx2{,}419\) e simetria em torno do eixo x: de \(\frac{3\pi}4\) a \(\theta_1\) a pétala está dentro da cardioide; de \(\theta_1\) a \(\pi\) a cardioide está dentro da pétala. A parte da pétala esquerda que está dentro da cardioide tem área
\[
B=\int_{3\pi/4}^{\theta_1}4\cos^22\theta\,d\theta+\int_{\theta_1}^{\pi}(1+\cos\theta)^2d\theta\quad(\text{dobro por simetria, já incluído nos fatores }\tfrac12\cdot2).
\]
A região pedida tem área \(A=\frac{3\pi}2-\frac\pi2-B\) (cardioide, menos a pétala direita, menos \(B\)).

**Passo 4.** Calculando as primitivas (\(4\cos^22\theta=2+2\cos4\theta\), \((1+\cos\theta)^2=\frac32+2\cos\theta+\frac{\cos2\theta}2\)) e usando \(\cos\theta_1=-\frac34\), \(\operatorname{sen}\theta_1=\frac{\sqrt7}4\), chega-se a
\[
A=\frac\pi2+\frac12\arccos\frac34+\frac{29\sqrt7}{64}\approx3{,}131.
\]
Conferência numérica: uma varredura em grade da região "dentro da cardioide, fora das pétalas" dá \(3{,}131\).

**Resposta:** \(\dfrac\pi2+\dfrac12\arccos\dfrac34+\dfrac{29\sqrt7}{64}\approx3{,}131\).
Observação: este exercício depende da figura 5.84; a interpretação acima ("dentro da cardioide, fora da rosácea") é a que reproduz o valor do gabarito do livro. Se o aluno perguntar, peça para conferir a figura do livro.
Palavras: exercício 5.20 área rosácea cardioide interseção ângulos coordenadas polares figura 5.84
