---
id: c3-prova-questao-4
titulo: Cálculo III · Prova, questão 4: integral dupla sobre um paralelogramo com mudança de variáveis u = x + y, v = x − y
disciplina: Cálculo III
assunto: integral dupla, mudança de variáveis, jacobiano, paralelogramo
origem: Resolução manuscrita de uma questão de prova (2 páginas); nome e matrícula do aluno foram omitidos
selo: questão de prova resolvida, transcrição não revisada
---

Transcrição fiel. Os dados pessoais do cabeçalho (nome e matrícula) foram retirados de propósito.

## c3-pq4-paralelogramo | exercicio | Questão 4 (2,0 pontos): ∬ (x + y) cos²(x − y) dx dy no paralelogramo de vértices (π, 0), (2π, π), (π, 2π), (0, π)
Páginas: 1-2
Enunciado:
Calcular \(\iint_\Omega(x+y)\cos^2(x-y)\,dx\,dy\), sendo \(\Omega\) o paralelogramo com vértices em \((\pi, 0)\), \((2\pi, \pi)\), \((\pi, 2\pi)\), \((0, \pi)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Transforme os pares de lados paralelos em retas de coordenadas constantes com \(u=x+y,\ v=x-y\).

**Passo 1 — Desenvolvimento da transcrição**

[Gráfico do paralelogramo: um quadrado girado de 45°, com vértices \((\pi,0)\), \((2\pi,\pi)\), \((\pi,2\pi)\), \((0,\pi)\).]
Mudança de variáveis — proposta: \(u = x + y\), \(v = x - y\). Transformando os vértices \((x,y)\to(u,v) = (x+y,\ x-y)\):
\((\pi, 0)\to(\pi, \pi)\); \((2\pi, \pi)\to(3\pi, \pi)\); \((\pi, 2\pi)\to(3\pi, -\pi)\); \((0, \pi)\to(\pi, -\pi)\).
[Gráfico no plano \(uv\): o retângulo \(\pi\le u\le3\pi\), \(-\pi\le v\le\pi\), "mais fácil de calcular".]
Logo, a nova região é \(D = \{(u,v)\in\mathbb{R}^2 \mid \pi\le u\le3\pi,\ -\pi\le v\le\pi\}\).
Calculando o jacobiano (como \(u, v\) estão em função de \(x, y\), podemos aplicar \(\frac{1}{|J|}\)):
\[|J| = \left|\frac{\partial(u,v)}{\partial(x,y)}\right| = \left|\begin{vmatrix}\frac{\partial u}{\partial x} & \frac{\partial v}{\partial x}\\ \frac{\partial u}{\partial y} & \frac{\partial v}{\partial y}\end{vmatrix}\right| = \left|\begin{vmatrix}1 & 1\\ 1 & -1\end{vmatrix}\right| = |-1-1| = |-2| = 2\]
O fator jacobiano tem que ser o inverso: \(\frac12\). Logo:
\[I = \iint_\Omega(x+y)\cos^2(x-y)\,dx\,dy = \int_{-\pi}^{\pi}\int_{\pi}^{3\pi}u\cos^2(v)\,\frac12\,du\,dv = \frac12\left(\int_{-\pi}^{\pi}\cos^2(v)\,dv\right)\left(\int_{\pi}^{3\pi}u\,du\right)\]
com \(\int_\pi^{3\pi}u\,du = \left[\frac{u^2}{2}\right]_\pi^{3\pi} = \frac{9\pi^2}{2} - \frac{\pi^2}{2} = \frac{8\pi^2}{2}\). Então
\[I = \frac{8\pi^2}{4}\int_{-\pi}^{\pi}\frac{1+\cos(2v)}{2}\,dv = \frac{8\pi^2}{4}\left[\frac12\left(\int_{-\pi}^{\pi}dv + \int_{-\pi}^{\pi}\cos(2v)\,dv\right)\right] = \pi^2\left[(\pi - (-\pi)) + \frac12\left(\operatorname{sen}(2\pi) - \operatorname{sen}(-2\pi)\right)\right] = \pi^2\cdot2\pi = 2\pi^3\]
(substituição \(w = 2v\), \(\frac{dw}{2} = dv\) na integral de \(\cos(2v)\)).

**Passo 2 —** Resolva a inversa: \(x=(u+v)/2,\ y=(u-v)/2\). Seu determinante é \((1/2)(-1/2)-(1/2)(1/2)=-1/2\); use módulo \(1/2\) no elemento de área.

**Verificação:** A média de \(\cos^2v\) em \([-\pi,\pi]\) é \(1/2\); de \(u\) em \([\pi,3\pi]\), \(2\pi\). A área no plano \(xy\) é a metade de \(4\pi^2\). Portanto a média do integrando, \(\pi\), multiplicada pela área, dá \(2\pi^3\).

**Resposta:** \(I=2\pi^3\).

Palavras: prova questão integral dupla paralelogramo mudança de variáveis u = x+y v = x-y jacobiano 1/2 cos^2(x-y) retângulo 2 pi^3

## c3-pq4-anotacao-circulo-polar | explicacao | Anotação: a circunferência (x − a)² + (y − b)² = 2a² em coordenadas polares
Páginas: 1 (arquivo de anotações à parte)
Resolução:
Anotação manuscrita avulsa (arquivo "Notes", 1 página), sem enunciado:
\[(x-a)^2 + (y-b)^2 = 2a^2\]
\[(r\cos\theta - a)^2 + (r\operatorname{sen}\theta - b)^2 = 2a^2\]
\[r^2\cos^2\theta - 2ar\cos\theta + a^2 + r^2\operatorname{sen}^2\theta - 2rb\operatorname{sen}\theta + b^2 = 2a^2\]
\[r^2 - 2ar\cos\theta - 2rb\operatorname{sen}\theta = a^2 - b^2\]
\[r(r - 2a\cos\theta - 2b\operatorname{sen}\theta) = (a+b)(a-b)\]
[Figura: o círculo deslocado para a direita da origem, com raios saindo da origem e cortando o círculo, para ilustrar os limites de \(r\) em cada direção \(\theta\).]
Observação (complemento): quando \(b = \pm a\), o lado direito é zero e o círculo passa pela origem; então \(r = 2a\cos\theta + 2b\operatorname{sen}\theta\) descreve a circunferência e, numa integral dupla em polares, \(0\le r\le 2a\cos\theta + 2b\operatorname{sen}\theta\). Quando \(b\ne\pm a\), a equação é do 2º grau em \(r\): \(r = a\cos\theta + b\operatorname{sen}\theta\pm\sqrt{(a\cos\theta + b\operatorname{sen}\theta)^2 + a^2 - b^2}\).

**Complemento (passo a passo)**

**Exemplo resolvido.** Com \(a=b=1\), o disco satisfaz \(r[r-2(\cos\theta+\sin\theta)]\le0\). Para \(r\ge0\), há intervalo radial com comprimento positivo apenas quando \(\cos\theta+\sin\theta>0\), isto é, \(-\pi/4<\theta<3\pi/4\) em uma volta escolhida. Os limites são \(0\le r\le 2\sqrt2\cos(\theta-\pi/4)\). A área é \(4\int_{-\pi/2}^{\pi/2}\cos^2u\,du=2\pi\), igual à do disco de raio \(\sqrt2\).

Palavras: circunferência deslocada em coordenadas polares (x-a)^2+(y-b)^2 = 2a^2 limites de r integral dupla polar anotação
