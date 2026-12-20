---
id: livro-c3-cap5f
titulo: Cálculo II · Livro de Cálculo III (Villanueva e Carrion), capítulo 5: massa, centro de massa e momento de inércia, exercícios 5.39 a 5.60 resolvidos
disciplina: Cálculo II
assunto: massa de lâminas e sólidos com densidade variável, centro de massa, centroide, momento de inércia, carga elétrica, volume e massa da Terra
origem: Exercícios propostos 5.39 a 5.60 do capítulo 5 do livro Cálculo III: Funções de Várias Variáveis (Villanueva e Carrion, UFRN, 2024), pp. 269-272, com o gabarito das pp. 462-470. Resoluções escritas passo a passo pelo Claude Code em 20/12/2026 e conferidas numericamente; onde o gabarito impresso difere, o item avisa.
selo: resolução passo a passo baseada no gabarito do livro, não revisada pelo professor
---

## lv-c5-aplicacoes | explicacao | Fórmulas de massa, centro de massa e momento de inércia
Páginas: livro, cap. 5 (aplicações)
Enunciado:
Quais são as fórmulas para massa, centro de massa, centroide e momento de inércia com integrais múltiplas?
Resolução:
Seja \(\rho\) a densidade (por área na lâmina, por volume no sólido).

- **Massa:** \(M=\iint\rho\,dA\) ou \(M=\iiint\rho\,dV\).
- **Centro de massa:** \(\bar x=\frac1M\iiint x\rho\,dV\), e do mesmo modo \(\bar y\), \(\bar z\). Com \(\rho\) constante isso é o **centroide**, que só depende da forma.
- **Momento de inércia** em relação a um eixo L: \(I=\iiint d(P,L)^2\rho\,dV\), onde \(d\) é a distância do ponto ao eixo. Para o eixo z, \(d^2=x^2+y^2\). Para o eixo x, \(d^2=y^2+z^2\).
- **Dicas.** Se a região e a densidade são simétricas em relação a um plano, o centro de massa fica nele. Em corpos de revolução use cilíndricas; em esferas e cones com vértice na origem, esféricas.
- **Densidade com módulo:** \(\rho=|y|\) ou \(\rho=|x|\) exige partir a região em dois pedaços (ou usar simetria e dobrar).
Palavras: massa centro de massa centroide momento de inércia densidade lâmina sólido fórmulas integrais múltiplas aplicações

## lv-c5-ex5-39-43 | exercicio | Exercícios 5.39 a 5.43: massa e centro de massa
Páginas: livro, pp. 269-270 (gabarito p. 462)
Enunciado:
5.39: massa da placa \(-2\le x\le2\), \(0\le y\le4\), \(\rho=x^2+y^2\) g/cm². 5.40: arame de comprimento 3 m com densidade \(\rho=2+x^2\); posição do centro de massa (x medido a partir da extremidade esquerda). 5.41: placa entre \(y=0\) e \(y=4-x^2\), \(\rho=4|x|\): massa e centro de massa. 5.42: centroide da cunha limitada por \(x=0\), \(x=a\), \(y=0\), \(y=b\), \(z=0\), \(z=c-\frac{cx}a\). 5.43: um plano corta os eixos em \((3,0,0)\), \((0,2,0)\), \((0,0,1)\); (1) volume do sólido (tetraedro); (2) sua massa com \(\rho=4xy\).
Resolução:
**Estratégia:** massa \(=\int\rho\); centro \(=\frac1M\int x\rho\).

**Passo 1 (5.39).** \(\int_{-2}^2\int_0^4(x^2+y^2)dy\,dx=\int_{-2}^2\bigl(4x^2+\frac{64}3\bigr)dx=\frac{64}3+\frac{256}3=\frac{320}3\) g.

**Passo 2 (5.40).** Massa \(=\int_0^3(2+x^2)dx=6+9=15\). Momento \(\int_0^3x(2+x^2)dx=9+\frac{81}4=\frac{117}4\). \(\bar x=\frac{117/4}{15}=\frac{39}{20}=1{,}95\) m do extremo esquerdo.

**Passo 3 (5.41).** Massa \(=2\int_0^2\int_0^{4-x^2}4x\,dy\,dx=8\int_0^2x(4-x^2)dx=8\cdot4=32\). Por simetria em x, \(\bar x=0\). \(\bar y=\frac1{32}\cdot2\int_0^24x\frac{(4-x^2)^2}2dx=\frac1{32}\cdot4\int_0^2x(16-8x^2+x^4)dx=\frac1{32}\cdot4\cdot\frac{32}3=\frac43\). Centro de massa \((0,\frac43)\).

