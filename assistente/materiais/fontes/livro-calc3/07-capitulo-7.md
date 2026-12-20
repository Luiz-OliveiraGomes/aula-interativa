---
id: livro-c3-cap7
titulo: Cálculo III · Livro de Cálculo III (Villanueva e Carrion), capítulo 7: teoria de superfícies, exercícios 7.1 a 7.38 resolvidos
disciplina: Cálculo III
assunto: parametrização de superfícies, superfícies de revolução, plano tangente e reta normal, superfícies de nível, comprimento de curva, área de superfície, integral de superfície escalar, massa e momento de inércia de cascas
origem: Exercícios propostos 7.1 a 7.38 do capítulo 7 do livro Cálculo III: Funções de Várias Variáveis (Villanueva e Carrion, UFRN, 2024), pp. 375-381, com o gabarito das pp. 468-474. Resoluções escritas passo a passo pelo Claude Code em 20/12/2026 e conferidas numericamente; onde o gabarito impresso difere, o item avisa.
selo: resolução passo a passo baseada no gabarito do livro, não revisada pelo professor
---

Resoluções reescritas com palavras próprias a partir do gabarito do livro. Quando o resultado calculado aqui difere do gabarito impresso, o item traz a marca "Atenção ao gabarito do livro".

## lv-c7-metodos | explicacao | Capítulo 7 do livro: roteiro de superfícies, planos tangentes e áreas
Páginas: livro, cap. 7 (pp. 336-374)
Enunciado:
Como parametrizar uma superfície, achar plano tangente e reta normal, e calcular área e integral de superfície?
Resolução:
**Plano tangente.**
- Gráfico \(z=f(x,y)\) em \((x_0,y_0)\): \(z-z_0=f_x(x-x_0)+f_y(y-y_0)\), com vetor normal \((f_x,f_y,-1)\).
- Superfície de nível \(F(x,y,z)=c\): normal \(\nabla F\) e plano \(\nabla F(P)\cdot(X-P)=0\). A reta normal é \(P+\lambda\nabla F(P)\).
- Parametrizada \(\varphi(u,v)\): normal \(\varphi_u\times\varphi_v\).

