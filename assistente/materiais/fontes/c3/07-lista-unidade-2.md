---
id: c3-lista-unidade-2
titulo: Cálculo III · Lista da Unidade 2: campos vetoriais, operadores, campos conservativos e integrais de linha (resolvida)
disciplina: Cálculo III
assunto: gradiente, divergência, rotacional, laplaciano, equação de onda, fontes e sumidouros, campos conservativos, função potencial, integrais de linha, teorema de Green
origem: Lista de exercícios da Unidade 2 com resoluções manuscritas (arquivo "Lista - Unidade 2", 20 páginas)
selo: lista resolvida, transcrição não revisada
---

Transcrição fiel da lista resolvida. Observações entre colchetes que começam com "Nota da transcrição" não estão no original; os trechos marcados "Complemento" terminam contas que o arquivo deixou em aberto.

## c3-l2-6-1-gradiente-div | exercicio | Exercício 6.1: gradiente de f = xy + yz + zx e divergência do gradiente
Páginas: 1
Enunciado:
Seja a função escalar \(f(x,y,z) = xy + yz + zx\), para todo \(x, y, z\) do espaço \(\mathbb{R}^3\). 1. Determine o gradiente da função escalar \(f\). 2. Determine a divergência do gradiente de \(f\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Calcule o gradiente por derivadas de primeira ordem e derive cada componente na coordenada correspondente.

**Passo 1 — Desenvolvimento da transcrição**

1. \(\nabla f = \left(\dfrac{\partial f}{\partial x}, \dfrac{\partial f}{\partial y}, \dfrac{\partial f}{\partial z}\right) = (y+z,\ x+z,\ y+x)\).
2.
\[\operatorname{Div}\nabla f = \langle\nabla, \nabla f\rangle = \left\langle\left(\frac{\partial}{\partial x}, \frac{\partial}{\partial y}, \frac{\partial}{\partial z}\right), (y+z,\ x+z,\ y+x)\right\rangle = \frac{\partial(y+z)}{\partial x} + \frac{\partial(x+z)}{\partial y} + \frac{\partial(y+x)}{\partial z} = 0+0+0\]
Logo, o campo \(\vec F = \nabla f\) não possui fontes ou sumidouros locais, então sua divergência é zero em todos os seus pontos.

**Passo 2 —** De \(xy+yz+zx\), em \(x\) ficam \(y+0+z\); em \(y\), \(x+z+0\); em \(z\), \(0+y+x\). Assim, cada componente é independente da variável na qual será derivada pela divergência.

**Verificação:** O laplaciano é \(f_{xx}+f_{yy}+f_{zz}=0+0+0\), confirmando \(\operatorname{div}\nabla f=0\).

**Resposta:** \(\nabla f=(y+z,x+z,y+x)\), com divergência \(0\).

Palavras: gradiente divergência do gradiente laplaciano f = xy+yz+zx (y+z, x+z, y+x) div grad = 0 fontes sumidouros exercício 6.1

## c3-l2-6-6-div-rot | exercicio | Exercício 6.6: div(rot F) para F = (xyz, yzx, zx² + zy²)
Páginas: 1
Enunciado:
Seja o campo vetorial \(F(x,y,z) = (xyz,\ yzx,\ zx^2+zy^2)\); determine \(\operatorname{div}(\operatorname{rot}(F))\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use \(\operatorname{div}(\operatorname{rot}F)=0\) porque as componentes são polinômios.

**Passo 1 — Desenvolvimento da transcrição**

Pelo teorema de Clairaut–Schwarz, se as derivadas parciais de 2ª ordem do campo vetorial forem contínuas, então \(\operatorname{div}(\operatorname{rot}\vec F) = 0\). Como todas as componentes de \(\vec F\) são polinômios, portanto têm derivadas contínuas de todas as ordens em \(\mathbb{R}^3\), \(\operatorname{div}(\operatorname{rot}\vec F) = 0\).
Complemento (conta direta): \(\operatorname{rot}\vec F = (2yz - xy,\ xy - 2xz,\ yz - xz)\) e \(\operatorname{div} = (-y) + (x) + (y - x) = 0\).

**Passo 2 —** Por exemplo, a primeira componente do rotacional vem de \(\partial_y[z(x^2+y^2)]-\partial_z(yzx)=2zy-xy\). As duas seguintes saem dos pares \((\partial_z F_1,\partial_x F_3)\) e \((\partial_x F_2,\partial_y F_1)\).

**Verificação:** Na divergência os termos são \(-y+x+y-x=0\); o cancelamento é o que Schwarz garante.

**Resposta:** \(\operatorname{div}(\operatorname{rot}F)=0\).

Palavras: divergência do rotacional div rot F = 0 teorema de Schwarz Clairaut derivadas mistas polinômios exercício 6.6

## c3-l2-6-7-a-fontes | exercicio | Exercício 6.7 a): o campo (yx², y²x², xyz + x²z²) tem exclusivamente fontes no plano y = 0? (falso)
Páginas: 1
Enunciado:
Das afirmações seguintes, quais são verdadeiras ou falsas? Justifique. a) O campo \((yx^2,\ y^2x^2,\ xyz + x^2z^2)\) tem exclusivamente fontes no plano \(y = 0\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Calcule a divergência e teste seu sinal no plano e fora dele.

**Passo 1 — Desenvolvimento da transcrição**

\[\operatorname{Div}(\vec F) = \langle\nabla, \vec F\rangle = \frac{\partial(yx^2)}{\partial x} + \frac{\partial(y^2x^2)}{\partial y} + \frac{\partial(xyz + x^2z^2)}{\partial z} = 2xy + 2yx^2 + xy + 2x^2z\]
Para \(y = 0\): \(\operatorname{Div}\vec F = 2\cdot x\cdot0 + 2\cdot0\cdot x^2 + x\cdot0 + 2x^2z = 2x^2z\).
\(\therefore\) Falso, pois se \(z>0\), temos fontes de campo (\(\operatorname{Div}\vec F = 2x^2z>0\)), mas para \(z<0\) temos sumidouros de campo (\(\operatorname{Div}\vec F = 2x^2z<0\)) e para \(z = 0\) (\(\operatorname{Div}\vec F = 2x^2\cdot0 = 0\)) não temos nem fontes nem sumidouros.

**Passo 2 —** Reduza \(2xy+2yx^2+xy+2x^2z=3xy+2x^2(y+z)\). Em \(y=0\), sobra \(2x^2z\): o sinal é o de \(z\) se \(x\ne0\); em \(x=0\) vale zero mesmo se \(z\ne0\).

**Verificação:** Em \((1,0,-1)\), a divergência é \(-2\) no plano. Em \((1,1,0)\), vale \(5\) fora do plano.

**Resposta:** Falso: há sumidouros no plano \(y=0\) e há fontes fora dele.

Palavras: verdadeiro ou falso divergência fontes sumidouros plano y=0 2x^2 z sinal da divergência exercício 6.7

## c3-l2-6-7-b-laplaciano | exercicio | Exercício 6.7 b): ∇²(x², y²x², x²z²) = (2, 2x² + 2y², 2x² + 2z²)? (verdadeiro)
Páginas: 2
Enunciado:
b) \(\nabla^2(x^2,\ y^2x^2,\ x^2z^2) = (2,\ 2x^2+2y^2,\ 2x^2+2z^2)\). \(\nabla^2\) é o Laplaciano em coordenadas cartesianas.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Aplique o laplaciano escalar separadamente às três coordenadas.

**Passo 1 — Desenvolvimento da transcrição**

\[\nabla^2\vec F = (\nabla^2F_1, \nabla^2F_2, \nabla^2F_3) = \left(\frac{\partial^2F_1}{\partial x^2} + \frac{\partial^2F_1}{\partial y^2} + \frac{\partial^2F_1}{\partial z^2},\ \frac{\partial^2F_2}{\partial x^2} + \frac{\partial^2F_2}{\partial y^2} + \frac{\partial^2F_2}{\partial z^2},\ \frac{\partial^2F_3}{\partial x^2} + \frac{\partial^2F_3}{\partial y^2} + \frac{\partial^2F_3}{\partial z^2}\right)\]
Aplicando \(f_1 = x^2\): \(\nabla^2(x^2) = 2 + 0 + 0 = 2\).
Aplicando \(f_2 = y^2x^2\): \(\nabla^2(y^2x^2) = 2y^2 + 2x^2 + 0 = 2y^2 + 2x^2\).
Aplicando \(f_3 = x^2z^2\): \(\nabla^2(x^2z^2) = 2z^2 + 0 + 2x^2 = 2z^2 + 2x^2\).
\(\therefore\ \nabla^2(x^2,\ y^2x^2,\ x^2z^2) = (2,\ 2y^2+2x^2,\ 2z^2+2x^2)\), logo a afirmação é verdadeira.

**Passo 2 —** Em \(x^2y^2\), as primeiras parciais são \(2xy^2,2x^2y,0\), e as segundas \(2y^2,2x^2,0\). Em \(x^2z^2\), as primeiras são \(2xz^2,0,2x^2z\), e as segundas \(2z^2,0,2x^2\).

**Verificação:** Em \((1,1,1)\), as componentes calculadas somam \(2,4,4\), como as expressões propostas.

**Resposta:** Verdadeiro: \(\Delta F=(2,2x^2+2y^2,2x^2+2z^2)\).

Palavras: verdadeiro ou falso laplaciano vetorial componente a componente nabla^2 x^2 y^2x^2 x^2z^2 exercício 6.7

## c3-l2-6-8-onda | exercicio | Exercício 6.8: f(x, t) = φ(x + vt) + φ(x − vt): gradiente, laplaciano e equação de onda
Páginas: 2-3
Enunciado:
Seja o campo escalar \(f(x,t) = \varphi(x+vt) + \varphi(x-vt)\), sendo \(\varphi\) um campo escalar arbitrário no ponto \((x,t)\), tendo \(x\) como coordenada espacial e \(t\) como coordenada temporal. 1. Determine o gradiente da função \(f(x,t)\). 2. Determine o Laplaciano de \(f(x,t)\) em uma dimensão (\(\nabla^2(f) = \partial_{xx}\)). Ajuda: utilize a regra da cadeia, e a resposta depende de \(\varphi\). 3. Prove que \(\square^2 f\equiv0\), isto quer dizer que toda função escalar da forma \(f(x,t) = \varphi(x+vt) + \varphi(x-vt)\) satisfaz a equação de onda unidimensional \(\dfrac{\partial^2f}{\partial x^2} - \dfrac{1}{v^2}\dfrac{\partial^2f}{\partial t^2} = \square^2f = 0\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use a regra da cadeia em \(x+vt\) e \(x-vt\), mantendo \(v\) constante.

**Passo 1 — Desenvolvimento da transcrição**

1. \(f(x,t) = \varphi(x+vt) + \varphi(x-vt) \Rightarrow \nabla f(x,t) = \left(\frac{\partial f}{\partial x}, \frac{\partial f}{\partial t}\right)\). Utilizando a regra da cadeia: \(u = x+vt\), \(w = x-vt\). Assim, \(f(x,t) = \varphi(u) + \varphi(w)\), logo:
\[\frac{\partial f}{\partial x} = \frac{\partial\varphi}{\partial u}\cdot\frac{\partial u}{\partial x} + \frac{\partial\varphi}{\partial w}\cdot\frac{\partial w}{\partial x} = \varphi'(u)\cdot1 + \varphi'(w)\cdot1 = \frac{\partial\varphi}{\partial u} + \frac{\partial\varphi}{\partial w}\]
\[\frac{\partial f}{\partial t} = \frac{\partial\varphi}{\partial u}\cdot\frac{\partial u}{\partial t} + \frac{\partial\varphi}{\partial w}\cdot\frac{\partial w}{\partial t} = \varphi'(u)\cdot(v) + \varphi'(w)\cdot(-v) = v\left(\frac{\partial\varphi}{\partial u} - \frac{\partial\varphi}{\partial w}\right)\]
\[\therefore\ \nabla f = \left(\frac{\partial f}{\partial x}, \frac{\partial f}{\partial t}\right) = \left(\frac{\partial\varphi}{\partial u} + \frac{\partial\varphi}{\partial w},\ v\left(\frac{\partial\varphi}{\partial u} - \frac{\partial\varphi}{\partial w}\right)\right),\quad u = x+vt,\ w = x-vt\]
2. Laplaciano em uma dimensão, derivando em relação a \(x\):
\[\nabla^2 f = \frac{\partial^2 f}{\partial x^2} = \frac{\partial^2\varphi}{\partial u^2} + \frac{\partial^2\varphi}{\partial w^2} = \varphi''(x+vt) + \varphi''(x-vt)\]
3. Já obtivemos na questão anterior o \(\frac{\partial^2f}{\partial x^2}\), logo só precisamos obter \(\frac{\partial^2f}{\partial t^2}\), sabendo que \(u = x+vt\) e \(w = x-vt\) (\(v\) é constante, logo precisamos derivar só o restante):
\[\frac{\partial^2f}{\partial t^2} = \frac{\partial(v\varphi'(x+vt))}{\partial t} + \frac{\partial(-v\varphi'(x-vt))}{\partial t} = v\left(v\varphi''(x+vt)\right) - v\left(-v\varphi''(x-vt)\right) = v^2\left[\varphi''(x+vt) + \varphi''(x-vt)\right]\]
Substituindo na equação de onda unidimensional:
\[\frac{\partial^2f}{\partial x^2} - \frac{1}{v^2}\frac{\partial^2f}{\partial t^2} = \left[\varphi''(x+vt) + \varphi''(x-vt)\right] - \frac{1}{v^2}\left[v^2\left(\varphi''(x+vt) + \varphi''(x-vt)\right)\right] = 0\]

**Passo 2 —** Denote \(A=\varphi''(x+vt)+\varphi''(x-vt)\). O laplaciano espacial em uma dimensão é \(f_{xx}=A\). Em \(t\), o sinal de \(-v\) entra duas vezes e vira \((-v)^2=v^2\), então \(f_{tt}=v^2A\). Para \(v\ne0\), a diferença \(A-f_{tt}/v^2\) é zero.

**Verificação:** Com \(\varphi(s)=s^2\), resulta \(f=2x^2+2v^2t^2\), e \(f_{xx}=4\), \(f_{tt}=4v^2\).

**Resposta:** \(\nabla f=(\varphi'(x+vt)+\varphi'(x-vt),v[\varphi'(x+vt)-\varphi'(x-vt)])\), \(\Delta_x f=A\) e \(f_{tt}=v^2f_{xx}\).

Palavras: equação de onda unidimensional d'Alembert phi(x+vt)+phi(x-vt) regra da cadeia gradiente laplaciano em uma dimensão segunda derivada em t v^2 operador quadrado exercício 6.8

## c3-l2-6-9-fontes-sumidouros | exercicio | Exercício 6.9: fontes e sumidouros de F(x, y) = (xy², x² + y², x² + y²)
Páginas: 3-4
Enunciado:
Considere o campo \(\vec F : \mathbb{R}^2\to\mathbb{R}^3\) tal que \(\vec F(x,y) = (xy^2,\ x^2+y^2,\ x^2+y^2)\). a) A reta \((x,-1)\), \(x\in\mathbb{R}\), se comporta como uma fonte ou sumidouro? b) O semiplano \((x,y)\), \(y>0\), se comporta como fonte ou sumidouro? c) Qual é o lugar geométrico em que o campo \(\vec F\) não tem sumidouros nem fontes?
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Estenda o campo ao espaço mantendo-o independente de \(z\), como na transcrição. Depois fatore a divergência e identifique seu sinal entre as raízes.

