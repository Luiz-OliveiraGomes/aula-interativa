---
id: c3-unidade-2-atualizada
titulo: Cálculo III · Unidade 2: anotações de aula (versão atualizada)
disciplina: Cálculo III
assunto: campos vetoriais, gradiente, rotacional, divergência
origem: Anotações de aula de Cálculo III, Unidade 2 (arquivo "2 unidade atualizada", 23 páginas)
selo: anotações de aula, transcrição não revisada
---

Transcrição fiel das anotações manuscritas, página a página. Observações entre colchetes que começam com "Nota da transcrição" não estão no original: apontam erros ou trechos ilegíveis.

## c3-u2a-campo-gradiente | explicacao | Campo gradiente e superfícies de nível
Páginas: 1
Resolução:
Campo Gradiente.
\(\varphi(x,y,z)\) → função real de variável vetorial → função real de várias variáveis → campo escalar.
\[\nabla\varphi = \left(\frac{\partial\varphi}{\partial x}, \frac{\partial\varphi}{\partial y}, \frac{\partial\varphi}{\partial z}\right)\] → campo gradiente.
Ex.: \(\omega = \varphi(x,y,z) \longrightarrow \omega_0 = \varphi(x,y,z)\); \(\nabla\varphi = (\varphi_x, \varphi_y, \varphi_z)\).
O campo gradiente é ortogonal à superfície definida pela função potencial (\(\forall p \in S\)).
[Desenho: superfícies de nível \(\omega_0\), \(\omega_1\), \(\omega_2\) empilhadas; na superfície \(S\), o vetor \(\nabla\varphi\) sai perpendicular a ela, com a legenda "superfície de nível".]

**Complemento (passo a passo)**

**Exemplo resolvido.** Para \(\varphi=x^2+y^2+z^2\), o nível \(1\) é a esfera unitária. Em \((1,0,0)\), \(\nabla\varphi=(2,0,0)\); seu produto com qualquer tangente \((0,a,b)\) é zero, confirmando a perpendicularidade.

Palavras: gradiente campo gradiente superfície de nível ortogonal normal função potencial campo escalar nabla

## c3-u2a-equipotenciais | explicacao | Superfícies equipotenciais e campo elétrico E = −∇V
Páginas: 1
Resolução:
Superfícies equipotenciais.
\(V = \dfrac{KQ}{r}\), \(V(x,y,z) = \dfrac{KQ}{\sqrt{x^2+y^2+z^2}}\), campo escalar \(\equiv V_0\).
\(\vec E = -\nabla(V)\):
- é perpendicular à superfície equipotencial em cada ponto;
- aponta no sentido em que o potencial diminui.
\[\frac{KQ}{V_0} = \sqrt{x^2+y^2+z^2} \Rightarrow \left(\frac{KQ}{V_0}\right)^2 = x^2+y^2+z^2\]
(as superfícies equipotenciais são esferas centradas na carga).

**Complemento (passo a passo)**

**Exemplo resolvido.** Em unidades nas quais \(KQ=2\), o nível \(V=1\) tem \(2/r=1\), logo \(r=2\). Em \((2,0,0)\), \(\nabla V=-2(2,0,0)/2^3=(-1/2,0,0)\). O campo elétrico é \((1/2,0,0)\), normal à esfera e apontando para fora. Na família \(V=KQ/r\), só há esfera para \(KQ/V_0>0\).

Palavras: equipotencial superfície equipotencial potencial elétrico campo elétrico E = -grad V carga pontual esfera

## c3-u2a-rotacional | explicacao | Rotacional: definição e exemplo F = (−y, x)
Páginas: 2
Resolução:
Rotacional: mede a tendência de uma partícula elementar inserida no campo de girar/rotacionar em torno de si mesma.
\[\operatorname{rot}\vec F = \nabla\times\vec F = \det\begin{vmatrix}\hat\imath & \hat\jmath & \hat k\\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z}\\ F_1 & F_2 & F_3\end{vmatrix} = \hat\imath\left(\frac{\partial F_3}{\partial y}-\frac{\partial F_2}{\partial z}\right) - \hat\jmath\left(\frac{\partial F_3}{\partial x}-\frac{\partial F_1}{\partial z}\right) + \hat k\left(\frac{\partial F_2}{\partial x}-\frac{\partial F_1}{\partial y}\right)\]
(\(\nabla\) é o operador nabla.)
Ex.: \(\vec F = (-y, x)\).
\[\operatorname{rot}\vec F = \det\begin{vmatrix}\hat\imath & \hat\jmath & \hat k\\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z}\\ -y & x & 0\end{vmatrix} = 2\hat k \neq 0\] (campo rotacional).
Como o resultado \(2\hat k\) é constante e positivo, o efeito de rotação não depende da posição.
Palavras: rotacional rot nabla vezes F produto vetorial determinante i j k girar rotação partícula campo rotacional -y x

## c3-u2a-rotacional-ex2 | exercicio | Rotacional de F = (0, 0, 9 − x² − y²) (escoamento num canal)
Páginas: 2
Enunciado:
Ex. 2: \(\vec F = (0, 0, 9-x^2-y^2)\). [Desenho: perfil de velocidades entre duas paredes, com vetores verticais maiores no centro e menores perto das paredes.]
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Como só a terceira componente do campo é não nula, o rotacional depende de duas derivadas de \(F_3\).

**Passo 1 — Desenvolvimento da transcrição**

\[\operatorname{rot}\vec F = \begin{vmatrix}\hat\imath & \hat\jmath & \hat k\\ \partial_x & \partial_y & \partial_z\\ 0 & 0 & 9-x^2-y^2\end{vmatrix} = \hat\imath(-2y-0) - \hat\jmath(-2x-0) + \hat k(0) = (-2y,\ 2x,\ 0)\]
→ É irrotacional em \((0,0)\), visto que \(\operatorname{rot}\vec F = \vec 0\) quando o campo é irrotacional.

**Passo 2 —** Com \(F_3=9-x^2-y^2\), \(\partial_y F_3=-2y\) entra na primeira coordenada e \(-\partial_x F_3=2x\) entra na segunda. A terceira vale zero porque \(F_1=F_2=0\).

**Verificação:** Em \(x=y=0\), as duas primeiras componentes somem; em \((1,0,z)\), o vetor fica \((0,2,0)\).

**Resposta:** \(\nabla\times F=(-2y,2x,0)\), nulo no eixo \(z\).

Palavras: rotacional exemplo 9 - x^2 - y^2 escoamento canal paredes irrotacional na origem perfil de velocidade

## c3-u2a-campo-escalar-vetorial | explicacao | Campo escalar e campo vetorial
Páginas: 2
Resolução:
Campo escalar: nada mais é do que uma função que associa a cada ponto de uma região um valor real, ou seja, o campo escalar é uma função de várias variáveis.
Ex.: densidade \(\rho(x,y,z) \to \rho(x,y,z) \in \mathbb{R}\), já que a densidade possui apenas valores.
Campo vetorial: pode ser entendido como sendo uma função vetorial que associa a cada ponto de uma região contida no \(\mathbb{R}^3\) um vetor.
Ex.: velocidade do vento, já que ela tem módulo, direção e sentido.

**Complemento (passo a passo)**

**Exemplo resolvido.** A temperatura \(T(x,y)=20+x\) é escalar: em \((2,3)\), vale \(22\). Uma velocidade \(v(x,y)=(y,-x)\) é vetorial: no mesmo ponto é \((3,-2)\), com módulo \(\sqrt{3^2+(-2)^2}=\sqrt{13}\).

Palavras: campo escalar campo vetorial definição diferença densidade velocidade do vento função de várias variáveis

## c3-u2a-divergencia | explicacao | Divergência: fontes e sumidouros
Páginas: 3
Resolução:
Divergência (local/pontual): se a divergência é \(\neq 0\) e \(\operatorname{div} > 0\), \(\forall (x,y,z) \in \mathbb{R}\) em \(P(x,y,z)\), então \(P\) é uma fonte, ou seja, é um ponto que atua como gerador de fluxo. Já para \(\operatorname{div}\vec F < 0\), existe um fluxo convergindo ao ponto e sendo absorvido, chamado de sumidouro.
Divergência de um campo \(V\):
\(\vec F: \mathbb{R}^n \to \mathbb{R}^n\), \((x_1, x_2, \dots, x_n) \longmapsto \vec F = (F_1, F_2, \dots, F_n)\).
\(\nabla = \left(\frac{\partial}{\partial x_1}, \frac{\partial}{\partial x_2}, \dots, \frac{\partial}{\partial x_n}\right)\)
\[\operatorname{Div}\vec F = \langle\nabla, \vec F\rangle = \frac{\partial F_1}{\partial x_1} + \frac{\partial F_2}{\partial x_2} + \dots + \frac{\partial F_n}{\partial x_n}\]

**Complemento (passo a passo)**

**Exemplo resolvido.** Em \(F=(x^2,y)\), a divergência é \(2x+1\). Ela vale \(1\) quando \(x=0\), \(-1\) quando \(x=-1\) e \(0\) quando \(x=-1/2\), qualquer que seja \(y\). Assim o caráter de fonte ou sumidouro é local.

Palavras: divergência div fonte sumidouro fluxo produto escalar nabla ponto gerador de fluxo absorvido

## c3-u2a-div-exemplos | exercicio | Divergência de F = (x, 0) e de um campo que converge para a origem
Páginas: 3
Enunciado:
Ex.: \(\vec F(x,y) = (x, 0)\). Ex.: \(\vec F(x,y) = (-x, y)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Some apenas as derivadas das componentes nas suas próprias coordenadas.

**Passo 1 — Desenvolvimento da transcrição**

Ex. 1: \(\vec F(x,y) = (x,0)\). [Desenho: vetores horizontais para a direita em \(x>0\) e para a esquerda em \(x<0\); \(F(1,0)\), \(F(1{,}5;0)\), \(F(-1,0)\).]
\[\operatorname{Div}(\vec F) = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} = \frac{\partial(x)}{\partial x} + \frac{\partial(0)}{\partial y} = 1 > 0\]
→ logo é fonte. Como é uma constante, todos os pontos são fonte de campo.
Ex. 2: \(\vec F(x,y) = (-x, y)\).
\(\operatorname{Div}(\vec F) = -1-1 = -2 < 0\) → logo, todos os pontos dessa função geram sumidouros de campo vetorial: \(\forall (x,y) \in \mathbb{R}^2\), \((x,y)\) se comporta como sumidouro.
[Desenho: vetores apontando para a origem, \(\sqrt{2}\) em \((1{,}1;1{,}1)\) e \(\sqrt{2{,}4}\) em \((1{,}2;1{,}2)\).] Como percebemos, a norma do meu campo está diminuindo, logo todos os pontos funcionam como sumidouros.
[Nota da transcrição: para \(\vec F = (-x, y)\) a divergência é \(-1 + 1 = 0\). A conta \(-1-1=-2\) e o desenho (vetores apontando para a origem) correspondem a \(\vec F = (-x, -y)\), que tem \(\operatorname{div}\vec F = -2\) em todo ponto: todos os pontos são sumidouros.]

**Passo 2 —** Para o primeiro campo, \(\partial_x x+\partial_y0=1\). Para o segundo campo como escrito, \(\partial_x(-x)+\partial_y y=-1+1=0\). Para o campo da figura \((-x,-y)\), a segunda parcela passa a \(-1\), dando \(-2\).

**Verificação:** Em um quadrado centralizado, \((-x,y)\) entra pelas faces verticais e sai pelas horizontais com fluxos que se cancelam.

**Resposta:** Divergências \(1\), \(0\) e \(-2\), respectivamente para \((x,0)\), \((-x,y)\) e \((-x,-y)\).

Palavras: exemplo divergência (x,0) fonte constante (-x,y) (-x,-y) sumidouro todos os pontos

## c3-u2a-div-x2y2-xy | exercicio | Divergência de F = (x² + y², xy): fontes e sumidouros por quadrante
Páginas: 4
Enunciado:
Ex.: \(\vec F = (x^2+y^2,\ xy)\). Onde há fontes e onde há sumidouros?
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Calcule a divergência e identifique em quais regiões seu sinal muda.

