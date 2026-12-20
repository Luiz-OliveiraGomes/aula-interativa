---
id: livro-c3-cap3
titulo: Cálculo II · Livro de Cálculo III (Villanueva e Carrion), capítulo 3: derivadas parciais, gradiente, derivada direcional, regra da cadeia, diferencial, Taylor e derivação implícita, exercícios resolvidos
disciplina: Cálculo II
assunto: derivadas parciais, derivada direcional, gradiente, regra da cadeia, diferencial total, aproximações, fórmula de Taylor, derivada implícita, plano tangente
origem: Exercícios propostos 3.1 a 3.44 do capítulo 3 do livro Cálculo III: Funções de Várias Variáveis (Villanueva e Carrion, UFRN, 2024), pp. 139-144, com o gabarito das pp. 448-453. Resoluções escritas passo a passo pelo Claude Code em 20/12/2026 e conferidas numericamente; onde o gabarito impresso difere, o item avisa.
selo: resolução passo a passo baseada no gabarito do livro, não revisada pelo professor
---

Resoluções reescritas com palavras próprias a partir do gabarito do livro. Quando o resultado calculado aqui difere do gabarito impresso, o item traz a marca "Atenção ao gabarito do livro".

## lv-c3-metodos | explicacao | Capítulo 3 do livro: roteiro rápido de derivadas parciais, direcional, cadeia e implícita
Páginas: livro, cap. 3 (pp. 83-138)
Enunciado:
Quais fórmulas e passos resolvem os exercícios do capítulo 3?
Resolução:
**Derivada parcial:** derive em relação a uma variável tratando as outras como constantes. Pela definição, \(f_x=\lim_{h\to0}\dfrac{f(x+h,y)-f(x,y)}{h}\).

**Gradiente:** \(\nabla f=(f_x,f_y,\dots)\). Aponta para onde \(f\) cresce mais depressa, e sua norma é a taxa máxima. É perpendicular às curvas (superfícies) de nível.

**Derivada direcional:** \(D_{\vec u}f=\nabla f\cdot\vec u\) com \(\|\vec u\|=1\). Se o vetor dado não é unitário, divida pela norma antes. Se a direção é dada por um ângulo \(\varphi\) com o eixo \(x\), \(\vec u=(\cos\varphi,\operatorname{sen}\varphi)\).

**Regra da cadeia:** \(\dfrac{df}{dt}=f_x\,x'(t)+f_y\,y'(t)\) e \(\dfrac{\partial f}{\partial r}=f_x\,x_r+f_y\,y_r+f_z\,z_r\).

**Diferencial total:** \(df=f_x\,dx+f_y\,dy+f_z\,dz\). Serve para estimar erros: \(\Delta f\approx df\).

**Plano tangente** a \(z=f(x,y)\) em \((x_0,y_0)\): \(z=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)\).

**Derivação implícita:** se \(F(x,y)=0\), então \(y'=-\dfrac{F_x}{F_y}\). Se \(F(x,y,z)=0\), então \(z_x=-\dfrac{F_x}{F_z}\) e \(z_y=-\dfrac{F_y}{F_z}\).

**Taylor de ordem 2:** \(f\approx f(P)+\nabla f\cdot\vec h+\tfrac12\bigl(f_{xx}h_1^2+2f_{xy}h_1h_2+f_{yy}h_2^2\bigr)\).
Palavras: roteiro derivada parcial gradiente derivada direcional regra da cadeia diferencial implícita Taylor plano tangente capítulo 3 livro

## lv-c3-ex3-1 | exercicio | Exercício 3.1: derivadas parciais pela definição
Páginas: livro, p. 139 (gabarito p. 448)
Enunciado:
Calcule \(f_x\) e \(f_y\) pela definição para (1) \(f=x^2y+2xy^2\); (2) \(f=x^3y\); (3) \(f=x^2zy\) (aqui também \(f_z\)).
Resolução:
**Estratégia:** monte o quociente de diferenças com incremento \(h\) numa só variável e simplifique antes de tomar \(h\to0\).

**Passo 1 (item 1).** \(f(x+h,y)-f(x,y)=(2xh+h^2)y+2hy^2\). Dividindo por \(h\) e fazendo \(h\to0\): \(f_x=2xy+2y^2\). Para \(y\): \(f(x,y+h)-f(x,y)=x^2h+2x(2yh+h^2)\), logo \(f_y=x^2+4xy\).

**Passo 2 (item 2).** \((x+h)^3-x^3=3x^2h+3xh^2+h^3\). Então \(f_x=3x^2y\). Já \(f(x,y+h)-f(x,y)=x^3h\), logo \(f_y=x^3\).

**Passo 3 (item 3).** \(f=x^2yz\) é linear em \(y\) e em \(z\): \(f_y=x^2z\), \(f_z=x^2y\). Em \(x\): \((x+h)^2-x^2=2xh+h^2\), logo \(f_x=2xyz\).

**Resposta:** 1) \(f_x=2xy+2y^2\), \(f_y=x^2+4xy\); 2) \(3x^2y\) e \(x^3\); 3) \(2xyz\), \(x^2z\), \(x^2y\).
Palavras: exercício 3.1 derivada parcial pela definição quociente de diferenças limite h

## lv-c3-ex3-2 | exercicio | Exercício 3.2: derivadas parciais de primeira e segunda ordem em duas variáveis
Páginas: livro, p. 139 (gabarito p. 448)
Enunciado:
Calcule \(f_x,f_y,f_{xy},f_{yx},f_{xx},f_{yy}\) para (1) \(f=3y^3x^2\); (2) \(f=\ln(4x^2-y^2)\); (3) \(f=e^xy^3\).
Resolução:
**Estratégia:** derive uma vez, depois derive de novo. Em funções de classe \(C^2\), \(f_{xy}=f_{yx}\) (teorema de Clairaut), o que serve de verificação.

**Passo 1 (item 1).** \(f_x=6xy^3\), \(f_y=9x^2y^2\); \(f_{xy}=18xy^2=f_{yx}\), \(f_{xx}=6y^3\), \(f_{yy}=18x^2y\).

**Passo 2 (item 2).** Com \(D=4x^2-y^2\): \(f_x=\dfrac{8x}{D}\), \(f_y=-\dfrac{2y}{D}\). Então \(f_{xy}=\dfrac{16xy}{D^2}=f_{yx}\). \(f_{xx}=\dfrac{8D-8x\cdot8x}{D^2}=-\dfrac{32x^2+8y^2}{D^2}\). \(f_{yy}=\dfrac{-2D-(-2y)(-2y)}{D^2}=-\dfrac{8x^2+2y^2}{D^2}\).

**Passo 3 (item 3).** \(f_x=e^xy^3\), \(f_y=3y^2e^x\); \(f_{xy}=3y^2e^x=f_{yx}\), \(f_{xx}=e^xy^3\), \(f_{yy}=6ye^x\).

**Verificação:** em todos os itens as derivadas mistas coincidem.

**Resposta:** os valores acima.
Palavras: exercício 3.2 derivadas parciais segunda ordem derivadas mistas Clairaut logaritmo exponencial

## lv-c3-ex3-3 | exercicio | Exercício 3.3: derivadas parciais de primeira e segunda ordem em três variáveis
Páginas: livro, p. 139 (gabarito p. 448)
Enunciado:
Calcule \(f_x,f_y,f_z,f_{xy},f_{yx},f_{xz},f_{zz}\) para (1) \(f=x^3y^2z^5\); (2) \(f=\cos(4xy^3z)\); (3) \(f=\ln(xy+yz+zx)\).
Resolução:
**Estratégia:** use a regra da cadeia nos itens 2 e 3 e guarde a expressão interna em uma letra (\(u\) ou \(D\)).