**Área.** \(A=\iint_D|\varphi_u\times\varphi_v|\,du\,dv\). Para \(z=f(x,y)\), \(A=\iint\sqrt{1+f_x^2+f_y^2}\,dx\,dy\). Para revolução de \(y=f(x)\) em torno do eixo x, \(A=2\pi\int|f|\sqrt{1+f'^2}dx\).

**Integral de superfície escalar:** \(\iint_Sg\,dS=\iint_Dg(\varphi)\,|\varphi_u\times\varphi_v|\,dA\). Massa de casca: \(g=\sigma\). Momento de inércia: \(g=d^2\sigma\).

**Comprimento de curva:** \(L=\int|r'(t)|dt\).

**Parametrizações úteis.** Esfera: \((R\operatorname{sen}\varphi\cos\theta,R\operatorname{sen}\varphi\operatorname{sen}\theta,R\cos\varphi)\). Cilindro: \((R\cos\theta,R\operatorname{sen}\theta,z)\). Revolução em torno de z da curva \(z=g(t)\): \((t\cos\theta,t\operatorname{sen}\theta,g(t))\).
Palavras: roteiro superfícies plano tangente reta normal área de superfície parametrização superfície de revolução integral de superfície capítulo 7 livro

## lv-c7-ex7-1 | exercicio | Exercício 7.1: superfícies de revolução em torno do eixo z
Páginas: livro, p. 375 (gabarito p. 468)
Enunciado:
Parametrize a superfície obtida girando em torno do eixo z: (a) a parábola \(z=h-(t-a)^2\), \(a\ge\sqrt h\), no plano zx (1º quadrante); (b) a circunferência \(z^2+(x-a)^2=b^2\), \(a>b\); (c) a metade da astroide \((a\cos^3t,\ a\operatorname{sen}^3t)\), \(-\frac\pi2\le t\le\frac\pi2\), no plano zx (x = \(a\cos^3t\), z = \(a\operatorname{sen}^3t\)).
Resolução:
**Estratégia:** um ponto da curva \((x(t),0,z(t))\) vira, ao girar o ângulo \(\theta\), \((x\cos\theta,\ x\operatorname{sen}\theta,\ z)\).

**Passo 1 (a).** \(\varphi(t,\theta)=\bigl(t\cos\theta,\ t\operatorname{sen}\theta,\ h-(t-a)^2\bigr)\), \(\theta\in[0,2\pi]\), \(a-\sqrt h\le t\le a+\sqrt h\) (o intervalo onde \(z\ge0\)).

**Passo 2 (b).** A circunferência é \(x=a+b\cos s\), \(z=b\operatorname{sen}s\). A superfície é um toro: \(\varphi(s,\theta)=\bigl((a+b\cos s)\cos\theta,\ (a+b\cos s)\operatorname{sen}\theta,\ b\operatorname{sen}s\bigr)\), \(s,\theta\in[0,2\pi]\). O gabarito usa duas cascas, \(\varphi=(t\cos\theta,t\operatorname{sen}\theta,\pm\sqrt{b^2-(t-a)^2})\), \(a-b\le t\le a+b\) (hemisfério norte com sinal + e sul com −).

**Passo 3 (c).** \(\varphi(t,\theta)=\bigl(a\cos^3t\cos\theta,\ a\cos^3t\operatorname{sen}\theta,\ a\operatorname{sen}^3t\bigr)\), \(\theta\in[0,2\pi]\), \(-\frac\pi2\le t\le\frac\pi2\). É um "limão" (astroide girada, com pontas nos polos).

**Resposta:** as três parametrizações acima.
Palavras: exercício 7.1 superfície de revolução parametrização parábola toro astroide eixo z

## lv-c7-ex7-2-3 | exercicio | Exercícios 7.2 e 7.3: plano por três pontos, plano tangente ao cone e demonstrações
Páginas: livro, p. 375 (gabarito p. 469)
Enunciado:
7.2: (1) plano por \(P(1,1,1)\), \(Q(2,1,2)\), \(R(0,2,1)\); (2) plano tangente e reta normal ao cone \(\frac{x^2}{16}+\frac{y^2}9-\frac{z^2}8=0\) em \(M_0(4,3,4)\). 7.3: (1) o plano tangente num ponto extremal de \(z=f(x,y)\) é \(z=f(x_0,y_0)\); (2) o plano tangente a \(ax^2+by^2+cz^2=k\) em \(M(x_0,y_0,z_0)\) é \(ax_0x+by_0y+cz_0z=k\).
Resolução:
**Estratégia:** plano por três pontos usa o produto vetorial; plano tangente a nível usa o gradiente.

**Passo 1 (7.2.1).** \(\vec{PQ}=(1,0,1)\), \(\vec{PR}=(-1,1,0)\). Normal \(=\vec{PQ}\times\vec{PR}=(-1,-1,1)\). Plano: \(-(x-1)-(y-1)+(z-1)=0\), isto é, \(x+y-z=1\). Em forma paramétrica: \((1,1,1)+\lambda(1,0,1)+\gamma(-1,1,0)\).

**Passo 2 (7.2.2).** \(F=\frac{x^2}{16}+\frac{y^2}9-\frac{z^2}8\), \(\nabla F=\bigl(\frac x8,\frac{2y}9,-\frac z4\bigr)\), em \(M_0\): \(\bigl(\frac12,\frac23,-1\bigr)\), paralelo a \((3,4,-6)\). Plano: \(3(x-4)+4(y-3)-6(z-4)=0\), isto é, \(3x+4y-6z=0\). Reta normal: \((4,3,4)+\lambda(3,4,-6)\).

**Passo 3 (7.3.1).** Em ponto extremal \(f_x=f_y=0\). O plano \(z-z_0=0\cdot(x-x_0)+0\cdot(y-y_0)\) é \(z=f(x_0,y_0)\).

**Passo 4 (7.3.2).** \(F=ax^2+by^2+cz^2\), \(\nabla F=2(ax_0,by_0,cz_0)\). Plano: \(ax_0(x-x_0)+by_0(y-y_0)+cz_0(z-z_0)=0\Rightarrow ax_0x+by_0y+cz_0z=ax_0^2+by_0^2+cz_0^2=k\).

**Resposta:** \(x+y-z=1\); \(3x+4y-6z=0\) com normal \((3,4,-6)\); demonstrações acima.
Palavras: exercício 7.2 exercício 7.3 plano por três pontos plano tangente cone reta normal ponto extremal quádrica produto vetorial

## lv-c7-ex7-4-6 | exercicio | Exercícios 7.4 a 7.6: planos tangentes a gráficos e superfícies de nível
Páginas: livro, p. 375 (gabarito p. 469)
Enunciado:
7.4: plano tangente a (a) \(z=1-x^2-y^2\) em \((0,0,1)\); (b) o mesmo em \((1,2,-4)\); (c) \(z=x^2-y^2+2\) em \((0,0,2)\); (d) \(z=\ln(xy+1)\) em \((1,0,0)\). 7.5: \(f=4-4\sqrt{x^2+y^2}\): (a) plano tangente em \((0,0,4)\); (b) em \((1,1,a)\). 7.6: planos tangentes às superfícies de nível (1) \(4-x^2-2y^2-z=-1\) em \((1,1,2)\); (2) \(z-\sqrt{x^2+2y^2}=0\) em \((1,2,z_0)\); (3) \(3x^2+y^2=C\) em \((-1,4,6)\).
Resolução:
**Estratégia:** gráfico: \(z-z_0=f_x\Delta x+f_y\Delta y\). Nível: gradiente.

**Passo 1 (7.4a).** \(f_x=-2x=0\), \(f_y=-2y=0\): plano \(z=1\).

**Passo 2 (7.4b).** \(f_x=-2\), \(f_y=-4\): \(z+4=-2(x-1)-4(y-2)\Rightarrow2x+4y+z=6\).

**Passo 3 (7.4c).** \(f_x=2x=0\), \(f_y=-2y=0\): \(z=2\).

**Passo 4 (7.4d).** \(f_x=\frac y{xy+1}=0\), \(f_y=\frac x{xy+1}=1\): \(z=y\), isto é, \(y-z=0\).

**Passo 5 (7.5a).** O ponto \((0,0,4)\) é o vértice do cone, onde as derivadas parciais não existem. **Não existe** plano tangente.

**Passo 6 (7.5b).** \(a=f(1,1)=4-4\sqrt2\). \(f_x=-\frac{4x}{\sqrt{x^2+y^2}}=-2\sqrt2\) e o mesmo para \(f_y\). Plano: \(z-a=-2\sqrt2(x-1)-2\sqrt2(y-1)\Rightarrow2\sqrt2x+2\sqrt2y+z=4\). (Sim, é possível calcular a.)

**Passo 7 (7.6.1).** \(\nabla F=(-2x,-4y,-1)=(-2,-4,-1)\): \(2(x-1)+4(y-1)+(z-2)=0\Rightarrow2x+4y+z=8\).

**Passo 8 (7.6.2).** \(z_0=\sqrt{1+8}=3\). \(\nabla F=\bigl(-\frac x3,-\frac{2y}3,1\bigr)\) em \((1,2,3)\) é \(\bigl(-\frac13,-\frac43,1\bigr)\), paralelo a \((-1,-4,3)\). Plano: \(-(x-1)-4(y-2)+3(z-3)=0\Rightarrow x+4y-3z=0\).

**Passo 9 (7.6.3).** \(C=3+16=19\). \(\nabla=(6x,2y,0)=(-6,8,0)\): \(-6(x+1)+8(y-4)=0\Rightarrow-3x+4y=19\) (um plano vertical, pois a superfície é um cilindro).

**Resposta:** 7.4) \(z=1\); \(2x+4y+z=6\); \(z=2\); \(y-z=0\). 7.5) não existe; \(2\sqrt2x+2\sqrt2y+z=4\). 7.6) \(2x+4y+z=8\); \(x+4y-3z=0\); \(-3x+4y=19\).
Palavras: exercício 7.4 exercício 7.5 exercício 7.6 plano tangente gradiente superfície de nível cone vértice derivadas parciais não existem

