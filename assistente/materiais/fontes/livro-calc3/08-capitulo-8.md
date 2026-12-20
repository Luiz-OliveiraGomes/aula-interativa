---
id: livro-c3-cap8
titulo: Cálculo III · Livro de Cálculo III (Villanueva e Carrion), capítulo 8: integrais de superfície e fluxo, exercícios 8.1 a 8.13 resolvidos
disciplina: Cálculo III
assunto: integral de superfície escalar, fluxo de campo vetorial por superfície aberta e fechada, orientação, campo gradiente, trabalho, carga elétrica
origem: Exercícios propostos 8.1 a 8.13 do capítulo 8 do livro Cálculo III: Funções de Várias Variáveis (Villanueva e Carrion, UFRN, 2024), pp. 427-430, com o gabarito das pp. 474-477. Resoluções escritas passo a passo pelo Claude Code em 20/12/2026 e conferidas numericamente; onde o gabarito impresso difere, o item avisa.
selo: resolução passo a passo baseada no gabarito do livro, não revisada pelo professor
---

Resoluções reescritas com palavras próprias a partir do gabarito do livro. Quando o resultado calculado aqui difere do gabarito impresso, o item traz a marca "Atenção ao gabarito do livro".

## lv-c8-metodos | explicacao | Capítulo 8 do livro: roteiro dos exercícios de superfície
Páginas: livro, cap. 8 (pp. 389-426)
Enunciado:
Como organizar os exercícios do capítulo 8 do livro?
Resolução:
**Integral escalar.** \(\iint_Sg\,dS=\iint_Dg(\varphi)\,|\varphi_u\times\varphi_v|\,dA\). Para \(z=f(x,y)\): \(dS=\sqrt{1+f_x^2+f_y^2}\,dA\).

**Fluxo.** \(\Phi=\iint_SF\cdot n\,dS=\iint_DF(\varphi)\cdot(\varphi_u\times\varphi_v)\,dA\), com o sinal dado pela orientação. Para gráfico \(z=f(x,y)\) com normal para cima: \(n\,dS=(-f_x,-f_y,1)\,dA\). Esfera de raio R com normal para fora: \(n=\vec r/R\).

**Divergência.** Quando S limita um sólido V, vale \(\iint_SF\cdot n\,dS=\iiint_V\operatorname{div}F\,dV\), com a normal saindo de V. Se S só cobre parte da borda de V, acrescente tampas simples (um disco em plano de z constante, por exemplo), calcule o total pela integral tripla e subtraia o das tampas, com o sinal da normal de cada uma.

**Teorema de Stokes.** \(\iint_S(\nabla\times F)\cdot n\,dS=\oint_{\partial S}F\cdot dr\), com a orientação da borda dada pela regra da mão direita em relação a n. Dá para trocar S por qualquer outra superfície com a mesma borda.

**Dicas.** Se \(\operatorname{div}F=0\), o fluxo por uma superfície aberta é igual ao fluxo por qualquer outra com a mesma borda. Se \(F\) tem simetria radial, \(F\cdot n\) é constante nas esferas.
Palavras: roteiro exercícios do livro capítulo 8 integral de superfície Stokes orientação da normal tampas livro Villanueva Carrion

## lv-c8-ex8-1-2 | exercicio | Exercícios 8.1 e 8.2: integrais de superfície escalares
Páginas: livro, p. 427 (gabarito p. 474)
Enunciado:
8.1: (1) \(\iint_Syz\,dS\), S o trecho do plano \(x+y+z=1\) no 1º octante; (2) \(\iint_S(x^2+y^2)dS\), S a esfera \(x^2+y^2+z^2=R^2\); (3) \(\iint_S\sqrt{x^2+y^2}\,dS\), S a superfície lateral do cone \(\frac{x^2}{a^2}+\frac{y^2}{a^2}-\frac{z^2}{b^2}=0\), \(0\le z\le b\). 8.2: \(\iint_S\sqrt{1+x^2+y^2}\,dS\), S o helicoide \(\vec r(u,v)=(u\cos v,u\operatorname{sen}v,v)\), \(0\le u\le1\), \(0\le v\le\pi\).
Resolução:
**Estratégia:** parametrize e use \(dS=|\varphi_u\times\varphi_v|\,dA\).

