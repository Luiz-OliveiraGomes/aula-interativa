---
id: livro-c3-cap6
titulo: Cálculo III · Livro de Cálculo III (Villanueva e Carrion), capítulo 6: campos vetoriais, integrais de linha e teorema de Green, exercícios resolvidos
disciplina: Cálculo III
assunto: gradiente, divergência, rotacional, campo conservativo e potencial, linhas de campo, integrais de linha de 1º e 2º tipo, teorema de Green, coordenadas cilíndricas e esféricas em campos
origem: Exercícios propostos 6.1 a 6.28 do capítulo 6 do livro Cálculo III: Funções de Várias Variáveis (Villanueva e Carrion, UFRN, 2024), pp. 335-339, com o gabarito das pp. 464-468. Resoluções escritas passo a passo pelo Claude Code em 20/12/2026 e conferidas numericamente; onde o gabarito impresso difere, o item avisa.
selo: resolução passo a passo baseada no gabarito do livro, não revisada pelo professor
---

Resoluções reescritas com palavras próprias a partir do gabarito do livro. Quando o resultado calculado aqui difere do gabarito impresso, o item traz a marca "Atenção ao gabarito do livro".

## lv-c6-metodos | explicacao | Capítulo 6 do livro: roteiro de campos, integrais de linha e Green
Páginas: livro, cap. 6 (pp. 283-334)
Enunciado:
Como calcular divergência e rotacional, testar se um campo é conservativo, achar o potencial e resolver integrais de linha?
Resolução:
**Operadores.** Para \(F=(P,Q,R)\): \(\operatorname{div}F=P_x+Q_y+R_z\); \(\operatorname{rot}F=(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)\). Sempre valem \(\operatorname{rot}(\nabla f)=0\) e \(\operatorname{div}(\operatorname{rot}F)=0\) (campos \(C^2\)).

**Conservativo.** \(F=\nabla f\) para algum potencial \(f\). Se \(\operatorname{rot}F=0\) em uma região simplesmente conexa, o campo é conservativo. Para achar \(f\): integre \(P\) em x, derive o resultado em y e compare com \(Q\), e assim por diante.

**Integral de linha de 1º tipo** (sobre comprimento): \(\int_\Gamma f\,ds=\int_a^bf(r(t))|r'(t)|dt\).

**Integral de linha de 2º tipo** (trabalho): \(\int_\Gamma F\cdot dr=\int_a^bF(r(t))\cdot r'(t)dt\). Se \(F=\nabla f\), vale \(f(B)-f(A)\), qualquer que seja o caminho. Em curva fechada de campo conservativo, o resultado é 0.

**Green.** Para curva fechada simples, positivamente orientada (sentido anti-horário): \(\oint P\,dx+Q\,dy=\iint(Q_x-P_y)dA\). Área: \(A=\oint x\,dy=-\oint y\,dx=\frac12\oint x\,dy-y\,dx\).

**Linhas de campo.** Resolva \(\frac{dx}P=\frac{dy}Q=\frac{dz}R\), ou \(x'=P\), \(y'=Q\), \(z'=R\).
Palavras: roteiro campos vetoriais gradiente divergência rotacional conservativo potencial integral de linha Green linhas de campo capítulo 6 livro

## lv-c6-ex6-1-2 | exercicio | Exercícios 6.1 e 6.2: gradiente, divergência do gradiente e rotacional do gradiente
Páginas: livro, p. 335 (gabarito p. 464)
Enunciado:
6.1: \(f=xy+yz+zx\): (1) gradiente; (2) divergência do gradiente. 6.2: \(f=z\ln(x^2+y^2+4)\): (1) gradiente; (2) rotacional do gradiente.
Resolução:
**Estratégia:** derive e aplique as definições; no fim confira com as identidades gerais.

**Passo 1 (6.1.1).** \(\nabla f=(y+z,\ x+z,\ x+y)\).

**Passo 2 (6.1.2).** \(\nabla\cdot\nabla f=\partial_x(y+z)+\partial_y(x+z)+\partial_z(x+y)=0\). (O laplaciano de f é 0: f é harmônica.)

**Passo 3 (6.2.1).** \(\nabla f=\Bigl(\frac{2xz}{x^2+y^2+4},\ \frac{2yz}{x^2+y^2+4},\ \ln(x^2+y^2+4)\Bigr)\).

**Passo 4 (6.2.2).** O rotacional do gradiente é 0: por exemplo, a 1ª componente é \(\partial_y(\ln(\cdot))-\partial_z\frac{2yz}{x^2+y^2+4}=\frac{2y}{x^2+y^2+4}-\frac{2y}{x^2+y^2+4}=0\), e as outras duas componentes se anulam do mesmo modo (igualdade das derivadas cruzadas).

**Resposta:** 6.1) \((y+z,x+z,x+y)\) e 0; 6.2) \(\bigl(\frac{2xz}{x^2+y^2+4},\frac{2yz}{x^2+y^2+4},\ln(x^2+y^2+4)\bigr)\) e \(\vec0\).
**Atenção ao gabarito do livro:** no 6.2 o gabarito imprime \(\ln(x^2+2+4)\) na 3ª componente; é erro de impressão, o correto é \(\ln(x^2+y^2+4)\).
Palavras: exercício 6.1 exercício 6.2 gradiente divergência laplaciano rotacional do gradiente campo harmônico

## lv-c6-ex6-3-4 | exercicio | Exercícios 6.3 e 6.4: curvas de nível e campo que gira
Páginas: livro, p. 335 (gabarito p. 464)
Enunciado:
6.3: para \(z=xy\), desenhe as curvas de nível e o campo gradiente; que relação existe entre eles? 6.4: para \(F=(y,-x)\), verifique que \(\nabla\times F=-2\vec k\) e que o campo gira em sentido horário.
Resolução:
**Estratégia:** o desenho do campo vetorial em alguns pontos mostra o padrão; o cálculo confirma.

**Passo 1 (6.3).** As curvas de nível \(xy=c\) são hipérboles (\(c\ne0\)) e os eixos coordenados (\(c=0\)). O gradiente é \(\nabla f=(y,x)\). Em \((1,1)\) vale \((1,1)\); em \((2,1)\), \((1,2)\); em \((1,-1)\), \((-1,1)\). Em cada ponto, \(\nabla f\) é perpendicular à curva de nível que passa por ele (o vetor tangente à curva \(xy=c\) é \((x,-y)\), e \((y,x)\cdot(x,-y)=0\)).

**Passo 2 (6.3, conclusão).** O gradiente é sempre perpendicular às curvas de nível e aponta no sentido em que a função cresce mais depressa. Isso vale para qualquer função diferenciável (com gradiente não nulo).

**Passo 3 (6.4).** \(\nabla\times F=\bigl(0,0,\ \partial_x(-x)-\partial_y(y)\bigr)=(0,0,-2)=-2\vec k\).

**Passo 4 (6.4, sentido).** Em \((1,0)\), \(F=(0,-1)\) (para baixo); em \((0,1)\), \(F=(1,0)\) (para a direita); em \((-1,0)\), \(F=(0,1)\); em \((0,-1)\), \(F=(-1,0)\). Isso é uma volta no sentido horário. Pela regra da mão direita, rotação horária no plano xy corresponde a um vetor para dentro da tela, isto é, \(-\vec k\), de acordo com o rotacional.

**Resposta:** o gradiente é perpendicular às curvas de nível; \(\nabla\times F=-2\vec k\) e o campo é horário.
Palavras: exercício 6.3 exercício 6.4 curvas de nível gradiente perpendicular hipérbole rotacional sentido horário regra da mão direita

## lv-c6-ex6-5-6 | exercicio | Exercícios 6.5 e 6.6: campo de Poiseuille e div(rot F)
Páginas: livro, p. 335 (gabarito p. 464)
Enunciado:
6.5: \(F=(0,0,4-x^2-y^2)\): desenhe, calcule rotacional e divergência, e analise perto da origem (raio 2). 6.6: \(F=(xyz,\ xyz,\ zx^2+zy^2)\): calcule \(\operatorname{div}(\operatorname{rot}F)\).
Resolução:
**Estratégia:** calcule \(\operatorname{rot}\) e \(\operatorname{div}\) pelas definições.

**Passo 1 (6.5, campo).** \(F\) aponta para cima (+z) com intensidade \(4-r^2\) onde \(r^2=x^2+y^2<4\); vale 4 no eixo z e decresce até 0 em \(r=2\). As linhas de campo são retas verticais paralelas. É o perfil de um fluxo laminar num tubo de raio 2 (Poiseuille).

**Passo 2 (6.5, operadores).** \(\operatorname{rot}F=(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)=(-2y,\ 2x,\ 0)\). \(\operatorname{div}F=R_z=0\).

**Passo 3 (6.5, interpretação).** Divergente nulo: não há fontes nem sumidouros. Rotacional não nulo fora do eixo: uma rodinha de pás colocada no plano xy gira, porque a velocidade varia com a distância ao eixo (cisalhamento), embora o fluxo seja reto.

**Passo 4 (6.6).** \(\operatorname{rot}F=(2yz-xy,\ xy-2xz,\ yz-xz)\). Então \(\operatorname{div}\operatorname{rot}F=\partial_x(2yz-xy)+\partial_y(xy-2xz)+\partial_z(yz-xz)=-y+x+y-x=0\).

**Resposta:** 6.5) \(\operatorname{rot}F=(-2y,2x,0)\), \(\operatorname{div}F=0\); 6.6) 0.
Palavras: exercício 6.5 exercício 6.6 campo vetorial rotacional divergência fluxo laminar Poiseuille div rot nulo