**Passo 4 (5.42).** A altura da cunha é \(z=c(1-\frac xa)\). Volume \(=b\int_0^ac(1-\frac xa)dx=\frac{abc}2\). \(\bar x=\frac{\int x(1-x/a)dx}{\int(1-x/a)dx}=\frac{a^2/6}{a/2}=\frac a3\). \(\bar y=\frac b2\) (simetria). \(\bar z=\frac{\frac b2\int c^2(1-x/a)^2dx}{abc/2}=\frac{\frac{bc^2a}6}{abc/2}=\frac c3\). Centroide \((\frac a3,\frac b2,\frac c3)\).

**Passo 5 (5.43).** O plano é \(\frac x3+\frac y2+z=1\). (1) Volume do tetraedro \(=\frac16\cdot3\cdot2\cdot1=1\). (2) Massa \(=\iint4xy\bigl(1-\frac x3-\frac y2\bigr)dA\) no triângulo \(\frac x3+\frac y2\le1\). Com \(x=3u\), \(y=2v\), \(dA=6\,du\,dv\): \(144\iint uv(1-u-v)du\,dv=144\cdot\frac1{120}=\frac65\) (a integral de \(uv(1-u-v)\) sobre \(u,v\ge0\), \(u+v\le1\) vale \(\frac{1!1!1!}{5!}\)).

**Resposta:** \(\frac{320}3\) g; \(\bar x=1{,}95\) m; massa 32 e centro \((0,\frac43)\); \((\frac a3,\frac b2,\frac c3)\); volume 1 e massa \(\frac65\).
Palavras: exercício 5.39 exercício 5.40 exercício 5.41 exercício 5.42 exercício 5.43 massa centro de massa arame placa cunha tetraedro centroide densidade

## lv-c5-ex5-44-46 | exercicio | Exercícios 5.44 a 5.46: semicírculo, bactérias e hipérboles
Páginas: livro, p. 270 (gabarito p. 463)
Enunciado:
5.44: lâmina semicircular de raio R com densidade \(\rho=kr\) (r a distância ao centro): massa e centro de massa. 5.45: densidade \(f(x,y)=\frac{1000\,y\,e^{y^2}}{1+|xy|/2}\) de bactérias em \(-4\le x\le4\), \(0\le y\le4\): população total. 5.46: placa entre \(y^2-x^2=1\), \(y^2-x^2=4\), \(xy=1\), \(xy=4\), densidade \(\rho=|xy(y^2-x^2)|\): massa.
Resolução:
**Estratégia:** polares no 5.44, troca de ordem no 5.45 e novas variáveis \(u=y^2-x^2\), \(v=xy\) no 5.46.

**Passo 1 (5.44).** Semicírculo \(0\le\theta\le\pi\), \(0\le r\le R\). Massa \(=\int_0^\pi\int_0^Rkr\cdot r\,dr\,d\theta=\frac{\pi kR^3}3\). Por simetria \(\bar x=0\). \(\bar y=\frac1M\int_0^\pi\int_0^R(r\operatorname{sen}\theta)kr\cdot r\,dr\,d\theta=\frac{2\cdot kR^4/4}{\pi kR^3/3}=\frac{3R}{2\pi}\). Centro \((0,\frac{3R}{2\pi})\).

**Passo 2 (5.45).** Como a função é par em x, população \(=2\int_0^4\int_0^4\frac{1000ye^{y^2}}{1+xy/2}dx\,dy\). Em x: \(\int_0^4\frac{dx}{1+xy/2}=\frac2y\ln(1+2y)\). Logo população \(=4000\int_0^4e^{y^2}\ln(1+2y)\,dy\). Essa integral não tem primitiva elementar. Numericamente, vale \(\approx2{,}49\times10^6\) e a população é \(\approx9{,}96\times10^9\) bactérias.