**Passo 1 — Desenvolvimento da transcrição**

a)
\[\operatorname{Div}\vec F = \langle\nabla, \vec F\rangle = \frac{\partial(xy^2)}{\partial x} + \frac{\partial(x^2+y^2)}{\partial y} + \frac{\partial(x^2+y^2)}{\partial z} = y^2 + 2y + 0 = y^2 + 2y\]
Substituindo em \((x,-1)\): \(\operatorname{Div}\vec F = (-1)^2 + 2\cdot(-1) = 1 - 2 = -1 < 0\) \(\to\) na reta \((x,-1)\), o campo gera sumidouros. (No gabarito está escrito "Sim", sem especificar se é sumidouro ou fonte.)
b) Os fatores \(y^2\) e \(2y\) são positivos, logo \(y^2 + 2y > 0\); então esse semiplano se comporta como fonte.
c) \(\operatorname{Div}\vec F = y^2 + 2y\) ou \(y(y+2)\); para um campo não possuir sumidouro ou fonte, a \(\operatorname{Div}\vec F = 0\): \(y(y+2) = 0\), \(y = 0\) ou \(y = -2\). \(\therefore\) Para o campo não ter fontes ou sumidouros, precisamos que a \(\operatorname{Div}\vec F\) assuma as retas \((x,0)\) ou \((x,-2)\).
Complemento: o campo tem fontes onde \(y<-2\) ou \(y>0\) e sumidouros na faixa \(-2<y<0\).

**Passo 2 —** \(y^2+2y=y(y+2)\). Em \(y<-2\), os dois fatores são negativos; em \(-2<y<0\), só \(y\) é negativo; em \(y>0\), os dois são positivos.

**Verificação:** Nos valores \(y=-3,-1,1\), os resultados são \(3,-1,3\), respectivamente.

**Resposta:** Fontes para \(y<-2\) ou \(y>0\); sumidouros em \(-2<y<0\); divergência nula em \(y=0,-2\).

Palavras: fontes e sumidouros divergência y^2+2y reta y=-1 sumidouro semiplano y>0 fonte retas y=0 e y=-2 exercício 6.9