## lv-c7-ex7-7 | exercicio | Exercício 7.7: superfície \(z=x^2-y^2\) (sela)
Páginas: livro, p. 376 (gabarito pp. 469-470)
Enunciado:
\(S: z=x^2-y^2\). (a) Plano tangente em \(P_0=(2,1,3)\). (b) Vetor normal. (c) A curva \(\vec r(t)=(2t,t,3t^2)\) está em S? (d) Vetor tangente \(\vec V_0\) em \(P_0\); a reta \(P_0+t\vec V_0\) está no plano? (e) Curvas de nível e a que passa por \((2,1)\). (f) Reta tangente a essa curva de nível. (g) Interseção de S com o cilindro sobre essa curva de nível.
Resolução:
**Estratégia:** use \(f_x=2x\), \(f_y=-2y\).

**Passo 1 (a).** \(f_x=4\), \(f_y=-2\): \(z-3=4(x-2)-2(y-1)\Rightarrow4x-2y-z=3\).

**Passo 2 (b).** \(\vec n=(4,-2,-1)\).

**Passo 3 (c).** Em \(\vec r\): \(x^2-y^2=4t^2-t^2=3t^2=z\). Sim, está em S.

**Passo 4 (d).** \(P_0\) corresponde a \(t=1\). \(\vec V_0=\vec r'(1)=(2,1,6)\). \(\vec n\cdot\vec V_0=8-2-6=0\), então a reta \(P_0+t\vec V_0\) fica no plano M.

**Passo 5 (e).** As curvas de nível \(x^2-y^2=c\) são hipérboles (e as duas retas \(y=\pm x\) quando \(c=0\)). Em \((2,1)\), \(c=3\): \(x^2-y^2=3\), isto é, \(\frac{x^2}3-\frac{y^2}3=1\).

**Passo 6 (f).** Gradiente \((4,-2)\), perpendicular à curva de nível. Reta tangente: \(4(x-2)-2(y-1)=0\Rightarrow y=2x-3\), ou \(x=2+t\), \(y=1+2t\).

**Passo 7 (g).** O cilindro \(x^2-y^2=3\) (qualquer z) corta S onde \(z=x^2-y^2=3\): a curva \(x^2-y^2=3\), \(z=3\); por exemplo, \((\sqrt3\cosh s,\ \sqrt3\operatorname{senh}s,\ 3)\).

**Resposta:** \(4x-2y-z=3\); \((4,-2,-1)\); sim; \((2,1,6)\) e sim; \(x^2-y^2=3\); \(y=2x-3\); a hipérbole \(x^2-y^2=3\) na altura \(z=3\).
Palavras: exercício 7.7 sela plano tangente curva de nível hipérbole reta tangente interseção com cilindro curva na superfície

## lv-c7-ex7-8-9 | exercicio | Exercícios 7.8 e 7.9: superfície \(x^3+2xy\) e esfera de nível
Páginas: livro, p. 376 (gabarito p. 470)
Enunciado:
7.8: \(f=x^3+2xy\), \(S\): (a) plano tangente que passa por \(P=(1,b,3)\); (b) reta normal; (c) curva de interseção de S com o plano vertical por \(P_0=(1,1,0)\) com direção \((1,2,0)\) e \((0,0,1)\); (d) derivada total de \(f\) ao longo de \(x=t\), \(y=2t-1\), em \(P_0=(1,1)\); (e) vetor tangente unitário à curva. 7.9: \(f=x^2+y^2+z^2-3=C\): (a) reta normal em \((1,1,1)\); (b) \(\vec r(t)=(\sqrt2\cos t,\sqrt2\operatorname{sen}t,1)\) está em \(C=0\)? vetor tangente unitário em \((1,1,1)\).
Resolução:
**Estratégia:** primeiro ache o que falta (valor de b); depois use \(f_x=3x^2+2y\) e \(f_y=2x\).

**Passo 1 (7.8a).** \(f(1,b)=1+2b=3\Rightarrow b=1\). \(f_x(1,1)=5\), \(f_y(1,1)=2\). Plano: \(z-3=5(x-1)+2(y-1)\Rightarrow5x+2y-z=4\).

**Passo 2 (7.8b).** A normal é \((5,2,-1)\) e a reta é \((1,1,3)+\xi(5,2,-1)\). (O gabarito imprime a equação paramétrica de modo ilegível.)

**Passo 3 (7.8c).** O plano vertical contém os pontos \((1+s,\ 1+2s,\ z)\). Na superfície, com \(t=1+s\): \(x=t\), \(y=2t-1\), \(z=t^3+2t(2t-1)=t^3+4t^2-2t\). \(\vec r(t)=(t,\,2t-1,\,t^3+4t^2-2t)\).

**Passo 4 (7.8d).** \(\frac{df}{dt}=f_x\cdot1+f_y\cdot2=3t^2+2(2t-1)+4t=3t^2+8t-2\). Em \(t=1\): 9.

**Passo 5 (7.8e).** O ponto \((1,1)\) da curva corresponde a \(t=1\) (e \(z=3\); o enunciado imprime \((1,1,1)\), o que parece erro de impressão). \(\vec r'(1)=(1,2,9)\), \(|\vec r'|=\sqrt{86}\): \(\vec T=\frac1{\sqrt{86}}(1,2,9)\).

**Passo 6 (7.9a).** \(\nabla f(1,1,1)=(2,2,2)\). Reta normal: \((1,1,1)+\gamma(2,2,2)\) (a reta pela origem).

**Passo 7 (7.9b).** \(x^2+y^2+z^2-3=2+1-3=0\): sim, está na esfera \(C=0\). O ponto \((1,1,1)\) ocorre em \(t=\frac\pi4\). \(\vec r'=(-\sqrt2\operatorname{sen}t,\sqrt2\cos t,0)=(-1,1,0)\); \(\vec T=\frac{(-1,1,0)}{\sqrt2}\).

**Resposta:** 7.8) \(5x+2y-z=4\); reta normal \((1,1,3)+\xi(5,2,-1)\); \((t,2t-1,t^3+4t^2-2t)\); 9; \(\frac1{\sqrt{86}}(1,2,9)\). 7.9) \((1,1,1)+\gamma(2,2,2)\); \(\frac{(-1,1,0)}{\sqrt2}\).
Palavras: exercício 7.8 exercício 7.9 plano tangente reta normal curva de interseção derivada total vetor tangente esfera de nível