**Passo 1 (8.1.1).** \(z=1-x-y\), \(dS=\sqrt3\,dA\) sobre o triângulo \(x,y\ge0\), \(x+y\le1\). \(\iint y(1-x-y)dA=\frac1{24}\) (integral de Dirichlet: \(\frac{0!\,1!\,1!}{4!}\)). Resultado \(\frac{\sqrt3}{24}\).

**Passo 2 (8.1.2).** Por simetria, \(\iint x^2=\iint y^2=\iint z^2=\frac13\iint R^2=\frac{R^2}3\cdot4\pi R^2\). Então \(\iint(x^2+y^2)dS=\frac23R^2\cdot4\pi R^2=\frac{8\pi R^4}3\).

**Passo 3 (8.1.3).** O cone é \(z=\frac bar\) com \(r=\sqrt{x^2+y^2}\le a\): \(dS=\sqrt{1+\frac{b^2}{a^2}}\,r\,dr\,d\theta=\frac{\sqrt{a^2+b^2}}a\,r\,dr\,d\theta\). \(\iint r\,dS=\frac{\sqrt{a^2+b^2}}a\cdot2\pi\cdot\frac{a^3}3=\frac{2\pi a^2\sqrt{a^2+b^2}}3\).

**Passo 4 (8.2).** \(\vec r_u=(\cos v,\operatorname{sen}v,0)\), \(\vec r_v=(-u\operatorname{sen}v,u\cos v,1)\); \(\vec r_u\times\vec r_v=(\operatorname{sen}v,-\cos v,u)\), módulo \(\sqrt{1+u^2}\). Como \(x^2+y^2=u^2\), o integrando é \(\sqrt{1+u^2}\cdot\sqrt{1+u^2}=1+u^2\). \(\int_0^\pi\int_0^1(1+u^2)du\,dv=\frac{4\pi}3\).

**Resposta:** \(\frac{\sqrt3}{24}\); \(\frac{8\pi R^4}3\); \(\frac{2\pi a^2\sqrt{a^2+b^2}}3\); \(\frac{4\pi}3\).
Palavras: exercício 8.1 exercício 8.2 integral de superfície plano esfera cone helicoide simetria Dirichlet

## lv-c8-ex8-3-4 | exercicio | Exercícios 8.3 e 8.4: centroide e fluxos por discos e cascas
Páginas: livro, p. 428 (gabarito pp. 474-475)
Enunciado:
8.3: volume e centroide do sólido entre \(z=\sqrt{x^2+y^2}\) e \(z=2-x^2-y^2\). 8.4: fluxo \(\iint_SF\cdot n\,dS\): (1) \(F=(-xy^3,yx^3,z^2+4)\), S o disco \(x^2+y^2\le9\) em \(z=0\); (2) \(F=(-\cos(x+y),y^3,z^2+4)\), S a tampa superior do cilindro \(x^2+y^2\le4\), \(0\le z\le5\) (lado de fora); (3) \(F=(-x,y,0)\), S a semiesfera \(z=\sqrt{1-x^2-y^2}\).
Resolução:
**Estratégia:** em tampas planas \(z=c\), \(F\cdot n=\pm F_z\).

**Passo 1 (8.3).** É o exercício 5.56: as superfícies se cruzam em \(r=1\). \(V=2\pi\int_0^1r(2-r^2-r)dr=\frac{5\pi}6\) e \(\bar z=\frac{11}{10}\) (por simetria \(\bar x=\bar y=0\)). Centroide \((0,0,\frac{11}{10})\).

**Passo 2 (8.4.1).** No disco, \(z=0\) e \(F_z=4\). Com normal para cima: \(\Phi=4\cdot\text{área}=4\cdot9\pi=36\pi\); com normal para baixo, \(-36\pi\). (As componentes x e y de F não contribuem, pois \(n=\pm\vec k\).)

**Passo 3 (8.4.2).** Na tampa \(z=5\) com normal para cima, \(F_z=25+4=29\). \(\Phi=29\cdot4\pi=116\pi\).

**Passo 4 (8.4.3).** Na semiesfera, \(n=(x,y,z)\) (raio 1). \(F\cdot n=-x^2+y^2\). \(\iint(y^2-x^2)dS=0\) por simetria (trocar x por y troca o sinal).