## lv-c6-ex6-7-8 | exercicio | Exercícios 6.7 e 6.8: verdadeiro ou falso e equação da onda
Páginas: livro, p. 335 (gabarito p. 464)
Enunciado:
6.7: (a) o campo \((yx^2,\ y^2x^2,\ xyz+x^2z^2)\) tem fontes exclusivamente no plano \(y=0\); (b) \(\nabla^2(x^2,\ y^2x^2,\ x^2z^2)=(2,\ 2x^2+2y^2,\ 2x^2+2z^2)\). 6.8: \(f(x,t)=\varphi(x+vt)+\varphi(x-vt)\): (1) gradiente; (2) laplaciano em 1D; (3) prove que \(f\) satisfaz a equação de onda \(f_{xx}-\frac1{v^2}f_{tt}=0\).
Resolução:
**Estratégia:** 6.7 pede o cálculo da divergência e do laplaciano; 6.8 usa a regra da cadeia com \(u=x+vt\) e \(w=x-vt\).

**Passo 1 (6.7a).** \(\operatorname{div}F=2xy+2x^2y+xy+2x^2z=x\,(3y+2xy+2xz)\). No plano \(y=0\), \(\operatorname{div}F=2x^2z\): positivo (fontes) para \(z>0\), negativo (sumidouros) para \(z<0\) e nulo para \(z=0\). Mas há fontes e sumidouros fora desse plano (por exemplo, em \((1,1,0)\) a divergência é \(3+2=5\)). **Falsa.**

**Passo 2 (6.7b).** O laplaciano age componente a componente: \(\nabla^2(x^2)=2\); \(\nabla^2(x^2y^2)=2y^2+2x^2\); \(\nabla^2(x^2z^2)=2z^2+2x^2\). **Verdadeira.**

**Passo 3 (6.8.1).** Com \(u=x+vt\), \(w=x-vt\): \(f_x=\varphi'(u)+\varphi'(w)\) e \(f_t=v\bigl(\varphi'(u)-\varphi'(w)\bigr)\). O gradiente é \((f_x,f_t)\).

**Passo 4 (6.8.2).** \(f_{xx}=\varphi''(u)+\varphi''(w)\).