## lv-c7-ex7-10-11 | exercicio | Exercícios 7.10 e 7.11: paraboloide e esfera com latitude e longitude
Páginas: livro, p. 376 (gabarito p. 470)
Enunciado:
7.10: \(S:z=x^2+y^2+1\) e as curvas \(\alpha(t)=(2\cos t,2\operatorname{sen}t,g(t))\) e \(\beta(s)=(s,s,g(s))\) em S: (a) pontos de interseção; (b) retas tangentes no ponto P do 1º octante; (c) plano tangente e reta normal em P. 7.11: esfera de raio \(R=2\); ponto P a \(45^\circ\) de latitude norte e \(60^\circ\) de longitude leste: (a) coordenadas de P; (b) plano tangente; (c) paralelo; (d) meridiano; (e) vetores unitários tangentes ao paralelo e ao meridiano; (f) o produto vetorial deles é normal ao plano.
Resolução:
**Estratégia:** 7.10 coloca as curvas em S com \(z=x^2+y^2+1\). 7.11 usa colatitude \(\varphi=90^\circ-\) latitude.

**Passo 1 (7.10a).** Em S, \(g(t)=4+1=5\) para \(\alpha\) e \(g(s)=2s^2+1\) para \(\beta\). Interseção: \(s^2+s^2=4\Rightarrow s=\pm\sqrt2\). Pontos: \((\sqrt2,\sqrt2,5)\) e \((-\sqrt2,-\sqrt2,5)\).

