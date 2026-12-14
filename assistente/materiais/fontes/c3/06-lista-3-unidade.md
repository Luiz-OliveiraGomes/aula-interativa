---
id: c3-lista-3-unidade
titulo: Cálculo III · Lista da Unidade 3: integrais de superfície e fluxo (exercícios 8.1, 8.5 e 8.13 resolvidos)
disciplina: Cálculo III
assunto: integrais de superfície, fluxo, teorema da divergência, lei de Gauss, massa de um aro
origem: Lista de exercícios da Unidade 3 com resoluções (arquivo "Lista - 3 unidade", 8 páginas; a última está em branco)
selo: lista resolvida, transcrição não revisada
---

Transcrição fiel da lista resolvida. Partes do arquivo estão manuscritas e partes digitadas; ambas foram transcritas. Observações entre colchetes que começam com "Nota da transcrição" não estão no original; os trechos marcados "Complemento" terminam contas que o arquivo deixou em aberto.

## c3-l3-8-1-1-yz-plano | exercicio | Exercício 8.1.1: ∬ yz dS na parte do plano x + y + z = 1 no primeiro octante
Páginas: 1
Enunciado:
Calcule a integral de superfície \(\iint_S yz\,dS\), onde \(S\) é a parte do plano \(x + y + z = 1\) que está no primeiro octante.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Projete a parte do plano sobre o triângulo no plano \(xy\); o fator \(dS/dx\,dy\) é constante.

**Passo 1 — Desenvolvimento da transcrição**

Passo 1 — isolar o \(z\): \(z = 1 - x - y\). Para uma superfície escrita como \(z = f(x,y)\), usamos
\[dS = \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy = \sqrt{1+1+1} = \sqrt3\,dx\,dy\qquad(f_x = -1,\ f_y = -1)\]
Passo 2 — determinar a região de integração. Como estamos no 1º octante: \(x\ge0\), \(y\ge0\), \(z\ge0\). Substituindo \(z = 1-x-y\) na restrição de \(z\): \(1 - x - y\ge0 \Rightarrow x + y\le1\). Para \(x = 0, y = 0\): \((0,0)\); para \(x = 1, y = 0\): \((1,0)\); para \(x = 0, y = 1\): \((0,1)\) [o triângulo sob a reta \(y = 1-x\)].
\(\therefore\) limites de integração: \(0\le x\le1\), \(0\le y\le 1-x\).
Calculando a integral:
\[\iint_S yz\,dS = \int_0^1\int_0^{1-x}y(1-x-y)\sqrt3\,dy\,dx = \sqrt3\int_0^1\int_0^{1-x}(y - xy - y^2)\,dy\,dx = \sqrt3\int_0^1\left[\frac{y^2}{2} - \frac{xy^2}{2} - \frac{y^3}{3}\right]_0^{1-x}dx\]
\[= \sqrt3\int_0^1\left[\frac{(1-x)^2}{2} - \frac{x(1-x)^2}{2} - \frac{(1-x)^3}{3}\right]dx = \frac{\sqrt3}{6}\int_0^1(1-x)^3\,dx = \frac{\sqrt3}{6}\left[-\frac{(1-x)^4}{4}\right]_0^1 = \frac{\sqrt3}{6}\cdot\frac{1}{4} = \frac{\sqrt3}{24}\]
2ª forma de resolver (parametrização): \(S: x + y + z = 1\) (1º octante), \(P\in S \Rightarrow P = (x, y, 1-x-y)\), \(\varphi(x,y) = (x, y, 1-x-y)\), \(D = \{(x,y) : x, y\ge0,\ x+y\le1\}\) [figura: o triângulo de vértices \((1,0,0)\), \((0,1,0)\), \((0,0,1)\) e sua projeção]. \(dS = \sqrt{1+f_x^2+f_y^2} = \sqrt3\,dx\,dy\). O domínio \(D\) é o triângulo \(x\ge0\), \(y\ge0\), \(x+y\le1\). Logo \(\iint_S yz\,dS = \sqrt3\int_0^1\int_0^{1-x}y(1-x-y)\,dy\,dx\), com a mesma conta acima: \(\frac{\sqrt3}{24}\).

