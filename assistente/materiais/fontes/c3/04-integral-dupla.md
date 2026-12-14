---
id: c3-integral-dupla
titulo: Cálculo III · Integral dupla: anotações (regiões gerais, volumes, coordenadas polares)
disciplina: Cálculo III
assunto: integral dupla, regiões do tipo 1 e do tipo 2, volume, coordenadas polares, área
origem: Anotações de aula sobre integral dupla (arquivo "Integral dupla", 11 páginas)
selo: anotações de aula, transcrição não revisada
---

Transcrição fiel das anotações manuscritas. Observações entre colchetes que começam com "Nota da transcrição" não estão no original; os itens marcados "Complemento" terminam contas que o manuscrito deixou em aberto.

## c3-id-regioes-gerais | explicacao | Classificação em regiões gerais: regiões do tipo 1 e do tipo 2
Páginas: 1-2
Resolução:
Classificação em regiões gerais. (Exemplo de região simples: o retângulo \(R: [0,2]\times[1,3]\).)
Região do tipo 1:
\[D = \{(x,y)\ |\ a\le x\le b,\ g(x)\le y\le h(x)\}\]
[Gráfico: a região \(R\) entre as curvas \(y = g(x)\) (embaixo) e \(y = h(x)\) (em cima), com \(x\) entre \(a\) e \(b\).]
\[\iint_R f(x,y)\,dA = \int_a^b\int_{g(x)}^{h(x)} f(x,y)\,dy\,dx\]
Região do tipo 2:
\[D = \{(x,y)\ |\ a\le y\le b,\ g(y)\le x\le h(y)\}\]
Quando temos uma região do tipo 2, precisamos fazer \(x\) em função de \(y\), então \(x = g(y)\) e \(x = h(y)\).
[Gráfico: a região entre as curvas \(x = g(y)\) (à esquerda) e \(x = h(y)\) (à direita), com \(y\) entre \(a\) e \(b\).]
\[\iint_R f(x,y)\,dx\,dy = \int_a^b\int_{g(y)}^{h(y)} f(x,y)\,dx\,dy\]

**Complemento (passo a passo)**

**Exemplo resolvido.** No triângulo \(x,y\ge0,\ x+y\le1\), a ordem \(dy\,dx\) tem \(0\le x\le1\) e \(0\le y\le1-x\). A ordem \(dx\,dy\) tem \(0\le y\le1\) e \(0\le x\le1-y\). Integrando \(1\) pela primeira ordem, \([x-x^2/2]_0^1=1/2\); pela segunda, o mesmo valor aparece com \(y\) no lugar de \(x\).

Palavras: integral dupla região tipo 1 tipo 2 regiões gerais limites de integração ordem dy dx dx dy x em função de y curvas g h