**Passo 2 (7.10b).** Em \(P=(\sqrt2,\sqrt2,5)\): \(\alpha\) em \(t=\frac\pi4\), \(\alpha'=(-\sqrt2,\sqrt2,0)\); \(\beta'(s)=(1,1,4s)=(1,1,4\sqrt2)\). Retas: \(P+\sigma(-\sqrt2,\sqrt2,0)\) e \(P+\lambda(1,1,4\sqrt2)\).

**Passo 3 (7.10c).** \(f_x=2\sqrt2\), \(f_y=2\sqrt2\): \(z-5=2\sqrt2(x-\sqrt2)+2\sqrt2(y-\sqrt2)\Rightarrow2\sqrt2x+2\sqrt2y-z=3\). Reta normal: \(P+\lambda(2\sqrt2,2\sqrt2,-1)\).

**Passo 4 (7.11a).** Colatitude \(45^\circ\), azimute \(60^\circ\): \(P=\bigl(2\operatorname{sen}45^\circ\cos60^\circ,\ 2\operatorname{sen}45^\circ\operatorname{sen}60^\circ,\ 2\cos45^\circ\bigr)=\bigl(\frac{\sqrt2}2,\frac{\sqrt6}2,\sqrt2\bigr)\).

**Passo 5 (7.11b).** O plano tangente a uma esfera em P é \(P\cdot X=R^2\): \(\frac{\sqrt2}2x+\frac{\sqrt6}2y+\sqrt2z=4\), ou \(x+\sqrt3y+2z=4\sqrt2\).