**Resposta:** 8.3) \(V=\frac{5\pi}6\), centroide \((0,0,\frac{11}{10})\). 8.4) \(\pm36\pi\) (conforme a orientação; 36π com a normal para cima); \(116\pi\); 0.
**Atenção ao gabarito do livro:** no 8.4.1 o livro imprime 0. Como \(F_z=4\) no plano \(z=0\), o fluxo não pode ser 0: vale \(36\pi\) (normal para cima) ou \(-36\pi\) (para baixo).
Palavras: exercício 8.3 exercício 8.4 centroide fluxo disco tampa do cilindro semiesfera orientação normal

## lv-c8-ex8-5 | exercicio | Exercício 8.5: seis fluxos
Páginas: livro, p. 428 (gabarito p. 475)
Enunciado:
Fluxo de F por: (1) \(F=(x+y,y+z,z+x)\), \(S:\{x^2+y^2=16,\ x+y+z=4,\ z\ge0\}\); (2) \(F=(3x,-y,z)\), paraboloide \(x^2+y^2=9-z\), \(0\le z\le9\), para fora; (3) \(F=(x,y+x,z-y)\), esfera \(x^2+y^2+z^2=R^2\) no 1º octante, para fora; (4) \(F=(z^2,xz,y)\), superfície externa do paraboloide \(x^2+y^2=4-z\), \(z\ge0\); (5) o mesmo que (1); (6) \(F=(4-x^2-y^2)\vec k\), disco \(x^2+y^2\le4\), \(z=4\).
Resolução:
**Estratégia:** use a normal correta e, em superfícies abertas, feche com tampas.

**Passo 1 (1 e 5).** Interprete S como o trecho do plano \(z=4-x-y\) sobre o disco \(x^2+y^2\le16\), normal para cima: \(n\,dS=(1,1,1)\,dA\). \(F\cdot(1,1,1)=2(x+y+z)=8\). \(\Phi=8\cdot16\pi=128\pi\). (Nota: onde \(x+y>4\), o plano passa para \(z<0\); o gabarito considera o disco inteiro.)

**Passo 2 (2).** Feche com o disco \(z=0\), \(r\le3\) (normal para baixo). \(\operatorname{div}F=3-1+1=3\). O sólido tem volume \(\int_0^9\pi(9-z)dz=\frac{81\pi}2\). Fluxo total \(=3\cdot\frac{81\pi}2=\frac{243\pi}2\). No disco, \(F\cdot(-\vec k)=-z=0\). Logo o fluxo pelo paraboloide é \(\frac{243\pi}2\).

**Passo 3 (3).** \(n=\frac{\vec r}R\). \(F\cdot n=\frac{x^2+(y+x)y+(z-y)z}R=R+\frac{xy-yz}R\). Por simetria entre os eixos, \(\iint xy\,dS=\iint yz\,dS\), e eles se cancelam. \(\Phi=R\cdot\frac{4\pi R^2}8=\frac{\pi R^3}2\).

**Passo 4 (4).** \(\operatorname{div}F=0\) (\(\partial_x z^2=0\), \(\partial_y(xz)=0\), \(\partial_zy=0\)). O fluxo total pela superfície fechada (paraboloide + disco \(z=0\), \(r\le2\)) é 0. No disco, \(n=-\vec k\) e \(F\cdot n=-y\), com integral 0. Logo o fluxo pelo paraboloide é 0.

**Passo 5 (6).** Normal para cima: \(\iint(4-r^2)dA=2\pi\bigl(8-4\bigr)=8\pi\).

**Resposta:** \(128\pi\); \(\frac{243\pi}2\); \(\frac{\pi R^3}2\); 0; \(128\pi\); \(8\pi\).
Palavras: exercício 8.5 fluxo paraboloide plano esfera octante teorema da divergência fechar a superfície disco

## lv-c8-ex8-6-9 | exercicio | Exercícios 8.6 a 8.9: fluxos em cubo, hemisfério, caixa e paraboloide
Páginas: livro, pp. 428-429 (gabarito p. 475)
Enunciado:
8.6: \(F=(e^zxz,e^zxz,e^zxy)\): fluxo (1) pela face superior do cubo unitário do 1º octante; (2) pela face \(y=1\). 8.7: \(F=f(r)\vec e_r\): fluxo pelo hemisfério norte de raio R. 8.8: \(F=(xy,zy,xz)\): fluxo pelo paralelepípedo do 1º octante com arestas \(b,a,c\) nos eixos \(x,y,z\). 8.9: \(F=(0,0,-2z)\) pelo paraboloide \(z=x^2+y^2\), \(0\le z\le1\), normal para fora.
Resolução:
**Estratégia:** nas faces planas, \(F\cdot n\) é a componente do campo na direção da normal.