## c3-id-x-mais-y-parabolas | exercicio | Integral de x + y entre as curvas y = x² + 1 e y = 2x²
Páginas: 2
Enunciado:
Calcule a integral \(\iint_R (x+y)\,dA\), onde \(R\) é a região compreendida entre as curvas \(x^2+1\) e \(2x^2\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use fatias verticais entre as duas parábolas, que se cruzam em \(x=\pm1\).

**Passo 1 — Desenvolvimento da transcrição**

Primeiro, precisamos saber que tipo de região é. [Esboço: as parábolas \(y = 2x^2\) (vermelha, mais fechada) e \(y = x^2+1\) (azul); a região hachurada fica entre elas, entre \(x = a\) e \(x = b\).]
Logo, por esse esboço dá para perceber que \(g(x) = 2x^2\) e \(h(x) = x^2+1\); então quem serão os meus limites em \(x\)?
Dá para analisar que os pontos \([a,b]\) são pontos de interseção entre \(g(x)\) e \(h(x)\), logo:
\[g(x) = h(x)\ \Rightarrow\ 2x^2 = x^2+1\ \Rightarrow\ x^2 = 1\ \Rightarrow\ x = \pm1\]
Então:
\[\iint_R (x+y)\,dA = \int_{-1}^{1}\int_{2x^2}^{x^2+1}(x+y)\,dy\,dx = \int_{-1}^{1}\left(x\int_{2x^2}^{x^2+1}1\,dy + \int_{2x^2}^{x^2+1}y\,dy\right)dx = \int_{-1}^{1}\left(xy + \frac{y^2}{2}\Big|_{2x^2}^{x^2+1}\right)dx\]
\[= \int_{-1}^{1}\left[\left(x(x^2+1) + \frac{(x^2+1)^2}{2}\right) - \left(x\cdot2x^2 + \frac{(2x^2)^2}{2}\right)\right]dx = \int_{-1}^{1}\left(x - x^3 + \frac{-3x^4+2x^2+1}{2}\right)dx\]
Os termos \(x\) e \(-x^3\) são ímpares e somem no intervalo simétrico \([-1,1]\):
\[\frac{1}{2}\int_{-1}^{1}(-3x^4+2x^2+1)\,dx = \frac{1}{2}\left[-\frac{3x^5}{5} + \frac{2x^3}{3} + x\right]_{-1}^{1} = \frac{1}{2}\left[-\frac{6}{5} + \frac{4}{3} + 2\right] = -\frac{6}{10} + \frac{4}{6} + 1 = \frac{-18+20+30}{30} = \frac{32}{30} = \frac{16}{15}\ \text{u.v.}\]
[Nota da transcrição: no manuscrito o integrando simplificado aparece como \(\frac{-3x^4+2x^2+1-2x^3}{2}\), sem o termo \(x\), e a primitiva traz \(-\frac{x^4}{2}\); como as partes ímpares se anulam entre \(-1\) e \(1\), o resultado \(\frac{16}{15}\) não muda.]

**Passo 2 —** Integrando em \(y\), a parte de \(x\) dá \(x[(x^2+1)-2x^2]=x-x^3\). A parte de \(y\) dá \(((x^2+1)^2-(2x^2)^2)/2=(-3x^4+2x^2+1)/2\).

**Verificação:** A primeira parte é ímpar e zera em \([-1,1]\). A segunda é par, então a integral é \(-3/5+2/3+1=16/15\).

**Resposta:** \(I=16/15\).

Palavras: integral dupla x+y entre parábolas x^2+1 e 2x^2 região tipo 1 interseção x=±1 16/15 funções ímpares intervalo simétrico

## c3-id-xy-reta-parabola | exercicio | Integral de xy entre y = x e y = x² (tipo 1 e tipo 2)
Páginas: 3
Enunciado:
Calcule a integral \(\iint_R xy\,dA\), onde \(R\) é a região compreendida entre as curvas \(y = x\) e \(y = x^2\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use a ordem em que a fatia tem apenas duas fronteiras e confira trocando a ordem.

**Passo 1 — Desenvolvimento da transcrição**

[Gráfico: a reta \(y = x\) e a parábola \(y = x^2\), que se cortam em \((0,0)\) e \((1,1)\); a região fica entre elas, com \(h(x) = x\) em cima e \(g(x) = x^2\) embaixo.]
Esse gráfico compreende região do tipo 1 e 2:
Tipo I: \(x^2 = x \Rightarrow x^2 - x = 0 \Rightarrow x(x-1) = 0\), \(x = 0\) ou \(x = 1\); \(0\le x\le1\), \(g(x) = x^2\) e \(h(x) = x\).
Tipo II: \(0\le y\le1\), \(x = y\) (\(g(y)\)) e \(x^2 = y \Rightarrow x = \sqrt y\) (\(h(y)\)).
Resolvendo pelo tipo 2:
\[\iint_R xy\,dA = \int_0^1\int_y^{\sqrt y}xy\,dx\,dy = \int_0^1\left[\frac{x^2}{2}y\right]_y^{\sqrt y}dy = \frac{1}{2}\int_0^1(y\cdot y - y^3)\,dy = \frac{1}{2}\int_0^1(y^2-y^3)\,dy = \frac{1}{2}\left[\frac{y^3}{3} - \frac{y^4}{4}\right]_0^1 = \frac{1}{2}\left(\frac{1}{3} - \frac{1}{4}\right) = \frac{1}{2}\cdot\frac{4-3}{12} = \frac{1}{24}\ \text{u.v.}\]
Complemento (pelo tipo 1): \(\int_0^1\int_{x^2}^{x}xy\,dy\,dx = \int_0^1 x\,\frac{x^2-x^4}{2}\,dx = \frac{1}{2}\left(\frac{1}{4} - \frac{1}{6}\right) = \frac{1}{24}\), o mesmo valor.

**Passo 2 —** Em \(0\le x\le1\), \(x^2\le y\le x\). Fixando \(y\), a reta dá \(x\ge y\) e a condição \(y\ge x^2\) dá \(x\le\sqrt y\); a raiz negativa não pertence ao primeiro quadrante.

**Verificação:** A conta vertical dá \((1/2)(1/4-1/6)=1/24\) e a horizontal dá \((1/2)(1/3-1/4)=1/24\).

**Resposta:** \(I=1/24\) nas duas ordens.

Palavras: integral dupla xy entre y=x e y=x^2 tipo 1 tipo 2 trocar ordem raiz de y 1/24

## c3-id-x-mais-y-parabola-reta | exercicio | Integral de x + y entre x = y² e x = y + 2
Páginas: 3-4
Enunciado:
Calcule \(\iint_R (x+y)\,dA\), onde \(R\) é a região compreendida entre \(x = y^2\) e \(x = y+2\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Descreva a região com fatias horizontais, já que ambas as curvas dão \(x\) em função de \(y\).

**Passo 1 — Desenvolvimento da transcrição**

[Gráfico: a parábola deitada \(x = y^2\) e a reta \(x = y+2\) (que corta o eixo \(x\) em \(2\) e o eixo \(y\) em \(-2\)); a região hachurada fica entre elas.]
\(y^2 = y+2 \Rightarrow y^2 - y - 2 = 0 \Rightarrow y = \dfrac{1\pm\sqrt{1+8}}{2} = \dfrac{1\pm3}{2} = 2\) e \(-1\).
\[-1\le y\le 2,\qquad y^2\le x\le y+2\]
\[\iint_R (x+y)\,dA = \int_{-1}^{2}\int_{y^2}^{y+2}(x+y)\,dx\,dy = \int_{-1}^{2}\left[\frac{x^2}{2} + xy\right]_{y^2}^{y+2}dy = \int_{-1}^{2}\left[\left(\frac{(y+2)^2}{2} + (y+2)y\right) - \left(\frac{y^4}{2} + y^3\right)\right]dy\]
Complemento (o manuscrito para aqui): o integrando é \(-\frac{y^4}{2} - y^3 + \frac{3y^2}{2} + 4y + 2\), então
\[\int_{-1}^{2}\left(-\frac{y^4}{2} - y^3 + \frac{3y^2}{2} + 4y + 2\right)dy = \left[-\frac{y^5}{10} - \frac{y^4}{4} + \frac{y^3}{2} + 2y^2 + 2y\right]_{-1}^{2} = -\frac{33}{10} - \frac{15}{4} + \frac{9}{2} + 6 + 6 = \frac{189}{20}\]
[Nota da transcrição: o manuscrito chama a região de "Tipo 1", mas como \(x\) varia entre funções de \(y\) ela é do tipo 2 na classificação da página 1; e a primitiva aparece como \([x^2 + xy]\), sem o \(\frac{1}{2}\) em \(x^2\) (a linha seguinte também segue sem ele).]

**Passo 2 —** Iguale \(y^2=y+2\) para obter \(y=-1,2\). De \(x=y^2\) a \(x=y+2\), a integral interna é \([x^2/2+xy]_{y^2}^{y+2}\). A diferença dos quadrados produz \(((y+2)^2-y^4)/2\), e a parcela linear dá \(y(y+2-y^2)\).

**Verificação:** A região tem largura nula em \(y=-1,2\), então a expressão interna se anula nas duas pontas, como deve ocorrer. A primitiva externa avaliada nos limites dá \(189/20\).

**Resposta:** \(I=189/20\).

Palavras: integral dupla x+y parábola x=y^2 reta x=y+2 região tipo 2 -1<=y<=2 189/20

## c3-id-2x-mais-y-triangulo | exercicio | Integral de 2x + y no triângulo entre y = 2, y = x + 1 e y = −x + 1
Páginas: 4
Enunciado:
Calcule a integral \(\iint_R (2x+y)\,dA\), onde \(R\) é a região compreendida pelas retas \(y = 2\), \(y = x+1\) e \(y = -x+1\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Faça fatias horizontais simétricas em \(x=0\) e aproveite a paridade.

**Passo 1 — Desenvolvimento da transcrição**

[Gráfico: as retas \(y = x+1\) e \(y = -x+1\) se cortam em \((0,1)\); com a reta \(y = 2\) formam o triângulo hachurado de vértices \((0,1)\), \((-1,2)\) e \((1,2)\).]
Tipo 2: \(1\le y\le 2\).
Complemento (o manuscrito para aqui): de \(y = x+1\), \(x = y-1\); de \(y = -x+1\), \(x = 1-y\). Logo \(1-y\le x\le y-1\):
\[\int_1^2\int_{1-y}^{y-1}(2x+y)\,dx\,dy = \int_1^2\left[x^2 + xy\right]_{1-y}^{y-1}dy = \int_1^2\left(0 + y(2y-2)\right)dy = \int_1^2(2y^2-2y)\,dy = \left[\frac{2y^3}{3} - y^2\right]_1^2 = \frac{4}{3} + \frac{1}{3} = \frac{5}{3}\]

**Passo 2 —** Em \(1\le y\le2\), os limites de \(x\) são \(\pm(y-1)\). A integral de \(2x\) é zero nesse intervalo e a constante \(y\) contribui \(2y(y-1)\).

**Verificação:** Integrando, \([2y^3/3-y^2]_1^2=4/3-(-1/3)=5/3\). Como o triângulo tem área \(1\) e o centroide tem \(y=(1+2+2)/3=5/3\), a média de \(y\) confirma.

**Resposta:** \(I=5/3\).

Palavras: integral dupla 2x+y triângulo retas y=2 y=x+1 y=-x+1 região tipo 2 5/3

## c3-id-volume-plano | exercicio | Volume do sólido sob o plano 3x + 2y + 4z = 12 no primeiro octante
Páginas: 5
Enunciado:
Use integração dupla para calcular o volume do sólido limitado pelo plano \(3x+2y+4z = 12\) e pelos planos coordenados (figura: o tetraedro com vértices em \((4,0,0)\), \((0,6,0)\) e \((0,0,3)\)).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Isole \(z\) no plano e projete o tetraedro sobre o plano \(xy\).

**Passo 1 — Desenvolvimento da transcrição**

Projeção no plano \(xy\): a reta por \((0,6)\) e \((4,0)\). \(m = \dfrac{\Delta y}{\Delta x} = \dfrac{0-6}{4-0} = -\dfrac{6}{4} = -\dfrac{3}{2}\); \((y - y_0) = m(x - x_0) \Rightarrow (y-0) = -\frac{3}{2}(x-4) \Rightarrow y = -\frac{3}{2}x + 6\) (equação da reta).
\[D:\ 0\le x\le 4,\qquad 0\le y\le -\frac{3}{2}x + 6\]
Em cima temos uma função delimitando o sólido e embaixo temos um plano:
\[\iint_D \text{Plano}(x,y)\,dA = \int_0^4\int_0^{-\frac{3}{2}x+6}\frac{12-3x-2y}{4}\,dy\,dx\]
(esse plano é dado por \(z = \frac{12-3x-2y}{4}\)).
Complemento (o manuscrito para aqui): a integral interna dá \(\frac{1}{4}\left[(12-3x)y - y^2\right]_0^{6-\frac{3x}{2}} = \frac{1}{4}\cdot\frac{(12-3x)^2}{4}\), e
\[V = \int_0^4\frac{(12-3x)^2}{16}\,dx = \frac{1}{16}\left[-\frac{(12-3x)^3}{9}\right]_0^4 = \frac{1}{16}\cdot\frac{1728}{9} = 12\]
Confere com o volume do tetraedro: \(\frac{1}{6}\cdot4\cdot6\cdot3 = 12\).

**Passo 2 —** Para \(x\in[0,4]\), ponha \(L=12-3x\). Integre \((L-2y)/4\) até \(y=L/2\): \(\frac14[Ly-y^2]_0^{L/2}=L^2/16\).

**Verificação:** Os interceptos são \(4,6,3\); o volume de um tetraedro com esses interceptos é o produto dividido por \(6\).

**Resposta:** \(V=12\).

Palavras: volume integral dupla plano 3x+2y+4z=12 tetraedro primeiro octante projeção triângulo reta y=-3/2x+6 volume 12

## c3-id-volume-cilindros | exercicio | Volume do sólido limitado por x² + y² = 4 e x² + z² = 4 (primeiro octante)
Páginas: 5-6
Enunciado:
Use integração dupla para calcular o volume do sólido limitado pelos cilindros \(x^2+y^2 = 4\) e \(x^2+z^2 = 4\) (figura: a parte no primeiro octante).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Fixe \(x\); no primeiro octante, as restrições sobre \(y\) e \(z\) ficam separadas.

**Passo 1 — Desenvolvimento da transcrição**

Primeiro, pegando a função que limita o teto: \(z^2 = 4-x^2 \Rightarrow z = \pm\sqrt{4-x^2} \to z = \sqrt{4-x^2}\).
Segundo, pegamos a função que limita o chão: \(x^2+y^2 = 4 \Rightarrow y^2 = 4-x^2 \Rightarrow y = \pm\sqrt{4-x^2} \to \sqrt{4-x^2}\). [Gráfico: o quarto de disco de raio 2 no primeiro quadrante.]
\[0\le x\le 2,\qquad 0\le y\le\sqrt{4-x^2}\]
\[\iint_D f(x,y)\,dA = \int_0^2\int_0^{\sqrt{4-x^2}}\sqrt{4-x^2}\,dy\,dx\]
Complemento (o manuscrito para aqui): \(\int_0^2\sqrt{4-x^2}\cdot\sqrt{4-x^2}\,dx = \int_0^2(4-x^2)\,dx = 8 - \frac{8}{3} = \frac{16}{3}\). (O sólido inteiro, nos oito octantes, tem volume \(8\cdot\frac{16}{3} = \frac{128}{3}\).)

**Passo 2 —** Para \(0\le x\le2\), \(y,z\in[0,\sqrt{4-x^2}]\). A seção perpendicular a \(x\) é um quadrado de área \((\sqrt{4-x^2})^2=4-x^2\).

**Verificação:** A integral da área da seção é \([4x-x^3/3]_0^2=16/3\). Os oito octantes têm o mesmo volume pela simetria nos sinais.

**Resposta:** \(V=16/3\) no primeiro octante e \(128/3\) no sólido inteiro.

Palavras: volume interseção de dois cilindros x^2+y^2=4 x^2+z^2=4 teto chão quarto de disco 16/3 integral dupla

## c3-id-polares-intro | explicacao | Integrais duplas com coordenadas polares: dA = r dr dθ
Páginas: 6
Resolução:
Integrais duplas com coordenadas polares.
Coordenadas polares: \(x = r\cos\theta\), \(y = r\operatorname{sen}\theta\), \(r = \sqrt{x^2+y^2}\).
Imagine que queremos calcular a integral da função \(\sqrt{x^2+y^2}\) na região \(R\) (o semicírculo superior de raio 2, com \(\theta\) de \(0\) a \(\pi\)). Podemos trabalhar com os parâmetros \(r\) e \(\theta\):
\[\iint_R\sqrt{x^2+y^2}\,dA = \iint_R r\,\underbrace{dA}_{r\,dr\,d\theta} = \iint_R r(r\,dr\,d\theta) = \iint_R r^2\,dr\,d\theta = \int_0^{\pi}\int_0^2 r^2\,dr\,d\theta\]
Complemento: \(\int_0^{\pi}\frac{8}{3}\,d\theta = \frac{8\pi}{3}\).
Palavras: coordenadas polares integral dupla dA = r dr dtheta jacobiano x=r cos y=r sen semicírculo raiz de x^2+y^2 8pi/3

## c3-id-ln-anel | exercicio | Integral de ln(x² + y²) no anel 1 ≤ r ≤ 2 do 1º quadrante
Páginas: 6
Enunciado:
Calcule \(\iint_R\ln(x^2+y^2)\,dx\,dy\), onde \(R\) é a região do 1º quadrante limitada pelas circunferências \(x^2+y^2 = 1\) e \(x^2+y^2 = 4\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use polares e trate \(\ln(r^2)=2\ln r\) com integração por partes.

**Passo 1 — Desenvolvimento da transcrição**

\[\iint_R\ln(r^2)\,r\,dr\,d\theta = \int_0^{\pi/2}\int_1^2 2r\ln(r)\,dr\,d\theta\]
Gráfico: [o quarto de anel entre as circunferências de raio 1 e 2 no 1º quadrante] \(1\le r\le 2\), \(0\le\theta\le\frac{\pi}{2}\).
Complemento (o manuscrito para aqui): por partes, \(\int 2r\ln r\,dr = r^2\ln r - \frac{r^2}{2}\). Então \(\int_1^2 2r\ln r\,dr = (4\ln2 - 2) - \left(0 - \frac{1}{2}\right) = 4\ln2 - \frac{3}{2}\), e
\[\iint_R\ln(x^2+y^2)\,dA = \frac{\pi}{2}\left(4\ln2 - \frac{3}{2}\right) = 2\pi\ln2 - \frac{3\pi}{4}\]

**Passo 2 —** Em \(\int2r\ln r\,dr\), tome \(u=\ln r\), \(dv=2r\,dr\); daí \(du=dr/r\), \(v=r^2\). Resta \(r^2\ln r-\int r\,dr\).

**Verificação:** No anel, \(r\ge1\), então o integrando original é não negativo. O setor tem amplitude \(\pi/2\), multiplicando a integral radial.

**Resposta:** \(I=(\pi/2)(4\ln2-3/2)=2\pi\ln2-3\pi/4\).

Palavras: coordenadas polares ln(x^2+y^2) anel primeiro quadrante circunferências raio 1 e 2 integração por partes 2pi ln2 - 3pi/4

## c3-id-y-circulo-deslocado | exercicio | Integral de y na região do 1º quadrante limitada por x² + y² = 2x (r = 2 cos θ)
Páginas: 7
Enunciado:
Calcule \(\iint_R y\,dA\), onde \(R\) é a região do 1º quadrante limitada por \(x^2+y^2 = 2x\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Converta o círculo deslocado para polares, mantendo o setor do primeiro quadrante.

**Passo 1 — Desenvolvimento da transcrição**

\[\iint_R y\,dA = \iint_R r\operatorname{sen}\theta\cdot r\,dr\,d\theta = \int_0^{\pi/2}\int_0^{2\cos\theta}r^2\operatorname{sen}\theta\,dr\,d\theta\]
Gráfico: \(x^2+y^2 = 2x \Rightarrow x^2-2x+y^2 = 0 \Rightarrow (x-1)^2 - 1 + y^2 = 0 \Rightarrow (x-1)^2+y^2 = 1\). [Circunferência de centro \((1,0)\) e raio 1; a metade de cima está hachurada.]
\[(r\cos\theta - 1)^2 + (r\operatorname{sen}\theta)^2 = 1 \Rightarrow r^2\cos^2\theta - 2r\cos\theta + 1 + r^2\operatorname{sen}^2\theta = 1 \Rightarrow r^2(\cos^2\theta+\operatorname{sen}^2\theta) - 2r\cos\theta = 0 \Rightarrow r^2 = 2r\cos\theta \Rightarrow r = 2\cos\theta\]
Complemento (o manuscrito para aqui):
\[\int_0^{\pi/2}\frac{(2\cos\theta)^3}{3}\operatorname{sen}\theta\,d\theta = \frac{8}{3}\int_0^{\pi/2}\cos^3\theta\operatorname{sen}\theta\,d\theta = \frac{8}{3}\left[-\frac{\cos^4\theta}{4}\right]_0^{\pi/2} = \frac{8}{3}\cdot\frac{1}{4} = \frac{2}{3}\]

**Passo 2 —** No interior, \(r^2\le2r\cos\theta\) dá \(0\le r\le2\cos\theta\). O integrando \(y=r\sin\theta\) fica \(r^2\sin\theta\) ao incluir o jacobiano. Integrar em \(r\) deixa \((8/3)\sin\theta\cos^3\theta\).

**Verificação:** Com \(u=\cos\theta\), a integral angular é \((8/3)\int_0^1u^3\,du=2/3\). O resultado positivo combina com \(y\ge0\).

**Resposta:** \(I=2/3\).

Palavras: coordenadas polares x^2+y^2=2x circunferência deslocada centro (1,0) r = 2 cos theta integral de y primeiro quadrante 2/3

## c3-id-exp-anel | exercicio | Integral de e^(x² + y²) entre as circunferências x² + y² = 1 e x² + y² = 9
Páginas: 7
Enunciado:
Calcule \(\iint_E e^{x^2+y^2}\,dA\), onde \(E\) é a região localizada entre as circunferências \(x^2+y^2 = 1\) e \(x^2+y^2 = 9\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use polares para fixar os raios \(1\) e \(3\) e para deixar o expoente igual a \(r^2\).

**Passo 1 — Desenvolvimento da transcrição**

\[\iint_E e^{r^2}\,r\,dr\,d\theta = \int_0^{2\pi}\int_1^3 r e^{r^2}\,dr\,d\theta\]
Gráfico: [o anel entre os raios 1 e 3] \(1\le r\le 3\), \(0\le\theta\le 2\pi\).
Complemento (o manuscrito para aqui): com \(u = r^2\), \(\int_1^3 r e^{r^2}dr = \frac{1}{2}(e^9 - e)\), e o resultado é \(2\pi\cdot\frac{e^9-e}{2} = \pi(e^9 - e)\).

**Passo 2 —** Ponha \(u=r^2\), então \(r\,dr=du/2\); os limites radiais tornam-se \(1\) e \(9\). A integral radial dá \((e^9-e)/2\).

**Verificação:** O anel é completo e a integral angular fornece \(2\pi\). O fator \(1/2\) vem da substituição e não de um semicírculo.

**Resposta:** \(I=\pi(e^9-e)\).

Palavras: coordenadas polares e^(x^2+y^2) anel raios 1 e 3 substituição u=r^2 pi(e^9 - e)

## c3-id-r2-acima-reta | exercicio | Integral de x² + y² no disco x² + y² ≤ 4 acima da reta y = x
Páginas: 8
Enunciado:
Resolva \(\iint_E (x^2+y^2)\,dA\), onde \(E\) é a região limitada pela circunferência \(x^2+y^2 = 4\) e acima da reta \(y = x\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Acima de \(y=x\), tome o semidisco cuja faixa polar vai de \(\pi/4\) a \(5\pi/4\).

**Passo 1 — Desenvolvimento da transcrição**

\[\iint_E (x^2+y^2)\,dA = \iint_E r^2\cdot r\,dr\,d\theta = \int_{\pi/4}^{5\pi/4}\int_0^2 r^3\,dr\,d\theta\]
Gráfico: [o disco de raio 2 cortado pela reta \(y = x\); a metade de cima está hachurada; a reta faz \(\frac{\pi}{4}\) e \(180^\circ + 45^\circ = 225^\circ = \frac{5\pi}{4}\).] \(0\le r\le 2\), \(\frac{\pi}{4}\le\theta\le\frac{5\pi}{4}\).
Complemento (o manuscrito para aqui): \(\int_0^2 r^3dr = 4\), e \(\int_{\pi/4}^{5\pi/4}4\,d\theta = 4\pi\).

**Passo 2 —** Ao substituir \(x^2+y^2=r^2\), inclua \(r\) no elemento de área, dando \(r^3\,dr\,d\theta\). O radial é \([r^4/4]_0^2=4\), multiplicado pela largura angular \(\pi\).

**Verificação:** Refletir no diâmetro \(y=x\) preserva o integrando radial. Tomar metade da integral do disco inteiro \(8\pi\) dá \(4\pi\).

**Resposta:** \(I=4\pi\).

Palavras: coordenadas polares x^2+y^2 meio disco acima da reta y=x theta de pi/4 a 5pi/4 r^3 4pi

## c3-id-area-polar-lemniscata | explicacao | Área com integral dupla, em coordenadas polares, e a lemniscata ρ² = a² cos(2φ)
Páginas: 8-9
Resolução:
1. Como calcular áreas com integral dupla. A área de uma região \(D\) é dada por:
\[A = \iint_D 1\,dA\]
O nº 1 aparece porque estamos apenas somando pequenos elementos de área; em coordenadas cartesianas, \(dA = dx\,dy\) e, portanto,
\[A = \iint_D 1\,dx\,dy\]
Entretanto, para círculos, setores, rosas polares e lemniscatas, coordenadas polares costumam simplificar bastante.
2. Substituição para coordenadas polares. As relações são: \(x = \rho\cos(\varphi)\) e \(y = \rho\operatorname{sen}(\varphi)\), \(x^2+y^2 = \rho^2\). Então, a integral dupla fica:
\[A = \iint_R\rho\,d\rho\,d\varphi\]
3. Encontrando os limites da lemniscata. A curva é:
\[\rho^2 = a^2\cos(2\varphi)\]
Complemento (o manuscrito para aqui): \(\rho^2\ge0\) exige \(\cos2\varphi\ge0\); um laço corresponde a \(-\frac{\pi}{4}\le\varphi\le\frac{\pi}{4}\), \(0\le\rho\le a\sqrt{\cos2\varphi}\). Área de um laço:
\[\int_{-\pi/4}^{\pi/4}\int_0^{a\sqrt{\cos2\varphi}}\rho\,d\rho\,d\varphi = \int_{-\pi/4}^{\pi/4}\frac{a^2\cos2\varphi}{2}\,d\varphi = \frac{a^2}{2}\left[\frac{\operatorname{sen}2\varphi}{2}\right]_{-\pi/4}^{\pi/4} = \frac{a^2}{2}\]
Com os dois laços, a área total da lemniscata é \(a^2\).
Palavras: área integral dupla A = integral de 1 dA coordenadas polares rho drho dphi lemniscata rho^2 = a^2 cos(2phi) área a^2 rosas polares setores

## c3-id-abs-cos-y | exercicio | Integral de |cos(x) · y| no retângulo [−1, 1] × [−2, 2]
Páginas: 10-11
Enunciado:
Calcule \(\iint_D|\cos(x)\cdot y|\,dy\,dx\), com \(D = [-1,1]\times[-2,2]\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Separe os fatores do integrando porque o domínio é um retângulo e \(|ab|=|a||b|\).

**Passo 1 — Desenvolvimento da transcrição**

[Gráfico: o retângulo \([-1,1]\times[-2,2]\) hachurado.]
Separando (o integrando é produto de uma função de \(x\) por uma de \(y\), e a região é um retângulo):
\[\underbrace{\int_{-1}^{1}|\cos(x)|\,dx}_{I_1}\ \cdot\ \underbrace{\int_{-2}^{2}|y|\,dy}_{I_2}\]
\[I_2 = \int_{-2}^{2}|y|\,dy = \int_{-2}^{0}|y|\,dy + \int_0^2|y|\,dy = \int_{-2}^{0}(-y)\,dy + \int_0^2 y\,dy = -\frac{y^2}{2}\Big|_{-2}^{0} + \frac{y^2}{2}\Big|_0^2 = 0 - \left(-\frac{(-2)^2}{2}\right) + 2 - 0 = 0 + 2 + 2 = 4\]
Gráfico do \(|\cos(x)|\): [o cosseno é positivo entre \(-\frac{\pi}{2}\) e \(\frac{\pi}{2}\); o intervalo \([-1,1]\) está dentro dele.] \(\forall x\in[-1,1]\), \(|\cos(x)| = \cos(x)\):
\[I_1 = \int_{-1}^{1}|\cos(x)|\,dx = \int_{-1}^{1}\cos(x)\,dx = \operatorname{sen}(x)\Big|_{-1}^{1} = \operatorname{sen}(1) - \operatorname{sen}(-1) = \operatorname{sen}(1) - (-\operatorname{sen}(1)) = 2\operatorname{sen}(1)\]
\[I = 2\operatorname{sen}(1)\cdot4 = 8\operatorname{sen}(1)\]

**Passo 2 —** Em \([-1,1]\subset[-\pi/2,\pi/2]\), \(\cos x\ge0\), logo \(\int|\cos x|\,dx=2\sin1\) nesse intervalo. Em \([-2,2]\), \(\int|y|\,dy=2\int_0^2y\,dy=4\).

**Verificação:** As duas funções são pares nos intervalos e não negativas. Integrar no primeiro quadrante do retângulo e multiplicar por \(4\) dá \(4(\sin1)(2)\).

**Resposta:** \(I=8\sin1\).

Palavras: integral dupla valor absoluto |cos x y| retângulo separar variáveis produto de integrais |y| dividir em y<0 e y>0 8 sen(1)