**Passo 6 (7.11c).** O paralelo é a circunferência na altura \(z=\sqrt2\): \(x^2+y^2=2\), \(\vec r_1(t)=(\sqrt2\cos t,\sqrt2\operatorname{sen}t,\sqrt2)\).

**Passo 7 (7.11d).** O meridiano é a meia circunferência com \(\theta=60^\circ\): \(\vec r_2(\varphi)=(2\operatorname{sen}\varphi\cdot\frac12,\ 2\operatorname{sen}\varphi\cdot\frac{\sqrt3}2,\ 2\cos\varphi)=(\operatorname{sen}\varphi,\sqrt3\operatorname{sen}\varphi,2\cos\varphi)\), \(0\le\varphi\le\pi\).

**Passo 8 (7.11e).** Em P (\(t=\frac\pi3\), \(\varphi=\frac\pi4\)): tangente ao paralelo \(\vec T_1=\bigl(-\frac{\sqrt3}2,\frac12,0\bigr)\); tangente ao meridiano \(\vec r_2'=(\cos\varphi,\sqrt3\cos\varphi,-2\operatorname{sen}\varphi)=\bigl(\frac{\sqrt2}2,\frac{\sqrt6}2,-\sqrt2\bigr)\) com módulo 2, então \(\vec T_2=\bigl(\frac{\sqrt2}4,\frac{\sqrt6}4,-\frac{\sqrt2}2\bigr)\).

**Passo 9 (7.11f).** \(\vec T_1\times\vec T_2=\bigl(-\frac{\sqrt2}4,-\frac{\sqrt6}4,-\frac{\sqrt2}2\bigr)=-\frac12P\), paralelo a \((1,\sqrt3,2)\), a normal do plano tangente do item (b).

**Resposta:** \((\pm\sqrt2,\pm\sqrt2,5)\); \(2\sqrt2x+2\sqrt2y-z=3\); \(P=(\frac{\sqrt2}2,\frac{\sqrt6}2,\sqrt2)\); \(x+\sqrt3y+2z=4\sqrt2\); demais itens acima.
Palavras: exercício 7.10 exercício 7.11 paraboloide esfera latitude longitude paralelo meridiano plano tangente vetor tangente unitário produto vetorial

## lv-c7-ex7-12-14 | exercicio | Exercícios 7.12 a 7.14: superfícies de nível, cone, cilindro elíptico
Páginas: livro, pp. 376-377 (gabarito p. 470)
Enunciado:
7.12: \(w=4z-4\sqrt{x^2+y^2}\), \(S:w=0\), ponto \(P=(3,4,d)\): (a) gradiente; (b) plano tangente; (c) curva \(\Gamma=S\cap\{z=a\}\), vetor tangente unitário em \(Q=(0,a,a)\); (d) taxa de variação de f em Q nessa direção. 7.13: \(w=\sqrt{\frac{(x-1)^2}4+\frac{(y-1)^2}9-4}\): (a) domínio e imagem; (b) superfícies de nível; (c) plano tangente à de nível por \((3,7,0)\). 7.14: \(f=3x^2+y^2\), nível por \(P=(1,1,10)\): (a) plano tangente; (b) interseção de S com o plano tangente.
Resolução:
**Estratégia:** descubra o valor de f ou d no ponto; o gradiente é normal à superfície de nível.

**Passo 1 (7.12).** \(4d=4\cdot5\Rightarrow d=5\). (a) \(\nabla f=\bigl(-\frac{4x}{r},-\frac{4y}r,4\bigr)=\bigl(-\frac{12}5,-\frac{16}5,4\bigr)\). (b) Plano: \(-\frac{12}5(x-3)-\frac{16}5(y-4)+4(z-5)=0\Rightarrow3x+4y-5z=0\) (confira em P: \(9+16-25=0\)). (c) A interseção com \(z=a\) dá \(\sqrt{x^2+y^2}=a\): circunferência de raio a, \((a\cos\theta,a\operatorname{sen}\theta,a)\). Em \(Q\) (\(\theta=\frac\pi2\)), com \(a>0\), \(\vec T=(-1,0,0)\). (d) \(\nabla f(Q)=(0,-4,4)\), e \(\nabla f\cdot\vec T=0\): a taxa é 0 (a curva está em nível constante de f, que é 0 em S).

**Passo 2 (7.13a).** \(\frac{(x-1)^2}4+\frac{(y-1)^2}9\ge4\), isto é, \(\frac{(x-1)^2}{16}+\frac{(y-1)^2}{36}\ge1\) (fora da elipse), z qualquer. Imagem \([0,\infty)\).

**Passo 3 (7.13b).** \(w=k\): \(\frac{(x-1)^2}{4(k^2+4)}+\frac{(y-1)^2}{9(k^2+4)}=1\): cilindros elípticos com eixo paralelo a z por \((1,1,0)\), cada vez maiores com k. Para \(k=0\), o cilindro de semieixos 4 e 6.

**Passo 4 (7.13c).** \(w(3,7,z)=\sqrt{1+4-4}=1\): a superfície é a de nível \(k=1\). \(F=\frac{(x-1)^2}4+\frac{(y-1)^2}9\), \(\nabla F=(1,\frac43,0)\): plano \((x-3)+\frac43(y-7)=0\Rightarrow3x+4y=37\).

**Passo 5 (7.14a).** \(C=3+1=4\). \(\nabla f=(6x,2y,0)=(6,2,0)\): \(6(x-1)+2(y-1)=0\Rightarrow3x+y=4\).

**Passo 6 (7.14b).** S é o cilindro elíptico \(3x^2+y^2=4\), e o plano \(3x+y=4\) toca o cilindro ao longo de uma reta: substituindo \(y=4-3x\): \(3x^2+(4-3x)^2=4\Rightarrow12x^2-24x+12=0\Rightarrow x=1\). A interseção é a reta \(\vec r(t)=(1,1,t)\).

**Resposta:** 7.12) \(d=5\), \(\nabla f=(-\frac{12}5,-\frac{16}5,4)\), \(3x+4y-5z=0\), \(\vec T=(-1,0,0)\), taxa 0. 7.13) fora da elipse, \([0,\infty)\), \(3x+4y=37\). 7.14) \(3x+y=4\); \((1,1,t)\).
**Atenção ao gabarito do livro:** no 7.12(b) o gabarito imprime \(3x-4y+5z=0\), que não passa por \(P=(3,4,5)\) (daria 18). O plano correto é \(3x+4y-5z=0\).
Palavras: exercício 7.12 exercício 7.13 exercício 7.14 superfície de nível cone gradiente plano tangente cilindro elíptico domínio imagem taxa de variação