**Passo 1 (8.6.1).** Face \(z=1\), \(n=\vec k\): \(F_z=e\,xy\). \(\iint e\,xy\,dx\,dy=\frac e4\).

**Passo 2 (8.6.2).** Face \(y=1\), \(n=\vec j\): \(F_y=e^zxz\). \(\int_0^1x\,dx\int_0^1ze^zdz=\frac12\cdot1=\frac12\).

**Passo 3 (8.7).** No hemisfério, \(n=\vec e_r\), então \(F\cdot n=f(R)\) é constante. \(\Phi=f(R)\cdot2\pi R^2\).

**Passo 4 (8.8).** \(\operatorname{div}F=y+z+x\). No paralelepípedo \([0,b]\times[0,a]\times[0,c]\): \(\iiint(x+y+z)dV=abc\bigl(\frac b2+\frac a2+\frac c2\bigr)=\frac{abc(a+b+c)}2\).

**Passo 5 (8.9).** Feche com a tampa \(z=1\), \(r\le1\), normal para cima. \(\operatorname{div}F=-2\). Volume do sólido dentro do paraboloide: \(\frac\pi2\). Fluxo total \(=-2\cdot\frac\pi2=-\pi\). Na tampa: \(F_z=-2\), fluxo \(-2\pi\). Logo, no paraboloide: \(-\pi-(-2\pi)=\pi\).

**Resposta:** \(\frac e4\) e \(\frac12\); \(2\pi R^2f(R)\); \(\frac{abc(a+b+c)}2\); \(\pi\).
Palavras: exercício 8.6 exercício 8.7 exercício 8.8 exercício 8.9 fluxo cubo hemisfério campo radial paralelepípedo teorema da divergência paraboloide

## lv-c8-ex8-10 | exercicio | Exercício 8.10: campo gradiente e superfície equipotencial
Páginas: livro, p. 429 (gabarito p. 475)
Enunciado:
\(\varphi=2(x^2+y^2+z^2)\). (1) \(F=\nabla\varphi\). (2) Mostre que F é ortogonal à superfície de nível \(\varphi=2\). (3) Fluxo de F pela superfície \(S\) (\(\varphi=2\)), para fora, e interpretação. (4) F é conservativo? (5) Trabalho de F ao longo de \(\vec r(t)=(t\operatorname{sen}t,\ t\cos t,\ t)\) entre \(t=\frac\pi2\) e \(t=3\pi\).
Resolução:
**Estratégia:** o gradiente é perpendicular às superfícies de nível; o trabalho de um gradiente é a diferença do potencial.

**Passo 1 (1).** \(F=(4x,4y,4z)\).