**Passo 3 (5.46).** Com \(u=y^2-x^2\in[1,4]\), \(v=xy\in[1,4]\): o determinante de \((u,v)\) em \((x,y)\) é \(-2(x^2+y^2)\), então \(dx\,dy=\frac{du\,dv}{2(x^2+y^2)}\), com \(x^2+y^2=\sqrt{u^2+4v^2}\). A densidade (primeiro quadrante, \(u,v>0\)) é \(uv\). Massa \(=\int_1^4\int_1^4\frac{uv}{2\sqrt{u^2+4v^2}}dv\,du\). Em v: \(\int\frac{v\,dv}{\sqrt{u^2+4v^2}}=\frac14\sqrt{u^2+4v^2}\), de 1 a 4: \(\frac14\bigl(\sqrt{u^2+64}-\sqrt{u^2+4}\bigr)\). Em u: \(\frac18\int_1^4u\bigl(\sqrt{u^2+64}-\sqrt{u^2+4}\bigr)du=\frac1{24}\Bigl[(u^2+64)^{3/2}-(u^2+4)^{3/2}\Bigr]_1^4=\frac{285\sqrt5-65\sqrt{65}}{24}\approx4{,}72\).

**Resposta:** 5.44) \(\frac{\pi kR^3}3\) e \((0,\frac{3R}{2\pi})\); 5.45) \(\approx9{,}96\times10^9\) bactérias; 5.46) \(\frac{285\sqrt5-65\sqrt{65}}{24}\).
**Atenção ao gabarito do livro:** no 5.45 o livro imprime \(-6\), que não pode ser população (a densidade é positiva). O valor correto é positivo e enorme, por causa do fator \(e^{y^2}\) até \(y=4\).
Palavras: exercício 5.44 exercício 5.45 exercício 5.46 semicírculo densidade bactérias população hipérboles mudança de variáveis massa

## lv-c5-ex5-47-53 | exercicio | Exercícios 5.47 a 5.53: momentos de inércia e centroides
Páginas: livro, pp. 270-271 (gabarito p. 463)
Enunciado:
5.47: momentos de inércia de um disco homogêneo (raio R, massa M) em torno dos eixos z, x e y. 5.48: altura do centroide do 1º octante de uma bola de raio R. 5.49: massa do cone de base raio 2 e altura 4, com \(\rho=|y|\). 5.50: momento de inércia de um cilindro (R, H) em torno do eixo axial: (a) homogêneo de massa M; (b) com \(\rho=x^2+y^2+1\). 5.51: momento de inércia de um paralelepípedo \(a\times b\times c\) homogêneo, de massa M, em torno do eixo vertical pelo centro. 5.52: altura do centro de massa de um cone (vértice na origem, altura H, raio R) com \(\rho=\rho_0(1-\cos\theta)\). 5.53: hemisfério de raio \(R=2\): momento de inércia em relação ao eixo vertical pelo polo norte, com (1) \(\rho_0\) constante; (2) \(\rho=\rho_0+\rho_1\cos\theta\).
Resolução:
**Estratégia:** \(I=\int d^2\rho\,dV\), com d a distância ao eixo.

**Passo 1 (5.47).** Densidade superficial \(\sigma=\frac M{\pi R^2}\). \(I_z=\sigma\int_0^{2\pi}\int_0^Rr^2\cdot r\,dr\,d\theta=\sigma\frac{\pi R^4}2=\frac{MR^2}2\). \(I_x=\sigma\iint y^2dA=\sigma\frac{\pi R^4}4=\frac{MR^2}4\), e igual para \(I_y\) por simetria.

**Passo 2 (5.48).** Volume do octante \(=\frac{\pi R^3}6\). \(\iiint z\,dV=\frac\pi2\int_0^{\pi/2}\operatorname{sen}\varphi\cos\varphi\,d\varphi\int_0^R\rho^3d\rho=\frac\pi2\cdot\frac12\cdot\frac{R^4}4=\frac{\pi R^4}{16}\). \(\bar z=\frac{3R}8\).

**Passo 3 (5.49).** O raio na altura z é \(2-\frac z2\). Em cilíndricas, \(\int_0^{2\pi}|\operatorname{sen}\theta|d\theta=4\). Massa \(=\int_0^44\cdot\frac{(2-z/2)^3}3dz=\frac43\cdot8=\frac{32}3\).

**Passo 4 (5.50).** (a) \(\rho=\frac M{\pi R^2H}\): \(I=\rho\cdot2\pi H\frac{R^4}4=\frac{MR^2}2\). (b) \(I=\int_0^H\int_0^{2\pi}\int_0^Rr^2(r^2+1)r\,dr\,d\theta\,dz=2\pi H\bigl(\frac{R^6}6+\frac{R^4}4\bigr)\).