## lv-c7-ex7-15-17 | exercicio | Exercícios 7.15 a 7.17: comprimento de curva e catenoide
Páginas: livro, p. 377 (gabarito pp. 470-472)
Enunciado:
7.15: demonstre que ao longo de uma linha coordenada \(\mu=\mu_0\) do exemplo 7.27, o plano tangente é o mesmo. 7.16: (1) comprimento de \((\cos t,\operatorname{sen}t,\ln\cos t)\), \(0\le t\le\frac\pi4\); (2) comprimento do arco \(\vec r(t)=(a\operatorname{sen}t,\ y(t),\ bt)\) no cilindro \(x^2+y^2=a^2\) entre \(A=(3,0,1)\) e \(B=(0,3,0)\). 7.17: área da catenoide obtida girando \(y=a\cosh\frac xa\) em torno do eixo x, \(0\le x\le a\).
Resolução:
**Estratégia:** \(L=\int|r'|dt\); área de revolução \(=2\pi\int y\sqrt{1+y'^2}dx\).

**Passo 1 (7.15).** O exemplo 7.27 não está nas fontes consultadas; a ideia geral é mostrar que \(\varphi_\mu\times\varphi_\nu\) tem a mesma direção em todos os pontos da linha (típico de superfícies regradas planificáveis, como cilindros e cones).