**Passo 2 (2).** Se \(\gamma(t)\) está em S, \(\varphi(\gamma(t))\equiv2\), logo \(\frac d{dt}\varphi(\gamma)=\nabla\varphi\cdot\gamma'=0\): F é perpendicular a todo vetor tangente.

**Passo 3 (3).** S é a esfera \(x^2+y^2+z^2=1\). Com \(n=\vec r\): \(F\cdot n=4\). \(\Phi=4\cdot4\pi=16\pi\). Confirmação pela divergência: \(\operatorname{div}F=12\), \(12\cdot\frac{4\pi}3=16\pi\). Interpretação: o fluxo é positivo porque há uma fonte do campo (divergência positiva) dentro da esfera.

**Passo 4 (4).** Sim: \(F=\nabla\varphi\).

**Passo 5 (5).** \(W=\varphi(\vec r(b))-\varphi(\vec r(a))\). Em \(\vec r(t)\), \(x^2+y^2+z^2=t^2+t^2=2t^2\), então \(\varphi=4t^2\). \(W=4(3\pi)^2-4\bigl(\frac\pi2\bigr)^2=36\pi^2-\pi^2=35\pi^2\).

**Resposta:** \((4x,4y,4z)\); ortogonal; \(16\pi\) (há fonte dentro); sim; \(35\pi^2\).
**Atenção ao gabarito do livro:** no item 5 o livro imprime \(\frac{35\pi^2}2\). Com \(F=\nabla\varphi\) e \(\varphi=4t^2\) ao longo da curva, o trabalho é \(35\pi^2\).
Palavras: exercício 8.10 campo gradiente superfície equipotencial ortogonalidade fluxo trabalho conservativo potencial esfera fonte

## lv-c8-ex8-11-13 | exercicio | Exercícios 8.11 a 8.13: condensador, campo magnético e verdadeiro ou falso
Páginas: livro, pp. 429-430 (gabarito p. 476)
Enunciado:
8.11: campo uniforme \(E=(0,400)\) N/C; elétron com \(q=-1{,}6\times10^{-19}\) C, força \(F=qE\). (1) Trabalho da força elétrica na parábola \(y=2-x^2\) de \(A=(0,2)\) a \(C=(1,1)\). (2) Trabalho em \(AB+BC\) com \(B=(0,1)\). (3) Função potencial. 8.12: fluxo do campo \(\vec B\) de um fio infinito pela esfera \(x^2+y^2+z^2=R^2\). 8.13: verdadeiro ou falso: (a) um aro de raio 2 com \(\lambda=a\operatorname{sen}^2\theta\) tem massa \(2a\pi\); (b) duas cargas \(a\) e \(-4a\) dentro de S: fluxo positivo; (c) fluxo de \(F=(xz,axy,bz)\) pela face \(x=1\) do cubo unitário é \(\frac b2\); (d) fluxo de \(F=(0,a,b)\) pela face superior do triângulo \(A(0,0,0)\), \(B(1,0,0)\), \(C(1,1,0)\) é \(\frac b2\).
Resolução:
**Estratégia:** campo uniforme é conservativo; \(\vec B\) azimutal é tangente à esfera.

**Passo 1 (8.11.1).** \(F=qE=(0,-6{,}4\times10^{-17})\) N. Como \(F\) é constante, \(W=F\cdot\Delta\vec r=(-6{,}4\times10^{-17})(y_C-y_A)=(-6{,}4\times10^{-17})(-1)=6{,}4\times10^{-17}\) J.

**Passo 2 (8.11.2).** O campo é conservativo, então o trabalho só depende dos extremos: também \(6{,}4\times10^{-17}\) J (em \(AB\): \(\Delta y=-1\); em \(BC\): \(\Delta y=0\)).

**Passo 3 (8.11.3).** Para a força, \(F=\nabla\phi\) com \(\phi=-6{,}4\times10^{-17}y+L\) (a "função potencial" do gabarito). Para o potencial elétrico \(V\) (com \(\vec E=-\nabla V\)): \(V=-400\,y+L'\) (volts). A energia potencial do elétron é \(U=qV=6{,}4\times10^{-17}y+\text{const}\).

**Passo 4 (8.12).** O campo magnético de um fio é azimutal, \(\vec B=\frac{\mu_0I}{2\pi r}\hat\theta\). Na esfera, \(n=\hat e_r\), e \(\hat\theta\perp\hat e_r\), então \(B\cdot n=0\) em todo ponto: o fluxo é **0** (não há monopolo magnético).

**Passo 5 (8.13a).** \(M=\int_0^{2\pi}a\operatorname{sen}^2\theta\cdot R\,d\theta=2a\pi\) (com \(R=2\)). **Verdadeira.**

**Passo 6 (8.13b).** Carga total \(a-4a=-3a<0\). Pela lei de Gauss, o fluxo total é negativo. **Falsa.**

**Passo 7 (8.13c).** Face \(x=1\), \(n=\vec i\): \(F\cdot n=xz=z\). \(\int_0^1\int_0^1z\,dy\,dz=\frac12\). O fluxo vale \(\frac12\), independente de b; só é \(\frac b2\) se \(b=1\). Em geral, **falsa**.

**Passo 8 (8.13d).** O triângulo está em \(z=0\), área \(\frac12\); \(n=\vec k\), \(F\cdot n=b\). Fluxo \(=\frac b2\). **Verdadeira.**

**Resposta:** 8.11) \(6{,}4\times10^{-17}\) J (nos dois caminhos); potencial \(\phi=-6{,}4\times10^{-17}y+L\) (e \(V=-400y+L'\)). 8.12) 0. 8.13) a) V; b) F; c) F em geral (o fluxo é \(\frac12\)); d) V.
**Atenção ao gabarito do livro:** o gabarito marca "V F V V". No item (c), o cálculo dá \(\frac12\), não \(\frac b2\); só coincide quando \(b=1\).
Palavras: exercício 8.11 exercício 8.12 exercício 8.13 condensador campo elétrico trabalho elétron potencial campo magnético fio fluxo nulo carga total verdadeiro falso