**Passo 1 (item 1).** \(f_x=3x^2y^2z^5\), \(f_y=2x^3yz^5\), \(f_z=5x^3y^2z^4\). \(f_{xy}=f_{yx}=6x^2yz^5\), \(f_{xz}=15x^2y^2z^4\), \(f_{zz}=20x^3y^2z^3\).

**Passo 2 (item 2).** Com \(u=4xy^3z\): \(f_x=-4y^3z\operatorname{sen}u\), \(f_y=-12xy^2z\operatorname{sen}u\), \(f_z=-4xy^3\operatorname{sen}u\). Derivando de novo: \(f_{xy}=f_{yx}=-12y^2z\operatorname{sen}u-48xy^5z^2\cos u\); \(f_{xz}=-4y^3\operatorname{sen}u-16xy^6z\cos u\); \(f_{zz}=-16x^2y^6\cos u\).

**Passo 3 (item 3).** Com \(D=xy+yz+zx\): \(f_x=\dfrac{y+z}{D}\), \(f_y=\dfrac{x+z}{D}\), \(f_z=\dfrac{x+y}{D}\). Como \((y+z)(x+z)=D+z^2\), \(f_{xy}=f_{yx}=\dfrac{D-(y+z)(x+z)}{D^2}=-\dfrac{z^2}{D^2}\). Do mesmo modo \(f_{xz}=-\dfrac{y^2}{D^2}\) e \(f_{zz}=-\dfrac{(x+y)^2}{D^2}\).

**Observação:** o gabarito do livro deixa os itens 2 e 3 em branco; os valores acima foram calculados aqui.

**Resposta:** os valores acima.
Palavras: exercício 3.3 derivadas parciais três variáveis cosseno logaritmo regra da cadeia derivada mista

## lv-c3-ex3-4-5 | exercicio | Exercícios 3.4 e 3.5: derivada parcial em um ponto e derivada de uma integral variável
Páginas: livro, p. 139 (gabarito pp. 448-449)
Enunciado:
3.4: \(f(w,v)=wv^2+v^3w+3\); calcule \(\dfrac{\partial f}{\partial v}\) em \((2,1)\). 3.5: \(z=\displaystyle\int_{c_2}^{2x^2-y^2}\Bigl[\int_{c_1}^{\alpha}\cosh(t^2)\,dt\Bigr]d\alpha\); calcule \(\dfrac{\partial^2z}{\partial x\partial y}\).
Resolução:
**Estratégia (3.4):** derive em \(v\) e substitua. **Estratégia (3.5):** troque o limite superior por \(w=2x^2-y^2\) e use o teorema fundamental do cálculo e a regra da cadeia.

**Passo 1 (3.4).** \(\dfrac{\partial f}{\partial v}=2wv+3v^2w\). Em \((2,1)\): \(4+6=10\).

**Passo 2 (3.5).** Seja \(G(w)=\displaystyle\int_{c_1}^{w}\cosh(t^2)\,dt\). Então \(z=\displaystyle\int_{c_2}^{w}G(\alpha)\,d\alpha\) e, pelo teorema fundamental, \(\dfrac{\partial z}{\partial w}=G(w)\). Como \(\dfrac{\partial w}{\partial y}=-2y\), \(\dfrac{\partial z}{\partial y}=-2y\,G(w)\).

**Passo 3 (3.5).** Derive em \(x\): \(\dfrac{\partial^2z}{\partial x\partial y}=-2y\,G'(w)\,\dfrac{\partial w}{\partial x}=-2y\cosh(w^2)\cdot4x=-8xy\cosh\bigl((2x^2-y^2)^2\bigr)\).

**Resposta:** 3.4) \(10\); 3.5) \(-8xy\cosh\!\bigl((2x^2-y^2)^2\bigr)\).
Palavras: exercício 3.4 exercício 3.5 derivada de integral teorema fundamental do cálculo regra da cadeia cosh

## lv-c3-ex3-6 | exercicio | Exercício 3.6: provar que funções são diferenciáveis
Páginas: livro, p. 139 (gabarito p. 449)
Enunciado:
Prove que \(f=x^2y+2y+1\) e \(f=xy^3\) são diferenciáveis em qualquer ponto do domínio.
Resolução:
**Estratégia:** o critério prático é: se as derivadas parciais existem e são contínuas numa vizinhança (função \(C^1\)), a função é diferenciável.

**Passo 1.** Para \(f=x^2y+2y+1\): \(f_x=2xy\) e \(f_y=x^2+2\). São polinômios, logo contínuos em todo \(\mathbb R^2\).

**Passo 2.** Para \(f=xy^3\): \(f_x=y^3\) e \(f_y=3xy^2\), também polinômios.

**Passo 3.** Pelo teorema de que \(C^1\) implica diferenciável, as duas funções são diferenciáveis em todo \(\mathbb R^2\).

**Passo 4 (pela definição, para \(f=xy^3\) em \((a,b)\)).** O resto é \(R=f(a+h,b+k)-f(a,b)-b^3h-3ab^2k\). Expandindo \((a+h)(b+k)^3\), sobra \(R=3abk^2+ak^3+3b^2hk+3bhk^2+hk^3\), uma soma de monômios de grau \(\ge2\) em \((h,k)\). Cada um é \(o(\sqrt{h^2+k^2})\), então \(R/\sqrt{h^2+k^2}\to0\).

**Resposta:** diferenciáveis em todo \(\mathbb R^2\).
Palavras: exercício 3.6 diferenciabilidade derivadas parciais contínuas classe C1 provar diferenciável

## lv-c3-ex3-7-8 | exercicio | Exercícios 3.7 e 3.8: gradiente de funções escalares e em pontos dados
Páginas: livro, pp. 139-140 (gabarito p. 449)
Enunciado:
3.7: gradiente de (1) \(xy\cos(x-y)\); (2) \((x^2+y^2)e^{x-y}\); (3) \(xy\operatorname{sen}z\); (4) \(x^2+y^2\ln(xy)\). 3.8: gradiente de (1) \(3x^3y^2\) em \((1,1)\); (2) \(e^{4xy}+4x\) em \((1,0)\); (3) \(\sqrt{x^3+y^2}\) em \((1,2)\); (4) \(\dfrac{xy}{\sqrt[3]{x^3+y^2}}\) em \((1,2)\).
Resolução:
**Estratégia:** derive em cada variável com regra do produto, do quociente e da cadeia, e depois substitua o ponto.

**Passo 1 (3.7).**
1. \(f_x=y\cos(x-y)-xy\operatorname{sen}(x-y)\), \(f_y=x\cos(x-y)+xy\operatorname{sen}(x-y)\).
2. \(f_x=e^{x-y}\bigl(2x+x^2+y^2\bigr)\), \(f_y=e^{x-y}\bigl(2y-x^2-y^2\bigr)\).
3. \(\nabla f=(y\operatorname{sen}z,\ x\operatorname{sen}z,\ xy\cos z)\).
4. \(f_x=2x+\dfrac{y^2}{x}\), \(f_y=2y\ln(xy)+y\).