**Passo 2 (7.16.1).** \(\vec r'=(-\operatorname{sen}t,\cos t,-\tan t)\), \(|\vec r'|^2=1+\tan^2t=\sec^2t\). \(L=\int_0^{\pi/4}\sec t\,dt=\ln(\sec t+\tan t)\big|_0^{\pi/4}=\ln(\sqrt2+1)\).

**Passo 3 (7.16.2).** No cilindro, \(y=a\cos t\) (completa \(x^2+y^2=a^2\)). Em A: \(a=3\), \(\operatorname{sen}t=1\Rightarrow t=\frac\pi2\), \(bt=1\Rightarrow b=\frac2\pi\). Em B: \(t=0\) (\(y=3\), \(z=0\)). \(|\vec r'|=\sqrt{a^2+b^2}\) constante. \(L=\frac\pi2\sqrt{9+\frac4{\pi^2}}=\sqrt{\frac{9\pi^2}4+1}\).

**Passo 4 (7.17).** \(y'=\sinh\frac xa\), \(\sqrt{1+y'^2}=\cosh\frac xa\). \(A=2\pi\int_0^aa\cosh^2\frac xa\,dx=\pi a\int_0^a\bigl(1+\cosh\frac{2x}a\bigr)dx=\pi a\bigl(a+\frac a2\operatorname{senh}2\bigr)=\pi a^2\bigl(1+\frac{\operatorname{senh}2}2\bigr)\).

**Resposta:** 7.16) \(\ln(\sqrt2+1)\) e \(\sqrt{\frac{9\pi^2}4+1}\); 7.17) \(\pi a^2\bigl(1+\frac{\operatorname{senh}2}2\bigr)\). O 7.15 depende do exemplo 7.27.
Palavras: exercício 7.15 exercício 7.16 exercício 7.17 comprimento de arco curva no cilindro catenoide área de revolução catenária