**Passo 5 (6.8.3).** \(f_{tt}=v^2\bigl(\varphi''(u)+\varphi''(w)\bigr)\). Logo \(f_{xx}-\frac1{v^2}f_{tt}=0\): toda função da forma \(\varphi(x+vt)+\varphi(x-vt)\) (duas ondas que viajam em sentidos opostos) resolve a equação de onda.

**Resposta:** 6.7a) falsa; 6.7b) verdadeira; 6.8) \(\nabla f=(\varphi'(u)+\varphi'(w),\ v(\varphi'(u)-\varphi'(w)))\), \(f_{xx}=\varphi''(u)+\varphi''(w)\), e \(f\) satisfaz a equação de onda.
Palavras: exercício 6.7 exercício 6.8 verdadeiro falso divergência laplaciano equação da onda regra da cadeia d'Alembert fontes sumidouros

## lv-c6-ex6-9 | exercicio | Exercício 6.9: fontes e sumidouros de um campo
Páginas: livro, p. 336 (gabarito p. 465)
Enunciado:
\(F(x,y)=(xy^2,\ x^2+y^2,\ x^2+y^2)\). (a) A reta \((x,-1)\) é fonte ou sumidouro? (b) O semiplano \(y>0\) é fonte ou sumidouro? (c) Onde \(F\) não tem fontes nem sumidouros?
Resolução:
**Estratégia:** fonte onde \(\operatorname{div}F>0\), sumidouro onde \(\operatorname{div}F<0\). O campo depende só de x e y, e as componentes que entram na divergência são as duas primeiras.

**Passo 1.** \(\operatorname{div}F=\partial_x(xy^2)+\partial_y(x^2+y^2)=y^2+2y=y(y+2)\).

**Passo 2 (a).** Em \(y=-1\): \(\operatorname{div}F=-1<0\). É **sumidouro**.

**Passo 3 (b).** Em \(y>0\): \(y(y+2)>0\). É **fonte**.

**Passo 4 (c).** \(y(y+2)=0\) quando \(y=0\) ou \(y=-2\): as retas \((x,0)\) e \((x,-2)\).

**Resposta:** (a) sumidouro; (b) fonte; (c) as retas \(y=0\) e \(y=-2\). (O gabarito responde "sim, sim" às duas primeiras perguntas e dá as retas \((x,0)\) e \((x,-2)\).)
Palavras: exercício 6.9 divergência fonte sumidouro semiplano reta campo vetorial

## lv-c6-ex6-10-11 | exercicio | Exercícios 6.10 e 6.11: identidades e campo elétrico
Páginas: livro, p. 336 (gabarito p. 466)
Enunciado:
6.10: prove que \(\operatorname{div}(\operatorname{rot}F)=0\) para \(F\) de classe \(C^2\). 6.11: com \(\vec r=(x,y,z)\) e \(r=|\vec r|\): (1) \(\nabla\frac1r=-\frac{\vec r}{r^3}\); (2) \(\nabla\times\vec r=\vec0\); (3) para \(\vec E=KQ\frac{\vec e_r}{r^2}\), verifique \(\nabla\cdot\vec E=0\) e \(\nabla\times\vec E=\vec0\) fora da origem.
Resolução:
**Estratégia:** use derivadas parciais e o teorema de Schwarz (derivadas cruzadas iguais em \(C^2\)).

**Passo 1 (6.10).** \(\nabla\cdot(\nabla\times F)=\partial_x(F_{3,y}-F_{2,z})+\partial_y(F_{1,z}-F_{3,x})+\partial_z(F_{2,x}-F_{1,y})\). Os seis termos se cancelam em pares (\(F_{3,yx}=F_{3,xy}\), \(F_{2,zx}=F_{2,xz}\), \(F_{1,zy}=F_{1,yz}\)). Resultado 0.

**Passo 2 (6.11.1).** \(\partial_x\frac1r=-\frac{x}{r^3}\) (porque \(\partial_xr=\frac xr\)), e igual em y e z. Logo \(\nabla\frac1r=-\frac{\vec r}{r^3}\).

**Passo 3 (6.11.2).** \(\nabla\times(x,y,z)=(0-0,\ 0-0,\ 0-0)=\vec0\).

**Passo 4 (6.11.3).** \(\vec E=KQ\frac{\vec r}{r^3}\) (pois \(\vec e_r=\vec r/r\)). Divergência: \(\nabla\cdot\frac{\vec r}{r^3}=\frac{3}{r^3}+\vec r\cdot\nabla(r^{-3})=\frac3{r^3}-3r^{-4}\frac{\vec r}{r}\cdot\vec r=\frac3{r^3}-\frac3{r^3}=0\). Rotacional: \(\nabla\times(r^{-3}\vec r)=\nabla(r^{-3})\times\vec r+r^{-3}\nabla\times\vec r\). O gradiente de \(r^{-3}\) é paralelo a \(\vec r\), então o produto vetorial é 0, e o segundo termo também é 0. Portanto \(\nabla\times\vec E=\vec0\). (Note também que \(\vec E=-\nabla\frac{KQ}r\) pelo item 1.)

**Resposta:** as identidades valem, com as demonstrações acima.
Palavras: exercício 6.10 exercício 6.11 demonstração div rot campo elétrico carga pontual gradiente de 1/r Schwarz

## lv-c6-ex6-12-13 | exercicio | Exercícios 6.12 e 6.13: campo conservativo e função potencial
Páginas: livro, p. 336 (gabarito p. 466)
Enunciado:
6.12: verifique se são conservativos: (1) \((z+y,\ z,\ y+x)\); (2) \(e^{y+2z}(1,x,2x)\); (3) \((e^x\cos y+yz,\ xz-e^x\operatorname{sen}y,\ xy+z)\); (4) o campo elétrico do 6.11. 6.13: ache o potencial de (1) \((e^x\operatorname{sen}y,\ e^x\cos y)\); (2) \((2y+3z,\ 2x+4z,\ 3x+4y)\); (3) \(a(x,y)\), \(a>0\).
Resolução:
**Estratégia:** calcule o rotacional. Se for \(\vec0\) numa região simplesmente conexa, o campo é conservativo. Depois construa \(f\) integrando uma componente de cada vez.