**Passo 2 (3.8).**
1. \(\nabla f=(9x^2y^2,\,6x^3y)\to(9,6)\).
2. \(f_x=4ye^{4xy}+4\), \(f_y=4xe^{4xy}\); em \((1,0)\): \((4,4)\).
3. \(f_x=\dfrac{3x^2}{2\sqrt{x^3+y^2}}\), \(f_y=\dfrac{y}{\sqrt{x^3+y^2}}\); em \((1,2)\), \(\sqrt5\) no denominador: \(\Bigl(\dfrac{3}{2\sqrt5},\dfrac{2}{\sqrt5}\Bigr)\).
4. Com \(D=(x^3+y^2)^{1/3}=5^{1/3}\) em \((1,2)\): \(D_x=x^2(x^3+y^2)^{-2/3}=5^{-2/3}\), \(D_y=\tfrac23y(x^3+y^2)^{-2/3}=\tfrac43\,5^{-2/3}\). Então \(f_x=\dfrac{yD-xyD_x}{D^2}=\dfrac{8}{5\sqrt[3]5}\) e \(f_y=\dfrac{xD-xyD_y}{D^2}=\dfrac{7}{15\sqrt[3]5}\).

**Resposta (3.8):** 1) \((9,6)\); 2) \((4,4)\); 3) \(\bigl(\tfrac{3}{2\sqrt5},\tfrac2{\sqrt5}\bigr)\); 4) \(\bigl(\tfrac{8}{5\sqrt[3]5},\tfrac{7}{15\sqrt[3]5}\bigr)\).
Palavras: exercício 3.7 exercício 3.8 gradiente regra do produto regra do quociente raiz cúbica

## lv-c3-ex3-9 | exercicio | Exercício 3.9: reta tangente à interseção de uma esfera com um plano
Páginas: livro, p. 140 (gabarito p. 449)
Enunciado:
A curva \(\alpha\) é a interseção da esfera \(x^2+y^2+z^2=3\) com um plano que passa por \((1,1,-1)\). Determine a reta tangente a \(\alpha\) em \((1,1,-1)\).
Resolução:
**Estratégia:** o vetor tangente à interseção de duas superfícies é o produto vetorial das normais (gradientes) no ponto.

**Passo 1.** Esfera: \(F=x^2+y^2+z^2-3\), \(\nabla F=(2x,2y,2z)=(2,2,-2)\) em \((1,1,-1)\).

**Passo 2.** O ponto \((1,1,-1)\) precisa estar no plano. Com \(x+y+z=-1\) (como impresso) o ponto dá \(1\), não \(-1\). O plano compatível com o ponto e com o gabarito do livro é \(x-y+z=-1\): \(1-1-1=-1\). Sua normal é \((1,-1,1)\).

**Passo 3.** \(\vec v=(2,2,-2)\times(1,-1,1)=(2\cdot1-(-2)(-1),\ (-2)(1)-2\cdot1,\ 2(-1)-2\cdot1)=(0,-4,-4)\).

**Passo 4.** Reta: \(\vec r(t)=(1,1,-1)+t(0,-4,-4)\), \(t\in\mathbb R\) (equivalente a \((1,1-t,-1-t)\)).

**Verificação:** \(\vec v\cdot(2,2,-2)=0\) e \(\vec v\cdot(1,-1,1)=0\).

**Atenção ao gabarito do livro:** o enunciado impresso traz o plano \(x+z+y=-1\), que não contém o ponto dado; o gabarito \((0,-4,-4)\) corresponde ao plano \(x-y+z=-1\). Se o plano fosse mesmo \(x+y+z=-1\), o ponto \((1,1,-1)\) não estaria na curva.

**Resposta:** \(\vec r(t)=(1,1,-1)+t(0,-4,-4)\).
Palavras: exercício 3.9 reta tangente curva interseção esfera plano produto vetorial gradientes

## lv-c3-ex3-10 | exercicio | Exercício 3.10: verificar o teorema de Clairaut-Schwarz
Páginas: livro, p. 140
Enunciado:
Para \(z=f(x,y)=y\cos\dfrac{2x}{y}\) verifique \(f_{xy}=f_{yx}\) em \(\mathbb R^2\) menos a reta \(y=0\).
Resolução:
**Estratégia:** calcule as duas derivadas mistas e compare.

**Passo 1.** \(f_x=y\cdot\bigl(-\operatorname{sen}\tfrac{2x}{y}\bigr)\cdot\tfrac2y=-2\operatorname{sen}\tfrac{2x}{y}\).

**Passo 2.** \(f_{xy}=-2\cos\tfrac{2x}{y}\cdot\Bigl(-\tfrac{2x}{y^2}\Bigr)=\dfrac{4x}{y^2}\cos\dfrac{2x}{y}\).

**Passo 3.** \(f_y=\cos\tfrac{2x}{y}+y\Bigl(-\operatorname{sen}\tfrac{2x}{y}\Bigr)\Bigl(-\tfrac{2x}{y^2}\Bigr)=\cos\tfrac{2x}{y}+\tfrac{2x}{y}\operatorname{sen}\tfrac{2x}{y}\).

**Passo 4.** \(f_{yx}=-\tfrac2y\operatorname{sen}\tfrac{2x}{y}+\tfrac2y\operatorname{sen}\tfrac{2x}{y}+\tfrac{2x}{y}\cdot\tfrac2y\cos\tfrac{2x}{y}=\dfrac{4x}{y^2}\cos\dfrac{2x}{y}\).

**Conclusão:** \(f_{xy}=f_{yx}=\dfrac{4x}{y^2}\cos\dfrac{2x}{y}\) para \(y\ne0\).
Palavras: exercício 3.10 teorema de Clairaut Schwarz derivadas mistas iguais cosseno

## lv-c3-ex3-11-13 | exercicio | Exercícios 3.11 a 3.13: derivada direcional em pontos e direções dadas
Páginas: livro, p. 140 (gabarito pp. 449-450)
Enunciado:
3.11: \(z=xy+x^3y+xy^3\); derivada em (1) \((1,1)\), \(\vec u=(\tfrac35,-\tfrac45)\); (2) \((1,1)\), \(\vec u=(\tfrac35,\tfrac45)\); (3) \((1,-2)\), \(\vec u=(1,1)\); (4) \((1,-2)\), \(\vec u=(0,1)\) e compare com \(z_y\); (5) \((1,-2)\), \(\vec u=(2,0)\) e compare com \(z_x\). 3.12: \(z=3x^4-xy+y^3\) em \(M(1,2)\), direção a \(60^\circ\) do eixo \(x\). 3.13: mostre que a derivada de \(z=y^2/x\) ao longo da normal da elipse \(2x^2+y^2=C^2\) é zero.
Resolução:
**Estratégia:** calcule \(\nabla z\) no ponto, normalize a direção e faça o produto escalar.

**Passo 1 (3.11).** \(z_x=y+3x^2y+y^3\), \(z_y=x+x^3+3xy^2\). Em \((1,1)\): \(\nabla z=(5,5)\). Em \((1,-2)\): \(z_x=-2-6-8=-16\), \(z_y=1+1+12=14\), \(\nabla z=(-16,14)\).

**Passo 2.** Itens 1 e 2: \(5\cdot\tfrac35-5\cdot\tfrac45=-1\) e \(5\cdot\tfrac35+5\cdot\tfrac45=7\). Item 3: normalize \((1,1)\) para \((\tfrac1{\sqrt2},\tfrac1{\sqrt2})\); \(\dfrac{-16+14}{\sqrt2}=-\sqrt2\). Item 4: \(\vec u=(0,1)\) já é unitário: \(14=z_y\). Item 5: normalize \((2,0)\) para \((1,0)\): \(-16=z_x\).