**Passo 5 (5.51).** \(I=\rho\int(x^2+y^2)dV=\rho c\bigl(\frac{a^3b}{12}+\frac{ab^3}{12}\bigr)=\frac{M(a^2+b^2)}{12}\) com \(\rho=\frac M{abc}\).

**Passo 6 (5.52).** O fator \(1-\cos\theta\) só depende do ângulo azimutal e se separa. Em \(\bar z\) ele aparece igual no numerador e no denominador (\(\int_0^{2\pi}(1-\cos\theta)d\theta=2\pi\)), então \(\bar z\) é o do cone homogêneo. Massa \(\propto\int_0^R r(H-\frac{Hr}R)dr=\frac{HR^2}6\); \(\int z\,dV\propto\int_0^Rr\frac{H^2-H^2r^2/R^2}2dr=\frac{H^2R^2}8\). \(\bar z=\frac{3H}4\).

**Passo 7 (5.53).** O eixo pelo polo é o eixo z. \(I=\int\rho(r\operatorname{sen}\varphi)^2\,r^2\operatorname{sen}\varphi\,dr\,d\varphi\,d\theta\). (1) \(\rho_0\cdot2\pi\cdot\frac{R^5}5\int_0^{\pi/2}\operatorname{sen}^3\varphi\,d\varphi=\rho_0\cdot2\pi\frac{R^5}5\cdot\frac23=\frac{4\pi R^5\rho_0}{15}\). (2) A parte de \(\rho_1\cos\varphi\) soma \(\rho_1\cdot2\pi\frac{R^5}5\int_0^{\pi/2}\cos\varphi\operatorname{sen}^3\varphi\,d\varphi=\frac{\pi R^5\rho_1}{10}\). Total: \(\frac{4\pi R^5\rho_0}{15}+\frac{\pi R^5\rho_1}{10}\).

**Resposta:** 5.47) \(\frac{MR^2}2\), \(\frac{MR^2}4\), \(\frac{MR^2}4\); 5.48) \(\frac{3R}8\); 5.49) \(\frac{32}3\); 5.50) \(\frac{MR^2}2\) e \(2\pi H(\frac{R^6}6+\frac{R^4}4)\); 5.51) \(\frac{M(a^2+b^2)}{12}\); 5.52) \(\frac{3H}4\); 5.53) \(\frac{4\pi R^5\rho_0}{15}\) e \(\frac{4\pi R^5\rho_0}{15}+\frac{\pi R^5\rho_1}{10}\) (com \(R=2\): \(\frac{128\pi\rho_0}{15}\) e \(+\frac{16\pi\rho_1}5\)).
**Atenção ao gabarito do livro:** no 5.53(2) o livro imprime \(\frac{\pi R^5}5\bigl(\frac43\rho_0+\rho_1\bigr)\), isto é, coeficiente \(\frac{\pi R^5}{5}\rho_1\). O cálculo acima, conferido numericamente, dá \(\frac{\pi R^5}{10}\rho_1\).
Palavras: exercício 5.47 exercício 5.48 exercício 5.49 exercício 5.50 exercício 5.51 exercício 5.52 exercício 5.53 momento de inércia disco cilindro paralelepípedo hemisfério cone centroide

## lv-c5-ex5-54-56 | exercicio | Exercícios 5.54 a 5.56: carga, volume entre superfícies e centroide
Páginas: livro, p. 271 (gabarito p. 463)
Enunciado:
5.54: carga total do sólido entre \(z=1-x^2-y^2\), \(x^2+y^2=1\) e \(z=6\), com densidade de carga \(\gamma=\sqrt{x^2+y^2}\). 5.55: volume acima do cone \(z=\sqrt{x^2+y^2}\) e dentro da esfera \(x^2+y^2+z^2=2\). 5.56: volume e centroide do sólido entre \(z=\sqrt{x^2+y^2}\) e \(z=2-x^2-y^2\).
Resolução:
**Estratégia:** cilíndricas nos itens 5.54 e 5.56, esféricas no 5.55.

**Passo 1 (5.54).** \(Q=\int_0^{2\pi}\int_0^1\int_{1-r^2}^6r\cdot r\,dz\,dr\,d\theta=2\pi\int_0^1r^2(5+r^2)dr=2\pi\bigl(\frac53+\frac15\bigr)=\frac{56\pi}{15}\).