**Passo 1 (6.12.1).** \(\operatorname{rot}=(1-1,\ 1-1,\ 0-1)=(0,0,-1)\ne0\). **Não** é conservativo.

**Passo 2 (6.12.2).** \(P=e^{y+2z}\), \(Q=xe^{y+2z}\), \(R=2xe^{y+2z}\). \(R_y-Q_z=2xe-2xe=0\); \(P_z-R_x=2e-2e=0\); \(Q_x-P_y=e-e=0\). **Conservativo** (potencial \(xe^{y+2z}\)).

**Passo 3 (6.12.3).** \(R_y-Q_z=x-x=0\); \(P_z-R_x=y-y=0\); \(Q_x-P_y=(z-e^x\operatorname{sen}y)-(-e^x\operatorname{sen}y+z)=0\). **Conservativo** (potencial \(e^x\cos y+xyz+\frac{z^2}2\)).

**Passo 4 (6.12.4).** \(\vec E=\nabla\bigl(-\frac{KQ}r\bigr)\), definido em \(\mathbb R^3\setminus\{0\}\), e o rotacional é 0. **Conservativo**, com potencial \(V=\frac{KQ}r\) para \(\vec E=-\nabla V\).

**Passo 5 (6.13.1).** \(f_x=e^x\operatorname{sen}y\Rightarrow f=e^x\operatorname{sen}y+g(y)\). \(f_y=e^x\cos y+g'(y)=e^x\cos y\Rightarrow g'=0\). \(f=e^x\operatorname{sen}y+C\).

**Passo 6 (6.13.2).** \(f=2xy+3xz+g(y,z)\). \(f_y=2x+g_y=2x+4z\Rightarrow g=4yz+h(z)\). \(f_z=3x+4y+h'=3x+4y\Rightarrow h'=0\). \(f=2xy+3xz+4yz+C\).

**Passo 7 (6.13.3).** \(f=\frac a2(x^2+y^2)+C\).

**Resposta:** 6.12) não, sim, sim, sim; 6.13) \(e^x\operatorname{sen}y+C\); \(2xy+3xz+4yz+C\); \(\frac a2(x^2+y^2)+C\).
Palavras: exercício 6.12 exercício 6.13 campo conservativo rotacional função potencial integrar componentes gradiente

## lv-c6-ex6-14 | exercicio | Exercício 6.14: campo radial unitário
Páginas: livro, p. 336 (gabarito p. 466)
Enunciado:
\(F=\Bigl(\frac{x}{\sqrt{x^2+y^2}},\ \frac y{\sqrt{x^2+y^2}}\Bigr)\). (a) É irrotacional em \(\mathbb R^2\setminus\{0\}\)? (b) Existe potencial? (c) É conservativo? (d) Verifique que a circulação é nula em qualquer curva fechada, contenha ou não a origem.
Resolução:
**Estratégia:** note que \(F=\nabla r\), com \(r=\sqrt{x^2+y^2}\).

**Passo 1 (a).** \(Q_x-P_y=-\frac{xy}{r^3}+\frac{xy}{r^3}=0\). Sim, é irrotacional.

**Passo 2 (b).** \(\nabla r=\bigl(\frac xr,\frac yr\bigr)=F\). O potencial é \(f=\sqrt{x^2+y^2}+c\) (um cone sem o vértice, que é onde \(f\) não é diferenciável).

**Passo 3 (c).** Como existe um potencial definido em todo \(\mathbb R^2\setminus\{0\}\), o campo é conservativo nessa região (mesmo ela não sendo simplesmente conexa; o que importa é que o potencial exista no domínio todo).

**Passo 4 (d).** A circulação em curva fechada \(\gamma\) que não passa pela origem é \(f(\text{fim})-f(\text{início})=0\), porque \(f=r\) é uma função de valor único e contínua em todo o domínio. Isso vale para curvas que envolvem a origem ou não. (O contraste é o campo \(\bigl(\frac{-y}{r^2},\frac x{r^2}\bigr)\), também irrotacional, mas cuja circulação em volta da origem é \(2\pi\): ele não tem potencial de valor único.)

**Resposta:** (a) sim; (b) \(f=\sqrt{x^2+y^2}+c\); (c) sim; (d) circulação 0 em toda curva fechada que evita a origem.
Palavras: exercício 6.14 campo radial irrotacional potencial conservativo domínio não simplesmente conexo circulação curva fechada