**Passo 3 (3.12).** \(z_x=12x^3-y=10\), \(z_y=-x+3y^2=11\). \(\vec u=(\cos60^\circ,\operatorname{sen}60^\circ)=(\tfrac12,\tfrac{\sqrt3}2)\). \(D=5+\dfrac{11\sqrt3}{2}\).

**Passo 4 (3.13).** \(\nabla z=\Bigl(-\dfrac{y^2}{x^2},\dfrac{2y}{x}\Bigr)\). A normal da elipse é \(\nabla g=(4x,2y)\). O produto escalar é \(-\dfrac{y^2}{x^2}\cdot4x+\dfrac{2y}{x}\cdot2y=-\dfrac{4y^2}{x}+\dfrac{4y^2}{x}=0\), válido para \(x\ne0\). Como a normal é \(\nabla g\) dividido pela norma, a derivada direcional é zero.

**Resposta:** 3.11) \(-1,\ 7,\ -\sqrt2,\ 14,\ -16\); 3.12) \(5+\tfrac{11\sqrt3}{2}\); 3.13) \(0\).
Palavras: exercício 3.11 exercício 3.12 exercício 3.13 derivada direcional vetor unitário normalizar elipse normal

## lv-c3-ex3-14-16 | exercicio | Exercícios 3.14 a 3.16: taxa de variação, ângulo entre gradientes e derivadas direcionais
Páginas: livro, pp. 140-141 (gabarito p. 450)
Enunciado:
3.14: (a) taxa de variação de \(f=x^2+y^2+z^2\) em \((1,0,1)\) na direção \((3,4,0)\); (b) derivada de \(w=\ln(e^x+e^y+e^z)\) na origem na direção que faz ângulos \(\alpha,\beta,\gamma\) com os eixos. 3.15: ângulo entre os gradientes de \(z=\ln\dfrac yx\) em \(A(\tfrac12,\tfrac14)\) e \(B(1,1)\). 3.16: taxa de variação de (1) \(f=-3xy\) na direção \((1,1)\) em \((2,1)\); (2) \(f=xye^{x+y}\) na direção \((3,-1)\) em \((0,1)\).
Resolução:
**Estratégia:** sempre \(D_{\vec u}f=\nabla f\cdot\dfrac{\vec v}{\|\vec v\|}\).

**Passo 1 (3.14a).** \(\nabla f=(2x,2y,2z)=(2,0,2)\); \(\vec u=(\tfrac35,\tfrac45,0)\). \(D=\tfrac65\). (Pela definição: \(f(P+h\vec u)=2+\tfrac65h+h^2\), cuja derivada em \(h=0\) é \(\tfrac65\).)

**Passo 2 (3.14b).** \(\nabla w=\dfrac{(e^x,e^y,e^z)}{e^x+e^y+e^z}\to\bigl(\tfrac13,\tfrac13,\tfrac13\bigr)\) na origem. Os cossenos diretores formam \(\vec u=(\cos\alpha,\cos\beta,\cos\gamma)\). \(D=\dfrac{\cos\alpha+\cos\beta+\cos\gamma}{3}\).

**Passo 3 (3.15).** \(\nabla z=\bigl(-\tfrac1x,\tfrac1y\bigr)\). Em \(A\): \((-2,4)\); em \(B\): \((-1,1)\). \(\cos\varphi=\dfrac{2+4}{\sqrt{20}\sqrt2}=\dfrac{6}{2\sqrt{10}}=\dfrac{3}{\sqrt{10}}\). \(\varphi=\arccos\dfrac{3}{\sqrt{10}}\approx18{,}4^\circ\).

**Passo 4 (3.16.1).** \(\nabla f=(-3y,-3x)=(-3,-6)\); \(\vec u=(\tfrac1{\sqrt2},\tfrac1{\sqrt2})\). \(D=-\dfrac{9}{\sqrt2}\).

**Passo 5 (3.16.2).** \(f_x=(y+xy)e^{x+y}\to e\), \(f_y=(x+xy)e^{x+y}\to0\) em \((0,1)\). \(\vec u=\tfrac{(3,-1)}{\sqrt{10}}\). \(D=\dfrac{3e}{\sqrt{10}}\).

**Resposta:** 3.14) \(\tfrac65\); \(\tfrac{\cos\alpha+\cos\beta+\cos\gamma}3\); 3.15) \(\arccos\tfrac3{\sqrt{10}}\); 3.16) \(-\tfrac9{\sqrt2}\); \(\tfrac{3e}{\sqrt{10}}\).
Palavras: exercício 3.14 exercício 3.15 exercício 3.16 taxa de variação cossenos diretores ângulo entre gradientes derivada direcional

## lv-c3-ex3-17-19 | exercicio | Exercícios 3.17 a 3.19: direção de maior crescimento e de variação nula
Páginas: livro, p. 141 (gabarito p. 450)
Enunciado:
3.17: direção de crescimento mais rápido de \(f=xy+\cos(x+y)\). 3.18: direção em que \(f=\sqrt{6-x^2-y^2}\) (1) cresce mais depressa, (2) decresce mais depressa e (3) não varia, em \((1,1)\). 3.19: direção e taxa máxima de crescimento de \(f=xy+x^2+y^2+4\) em \((1,-1)\).
Resolução:
**Estratégia:** o crescimento máximo está na direção de \(\nabla f\), o decrescimento máximo na de \(-\nabla f\), e a variação nula nas direções perpendiculares a \(\nabla f\) (tangentes à curva de nível). A taxa máxima é \(\|\nabla f\|\).

**Passo 1 (3.17).** \(\nabla f=(y-\operatorname{sen}(x+y),\ x-\operatorname{sen}(x+y))\). A direção de maior crescimento é \(\nabla f/\|\nabla f\|\) onde \(\nabla f\ne0\).

**Passo 2 (3.18).** \(f(1,1)=2\) e \(\nabla f=\Bigl(\dfrac{-x}{f},\dfrac{-y}{f}\Bigr)=\bigl(-\tfrac12,-\tfrac12\bigr)\). (1) Crescimento mais rápido: \(\tfrac{\nabla f}{\|\nabla f\|}=\bigl(-\tfrac1{\sqrt2},-\tfrac1{\sqrt2}\bigr)\) (para a origem). (2) Decrescimento mais rápido: \(\bigl(\tfrac1{\sqrt2},\tfrac1{\sqrt2}\bigr)\). (3) Variação nula: \(\pm\bigl(\tfrac1{\sqrt2},-\tfrac1{\sqrt2}\bigr)\), pois \(\nabla f\cdot\vec u=0\).

**Passo 3 (3.19).** \(\nabla f=(y+2x,\ x+2y)=(1,-1)\) em \((1,-1)\). Direção \((1,-1)/\sqrt2\); taxa máxima \(\|\nabla f\|=\sqrt2\).

**Atenção ao gabarito do livro:** no 3.17 o gabarito escreve \(x-\operatorname{sen}(x+y)\) nas duas componentes; a primeira componente correta é \(y-\operatorname{sen}(x+y)\). No 3.18 o gabarito lista os vetores gradiente (\(\pm(\tfrac12,\tfrac12)\)), não unitários; a direção, unitária, é a que está acima.

**Resposta:** 3.17) \(\nabla f\); 3.18) \(-\tfrac1{\sqrt2}(1,1)\); \(\tfrac1{\sqrt2}(1,1)\); \(\pm\tfrac1{\sqrt2}(1,-1)\); 3.19) \((1,-1)\) e \(\sqrt2\).
Palavras: exercício 3.17 exercício 3.18 exercício 3.19 direção de maior crescimento gradiente taxa máxima variação nula curva de nível