**Passo 1 — Desenvolvimento da transcrição**

\[\operatorname{Div}(\vec F) = \nabla\cdot\vec F = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} = 2x + x = 3x\]
Então ser fonte ou sumidouro depende apenas de \(x\) e seus quadrantes: no 1º e 4º temos \(x>0\), logo são fontes de campo, e no 2º e 3º temos \(x<0\), logo sumidouros.
\(x>0 \Rightarrow \nabla\cdot\vec F>0\) (fontes); \(x<0 \Rightarrow \nabla\cdot\vec F<0\) (sumidouros).
[Desenho: plano \(xy\) com pontos marcados como fontes à direita do eixo \(y\) e como sumidouros à esquerda.]

**Passo 2 —** \(\partial_x(x^2+y^2)=2x\) e \(\partial_y(xy)=x\), então \(\nabla\cdot F=2x+x=3x\). O sinal depende só da abscissa.

**Verificação:** Com \(x=1,-1,0\), obtêm-se \(3,-3,0\) para qualquer \(y\), confirmando a fronteira no eixo \(y\).

**Resposta:** Fontes em \(x>0\), sumidouros em \(x<0\), divergência nula em \(x=0\).

Palavras: divergência 3x fonte sumidouro quadrantes x>0 x<0 exemplo x^2+y^2 xy