## c3-l2-6-11-campo-eletrico | exercicio | Exercício 6.11: ∇(1/r) = −r/r³, ∇ × r = 0 e campo elétrico de carga pontual (div E = 0, rot E = 0)
Páginas: 4-6
Enunciado:
Seja \(\vec r = (x,y,z)\), onde \(r = \sqrt{x^2+y^2+z^2}\). 1. Provar \(\operatorname{grad}\left(\frac{1}{r}\right) = \nabla\left(\frac{1}{r}\right) = \frac{-\vec r}{r^3}\), \(r\neq0\). 2. Provar \(\nabla\times\vec r = \vec 0\). 3. Seja uma partícula com carga elétrica \(Q\) localizada na origem de coordenadas; então a intensidade de campo elétrico no ponto \(\vec r\) é \(\vec E = K\frac{Q}{r^2}\vec e_r\), sendo \(\vec e_r\) o vetor unitário no ponto \(\vec r\) saindo da origem de coordenadas. \(K\) é uma constante característica do meio em que está localizada a partícula. Verifique que \(\nabla\cdot\vec E = 0\) e \(\nabla\times\vec E = \vec 0\) para todo \(\vec r\neq(0,0,0)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Derive a potência radial para identificar o potencial do campo elétrico e use as identidades de segunda ordem fora da origem.

**Passo 1 — Desenvolvimento da transcrição**

1. \(\frac{1}{r} = \frac{1}{\sqrt{x^2+y^2+z^2}} \Rightarrow \nabla\left(\frac{1}{r}\right) = \left(\frac{\partial(1/r)}{\partial x}, \frac{\partial(1/r)}{\partial y}, \frac{\partial(1/r)}{\partial z}\right)\). Calculando cada coordenada do gradiente individualmente (regra da cadeia, \(u = x^2+y^2+z^2\)):
\[\frac{\partial(1/r)}{\partial x} = \frac{\partial\left((x^2+y^2+z^2)^{-1/2}\right)}{\partial x} = \frac{\partial(u^{-1/2})}{\partial u}\cdot\frac{\partial u}{\partial x} = -\frac{1}{2}u^{-3/2}\cdot2x = \frac{-x}{u^{3/2}} = \frac{-x}{(x^2+y^2+z^2)^{3/2}} = \frac{-x}{(r^2)^{3/2}} = -\frac{x}{r^3}\]
Como em \(\frac{\partial}{\partial y}\) e \(\frac{\partial}{\partial z}\) resultam no mesmo resultado que \(\frac{\partial}{\partial x}\), mudando apenas a coordenada:
\[\nabla\left(\frac{1}{r}\right) = \left(\frac{-x}{r^3}, \frac{-y}{r^3}, \frac{-z}{r^3}\right) = -\frac{\vec r}{r^3}\]
2. \(\vec r = (F_1, F_2, F_3) = (x,y,z)\).
\[\nabla\times\vec r = 0 \Leftrightarrow \left(\frac{\partial F_1}{\partial y} = \frac{\partial F_2}{\partial x};\ \frac{\partial F_1}{\partial z} = \frac{\partial F_3}{\partial x};\ \frac{\partial F_2}{\partial z} = \frac{\partial F_3}{\partial y}\right) = (0 = 0;\ 0 = 0;\ 0 = 0)\]
logo \(\nabla\times\vec r = \vec 0\).
3. \(\vec E = \frac{KQ}{r^2}\cdot\vec e_r\), com \(\vec e_r = \frac{\vec r}{r} = \left(\frac{x}{r}, \frac{y}{r}, \frac{z}{r}\right)\) \(\Rightarrow \vec E = \frac{KQ}{r^2}\left(\frac{x}{r}, \frac{y}{r}, \frac{z}{r}\right) = \left(\frac{KQx}{r^3}, \frac{KQy}{r^3}, \frac{KQz}{r^3}\right)\).
Verificar se \(\nabla\cdot\vec E = 0\). Como \(K\) e \(Q\) são constantes, \(\nabla\cdot\vec E = KQ\left(\frac{\partial(x/r^3)}{\partial x} + \frac{\partial(y/r^3)}{\partial y} + \frac{\partial(z/r^3)}{\partial z}\right)\). Vamos realizar a 1ª derivada, que as outras aparecerão (regra do produto):
\[\frac{\partial\left(x(x^2+y^2+z^2)^{-3/2}\right)}{\partial x} = 1\cdot(x^2+y^2+z^2)^{-3/2} + x\left(-\frac{3}{2}\right)(x^2+y^2+z^2)^{-5/2}\cdot2x = \frac{1}{r^3} - \frac{3x^2}{r^5}\]
\[\frac{\partial\left(y(x^2+y^2+z^2)^{-3/2}\right)}{\partial y} = \frac{1}{r^3} - \frac{3y^2}{r^5},\qquad \frac{\partial\left(z(x^2+y^2+z^2)^{-3/2}\right)}{\partial z} = \frac{1}{r^3} - \frac{3z^2}{r^5}\]
Logo:
\[\nabla\cdot\vec E = KQ\left[\frac{3}{r^3} - \frac{3(x^2+y^2+z^2)}{r^5}\right] = KQ\left[\frac{3}{r^3} - \frac{3r^2}{r^5}\right] = KQ\left[\frac{3}{r^3} - \frac{3}{r^3}\right] = 0\]
Verificar se \(\nabla\times\vec E = 0\): \(\vec E = KQ\cdot\frac{\vec r}{r^3}\) e \(\frac{\vec r}{r^3} = -\nabla\left(\frac{1}{r}\right)\), então \(\vec E = KQ\left(-\nabla\left(\frac{1}{r}\right)\right)\) e
\[\nabla\times\vec E = -KQ\left[\nabla\times\nabla\left(\frac{1}{r}\right)\right] = 0\]
(o rotacional de um gradiente é sempre zero).
[Nota da transcrição: na derivada de \(\frac{1}{r}\) o manuscrito escreve, no último passo, "\(\frac{-x}{(r^2)^{3/2}} = \frac{x}{r^3}\)", sem o sinal; o resultado final \(-\frac{\vec r}{r^3}\) está correto.]

**Passo 2 —** Com \(s=x^2+y^2+z^2\), \(\partial_x(s^{-1/2})=-xs^{-3/2}\), e o mesmo vale em \(y,z\). Já \((\operatorname{rot}\vec r)_x=\partial_y z-\partial_z y=0\), assim como as demais componentes.

**Verificação:** Em \(\operatorname{div}(\vec r/r^3)\), a regra do produto dá \(3/r^3-3(x^2+y^2+z^2)/r^5=0\). A origem é singular e fica fora dessa conta.

**Resposta:** \(\nabla(1/r)=-\vec r/r^3\), \(\operatorname{rot}\vec r=0\) e \(\operatorname{div}E=\operatorname{rot}E=0\) para \(r>0\).

Palavras: gradiente de 1/r = -r/r^3 rotacional do vetor posição campo elétrico carga pontual lei de Coulomb divergência nula fora da origem rotacional de gradiente é zero exercício 6.11

## c3-l2-6-12-conservativos | exercicio | Exercício 6.12: verificar se os campos são conservativos (quatro campos)
Páginas: 6-8
Enunciado:
Verifique se os seguintes campos são conservativos ou não: 1. \(F = (z+y,\ z,\ y+x)\); 2. \(F = e^{(y+2z)}(\vec i + x\vec j + 2x\vec k)\); 3. \(F = (e^x\cos(y) + yz,\ xz - e^x\operatorname{sen}(y),\ xy + z)\); 4. Verifique que a intensidade de campo elétrico do item (5.15-3) é conservativo.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Compare as derivadas cruzadas e, quando possível, encontre um potencial explícito.

**Passo 1 — Desenvolvimento da transcrição**

Para um campo ser conservativo: 1. o campo precisa estar definido num domínio simplesmente conexo (aqui: é, já que \(\operatorname{Dom}(\vec F) = \mathbb{R}^3\) e não possui furos); 2. \(\operatorname{rot}\vec F = 0\), ou seja, \(\frac{\partial F_i}{\partial x_j} = \frac{\partial F_j}{\partial x_i}\): \(\left(\frac{\partial F_1}{\partial y} = \frac{\partial F_2}{\partial x};\ \frac{\partial F_1}{\partial z} = \frac{\partial F_3}{\partial x};\ \frac{\partial F_2}{\partial z} = \frac{\partial F_3}{\partial y}\right)\).
1. \(\vec F = (z+y,\ z,\ y+x)\): \((1 = 0;\ 1 = 1;\ 1 = 1)\). \(\therefore\) Não é conservativo, pois o 1º par é diferente.
2. \(F = (e^{(y+2z)},\ xe^{(y+2z)},\ 2xe^{(y+2z)})\).
\(f_1\): \(\frac{\partial(e^{(y+2z)})}{\partial y} = \frac{\partial(xe^{(y+2z)})}{\partial x} \Rightarrow e^{(y+2z)}\cdot1 = 1\cdot e^{(y+2z)}\) ✓.
\(f_2\): \(\frac{\partial(e^{(y+2z)})}{\partial z} = \frac{\partial(2xe^{(y+2z)})}{\partial x} \Rightarrow e^{(y+2z)}\cdot2 = 2e^{(y+2z)}\) ✓.
\(f_3\): \(\frac{\partial(xe^{(y+2z)})}{\partial z} = \frac{\partial(2xe^{(y+2z)})}{\partial y} \Rightarrow 2xe^{(y+2z)} = 2x\cdot1\cdot e^{(y+2z)}\) ✓.
\(\therefore\) Como todos os pares são iguais, logo é conservativo. (Complemento: um potencial é \(f = xe^{y+2z}\).)
3. \(f_1\): \(\frac{\partial(e^x\cos(y) + yz)}{\partial y} = \frac{\partial(xz - e^x\operatorname{sen}(y))}{\partial x} \Rightarrow -e^x\operatorname{sen}(y) + z = z - e^x\operatorname{sen}(y)\) ✓. \(f_2\): \(\frac{\partial(e^x\cos(y) + yz)}{\partial z} = \frac{\partial(xy+z)}{\partial x} \Rightarrow y = y\) ✓. \(f_3\): \(\frac{\partial(xz - e^x\operatorname{sen}(y))}{\partial z} = \frac{\partial(xy+z)}{\partial y} \Rightarrow x = x\) ✓. \(\therefore\) Como todos os pares são iguais, logo é conservativo. (Complemento: um potencial é \(f = e^x\cos y + xyz + \frac{z^2}{2}\).)
4. \(\vec E = \frac{KQ}{r^2}\cdot\vec e_r = \left(KQx(x^2+y^2+z^2)^{-3/2},\ KQy(x^2+y^2+z^2)^{-3/2},\ KQz(x^2+y^2+z^2)^{-3/2}\right)\).
\(e_1\): \(\frac{\partial E_1}{\partial y} = KQx\left(-\frac{3}{2}\right)(x^2+y^2+z^2)^{-5/2}\cdot2y = -3KQxy(x^2+y^2+z^2)^{-5/2}\) e \(\frac{\partial E_2}{\partial x} = KQy\left(-\frac{3}{2}\right)(x^2+y^2+z^2)^{-5/2}\cdot2x = -3KQxy(x^2+y^2+z^2)^{-5/2}\) ✓.
\(e_2\): \(\frac{\partial E_1}{\partial z} = -3KQxz(x^2+y^2+z^2)^{-5/2} = \frac{\partial E_3}{\partial x}\) ✓. \(e_3\): \(\frac{\partial E_2}{\partial z} = -3KQyz(x^2+y^2+z^2)^{-5/2} = \frac{\partial E_3}{\partial y}\) ✓.
\(\therefore\) Como todos os pares são iguais, logo é conservativo. (Complemento: \(\vec E = -\nabla\left(\frac{KQ}{r}\right)\).)
[Nota da transcrição: no item 4 o manuscrito escreve \(\operatorname{Dom}(\vec E) = \mathbb{R}^3\); o campo não está definido na origem, e o domínio é \(\mathbb{R}^3\setminus\{0\}\). Esse domínio ainda é simplesmente conexo (tirar um ponto do espaço não cria "furo" para curvas fechadas), então a conclusão vale; além disso o potencial \(-\frac{KQ}{r}\) mostra diretamente que \(\vec E\) é conservativo.]

**Passo 2 —** No item 3, integre a primeira componente em \(x\): \(U=e^x\cos y+xyz+g(y,z)\). Derivar em \(y\) dá \(-e^x\sin y+xz+g_y\), logo \(g_y=0\). Em \(z\), \(xy+g_z=xy+z\) dá \(g=z^2/2+C\). A hipótese de domínio simplesmente conexo é suficiente para deduzir a existência de potencial a partir do rotacional nulo. Um potencial explícito prova que o campo é conservativo mesmo em domínios com furos.

**Verificação:** Os potenciais \(xe^{y+2z}\), \(e^x\cos y+xyz+z^2/2\) e \(-KQ/r\) devolvem os campos 2, 3 e 4 ao derivar. No campo 1, \(\partial_y F_1=1\) e \(\partial_x F_2=0\) impedem potencial.

**Resposta:** O campo 1 não é conservativo. Os campos 2, 3 e 4 são conservativos nos seus domínios.

Palavras: campo conservativo rotacional nulo derivadas cruzadas iguais simplesmente conexo e^(y+2z) e^x cos y campo elétrico conservativo potencial exercício 6.12

## c3-l2-6-13-1-potencial-exp | exercicio | Exercício 6.13.1: função potencial de F(x, y) = (eˣ sen y, eˣ cos y)
Páginas: 8
Enunciado:
Determine a função potencial do campo gradiente \(F(x,y) = (e^x\operatorname{sen}(y),\ e^x\cos(y))\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Integre a primeira componente em \(x\), mantendo uma função desconhecida de \(y\).

**Passo 1 — Desenvolvimento da transcrição**

Para determinar a função potencial para cada gradiente, precisamos determinar se ele é conservativo. O campo precisa estar num domínio simplesmente conexo: é, já que \(\operatorname{Dom} = \mathbb{R}^2\) e não possui furos. E \(\frac{\partial F_1}{\partial y} = \frac{\partial F_2}{\partial x} \to e^x\cos(y) = e^x\cos(y)\) ✓. Como todos os pares são iguais, é conservativo.
Como \(F\) é um campo conservativo, podemos calcular a sua função potencial: \(\vec F = (F_1, F_2) = \left(\frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}\right)\).
\(F_1\): \(e^x\operatorname{sen}(y) = \frac{\partial f}{\partial x} \Rightarrow \int\partial f = \int e^x\operatorname{sen}(y)\,dx \Rightarrow f(x,y) = e^x\operatorname{sen}(y) + g(y)\).
\(F_2\): \(e^x\cos(y) = \frac{\partial(e^x\operatorname{sen}(y) + g(y))}{\partial y} \Rightarrow e^x\cos(y) = e^x\cos(y) + \frac{\partial g}{\partial y} \Rightarrow \frac{\partial g}{\partial y} = 0 \Rightarrow g(y) = 0 + c\).
\[\therefore\ f(x,y) = e^x\operatorname{sen}(y) + c\]

**Passo 2 —** Como \(\sin y\) é constante em relação a \(x\), obtenha \(U=e^x\sin y+g(y)\). Comparar \(U_y=e^x\cos y+g'(y)\) com \(F_2\) força \(g'=0\).

**Verificação:** Derivar \(U\) nas duas variáveis recupera \((e^x\sin y,e^x\cos y)\).

**Resposta:** \(U=e^x\sin y+C\).

Palavras: função potencial campo gradiente e^x sen y e^x cos y integrar em x derivar em y conservativo exercício 6.13

## c3-l2-6-13-2-potencial-linear | exercicio | Exercício 6.13.2: função potencial de F(x, y, z) = (2y + 3z, 2x + 4z, 3x + 4y)
Páginas: 9
Enunciado:
Determine a função potencial do campo gradiente \(F(x,y,z) = (2y+3z,\ 2x+4z,\ 3x+4y)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Integre componente a componente, incorporando as funções de integração que dependem das demais variáveis.

**Passo 1 — Desenvolvimento da transcrição**

O domínio é \(\mathbb{R}^3\) (simplesmente conexo). \(f_1\): \(\frac{\partial(2y+3z)}{\partial y} = \frac{\partial(2x+4z)}{\partial x} \Rightarrow 2 = 2\) ✓; \(f_2\): \(\frac{\partial(2y+3z)}{\partial z} = \frac{\partial(3x+4y)}{\partial x} \Rightarrow 3 = 3\) ✓; \(f_3\): \(\frac{\partial(2x+4z)}{\partial z} = \frac{\partial(3x+4y)}{\partial y} \Rightarrow 4 = 4\) ✓. Como todos os pares são iguais, é conservativo.
\(\vec F = (F_1, F_2, F_3) = \left(\frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}, \frac{\partial f}{\partial z}\right)\).
\(F_1\): \(2y + 3z = \frac{\partial f}{\partial x} \Rightarrow \int(2y+3z)\,dx = \int\partial f \Rightarrow f = 2xy + 3xz + g(y,z)\).
\(F_2\): \(2x + 4z = \frac{\partial(2xy + 3xz + g(y,z))}{\partial y} \Rightarrow 2x + 4z = 2x + 0 + \frac{\partial g}{\partial y} \Rightarrow \frac{\partial g}{\partial y} = 4z \Rightarrow g(y,z) = 4yz + h(z) \Rightarrow f(x,y,z) = 2xy + 3xz + 4yz + h(z)\).
\(F_3\): \(3x + 4y = \frac{\partial(2xy + 3xz + 4yz + h(z))}{\partial z} \Rightarrow 3x + 4y = 3x + 4y + \frac{\partial h}{\partial z} \Rightarrow \frac{\partial h}{\partial z} = 0 \Rightarrow h(z) = c\).
\[\therefore\ f(x,y,z) = 2xy + 3xz + 4yz + c\]

**Passo 2 —** Integrando em \(x\), fica \(2xy+3xz+g(y,z)\); comparar a derivada em \(y\) dá \(g_y=4z\), portanto \(g=4yz+h(z)\). A terceira componente exige \(h'=0\).

**Verificação:** As derivadas do potencial dão \(2y+3z\), \(2x+4z\) e \(3x+4y\), sem termos extras.

**Resposta:** \(U=2xy+3xz+4yz+C\).

Palavras: função potencial campo linear (2y+3z, 2x+4z, 3x+4y) 2xy + 3xz + 4yz integração parcial g(y,z) h(z) exercício 6.13

## c3-l2-6-13-3-potencial-radial | exercicio | Exercício 6.13.3: função potencial de F(x, y) = a(x, y), a > 0
Páginas: 10
Enunciado:
Determine a função potencial do campo gradiente \(F(x,y) = a(x,y)\), sendo \(a>0\) uma constante arbitrária.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Encontre uma primitiva em \(x\) e ajuste sua parte que depende de \(y\).

**Passo 1 — Desenvolvimento da transcrição**

\(F(x,y) = (ax, ay)\). O domínio é \(\mathbb{R}^2\), simplesmente conexo, e \(\frac{\partial F_1}{\partial y} = \frac{\partial F_2}{\partial x} \to 0 = 0\) ✓. Logo é conservativo e \(\vec F = \left(\frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}\right)\).
\(F_1\): \(ax = \frac{\partial f}{\partial x} \Rightarrow f(x,y) = \frac{ax^2}{2} + g(y)\).
\(F_2\): \(ay = \frac{\partial\left(\frac{ax^2}{2} + g(y)\right)}{\partial y} = 0 + \frac{\partial g}{\partial y} \Rightarrow g(y) = \frac{ay^2}{2} + c\).
\[\therefore\ f(x,y) = \frac{ax^2}{2} + \frac{ay^2}{2} + c\]

**Passo 2 —** \(U_x=ax\) dá \(U=ax^2/2+g(y)\). Como \(U_y=g'(y)=ay\), \(g=ay^2/2+C\).

**Verificação:** Em qualquer vetor \((x,y)\), o gradiente de \(a(x^2+y^2)/2\) é radial e igual a \(a(x,y)\).

**Resposta:** \(U=a(x^2+y^2)/2+C\).

Palavras: função potencial campo radial a(x,y) ax^2/2 + ay^2/2 conservativo exercício 6.13

## c3-l2-6-17-enunciados | exercicio | Exercício 6.17: integrais de linha de primeiro tipo (enunciados; itens 1 e 2 resolvidos em complemento)
Páginas: 10
Enunciado:
Calcule as seguintes integrais de linha de primeiro tipo: 1. \(\int_\Gamma(x+y)\,ds\), onde \(\Gamma\) é o contorno do triângulo cujos vértices são \(O(0,0)\), \(A(1,0)\), \(B(0,1)\). 2. \(\int_\Gamma y^2\,ds\), onde \(\Gamma\) é um arco da cicloide \(x = a(t - \operatorname{sen}t)\), \(y = a(1-\cos t)\) (\(0\le t\le2\pi\)). 3. \(\int_\Gamma\left(x^{4/3} + y^{4/3}\right)ds\), onde \(\Gamma\) é o arco da astroide \(x^{2/3} + y^{2/3} = a^{2/3}\). 4. \(\int_\Gamma x^2\,ds\), onde \(\Gamma\) é a circunferência \(x^2+y^2+z^2 = a^2\), \(x+y+z = 0\). 5. \(\int_\Gamma z\,ds\), onde \(\Gamma\) é a hélice cônica \(x = t\cos t\), \(y = t\operatorname{sen}t\), \(z = t\) (\(0\le t\le t_0\)).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Some as contribuições dos trechos no triângulo e troque \(t/2\) por uma nova variável para a cicloide.

**Passo 1 — Desenvolvimento da transcrição**

Os itens 3, 4 e 5 estão resolvidos no arquivo (ver os itens seguintes). Os itens 1 e 2 não foram resolvidos no arquivo; segue o complemento.
Complemento, item 1: no lado \(OA\) (\(y = 0\), \(ds = dx\)): \(\int_0^1 x\,dx = \frac12\). No lado \(OB\) (\(x = 0\), \(ds = dy\)): \(\int_0^1 y\,dy = \frac12\). No lado \(AB\) (\(x + y = 1\), comprimento \(\sqrt2\)): \(\int_{AB}1\,ds = \sqrt2\). Total: \(\int_\Gamma(x+y)\,ds = 1 + \sqrt2\).
Complemento, item 2: \(x' = a(1-\cos t)\), \(y' = a\operatorname{sen}t\), \(ds = a\sqrt{2 - 2\cos t}\,dt = 2a\operatorname{sen}\frac{t}{2}\,dt\) (\(0\le t\le2\pi\)), e \(y^2 = a^2(1-\cos t)^2 = 4a^2\operatorname{sen}^4\frac{t}{2}\). Então
\[\int_\Gamma y^2\,ds = \int_0^{2\pi}8a^3\operatorname{sen}^5\frac{t}{2}\,dt = 16a^3\int_0^{\pi}\operatorname{sen}^5u\,du = 16a^3\cdot\frac{16}{15} = \frac{256a^3}{15}\]

**Passo 2 —** No arco, \(\int_0^\pi \sin^5u\,du=\int_{-1}^1(1-v^2)^2\,dv\), com \(v=\cos u\). Integre: \([v-2v^3/3+v^5/5]_{-1}^1=2(1-2/3+1/5)=16/15\).

**Verificação:** Nos dois itens, integrando e \(ds\) são não negativos. No triângulo, o lado inclinado tem \(x+y=1\), então a contribuição é exatamente seu comprimento \(\sqrt2\).

**Resposta:** Itens 1 e 2: \(1+\sqrt2\) e \(256a^3/15\), respectivamente.

Palavras: integral de linha de primeiro tipo escalar ds contorno do triângulo 1 + raiz 2 cicloide y^2 ds 256 a^3/15 astroide circunferência hélice cônica exercício 6.17

## c3-l2-6-17-3-astroide | exercicio | Exercício 6.17.3: ∫ (x^(4/3) + y^(4/3)) ds no arco da astroide x^(2/3) + y^(2/3) = a^(2/3)
Páginas: 10-11
Enunciado:
Calcule \(I = \int_\Gamma\left(x^{4/3} + y^{4/3}\right)ds\), onde \(\Gamma\) é a astroide \(x^{2/3} + y^{2/3} = a^{2/3}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Parametrize a astroide e aproveite a simetria dos quatro quadrantes da curva completa.

**Passo 1 — Desenvolvimento da transcrição**

Precisamos parametrizar para encontrar o \(ds = \sqrt{dx^2 + dy^2}\). Parametrização: \(x = a\cos^3(t)\), \(y = a\operatorname{sen}^3(t)\), \(0\le t\le2\pi\). Verificação: \((a\cos^3t)^{2/3} + (a\operatorname{sen}^3t)^{2/3} = a^{2/3}(\cos^2t + \operatorname{sen}^2t) = a^{2/3}\); logo a parametrização funciona.
\(x = a\cos^3t \Rightarrow dx = -3a\cos^2t\operatorname{sen}t\,dt \Rightarrow dx^2 = 9a^2\cos^4t\operatorname{sen}^2t\,dt^2\); \(y = a\operatorname{sen}^3t \Rightarrow dy = 3a\operatorname{sen}^2t\cos t\,dt \Rightarrow dy^2 = 9a^2\operatorname{sen}^4t\cos^2t\,dt^2\).
\[ds = \sqrt{9a^2(\cos^4t\operatorname{sen}^2t + \operatorname{sen}^4t\cos^2t)}\,dt = 3a\sqrt{\operatorname{sen}^2t\cos^2t(\cos^2t + \operatorname{sen}^2t)}\,dt = 3a\,|\operatorname{sen}t\cos t|\,dt\]
Substituindo na integral: \((a\cos^3t)^{4/3} + (a\operatorname{sen}^3t)^{4/3} = a^{4/3}(\cos^4t + \operatorname{sen}^4t)\), então
\[I = 3a^{7/3}\int_0^{2\pi}(\cos^4t + \operatorname{sen}^4t)\,|\operatorname{sen}t\cos t|\,dt\]
Por causa do módulo, teríamos que dividir em 4 intervalos, mas podemos aproveitar que a astroide é simétrica e integrar de \(0\) a \(\frac{\pi}{2}\) e multiplicar por 4 [figura: a astroide com vértices \((\pm a, 0)\), \((0, \pm a)\), dividida nos quadrantes I, II, III e IV]:
\[I = 4\cdot3a^{7/3}\int_0^{\pi/2}(\cos^4t + \operatorname{sen}^4t)\operatorname{sen}t\cos t\,dt = 12a^{7/3}\left[\int_0^{\pi/2}\cos^5t\operatorname{sen}t\,dt + \int_0^{\pi/2}\operatorname{sen}^5t\cos t\,dt\right]\]
(substituições \(u = \cos t\), \(-du = \operatorname{sen}t\,dt\) e \(u = \operatorname{sen}t\), \(du = \cos t\,dt\))
\[= 12a^{7/3}\left(\left[-\frac{\cos^6t}{6}\right]_0^{\pi/2} + \left[\frac{\operatorname{sen}^6t}{6}\right]_0^{\pi/2}\right) = 12a^{7/3}\left[\left(0 + \frac16\right) + \left(\frac16 - 0\right)\right] = 12a^{7/3}\cdot\frac13 = 4a^{7/3}\]

**Passo 2 —** Com \(x=a\cos^3t\), \(y=a\sin^3t\), o integrando vira \(a^{4/3}(\cos^4t+\sin^4t)\). No primeiro quadrante, a velocidade é \(3a\sin t\cos t\), pois o fator restante é \(\sqrt{\sin^2t+\cos^2t}=1\).

**Verificação:** No primeiro quadrante cada integral de potência contribui \(1/6\); \(3a^{7/3}(1/6+1/6)=a^{7/3}\), um quarto do total.

**Resposta:** Na astroide inteira, \(I=4a^{7/3}\). No primeiro quadrante isolado, \(I=a^{7/3}\).

Palavras: integral de linha astroide x^(2/3)+y^(2/3)=a^(2/3) parametrização a cos^3 t a sen^3 t ds = 3a |sen t cos t| simetria quatro quadrantes 4 a^(7/3) exercício 6.17

## c3-l2-6-17-4-circunferencia | exercicio | Exercício 6.17.4: ∫ x² ds na circunferência x² + y² + z² = a², x + y + z = 0
Páginas: 11-12
Enunciado:
Calcule \(\int_\Gamma x^2\,ds\), onde \(\Gamma\) é a circunferência \(x^2+y^2+z^2 = a^2\), \(x+y+z = 0\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Parametrize a circunferência no plano inclinado em uma base ortonormal.

**Passo 1 — Desenvolvimento da transcrição**

Proposta de parametrização: \(x + y + z = 0 \Rightarrow z = -x - y\). Substituindo na esfera: \(x^2 + y^2 + (-x-y)^2 = a^2 \Rightarrow 2x^2 + 2(y^2 + xy) = a^2\). Completando o quadrado, \(y^2 + xy = \left(y + \frac{x}{2}\right)^2 - \frac{x^2}{4}\), logo
\[2\left(y + \frac{x}{2}\right)^2 + \frac{3x^2}{2} = a^2\]
\(\therefore\) \(x(t) = \frac{2a}{\sqrt6}\cos t\), \(y(t) = -\frac{a}{\sqrt6}\cos t + \frac{a}{\sqrt2}\operatorname{sen}t\), \(z(t) = -\frac{a}{\sqrt6}\cos t - \frac{a}{\sqrt2}\operatorname{sen}t\), \(0\le t\le2\pi\).
\(dx = -\frac{2a}{\sqrt6}\operatorname{sen}t\,dt \Rightarrow dx^2 = \frac{2a^2}{3}\operatorname{sen}^2t\,dt^2\); \(dy = \left(\frac{a}{\sqrt6}\operatorname{sen}t + \frac{a}{\sqrt2}\cos t\right)dt \Rightarrow dy^2 = \left(\frac{a^2}{6}\operatorname{sen}^2t + \frac{a^2}{\sqrt3}\operatorname{sen}t\cos t + \frac{a^2}{2}\cos^2t\right)dt^2\); \(dz = \left(\frac{a}{\sqrt6}\operatorname{sen}t - \frac{a}{\sqrt2}\cos t\right)dt \Rightarrow dz^2 = \left(\frac{a^2}{6}\operatorname{sen}^2t - \frac{a^2}{\sqrt3}\operatorname{sen}t\cos t + \frac{a^2}{2}\cos^2t\right)dt^2\).
\[ds = \sqrt{a^2\left(\frac23 + \frac16 + \frac16\right)\operatorname{sen}^2t + a^2\left(\frac12 + \frac12\right)\cos^2t}\,dt = \sqrt{a^2\operatorname{sen}^2t + a^2\cos^2t}\,dt = a\,dt\]
Substituindo na integral:
\[\int_\Gamma x^2\,ds = \int_0^{2\pi}\left(\frac{2a}{\sqrt6}\cos t\right)^2a\,dt = \frac{2a^3}{3}\int_0^{2\pi}\cos^2t\,dt = \frac{2a^3}{3}\int_0^{2\pi}\frac{1+\cos(2t)}{2}\,dt = \frac{2a^3}{3}\left(\left[\frac t2\right]_0^{2\pi} + \left[\frac{\operatorname{sen}(2t)}{4}\right]_0^{2\pi}\right) = \frac{2a^3}{3}\cdot\pi = \frac{2\pi a^3}{3}\]
[Nota da transcrição: no manuscrito, a linha do completamento de quadrado aparece como "\(2(y + \frac{x}{2}) + \frac{3x^2}{2} = a^2\)", sem o expoente 2 no parêntese; a forma correta está acima. Conferência por simetria: \(\int_\Gamma x^2\,ds = \frac13\int_\Gamma(x^2+y^2+z^2)\,ds = \frac13a^2\cdot2\pi a = \frac{2\pi a^3}{3}\).]

**Passo 2 —** Tome \(u=(2,-1,-1)/\sqrt6\), \(v=(0,1,-1)/\sqrt2\). Ambos pertencem ao plano, têm norma \(1\) e são ortogonais. Daí \(x=2a\cos t/\sqrt6\) e \(ds=a\,dt\).

**Verificação:** A permutação cíclica de \((x,y,z)\) preserva a circunferência e o comprimento; então três cópias da integral somam \(a^2(2\pi a)\).

**Resposta:** \(\displaystyle\int_\Gamma x^2\,ds=2\pi a^3/3\).

Palavras: integral de linha circunferência interseção esfera e plano x+y+z=0 parametrização completar quadrado ds = a dt x^2 ds 2 pi a^3/3 simetria exercício 6.17

## c3-l2-6-17-5-helice-conica | exercicio | Exercício 6.17.5: ∫ z ds na hélice cônica x = t cos t, y = t sen t, z = t, 0 ≤ t ≤ t₀
Páginas: 12
Enunciado:
Calcule \(\int_\Gamma z\,ds\), onde \(\Gamma\) é a hélice cônica \(x = t\cos t\), \(y = t\operatorname{sen}t\), \(z = t\) (\(0\le t\le t_0\)).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Para a integral escalar, multiplique \(z=t\) pela norma de \(r'(t)\).

**Passo 1 — Desenvolvimento da transcrição**

Parametrização: \(x = t\cos t \Rightarrow dx = (\cos t - t\operatorname{sen}t)\,dt\); \(y = t\operatorname{sen}t \Rightarrow dy = (\operatorname{sen}t + t\cos t)\,dt\); \(z = t \Rightarrow dz = 1\,dt\); \(0\le t\le t_0\).
\[ds = \sqrt{(\cos t - t\operatorname{sen}t)^2 + (\operatorname{sen}t + t\cos t)^2 + 1}\,dt = \sqrt{(\cos^2t + \operatorname{sen}^2t) + t^2(\operatorname{sen}^2t + \cos^2t) + 1}\,dt = \sqrt{2 + t^2}\,dt\]
Substituindo na integral (\(u = t^2 + 2\), \(du = 2t\,dt\), \(\frac{du}{2} = t\,dt\)):
\[\int_\Gamma z\,ds = \int_0^{t_0}t\sqrt{t^2+2}\,dt = \int u^{1/2}\frac{du}{2} = \frac12\left[\frac{2(t^2+2)^{3/2}}{3}\right]_0^{t_0} = \frac12\left[\frac{2(t_0^2+2)^{3/2}}{3} - \frac{2(0+2)^{3/2}}{3}\right] = \frac{(t_0^2+2)^{3/2} - 2^{3/2}}{3}\]

**Passo 2 —** Os termos mistos de \((\cos t-t\sin t)^2+(\sin t+t\cos t)^2\) são opostos e somam zero. O resto é \(1+t^2\); a derivada de \(z\) acrescenta \(1\).

**Verificação:** Derivando \((t^2+2)^{3/2}/3\), a cadeia dá \((1/3)(3/2)(t^2+2)^{1/2}(2t)=t\sqrt{t^2+2}\). Em \(t_0=0\) o resultado zera.

**Resposta:** \(\big((t_0^2+2)^{3/2}-2^{3/2}\big)/3\).

Palavras: integral de linha hélice cônica t cos t t sen t z ds = sqrt(2+t^2) substituição u = t^2+2 ((t0^2+2)^(3/2) - 2^(3/2))/3 exercício 6.17

## c3-l2-6-18-enunciados | exercicio | Exercício 6.18: integrais de linha de segundo tipo (enunciados; itens 3 e 5 resolvidos em complemento)
Páginas: 12
Enunciado:
Calcule as seguintes integrais de linha de segundo tipo: 1. \(\int_\Gamma(x^2-2xy)\,dx + (y^2-2xy)\,dy\), onde \(\Gamma\) é a parábola \(y = x^2\) (\(-1\le x\le1\)). 2. \(\int_\Gamma(x^2+y^2)\,dx + (x^2-y^2)\,dy\), onde \(\Gamma\) é um arco da cicloide \(x = a(t-\operatorname{sen}t)\), \(y = a(1-\cos t)\) (\(0\le t\le2\pi\)). 3. \(\int_\Gamma y^2\,dx + 2xy\,dy\), onde \(\Gamma\) é a circunferência \(x^2+y^2 = a^2\). 4. \(\int_\Gamma\frac{y\,dx + x\,dy}{x^2+y^2}\), onde \(\Gamma\) é a reta \(y = x\), de \(x = 1\) até \(x = 2\). 5. \(\int_\Gamma yz\,dx + xz\,dy + xy\,dz\), onde \(\Gamma\) é a hélice \(x = a\cos t\), \(y = a\operatorname{sen}t\), \(z = kt\) (\(0\le t\le2\pi\)). 6. \(\int_\Gamma(4xy - 3x^2z^2 + 1)\,dx + (2x^2+2)\,dy - (2x^3z + 3z^2)\,dz\), onde \(\Gamma\) é a hélice \(x = \cos t\), \(y = \operatorname{sen}t\), \(z = 6t\) (\(0\le t\le\pi\)).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Procure uma diferencial exata nos itens 3 e 5 para evitar parametrizar todas as coordenadas.

**Passo 1 — Desenvolvimento da transcrição**

Os itens 1, 2, 4 e 6 estão resolvidos no arquivo (ver os itens seguintes). Os itens 3 e 5 não foram resolvidos no arquivo; segue o complemento.
Complemento, item 3: \(\frac{\partial(y^2)}{\partial y} = 2y = \frac{\partial(2xy)}{\partial x}\), e o campo \((y^2, 2xy) = \nabla(xy^2)\) está definido em todo o plano. Como a circunferência é uma curva fechada, \(\oint_\Gamma y^2\,dx + 2xy\,dy = 0\).
Complemento, item 5: \(yz\,dx + xz\,dy + xy\,dz = d(xyz)\); logo a integral é \(xyz\) avaliado entre os extremos \(t = 0\), ponto \((a, 0, 0)\), e \(t = 2\pi\), ponto \((a, 0, 2\pi k)\). Em ambos \(y = 0\), então \(\int_\Gamma yz\,dx + xz\,dy + xy\,dz = 0 - 0 = 0\).

**Passo 2 —** No item 3, \(d(xy^2)=y^2\,dx+2xy\,dy\). No item 5, a regra do produto dá \(d(xyz)=yz\,dx+xz\,dy+xy\,dz\).

**Verificação:** No item 3 o ponto final é o inicial. No item 5 os pontos diferem em \(z\), mas têm \(y=0\), de modo que o potencial vale zero em ambos.

**Resposta:** Itens 3 e 5: integral igual a \(0\). Os demais itens têm resoluções próprias.

Palavras: integral de linha de segundo tipo trabalho campo vetorial P dx + Q dy parábola cicloide circunferência campo conservativo d(xyz) hélice exercício 6.18

## c3-l2-6-18-1-parabola | exercicio | Exercício 6.18.1: ∫ (x² − 2xy) dx + (y² − 2xy) dy na parábola y = x², −1 ≤ x ≤ 1
Páginas: 12-13
Enunciado:
Calcule \(\int_\Gamma(x^2-2xy)\,dx + (y^2-2xy)\,dy\), onde \(\Gamma\) é a parábola \(y = x^2\) (\(-1\le x\le1\)).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Parametrize a parábola com \(x=t\) e mantenha a orientação de \(x=-1\) para \(x=1\).

**Passo 1 — Desenvolvimento da transcrição**

Parametrização: \(x = t \Rightarrow dx = 1\,dt\); \(y = t^2 \Rightarrow dy = 2t\,dt\); \(-1\le t\le1\).
Substituindo na integral:
\[\int_{-1}^{1}(t^2 - 2t^3)\cdot1\,dt + (t^4 - 2t^3)\cdot2t\,dt = \int_{-1}^{1}(t^2 - 2t^3 + 2t^5 - 4t^4)\,dt\]
Os termos \(t^3\) e \(t^5\) são ímpares e estão no intervalo simétrico \([-1, 1]\), logo zeram:
\[= 2\int_0^1(t^2 - 4t^4)\,dt = 2\left[\frac{t^3}{3} - \frac{4t^5}{5}\right]_0^1 = 2\left(\frac13 - \frac45\right) = 2\left(-\frac{7}{15}\right) = -\frac{14}{15}\]

**Passo 2 —** Com \(y=t^2\), \(dy=2t\,dt\). Os coeficientes são \(P=t^2-2t^3\) e \(Q=t^4-2t^3\); portanto \(P+2tQ=t^2-2t^3+2t^5-4t^4\).

**Verificação:** A parte ímpar cancela em \([-1,1]\); a parte par dá \(2(1/3-4/5)\). A orientação invertida trocaria o sinal.

**Resposta:** \(-14/15\).

Palavras: integral de linha segundo tipo parábola y = x^2 parametrização x = t funções ímpares intervalo simétrico -14/15 exercício 6.18

## c3-l2-6-18-2-cicloide | exercicio | Exercício 6.18.2: ∫ (x² + y²) dx + (x² − y²) dy num arco da cicloide
Páginas: 13-14
Enunciado:
Calcule \(\int_\Gamma(x^2+y^2)\,dx + (x^2-y^2)\,dy\), onde \(\Gamma\) é um arco da cicloide \(x = a(t - \operatorname{sen}t)\), \(y = a(1-\cos t)\) (\(0\le t\le2\pi\)).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Substitua a parametrização da cicloide na integral e avalie termos trigonométricos em um período completo.

**Passo 1 — Desenvolvimento da transcrição**

Parametrização: \(x = a(t - \operatorname{sen}t) \Rightarrow dx = a(1-\cos t)\,dt\), \(x^2 = a^2(t^2 - 2t\operatorname{sen}t + \operatorname{sen}^2t)\); \(y = a(1-\cos t) \Rightarrow dy = a\operatorname{sen}t\,dt\), \(y^2 = a^2(1 - 2\cos t + \cos^2t)\); \(0\le t\le2\pi\).
Substituindo na integral (usando \(\operatorname{sen}^2t + \cos^2t = 1\) no primeiro parêntese e \(\operatorname{sen}^2t - 1 = -\cos^2t\) no segundo):
\[a^3\int_0^{2\pi}\left[(t^2 - 2t\operatorname{sen}t + 2 - 2\cos t)(1-\cos t) + (t^2 - 2t\operatorname{sen}t - 2\cos^2t + 2\cos t)\operatorname{sen}t\right]dt\]
[Nota da transcrição: no manuscrito o segundo parêntese aparece como \((t^2 - 2t\operatorname{sen}t - 2\cos^2t)\operatorname{sen}t\), sem o termo \(+2\cos t\); esse termo dá \(\int_0^{2\pi}2\cos t\operatorname{sen}t\,dt = 0\), então não altera o resultado.]
Expandindo e usando \(2t\operatorname{sen}t\cos t = t\operatorname{sen}(2t)\), \(2\cos^2t = 1 + \cos(2t)\), \(2t\operatorname{sen}^2t = t(1-\cos(2t))\):
\[a^3\int_0^{2\pi}\Big[\underbrace{t^2}_{I_1}\underbrace{-t^2\cos t}_{I_2}\underbrace{-2t\operatorname{sen}t}_{I_3} + \underbrace{t\operatorname{sen}(2t)}_{I_4} + \underbrace{3}_{I_5}\underbrace{-4\cos t}_{I_6} + \underbrace{\cos(2t)}_{I_7} + \underbrace{t^2\operatorname{sen}t}_{I_8}\underbrace{-t}_{I_9} + t\cos(2t)\underbrace{-2\operatorname{sen}t\cos^2t}_{I_{10}}\Big]dt\]
As integrais (por partes quando preciso) ficam separadas, para facilitar o cálculo:
\(I_1 = \frac{t^3}{3}\); \(I_2 = -\int t^2\cos t\,dt = -(t^2\operatorname{sen}t + 2t\cos t - 2\operatorname{sen}t)\); \(I_3 = -2\int t\operatorname{sen}t\,dt = -2(-t\cos t + \operatorname{sen}t) = 2t\cos t - 2\operatorname{sen}t\); \(I_4 = \int t\operatorname{sen}(2t)\,dt = -\frac{t\cos(2t)}{2} + \frac{\operatorname{sen}(2t)}{4}\); \(I_5 = 3t\); \(I_6 = -4\operatorname{sen}t\); \(I_7 = \frac{\operatorname{sen}(2t)}{2}\); \(I_8 = \int t^2\operatorname{sen}t\,dt = -t^2\cos t + 2t\operatorname{sen}t + 2\cos t\); \(I_9 = -\frac{t^2}{2}\); \(\int t\cos(2t)\,dt = \frac{t\operatorname{sen}(2t)}{2} + \frac{\cos(2t)}{4}\); \(I_{10} = -2\int\operatorname{sen}t\cos^2t\,dt = \frac{2\cos^3t}{3}\) (com \(u = \cos t\)).
Voltando para a integral e avaliando entre \(0\) e \(2\pi\): nos limites \(0\) e \(2\pi\), todos os senos são zero e todos os cossenos são 1; os termos que contêm apenas cossenos têm o mesmo valor nos dois extremos e se cancelam na subtração. Portanto:
\[a^3\left[\frac{(2\pi)^3}{3} - \frac{2\pi}{2} + 3(2\pi) - (2\pi)^2 - \frac{(2\pi)^2}{2}\right] = a^3\left[\frac{8\pi^3}{3} - 6\pi^2 + 5\pi\right]\]
O manuscrito anota: "Diferente do gabarito!". [Nota da transcrição: o valor \(a^3\left(\frac{8\pi^3}{3} - 6\pi^2 + 5\pi\right)\approx39{,}17\,a^3\) foi conferido por integração numérica direta da integral original e está correto; a divergência é do gabarito. Na linha de \(I_8\) o manuscrito escreve "\(2t\operatorname{sen}(2t)\)" no lugar de \(2t\operatorname{sen}t\), sem efeito no resultado.]

**Passo 2 —** Escrevendo \(u=t-\sin t\), \(v=1-\cos t\), o fator \(a^3\) sai da integral, e o integrando restante é \((u^2+v^2)v+(u^2-v^2)\sin t\). Assim é possível verificar o polinômio e os termos periódicos sem perder o fator de escala.

**Verificação:** Em \(a=1\), a quadratura da expressão acima dá aproximadamente \(39{,}17\), como a conta exata. O fator \(a^3\) é coerente com coeficientes quadráticos multiplicados por diferenciais de comprimento.

**Resposta:** \(a^3(8\pi^3/3-6\pi^2+5\pi)\).

Palavras: integral de linha segundo tipo cicloide a(t - sen t) a(1 - cos t) integração por partes t^2 cos t a^3(8 pi^3/3 - 6 pi^2 + 5 pi) diferente do gabarito exercício 6.18

## c3-l2-6-18-4-reta | exercicio | Exercício 6.18.4: ∫ (y dx + x dy)/(x² + y²) na reta y = x, de x = 1 até x = 2
Páginas: 14
Enunciado:
Calcule \(\int_\Gamma\frac{y\,dx + x\,dy}{x^2+y^2}\), onde \(\Gamma\) é a reta \(y = x\), de \(x = 1\) até \(x = 2\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Na reta \(y=x\), use o mesmo parâmetro em ambas as coordenadas.

**Passo 1 — Desenvolvimento da transcrição**

Parametrização: \(x = t \Rightarrow dx = dt\); \(y = t \Rightarrow dy = dt\); \(t = 1\) a \(t = 2\).
\[\int_1^2\frac{t\,dt + t\,dt}{t^2+t^2} = \int_1^2\frac{2t}{2t^2}\,dt = \int_1^2\frac1t\,dt = [\ln t]_1^2 = \ln2 - \ln1 = \ln2\]

**Passo 2 —** De \(x=y=t\), o numerador é \(t\,dt+t\,dt\), e o denominador \(2t^2\). Dividindo para \(t>0\), o integrando fica \(dt/t\).

**Verificação:** O integrando é positivo em todo \([1,2]\), e \(\ln2-\ln1>0\), coerente com a orientação crescente.

**Resposta:** \(\ln2\).

Palavras: integral de linha segundo tipo reta y = x (y dx + x dy)/(x^2+y^2) ln 2 exercício 6.18

## c3-l2-6-18-6-helice-conservativo | exercicio | Exercício 6.18.6: integral de um campo conservativo ao longo da hélice x = cos t, y = sen t, z = 6t, 0 ≤ t ≤ π
Páginas: 14-15
Enunciado:
Calcule \(\int_\Gamma(4xy - 3x^2z^2 + 1)\,dx + (2x^2+2)\,dy - (2x^3z + 3z^2)\,dz\), onde \(\Gamma\) é a hélice \(x = \cos t\), \(y = \operatorname{sen}t\), \(z = 6t\) (\(0\le t\le\pi\)).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use independência do caminho para trocar a hélice por trechos mais simples e verifique pelo potencial.

**Passo 1 — Desenvolvimento da transcrição**

Parametrização: \(x = \cos t \Rightarrow dx = -\operatorname{sen}t\,dt\); \(y = \operatorname{sen}t \Rightarrow dy = \cos t\,dt\); \(z = 6t \Rightarrow dz = 6\,dt\); \(0\le t\le\pi\).
\(\int_\Gamma\langle(F_1, F_2, F_3), d\vec r\rangle\), com \(F_1 = 4xy - 3x^2z^2 + 1\), \(F_2 = 2x^2 + 2\), \(F_3 = -2x^3z - 3z^2\).
Os extremos da hélice são \(A = r(0) = (1, 0, 0)\) e \(C = r(\pi) = (-1, 0, 6\pi)\). [Figura: a hélice de \(A\) até \(C\) e o caminho poligonal \(A\to B\to C\), com \(B = (-1, 0, 0)\).]
Verificando que \(\vec F\) é conservativo: \(\frac{\partial F_1}{\partial y} = \frac{\partial F_2}{\partial x} \Rightarrow 4x = 4x\); \(\frac{\partial F_2}{\partial z} = \frac{\partial F_3}{\partial y} \Rightarrow 0 = 0\); \(\frac{\partial F_1}{\partial z} = \frac{\partial F_3}{\partial x} \Rightarrow -6x^2z = -6x^2z\). \(\therefore\) As derivadas coincidem e o domínio é simplesmente conexo, logo é conservativo, e a integral não depende do caminho:
\[\int_{A\to C\ (\text{hélice})}\langle F, dr\rangle = \underbrace{\int_{A\to B}\langle F, dr\rangle}_{I_1} + \underbrace{\int_{B\to C}\langle F, dr\rangle}_{I_2}\]
Trecho de \(A\) até \(B\): \(x\) varia de \(1\) a \(-1\); \(y = 0 \Rightarrow dy = 0\); \(z = 0 \Rightarrow dz = 0\).
\[I_1 = \int_1^{-1}F_1\,dx = \int_1^{-1}(4x\cdot0 - 3x^2\cdot0^2 + 1)\,dx = \int_1^{-1}dx = [x]_1^{-1} = -2\]
Trecho de \(B\) para \(C\): \(x = -1 \Rightarrow dx = 0\); \(y = 0 \Rightarrow dy = 0\); \(z\) varia de \(0\) a \(6\pi\).
\[I_2 = \int_0^{6\pi}F_3\,dz = \int_0^{6\pi}\left(-2(-1)^3z - 3z^2\right)dz = \int_0^{6\pi}(2z - 3z^2)\,dz = \left[z^2 - z^3\right]_0^{6\pi} = 36\pi^2 - 216\pi^3\]
\[\therefore\ I_1 + I_2 = -2 + 36\pi^2 - 216\pi^3\]
[Nota da transcrição: conferido com a função potencial \(f = 2x^2y - x^3z^2 + x + 2y - z^3\): \(f(C) - f(A) = (36\pi^2 - 1 - 216\pi^3) - 1 = -2 + 36\pi^2 - 216\pi^3\).]

**Passo 2 —** Na hélice, \(r(0)=(1,0,0)\) e \(r(\pi)=(-1,0,6\pi)\). O percurso alternativo separa o deslocamento em \(x\) do deslocamento em \(z\). O primeiro produz \(-2\), e o segundo dá \((6\pi)^2-(6\pi)^3\).

**Verificação:** No potencial anotado, em \(y=0\) fica \(U=-x^3z^2+x-z^3\); a diferença é \((36\pi^2-1-216\pi^3)-1\).

**Resposta:** \(-2+36\pi^2-216\pi^3\).

Palavras: campo conservativo independência do caminho hélice caminho poligonal A B C função potencial -2 + 36 pi^2 - 216 pi^3 exercício 6.18

## c3-l2-6-19-green-quarto-circulo | exercicio | Exercício 6.19: ∮ eˣ sen y dx + (eˣ cos y + 2x) dy no setor do 2º quadrante do círculo x² + y² = 4 (Green: 2π)
Páginas: 15
Enunciado:
Calcular \(\oint_C\left[e^x\operatorname{sen}(y)\,dx + (e^x\cos(y) + 2x)\,dy\right]\), onde \(C\) é o arco de circunferência \(x^2+y^2 = 4\), no segundo quadrante, juntamente com os eixos \(x = 0\) e \(y = 0\), orientado no sentido anti-horário. Observe que \(C\) é uma curva fechada.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use Green para trocar a circulação por uma integral dupla sobre o setor.

**Passo 1 — Desenvolvimento da transcrição**

Podemos tentar o teorema da circulação fechada (\(\oint\langle F, dr\rangle = 0\)). Primeiro, provamos que ele é conservativo: \(F = (F_1, F_2) = (e^x\operatorname{sen}(y),\ e^x\cos(y) + 2x) \Rightarrow \frac{\partial F_1}{\partial y} = e^x\cos(y)\) e \(\frac{\partial F_2}{\partial x} = e^x\cos(y) + 2\). \(\therefore\) Não é conservativo.
Mas como é um circuito fechado, podemos aplicar o teorema de Green:
\[\oint_C P\,dx + Q\,dy = \iint_D\left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dA = \iint_D\left(e^x\cos(y) + 2 - e^x\cos(y)\right)dA = \iint_D2\,dA\]
Propondo uma parametrização para \(x^2+y^2 = 4\): \(x = 2\cos t\), \(y = 2\operatorname{sen}t\); em polares, \(0\le r\le2\), \(\frac{\pi}{2}\le\theta\le\pi\) [figura: o quarto de disco no 2º quadrante]:
\[\int_{\pi/2}^{\pi}\int_0^2 2r\,dr\,d\theta = \int_{\pi/2}^{\pi}[r^2]_0^2\,d\theta = \int_{\pi/2}^{\pi}4\,d\theta = [4\theta]_{\pi/2}^{\pi} = 4\pi - 2\pi = 2\pi\]

**Passo 2 —** A derivada de \(Q=e^x\cos y+2x\) em \(x\) tem o termo \(+2\). Ao subtrair \(P_y=e^x\cos y\), sobra uma constante. Em polares a integral interna é \(\int_0^2 2r\,dr=4\).

**Verificação:** Um quarto de disco de raio \(2\) tem área \(\pi\), então integrar a constante \(2\) sobre ele dá \(2\pi\).

**Resposta:** A circulação positiva é \(2\pi\).

Palavras: teorema de Green circulação curva fechada quarto de círculo segundo quadrante não conservativo Q_x - P_y = 2 área 2 pi exercício 6.19

## c3-l2-6-20-1-area-green | exercicio | Exercício 6.20.1: área pelo teorema de Green da região limitada por y = −x, y = 1/2, x = 0 e y = 2 − x² (25/24)
Páginas: 16-17
Enunciado:
Use o teorema de Green para encontrar a área da região \(D\) limitada pelas curvas \(y = -x\), \(y = 1/2\), \(x = 0\) e \(y = 2 - x^2\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Calcule a área pela integral orientada \(\oint x\,dy\).

**Passo 1 — Desenvolvimento da transcrição**

\(A(D) = \oint_{\gamma^+}x\,dy\) (\(\gamma^+\): sentido anti-horário).
[Gráfico: a parábola \(y = 2 - x^2\), a reta \(y = -x\), a reta \(y = \frac12\) e o eixo \(y\); a região hachurada fica no 2º quadrante, com vértices \(B\), \(C\), \(D\), \(A\).]
Vértices: \(C = (0, \frac12)\), \(D = (0, 2)\), \(B = (-\frac12, \frac12)\) (pois \(y = -x\) e \(\frac12 = -x \Rightarrow x = -\frac12\)). \(A\): \(-x = 2 - x^2 \Rightarrow x^2 - x - 2 = 0 \Rightarrow x = \frac{1\pm3}{2} = 2\) ou \(-1\); como estamos no 2º quadrante, pegamos \(x = -1\), e \(y = -(-1) = 1\): \(A = (-1, 1)\).
\[\text{Área}(D) = \oint_{\gamma_1\cup\gamma_2\cup\gamma_3\cup\gamma_4}x\,dy = \int_{\gamma_1}x\,dy + \int_{\gamma_2}x\,dy + \int_{\gamma_3}x\,dy + \int_{\gamma_4}x\,dy\]
\(\gamma_1\): \(B\to C\), de \((-\frac12, \frac12)\) a \((0, \frac12)\); \(x\) varia, \(y = \frac12\) não varia, \(dy = 0\): \(\int_{\gamma_1}x\,dy = 0\).
\(\gamma_2\): \(C\to D\), de \((0, \frac12)\) a \((0, 2)\); \(x = 0\): \(\int_{\gamma_2}0\,dy = 0\).
\(\gamma_3\): \(D\to A\), de \((0,2)\) a \((-1,1)\), sobre \(y = 2 - x^2\): \(x = t \Rightarrow dx = dt\), \(y = 2 - t^2 \Rightarrow dy = -2t\,dt\), \(t\) de \(0\) a \(-1\):
\[\int_0^{-1}t(-2t)\,dt = -2\left[\frac{t^3}{3}\right]_0^{-1} = -2\cdot\left(-\frac13\right) = \frac23\]
\(\gamma_4\): \(A\to B\), de \((-1,1)\) a \((-\frac12, \frac12)\), sobre \(y = -x \Rightarrow dy = -dx\):
\[\int_{\gamma_4}x(-dx) = -\int_{-1}^{-1/2}x\,dx = -\left[\frac{x^2}{2}\right]_{-1}^{-1/2} = -\left(\frac18 - \frac12\right) = \frac38\]
\[\therefore\ \oint_{\gamma^+}x\,dy = 0 + 0 + \frac23 + \frac38 = \frac{25}{24}\]
[Nota da transcrição: conferido por integral dupla direta: \(\int_{-1}^{-1/2}(2 - x^2 + x)\,dx + \int_{-1/2}^{0}\left(\frac32 - x^2\right)dx = \frac13 + \frac{17}{24} = \frac{25}{24}\).]

**Passo 2 —** Os lados \(y=1/2\) e \(x=0\) têm, respectivamente, \(dy=0\) e \(x=0\). Na parábola \(dy=-2x\,dx\), e na reta \(y=-x\) temos \(dy=-dx\). Mantendo as orientações, as duas contribuições não nulas são \(2/3\) e \(3/8\).

**Verificação:** A soma é \(16/24+9/24\). Fatias verticais dão a mesma área, com troca de limite inferior em \(x=-1/2\).

**Resposta:** Área \(25/24\).

Palavras: área pelo teorema de Green A = ∮ x dy curva fechada por partes parábola y = 2 - x^2 reta y = -x interseção 25/24 exercício 6.20

## c3-l2-6-20-2-area-elipse-circulo | exercicio | Exercício 6.20.2: área entre a elipse x² + 4y² = 16 e a circunferência de raio 4 no 1º quadrante (Green: 2π)
Páginas: 17
Enunciado:
Use o teorema de Green para encontrar a área da região \(D\) do primeiro quadrante limitada internamente pela elipse \(x^2 + 4y^2 = 16\) e externamente pela circunferência de raio 4 e centro na origem.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Aplique Green com \(\oint x\,dy\) e percorra a borda interna no sentido oposto ao da externa.

**Passo 1 — Desenvolvimento da transcrição**

\(x^2 + 4y^2 = 16 \Rightarrow \frac{x^2}{16} + \frac{y^2}{4} = 1 \Rightarrow \frac{x^2}{4^2} + \frac{y^2}{2^2} = 1\). [Gráfico: a circunferência \(x^2+y^2 = 16\) e a elipse, que se tocam em \(A = (4,0)\); \(B = (0,4)\) e \(C = (0,2)\).]
\[\text{Área}(D) = \oint_{\gamma_1\cup\gamma_2\cup\gamma_3}x\,dy = \int_{\gamma_1}x\,dy + \int_{\gamma_2}x\,dy + \int_{\gamma_3}x\,dy\]
\(\gamma_1\): \(A\to B\), de \((4,0)\) a \((0,4)\): \(x = 4\cos t\), \(y = 4\operatorname{sen}t \Rightarrow dy = 4\cos t\,dt\), \(0\le t\le\frac{\pi}{2}\):
\[\int_0^{\pi/2}4\cos t\cdot4\cos t\,dt = 16\int_0^{\pi/2}\frac{1+\cos(2t)}{2}\,dt = \frac{16}{2}\left[\frac{\pi}{2} + \left[\frac{\operatorname{sen}(2t)}{2}\right]_0^{\pi/2}\right] = 8\left[\frac{\pi}{2} + 0\right] = 4\pi\]
\(\gamma_2\): \(B\to C\), de \((0,4)\) a \((0,2)\); \(x = 0\): \(\int_{\gamma_2}0\,dy = 0\).
\(\gamma_3\): \(C\to A\), de \((0,2)\) a \((4,0)\): \(x = 4\cos t\), \(y = 2\operatorname{sen}t \Rightarrow dy = 2\cos t\,dt\), \(t\) de \(\frac{\pi}{2}\) a \(0\):
\[\int_{\pi/2}^{0}4\cos t\cdot2\cos t\,dt = \frac82\left[\int_{\pi/2}^{0}dt + \int_{\pi/2}^{0}\cos(2t)\,dt\right] = 4\left[-\frac{\pi}{2} + 0\right] = -2\pi\]
\[\therefore\ \oint x\,dy = 4\pi + 0 - 2\pi = 2\pi\]
(Conferência: \(\frac{\pi\cdot4^2}{4} - \frac{\pi\cdot4\cdot2}{4} = 4\pi - 2\pi = 2\pi\).)

**Passo 2 —** No arco externo \(x=4\cos t,\ y=4\sin t\), \(x\,dy=16\cos^2t\,dt\). No interno \(x=4\cos t,\ y=2\sin t\), \(x\,dy=8\cos^2t\,dt\), mas os limites vêm invertidos. Em \([0,\pi/2]\), \(\int\cos^2t\,dt=\pi/4\).

**Verificação:** As áreas de um quarto do círculo e da elipse são \(4\pi\) e \(2\pi\). Subtrair a menor da maior dá o mesmo resultado.

**Resposta:** Área \(2\pi\).

Palavras: área pelo teorema de Green elipse x^2 + 4y^2 = 16 circunferência raio 4 primeiro quadrante parametrização 4 cos t 2 sen t 2 pi exercício 6.20

## c3-l2-6-21-semianel | exercicio | Exercício 6.21: ∮ y² dx + 3xy dy na fronteira do semianel 1 ≤ x² + y² ≤ 9, y ≥ 0 (52/3)
Páginas: 18
Enunciado:
Calcule a integral \(\oint_c(y^2\,dx + 3xy\,dy)\), onde \(c\) é a curva que define a fronteira da região semianular \(D\) contida no semiplano superior entre os círculos \(x^2+y^2 = 1\) e \(x^2+y^2 = 9\). A curva é percorrida no sentido anti-horário.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Oriente os dois arcos com a região sempre à esquerda e confira a conta pelo teorema de Green.

**Passo 1 — Desenvolvimento da transcrição**

[Gráfico: o semianel superior; \(\gamma_1\) é o semicírculo externo de \(A = (3,0)\) a \(B = (-3,0)\); \(\gamma_2\) o segmento de \((-3,0)\) a \((-1,0)\); \(\gamma_3\) o semicírculo interno de \((-1,0)\) a \((1,0)\); \(\gamma_4\) o segmento de \((1,0)\) a \((3,0)\).]
\[\oint_{\gamma_1\cup\gamma_2\cup\gamma_3\cup\gamma_4}y^2\,dx + 3xy\,dy = \int_{\gamma_1}\delta + \int_{\gamma_2}\delta + \int_{\gamma_3}\delta + \int_{\gamma_4}\delta,\qquad \delta = y^2\,dx + 3xy\,dy\]
\(\gamma_1\): \(x = 3\cos t \Rightarrow dx = -3\operatorname{sen}t\,dt\), \(y = 3\operatorname{sen}t \Rightarrow dy = 3\cos t\,dt\), \(0\le t\le\pi\):
\[\int_0^{\pi}\left[9\operatorname{sen}^2t(-3\operatorname{sen}t) + 3(3\cos t)(3\operatorname{sen}t)(3\cos t)\right]dt = \int_0^{\pi}(-27\operatorname{sen}^3t + 81\cos^2t\operatorname{sen}t)\,dt = 27\int_0^{\pi}\operatorname{sen}t(-1 + 4\cos^2t)\,dt\]
(usando \(-\operatorname{sen}^2t = -1 + \cos^2t\)). Com \(u = \cos t\), \(-du = \operatorname{sen}t\,dt\):
\[27\left[-\frac{4\cos^3t}{3} + \cos t\right]_0^{\pi} = 27\left[\left(\frac43 - 1\right) - \left(-\frac43 + 1\right)\right] = 27\cdot\frac23 = 18\]
\(\gamma_2\): \(x\) varia de \(-3\) a \(-1\), \(y = 0\): \(\int_{\gamma_2}y^2\,dx + 3xy\,dy = 0\).
\(\gamma_3\): \(x = \cos t \Rightarrow dx = -\operatorname{sen}t\,dt\), \(y = \operatorname{sen}t \Rightarrow dy = \cos t\,dt\), percorrido no sentido horário, de \(t = \pi\) até \(t = 0\):
\[\int_{\pi}^{0}(-\operatorname{sen}^3t + 3\cos^2t\operatorname{sen}t)\,dt = \int_{\pi}^{0}\operatorname{sen}t(-1 + 4\cos^2t)\,dt = \left[-\frac{4\cos^3t}{3} + \cos t\right]_{\pi}^{0} = \left(-\frac43 + 1\right) - \left(\frac43 - 1\right) = -\frac23\]
\(\gamma_4\): \(x\) varia de \(1\) a \(3\), \(y = 0\): \(\int_{\gamma_4} = 0\).
\[\text{Logo, }\oint y^2\,dx + 3xy\,dy = 18 + 0 - \frac23 + 0 = \frac{52}{3}\]
[Nota da transcrição: no manuscrito o trecho \(\gamma_3\) aparece com limites "\(\pi\le t\le\frac{\pi}{2}\)" e valor \(+\frac23\), e a soma final é escrita "\(18 + 0 + \frac23 + 0 = \frac{52}{3}\)". O semicírculo interno vai de \(t = \pi\) a \(t = 0\) e dá \(-\frac23\); o resultado \(\frac{52}{3}\) está correto e coincide com Green: \(\iint_D\left(\frac{\partial(3xy)}{\partial x} - \frac{\partial(y^2)}{\partial y}\right)dA = \iint_D y\,dA = \int_0^{\pi}\int_1^3 r^2\operatorname{sen}\theta\,dr\,d\theta = 2\cdot\frac{26}{3} = \frac{52}{3}\).]

**Passo 2 —** Nos trechos em \(y=0\), os coeficientes desaparecem. No arco de raio \(R\), \(x=R\cos t,\ y=R\sin t\). O integrando é \(R^3(-\sin^3t+3\sin t\cos^2t)\,dt\). Em \(0\le t\le\pi\), a substituição \(u=\cos t\) dá \(R^3\int_{-1}^1(-1+4u^2)\,du=2R^3/3\).

**Verificação:** Com o arco externo positivo e o interno negativo, a soma é \(2(27-1)/3=52/3\), igual à área ponderada \(\iint_D y\,dA\).

**Resposta:** \(\oint_C y^2\,dx+3xy\,dy=52/3\).

Palavras: integral de linha fronteira do semianel semicírculos orientação anti-horária círculo interno horário teorema de Green y dA 52/3 exercício 6.21

## c3-l2-6-22-green | exercicio | Exercício 6.22: integrais pelo teorema de Green (triângulo −140/3, circunferência 0 e complementos)
Páginas: 19-20
Enunciado:
Use a integral de Green para calcular as seguintes integrais: 1. \(\oint_\Gamma(x+y)^2\,dx - (x^2+y^2)\,dy\), onde \(\Gamma\) é o contorno do triângulo orientado positivamente cujos vértices são \(a(1,1)\), \(B(3,2)\), \(C(2,5)\). 2. \(\oint_\Gamma xy^2\,dx - x^2y\,dy\), onde \(\Gamma\) é a circunferência \(x^2+y^2 = a^2\). 3. \(\oint_\Gamma(x+y)\,dx - (x-y)\,dy\), onde \(\Gamma\) é a elipse \(\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1\). 4. \(\oint_\Gamma e^x\left[(1-\cos y)\,dx - (y - \operatorname{sen}y)\,dy\right]\), onde \(\Gamma\) é o contorno orientado positivamente limitado pelo domínio \(0<x<\pi\), \(0<y<\operatorname{sen}x\). 5. \(\oint_\Gamma e^{-(x^2-y^2)}(\cos2xy\,dx + \operatorname{sen}2xy\,dy)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use \(Q_x-P_y\) para os contornos fechados e confira a orientação antes de usar Green.

**Passo 1 — Desenvolvimento da transcrição**

1. [Gráfico: o triângulo \(A(1,1)\), \(B(3,2)\), \(C(2,5)\), percorrido \(A\to B\to C\to A\).] O arquivo calcula diretamente pelos três lados.
\(\gamma_1\): \(r(t) = (1,1) + t(2,1)\), \(0\le t\le1\): \(x = 1+2t\), \(y = 1+t\), \(dx = 2\,dt\), \(dy = dt\):
\[\int_0^1\left[(2+3t)^2\cdot2 - \left((1+2t)^2 + (1+t)^2\right)\right]dt = \int_0^1(8 + 24t + 18t^2 - 2 - 6t - 5t^2)\,dt = \int_0^1(6 + 18t + 13t^2)\,dt = 6 + 9 + \frac{13}{3} = \frac{58}{3}\]
\(\gamma_2\): \(r(t) = (3,2) + t(-1,3)\): \(x = 3-t\), \(y = 2+3t\), \(dx = -dt\), \(dy = 3\,dt\):
\[\int_0^1\left[(5+2t)^2(-1) - \left((3-t)^2 + (2+3t)^2\right)3\right]dt = \int_0^1(-64 - 38t - 34t^2)\,dt = -\left[64t + 19t^2 + \frac{34t^3}{3}\right]_0^1 = -\frac{283}{3}\]
\(\gamma_3\): \(r(t) = (2,5) + t(-1,-4)\): \(x = 2-t\), \(y = 5-4t\), \(dx = -dt\), \(dy = -4\,dt\):
\[\int_0^1\left[(7-5t)^2(-1) - \left((2-t)^2 + (5-4t)^2\right)(-4)\right]dt = \int_0^1(67 - 106t + 43t^2)\,dt = 67 - \frac{106}{2} + \frac{43}{3} = \frac{85}{3}\]
\[\oint_{\gamma_1\cup\gamma_2\cup\gamma_3}(x+y)^2\,dx - (x^2+y^2)\,dy = \frac{58}{3} - \frac{283}{3} + \frac{85}{3} = -\frac{140}{3}\]
[Nota da transcrição: conferido pelo teorema de Green: \(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = -2x - 2(x+y) = -4x - 2y\); o triângulo tem área \(\frac72\) e centroide \(\left(2, \frac83\right)\), então \(\iint_D(-4x - 2y)\,dA = \frac72\left(-8 - \frac{16}{3}\right) = -\frac{140}{3}\).]
2. Parametrizando \(x = a\cos t\), \(y = a\operatorname{sen}t\), \(0\le t\le2\pi\), \(dx = -a\operatorname{sen}t\,dt\), \(dy = a\cos t\,dt\):
\[\oint\left[(a\cos t)(a^2\operatorname{sen}^2t)(-a\operatorname{sen}t) - (a^2\cos^2t)(a\operatorname{sen}t)(a\cos t)\right]dt = -a^4\int_0^{2\pi}\operatorname{sen}t\cos t(\operatorname{sen}^2t + \cos^2t)\,dt = -a^4\int_0^{2\pi}\operatorname{sen}t\cos t\,dt\]
Com \(u = \operatorname{sen}t\), \(du = \cos t\,dt\): \(-a^4\left[\frac{\operatorname{sen}^2t}{2}\right]_0^{2\pi} = 0\). (Pelo teorema de Green: \(\iint_D(-2xy - 2xy)\,dA = -4\iint_D xy\,dA = 0\) por simetria.)
4. [Gráfico: a região sob o arco \(y = \operatorname{sen}x\), \(0\le x\le\pi\); \(\gamma_1\) no eixo \(x\) de \(0\) a \(\pi\) e \(\gamma_2\) sobre a senoide de volta.] \(\gamma_1\): \(x\) de \(0\) a \(\pi\), \(y = 0\), \(dy = 0\): \(\int_0^{\pi}e^x\left[(1-\cos0)\,dx - (0 - \operatorname{sen}0)\cdot0\right] = 0\). \(\gamma_2\): \(x\) de \(\pi\) a \(0\), \(y = \operatorname{sen}x\), \(dy = \cos x\,dx\): \(\int_\pi^0 e^x\left[(1 - \cos(\operatorname{sen}x)) - (\operatorname{sen}x - \operatorname{sen}(\operatorname{sen}x))\cos x\right]dx\) — o arquivo para aqui.
Complemento, item 4 (pelo teorema de Green): \(P = e^x(1-\cos y)\), \(Q = -e^x(y - \operatorname{sen}y)\); \(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = -e^x(y - \operatorname{sen}y) - e^x\operatorname{sen}y = -ye^x\). Então
\[\oint_\Gamma = -\int_0^{\pi}\int_0^{\operatorname{sen}x}ye^x\,dy\,dx = -\frac12\int_0^{\pi}e^x\operatorname{sen}^2x\,dx = -\frac12\cdot\frac25(e^\pi - 1) = \frac{1 - e^\pi}{5}\]
(usando \(\int_0^{\pi}e^x\operatorname{sen}^2x\,dx = \frac12(e^\pi - 1) - \frac12\int_0^{\pi}e^x\cos2x\,dx = \frac12(e^\pi-1) - \frac12\cdot\frac{e^\pi-1}{5} = \frac25(e^\pi - 1)\)).
Complemento, item 3 (não resolvido no arquivo): \(P = x+y\), \(Q = -(x-y)\); \(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = -1 - 1 = -2\), logo \(\oint_\Gamma = -2\cdot\pi ab = -2\pi ab\) (elipse percorrida no sentido anti-horário).
Complemento, item 5 (não resolvido no arquivo; a curva \(\Gamma\) não é especificada): \(P = e^{y^2-x^2}\cos2xy\), \(Q = e^{y^2-x^2}\operatorname{sen}2xy\); \(\frac{\partial P}{\partial y} = e^{y^2-x^2}(2y\cos2xy - 2x\operatorname{sen}2xy) = \frac{\partial Q}{\partial x}\). Como o campo é de classe \(C^1\) em todo o plano, pelo teorema de Green a integral é \(0\) para qualquer curva fechada simples \(\Gamma\).

**Passo 2 —** No item 4, a primitiva necessária para conferir a parte oscilante é \(e^x(\cos 2x+2\sin 2x)/5\): ao derivar, os termos em seno se cancelam. Nos limites \(0,\pi\), ela fornece \((e^\pi-1)/5\).

**Verificação:** No item 1, integrar uma função linear no triângulo equivale a multiplicar a área pelo valor no centroide. No item 2, \(xy\) é ímpar em \(x\) no disco simétrico.

**Resposta:** 1) \(-140/3\); 2) \(0\); 3) \(-2\pi ab\) no sentido anti-horário; 4) \((1-e^\pi)/5\); 5) \(0\) em curva fechada.

Palavras: teorema de Green triângulo (x+y)^2 dx - (x^2+y^2) dy -140/3 circunferência xy^2 dx - x^2 y dy 0 elipse -2 pi a b e^x (1 - cos y) região sob sen x (1 - e^pi)/5 campo e^(y^2-x^2) exercício 6.22