## lv-c3-ex3-20 | exercicio | Exercício 3.20: temperatura de uma chapa, gradiente e taxas em (2,4)
Páginas: livro, p. 141 (gabarito pp. 450-451)
Enunciado:
\(T(x,y)=-2xy+x^2+y^2-4x\). (1) \(\nabla T(2,4)\). (2) Direção e taxa de maior crescimento. (3) Direção e taxa de maior decrescimento. (4) Direção em que a temperatura permanece constante. (5) Taxa na direção de ângulo polar \(\pi/6\).
Resolução:
**Estratégia:** calcule o gradiente uma vez e reaproveite.

**Passo 1.** \(T_x=-2y+2x-4=-8\) e \(T_y=-2x+2y=4\) em \((2,4)\). \(\nabla T=(-8,4)\); \(\|\nabla T\|=\sqrt{80}=4\sqrt5\).

**Passo 2.** Crescimento mais rápido: direção \(\dfrac{(-8,4)}{4\sqrt5}=\dfrac{(-2,1)}{\sqrt5}\), taxa \(+4\sqrt5\).

**Passo 3.** Decrescimento mais rápido: \(\dfrac{(2,-1)}{\sqrt5}\), taxa \(-4\sqrt5\).

**Passo 4.** Temperatura constante: direção perpendicular a \(\nabla T\): \(\pm\dfrac{(1,2)}{\sqrt5}\) (verifique: \((-8,4)\cdot(1,2)=0\)).

**Passo 5.** \(\vec u=(\cos\tfrac\pi6,\operatorname{sen}\tfrac\pi6)=(\tfrac{\sqrt3}2,\tfrac12)\). \(D=-8\cdot\tfrac{\sqrt3}2+4\cdot\tfrac12=2-4\sqrt3\approx-4{,}93\).

**Resposta:** 1) \((-8,4)\); 2) \(\tfrac{(-2,1)}{\sqrt5}\), \(4\sqrt5\); 3) \(\tfrac{(2,-1)}{\sqrt5}\), \(-4\sqrt5\); 4) \(\pm\tfrac{(1,2)}{\sqrt5}\); 5) \(2-4\sqrt3\).
Palavras: exercício 3.20 temperatura chapa gradiente maior crescimento decrescimento isoterma taxa direcional

## lv-c3-ex3-21 | exercicio | Exercício 3.21: temperatura sentida por um sensor em movimento circular
Páginas: livro, p. 141 (gabarito p. 451)
Enunciado:
\(T(x,y)=\cos(x^2-y^2)\) °C. (1) Um sensor percorre a circunferência de raio \(\sqrt5\) cm com \(d\theta/dt=2\) rad/s; qual é \(dT/dt\)? (2) Qual é \(dT/ds\) (por unidade de comprimento percorrido)? (3) Responda às duas perguntas no ponto \(P=(2,1)\). (4) Em \((2,1)\), em que direção a taxa é máxima e em qual é zero?
Resolução:
**Estratégia:** parametrize o movimento em \(\theta\) e use a regra da cadeia.

**Passo 1.** \(x=\sqrt5\cos\theta\), \(y=\sqrt5\operatorname{sen}\theta\); \(x^2-y^2=5\cos2\theta\). Então \(T=\cos(5\cos2\theta)\).

**Passo 2.** \(\dfrac{dT}{d\theta}=-\operatorname{sen}(5\cos2\theta)\cdot(-10\operatorname{sen}2\theta)=10\operatorname{sen}2\theta\,\operatorname{sen}(5\cos2\theta)\). Com \(\theta=2t\) (\(\theta(0)=0\)): \(\dfrac{dT}{dt}=2\,\dfrac{dT}{d\theta}=20\operatorname{sen}(4t)\operatorname{sen}(5\cos4t)\).

**Passo 3.** O comprimento de arco é \(s=\sqrt5\,\theta\), logo \(\dfrac{dT}{ds}=\dfrac1{\sqrt5}\dfrac{dT}{d\theta}=2\sqrt5\operatorname{sen}\!\Bigl(\dfrac{2s}{\sqrt5}\Bigr)\operatorname{sen}\!\Bigl(5\cos\dfrac{2s}{\sqrt5}\Bigr)\) (a unidade é °C por cm, já que o raio está em cm).

**Passo 4 (ponto \(P=(2,1)\)).** \(\cos\theta=\tfrac2{\sqrt5}\), \(\operatorname{sen}\theta=\tfrac1{\sqrt5}\), \(\operatorname{sen}2\theta=\tfrac45\), \(\cos2\theta=\tfrac35\), \(5\cos2\theta=3\). \(\dfrac{dT}{d\theta}=8\operatorname{sen}3\), então \(\dfrac{dT}{dt}=16\operatorname{sen}3\) e \(\dfrac{dT}{ds}=\dfrac{8\operatorname{sen}3}{\sqrt5}\).

**Passo 5 (item 4).** \(\nabla T=\bigl(-2x\operatorname{sen}(x^2-y^2),\ 2y\operatorname{sen}(x^2-y^2)\bigr)=(-4\operatorname{sen}3,\ 2\operatorname{sen}3)\) em \((2,1)\); como \(\operatorname{sen}3>0\), a taxa máxima ocorre na direção \((-2,1)/\sqrt5\). A taxa é nula na direção \(\pm(1,2)/\sqrt5\).

**Resposta:** 1) \(20\operatorname{sen}4t\operatorname{sen}(5\cos4t)\); 2) \(2\sqrt5\operatorname{sen}\frac{2s}{\sqrt5}\operatorname{sen}(5\cos\frac{2s}{\sqrt5})\); 3) \(16\operatorname{sen}3\) e \(\frac{8\operatorname{sen}3}{\sqrt5}\); 4) máx. em \((-2,1)\), nula em \((1,2)\).
Palavras: exercício 3.21 sensor de temperatura movimento circular regra da cadeia comprimento de arco derivada direcional

## lv-c3-ex3-22-25 | exercicio | Exercícios 3.22 a 3.25: linearidade, diferencial total e regra da cadeia com dois parâmetros
Páginas: livro, pp. 141-142 (gabarito pp. 451-452)
Enunciado:
3.22: use o gradiente para provar a linearidade da derivada direcional. 3.23: diferencial de (1) \(x^2+xy+y^2\); (2) \(\sqrt{x^2+y^2-4}\); (3) \(e^{x^2+y^2+z^2}\). 3.24: \(f=\cos(x^2-y^2)+x\): \(df\) e \(f_t\) em (a) \(x=t,y=3t\); (b) \(x=t,y=t^2\). 3.25: \(f=xyz^2\): \(df\) e \(f_r,f_s\) com \(x=r+2s\), \(y=\operatorname{sen}r\), \(z=r^2+s^2\).
Resolução:
**Estratégia:** \(df=f_xdx+f_ydy+f_zdz\) e, para parâmetros, \(f_r=f_xx_r+f_yy_r+f_zz_r\).

**Passo 1 (3.22).** \(D_{\vec u}(af+bg)=\nabla(af+bg)\cdot\vec u=(a\nabla f+b\nabla g)\cdot\vec u=aD_{\vec u}f+bD_{\vec u}g\).