## c3-u2a-campo-magnetico | exercicio | Campo magnético de um fio: divergência e rotacional nulos fora do eixo
Páginas: 4
Enunciado:
Campos magnéticos: \(\vec B = \dfrac{\mu_0 I}{2\pi}\,\dfrac{(-y,\ x,\ 0)}{x^2+y^2} = \alpha\,\dfrac{(-y,\ x,\ 0)}{x^2+y^2}\), com \(\alpha\) constante. Mostre que \(\nabla\cdot\vec B = 0\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Derive fora do eixo singular, onde \(s=x^2+y^2>0\).

**Passo 1 — Desenvolvimento da transcrição**

[Desenho: o eixo \(z\) (fio) atravessando planos horizontais, com circunferências em torno do eixo e vetores tangentes a elas; \(a = (0,0,1)\).]
Fora do eixo:
\(\nabla\times\vec B = \vec 0\) para \((x,y)\neq(0,0)\);
\(\nabla\cdot\vec B = 0\) para \((x,y)\neq(0,0)\) → não existe monopolo magnético.
Componentes: \(B_1 = \dfrac{-\alpha y}{x^2+y^2}\), \(B_2 = \dfrac{\alpha x}{x^2+y^2}\), \(B_3 = 0\), \(\alpha = \text{cte}\).
\[\nabla\cdot\vec B = \frac{\partial B_1}{\partial x} + \frac{\partial B_2}{\partial y} + \frac{\partial B_3}{\partial z} = \frac{\partial}{\partial x}\left(\frac{-\alpha y}{x^2+y^2}\right) + \frac{\partial}{\partial y}\left(\frac{\alpha x}{x^2+y^2}\right)\]
\[= -\alpha y\,\frac{\partial}{\partial x}(x^2+y^2)^{-1} + \alpha x\,\frac{\partial}{\partial y}(x^2+y^2)^{-1} = -\alpha y(-1)(x^2+y^2)^{-2}(2x) + \alpha x(-1)(x^2+y^2)^{-2}(2y)\]
\[= \alpha(x^2+y^2)^{-2}\,[2xy - 2xy] = 0\]
Ao largar uma paleta neste campo vetorial, ela irá transladar de forma circular, mas não em relação ao seu próprio eixo (o campo gira em torno do fio, mas é irrotacional fora dele).

**Passo 2 —** Para a divergência, as duas parcelas são \(2\alpha xy/s^2\) e \(-2\alpha xy/s^2\). Para a terceira componente do rotacional, \(B_{2,x}-B_{1,y}=\alpha[(s-2x^2)+(s-2y^2)]/s^2=0\); as outras são nulas porque \(B_3=0\) e não há dependência de \(z\).

**Verificação:** Em uma volta de raio \(R>0\) no plano, \(\oint B\cdot d\vec r=2\pi\alpha\), pois \(B\) tem magnitude \(|\alpha|/R\) e sentido tangencial. O eixo removido é relevante para a circulação global mesmo com rotacional local nulo.

**Resposta:** \(\nabla\cdot B=0\) e \(\nabla\times B=0\) fora do eixo.

Palavras: campo magnético fio corrente mu0 I 2pi -y x x^2+y^2 divergência nula rotacional nulo monopolo magnético paleta

## c3-u2a-linearidade | explicacao | Propriedades: linearidade de gradiente, divergência e rotacional
Páginas: 4
Resolução:
Propriedades — linearidade de operadores (\(a\) e \(b\) escalares constantes):
\[\nabla(af+bg) = a\nabla f + b\nabla g\]
\[\nabla\cdot(a\vec F+b\vec G) = a(\nabla\cdot\vec F) + b(\nabla\cdot\vec G)\]
\[\nabla\times(a\vec F+b\vec G) = a(\nabla\times\vec F) + b(\nabla\times\vec G)\]

**Complemento (passo a passo)**

**Exemplo resolvido.** Para \(F=(x,y)\) e \(G=(x,0)\), \(\nabla\cdot F=2\) e \(\nabla\cdot G=1\). Então \(\nabla\cdot(3F-G)=3\cdot2-1=5\). Conferindo: \(3F-G=(2x,3y)\), cujas derivadas somam \(2+3=5\).

Palavras: linearidade propriedades operadores gradiente divergência rotacional constantes

## c3-u2a-teoremas-2a-ordem | explicacao | Teoremas de 2ª ordem: rot(∇f) = 0 e div(rot F) = 0
Páginas: 5
Resolução:
1 – O rotacional do gradiente é nulo: se \(f\) possui derivadas parciais de 2ª ordem contínuas,
\[\operatorname{rot}\nabla f = \nabla\times(\nabla f) = \vec 0\] (todo campo gradiente é irrotacional).
2 – O divergente do rotacional é nulo: para qualquer campo vetorial \(\vec F\) com derivadas de 2ª ordem contínuas,
\[\operatorname{div}(\nabla\times\vec F) = \nabla\cdot(\nabla\times\vec F) = 0\] (campos rotacionais não possuem fontes/sumidouros).
Se a densidade \(\rho\) é constante, então o campo não está nem se expandindo nem se comprimindo, logo o campo é incompressível (\(\operatorname{Div}\vec F = 0\)) e, como consequência, não existe fonte nem sumidouro.
Ex.: Seja \(f = e^{xy+z^2}\,\operatorname{sen}(xy^2+z^4)\), calcule o \(\operatorname{rot}\nabla f\).
Solução: como \(f\) é contínua (com derivadas de 2ª ordem contínuas) \(\forall (x,y,z)\in\mathbb{R}^3\), então \(\operatorname{rot}\nabla f = \vec 0\).
[Nota da transcrição: a base da exponencial está escrita de forma que parece \(\rho\); pelo contexto é \(e\). O resultado não depende disso.]
Palavras: teoremas de segunda ordem rotacional do gradiente é zero divergente do rotacional é zero irrotacional incompressível Schwarz identidade

## c3-u2a-laplaciano | explicacao | Operador laplaciano, equação de Maxwell e fluxo de calor
Páginas: 5
Resolução:
Operador laplaciano: aparece ao calcular a divergência do campo gradiente de uma função escalar.
\[\operatorname{Div}\nabla f = \nabla\cdot\nabla f = \nabla^2 f = \frac{\partial^2 f}{\partial x^2} + \frac{\partial^2 f}{\partial y^2} + \frac{\partial^2 f}{\partial z^2}\]
Ex.: Equação de Maxwell – Eletromagnetismo:
\(\vec E = \nabla V\) (\(V\): potencial elétrico);
\(\operatorname{Div}\vec E = \nabla\cdot\vec E = \dfrac{\rho}{\varepsilon_0} \to \langle\nabla, \nabla V\rangle = \dfrac{\rho}{\varepsilon_0}\);
\(\nabla^2 V\) = laplaciano do potencial (obs.: não é o vetor gradiente).
\[\therefore\ \nabla^2 V = \frac{\rho}{\varepsilon_0}\]
Fluxo de calor: \(\vec Q = -k\,\nabla T\).
[Nota da transcrição: com a convenção usual \(\vec E = -\nabla V\) (como na página 1), a equação fica \(\nabla^2 V = -\rho/\varepsilon_0\) (equação de Poisson).]

**Complemento (passo a passo)**

**Exemplo resolvido.** Se \(T=x^2+2y^2\), então \(T_{xx}=2\), \(T_{yy}=4\), logo \(\Delta T=6\). Para condutividade constante \(k\), \(Q=-k(2x,4y)\) e \(\nabla\cdot Q=-k(2+4)=-6k\).

Palavras: laplaciano nabla ao quadrado divergência do gradiente Maxwell Poisson potencial elétrico fluxo de calor -k grad T

## c3-u2a-conservativo | explicacao | Campo conservativo, função potencial e o teste ∂Fi/∂xj = ∂Fj/∂xi
Páginas: 5-6
Resolução:
Campo conservativo: um campo \(\vec F:\mathbb{R}^3\to\mathbb{R}^3\) é conservativo se \(\vec F = \nabla f\) (\(f\): função potencial; \(\vec F\): campo potencial).
Teorema: se \(\vec F\) é um campo conservativo, então \(\operatorname{rot}\vec F = \vec 0\).
Prova: \(\operatorname{rot}(\nabla f) = \operatorname{rot}(\operatorname{grad}f) = \vec 0\) — sempre é verdade, porque é uma identidade algébrica para o campo escalar \(f\).
Generalizando: \(F:\mathbb{R}^n\to\mathbb{R}^n\), \((x_1,\dots,x_n)\longmapsto\vec F = (F_1,\dots,F_n)\), \(F_i = F_i(x_1,\dots,x_n)\) \(\forall i = 1,\dots,n\).
Se \(\vec F\) é conservativo, então
\[\frac{\partial F_i}{\partial x_j} = \frac{\partial F_j}{\partial x_i}\quad\forall i\neq j\]
Obs.: \(\operatorname{rot}\vec F = \vec 0\) não necessariamente implica que \(\vec F\) é um campo vetorial conservativo. Para \(\vec F\) ser conservativo, o domínio de \(\vec F\) não pode ser seccionado (particionado), \(\vec F\) deve estar definida em toda a região (domínio), e o domínio deve ser conexo e não pode ter furos (simplesmente conexo).

**Complemento (passo a passo)**

**Exemplo resolvido.** Para \(F=(2xy,x^2)\) em todo \(\mathbb R^2\), \(\partial_y(2xy)=2x=\partial_x(x^2)\). A função \(U=x^2y\) confirma o teste: \(\nabla U=F\). Em domínio com furos, a igualdade de derivadas sozinha pode não ser suficiente.

Palavras: campo conservativo função potencial F = grad f rotacional zero simplesmente conexo domínio sem furos teste das derivadas cruzadas

## c3-u2a-conservativo-yz-xz-xy | exercicio | Verificar que F = (yz, xz, xy) tem rotacional nulo
Páginas: 6
Enunciado:
Ex.: Seja o campo \(\vec F\) conservativo, \(\vec F = (yz,\ xz,\ xy)\). Verifique que \(\operatorname{rot}\vec F = \vec 0\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Mostre que as derivadas cruzadas são iguais e encontre um potencial para conferir.

**Passo 1 — Desenvolvimento da transcrição**

\(\dfrac{\partial F_i}{\partial x_j} = \dfrac{\partial F_j}{\partial x_i} \Rightarrow \dfrac{\partial F_1}{\partial x_2} = \dfrac{\partial F_2}{\partial x_1};\ \dfrac{\partial F_1}{\partial x_3} = \dfrac{\partial F_3}{\partial x_1};\ \dfrac{\partial F_2}{\partial x_3} = \dfrac{\partial F_3}{\partial x_2}\)
\(\dfrac{\partial F_1}{\partial y} = \dfrac{\partial F_2}{\partial x} \Rightarrow \dfrac{\partial(yz)}{\partial y} = \dfrac{\partial(xz)}{\partial x} \Rightarrow z = z\)
\(\dfrac{\partial F_1}{\partial z} = \dfrac{\partial F_3}{\partial x} \Rightarrow \dfrac{\partial(yz)}{\partial z} = \dfrac{\partial(xy)}{\partial x} \Rightarrow y = y\)
\(\dfrac{\partial F_2}{\partial z} = \dfrac{\partial F_3}{\partial y} \Rightarrow \dfrac{\partial(xz)}{\partial z} = \dfrac{\partial(xy)}{\partial y} \Rightarrow x = x\)
\(\therefore\) Logo, como \(\dfrac{\partial F_i}{\partial x_j} = \dfrac{\partial F_j}{\partial x_i}\), o campo \(\vec F\) é conservativo (e \(\operatorname{rot}\vec F = \vec 0\)). (Uma função potencial é \(f = xyz\).)

**Passo 2 —** Integrar \(U_x=yz\) dá \(U=xyz+g(y,z)\). Como \(U_y=xz+g_y=xz\) e \(U_z=xy+g_z=xy\), \(g\) é constante.

**Verificação:** Derivar \(xyz\) dá as três componentes, e o rotacional de um gradiente suave é zero.

**Resposta:** O campo é conservativo, com \(U=xyz+C\).

Palavras: campo conservativo yz xz xy derivadas cruzadas rotacional nulo verificar exemplo xyz

## c3-u2a-conservativo-ex2 | exercicio | F = (z + y, x + z, y + x) é conservativo?
Páginas: 6
Enunciado:
Ex. 2: Seja \(\vec F = (z+y;\ x+z;\ y+x)\). \(\vec F\) é um campo conservativo?
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Verifique o rotacional e encontre uma função cujo gradiente seja o campo.

**Passo 1 — Desenvolvimento da transcrição**

\(\operatorname{Dom}(\vec F) = \mathbb{R}^3\) → é conexo e simplesmente conexo.
\(\operatorname{rot}\vec F = \nabla\times\vec F = \vec 0\).
\(\therefore\ \vec F\) é um campo conservativo! \(\vec F = \nabla f\) (\(f\): função potencial). (Uma função potencial é \(f = xy+yz+xz\).)

**Passo 2 —** Integre \(z+y\) em \(x\): \(U=xz+xy+g(y,z)\). Da condição \(U_y=x+z\) vem \(g_y=z\), ou \(g=yz+h(z)\). De \(U_z=y+x\), segue \(h'=0\).

**Verificação:** As três diferenças do rotacional são \(1-1=0\), e \(U\) é definido em todo \(\mathbb R^3\).

**Resposta:** Sim. O potencial é \(U=xy+yz+xz+C\).

Palavras: conservativo z+y x+z y+x domínio R3 simplesmente conexo rotacional nulo função potencial xy+yz+xz

## c3-u2a-funcao-potencial-metodo | explicacao | Como encontrar a função potencial (método em 3 passos)
Páginas: 6
Resolução:
Como encontrar \(f\) (função potencial)? Só dá para determinar a função potencial caso o campo seja conservativo.
\(\vec F = (P(x,y),\ Q(x,y)) = \left(\dfrac{\partial f}{\partial x}, \dfrac{\partial f}{\partial y}\right)\)
1º passo: integramos \(P(x,y)\) em relação a \(x\):
\[P = \frac{\partial f}{\partial x} \Rightarrow \int P\,dx = \int\frac{\partial f}{\partial x}\,dx = f(x,y) \Rightarrow f(x,y) = \int P(x,y)\,dx + g(y)\]
A "constante" de integração é uma função \(g(y)\) que depende apenas de \(y\).
2º passo: derivamos a expressão acima em relação a \(y\) e igualamos à 2ª componente \(Q(x,y)\):
\[Q(x,y) = \frac{\partial f}{\partial y} = \frac{\partial}{\partial y}\left[\int P(x,y)\,dx\right] + g'(y) = Q(x,y)\]
3º passo: isolamos \(g'(y)\), integramos em relação a \(y\) para obter \(g(y)\) e montamos a função potencial final \(f(x,y) + C\).

**Complemento (passo a passo)**

**Exemplo resolvido.** Para \(F=(y,x+2y)\), integre \(U_x=y\) em \(x\): \(U=xy+g(y)\). Compare \(U_y=x+g'(y)=x+2y\), logo \(g'=2y\) e \(U=xy+y^2+C\). Diferenciar nas duas variáveis recupera \(F\).

Palavras: função potencial como encontrar método passos integrar P em x g(y) derivar em y igualar a Q campo conservativo

## c3-u2a-potencial-2xy1 | exercicio | Função potencial de F = (2xy + 1, x² + 3y²)
Páginas: 7
Enunciado:
Ex.: \(\vec F(x,y) = (2xy+1,\ x^2+3y^2)\) é conservativo? Se sim, qual a sua função potencial?
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Integre a primeira componente e ajuste a função de \(y\) para recuperar a segunda.

**Passo 1 — Desenvolvimento da transcrição**

É: \(\operatorname{rot}\vec F = \vec 0\) e \(\operatorname{Dom}(\vec F) = \mathbb{R}^2\).
Solução: como \(\vec F(x,y)\) é um campo conservativo, podemos calcular a sua função potencial:
\(\therefore\ \vec F = (F_1, F_2) = \left(\dfrac{\partial f}{\partial x}, \dfrac{\partial f}{\partial y}\right)\)
\(F_1\): \(2xy+1 = \dfrac{\partial f}{\partial x} \Rightarrow \displaystyle\int(2xy+1)\,dx = \int\partial f \Rightarrow g(y) + \frac{2x^2}{2}y + x = f(x,y) \Rightarrow f(x,y) = g(y) + x^2y + x\)
\(F_2\): \(x^2+3y^2 = \dfrac{\partial}{\partial y}\left(g(y) + x^2y + x\right) \Rightarrow x^2+3y^2 = \dfrac{dg}{dy} + x^2\)
\(\therefore\ \dfrac{dg}{dy} = 3y^2 \Rightarrow \displaystyle\int dg = \int 3y^2\,dy \Rightarrow g(y) = \frac{3y^3}{3} + c = y^3 + c\) (em \(f\)):
\[f(x,y) = x^2y + x + y^3 + c\]

**Passo 2 —** \(U_x=2xy+1\) dá \(U=x^2y+x+g(y)\). Então \(U_y=x^2+g'(y)\), que deve valer \(x^2+3y^2\). Assim \(g'=3y^2\) e \(g=y^3+C\).

**Verificação:** As derivadas de \(x^2y+x+y^3\) reproduzem \(2xy+1\) e \(x^2+3y^2\).

**Resposta:** \(U=x^2y+x+y^3+C\).

Palavras: função potencial 2xy+1 x^2+3y^2 conservativo exemplo resolvido x^2y + x + y^3

## c3-u2a-integral-linha-escalar | explicacao | Integral de linha de uma função escalar e massa de um arame
Páginas: 7
Resolução:
Integração de linha de uma função escalar (ex.: integral de linha para calcular o comprimento de arco de uma curva espacial).
[Desenho: curva \(\gamma(x,y,z)\) no espaço dividida em pedaços \(\Delta s\), com o valor \(f(r_i)\) em cada pedaço.]
\[\lim_{n\to\infty}\sum_{i=1}^{n} f(r_i)\,\Delta s = \int_a^b f(r)\,ds = \int_a^b f(\vec r(t))\,v(t)\,dt\]
em que \(v(t) = \|\vec r\,'(t)\|\).
Ex.: calcular a massa de um arame [desenho: arame em forma de hélice, com elemento \(dm\)]:
\[\rho(x,y,z) = \frac{dm}{ds} \to M = \int\rho(\vec r(t))\,ds,\quad ds = v(t)\,dt\]

**Complemento (passo a passo)**

**Exemplo resolvido.** Um arame segue \(r(t)=(3t,4t)\), \(0\le t\le1\), com densidade \(\rho=1+x\). A velocidade vale \(5\), e a densidade na curva é \(1+3t\). A massa é \(5\int_0^1(1+3t)\,dt=5(1+3/2)=25/2\).

Palavras: integral de linha escalar comprimento de arco ds = |r'(t)| dt massa de um arame densidade linear soma de Riemann primeiro tipo

## c3-u2a-parede-lateral | explicacao | Área de uma parede lateral sobre uma curva
Páginas: 8
Resolução:
Cálculo da área de uma parede lateral sobre uma curva \(\gamma\):
[Desenho: parede vertical sobre a curva \(\gamma\) no plano \(xy\); \(dA\) é o elemento diferencial de área da parede lateral e \(ds\) o elemento diferencial de comprimento de arco.]
\(\vec r:\mathbb{R}\to\mathbb{R}^2\), \(t\longmapsto\vec r(t) = (x(t), y(t))\).
\[\int dA = \int ds\cdot h(x,y) \qquad A_{\text{total parede lateral}} = \int_\gamma h(x,y)\,ds\]

**Complemento (passo a passo)**

**Exemplo resolvido.** Sobre a base \(r(t)=(t,0)\), \(0\le t\le2\), uma parede tem altura \(h=t+1\). Como \(ds=dt\), a área vale \([t^2/2+t]_0^2=4\). O trapézio de lados verticais \(1\) e \(3\) separados por \(2\) confirma.

Palavras: área de parede lateral cerca integral de linha altura h(x,y) ds curva base

## c3-u2a-parede-parabola | exercicio | Área da parede vertical sobre a parábola y = 4 − x² com altura 8|x|
Páginas: 8-9
Enunciado:
Considere uma parábola \(\mathcal P: y = 4-x^2\) localizada no plano \(Oxy\). Por cima desta, uma parede vertical é construída, tal que sua altura seja uma função de duas variáveis, \(h(x,y) = 8|x|\), \(\forall(x,y)\in\mathcal P\). Determine a área total da parede vertical no intervalo \(-2\le x\le 2\). Entende-se que a base da parede vertical é a parábola.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Calcule a área por uma integral escalar ao longo da parábola, multiplicando o comprimento da base pela altura local.

**Passo 1 — Desenvolvimento da transcrição**

[Desenho: a parábola de \((-2,0)\) a \((2,0)\) com vértice em \((0,4)\), e a parede sobre ela, mais alta nas pontas.]
\(h(x,y) = 8|x|\), logo: \(h(2,0) = 8|2| = 16\), \(h(-2,0) = 8|-2| = 16\), \(h(0,4) = 8|0| = 0\).
\[A_{\text{p. lateral}} = \int_A^C ds\,h(x,y) = \int_A^C ds\cdot 8|x|,\quad ds = \sqrt{dx^2+dy^2}\]
mas, para calcularmos isso, precisamos parametrizar a curva.
Parametrizando (\(y = 4-x^2\), a base): \(x = t \to dx = dt\); \(y = 4-t^2 \to dy = -2t\,dt\).
\[\therefore\ ds = \sqrt{dx^2+dy^2} = \sqrt{dt^2+4t^2dt^2} = \sqrt{1+4t^2}\,dt\]
\[A_{\text{p. lateral}} = \int_A^C \sqrt{1+4t^2}\,dt\cdot 8|t|\]
Pela simetria da parede lateral em relação ao eixo \(y\), basta calcular a área de uma das paredes: entre \(B\) e \(C\), \(x = t\ge 0\):
\[= 2\int_0^2\sqrt{1+4t^2}\cdot 8t\,dt = 2\int u^{1/2}\,du = 2\left[\frac{u^{3/2}}{3/2}\right],\quad u = 1+4t^2,\ du = 8t\,dt\]
\[= \frac{2}{3/2}\left[(1+4t^2)^{3/2}\right]_0^2 = \frac{4}{3}\left[(1+16)^{3/2} - (1+0)^{3/2}\right] = \frac{4}{3}\left[17^{3/2} - 1\right]\]
(\(\approx 92{,}12\)).
[Nota da transcrição: o valor exato \(\frac43(17^{3/2}-1)\) é aproximadamente \(92{,}12373\), conferido por integração numérica; a aproximação anterior era \(92{,}10\).]
[Nota da transcrição: no manuscrito aparece "\(\int u^{1/2}\,dt\)"; o correto é \(du\). O resultado está certo.]

**Passo 2 —** A simetria dá \(A=16\int_0^2 t\sqrt{1+4t^2}\,dt\). Com \(u=1+4t^2\), \(du=8t\,dt\), e os limites são \(1,17\). Assim \(A=2[2u^{3/2}/3]_1^{17}\).

**Verificação:** Uma quadratura da integral original dá \(92{,}12373\), confirmando o resultado exato e o arredondamento para duas casas.

**Resposta:** \(A=\frac43(17^{3/2}-1)\approx92{,}12\).

Palavras: parede vertical parábola 4-x^2 altura 8|x| área lateral integral de linha simetria 17^(3/2)

## c3-u2a-integral-linha-vetorial | explicacao | Integral de linha de um campo vetorial (2º tipo)
Páginas: 9
Resolução:
\[\int\vec F\cdot d\vec r = \lim_{n\to\infty}\sum_{i=1}^n\langle\vec F(x_i,y_i,z_i), \Delta\vec r\rangle\]
Obs.: \(d\vec r(t) = \dfrac{d\vec r}{dt}\,dt \equiv (dx, dy, dz)\) (diferencial), em que \(\dfrac{d\vec r}{dt} = \vec v(t)\) (vetor posição derivado: velocidade).
\[\therefore\ \int\vec F\cdot d\vec r = \int\vec F\cdot\vec v(t)\,dt = \int\langle\vec F, \vec v(t)\rangle\,dt = \int\langle\vec F(P,Q,R), (dx,dy,dz)\rangle\]
\(\to d\vec r(t) = (dx, dy, dz) \equiv \vec v(t)\,dt\).

**Complemento (passo a passo)**

**Exemplo resolvido.** Para \(F=(y,x)\) e \(r(t)=(t,2t)\) com \(0\le t\le1\), \(F(r)=(2t,t)\) e \(r'=(1,2)\). O produto dá \(4t\), e o trabalho é \([2t^2]_0^1=2\). Ao inverter os extremos, ele passa a \(-2\).

Palavras: integral de linha campo vetorial segundo tipo F dr trabalho circulação produto escalar velocidade parametrização P dx + Q dy + R dz

## c3-u2a-ex-6-18-helice | exercicio | Exercício 6.18 (5): ∫ yz dx + xz dy + xy dz na hélice
Páginas: 9
Enunciado:
Exercício 6.18. Calcule as seguintes integrais de linha de segundo tipo: 5. \(\displaystyle\int_\Gamma yz\,dx + xz\,dy + xy\,dz\), onde \(\Gamma\) é a hélice \(x = a\cos t\), \(y = a\operatorname{sen}t\), \(z = kt\), \((0\le t\le 2\pi)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Siga a parametrização da hélice e use \(d(xyz)\) como conferência do trabalho.

**Passo 1 — Desenvolvimento da transcrição**

\(\vec F = (yz,\ xz,\ xy)\), \(d\vec r = (dx,dy,dz) = (-a\operatorname{sen}t,\ a\cos t,\ k)\,dt\).
\[\int_\gamma\langle\vec F, d\vec r\rangle = \int\langle(a\operatorname{sen}t\cdot kt,\ a\cos t\cdot kt,\ a\cos t\cdot a\operatorname{sen}t), (-a\operatorname{sen}t,\ a\cos t,\ k)\rangle\,dt\]
\[= \int_0^{2\pi}\left(-a^2kt\operatorname{sen}^2t + a^2kt\cos^2t + a^2k\cos t\operatorname{sen}t\right)dt = \int_0^{2\pi}a^2k\left(-t\operatorname{sen}^2t + t\cos^2t + \cos t\operatorname{sen}t\right)dt\]
Usando \(\cos^2t - \operatorname{sen}^2t = \cos(2t)\) e \(\operatorname{sen}t\cos t = \dfrac{\operatorname{sen}(2t)}{2}\):
\[= a^2k\int_0^{2\pi}\left(t\cos(2t) + \frac{\operatorname{sen}(2t)}{2}\right)dt = a^2k\,[I_1 + I_2] = 0\]
pois \(I_1 = \int_0^{2\pi}t\cos(2t)\,dt = \left[\frac{t\operatorname{sen}(2t)}{2} + \frac{\cos(2t)}{4}\right]_0^{2\pi} = 0\) e \(I_2 = \int_0^{2\pi}\frac{\operatorname{sen}(2t)}{2}\,dt = 0\).
Conferência: \(\vec F = \nabla(xyz)\) é conservativo, e a hélice começa em \((a,0,0)\) e termina em \((a,0,2\pi k)\); como \(xyz = 0\) nos dois pontos, a integral vale \(0\).
[Nota da transcrição: o manuscrito escreve a última linha como \(a^2k[-\pi^2+\pi^2+0] = 0\); o cálculo de \(I_1\) por partes está acima.]

**Passo 2 —** Ao parametrizar \(xyz=a^2kt\cos t\sin t\), sua derivada é \(a^2k[\cos t\sin t+t(\cos^2t-\sin^2t)]\). Essa é a soma dos três termos \(yz\,x'+xz\,y'+xy\,z'\).

**Verificação:** Nos extremos \(0,2\pi\), o seno vale zero. O potencial tem o mesmo valor apesar de a hélice não ser fechada.

**Resposta:** A integral de linha vale \(0\).

Palavras: exercício 6.18 hélice a cos t a sen t kt yz dx + xz dy + xy dz integral de linha segundo tipo resultado zero conservativo xyz

## c3-u2a-ex-6-36-trabalho-helice | exercicio | Exemplo 6.36: trabalho de F = x i − 2xy²z j + xz k ao longo da hélice
Páginas: 10-11
Enunciado:
Exemplo 6.36. A força \(\vec F(x,y,z) = x\,\vec\imath - 2xy^2z\,\vec\jmath + xz\,\vec k\) desloca uma partícula de um ponto \(M(2,0,0)\) até o ponto \(N(0,2,\frac{3\pi}{2})\), ao longo da hélice circular \(x(t) = 2\cos t\), \(y(t) = 2\operatorname{sen}t\), \(z = 3t\), \(t\ge 0\). Calcule o trabalho realizado por esta força.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Substitua a força na hélice e integre o produto com sua velocidade, sem normalizar o vetor tangente.

**Passo 1 — Desenvolvimento da transcrição**

\[W_\gamma^F = \int_A^B\langle\vec F, \vec v\rangle\,dt\] (trabalho mecânico), \(\vec F = (x,\ -2xy^2z,\ xz)\), \(A = (2,0,0)\) e \(B = (0,2,\frac{3\pi}{2})\).
\(\gamma\): \(x = 2\cos t\), \(y = 2\operatorname{sen}t\), \(z = 3t\).
Vamos descobrir os intervalos:
\(t = t_0 \to \vec r(t_0) = (2\cos t_0,\ 2\operatorname{sen}t_0,\ 3t_0) \equiv (2,0,0) \to t_0 = 0\).
\(t = t_1 \to \vec r(t_1)\): \(2\cos t_1 = 0 \Rightarrow 2\cos(\frac{\pi}{2}) = 0\) ✓; \(2\operatorname{sen}t_1 = 2 \Rightarrow 2\operatorname{sen}(\frac{\pi}{2}) = 2\) ✓; \(3t_1 = \frac{3\pi}{2} \Rightarrow t_1 = \frac{\pi}{2}\) ✓.
\[W_\gamma^F = \int_0^{\pi/2}\langle(x,\ -2xy^2z,\ xz), (-2\operatorname{sen}t,\ 2\cos t,\ 3)\rangle\,dt\]
\[= \int_0^{\pi/2}\langle(2\cos t,\ -2\cdot2\cos t\cdot4\operatorname{sen}^2t\cdot3t,\ 2\cos t\cdot3t), (-2\operatorname{sen}t,\ 2\cos t,\ 3)\rangle\,dt\]
\[= \int_0^{\pi/2}\left(-4\operatorname{sen}t\cos t - 96t\cos^2t\operatorname{sen}^2t + 18t\cos t\right)dt\]
com \(-4\operatorname{sen}t\cos t = -2\operatorname{sen}(2t)\) e \(96t\cos^2t\operatorname{sen}^2t = 24t\,(2\cos t\operatorname{sen}t)^2 = 24t\operatorname{sen}^2(2t)\):
\[= -\underbrace{\int_0^{\pi/2}2\operatorname{sen}(2t)\,dt}_{I_1} - \underbrace{\int_0^{\pi/2}24t\operatorname{sen}^2(2t)\,dt}_{I_2} + \underbrace{\int_0^{\pi/2}18t\cos t\,dt}_{I_3}\]
\(I = -I_1 - I_2 + I_3\). Agora, depois de separarmos as integrais, calculamos individualmente:
\(I_1\) (\(u = 2t\), \(du = 2\,dt\)): \(I_1 = 2\int_0^{\pi/2}\operatorname{sen}(2t)\,dt = -\cos(2t)\Big|_0^{\pi/2} = -(\cos\pi - \cos 0) = -(-1-1) = 2\).
\(I_2 = 24\int_0^{\pi/2}t\operatorname{sen}^2(2t)\,dt\). Fazendo integração por partes: \(u = t\), \(dv = \operatorname{sen}^2(2t)\,dt\), \(v = \int\operatorname{sen}^2(2t)\,dt = \int\frac{1-\cos(4t)}{2}\,dt = \frac{1}{2}\left(t - \frac{\operatorname{sen}(4t)}{4}\right) = \frac{t}{2} - \frac{\operatorname{sen}(4t)}{8}\).
\[\int t\operatorname{sen}^2(2t)\,dt = t\left(\frac{t}{2} - \frac{\operatorname{sen}(4t)}{8}\right) - \int\left(\frac{t}{2} - \frac{\operatorname{sen}(4t)}{8}\right)dt = \frac{t^2}{2} - \frac{t\operatorname{sen}(4t)}{8} - \frac{t^2}{4} - \frac{\cos(4t)}{32}\]
\[= \left[\frac{t^2}{4} - \frac{t\operatorname{sen}(4t)}{8} - \frac{\cos(4t)}{32}\right]_0^{\pi/2} = \left(\frac{\pi^2}{16} - 0 - \frac{1}{32}\right) - \left(0 - 0 - \frac{1}{32}\right) = \frac{\pi^2}{16}\]
\(\to I_2 = 24\cdot\dfrac{\pi^2}{16} = \dfrac{3\pi^2}{2}\).
\(I_3 = 18\int_0^{\pi/2}t\cos t\,dt\), por partes com \(u = t\), \(du = dt\), \(dv = \cos t\,dt\), \(v = \operatorname{sen}t\):
\[\int_0^{\pi/2}t\cos t\,dt = \left[t\operatorname{sen}t\right]_0^{\pi/2} - \int_0^{\pi/2}\operatorname{sen}t\,dt = \frac{\pi}{2} + \left(\cos\frac{\pi}{2} - \cos 0\right) = \frac{\pi}{2} - 1\]
\(I_3 = 18\left(\frac{\pi}{2} - 1\right) = 9\pi - 18\).
\[I = -I_1 - I_2 + I_3 = -2 - \frac{3\pi^2}{2} + 9\pi - 18 = -\frac{3\pi^2}{2} - 20 + 9\pi\]
(\(\approx -6{,}53\)). Bateu com a resposta do gabarito.
[Nota da transcrição: no manuscrito, \(\vec r(t_0)\) aparece com "\(3\operatorname{sen}t_0\)" na 2ª coordenada; o correto é \(2\operatorname{sen}t_0\), como na parametrização.]

**Passo 2 —** O componente vertical dá \(18t\cos t\). No termo misto, \(96\sin^2t\cos^2t=24\sin^2(2t)\). A função \(\sin^2(2t)\) é simétrica em torno de \(t=\pi/4\), de modo que \(\int_0^{\pi/2}t\sin^2(2t)\,dt=(\pi/4)(\pi/4)=\pi^2/16\).

**Verificação:** As contribuições são \(-2\), \(-3\pi^2/2\) e \(9\pi-18\), cuja soma dá cerca de \(-6{,}53\).

**Resposta:** \(W=9\pi-20-3\pi^2/2\).

Palavras: exemplo 6.36 trabalho força hélice circular 2cos t 2sen t 3t M(2,0,0) N(0,2,3pi/2) integração por partes sen^2(2t) -3pi^2/2 - 20 + 9pi

## c3-u2a-problema-t-t-t2 | exercicio | Integral de linha de F = (x, x + y, x²) sobre r(t) = (t, t, t²), t ∈ [1, 4] (dois métodos)
Páginas: 12
Enunciado:
Problema. Dado o campo vetorial \(\vec F(x,y,z) = (x,\ x+y,\ x^2)\) e a curva \(\gamma\) parametrizada pela função vetorial \(\vec r(t) = (t,\ t,\ t^2)\), determine a integral de linha do campo vetorial \(\vec F\) ao longo da curva \(\gamma\) no intervalo \(t\in[1,4]\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Faça a integral diretamente na curva e confira o produto escalar calculando cada parcela da forma diferencial \(P\,dx+Q\,dy+R\,dz\).

**Passo 1 — Desenvolvimento da transcrição**

\(\vec F = (x,\ x+y,\ x^2)\), \(\gamma: \vec\gamma(t) = (t,t,t^2)\) e \(1\le t\le 4\).
1º método: \(I = \int\langle\vec F, d\vec r\rangle = \int\vec F\cdot d\vec r\); \(d\vec r = \dfrac{d\vec r}{dt}\,dt = \vec v(t)\,dt\), \(\dfrac{d\vec r}{dt} = (1,1,2t)\).
\(x = t,\ y = t,\ z = t^2 \Rightarrow \vec F(\vec r(t)) = (t,\ t+t,\ t^2) = (t,\ 2t,\ t^2)\).
\[I = \int_\gamma\langle(t,2t,t^2), (1,1,2t)\rangle\,dt = \int_1^4(t + 2t + 2t^3)\,dt = \left[\frac{3t^2}{2} + \frac{2t^4}{4}\right]_1^4 = 150\]
2º método: \(\int\vec F\cdot d\vec r = \int\langle(P,Q,R), (dx,dy,dz)\rangle = \int P\,dx + Q\,dy + R\,dz = \int\left(x\,dx + (x+y)\,dy + x^2\,dz\right)\), com \(P = x\), \(Q = x+y\), \(R = x^2\).
Na curva: \(x = t \to dx = dt\); \(y = t \to dy = dt\); \(z = t^2 \to dz = 2t\,dt\).
\[\int\vec F\cdot d\vec r = \int_1^4\left(t\,dt + 2t\,dt + t^2\cdot 2t\,dt\right) = 150\]

**Passo 2 —** Na curva, \(F(r(t))=(t,2t,t^2)\) e \(r'=(1,1,2t)\); o produto é \(3t+2t^3\), cuja primitiva é \(3t^2/2+t^4/2\).

**Verificação:** Entre \(1\) e \(4\), a parte \(3t\) fornece \(45/2\) e a parte \(2t^3\) fornece \(255/2\), somando \(150\).

**Resposta:** O trabalho é \(150\).

Palavras: integral de linha campo vetorial (x, x+y, x^2) curva (t,t,t^2) intervalo 1 a 4 resultado 150 dois métodos P dx + Q dy + R dz

## c3-u2a-propriedades-linha | explicacao | Propriedades das integrais de linha: linearidade, aditividade e inversão de orientação
Páginas: 12
Resolução:
1) Linearidade.
Campos escalares: \(\displaystyle\int_\gamma(\alpha f + \beta g)\,ds = \alpha\int_\gamma f\,ds + \beta\int_\gamma g\,ds\).
Campos vetoriais: \(\displaystyle\int_\gamma(\alpha\vec F + \beta\vec G)\cdot d\vec r = \alpha\int_\gamma\vec F\cdot d\vec r + \beta\int_\gamma\vec G\cdot d\vec r\).
2) Aditividade (\(\gamma = \gamma_1\cup\gamma_2\)).
Campos escalares: \(\displaystyle\int_\gamma f\,ds = \int_{\gamma_1}f\,ds + \int_{\gamma_2}f\,ds\).
Campos vetoriais: \(\displaystyle\int_\gamma\vec F\cdot d\vec r = \int_{\gamma_1}\vec F\cdot d\vec r + \int_{\gamma_2}\vec F\cdot d\vec r\).
3) Inversão de orientação.
Campos escalares (independe da orientação): \(\displaystyle\int_{-\gamma}f\,ds = \int_\gamma f\,ds\).
Campos vetoriais (inverte o sinal): \(\displaystyle\int_{-\gamma}\vec F\cdot d\vec r = -\int_\gamma\vec F\cdot d\vec r\).
[Nota da transcrição: no manuscrito as constantes aparecem como \(\gamma\) e \(\beta\); aqui foram escritas \(\alpha\) e \(\beta\) para não confundir com a curva \(\gamma\).]

**Complemento (passo a passo)**

**Exemplo resolvido.** No segmento de \(x=0\) a \(x=2\) no eixo \(x\), o trabalho de \(F=(1,0)\) é \(\int_0^2 dx=2\). Se inverter o percurso, \(\int_2^0 dx=-2\). Já a integral escalar de \(1\,ds\) permanece igual ao comprimento \(2\) nos dois sentidos.

Palavras: propriedades integral de linha linearidade aditividade inversão de orientação sentido contrário troca sinal -gamma escalar vetorial

## c3-u2a-teorema-fundamental-linha | explicacao | Teorema: integral de linha de campo conservativo só depende dos extremos; circulação nula
Páginas: 13
Resolução:
Teorema: se \(\vec F\) é um campo conservativo (estritamente necessário) e contínuo, então, com \(\varphi\) função escalar (potencial) tal que \(\vec F = \nabla\varphi\):
\[\int_A^B\langle\vec F, d\vec r\rangle = \int_A^B\langle\nabla\varphi, d\vec r\rangle = \int_A^B\left\langle\left(\frac{\partial\varphi}{\partial x}, \frac{\partial\varphi}{\partial y}, \frac{\partial\varphi}{\partial z}\right), (dx,dy,dz)\right\rangle = \int_A^B\left(\frac{\partial\varphi}{\partial x}dx + \frac{\partial\varphi}{\partial y}dy + \frac{\partial\varphi}{\partial z}dz\right)\]
(o integrando é a diferencial total de \(\varphi\))
\[= \int_A^B\nabla\varphi\cdot d\vec r = \varphi(\vec r_B) - \varphi(\vec r_A) \Rightarrow \int_{A,\gamma_1}^B\langle\vec F, d\vec r\rangle = \int_{A,\gamma_2}^B\langle\vec F, d\vec r\rangle\]
(\(\varphi\): função potencial do campo vetorial; a integral não depende do caminho.)
Consequência: circulação nula em circuitos fechados. Se a trajetória inicia e termina no mesmo ponto (\(\vec r_A = \vec r_B\)) e o campo for conservativo, então
\[\oint\vec F\cdot d\vec r = 0\]

**Complemento (passo a passo)**

**Exemplo resolvido.** Para \(F=\nabla(x^2+y^2)\), de \((1,0)\) até \((2,1)\) a integral é \((2^2+1^2)-(1^2+0^2)=4\), por qualquer caminho regular por partes. Se o caminho retornar a \((1,0)\), a volta dá \(-4\) e o circuito dá zero.

Palavras: teorema fundamental integral de linha independência do caminho campo conservativo função potencial phi(B) - phi(A) circulação nula curva fechada diferencial total

## c3-u2a-cubo-arestas | exercicio | Integral de linha de F = (z + y, x + z, x + y) pelas arestas de um cubo
Páginas: 13
Enunciado:
Exemplo. Determine a integral de linha do campo vetorial \(\vec F(x,y,z) = (z+y,\ x+z,\ x+y)\) ao longo do caminho formado pelas arestas \(OA\cup AB\cup BC\) de um cubo de lado \(a\), onde os vértices são dados por \(O = (0,0,0)\), \(A = (a,0,0)\), \(B = (0,a,0)\) e \(C = (a,a,a)\); \(a\) é real.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use o potencial da soma dos produtos \(xy,yz,zx\) para evitar calcular todas as arestas.

**Passo 1 — Desenvolvimento da transcrição**

\(I = \int\langle\vec F, d\vec r\rangle\). [Desenho: cubo com os vértices \(O\), \(A\), \(B\), \(C\) e os trechos \(\gamma_1\), \(\gamma_2\), \(\gamma_3\).]
\(\operatorname{Dom}(\vec F) = \mathbb{R}^3\) (espaço simplesmente conexo).
\(\operatorname{rot}\vec F = \nabla\times\vec F = \vec 0\): \(\dfrac{\partial F_1}{\partial y} = \dfrac{\partial F_2}{\partial x}\ (1 = 1)\); \(\dfrac{\partial F_1}{\partial z} = \dfrac{\partial F_3}{\partial x}\ (1 = 1)\); \(\dfrac{\partial F_2}{\partial z} = \dfrac{\partial F_3}{\partial y}\ (1 = 1)\).
\(\therefore\ \vec F\) é um campo conservativo.
1º método: achar \(\varphi(x,y,z)\) com \(\nabla\varphi = \vec F\).
\[I = \int_{O\to A\to B\to C}\langle\vec F, d\vec r\rangle = \varphi(C) - \varphi(O)\]
(\(O\) é a letra O, a origem.) Função potencial de \(\vec F\): \(\varphi(x,y,z) = xy + yz + zx + c\).
\[I = \varphi(C) - \varphi(O) = (3a^2 + c) - (0 + c) = 3a^2\]

**Passo 2 —** \(U_x=y+z\), \(U_y=x+z\), \(U_z=x+y\). A integral toma o valor de \(U\) no extremo final menos o do inicial. Na origem \(U=C\), e no extremo \((a,a,a)\), \(U=3a^2+C\).

**Verificação:** No caminho pelas arestas \((0,0,0)\to(a,0,0)\to(a,a,0)\to(a,a,a)\), as contribuições são \(0,a^2,2a^2\), dando o mesmo valor.

**Resposta:** \(I=3a^2\).

Palavras: cubo arestas OA AB BC lado a campo conservativo z+y x+z x+y função potencial xy+yz+zx resultado 3a^2 independência do caminho

## c3-u2a-green | explicacao | Teorema de Green e área por integral de linha
Páginas: 14
Resolução:
Teorema de Green: seja \(D\subset\mathbb{R}^2\) conjunto fechado e limitado, cuja fronteira \(\partial D\) consta de pedaços suaves, e um campo vetorial \(\vec F = (P,Q)\) com derivadas parciais de 1ª ordem contínuas. Então
\[\oint_{\gamma^+}(P\,dx + Q\,dy) = \iint_D\left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dA\]
(lado esquerdo: na borda; lado direito: dentro). \(\gamma^+\): fronteira percorrida no sentido anti-horário (positivo).
Ex.: \(P = -y\) e \(Q = x\). Substituindo:
\[\oint(-y\,dx + x\,dy) = \iint_D\left(\frac{\partial(x)}{\partial x} - \frac{\partial(-y)}{\partial y}\right)dA = \iint_D(1-(-1))\,dA = \iint_D 2\,dA\]
\[\frac{1}{2}\oint(-y\,dx + x\,dy) = \iint_D dA \Rightarrow A(D) = \frac{1}{2}\oint(-y\,dx + x\,dy)\]

**Complemento (passo a passo)**

**Exemplo resolvido.** No retângulo \(0\le x\le2,\ 0\le y\le1\), use \(P=-y, Q=0\). Na borda anti-horária, os lados verticais têm \(dx=0\), a base tem \(y=0\), e o topo vai de \(x=2\) a \(0\) com \(y=1\). A integral \(-\int_2^0dx=2\) é a área do retângulo.

Palavras: teorema de Green circulação fronteira anti-horário dQ/dx - dP/dy área por integral de linha -y dx + x dy região fechada limitada

## c3-u2a-green-disco | exercicio | Verificar o teorema de Green para F = (−x²y, y²x) no disco de raio a
Páginas: 14-15
Enunciado:
Ex.: Verifique a validade da equação de Green no caso \(\vec F = (-x^2y,\ y^2x)\) (\(P = -x^2y\), \(Q = y^2x\)), onde \(D\) é um disco de raio \(a\) centrado na origem de coordenadas (\(x^2+y^2 = a^2\)).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Compare a integral orientada no círculo com a integral de \(Q_x-P_y\) no disco.

**Passo 1 — Desenvolvimento da transcrição**

\(\partial D: \{(x,y)\in\mathbb{R}^2 : x^2+y^2 = a^2\}\).
1º método (integral dupla): \(I = \iint_D\left(\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}\right)dA\), com \(\dfrac{\partial Q}{\partial x} = \dfrac{\partial(y^2x)}{\partial x} = y^2\) e \(\dfrac{\partial P}{\partial y} = \dfrac{\partial(-x^2y)}{\partial y} = -x^2\).
\[I = \iint_D(y^2 - (-x^2))\,dA = \iint_D(y^2+x^2)\,dx\,dy\]
Podemos utilizar coordenadas polares:
\[I = \int_0^{2\pi}\int_0^a r^2\cdot r\,dr\,d\theta = \int_0^{2\pi}1\,d\theta\int_0^a r^3\,dr = \theta\Big|_0^{2\pi}\cdot\frac{r^4}{4}\Big|_0^a = 2\pi\cdot\frac{a^4}{4} = \frac{\pi a^4}{2}\]
2º método (integral de linha): \(\oint_{\gamma^+}(P\,dx + Q\,dy)\), \(\gamma: x^2+y^2 = a^2\).
Fazer parametrização: \(x = a\cos t\), \(y = a\operatorname{sen}t\). No manuscrito: "mas percebemos que essa parametrização é horária, já que \(\vec r(0) = (0,a)\), \(\vec r(\frac{\pi}{2}) = (a,0)\)" [desenho: círculo com \(t=0\) no topo e \(t=\frac{\pi}{2}\) à direita].
Para resolver esse problema da parametrização é só mudar \(t\to -t\):
\(\vec r(t) = (a\operatorname{sen}(-t),\ a\cos(-t)) \Rightarrow \vec r(t) = (-a\operatorname{sen}t,\ a\cos t)\), ou seja, \(x(t) = -a\operatorname{sen}t\), \(y(t) = a\cos t\).
\[\oint_{\gamma^+}(P\,dx + Q\,dy) = \oint_{\gamma^+}(-x^2y\,dx + y^2x\,dy)\]
→ temos que substituir quem é \(x\) ou \(y\) e \(dx\) e \(dy\):
\(x = -a\operatorname{sen}t \Rightarrow dx = -a\cos t\,dt\); \(y = a\cos t \Rightarrow dy = -a\operatorname{sen}t\,dt\).
\[\int_0^{2\pi}\left[-(a\operatorname{sen}t)^2\,a\cos t\,(-a\cos t) + (a\cos t)^2(-a\operatorname{sen}t)(-a\operatorname{sen}t)\right]dt = \int_0^{2\pi}\left[a^4\operatorname{sen}^2t\cos^2t + a^4\cos^2t\operatorname{sen}^2t\right]dt\]
\[= 2a^4\int_0^{2\pi}\frac{2^2}{2^2}\operatorname{sen}^2t\cos^2t\,dt = \frac{a^4}{2}\int_0^{2\pi}(2\operatorname{sen}t\cos t)^2\,dt = \frac{a^4}{2}\int_0^{2\pi}\operatorname{sen}^2(2t)\,dt = \frac{a^4}{2}\int_0^{2\pi}\left(\frac{1}{2} - \frac{\cos(4t)}{2}\right)dt\]
\[= \frac{a^4}{2}\left[\frac{t}{2}\Big|_0^{2\pi} - \frac{1}{2}\frac{\operatorname{sen}(4t)}{4}\Big|_0^{2\pi}\right] = \frac{\pi a^4}{2}\]
Os dois métodos dão \(\dfrac{\pi a^4}{2}\): a equação de Green vale.
[Nota da transcrição: a parametrização \(x = a\cos t\), \(y = a\operatorname{sen}t\) já é anti-horária (\(\vec r(0) = (a,0)\), \(\vec r(\frac{\pi}{2}) = (0,a)\)). Os pontos citados no manuscrito, \((0,a)\) e \((a,0)\), são os de \((a\operatorname{sen}t,\ a\cos t)\), que é horária; a correção \(t\to -t\) leva a \((-a\operatorname{sen}t,\ a\cos t)\), anti-horária, e a conta segue certa.]

**Passo 2 —** Para \(P=-x^2y\) e \(Q=xy^2\), \(Q_x-P_y=y^2-(-x^2)=x^2+y^2\). Então a integral dupla vira \(2\pi\int_0^a r^3\,dr=\pi a^4/2\).

**Verificação:** No círculo anti-horário, a integral de linha reduz a \(2a^4\int_0^{2\pi}\cos^2t\sin^2t\,dt\); usando \(\sin^2(2t)/4\), o resultado é \(\pi a^4/2\).

**Resposta:** As duas integrais de Green valem \(\pi a^4/2\).

Palavras: verificar teorema de Green disco raio a -x^2y y^2x coordenadas polares pi a^4/2 parametrização horária anti-horária t -> -t

## c3-u2a-monitoria-q1a | exercicio | Prova de monitoria Q1 a): integral de linha do gradiente de x² + y² + a sen(xyz) numa circunferência
Páginas: 16
Enunciado:
Questões da prova de monitoria. Q1 a) Considere uma função \(\varphi(x,y,z) = x^2+y^2+a\operatorname{sen}(xyz)\). Determine a integral de linha do campo gradiente de \(\varphi\) (\(\vec F = \nabla\varphi\)) numa trajetória circular \(x^2+y^2 = 16\) de uma volta.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Aplique o teorema fundamental das integrais de linha porque o campo já vem como gradiente.

**Passo 1 — Desenvolvimento da transcrição**

\(\oint\langle\nabla\varphi, d\vec r\rangle = ?\) (vale tanto para \(\gamma^+\) quanto para \(\gamma^-\)). Não precisamos calcular essas componentes para resolver a integral. A informação decisiva já está no enunciado: o campo é o gradiente de uma função definida e suave em todo o espaço.
[Gráfico da trajetória circular: circunferência de raio 4 passando por \((4,0)\), \((0,4)\), \((-4,0)\), \((0,-4)\) — uma curva fechada.]
\(\vec F = \nabla\varphi \Rightarrow \vec F\) é um campo conservativo; logo, a integral de linha de um campo conservativo em qualquer curva fechada é zero. Logo, a integral particular na circunferência também será nula:
\[\oint_{x^2+y^2=16}\nabla\varphi\cdot d\vec r = 0\]

**Passo 2 —** O potencial é suave em todo o espaço. Para qualquer parametrização fechada, \(\nabla\varphi(r(t))\cdot r'(t)=d(\varphi(r(t)))/dt\), e o resultado é \(\varphi(r(b))-\varphi(r(a))\).

**Verificação:** Por exemplo, ao iniciar e terminar em \((4,0,0)\), o potencial vale \(16\) nos dois extremos.

**Resposta:** A circulação é \(0\).

Palavras: prova de monitoria integral de linha gradiente curva fechada circunferência x^2+y^2=16 campo conservativo resultado zero a sen(xyz)

## c3-u2a-monitoria-q1c | exercicio | Prova de monitoria Q1 c): verificar ∇×(∇×A) = ∇(∇·A) − ∇²A para A = (x²yz, y²xz, z²xy)
Páginas: 16
Enunciado:
Q1 c) Verifique a igualdade a seguir para o campo \(\vec A = (x^2yz,\ y^2xz,\ z^2xy)\): \(\nabla\times(\nabla\times\vec A) = \nabla(\nabla\cdot\vec A) - \nabla^2\vec A\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Calcule os dois lados componente a componente para verificar a identidade.

**Passo 1 — Desenvolvimento da transcrição**

(Resolução copiada do quadro, na foto.) \(A_1 = x^2yz\), \(A_2 = y^2xz\), \(A_3 = z^2xy\).
\[\nabla\times(\nabla\times\vec A) = \nabla(\nabla\cdot\vec A) - \left(\frac{\partial^2}{\partial x^2} + \frac{\partial^2}{\partial y^2} + \frac{\partial^2}{\partial z^2}\right)(A_1, A_2, A_3)\]
(o segundo termo é o laplaciano aplicado a cada componente).
\(\nabla\cdot\vec A = \dfrac{\partial A_1}{\partial x} + \dfrac{\partial A_2}{\partial y} + \dfrac{\partial A_3}{\partial z} = 2xyz + 2yxz + 2zxy = 6xyz\).
\(\nabla(6xyz) = \left(\dfrac{\partial\varphi}{\partial x}, \dfrac{\partial\varphi}{\partial y}, \dfrac{\partial\varphi}{\partial z}\right) = (6yz,\ 6xz,\ 6xy)\).
\(\nabla^2(A_1) = \left(\frac{\partial^2}{\partial x^2} + \frac{\partial^2}{\partial y^2} + \frac{\partial^2}{\partial z^2}\right)(x^2yz) = 2yz + 0 + 0 = 2yz\) (pois \(\frac{\partial}{\partial x}(x^2yz) = 2xyz \to \frac{\partial^2}{\partial x^2} = 2yz\); as derivadas segundas em \(y\) e em \(z\) são \(0\)).
Da mesma forma, \(\nabla^2(A_2) = 2xz\) e \(\nabla^2(A_3) = 2xy\).
\[(*) = (6yz,\ 6xz,\ 6xy) - (2yz,\ 2xz,\ 2xy) = (4yz,\ 4xz,\ 4xy)\]
Conferência pelo lado esquerdo (complemento da transcrição): \(\nabla\times\vec A = (xz^2 - xy^2,\ x^2y - yz^2,\ y^2z - x^2z)\), e
\[\nabla\times(\nabla\times\vec A) = (2yz + 2yz,\ 2xz + 2xz,\ 2xy + 2xy) = (4yz,\ 4xz,\ 4xy)\]
Os dois lados dão \((4yz,\ 4xz,\ 4xy)\): a igualdade vale.

**Passo 2 —** A divergência é \(2xyz+2xyz+2xyz=6xyz\); seu gradiente é \(6(yz,xz,xy)\). Como cada componente é quadrática só na coordenada que aparece ao quadrado, \(\Delta A=2(yz,xz,xy)\).

**Verificação:** O primeiro rotacional é \((xz^2-xy^2,\ x^2y-yz^2,\ y^2z-x^2z)\). Na primeira componente do segundo, \(\partial_y(y^2z-x^2z)-\partial_z(x^2y-yz^2)=2yz+2yz=4yz\), confirmando a diferença \(6yz-2yz\).

**Resposta:** Ambos os lados da identidade dão \((4yz,4xz,4xy)\).

Palavras: prova de monitoria rotacional do rotacional identidade grad div menos laplaciano vetorial x^2yz y^2xz z^2xy 6xyz (4yz, 4xz, 4xy)

## c3-u2a-prova-q1 | exercicio | Prova, questão 1: verdadeiro ou falso (rotacional na reta (1,1,z), fontes no plano y = 0, integral de grad(ay² + bz³))
Páginas: 17-18
Enunciado:
1. (2,5 pontos) Das afirmações seguintes, quais são verdadeiras ou falsas? Justifique sua resposta.
(a) (0,5 ponto) O rotacional do campo \(\mathbf F = (xyz,\ yzx,\ zx^2+zy^2)\) é nulo na reta \((1,1,z)\).
(b) (1,0 ponto) Em todos os pontos do plano \(y = 0\), o campo \((yx^2,\ (xy)^2,\ xyz + b(xz)^2)\) tem unicamente fontes.
(c) (1,0 ponto) Se \(\mathbf F = \operatorname{grad}(ay^2+bz^3)\), então no caminho arbitrário \(A\to B\): \(\displaystyle\int_{A=(0,1,-1)}^{B=(1,2,1)}\langle\mathbf F, d\mathbf r\rangle = 3a+2b\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Teste a afirmação sobre o rotacional por substituição, a de fontes pelo sinal da divergência e a integral pelo potencial.

**Passo 1 — Desenvolvimento da transcrição**

a) \(\vec F = (xyz,\ yzx,\ zx^2+zy^2)\); a afirmação é \(\operatorname{rot}\vec F = \vec 0\) em \((1,1,z)\). Calculando o rotacional (vetor rotacional):
\[\operatorname{rot}\vec F = \left(\frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z},\ \frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x},\ \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y}\right) = (2yz - xy,\ xy - 2zx,\ yz - xz)\]
Substituindo a reta \((1,1,z)\): \(\operatorname{rot}\vec F(1,1,z) = (2z-1,\ 1-2z,\ 0)\).
\(\therefore\) Portanto, ele só é nulo quando \(z = \frac{1}{2}\), ou seja, no ponto \((1,1,\frac{1}{2})\), e a afirmação de que \(\nabla\times\vec F = \vec 0\) na reta é falsa.
b) O manuscrito toma \(b = 6\): \(\vec F = (yx^2,\ x^2y^2,\ xyz + 6x^2z^2)\). Calculando a divergência:
\[\nabla\cdot(F_1,F_2,F_3) = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z} = 2xy + 2x^2y + xy + 12x^2z\]
Para o plano \(y = 0\): \(\operatorname{Div}\vec F(x,0,z) = 0 + 0 + 12x^2z\). Para ser fonte, \(\operatorname{Div}\vec F > 0\).
\(\therefore\) se \(z>0 \Rightarrow \operatorname{Div}\vec F>0\) → fonte; \(z = 0 \Rightarrow \operatorname{Div}\vec F = 0\) → sem fonte ou sumidouro; \(z<0 \Rightarrow \operatorname{Div}\vec F<0\) → sumidouro. No plano \(y = 0\) podem existir fontes ou sumidouros, logo a afirmação é falsa.
Para \(b\) qualquer: no plano \(y=0\), \(\operatorname{Div}\vec F = 2b\,x^2z\), que muda de sinal com \(z\) (e é \(0\) em \(x=0\)); a afirmação é falsa para todo \(b\).
c) O manuscrito toma \(a = 2\), \(b = 9\): \(\vec F = \operatorname{grad}(2y^2+9z^3)\).
1º método: uma função escalar \(\varphi\) é potencial de um campo vetorial \(\vec F\) quando \(\vec F = \nabla\varphi\) (ter uma função potencial é a definição de campo conservativo). Isso permite usar o teorema fundamental das integrais de linha: \(\int_A^B\langle\vec F, d\vec r\rangle = \varphi(B) - \varphi(A)\).
\(\therefore\ \varphi = 2y^2+9z^3\). Substituindo \(a = 2\), \(b = 9\) na afirmação: \(3a+2b = 6+18 = 24\).
Como \(\vec F\) é conservativo, pois \(\vec F = \nabla\varphi\):
\[\int_{A=(0,1,-1)}^{B=(1,2,1)}\langle\vec F, d\vec r\rangle = \varphi(1,2,1) - \varphi(0,1,-1) = (2\cdot2^2 + 9\cdot1^3) - (2\cdot1^2 + 9\cdot(-1)^3) = (8+9) - (2-9) = 24\]
2º método: caso não tenhamos visto que \(\vec F = \nabla\varphi\), poderíamos ter resolvido a integral de linha normalmente: \(\vec F = \operatorname{grad}(2y^2+9z^3) = (0,\ 4y,\ 27z^2)\).
Precisamos parametrizar essa reta: \(\vec r(t) = A + t(B-A) = (0,1,-1) + t(1,1,2)\) (\(A\) é o ponto inicial).
\(x = t\) (\(dx = dt\)), \(y = 1+t\) (\(dy = dt\)), \(z = 2t-1\) (\(dz = 2\,dt\)). Qual será o intervalo dessa parametrização? Em \(t = 0\): \(\vec r(0) = (0,1,-1)\). Para o limite superior: \((0,1,-1) + t_1(1,1,2) = (1,2,1) \Rightarrow t_1(1,1,2) = (1,1,2) \Rightarrow t_1 = 1\). Logo \(0\le t\le 1\).
\[\int_A^B\langle\vec F, d\vec r\rangle = \int_0^1\langle(0,\ 4y,\ 27z^2), (1,1,2)\rangle\,dt = \int_0^1(4y + 54z^2)\,dt = \int_0^1\left(4(1+t) + 54(2t-1)^2\right)dt\]
\[= \int_0^1\left(4 + 4t + 54 - 54\cdot4t + 54\cdot4t^2\right)dt = \left(4t + \frac{4t^2}{2} + 54t - 54\cdot\frac{4t^2}{2} + 54\cdot\frac{4t^3}{3}\right)\Big|_0^1 = 6 + 54\left(\frac{3-6+4}{3}\right) = 6 + 18 = 24\]
Para \(a\) e \(b\) quaisquer: \(\varphi(1,2,1) - \varphi(0,1,-1) = (4a+b) - (a-b) = 3a+2b\). A afirmação é verdadeira.
[Nota da transcrição: no item (a), o 1º termo do rotacional aparece no manuscrito como "\(2xy - xy\)"; o correto é \(2yz - xy\), e é o que a substituição \((2z-1)\) usa. No item (b), o manuscrito escreve a divergência sem o termo \(xy\) (de \(\partial(xyz)/\partial z\)); no plano \(y = 0\) esse termo é nulo e a conclusão não muda.]

**Passo 2 —** Em (a), o rotacional na reta é \((2z-1,1-2z,0)\), que zera somente em \(z=1/2\). Em (b), no plano \(y=0\), a divergência é \(2bx^2z\), que não é positiva em todos os pontos. Em (c), a diferença dos potenciais dá \((4a+b)-(a-b)=3a+2b\).

**Verificação:** Para refutar (a), \(z=0\) dá \((-1,1,0)\). Para (b), \(x=0,y=0\) já dá divergência nula, independentemente dos parâmetros.

**Resposta:** (a) Falso, (b) falso, (c) verdadeiro.

Palavras: prova questão 1 verdadeiro ou falso rotacional nulo reta (1,1,z) z=1/2 fontes plano y=0 divergência 2b x^2 z grad(ay^2+bz^3) 3a+2b teorema fundamental integral de linha parametrizar segmento A B

## c3-u2a-prova-q2-elipse | exercicio | Prova, questão 2: integral de linha de F = (axy² + bx, by + ayx²) no arco de elipse x² + 4y² = 4b² e no segmento até a origem
Páginas: 19-20
Enunciado:
2. (2,0 pontos) Seja a curva plana em forma de elipse \(C: x^2+4y^2 = 4b^2\). Determine \(\int_\Gamma\langle\mathbf F, d\mathbf r\rangle\), onde: \(\Gamma = \Gamma_1\cup\Gamma_2\), com os pontos \(A = (0,b)\), \(B = (2b,0)\) e \(C = (0,0)\); \(\Gamma_1\) é o arco da elipse \(AB\); \(\Gamma_2\) é o segmento de reta \(BC\); \(\mathbf F = (axy^2+bx,\ by+ayx^2)\). O trajeto é percorrido no sentido \(A\to B\to C\) (horário).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Verifique o potencial e calcule o trabalho pelos extremos do percurso composto.

**Passo 1 — Desenvolvimento da transcrição**

O manuscrito toma \(a = 2\), \(b = 9\): \(\vec F = (2xy^2+9x,\ 9y+2yx^2)\), \(\Gamma: A\to B\to C\).
Identificando a elipse e percorrendo o percurso da questão:
\[x^2+4y^2 = 4\cdot9^2 \Rightarrow \frac{x^2}{4\cdot9^2} + \frac{4y^2}{4\cdot9^2} = 1 \Rightarrow \frac{x^2}{(2\cdot9)^2} + \frac{y^2}{9^2} = 1 \Rightarrow \frac{x^2}{18^2} + \frac{y^2}{9^2} = 1\]
\(A = (0,9)\), \(B = (18,0)\), \(C = (0,0)\). [Desenho: elipse com semieixos 18 e 9; \(\Gamma_1\) vai de \(A\) a \(B\) pelo 1º quadrante e \(\Gamma_2\) volta de \(B\) à origem pelo eixo \(x\).]
Verificar se \(\vec F\) é conservativo: \(\vec F(x,y) = (F_1,F_2) = (2xy^2+9x,\ 9y+2yx^2)\). Para ser conservativo, \(\dfrac{\partial F_i}{\partial x_j} = \dfrac{\partial F_j}{\partial x_i}\): \(\dfrac{\partial(2xy^2+9x)}{\partial y} = 4xy\), \(\dfrac{\partial(9y+2yx^2)}{\partial x} = 4xy\).
\(\therefore\) As derivadas são iguais e \(F_1\), \(F_2\) são polinômios em todo \(\mathbb{R}^2\), um domínio simplesmente conexo. Logo, \(\vec F\) é conservativo.
Como \(\vec F\) é conservativo, podemos substituir o percurso \(A\to B\to C\) pelo segmento direto \(A\to C\), mantendo os mesmos pontos inicial e final:
\[\int_{A\to B\to C}\langle\vec F, d\vec r\rangle = \int_{A\to C}\langle\vec F, d\vec r\rangle = \varphi(C) - \varphi(A)\]
Precisamos encontrar a função potencial: como \(\vec F\) é conservativo, existe \(\varphi\) tal que \(\vec F = \nabla\varphi\):
(1) \(2xy^2+9x = \dfrac{\partial\varphi}{\partial x}\); (2) \(9y+2yx^2 = \dfrac{\partial\varphi}{\partial y}\).
Resolvendo (1): \(\displaystyle\int(2xy^2+9x)\,dx = \varphi(x,y) \Rightarrow \varphi(x,y) = \frac{2x^2}{2}y^2 + \frac{9x^2}{2} + \phi(y)\).
Resolvendo (2): \(9y + 2yx^2 = \dfrac{\partial}{\partial y}\left(x^2y^2 + \dfrac{9x^2}{2} + \phi(y)\right) = 2x^2y + \phi'(y) \Rightarrow \phi'(y) = 9y \Rightarrow \phi(y) = \dfrac{9y^2}{2} + c\).
\[\therefore\ \varphi(x,y) = x^2y^2 + \frac{9x^2}{2} + \frac{9y^2}{2} + c\]
Resolvendo a integral:
\[\int_{A\to C}\langle\vec F, d\vec r\rangle = \varphi(C) - \varphi(A) = \varphi(0,0) - \varphi(0,9) = (0+0+0+c) - \left(0+0+\frac{9\cdot9^2}{2} + c\right) = -\frac{729}{2} = -364{,}5\]
Para \(a\) e \(b\) quaisquer (complemento): \(\varphi = \dfrac{a}{2}x^2y^2 + \dfrac{b}{2}(x^2+y^2)\), e o resultado é \(\varphi(0,0) - \varphi(0,b) = -\dfrac{b^3}{2}\) (com \(b = 9\): \(-364{,}5\)).

**Passo 2 —** \(U=\frac a2x^2y^2+\frac b2(x^2+y^2)\) tem \(U_x=axy^2+bx\) e \(U_y=ayx^2+by\). Em \(A=(0,b)\), \(U=b^3/2\); em \(C=(0,0)\), \(U=0\).

**Verificação:** Se separar os trechos, a contribuição \(+U(B)\) do primeiro cancela a contribuição \(-U(B)\) do segundo. Alterar a orientação trocaria o sinal do trabalho.

**Resposta:** \(I=-b^3/2\), igual a \(-729/2\) quando \(b=9\).

Palavras: prova questão 2 elipse x^2+4y^2=4b^2 arco segmento A B C campo conservativo axy^2+bx by+ayx^2 função potencial independência do caminho -b^3/2 -364,5

## c3-u2a-prova-q3-green-area | exercicio | Prova, questão 3: área entre y = 1, x = 0 e y = 2b − x² pelo teorema de Green e por integral dupla
Páginas: 20-21
Enunciado:
3. (2,5 pontos) Use o Teorema de Green para encontrar a área da região plana limitada pelas curvas \(y = 1\), \(x = 0\) e \(y = 2b - x^2\). Em seguida, determine a mesma área utilizando integral dupla.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Calcule a área tanto por fatias verticais quanto com Green, cuidando da orientação anti-horária.

**Passo 1 — Desenvolvimento da transcrição**

O manuscrito toma \(b = 6\): \(y = 1\), \(x = 0\), \(y = 2\cdot6 - x^2 \Rightarrow y = 12 - x^2\).
Fazendo o gráfico: [parábola com vértice \(A = (0,12)\), cortando o eixo \(x\) em \(\pm\sqrt{12}\); a reta \(y = 1\) corta o eixo \(y\) em \(B = (0,1)\) e a parábola em \(C = (\sqrt{11},1)\).]
Intersectando a reta \(y = 1\) e a parábola \(y = 12-x^2\): \(12 - x^2 = 1 \Rightarrow x^2 = 11 \Rightarrow x = \pm\sqrt{11} \Rightarrow x = \sqrt{11}\), já que estamos lidando com a região à direita de \(x = 0\).
Sentido anti-horário: \(A\to B\to C\to A\).
Aplicando o teorema de Green:
\[\text{Área}(D) = \oint_C x\,dy \Rightarrow A(D) = \underbrace{\int_{A\to B}x\,dy}_{I_1} + \underbrace{\int_{B\to C}x\,dy}_{I_2} + \underbrace{\int_{C\to A}x\,dy}_{I_3}\]
Calcular os três trechos:
A) \(A\to B\) (reta vertical): aqui \(x = 0\) e \(y\) varia de 12 para 1: \(I_1 = \int_{12}^1 0\,dy = 0\).
B) \(B\to C\) (reta horizontal): aqui \(y = 1\), mas \(y\) não varia, logo \(dy = 0\): \(I_2 = \int_B^C x\cdot 0 = 0\).
C) \(C\to A\) (parábola): aqui \(y = 12-x^2\), então \(dy = -2x\,dx\), e \(x\) varia de \(\sqrt{11}\) até \(0\) (seguindo de \(C\) até \(A\)):
\[I_3 = \int_{\sqrt{11}}^0 x(-2x)\,dx = -2\int_{\sqrt{11}}^0 x^2\,dx = -2\left[\frac{x^3}{3}\right]_{\sqrt{11}}^0 = -2\left[0 - \frac{(\sqrt{11})^3}{3}\right] = \frac{2(\sqrt{11})^3}{3}\]
\[\therefore\ A(D) = I_1 + I_2 + I_3 = 0 + 0 + \frac{2(\sqrt{11})^3}{3} = \frac{2(\sqrt{11})^3}{3}\]
Descrever a região para a integral dupla: \(D = \{(x,y): 0\le x\le\sqrt{11},\ 1\le y\le 12-x^2\}\) (fixado \(x\), \(y\) vai da reta \(y = 1\) até a parábola \(y = 12-x^2\)).
Calcular a mesma área por integral dupla:
\[\text{Área}(D) = \iint_D 1\,dA = \int_0^{\sqrt{11}}\int_1^{12-x^2}1\,dy\,dx = \int_0^{\sqrt{11}}[y]_1^{12-x^2}dx = \int_0^{\sqrt{11}}(11-x^2)\,dx = \left[11x - \frac{x^3}{3}\right]_0^{\sqrt{11}} = 11\sqrt{11} - \frac{11\sqrt{11}}{3} = \frac{22\sqrt{11}}{3}\]
\(\text{Área}(D) = \dfrac{22\sqrt{11}}{3}\) unidades² (\(\approx 24{,}32\)). Green e integral dupla dão a mesma área, pois \(\frac{2(\sqrt{11})^3}{3} = \frac{22\sqrt{11}}{3}\).
Para \(b\) qualquer (\(b > \frac{1}{2}\)): \(\text{Área} = \dfrac{2}{3}(2b-1)^{3/2}\).