**Passo 2 —** Para \(x\) fixo, ponha \(s=1-x\). A integral interna de \(y(s-y)\) é \([sy^2/2-y^3/3]_0^s=s^3(1/2-1/3)=s^3/6\). Logo só resta integrar \(\sqrt3(1-x)^3/6\).

**Verificação:** O integrando é não negativo no octante. Uma permutação dos eixos mostra que \(\iint_S yz\,dS=\iint_S xy\,dS\), o que fornece a mesma integral triangular.

**Resposta:** \(\sqrt3/24\).

Palavras: integral de superfície escalar yz dS plano x+y+z=1 primeiro octante dS = sqrt(1+fx^2+fy^2) sqrt 3 triângulo sqrt3/24 exercício 8.1

## c3-l3-8-1-2-esfera | exercicio | Exercício 8.1.2: ∬ (x² + y²) dS na esfera x² + y² + z² = R²
Páginas: 2
Enunciado:
Calcule \(\iint_S(x^2+y^2)\,dS\), onde \(S\) é a esfera \(x^2+y^2+z^2 = R^2\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use a parametrização esférica porque \(x^2+y^2\) e o elemento de área ficam em função do ângulo polar.

**Passo 1 — Desenvolvimento da transcrição**

Passo 1 — utilizando coordenadas esféricas: \(x = R\operatorname{sen}\varphi\cos\theta\), \(y = R\operatorname{sen}\varphi\operatorname{sen}\theta\), \(z = R\cos\varphi\) \(\Rightarrow dS = R^2\operatorname{sen}\varphi\,d\varphi\,d\theta\), \(x^2+y^2 = R^2\operatorname{sen}^2\varphi\).
Passo 2 — definir os limites (como estamos vendo a esfera inteira): \(0\le\varphi\le\pi\), \(0\le\theta\le2\pi\).
Passo 3 — montar a integral:
\[\iint_S(x^2+y^2)\,dS = \int_0^{2\pi}\int_0^{\pi}R^2\operatorname{sen}^2\varphi\cdot R^2\operatorname{sen}\varphi\,d\varphi\,d\theta = R^4\int_0^{2\pi}d\theta\int_0^{\pi}\operatorname{sen}^3\varphi\,d\varphi = 2\pi R^4\int_0^{\pi}\operatorname{sen}^3\varphi\,d\varphi = 2\pi R^4\cdot\frac{4}{3} = \frac{8\pi R^4}{3}\]

**Passo 2 —** Com \(u=\cos\varphi\), \(\int_0^\pi\sin^3\varphi\,d\varphi=\int_{-1}^1(1-u^2)\,du=[u-u^3/3]_{-1}^1=4/3\). O azimute percorre uma volta, fornecendo o fator \(2\pi\).

**Verificação:** Por simetria, cada integral de \(x^2,y^2,z^2\) é um terço de \(R^2(4\pi R^2)\); o integrando usa duas dessas três parcelas.

**Resposta:** \(\displaystyle\iint_S(x^2+y^2)\,dS=8\pi R^4/3\).

Palavras: integral de superfície esfera x^2+y^2 dS coordenadas esféricas dS = R^2 sen phi sen^3 4/3 8 pi R^4/3 exercício 8.1

## c3-l3-8-1-3-cone | exercicio | Exercício 8.1.3: ∬ √(x² + y²) dS na superfície lateral do cone x²/a² + y²/a² − z²/b² = 0, 0 ≤ z ≤ b
Páginas: 2
Enunciado:
Calcule \(\iint_S\sqrt{x^2+y^2}\,dS\), onde \(S\) é a superfície lateral do cone \(\dfrac{x^2}{a^2} + \dfrac{y^2}{a^2} - \dfrac{z^2}{b^2} = 0\), \(0\le z\le b\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Escreva a lateral como \(z=(b/a)r\) e integre em polares no disco de raio \(a\).

**Passo 1 — Desenvolvimento da transcrição**

[Figura: o cone com vértice na origem e abertura até o plano \(z = b\), onde o raio é \(a\).]
\(S: \frac{x^2}{a^2} + \frac{y^2}{a^2} - \frac{z^2}{b^2} = 0 \Rightarrow -\frac{z^2}{b^2} = -\frac{x^2}{a^2} - \frac{y^2}{a^2} \Rightarrow z^2 = b^2\left(\frac{x^2}{a^2} + \frac{y^2}{a^2}\right) \Rightarrow z = \frac{b}{a}\sqrt{x^2+y^2}\), \(0\le z\le b\). \((x = y = 0) \Rightarrow z = 0\) (vértice).
\(x = r\cos\theta\), \(y = r\operatorname{sen}\theta\), \(x^2+y^2 = r^2\); \(D: 0\le r\le a\), \(0\le\theta\le2\pi\).
O cone é \(z = \frac{b}{a}\sqrt{x^2+y^2}\); em coordenadas polares, \(z = \frac{b}{a}r\), com \(0\le r\le a\) e \(0\le\theta\le2\pi\). Então:
\[dS = \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy = \sqrt{1 + \left(\frac{b}{a}\cdot\frac{x}{\sqrt{x^2+y^2}}\right)^2 + \left(\frac{b}{a}\cdot\frac{y}{\sqrt{x^2+y^2}}\right)^2} = \sqrt{1 + \frac{b^2}{a^2}}\,r\,dr\,d\theta = \sqrt{\frac{a^2+b^2}{a^2}}\,r\,dr\,d\theta = \frac{\sqrt{a^2+b^2}}{a}\,r\,dr\,d\theta\]
(pois \(\frac{b^2}{a^2}\cdot\frac{x^2+y^2}{x^2+y^2} = \frac{b^2}{a^2}\)). Logo, com \(\sqrt{x^2+y^2} = r\):
\[\iint_S\sqrt{x^2+y^2}\,dS = \int_0^{2\pi}\int_0^a r\cdot\frac{\sqrt{a^2+b^2}}{a}\,r\,dr\,d\theta = 2\pi\frac{\sqrt{a^2+b^2}}{a}\cdot\frac{a^3}{3} = \frac{2\pi a^2\sqrt{a^2+b^2}}{3}\]
[Nota da transcrição: na última linha do manuscrito o integrando aparece só como \(\frac{\sqrt{a^2+b^2}}{a}r\,dr\,d\theta\), sem o fator \(r = \sqrt{x^2+y^2}\); o fator \(\frac{a^3}{3}\) usado em seguida já o inclui.]

**Passo 2 —** A inclinação no sentido radial é \(b/a\). O elemento \(dS=\sqrt{1+(b/a)^2}\,r\,dr\,d\theta\) já traz um \(r\), e o integrando \(\sqrt{x^2+y^2}\) traz outro. Integre \(r^2\), cuja primitiva é \(r^3/3\).

**Verificação:** Ao fazer \(b\to0\), o fator inclinação tende a \(1\), e a fórmula vira a integral de \(r\) sobre o disco, \(2\pi a^3/3\).

**Resposta:** \(\displaystyle 2\pi a^2\sqrt{a^2+b^2}/3\).

Palavras: integral de superfície cone lateral z = (b/a) sqrt(x^2+y^2) raiz de x^2+y^2 dS coordenadas polares 2 pi a^2 sqrt(a^2+b^2)/3 exercício 8.1

## c3-l3-8-5-1-fluxo-plano-cilindro | exercicio | Exercício 8.5.1: fluxo de F = (x + y, y + z, z + x) através de {x² + y² = 16, x + y + z = 4, z ≥ 0}
Páginas: 3-4
Enunciado:
Encontre o fluxo do campo vetorial \(\vec F = (x+y)\,\mathbf i + (y+z)\,\mathbf j + (z+x)\,\mathbf k\) através da superfície \(S: \{x^2+y^2 = 16,\ x+y+z = 4,\ z\ge0\}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Identifique a superfície antes da conta. As duas igualdades literais definem uma curva; para ter fluxo de superfície é necessário escolher a interpretação descrita na transcrição ou recortar o plano.

**Passo 1 — Desenvolvimento da transcrição**

Fluxo de \(\vec F = (x+y,\ y+z,\ z+x)\) através de \(S\).
Interpretação adotada (texto digitado no arquivo): \(S\) é o pedaço do plano \(x+y+z = 4\) sobre o disco \(D: x^2+y^2\le16\), com normal apontando para cima. (A condição \(z\ge0\) do enunciado é inconsistente com o disco inteiro, pois \(z = 4-x-y\) fica negativo em parte dele. O gabarito do livro, \(128\pi\), só é obtido com o disco inteiro.)
[Figura: a elipse do plano sobre o disco \(D\), com o elemento \(dS\) e a normal \(\hat n\).]
\(S: x+y+z = 4\), \(P\in S \Rightarrow P = (x, y, 4-x-y)\); \(D: x^2+y^2\le16\) (\(R = 4\)); \(\hat n\) na direção de \((1,1,1)\).
Parametrizando \(\varphi(x,y) = (x, y, 4-x-y)\), temos \(\varphi_x = (1,0,-1)\), \(\varphi_y = (0,1,-1)\):
\[\varphi_x\times\varphi_y = \begin{vmatrix}\hat\imath & \hat\jmath & \hat k\\ 1 & 0 & -1\\ 0 & 1 & -1\end{vmatrix} = (1)\hat\imath - (-1)\hat\jmath + (1)\hat k = (1,1,1)\quad\text{(aponta para cima)}\]
\[\Phi^F_S = \iint_D\langle\vec F(\varphi(x,y)),\ \varphi_x\times\varphi_y\rangle\,dx\,dy\]
1. Substituir a equação do plano no campo: como \(z = 4-x-y\), \(\vec F(\varphi(x,y)) = (x+y,\ y + (4-x-y),\ (4-x-y) + x) = (x+y,\ 4-x,\ 4-y)\).
\[\Phi^F_S = \iint_D\langle(x+y,\ 4-x,\ 4-y), (1,1,1)\rangle\,dx\,dy = \iint_D 8\,dx\,dy = \int_0^{2\pi}\int_0^4 8r\,dr\,d\theta = \int_0^{2\pi}64\,d\theta = 128\pi\]
Outra interpretação (manuscrita, não terminada): interpretando \(S\) como a superfície lateral do cilindro \(x^2+y^2 = 16\) entre os planos \(z = 0\) e \(z = 4-x-y\), calcularemos o fluxo para fora. Para usar o teorema da divergência, fechamos \(S\) com duas tampas: a inferior \(S_0\), em \(z = 0\), e a superior \(S_1\), em \(z = 4-x-y\).
1. Divergência do campo: para \(\vec F = (x+y,\ y+z,\ z+x)\), \(\operatorname{div}\vec F = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z} = 1+1+1 = 3\).
\[\therefore\ \Phi^F_S + \Phi^F_{S_0} + \Phi^F_{S_1} = 3\iiint_V dV\]
2. Região de integração: como \(0\le z\le 4-x-y\), precisaremos ter \(x+y\le4\). Assim, a projeção do sólido é \(D = \{(x,y)\in\mathbb{R}^2 : x^2+y^2\le16\ \text{e}\ x+y\le4\}\). OBS: não podemos integrar sobre o disco inteiro, pois em parte dele \(4-x-y<0\). Fazemos a rotação de coordenadas \(u = \frac{x+y}{\sqrt2}\), \(v = \frac{y-x}{\sqrt2}\), \(dx\,dy = du\,dv\): \(-4\le u\le 2\sqrt2\), \(-\sqrt{16-u^2}\le v\le\sqrt{16-u^2}\).
Complemento (o arquivo para aqui): calculando o fluxo lateral diretamente, com \(x = 4\cos\theta\), \(y = 4\operatorname{sen}\theta\), normal exterior \((\cos\theta, \operatorname{sen}\theta, 0)\) e \(dS = 4\,d\theta\,dz\), o integrando é \(\langle\vec F, \hat n\rangle\,dS = \left[16(1 + \operatorname{sen}\theta\cos\theta) + 4z\operatorname{sen}\theta\right]d\theta\,dz\). A altura \(h(\theta) = 4(1 - \cos\theta - \operatorname{sen}\theta)\) só é positiva para \(\frac{\pi}{2}<\theta<2\pi\), e
\[\Phi_{\text{lateral}} = \int_{\pi/2}^{2\pi}\left[16(1+\operatorname{sen}\theta\cos\theta)\,h(\theta) + 2\operatorname{sen}\theta\,h(\theta)^2\right]d\theta = 48\pi + \frac{256}{3}\approx 236{,}13\]
(valor conferido também por integração numérica).

**Passo 2 —** Se a superfície é a parte do plano sobre o disco com \(z\ge0\), a projeção tem \(x^2+y^2\le16\) e \(x+y\le4\). O produto com a normal orientada para cima continua \(8\). A distância do centro à reta de corte é \(4/\sqrt2=2\sqrt2\), e a meia corda também mede \(2\sqrt2\). A tampa excluída é um setor de ângulo \(\pi/2\) menos um triângulo: \(4\pi-8\). O disco recortado tem área \(16\pi-(4\pi-8)=12\pi+8\).

**Verificação:** A quadratura em Node de \(8\int_{-4}^{2\sqrt2}2\sqrt{16-u^2}\,du\) dá \(365{,}592895\), em concordância com \(96\pi+64\). A orientação invertida muda o sinal.

**Resposta:** Para o plano recortado com \(z\ge0\), o fluxo ascendente é \(96\pi+64\). Para o plano sobre o disco inteiro, é \(128\pi\). Para a lateral do cilindro descrita na transcrição, é \(48\pi+256/3\) para fora.

Palavras: fluxo campo (x+y, y+z, z+x) plano x+y+z=4 disco x^2+y^2<=16 normal (1,1,1) 128 pi cilindro lateral teorema da divergência div F = 3 exercício 8.5 interpretação do enunciado

## c3-l3-8-13-a-aro | exercicio | Exercício 8.13 a): massa de um aro de raio 2 com densidade λ(θ) = a sen²θ (verdadeiro: 2aπ)
Páginas: 5
Enunciado:
Das afirmações seguintes, quais são verdadeiras ou falsas? Justifique (\(a>0\), \(b>0\)). a) Um aro em forma circular de raio \(R = 2\) tem uma densidade linear \(\lambda(\theta) = a(\operatorname{sen}\theta)^2\); logo a massa total do aro é \(2a\pi\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Integre a densidade linear sobre o comprimento do aro.

**Passo 1 — Desenvolvimento da transcrição**

O aro tem raio \(R = 2\) e densidade linear \(\lambda(\theta) = a\operatorname{sen}^2(\theta)\). A densidade linear representa a massa por unidade de comprimento. Assim, um pequeno trecho de comprimento \(ds\) tem massa \(dm = \lambda(\theta)\,ds\), e a massa total é \(m = \int_C\lambda\,ds\).
Parametrizamos o aro por \(\vec r(\theta) = (2\cos\theta,\ 2\operatorname{sen}\theta)\), \(0\le\theta\le2\pi\). Derivando: \(\vec r\,'(\theta) = (-2\operatorname{sen}\theta,\ 2\cos\theta) \Rightarrow \|\vec r\,'(\theta)\| = \sqrt{4\operatorname{sen}^2\theta + 4\cos^2\theta} = 2\). Portanto \(ds = \|\vec r\,'(\theta)\|\,d\theta = 2\,d\theta\).
\[\therefore\ m = \int_0^{2\pi}a\operatorname{sen}^2(\theta)\cdot2\,d\theta = 2a\int_0^{2\pi}\operatorname{sen}^2\theta\,d\theta = 2a\int_0^{2\pi}\frac{1-\cos(2\theta)}{2}\,d\theta = a\left[\theta - \frac{\operatorname{sen}(2\theta)}{2}\right]_0^{2\pi} = 2a\pi\]
Logo, verdadeiro.

**Passo 2 —** O parâmetro é o ângulo e \(\|r'(\theta)\|=2\). Como \(\int_0^{2\pi}(1-\cos(2\theta))/2\,d\theta=\pi\), o fator \(2a\) produz \(2a\pi\).

**Verificação:** A densidade média é \(a/2\) e o aro tem comprimento \(4\pi\). O produto dá a mesma massa.

**Resposta:** Verdadeiro: \(m=2a\pi\).

Palavras: verdadeiro ou falso massa de um aro densidade linear lambda = a sen^2 theta integral de linha ds = 2 dtheta 2 a pi exercício 8.13

## c3-l3-8-13-b-gauss | exercicio | Exercício 8.13 b): cargas q = a e q = −4a no interior de S; o fluxo total é positivo? (falso)
Páginas: 5-6
Enunciado:
b) Dentro de uma superfície arbitrária e fechada \(S\) tem duas cargas \(q = a\) e \(q = -4a\) localizadas arbitrariamente. Então o fluxo total através de \(S\) é positivo.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use a lei de Gauss com normal para fora e some as cargas internas com seus sinais.

**Passo 1 — Desenvolvimento da transcrição**

Dentro da superfície \(S\) estão as cargas \(q_1 = a\), \(q_2 = -4a\). A carga total encerrada é a soma algébrica: \(Q_{\text{int}} = a - 4a = -3a\). Pela lei de Gauss, tomando a normal orientada para fora,
\[\Phi^E = \iint_S\langle\vec E, \hat n\rangle\,dS = \frac{Q_{\text{int}}}{\varepsilon_0}\]
Assim, \(\Phi_E = -\dfrac{3a}{\varepsilon_0} < 0\), pois \(a>0\) e \(\varepsilon_0>0\). Portanto, a afirmação de que o fluxo é positivo é falsa.
Geometricamente, fluxo negativo significa que há um saldo de linhas de campo entrando na superfície. A forma da superfície e a posição das cargas dentro dela não alteram esse fluxo total.

**Passo 2 —** A carga líquida é \(a+(-4a)=-3a\). Dividir por \(\varepsilon_0>0\) mantém o sinal negativo quando \(a>0\).

**Verificação:** Para \(a>0\), a carga negativa tem módulo quatro vezes maior e domina o saldo. Inverter a normal mudaria o sinal.

**Resposta:** Falso: o fluxo exterior é \(-3a/\varepsilon_0<0\).

Palavras: verdadeiro ou falso lei de Gauss carga elétrica encerrada duas cargas a - 4a = -3a fluxo elétrico negativo -3a/epsilon_0 exercício 8.13

## c3-l3-8-13-c-face-cubo | exercicio | Exercício 8.13 c): fluxo de F = (xz, axy, bz) pela face x = 1 do cubo unitário (falso em geral)
Páginas: 6
Enunciado:
c) O fluxo do campo \(\vec F = (xz,\ axy,\ bz)\) pela face \(x = 1\) do cubo \(0\le x,y,z\le1\) é \(\frac{b}{2}\). [Nota da transcrição: o enunciado do item c não aparece no arquivo; foi reconstruído a partir da resolução digitada, que fala em "a afirmação de que o fluxo é \(b/2\)".]
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Em uma face plana, escolha a normal exterior e projete o campo sobre ela antes de integrar.

**Passo 1 — Desenvolvimento da transcrição**

Fluxo pela face \(x = 1\) do cubo — falso em geral. O campo é \(\vec F = (xz,\ axy,\ bz)\). Consideramos o cubo \(0\le x, y, z\le1\). Na face \(x = 1\), a normal externa aponta no sentido positivo do eixo \(x\): \(\hat n = (1,0,0)\).
Uma parametrização dessa face é \(\varphi(y,z) = (1, y, z)\), \(0\le y, z\le1\). Os vetores tangentes são \(\varphi_y = (0,1,0)\), \(\varphi_z = (0,0,1)\), e \(\varphi_y\times\varphi_z = (1,0,0)\). Logo, o elemento de área orientado é \(\hat n\,dS = (1,0,0)\,dy\,dz\).
Substituindo \(x = 1\) no campo: \(\vec F(1,y,z) = (z,\ ay,\ bz)\). O produto escalar fica \(\vec F(1,y,z)\cdot(1,0,0) = z\). Somente a componente perpendicular à face contribui para o fluxo; as componentes \(ay\) e \(bz\) são tangenciais à face e desaparecem no produto escalar. Assim,
\[\Phi = \int_0^1\int_0^1 z\,dy\,dz = \int_0^1 z\,[y]_0^1\,dz = \int_0^1 z\,dz = \left[\frac{z^2}{2}\right]_0^1 = \frac{1}{2}\]
O resultado não depende de \(b\). Portanto, a afirmação de que o fluxo é \(b/2\) não vale para um \(b>0\) arbitrário; coincide com o resultado apenas quando \(b = 1\). Se o gabarito marca verdadeiro, há uma inconsistência com o enunciado escrito. Uma possível alteração que produziria \(b/2\) seria usar \(bxz\) como primeira componente do campo, mas isso é apenas uma hipótese.

**Passo 2 —** Em \(x=1\), a normal \((1,0,0)\) só retém \(xz=z\). Para cada \(z\), a largura em \(y\) vale \(1\), então \(\int_0^1\int_0^1 z\,dy\,dz=[z^2/2]_0^1\).

**Verificação:** No quadrado unitário, a média de \(z\) é \(1/2\). Os fatores \(a,b\) aparecem só nas componentes paralelas à face.

**Resposta:** Fluxo \(1/2\); a afirmação \(b/2\) só coincide se \(b=1\).

Palavras: verdadeiro ou falso fluxo face do cubo x=1 campo (xz, axy, bz) normal (1,0,0) fluxo 1/2 não depende de b componente tangencial exercício 8.13

## c3-l3-8-13-d-triangulo | exercicio | Exercício 8.13 d): fluxo de F = (0, a, b) pela face superior do triângulo ABC (verdadeiro: b/2)
Páginas: 7
Enunciado:
d) O fluxo do campo \(F = (0, a, b)\) através da face superior do triângulo plano \(ABC\) em que \(A = (0,0,0)\), \(B = (1,0,0)\), \(C = (1,1,0)\), é \(\frac{b}{2}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Projete o campo constante na normal superior e multiplique o resultado pela área do triângulo.

**Passo 1 — Desenvolvimento da transcrição**

Fluxo pela face superior do triângulo — verdadeiro. O campo é constante, \(\vec F = (0, a, b)\), e os vértices são \(A = (0,0,0)\), \(B = (1,0,0)\), \(C = (1,1,0)\). Como todos os vértices têm \(z = 0\), o triângulo está no plano \(xy\). A orientação superior corresponde a \(\hat n = (0,0,1)\). Assim, \(\vec F\cdot\hat n = (0,a,b)\cdot(0,0,1) = b\). A componente \(a\), paralela ao eixo \(y\), é tangencial ao triângulo e não contribui para o fluxo.
O triângulo tem catetos \(AB = 1\) e \(BC = 1\), portanto \(\text{Área}(ABC) = \frac{1\cdot1}{2} = \frac{1}{2}\). Como o produto escalar é constante:
\[\Phi = \iint_{ABC}b\,dS = b\,\text{Área}(ABC) = \frac{b}{2}\]
Também podemos escrever os limites explicitamente. A região triangular é \(D = \{(x,y) : 0\le x\le1,\ 0\le y\le x\}\). Logo,
\[\Phi = \int_0^1\int_0^x b\,dy\,dx = \int_0^1 bx\,dx = \frac{b}{2}\]
[Figuras: c) a face \(x = 1\) do cubo de lado \(L = 1\), com \(\hat n\) e \(dS\); d) o triângulo \(ABC\) no plano \(xy\), com a normal \(\hat n\) para cima.]

**Passo 2 —** No plano \(z=0\), a normal para cima é \((0,0,1)\), então \(F\cdot n=b\). Para \(0\le x\le1\), a largura \(0\le y\le x\) dá \(\int_0^1 bx\,dx=b/2\).

**Verificação:** O triângulo de base e altura unitárias tem área \(1/2\), e o fluxo tem o mesmo sinal de \(b\).

**Resposta:** Verdadeiro: o fluxo pela face superior é \(b/2\).

Palavras: verdadeiro ou falso fluxo campo constante (0,a,b) triângulo ABC plano xy face superior normal (0,0,1) área 1/2 fluxo b/2 exercício 8.13