## lv-c6-ex6-15-16 | exercicio | Exercícios 6.15 e 6.16: linhas de campo
Páginas: livro, pp. 336-337 (gabarito p. 466)
Enunciado:
6.15: ache as linhas de campo de (1) \(F=(x,-y)\) e a que passa por \((1,1)\); (2) \(F=(y,1,0)\) e a que passa por \((2,1,0)\); (3) \(G=x^2+2y^2+3z^2=C\) (família de elipsoides) e o campo \(F=\operatorname{grad}G\). 6.16: mostre que as linhas do campo elétrico \(\vec E\) do 6.11 são retas radiais.
Resolução:
**Estratégia:** uma linha de campo \(\gamma(t)\) satisfaz \(\gamma'(t)=F(\gamma(t))\), o que leva a um sistema de EDOs.

**Passo 1 (6.15.1).** \(x'=x\), \(y'=-y\), então \(x=Ae^t\), \(y=Be^{-t}\) e \(xy=AB\) constante. As linhas são as hipérboles \(xy=c\). Por \((1,1)\): \(y=\frac1x\).

**Passo 2 (6.15.2).** \(y'=1\Rightarrow y=t+c_1\); \(x'=y\Rightarrow x=\frac{t^2}2+c_1t+c_2\); \(z'=0\Rightarrow z\) constante. Eliminando t: \(x=\frac{y^2}2+C\). Por \((2,1,0)\): \(C=\frac32\). A curva é a parábola \(x=\frac{y^2}2+\frac32\), \(z=0\).

**Passo 3 (6.15.3).** \(F=\nabla G=(2x,4y,6z)\) (as superfícies \(G=C\) são elipsoides para \(C>0\); o enunciado imprime \(C\le0\), que é um erro de impressão). As linhas de campo: \(x'=2x\), \(y'=4y\), \(z'=6z\), então \(\gamma(t)=(Ae^{2t},\,Be^{4t},\,Ce^{6t})\). Elas cruzam cada elipsoide perpendicularmente.

**Passo 4 (6.16).** \(\vec E=KQ\frac{\vec r}{r^3}\) é paralelo a \(\vec r\). Então \(\frac{dx}x=\frac{dy}y=\frac{dz}z\), o que dá \(y=\lambda x\), \(z=\mu x\): retas que passam pela origem, no sentido radial para fora (se \(KQ>0\)).

**Resposta:** 6.15) \(xy=c\), com \(y=\frac1x\); \(x=\frac{y^2}2+\frac32,\ z=0\); \((Ae^{2t},Be^{4t},Ce^{6t})\). 6.16) retas radiais.
**Atenção ao gabarito do livro:** no 6.15.3 o gabarito imprime \((Ae^{2t},Be^{3t},Ce^{4t})\). Para \(F=\nabla G=(2x,4y,6z)\), os expoentes são 2, 4, 6 (ou, reescalando o tempo, 1, 2, 3), e não 2, 3, 4.
Palavras: exercício 6.15 exercício 6.16 linhas de campo equações diferenciais hipérbole parábola elipsoides campo elétrico retas radiais

## lv-c6-ex6-17 | exercicio | Exercício 6.17: integrais de linha de primeiro tipo
Páginas: livro, p. 337 (gabarito p. 467)
Enunciado:
Calcule \(\int_\Gamma f\,ds\): (1) \((x+y)\) no contorno do triângulo \(O(0,0)\), \(A(1,0)\), \(B(0,1)\); (2) \(y^2\) em um arco da cicloide \(x=a(t-\operatorname{sen}t)\), \(y=a(1-\cos t)\), \(0\le t\le2\pi\); (3) \(x^{4/3}+y^{4/3}\) na astroide \(x^{2/3}+y^{2/3}=a^{2/3}\); (4) \(x^2\) na circunferência \(x^2+y^2+z^2=a^2\), \(x+y+z=0\); (5) \(z\) na hélice cônica \(x=t\cos t\), \(y=t\operatorname{sen}t\), \(z=t\), \(0\le t\le t_0\).
Resolução:
**Estratégia:** parametrize, calcule \(|r'(t)|\) e integre \(f(r(t))\,|r'(t)|\).

**Passo 1 (1).** Em \(OA\) (\(y=0\)): \(\int_0^1x\,dx=\frac12\). Em \(OB\): \(\frac12\). Em \(AB\) (\(x+y=1\), \(ds=\sqrt2\,dx\)): \(\int_0^1 1\cdot\sqrt2\,dx=\sqrt2\). Total \(1+\sqrt2\).

**Passo 2 (2).** \(|r'|=a\sqrt{(1-\cos t)^2+\operatorname{sen}^2t}=a\sqrt{2-2\cos t}=2a\operatorname{sen}\frac t2\). \(y^2=4a^2\operatorname{sen}^4\frac t2\). \(\int_0^{2\pi}8a^3\operatorname{sen}^5\frac t2dt=16a^3\int_0^\pi\operatorname{sen}^5u\,du=16a^3\cdot\frac{16}{15}=\frac{256}{15}a^3\).

**Passo 3 (3).** Com \(x=a\cos^3t\), \(y=a\operatorname{sen}^3t\): \(ds=3a|\operatorname{sen}t\cos t|dt\), e \(x^{4/3}+y^{4/3}=a^{4/3}(\cos^4t+\operatorname{sen}^4t)\). Por simetria, quatro vezes o 1º quadrante: \(4\cdot3a^{7/3}\int_0^{\pi/2}(\cos^4t+\operatorname{sen}^4t)\operatorname{sen}t\cos t\,dt=12a^{7/3}\bigl(\frac16+\frac16\bigr)=4a^{7/3}\).

**Passo 4 (4).** A curva é um círculo máximo (raio a). Por simetria entre x, y e z, \(\oint x^2ds=\frac13\oint(x^2+y^2+z^2)ds=\frac{a^2}3\cdot2\pi a=\frac{2\pi a^3}3\).

**Passo 5 (5).** \(r'=(\cos t-t\operatorname{sen}t,\ \operatorname{sen}t+t\cos t,\ 1)\), \(|r'|^2=1+t^2+1=2+t^2\). \(\int_0^{t_0}t\sqrt{2+t^2}dt=\frac13\bigl[(2+t_0^2)^{3/2}-2^{3/2}\bigr]\).

**Resposta:** \(1+\sqrt2\); \(\frac{256}{15}a^3\); \(4a^{7/3}\); \(\frac{2\pi a^3}3\); \(\frac13\bigl[(2+t_0^2)^{3/2}-2^{3/2}\bigr]\).
Palavras: exercício 6.17 integral de linha primeiro tipo comprimento de arco cicloide astroide hélice cônica triângulo círculo máximo simetria

## lv-c6-ex6-18 | exercicio | Exercício 6.18: integrais de linha de segundo tipo
Páginas: livro, p. 337 (gabarito p. 467)
Enunciado:
Calcule \(\int_\Gamma P\,dx+Q\,dy+R\,dz\): (1) \((x^2-2xy)dx+(y^2-2xy)dy\) em \(y=x^2\), \(-1\le x\le1\); (2) \((x^2+y^2)dx+(x^2-y^2)dy\) em um arco da cicloide \(x=a(t-\operatorname{sen}t)\), \(y=a(1-\cos t)\), \(0\le t\le2\pi\); (3) \(y^2dx+2xy\,dy\) na circunferência \(x^2+y^2=a^2\); (4) \(\frac{y\,dx+x\,dy}{x^2+y^2}\) na reta \(y=x\), de \(x=1\) a \(x=2\); (5) \(yz\,dx+xz\,dy+xy\,dz\) na hélice \(x=a\cos t\), \(y=a\operatorname{sen}t\), \(z=kt\), \(0\le t\le2\pi\); (6) \((4xy-3x^2z^2+1)dx+(2x^2+2)dy-(2x^3z+3z^2)dz\) na hélice \(x=\cos t\), \(y=\operatorname{sen}t\), \(z=6t\), \(0\le t\le\pi\).
Resolução:
**Estratégia:** antes de parametrizar, teste se o campo é conservativo; se for, use o potencial.

**Passo 1 (1).** Com \(y=x^2\), \(dy=2x\,dx\): \(\int_{-1}^1\bigl[(x^2-2x^3)+(x^4-2x^3)2x\bigr]dx=\int_{-1}^1(x^2-2x^3-4x^4+2x^5)dx=\frac23-\frac85=-\frac{14}{15}\) (as potências ímpares se anulam).

**Passo 2 (2).** Divida em quatro termos: \(\int x^2dx=\frac{(2\pi a)^3}3=\frac{8\pi^3a^3}3\); \(\int y^2dx=a^3\int_0^{2\pi}(1-\cos t)^3dt=5\pi a^3\); \(\int x^2dy=-2a^3\int_0^{2\pi}(t-\operatorname{sen}t)(1-\cos t)^2dt=-6\pi^2a^3\) (por partes); \(-\int y^2dy=-\frac{y^3}3\Big|_0^{2\pi}=0\). Soma: \(a^3\bigl(\frac{8\pi^3}3-6\pi^2+5\pi\bigr)\approx39{,}17\,a^3\).

**Passo 3 (3).** \(y^2dx+2xy\,dy=d(xy^2)\): campo conservativo. Curva fechada: 0.

**Passo 4 (4).** Em \(y=x\): \(\frac{x\,dx+x\,dx}{2x^2}=\frac{dx}x\). \(\int_1^2\frac{dx}x=\ln2\).

**Passo 5 (5).** O integrando é \(d(xyz)\), exato. A hélice vai de \((a,0,0)\) a \((a,0,2\pi k)\), e \(xyz=0\) nas duas pontas: 0.

**Passo 6 (6).** O campo é conservativo (potencial \(f=2x^2y-x^3z^2+x+2y-z^3\): \(f_x=4xy-3x^2z^2+1\), \(f_y=2x^2+2\), \(f_z=-2x^3z-3z^2\)). Ponto inicial (\(t=0\)): \((1,0,0)\), \(f=1\). Ponto final (\(t=\pi\)): \((-1,0,6\pi)\), \(f=0+36\pi^2-1+0-216\pi^3\). Diferença: \(36\pi^2-216\pi^3-2\).

**Resposta:** \(-\frac{14}{15}\); \(a^3\bigl(\frac{8\pi^3}3-6\pi^2+5\pi\bigr)\); 0; \(\ln2\); 0; \(36\pi^2-216\pi^3-2\).
**Atenção ao gabarito do livro:** no item 2 o livro imprime \(-2\pi a^2\). O integrando é de grau 3 em \(a\) e a conta direta (conferida numericamente, com \(a=1\) o valor é \(\approx39{,}17\)) dá o resultado acima, e não \(-2\pi a^2\).
Palavras: exercício 6.18 integral de linha segundo tipo trabalho cicloide hélice parábola campo conservativo função potencial diferencial exata

## lv-c6-ex6-19-21 | exercicio | Exercícios 6.19 a 6.21: teorema de Green e áreas
Páginas: livro, pp. 337-338 (gabarito p. 467)
Enunciado:
6.19: \(\oint[e^x\operatorname{sen}y\,dx+(e^x\cos y+2x)dy]\), com C o arco da circunferência \(x^2+y^2=4\) no 2º quadrante mais os eixos, no sentido anti-horário. 6.20: use Green para a área de D: (1) região limitada por \(y=-x\), \(y=\frac12\), \(x=0\), \(y=2-x^2\); (2) região do 1º quadrante entre a elipse \(x^2+4y^2=16\) (dentro) e a circunferência de raio 4 (fora). 6.21: \(\oint y^2dx+3xy\,dy\), fronteira (anti-horária) da região semianular do semiplano superior entre \(x^2+y^2=1\) e \(x^2+y^2=9\).
Resolução:
**Estratégia:** Green troca a integral de linha em curva fechada por \(\iint(Q_x-P_y)dA\).

**Passo 1 (6.19).** \(Q_x-P_y=(e^x\cos y+2)-e^x\cos y=2\). A região é um quarto de disco de raio 2, área \(\pi\). Resultado: \(2\pi\).

**Passo 2 (6.20.1).** A região tem vértices em \((-1,1)\), \((-\frac12,\frac12)\), \((0,\frac12)\), \((0,2)\): para \(-1\le x\le0\), y vai de \(\max(-x,\frac12)\) até \(2-x^2\). Pela fórmula \(A=\oint x\,dy\), percorrendo no sentido anti-horário: (i) reta \(y=-x\), de \((-1,1)\) a \((-\frac12,\frac12)\): \(x=-y\), \(\int_1^{1/2}(-y)dy=\frac38\); (ii) segmento \(y=\frac12\): \(dy=0\), contribui 0; (iii) segmento \(x=0\): contribui 0; (iv) parábola de \((0,2)\) até \((-1,1)\): \(\int_0^{-1}x(-2x)dx=\frac23\). \(A=\frac38+\frac23=\frac{25}{24}\).

**Passo 3 (6.20.2).** Área do quarto de círculo de raio 4: \(4\pi\). Área do quarto da elipse (semieixos 4 e 2): \(2\pi\). A região entre elas tem área \(4\pi-2\pi=2\pi\).

**Passo 4 (6.21).** \(Q_x-P_y=3y-2y=y\). \(\iint y\,dA=\int_0^\pi\int_1^3r\operatorname{sen}\theta\cdot r\,dr\,d\theta=2\cdot\frac{27-1}3=\frac{52}3\).

**Resposta:** \(2\pi\); \(\frac{25}{24}\) e \(2\pi\); \(\frac{52}3\).
Palavras: exercício 6.19 exercício 6.20 exercício 6.21 teorema de Green área por integral de linha semianel elipse quarto de disco anti-horário

## lv-c6-ex6-22 | exercicio | Exercício 6.22: cinco integrais com Green
Páginas: livro, p. 338 (gabarito pp. 467-468)
Enunciado:
Use Green: (1) \(\oint(x+y)^2dx-(x^2+y^2)dy\) no triângulo \(A(1,1)\), \(B(3,2)\), \(C(2,5)\); (2) \(\oint xy^2dx-x^2y\,dy\) na circunferência \(x^2+y^2=a^2\); (3) \(\oint(x+y)dx-(x-y)dy\) na elipse \(\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\); (4) \(\oint e^x[(1-\cos y)dx-(y-\operatorname{sen}y)dy]\) no contorno de \(0<x<\pi\), \(0<y<\operatorname{sen}x\); (5) \(\oint e^{-(x^2-y^2)}(\cos2xy\,dx+\operatorname{sen}2xy\,dy)\).
Resolução:
**Estratégia:** calcule \(Q_x-P_y\) e integre sobre a região, com orientação positiva.

**Passo 1 (1).** \(Q_x-P_y=-2x-2(x+y)=-4x-2y\). O triângulo tem área \(\frac12|(2)(4)-(1)(1)|=\frac72\) (orientação positiva, \(A\to B\to C\)) e centroide \((2,\frac83)\). \(\iint=-4\cdot2\cdot\frac72-2\cdot\frac83\cdot\frac72=-28-\frac{56}3=-\frac{140}3=-46\tfrac23\).

**Passo 2 (2).** \(Q_x-P_y=-2xy-2xy=-4xy\), ímpar na circunferência: resultado 0.

**Passo 3 (3).** \(Q_x-P_y=-1-1=-2\). \(-2\cdot\pi ab=-2\pi ab\).

**Passo 4 (4).** \(Q_x-P_y=-e^x(y-\operatorname{sen}y)-e^x\operatorname{sen}y=-ye^x\). \(\iint=-\int_0^\pi e^x\frac{\operatorname{sen}^2x}2dx\). Com \(\operatorname{sen}^2x=\frac{1-\cos2x}2\) e \(\int_0^\pi e^x\cos2x\,dx=\frac{e^\pi-1}5\): \(\int_0^\pi e^x\operatorname{sen}^2x\,dx=\frac12(e^\pi-1)\bigl(1-\frac15\bigr)=\frac25(e^\pi-1)\). Resultado: \(-\frac12\cdot\frac25(e^\pi-1)=-\frac{e^\pi-1}5\).

**Passo 5 (5).** \(P=e^{y^2-x^2}\cos2xy\), \(Q=e^{y^2-x^2}\operatorname{sen}2xy\). \(Q_x=e^{y^2-x^2}(-2x\operatorname{sen}2xy+2y\cos2xy)=P_y\). O integrando é exato e a curva é fechada: 0.

**Resposta:** \(-46\frac23\); 0; \(-2\pi ab\); \(-\frac{e^\pi-1}5\); 0.
Palavras: exercício 6.22 teorema de Green integral de linha triângulo circunferência elipse exponencial integrando exato

## lv-c6-ex6-23-27 | exercicio | Exercícios 6.23 e 6.27: Green para áreas e o ciclo termodinâmico
Páginas: livro, pp. 338-339 (gabarito p. 468)
Enunciado:
6.23: resolva o exemplo 5.40 do capítulo 5 usando a fórmula de Green para áreas. 6.27: o ciclo ABCDA no diagrama P-V (A→B isotérmico \(PV=I_1\); B→C politrópico \(PV^\gamma=C_1\), \(\gamma>1\); C→D isotérmico \(PV=I_2\); D→A politrópico \(PV^\gamma=C_2\)): mostre que \(W_{ciclo}=\frac{I_1-I_2}{\gamma-1}\ln\frac{C_1}{C_2}\).
Resolução:
**Estratégia:** o trabalho no ciclo é \(\oint P\,dV\), igual à área da região do ciclo no plano P-V (pelo teorema de Green).

**Passo 1 (6.23).** O exemplo 5.40 não está nas fontes consultadas aqui. O método é: \(A=\frac12\oint x\,dy-y\,dx\) (ou \(\oint x\,dy\)), com a curva percorrida no sentido anti-horário e parametrizada trecho a trecho, como foi feito nos itens 6.20 e 6.22. Peça ao aluno para informar o enunciado do exemplo.

**Passo 2 (6.27, relações).** De \(PV=I\) e \(PV^\gamma=C\) segue \(V^{\gamma-1}=\frac CI\). Então: \(V_A^{\gamma-1}=\frac{C_2}{I_1}\), \(V_B^{\gamma-1}=\frac{C_1}{I_1}\), \(V_C^{\gamma-1}=\frac{C_1}{I_2}\), \(V_D^{\gamma-1}=\frac{C_2}{I_2}\). Daí \(\ln\frac{V_B}{V_A}=\ln\frac{V_C}{V_D}=\frac1{\gamma-1}\ln\frac{C_1}{C_2}\).

**Passo 3 (6.27, isotermas).** \(W_{AB}=\int\frac{I_1}VdV=I_1\ln\frac{V_B}{V_A}=\frac{I_1}{\gamma-1}\ln\frac{C_1}{C_2}\). \(W_{CD}=I_2\ln\frac{V_D}{V_C}=-\frac{I_2}{\gamma-1}\ln\frac{C_1}{C_2}\).

**Passo 4 (6.27, politrópicas).** \(W_{BC}=\int C_1V^{-\gamma}dV=\frac{C_1}{1-\gamma}\bigl(V_C^{1-\gamma}-V_B^{1-\gamma}\bigr)=\frac{I_2-I_1}{1-\gamma}=\frac{I_1-I_2}{\gamma-1}\). \(W_{DA}=\frac{C_2}{1-\gamma}\bigl(V_A^{1-\gamma}-V_D^{1-\gamma}\bigr)=\frac{I_1-I_2}{1-\gamma}=-\frac{I_1-I_2}{\gamma-1}\). Os dois trabalhos se cancelam.

**Passo 5 (6.27, soma).** \(W_{ciclo}=\frac{I_1-I_2}{\gamma-1}\ln\frac{C_1}{C_2}\).

**Resposta:** 6.27) \(W_{ciclo}=\frac{I_1-I_2}{\gamma-1}\ln\frac{C_1}{C_2}\). O 6.23 depende do exemplo 5.40, que não está disponível aqui.
Palavras: exercício 6.23 exercício 6.27 ciclo termodinâmico trabalho área no diagrama PV isotérmico politrópico Green

## lv-c6-ex6-24-26 | exercicio | Exercícios 6.24 a 6.26: campo elétrico em cilíndricas e esféricas
Páginas: livro, pp. 338-339 (gabarito: demonstrações)
Enunciado:
6.24: \(V=\frac{KQ}{\sqrt{\rho^2+z^2}}\) em cilíndricas; calcule \(\vec E=-\nabla V\) e verifique \(\vec E=KQ\bigl[\hat e_\rho\frac\rho{(\rho^2+z^2)^{3/2}}+\hat k\frac z{(\rho^2+z^2)^{3/2}}\bigr]\). 6.25: use a divergência em cilíndricas e mostre \(\operatorname{Div}\vec E=0\) fora da origem. 6.26: refaça em esféricas com \(V=\frac{KQ}r\).
Resolução:
**Estratégia:** use as fórmulas de gradiente e divergência do sistema de coordenadas.

**Passo 1 (6.24).** \(\nabla V=\hat e_\rho\partial_\rho V+\hat e_\theta\frac1\rho\partial_\theta V+\hat k\,\partial_zV\). \(V\) não depende de \(\theta\). \(\partial_\rho V=-\frac{KQ\rho}{(\rho^2+z^2)^{3/2}}\) e \(\partial_zV=-\frac{KQz}{(\rho^2+z^2)^{3/2}}\). Logo \(\vec E=-\nabla V=KQ\Bigl[\frac{\rho\,\hat e_\rho+z\hat k}{(\rho^2+z^2)^{3/2}}\Bigr]\).

**Passo 2 (6.25).** A divergência em cilíndricas é \(\frac1\rho\partial_\rho(\rho F_\rho)+\frac1\rho\partial_\theta F_\theta+\partial_zF_z\). (O enunciado imprime \(\rho^2F_\rho\); a fórmula correta tem \(\rho F_\rho\).) Com \(F_\rho=\frac{KQ\rho}{(\rho^2+z^2)^{3/2}}\): \(\rho F_\rho=\frac{KQ\rho^2}{(\rho^2+z^2)^{3/2}}\), \(\partial_\rho(\rho F_\rho)=KQ\frac{2\rho(\rho^2+z^2)-3\rho^3}{(\rho^2+z^2)^{5/2}}\), e dividindo por \(\rho\): \(KQ\frac{2z^2-\rho^2}{(\rho^2+z^2)^{5/2}}\). Com \(F_z=\frac{KQz}{(\rho^2+z^2)^{3/2}}\): \(\partial_zF_z=KQ\frac{\rho^2-2z^2}{(\rho^2+z^2)^{5/2}}\). \(F_\theta=0\). A soma é 0.

**Passo 3 (6.26).** Em esféricas, \(\nabla V=\hat e_r\partial_rV+\dots=-\frac{KQ}{r^2}\hat e_r\), então \(\vec E=\frac{KQ}{r^2}\hat e_r\). A divergência é \(\frac1{r^2}\partial_r(r^2E_r)+\dots=\frac1{r^2}\partial_r(KQ)=0\) para \(r\ne0\).

**Resposta:** as três verificações dão \(\vec E=\frac{KQ}{r^2}\hat e_r\) (em cada sistema) e \(\operatorname{Div}\vec E=0\) fora da origem.
Palavras: exercício 6.24 exercício 6.25 exercício 6.26 campo elétrico potencial gradiente coordenadas cilíndricas esféricas divergência nula

## lv-c6-ex6-28 | exercicio | Exercício 6.28: fluxo do rotacional por superfície fechada
Páginas: livro, p. 339
Enunciado:
Seja \(F=\nabla\times A\), com \(A\) de classe \(C^2\) em um aberto \(S\subset\mathbb R^3\). Mostre que o fluxo de \(F\) por qualquer superfície fechada, orientável e suave por partes \(\Sigma\subset S\) é nulo.
Resolução:
**Estratégia:** use o teorema da divergência e a identidade \(\operatorname{div}\operatorname{rot}=0\).

**Passo 1.** Seja \(\Omega\) o sólido limitado por \(\Sigma\), com \(\Omega\subset S\). Pelo teorema da divergência, \(\iint_\Sigma F\cdot n\,dS=\iiint_\Omega\nabla\cdot F\,dV\). (Se \(\Omega\) não estiver contido em \(S\), use o teorema de Stokes: divida \(\Sigma\) em duas partes \(\Sigma_1,\Sigma_2\) com a mesma curva de fronteira \(\gamma\); os fluxos são \(\oint_\gamma A\cdot dr\) e \(-\oint_\gamma A\cdot dr\), e a soma é 0.)

**Passo 2.** \(\nabla\cdot F=\nabla\cdot(\nabla\times A)=0\) (exercício 6.10). Logo a integral tripla é 0.

**Resposta:** o fluxo é 0.
Palavras: exercício 6.28 potencial vetor fluxo nulo superfície fechada teorema da divergência Stokes div rot