**Passo 2 (5.55).** O cone \(z=r\) forma \(45^\circ\) com o eixo, então \(0\le\varphi\le\frac\pi4\), \(0\le\rho\le\sqrt2\). \(V=2\pi\int_0^{\pi/4}\operatorname{sen}\varphi\,d\varphi\int_0^{\sqrt2}\rho^2d\rho=2\pi\bigl(1-\frac{\sqrt2}2\bigr)\frac{2\sqrt2}3=\frac{4\pi(\sqrt2-1)}3\).

**Passo 3 (5.56).** As superfícies se cruzam em \(r=2-r^2\), isto é, \(r=1\). \(V=2\pi\int_0^1r(2-r^2-r)dr=2\pi\bigl(1-\frac14-\frac13\bigr)=\frac{5\pi}6\). Por simetria \(\bar x=\bar y=0\). \(\iiint z\,dV=2\pi\int_0^1r\frac{(2-r^2)^2-r^2}2dr=\pi\int_0^1r(4-5r^2+r^4)dr=\pi\bigl(2-\frac54+\frac16\bigr)=\frac{11\pi}{12}\). \(\bar z=\frac{11\pi/12}{5\pi/6}=\frac{11}{10}\).

**Resposta:** \(\frac{56\pi}{15}\); \(\frac{4\pi(\sqrt2-1)}3\); \(V=\frac{5\pi}6\) e centroide \((0,0,\frac{11}{10})\).
Palavras: exercício 5.54 exercício 5.55 exercício 5.56 carga elétrica paraboloide cone esfera volume centroide cilíndricas esféricas

## lv-c5-ex5-57-59 | exercicio | Exercícios 5.57 a 5.59: desafios (hemisfério sobre losango, esfera inscrita e integral ímpar)
Páginas: livro, p. 271 (gabarito p. 463)
Enunciado:
5.57: massa do sólido sob \(z=\sqrt{16-x^2-y^2}\) sobre \(|x|+|y|\le4\) com \(\rho=z\). 5.58: cone de altura 8 e base de raio 6; esfera inscrita; (a) volume entre a esfera (embaixo) e o cone (em cima), em cilíndricas; (b) o mesmo em esféricas (só montar). 5.59: \(\iiint_\Omega(\frac xa+\frac yb)dV\) sobre um cilindro elíptico de altura H com base centrada na origem.
Resolução:
**Estratégia:** 5.57 tem altura com integral simples em z; 5.58 pede geometria da esfera inscrita; 5.59 é simetria.

**Passo 1 (5.57).** Massa \(=\iint\int_0^{\sqrt{16-x^2-y^2}}z\,dz\,dA=\frac12\iint(16-x^2-y^2)dA\) sobre o losango \(|x|+|y|\le4\) (área 32, e ele cabe no disco de raio 4). \(\iint x^2dA=4\int_0^4x^2(4-x)dx=\frac{256}3\), o mesmo para \(y^2\). Então \(\frac12\bigl(16\cdot32-\frac{512}3\bigr)=\frac{512}3\).

**Passo 2 (5.58, esfera inscrita).** A seção do cone pelo plano xz é um triângulo de base 12, altura 8 e lados 10. O raio da circunferência inscrita é área/semiperímetro \(=\frac{48}{16}=3\). A esfera tem raio 3 e centro \((0,0,3)\), tangente ao cone em um círculo de raio \(2{,}4\) na altura \(4{,}8\).

**Passo 3 (5.58a).** O cone é \(z=8-\frac43r\) e a parte superior da esfera é \(z=3+\sqrt{9-r^2}\), para \(0\le r\le\frac{12}5\). \(V=2\pi\int_0^{12/5}r\bigl[8-\frac43r-3-\sqrt{9-r^2}\bigr]dr\). \(\int_0^{2{,}4}r(5-\frac43r)dr=14{,}4-6{,}144=8{,}256\) e \(\int_0^{2{,}4}r\sqrt{9-r^2}dr=\frac{27-3{,}24^{3/2}}3=7{,}056\). A diferença é \(1{,}2\) e \(V=2{,}4\pi=\frac{12\pi}5\).

**Passo 4 (5.58b).** Em esféricas centradas em \((0,0,0)\) (centro da base): a esfera é \(\rho=6\cos\varphi\), o cone é \(\rho=\frac8{\cos\varphi+\frac43\operatorname{sen}\varphi}\), e a tangência acontece em \(\varphi_0=\arctan\frac12\). \(V=\int_0^{2\pi}\int_0^{\arctan(1/2)}\int_{6\cos\varphi}^{8/(\cos\varphi+\frac43\operatorname{sen}\varphi)}\rho^2\operatorname{sen}\varphi\,d\rho\,d\varphi\,d\theta\). Numericamente, vale \(7{,}5398=\frac{12\pi}5\), igual ao item (a).