**Passo 2 (3.23).** (1) \(df=(2x+y)dx+(x+2y)dy\). (2) \(df=\dfrac{x\,dx+y\,dy}{\sqrt{x^2+y^2-4}}\). (3) \(df=2e^{x^2+y^2+z^2}(x\,dx+y\,dy+z\,dz)\).

**Passo 3 (3.24).** \(df=\bigl(1-2x\operatorname{sen}(x^2-y^2)\bigr)dx+2y\operatorname{sen}(x^2-y^2)\,dy\). (a) \(x^2-y^2=-8t^2\), \(f(t)=\cos8t^2+t\): \(f_t=-16t\operatorname{sen}8t^2+1\). (b) \(x^2-y^2=t^2-t^4\): \(f_t=-\operatorname{sen}(t^2-t^4)(2t-4t^3)+1=(4t^3-2t)\operatorname{sen}(t^2-t^4)+1\).

**Passo 4 (3.25).** \(df=yz^2dx+xz^2dy+2xyz\,dz\). Com \(x_r=1,y_r=\cos r,z_r=2r\) e \(x_s=2,y_s=0,z_s=2s\): \(f_r=\operatorname{sen}r\,(r^2+s^2)^2+(r+2s)(r^2+s^2)^2\cos r+4r(r+2s)\operatorname{sen}r\,(r^2+s^2)\); \(f_s=2\operatorname{sen}r\,(r^2+s^2)^2+4s(r+2s)\operatorname{sen}r\,(r^2+s^2)\).

**Resposta:** os resultados acima, que coincidem com o gabarito.
Palavras: exercício 3.22 exercício 3.23 exercício 3.24 exercício 3.25 diferencial total regra da cadeia parâmetros linearidade derivada direcional

## lv-c3-ex3-26-27 | exercicio | Exercícios 3.26 e 3.27: montanha e fórmula de Taylor de segunda ordem
Páginas: livro, p. 142 (gabarito p. 452)
Enunciado:
3.26: \(h(x,y)=4-(x^2+2y^2)\) m; em \(P=(1,1,1)\), taxas em \(x\) e em \(y\), e direção de maior declive. 3.27: aproximação de Taylor de 2ª ordem de \(f=\operatorname{sen}(x+y)\) em (1) \((0,0)\); (2) \((\tfrac\pi4,\tfrac\pi4)\).
Resolução:
**Estratégia:** o declive máximo é a direção do gradiente, e a taxa máxima é \(\|\nabla h\|\). Em Taylor, calcule as derivadas até a ordem 2 no ponto.

**Passo 1 (3.26).** \(h_x=-2x=-2\), \(h_y=-4y=-4\) em \((1,1)\). \(\nabla h=(-2,-4)\) e \(\|\nabla h\|=2\sqrt5\approx4{,}47\). O relevo é mais íngreme na direção \(\pm\tfrac{(1,2)}{\sqrt5}\): subindo para \(-\tfrac{(1,2)}{\sqrt5}\) (rumo ao cume na origem) e descendo para \(+\tfrac{(1,2)}{\sqrt5}\).

**Passo 2 (3.27.1).** \(f(0,0)=0\), \(f_x=f_y=\cos0=1\), \(f_{xx}=f_{xy}=f_{yy}=-\operatorname{sen}0=0\). \(f\approx x+y\).

**Passo 3 (3.27.2).** Em \((\tfrac\pi4,\tfrac\pi4)\), \(x+y=\tfrac\pi2\): \(f=1\), \(f_x=f_y=\cos\tfrac\pi2=0\), \(f_{xx}=f_{xy}=f_{yy}=-1\). Com \(\delta=(x-\tfrac\pi4)+(y-\tfrac\pi4)=x+y-\tfrac\pi2\), \(f\approx1-\tfrac12\delta^2\). Expandindo: \(1-\tfrac12(x+y)^2+\tfrac\pi2(x+y)-\tfrac{\pi^2}{8}\).

**Resposta:** 3.26) \(h_x=-2\), \(h_y=-4\), \(\nabla h=\pm(2,4)\); 3.27) \(x+y\) e \(1-\tfrac12(x+y-\tfrac\pi2)^2\).
Palavras: exercício 3.26 exercício 3.27 montanha declive Taylor segunda ordem seno aproximação

## lv-c3-ex3-28-31 | exercicio | Exercícios 3.28 a 3.31: derivação implícita, van der Waals e prova do arctan
Páginas: livro, p. 142 (gabarito p. 452)
Enunciado:
3.28: \(y'\) em (1) \(x\ln y+xy=3y\); (2) \(x\cos y+y^3=2y\). 3.29: \(\partial P/\partial V|_T\) e \(\partial P/\partial T|_V\) em \((P+\tfrac a{V^2})(V-b)=RT\). 3.30: \(z_x,z_y\) de \(yz+\ln(x+z)=xy+1\). 3.31: prove por derivação implícita que \(\dfrac{d}{dx}\arctan(ax)=\dfrac{a}{1+a^2x^2}\).
Resolução:
**Estratégia:** passe tudo para um lado, chame de \(F\) e use \(y'=-F_x/F_y\) (ou \(z_x=-F_x/F_z\)).

**Passo 1 (3.28.1).** \(F=x\ln y+xy-3y\): \(F_x=\ln y+y\), \(F_y=\dfrac xy+x-3\). \(y'=-\dfrac{\ln y+y}{\frac xy+x-3}\).

**Passo 2 (3.28.2).** \(F=x\cos y+y^3-2y\): \(F_x=\cos y\), \(F_y=-x\operatorname{sen}y+3y^2-2\). \(y'=\dfrac{\cos y}{2+x\operatorname{sen}y-3y^2}\).

**Passo 3 (3.29).** \(P=\dfrac{RT}{V-b}-\dfrac a{V^2}\). \(\dfrac{\partial P}{\partial V}\Big|_T=-\dfrac{RT}{(V-b)^2}+\dfrac{2a}{V^3}\) e \(\dfrac{\partial P}{\partial T}\Big|_V=\dfrac R{V-b}\).

**Passo 4 (3.30).** \(F=yz+\ln(x+z)-xy-1\): \(F_x=\dfrac1{x+z}-y\), \(F_y=z-x\), \(F_z=y+\dfrac1{x+z}\). \(z_x=-\dfrac{1-y(x+z)}{1+y(x+z)}=\dfrac{xy+yz-1}{xy+yz+1}\). \(z_y=-\dfrac{(z-x)(x+z)}{1+y(x+z)}=\dfrac{x^2-z^2}{xy+yz+1}\).

**Passo 5 (3.31).** Seja \(y=\arctan(ax)\), isto é, \(\tan y=ax\). Derive em \(x\): \(\sec^2y\,y'=a\), logo \(y'=\dfrac a{\sec^2y}=\dfrac a{1+\tan^2y}=\dfrac a{1+a^2x^2}\).

**Atenção ao gabarito do livro:** no 3.30 o gabarito traz \(\dfrac{x^2-y^2}{xy+yz+1}\) para \(z_y\); o resultado correto tem \(z^2\) no numerador (\(x^2-z^2\)).

**Resposta:** 3.28) \(-\tfrac{\ln y+y}{x/y+x-3}\); \(\tfrac{\cos y}{2+x\operatorname{sen}y-3y^2}\); 3.29) \(-\tfrac{RT}{(V-b)^2}+\tfrac{2a}{V^3}\); \(\tfrac R{V-b}\); 3.30) \(\tfrac{xy+yz-1}{xy+yz+1}\); \(\tfrac{x^2-z^2}{xy+yz+1}\); 3.31) provado.
Palavras: exercício 3.28 exercício 3.29 exercício 3.30 exercício 3.31 derivada implícita van der Waals arctan equação de estado