**Passo 2 —** Com \(L=\sqrt{2b-1}\), a altura da fatia é \(2b-x^2-1=L^2-x^2\) para \(0\le x\le L\). Assim \([L^2x-x^3/3]_0^L=2L^3/3\). No contorno, escolha \(P=-y,Q=0\) para obter \(Q_x-P_y=1\); a reta de baixo e a parábola são percorridas em sentidos opostos.

**Verificação:** Para \(b=6\), \(L^2=11\) e \(2L^3/3=22\sqrt{11}/3\). Em \(b\downarrow1/2\), a região colapsa e a área tende a zero.

**Resposta:** \(A=\frac23(2b-1)^{3/2}\), ou \(22\sqrt{11}/3\) para \(b=6\).

Palavras: prova questão 3 teorema de Green área x dy parábola 12-x^2 reta y=1 x=0 sqrt(11) integral dupla 22 sqrt(11)/3 orientação anti-horária três trechos

## c3-u2a-prova-q4-arame-helice | exercicio | Prova, questão 4: massa e centro de massa de um arame em hélice r(t) = (cos t, sen t, 2t) com densidade z + 2
Páginas: 21-22
Enunciado:
4. (3,0 pontos) Um arame possui o formato da hélice parametrizada por \(\mathbf r(t) = (\cos t, \operatorname{sen}t, 2t)\), com \(t\in[0,\pi]\). Sabendo que sua densidade linear é dada por \(\rho(x,y,z) = z+2\), determine a massa e as coordenadas do centro de massa do mesmo, dadas por
\(\bar x = \dfrac{1}{M}\displaystyle\int_C x\,\rho(x,y,z)\,ds\), \(\bar y = \dfrac{1}{M}\displaystyle\int_C y\,\rho(x,y,z)\,ds\), \(\bar z = \dfrac{1}{M}\displaystyle\int_C z\,\rho(x,y,z)\,ds\), onde \(M\) representa a massa total do arame.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Parametrize o arame e integre a densidade e seus três momentos lineares com \(ds=\sqrt5\,dt\).