**Passo 5 (5.59).** Os termos \(\frac xa\) e \(\frac yb\) são ímpares em x e em y, e o cilindro é simétrico em relação a x e y. Então a integral é 0.

**Resposta:** \(\frac{512}3\); \(\frac{12\pi}5\) (a) e a integral esférica acima (b); 0.
Palavras: exercício 5.57 exercício 5.58 exercício 5.59 esfera inscrita cone raio da circunferência inscrita desafio hemisfério losango massa simetria

## lv-c5-ex5-60 | exercicio | Exercício 5.60: massa da Terra com densidade variável
Páginas: livro, p. 272 (gabarito pp. 463-470)
Enunciado:
A Terra é modelada pelo elipsoide \(\frac{x^2+y^2}{a^2}+\frac{z^2}{c^2}\le1\), com \(a=6{,}378\times10^6\) m e \(c=6{,}357\times10^6\) m. Use \(x=ar\operatorname{sen}\theta\cos\phi\), \(y=ar\operatorname{sen}\theta\operatorname{sen}\phi\), \(z=cr\cos\theta\). (a) Mostre que o jacobiano é \(J=a^2c\,r^2\operatorname{sen}\theta\). (b) Calcule a massa com \(\rho(r)=13000-5000r\) (kg/m³) para \(0\le r\le0{,}55\) (núcleo) e \(\rho(r)=5500-2000r\) para \(0{,}55<r\le1\) (manto).
Resolução:
**Estratégia:** o jacobiano é o determinante da matriz de derivadas; a massa vira \(\int\rho(r)\,J\) em \(r\in[0,1]\).

**Passo 1 (a).** Para \((r,\theta,\phi)\), \(\frac{\partial(x,y,z)}{\partial(r,\theta,\phi)}=\begin{vmatrix}a\operatorname{sen}\theta\cos\phi&ar\cos\theta\cos\phi&-ar\operatorname{sen}\theta\operatorname{sen}\phi\\a\operatorname{sen}\theta\operatorname{sen}\phi&ar\cos\theta\operatorname{sen}\phi&ar\operatorname{sen}\theta\cos\phi\\c\cos\theta&-cr\operatorname{sen}\theta&0\end{vmatrix}\). É o jacobiano esférico padrão com fatores \(a,a,c\): \(a\cdot a\cdot c\cdot r^2\operatorname{sen}\theta\). A fronteira do elipsoide vira \(r=1\).

**Passo 2 (b).** \(M=\int_0^{2\pi}\int_0^\pi\int_0^1\rho(r)a^2c\,r^2\operatorname{sen}\theta\,dr\,d\theta\,d\phi=4\pi a^2c\int_0^1\rho(r)r^2dr\).

**Passo 3.** \(\int_0^{0{,}55}(13000r^2-5000r^3)dr=\frac{13000\cdot0{,}55^3}3-\frac{5000\cdot0{,}55^4}4\approx720{,}96-114{,}38=606{,}58\). \(\int_{0{,}55}^1(5500r^2-2000r^3)dr=\frac{5500(1-0{,}55^3)}3-\frac{2000(1-0{,}55^4)}4\approx1528{,}31-454{,}25=1074{,}07\). Soma \(\approx1680{,}64\).

**Passo 4.** \(a^2c=(6{,}378\times10^6)^2\times6{,}357\times10^6\approx2{,}586\times10^{20}\) m³. \(M\approx4\pi\cdot2{,}586\times10^{20}\cdot1680{,}64\approx5{,}46\times10^{24}\) kg.

**Resposta:** (a) \(J=a^2c\,r^2\operatorname{sen}\theta\); (b) \(M\approx5{,}46\times10^{24}\) kg.
**Atenção ao gabarito do livro:** o gabarito traz \(\approx5{,}92\times10^{24}\) kg. Com as densidades dadas no enunciado, a conta acima (conferida numericamente) dá \(5{,}46\times10^{24}\) kg, cerca de 91% da massa real da Terra (\(\approx5{,}97\times10^{24}\) kg). A diferença vem do modelo simplificado de densidade.
Palavras: exercício 5.60 massa da Terra elipsoide jacobiano coordenadas esféricas generalizadas densidade variável núcleo manto