## lv-c3-ex3-32 | exercicio | Exercício 3.32: reta tangente e reta normal à curva de nível x³+y³=2
Páginas: livro, p. 142 (gabarito p. 452)
Enunciado:
A curva de nível \(x^3+y^3=2\) de \(f=x^3+y^3\) passa por \(P=(1,1)\). Determine o menor ângulo entre a reta tangente e o eixo \(y\), e a reta ortogonal à curva em \(P\).
Resolução:
**Estratégia:** o gradiente é normal à curva de nível.

**Passo 1.** \(\nabla f=(3x^2,3y^2)=(3,3)\) em \(P\). A normal tem direção \((1,1)\), a reta ortogonal é \(y=x\).

**Passo 2.** A tangente é perpendicular à normal: inclinação \(-1\), reta \(y-1=-(x-1)\), isto é, \(y=2-x\), de direção \((1,-1)\).

**Passo 3.** O ângulo entre \((1,-1)\) e o eixo \(y\), \((0,1)\): \(\cos\varphi=\dfrac{|{-1}|}{\sqrt2}\), logo \(\varphi=\dfrac\pi4\).

**Resposta:** \(\dfrac\pi4\); reta ortogonal \(y=x\).
Palavras: exercício 3.32 curva de nível reta tangente reta normal gradiente ângulo com o eixo y

## lv-c3-ex3-33-36 | exercicio | Exercícios 3.33 a 3.36: aplicações com diferencial, derivadas parciais e taxas relacionadas
Páginas: livro, pp. 143 (gabarito p. 453)
Enunciado:
3.33: cone de base hexagonal regular de lado 30 cm e altura 60 cm; construído com raio 28 cm e altura 61 cm, usou-se mais ou menos material? 3.34: \(P=nRT/V\) com \(nR=10\): \(\partial P/\partial T\) a \(V\) constante e \(\partial P/\partial V\) a \(T\) constante em \(T=373\) K, \(V=2\,m^3\). 3.35: escada tangente a uma parede circular de raio 100 cm, base afastando-se a 5 cm/s; taxa do ponto de contato ao longo da parede quando o ângulo com a horizontal é \(\pi/3\). 3.36: caixa de dimensões 2, 6, 8 cm variando a 0,1; -0,3; 0,05 cm/s; taxa da área total.
Resolução:
**Estratégia:** use a diferencial para aproximar variações pequenas e a regra da cadeia em \(t\) para taxas relacionadas.

**Passo 1 (3.33).** Em um hexágono regular o raio da circunferência circunscrita é igual ao lado, então "raio 28" é \(L=28\). Área da base \(\tfrac{3\sqrt3}{2}L^2\); volume \(V=\tfrac13\cdot\tfrac{3\sqrt3}2L^2h=\tfrac{\sqrt3}2L^2h\). \(dV=\sqrt3\,Lh\,dL+\tfrac{\sqrt3}2L^2dh\). Com \(L=30,h=60,dL=-2,dh=1\): \(dV=\sqrt3(1800)(-2)+\tfrac{\sqrt3}2(900)(1)=-3600\sqrt3+450\sqrt3=-3150\sqrt3\approx-5456\,\text{cm}^3\). Foi usado **menos** material.

**Passo 2 (3.34).** \(\dfrac{\partial P}{\partial T}\Big|_V=\dfrac{nR}V=5\) (Pa/K). \(\dfrac{\partial P}{\partial V}\Big|_T=-\dfrac{nRT}{V^2}=-\dfrac{10\cdot373}{4}=-932{,}5\) (Pa/m³): a pressão diminui quando o volume aumenta.

**Passo 3 (3.35).** Seja \(R\) o raio. A parede é um círculo apoiado no chão (centro a altura \(R\)). Se a escada, tangente ao círculo, faz o ângulo \(\alpha\) com o chão, ela é a segunda tangente traçada do ponto \((b,0)\) e \(\alpha=2\gamma\), em que \(\tan\gamma=R/b\), isto é, \(b=R\cot\gamma\). O ponto de contato fica a um arco \(S=R(\pi-2\gamma)\) do ponto onde a parede toca o chão. Derive: \(b'=-R\csc^2\gamma\,\gamma'=5\Rightarrow\gamma'=-\dfrac{5\operatorname{sen}^2\gamma}{R}\) e \(S'=-2R\gamma'=10\operatorname{sen}^2\gamma\). Com \(\alpha=\tfrac\pi3\), \(\gamma=\tfrac\pi6\): \(S'=10\cdot\tfrac14=\tfrac52\) cm/s.

**Passo 4 (3.36).** \(A=2(ab+bc+ca)\). \(\dfrac{dA}{dt}=2\bigl[(b+c)a'+(a+c)b'+(a+b)c'\bigr]=2\bigl[14(0{,}1)+10(-0{,}3)+8(0{,}05)\bigr]=2(1{,}4-3+0{,}4)=-2{,}4\) cm²/s.

**Observação:** a figura do 3.35 não está no texto. A leitura acima (parede circular tangente ao chão, \(S\) medido a partir do ponto de contato com o chão) reproduz exatamente o gabarito \(\tfrac52\) cm/s.

**Resposta:** 3.33) menos material, \(dV=-3150\sqrt3\) cm³; 3.34) \(5\) e \(-932{,}5\); 3.35) \(\tfrac52\) cm/s; 3.36) \(-2{,}4\) cm²/s.
Palavras: exercício 3.33 exercício 3.34 exercício 3.35 exercício 3.36 diferencial exata erro volume cone hexágono gás ideal escada taxas relacionadas área da caixa

## lv-c3-ex3-37-39 | exercicio | Exercícios 3.37 a 3.39: velocidade em polares, erro no volume e derivada direcional pelo gradiente
Páginas: livro, pp. 143-144 (gabarito p. 453)
Enunciado:
3.37: mostre que \(\vec V=\dot r\vec u_r+r\dot\theta\vec u_\theta\). 3.38: pirâmide cônica de base elíptica, semieixos \(a=30\) m, \(b=40\) m e altura \(h=60\) m; erros \(0{,}2\), \(-0{,}1\) e \(0{,}5\) m; erro no volume. 3.39: prove \(D_{\vec u}f=\langle\nabla f,\vec u\rangle\).
Resolução:
**Estratégia:** 3.37 é regra da cadeia; 3.38 é diferencial; 3.39 usa a diferenciabilidade (Taylor de 1ª ordem).

**Passo 1 (3.37).** De \(x=r\cos\theta\), \(y=r\operatorname{sen}\theta\): \(\dot x=\dot r\cos\theta-r\dot\theta\operatorname{sen}\theta\), \(\dot y=\dot r\operatorname{sen}\theta+r\dot\theta\cos\theta\). Logo \(\vec V=\dot x\hat\imath+\dot y\hat\jmath=\dot r(\cos\theta\,\hat\imath+\operatorname{sen}\theta\,\hat\jmath)+r\dot\theta(-\operatorname{sen}\theta\,\hat\imath+\cos\theta\,\hat\jmath)=\dot r\,\vec u_r+r\dot\theta\,\vec u_\theta\).

**Passo 2 (3.38).** \(V=\tfrac13\pi abh\). \(dV=\tfrac\pi3\bigl(bh\,da+ah\,db+ab\,dh\bigr)=\tfrac\pi3\bigl(40\cdot60\cdot0{,}2+30\cdot60\cdot(-0{,}1)+30\cdot40\cdot0{,}5\bigr)=\tfrac\pi3(480-180+600)=300\pi\) m³.