**Passo 1 — Desenvolvimento da transcrição**

\(\vec r(t) = (\cos t, \operatorname{sen}t, 2t)\), \(0\le t\le\pi\); a densidade é \(\rho(x,y,z) = z+2\).
\(\therefore\) Ao longo do arame: \(x = \cos t\), \(y = \operatorname{sen}t\), \(z = 2t \Rightarrow \rho(\vec r(t)) = 2t+2\).
[Desenho: a hélice sobre o cilindro \(x^2+y^2 = 1\), de \((1,0,0)\) a \((-1,0,2\pi)\).] \(t_0 = 0 \Rightarrow \vec r(0) = (1,0,0)\); \(t_1 = \pi \Rightarrow \vec r(\pi) = (-1,0,2\pi)\).
Calcular primeiro a massa total: \(\rho(x,y,z) = \dfrac{dm}{ds} \Rightarrow \rho\,ds = dm \Rightarrow \int\rho\,ds = M\).
Calculando \(ds\): \(ds = \sqrt{dx^2+dy^2+dz^2} \Rightarrow ds = \sqrt{\operatorname{sen}^2t + \cos^2t + 4}\,dt = \sqrt5\,dt\).
\[M = \int_C\rho\,ds = \sqrt5\int_0^\pi(2t+2)\,dt = \sqrt5\left[t^2+2t\right]_0^\pi = \sqrt5\left[(\pi^2+2\pi) - 0\right] = \sqrt5\,\pi(\pi+2)\]
Calcular \(\bar x\):
\[\bar x = \frac{1}{M}\int_C x\rho\,ds = \frac{\sqrt5}{M}\int_0^\pi\cos t\,(2t+2)\,dt = \frac{2\sqrt5}{M}\left[\underbrace{\int_0^\pi t\cos t\,dt}_{I_1} + \underbrace{\int_0^\pi\cos t\,dt}_{I_2}\right]\]
Resolvendo \(I_1\) e \(I_2\) (\(uv - \int v\,du\), com \(u = t\), \(du = dt\), \(dv = \cos t\,dt\), \(v = \operatorname{sen}t\)):
\(I_1 = [t\operatorname{sen}t]_0^\pi - \int_0^\pi\operatorname{sen}t\,dt = [\pi\operatorname{sen}\pi - 0\operatorname{sen}0] + [\cos t]_0^\pi = \cos\pi - \cos 0 = -1-1 = -2\).
\(I_2 = \int_0^\pi\cos t\,dt = [\operatorname{sen}t]_0^\pi = \operatorname{sen}\pi - \operatorname{sen}0 = 0\).
Assim, \(\bar x = \dfrac{2\sqrt5}{M}(-2+0) = -\dfrac{4\sqrt5}{\sqrt5(\pi^2+2\pi)} = \dfrac{-4}{\pi^2+2\pi}\).
Completar \(\bar y\) pelo mesmo método:
\(\bar y = \dfrac{\sqrt5}{M}\displaystyle\int_0^\pi\operatorname{sen}t\,(2t+2)\,dt = \dfrac{2\sqrt5}{M}(J_2+J_1)\), \(J_1 = \int_0^\pi\operatorname{sen}t\,dt = [-\cos t]_0^\pi = 2\), \(J_2 = \int_0^\pi t\operatorname{sen}t\,dt\).
Por partes: \(u = t\), \(dv = \operatorname{sen}t\,dt \Rightarrow du = dt\), \(v = -\cos t\): \(J_2 = [-t\cos t]_0^\pi + \int_0^\pi\cos t\,dt = \pi + 0 = \pi\).
Assim, \(\bar y = \dfrac{2\sqrt5}{M}(\pi+2) = \dfrac{2\sqrt5(\pi+2)}{\sqrt5\,\pi(\pi+2)} = \dfrac{2}{\pi}\).
Completar \(\bar z\) e reunir os resultados:
\[\bar z = \frac{\sqrt5}{M}\int_0^\pi(2t)(2t+2)\,dt = \frac{\sqrt5}{M}\int_0^\pi(4t^2+4t)\,dt = \frac{\sqrt5}{M}\left[\frac{4t^3}{3} + 2t^2\right]_0^\pi = \frac{\sqrt5}{M}\left(\frac{4\pi^3}{3} + 2\pi^2\right)\]
Como \(M = \sqrt5\,\pi(\pi+2)\): \(\bar z = \dfrac{\frac{4\pi^3}{3} + 2\pi^2}{\pi^2+2\pi} = \dfrac{2\pi(2\pi+3)}{3(\pi+2)}\).
Resultado: \(M = \sqrt5\,\pi(\pi+2)\approx 36{,}12\); centro de massa \(\left(\dfrac{-4}{\pi^2+2\pi},\ \dfrac{2}{\pi},\ \dfrac{2\pi(2\pi+3)}{3(\pi+2)}\right)\approx(-0{,}248;\ 0{,}637;\ 3{,}781)\).
[Nota da transcrição: a aproximação \(3{,}09\) para \(\bar z\) não correspondia à expressão exata. A quadratura dos momentos confirma \(\bar z\approx3{,}78145\).]
[Nota da transcrição: no manuscrito aparece "\(t_1 = 2\pi\)"; o intervalo do enunciado termina em \(t_1 = \pi\), que é o ponto \((-1,0,2\pi)\) escrito ao lado.]

**Passo 2 —** Em \(0\le t\le\pi\), \(\lambda=2t+2\). Sem o fator \(\sqrt5\) comum, \(\int(2t+2)\,dt=\pi^2+2\pi\). Para \(x\), \(\int_0^\pi t\cos t\,dt=[t\sin t+\cos t]_0^\pi=-2\); para \(y\), \(\int_0^\pi t\sin t\,dt=\pi\) e \(\int_0^\pi\sin t\,dt=2\).

**Verificação:** O momento em \(z\) sem \(\sqrt5\) é \(\int_0^\pi(4t^2+4t)\,dt=4\pi^3/3+2\pi^2\). Dividir por \(\pi^2+2\pi\) dá aproximadamente \(3{,}78145\), confirmado por quadratura.

**Resposta:** \(M=\sqrt5\,\pi(\pi+2)\); centro de massa \(\left(-4/(\pi^2+2\pi),\,2/\pi,\,2\pi(2\pi+3)/(3(\pi+2))\right)\).

Palavras: prova questão 4 arame hélice cos t sen t 2t densidade linear z+2 massa centro de massa ds = sqrt(5) dt integração por partes x barra y barra z barra 2/pi