**Passo 3 (3.39).** Se \(f\) é diferenciável em \(P\), \(f(P+h\vec u)=f(P)+h\,\nabla f(P)\cdot\vec u+o(h)\). Então \(D_{\vec u}f=\lim_{h\to0}\dfrac{f(P+h\vec u)-f(P)}{h}=\nabla f(P)\cdot\vec u+\lim\dfrac{o(h)}h=\langle\nabla f(P),\vec u\rangle\).

**Resposta:** 3.37) provado; 3.38) \(dV=300\pi\approx942{,}5\) m³; 3.39) provado.
Palavras: exercício 3.37 exercício 3.38 exercício 3.39 velocidade em coordenadas polares erro de volume elipse pirâmide derivada direcional prova

## lv-c3-ex3-40-41 | exercicio | Exercícios 3.40 e 3.41: plano tangente e série de Maclaurin
Páginas: livro, p. 144 (gabarito p. 453)
Enunciado:
3.40: plano tangente a \(z=x^3+xy^2\) em \((1,1)\). 3.41: série de Maclaurin de \(f=\operatorname{sen}(x+2y)\) até a ordem 3.
Resolução:
**Estratégia:** plano tangente \(z=f(P)+f_x(x-x_0)+f_y(y-y_0)\). Para Maclaurin, use a série de uma variável com \(u=x+2y\).

**Passo 1 (3.40).** \(f(1,1)=2\), \(f_x=3x^2+y^2=4\), \(f_y=2xy=2\). \(z=2+4(x-1)+2(y-1)\Rightarrow4x+2y-z=4\).

**Passo 2 (3.41).** \(\operatorname{sen}u=u-\tfrac{u^3}{6}+\cdots\) com \(u=x+2y\). Até a ordem 3: \(f\approx(x+2y)-\tfrac{(x+2y)^3}{6}\) (não há termos de ordem 2).

**Resposta:** 3.40) \(4x+2y-z=4\); 3.41) \((x+2y)-\tfrac16(x+2y)^3\).
Palavras: exercício 3.40 exercício 3.41 plano tangente série de Maclaurin seno ordem 3

## lv-c3-ex3-42 | exercicio | Exercício 3.42: função definida implicitamente por u = F(xy − u, xy + u)
Páginas: livro, p. 144 (gabarito p. 453)
Enunciado:
\(u=F(xy-u,\ xy+u)\). (a) Calcule \(u_x\) e \(u_y\) em termos das derivadas parciais de \(F\). (b) Para \(F(a,b)=a^2+b^2-ab\), calcule \(u_y\).
Resolução:
**Estratégia:** derive os dois lados em relação a \(x\) (ou \(y\)) com a regra da cadeia e isole \(u_x\).

**Passo 1 (a).** Chame \(F_1=\partial F/\partial a\) e \(F_2=\partial F/\partial b\) (em \(a=xy-u\), \(b=xy+u\)). Em \(x\): \(u_x=F_1(y-u_x)+F_2(y+u_x)\Rightarrow u_x(1+F_1-F_2)=y(F_1+F_2)\). Então \(u_x=\dfrac{y(F_1+F_2)}{1+F_1-F_2}\). Em \(y\), analogamente, \(u_y=\dfrac{x(F_1+F_2)}{1+F_1-F_2}\).

**Passo 2 (b).** \(F_1=2a-b\), \(F_2=2b-a\). \(F_1+F_2=a+b=2xy\). \(F_1-F_2=3(a-b)=3(-2u)=-6u\). Então \(u_y=\dfrac{x\cdot2xy}{1-6u}=\dfrac{2x^2y}{1-6u}\), para \(6u\ne1\).

**Resposta:** a) \(u_x=\dfrac{y(F_1+F_2)}{1+F_1-F_2}\), \(u_y=\dfrac{x(F_1+F_2)}{1+F_1-F_2}\); b) \(u_y=\dfrac{2x^2y}{1-6u}\).
Palavras: exercício 3.42 função implícita regra da cadeia derivadas parciais de F

## lv-c3-ex3-43-44 | exercicio | Exercícios 3.43 e 3.44: interseção de paraboloide e plano, e equação da onda
Páginas: livro, p. 144 (gabarito p. 453)
Enunciado:
3.43: \(S_1:x^2+y^2=z\), \(S_2:x+y=z\). (a) Parametrize a interseção \(\gamma\) e ache o ponto mais alto. (b) No ponto mais alto, ache o ângulo entre o gradiente de \(S_1\) e o vetor tangente a \(\gamma\). 3.44: mostre que \(\varphi(x,t)=f(x-vt)+g(x+vt)\) resolve \(\varphi_{xx}-\tfrac1{v^2}\varphi_{tt}=0\).
Resolução:
**Estratégia (3.43):** igualar as duas expressões de \(z\) dá a projeção da curva no plano \(xy\); a altura é \(z=x+y\).

**Passo 1 (3.43a).** \(x^2+y^2=x+y\Leftrightarrow(x-\tfrac12)^2+(y-\tfrac12)^2=\tfrac12\). Parametrização: \(x=\tfrac12+\tfrac1{\sqrt2}\cos t\), \(y=\tfrac12+\tfrac1{\sqrt2}\operatorname{sen}t\), \(z=x+y=1+\tfrac1{\sqrt2}(\cos t+\operatorname{sen}t)=1+\operatorname{sen}(t+\tfrac\pi4)\). O máximo \(z=2\) ocorre em \(t=\tfrac\pi4\): ponto \((1,1,2)\).

**Passo 2 (3.43b).** \(\nabla(x^2+y^2-z)=(2x,2y,-1)=(2,2,-1)\). Tangente: \(\gamma'(t)=\bigl(-\tfrac{\operatorname{sen}t}{\sqrt2},\tfrac{\cos t}{\sqrt2},\tfrac{\cos t-\operatorname{sen}t}{\sqrt2}\bigr)\to(-\tfrac12,\tfrac12,0)\) em \(t=\tfrac\pi4\). Produto escalar: \(-1+1+0=0\). O ângulo é \(\tfrac\pi2\). Isso não é coincidência: \(\gamma\) está contida em \(S_1\), logo seu vetor tangente é sempre ortogonal ao gradiente de \(S_1\).

**Passo 3 (3.44).** Com \(u=x-vt\) e \(w=x+vt\): \(\varphi_{xx}=f''(u)+g''(w)\); \(\varphi_t=-vf'(u)+vg'(w)\), \(\varphi_{tt}=v^2f''(u)+v^2g''(w)\). Logo \(\varphi_{xx}-\tfrac1{v^2}\varphi_{tt}=0\).

**Atenção ao gabarito do livro:** o gabarito dá um arco cosseno diferente de \(\tfrac\pi2\) no 3.43b. Como o vetor tangente de uma curva sobre \(S_1\) é ortogonal ao gradiente de \(S_1\), o ângulo é \(\tfrac\pi2\).

**Resposta:** 3.43) circunferência de centro \((\tfrac12,\tfrac12)\) e raio \(\tfrac1{\sqrt2}\) no plano \(xy\), ponto mais alto \((1,1,2)\), ângulo \(\tfrac\pi2\); 3.44) provado.
Palavras: exercício 3.43 exercício 3.44 interseção paraboloide plano parametrização ponto mais alto equação da onda d'Alembert
