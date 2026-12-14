---
id: c3-integraldupla
titulo: Cálculo III · Integrais duplas e triplas: anotações (Riemann, regiões, mudança de variável, massa, inércia, coordenadas esféricas)
disciplina: Cálculo III
assunto: soma de Riemann, integral dupla, área, mudança de variável, jacobiano, massa, centro de massa, momento de inércia, integral tripla, coordenadas cilíndricas e esféricas
origem: Anotações de aula sobre integrais duplas e triplas (arquivo "integraldupla", 18 páginas)
selo: anotações de aula, transcrição não revisada
---

Transcrição fiel das anotações manuscritas. Observações entre colchetes que começam com "Nota da transcrição" não estão no original; os trechos marcados "Complemento" terminam contas que o manuscrito deixou em aberto.

## c3-idp-riemann-definicao | exercicio | Volume sob z = x + 2y em [0, 4] × [2, 4] pela soma de Riemann (definição)
Páginas: 1-2
Enunciado:
Calcule, pela definição (soma de Riemann com partição homogênea), o volume do sólido \(W\) sob o plano \(z = f(x,y) = x + 2y\) e acima do retângulo \(D = [0,4]\times[2,4]\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Monte a soma de Riemann com incrementos e pontos da malha explícitos.

**Passo 1 — Desenvolvimento da transcrição**

Soma de Riemann pela definição. [Figura 3D: o plano sobre o retângulo, dividido em \(n\) partes em cada direção.]
\(f(x,y) = x + 2y\); \(z = x + 2y \Rightarrow x + 2y - z = 0\) (plano). \(D = [0,4]\times[2,4]\).
\(W = \{(x,y,z)\in\mathbb{R}^3 : \underbrace{0\le x\le 4,\ 2\le y\le 4}_{\text{base}},\ \underbrace{0\le z\le x+2y}_{\text{superfície}}\}\).
Proposta: partição homogênea. \(x_0 = 0\), \(x_n = 4\); \(y_0 = 2\), \(y_n = 4\).
\[\Delta x = \frac{4-0}{n} = \frac{4}{n},\qquad \Delta y = \frac{4-2}{n} = \frac{2}{n},\qquad A = \Delta x\,\Delta y = \frac{4}{n}\cdot\frac{2}{n} = \frac{8}{n^2}\]
[Grade: o retângulo genérico tem canto inferior \((x_{i-1}, y_{j-1})\) e canto superior \((x_i, y_j)\); a altura do prisma é \(f(x_i, y_j) = x_i + 2y_j\).]
\(x_0 = 0\), \(x_1 = x_0 + \Delta x\), \(x_2 = x_0 + 2\Delta x\), \(x_3 = x_0 + 3\Delta x\), …, \(x_i = x_0 + i\Delta x \Rightarrow x_i = \frac{4i}{n}\).
\(y_0 = 2\), \(y_1 = 2 + \Delta y\), …, \(y_j = 2 + j\Delta y \Rightarrow y_j = 2 + \frac{2j}{n}\).
Somas úteis: \(\sum_{k=1}^{n}k = \frac{n(n+1)}{2}\), \(\sum_{k=1}^{n}a = an\) (\(a\) constante).
Volume de um prisma: \(f(x_i, y_j)\,\Delta x\,\Delta y = \left(\frac{4i}{n} + 4 + \frac{4j}{n}\right)\cdot\frac{8}{n^2}\).
\[\operatorname{Vol}(W) \approx \sum_{i=1}^{n}\sum_{j=1}^{n}f(x_i,y_j)\,\Delta x\,\Delta y = \frac{8}{n^2}\sum_{i=1}^{n}\sum_{j=1}^{n}\left(\frac{4i}{n} + 4 + \frac{4j}{n}\right)\]
\[= \frac{8}{n^2}\sum_{i=1}^{n}\left(4i + 4n + 2(n+1)\right) = \frac{8}{n^2}\left(\sum_{i=1}^{n}(6n+2) + 4\sum_{i=1}^{n}i\right) = \frac{8}{n^2}\left((6n+2)n + \frac{n(n+1)}{2}\cdot4\right)\]
\[\operatorname{Vol}(W) = \lim_{n\to\infty}\sum_{i=1}^{n}\sum_{j=1}^{n}f(x_i,y_j)\,\Delta x\,\Delta y = \lim_{n\to\infty}\left(\frac{8n(6n+2)}{n^2} + \frac{8\cdot2\cdot n(n+1)}{n^2}\right) = \lim_{n\to\infty}\left(48 + \frac{16}{n} + 16 + \frac{16}{n}\right) = 64\ \text{u.v.}\]
Conferência pela integral: \(\int_0^4\int_2^4(x+2y)\,dy\,dx = \int_0^4(2x + 12)\,dx = 16 + 48 = 64\).
[Nota da transcrição: no manuscrito \(W\) aparece com \(0\le x\le 1\) e \(y_j\) aparece como "\(2 + \frac{2j}{n} = \frac{4j}{n}\)"; o cálculo usa corretamente \(0\le x\le4\) e \(f(x_i,y_j) = \frac{4i}{n} + 4 + \frac{4j}{n}\).]

**Passo 2 —** Para \(n\) divisões em cada eixo, \(\Delta A=8/n^2\), \(x_i=4i/n\), \(y_j=2+2j/n\). Ao somar \(f(x_i,y_j)=4i/n+4+4j/n\), use \(\sum_i i=n(n+1)/2\); cada termo que depende de um índice se repete \(n\) vezes no outro. Assim a soma é \(64+32/n\).

**Verificação:** A média da função afim no retângulo é seu valor no centro \((2,3)\): \(8\). A área \(8\) dá \(64\).

**Resposta:** A integral dupla vale \(64\).

Palavras: soma de Riemann definição integral dupla partição homogênea plano z=x+2y retângulo [0,4]x[2,4] limite n infinito somatório n(n+1)/2 volume 64

## c3-idp-prova-q2-riemann | exercicio | Q2 da prova: integral de f(x, y) = bxy em [0, a] × [0, b] pela soma de Riemann (a = 7, b = 1)
Páginas: 2-3
Enunciado:
Seja \(f : [0,a]\times[0,b]\to\mathbb{R}\), \((x,y)\mapsto f(x,y) = bxy\). Calcule \(\iint_D f(x,y)\,dA\) pela soma de Riemann. (Na versão resolvida: \(a = 7\), \(b = 1\).)
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Separe a soma dupla em um produto porque \(f=bxy\) e a região é retangular.

**Passo 1 — Desenvolvimento da transcrição**

Para \(a = 7\), \(b = 1\): \(D = [0,7]\times[0,1]\), \(f(x,y) = xy\). Proposta: partição homogênea (\(n\) partes em \(x\), \(m\) partes em \(y\)).
\[\Delta x = \frac{7-0}{n} = \frac{7}{n},\qquad \Delta y = \frac{1-0}{m} = \frac{1}{m}\]
\[S_{n,m} = \sum_{i=1}^{n}\sum_{j=1}^{m}f(x_i^*, y_j^*)\,\Delta x_i\,\Delta y_j = \sum_{i=1}^{n}\sum_{j=1}^{m}f(x_i, y_j)\,\Delta x\,\Delta y\]
\(x_i = x_0 + i\Delta x \Rightarrow x_i = i\left(\frac{7}{n}\right) = \frac{7i}{n}\); \(y_j = y_0 + j\Delta y \Rightarrow y_j = \frac{j}{m}\).
\[S_{n,m} = \sum_{i=1}^{n}\sum_{j=1}^{m}\left(\frac{7i}{n}\right)\left(\frac{j}{m}\right)\frac{7}{nm} = \frac{49}{n^2m^2}\sum_{i=1}^{n}i\sum_{j=1}^{m}j = \frac{m(m+1)}{2}\cdot\frac{49}{n^2m^2}\cdot\frac{n(n+1)}{2}\]
\[S_{n,m} = \frac{49}{4}\cdot\frac{(m+1)}{m}\cdot\frac{(n+1)}{n} = \frac{49}{4}\left(1+\frac{1}{m}\right)\left(1+\frac{1}{n}\right)\]
\[\iint_D f(x,y)\,dA = \lim_{n,m\to\infty}\frac{49}{4}\left(1+\frac{1}{m}\right)\left(1+\frac{1}{n}\right) = \frac{49}{4}\]
Complemento (caso geral): o mesmo cálculo com \(\Delta x = \frac{a}{n}\), \(\Delta y = \frac{b}{m}\) dá \(\iint_D bxy\,dA = b\cdot\frac{a^2}{2}\cdot\frac{b^2}{2} = \frac{a^2b^3}{4}\) (com \(a = 7\), \(b = 1\): \(\frac{49}{4}\)).

**Passo 2 —** Cada termo é \(b(ai/n)(bj/m)\) vezes \(ab/(nm)\). Então \(S_{n,m}=\frac{a^2b^3}{n^2m^2}\frac{n(n+1)}2\frac{m(m+1)}2\), que tende a \(a^2b^3/4\).

**Verificação:** A integral iterada também separa: \(b[a^2/2][b^2/2]\). Com \(a=7,b=1\), o resultado é \(49/4\).

**Resposta:** \(\displaystyle I=a^2b^3/4=49/4\) para os parâmetros da prova.

Palavras: prova questão 2 soma de Riemann f(x,y)=bxy retângulo [0,a]x[0,b] a=7 b=1 partição n m 49/4 a^2 b^3/4

## c3-idp-prova-q1-xy-sobre-r2 | exercicio | Q1 da prova: ∫ de a/2 a a ∫ de 0 a x de xy/(x² + y²) dy dx (a = 7)
Páginas: 3-4
Enunciado:
Calcular \(\displaystyle\int_{a/2}^{a}\int_0^{x}\frac{xy}{x^2+y^2}\,dy\,dx\) e desenhar a região de integração. (Na versão resolvida, \(a = 7\).)
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Integre primeiro em \(y\), usando \(u=x^2+y^2\) com \(x\) fixo.

**Passo 1 — Desenvolvimento da transcrição**

Para \(a = 7\): \(\displaystyle\int_{7/2}^{7}\int_0^{x}\frac{xy}{x^2+y^2}\,dy\,dx\).
[Gráfico: a região entre o eixo \(x\) e a reta \(y = x\), de \(x = \frac{7}{2}\) a \(x = 7\) (um trapézio).]
\(W = \{(x,y)\in\mathbb{R}^2 : 0\le y\le x,\ \frac{7}{2}\le x\le 7\}\).
Substituição \(u = x^2+y^2\), \(du = 2y\,dy\), \(\frac{du}{2} = y\,dy\):
\[\int_{7/2}^{7}x\left[\int_0^x\frac{y}{x^2+y^2}\,dy\right]dx = \int_{7/2}^{7}x\left[\frac{1}{2}\int\frac{1}{u}\,du\right]dx = \int_{7/2}^{7}\frac{x}{2}\left[\ln(x^2+y^2)\right]_0^x dx = \int_{7/2}^{7}\frac{x}{2}\left[\ln(x^2+x^2) - \ln(x^2+0)\right]dx\]
\[= \int_{7/2}^{7}\frac{x}{2}\left(\ln(2x^2) - \ln(x^2)\right)dx = \int_{7/2}^{7}\frac{x}{2}\left(\ln2 + \ln x^2 - \ln x^2\right)dx = \int_{7/2}^{7}\frac{x}{2}\ln2\,dx = \frac{\ln2}{2}\int_{7/2}^{7}x\,dx\]
\[= \frac{\ln2}{2}\left[\frac{x^2}{2}\right]_{7/2}^{7} = \frac{\ln2}{4}\left[49 - \frac{49}{4}\right] = \frac{\ln2}{4}\cdot\frac{196-49}{4} = \frac{\ln2}{16}\cdot147 = \frac{147\ln2}{16}\]
Complemento (caso geral): \(\frac{\ln2}{4}\left(a^2 - \frac{a^2}{4}\right) = \frac{3a^2\ln2}{16}\).

**Passo 2 —** O diferencial é \(du=2y\,dy\); os limites passam de \(0,x\) para \(x^2,2x^2\). Assim a integral interna é \((x/2)(\ln(2x^2)-\ln x^2)=x\ln2/2\).

**Verificação:** Como \(x>0\), a primitiva e os logaritmos estão definidos. Em \(a=7\), a diferença \(a^2-(a/2)^2=147/4\) é positiva.

**Resposta:** \(\displaystyle I=3a^2\ln2/16=147\ln2/16\) quando \(a=7\).

Palavras: prova questão 1 integral dupla xy/(x^2+y^2) região entre y=0 e y=x trapézio substituição u=x^2+y^2 logaritmo ln 2 147 ln2/16 3a^2 ln2/16

## c3-idp-area-parabola-reta | exercicio | Exemplo 5: área entre x = y² − 4 e y = −x + 2, pelos tipos II e I
Páginas: 4-5
Enunciado:
Calcular a área limitada pelas curvas \(x = y^2 - 4\) e a curva \(y = -x + 2\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Calcule a área pelas duas ordens e identifique onde uma fatia vertical troca de fronteira superior.

**Passo 1 — Desenvolvimento da transcrição**

\(x = y^2 - 4\) corta o eixo \(y\) onde \(y^2 - 4 = 0\), \(y^2 = 4 \Rightarrow y = \pm2\). [Gráfico: a parábola deitada \(x = y^2-4\) (vértice em \((-4,0)\)) e a reta \(y = 2 - x\); a região fica entre elas, de \(y = -3\) a \(y = 2\).]
Tipo II: \(D = \{(x,y)\in\mathbb{R}^2 : y_0\le y\le y_1,\ g(y)\le x\le h(y)\}\).
Quem é \(g(y)\) e \(h(y)\): \(g(y) = y^2-4\); \(y = -x+2 \Rightarrow x = 2-y \Rightarrow h(y) = 2-y\).
Quem é \(y_0\) e \(y_1\): \(2 - y = y^2 - 4 \Rightarrow y^2 + y - 6 = 0 \Rightarrow y = \dfrac{-1\pm\sqrt{1+24}}{2} = \dfrac{-1\pm5}{2} = 2\) e \(-3\).
\(D = \{(x,y)\in\mathbb{R}^2 : -3\le y\le 2,\ y^2-4\le x\le 2-y\}\).
\[A = \iint_D dx\,dy = \int_{-3}^{2}\int_{y^2-4}^{2-y}1\,dx\,dy = \int_{-3}^{2}[x]_{y^2-4}^{2-y}dy = \int_{-3}^{2}\left((2-y) - (y^2-4)\right)dy = \int_{-3}^{2}(-y^2 - y + 6)\,dy\]
\[= \left[-\frac{y^3}{3} - \frac{y^2}{2} + 6y\right]_{-3}^{2} = \left(-\frac{8}{3} - \frac{4}{2} + 12\right) - \left(\frac{27}{3} - \frac{9}{2} - 18\right) = \frac{-16-12+72}{6} - \frac{54-27-108}{6} = \frac{125}{6}\]
Região tipo I: a região é dividida pela reta \(x = 0\) em duas partes, \(I_A = A_I + A_{II}\). [Gráfico: parte I entre \(x = -4\) e \(x = 0\); parte II entre \(x = 0\) e \(x = x_1\).]
Quem é o \(g(x)\) e \(h(x)\) da 1ª região: \(x = y^2 - 4 \Rightarrow y = \pm\sqrt{x+4}\), \(-\sqrt{x+4}\le y\le\sqrt{x+4}\).
Quem é o \(g(x)\) e \(h(x)\) da 2ª região: \(-\sqrt{x+4}\le y\le -x+2\).
Então: \(D_I = \{(x,y) : -4\le x\le 0,\ -\sqrt{x+4}\le y\le\sqrt{x+4}\}\), \(D_{II} = \{(x,y) : 0\le x\le x_1,\ -\sqrt{x+4}\le y\le -x+2\}\), onde \(x_1\): \((\sqrt{x+4})^2 = (-x+2)^2 \Rightarrow x + 4 = x^2 - 4x + 4 \Rightarrow x^2 - 5x = 0 \Rightarrow x(x-5) = 0 \Rightarrow x_1 = 5\).
\[I_A = \int_{-4}^{0}\int_{-\sqrt{x+4}}^{\sqrt{x+4}}dy\,dx + \int_0^5\int_{-\sqrt{x+4}}^{-x+2}dy\,dx = \int_{-4}^{0}2\sqrt{x+4}\,dx + \int_0^5\left(-x + 2 + \sqrt{x+4}\right)dx\]
\[= 2\left[\frac{2(x+4)^{3/2}}{3}\right]_{-4}^{0} + [2x]_0^5 - \left[\frac{x^2}{2}\right]_0^5 + \left[\frac{2(x+4)^{3/2}}{3}\right]_0^5 = \frac{32}{3} + 10 - \frac{25}{2} + \left(18 - \frac{16}{3}\right) = \frac{64 + 60 - 75 + 108 - 32}{6} = \frac{125}{6}\]
As duas formas dão \(\frac{125}{6}\).
[Nota da transcrição: na última linha do manuscrito o termo \(\frac{2(0+4)^{3/2}}{3} = \frac{16}{3}\) aparece como \(\frac{32}{3}\) (e "\(-64\)" no numerador); com \(\frac{16}{3}\) a soma dá exatamente \(\frac{125}{6}\), o valor que o manuscrito escreve.]

**Passo 2 —** O encontro da reta e da parábola dá \((y+3)(y-2)=0\). As projeções dos pontos de encontro em \(x\) são \(5\) e \(0\). Em \(-4\le x\le0\), \(y_{\mathrm{sup}}=\sqrt{x+4}\); em \(0\le x\le5\), \(y_{\mathrm{sup}}=2-x\). A fronteira inferior nas duas faixas é \(-\sqrt{x+4}\).

**Verificação:** Na ordem horizontal, use \(\int_{-3}^2(y+3)(2-y)\,dy\). Com \(s=y+3\), é \(\int_0^5(5s-s^2)\,ds=125/2-125/3=125/6\).

**Resposta:** A área é \(125/6\) nas duas ordens.

Palavras: área entre parábola x=y^2-4 e reta y=-x+2 integral dupla tipo 1 tipo 2 dividir região 125/6 interseção y=2 y=-3 x=5

## c3-idp-esfera-polares | exercicio | ∫₀ᵃ ∫₀^√(a² − x²) √(a² − x² − y²) dy dx em coordenadas polares
Páginas: 6
Enunciado:
Calcule \(\displaystyle\int_0^a\int_0^{\sqrt{a^2-x^2}}\sqrt{a^2-x^2-y^2}\,dy\,dx\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use polares para o quarto de disco e a substituição \(u=a^2-r^2\) para a altura esférica.

**Passo 1 — Desenvolvimento da transcrição**

\(\sqrt{a^2-x^2-y^2} = \sqrt{a^2-r^2}\). [Gráfico: o quarto de disco de raio \(a\) no 1º quadrante.]
Substituição \(u = a^2 - r^2\), \(du = -2r\,dr\), \(\frac{du}{-2} = r\,dr\) (\(\frac{1}{2} + 1 = \frac{3}{2}\)):
\[\int_0^{\pi/2}\int_0^a\sqrt{a^2-r^2}\,r\,dr\,d\theta = \int_0^{\pi/2}-\frac{1}{2}\left[\frac{2u^{3/2}}{3}\right]d\theta = \int_0^{\pi/2}-\left[\frac{(a^2-r^2)^{3/2}}{3}\right]_0^a d\theta = \int_0^{\pi/2}-\frac{(a^2-a^2)^{3/2} - (a^2-0^2)^{3/2}}{3}\,d\theta\]
\[= \int_0^{\pi/2}\frac{(a^2)^{3/2}}{3}\,d\theta = \frac{(a^2)^{3/2}}{3}\cdot\frac{\pi}{2} = \frac{\pi a^3}{6}\]
(É o volume de um oitavo da bola de raio \(a\): \(\frac{1}{8}\cdot\frac{4\pi a^3}{3}\).)

**Passo 2 —** Para \(r:0\to a\), \(u:a^2\to0\) e \(r\,dr=-du/2\). A integral radial vira \(\frac12\int_0^{a^2}\sqrt u\,du=\frac12(2/3)a^3=a^3/3\).

**Verificação:** A altura é a semiesfera superior e a base ocupa um quadrante; logo o volume é \(1/8\) da esfera completa.

**Resposta:** \(\pi a^3/6\).

Palavras: coordenadas polares raiz de a^2-x^2-y^2 quarto de disco substituição u=a^2-r^2 pi a^3/6 oitavo da esfera

## c3-idp-inverter-ordem | exercicio | Exemplo 11: inverter a ordem de ∫₀¹ ∫₀^√(1 − x²) (x² + y²) dy dx
Páginas: 6
Enunciado:
Inverter a ordem de integração da integral dupla \(\displaystyle\int_0^1\int_0^{\sqrt{1-x^2}}(x^2+y^2)\,dy\,dx\). Em seguida interpretar a região de integração.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Descreva a mesma região começando pelo eixo \(y\) para trocar a ordem.

**Passo 1 — Desenvolvimento da transcrição**

Região (tipo I): \(0\le y\le\sqrt{1-x^2}\), \(0\le x\le 1\). \((y)^2 = (\sqrt{1-x^2})^2 \Rightarrow x^2+y^2 = 1\): é o quarto de disco unitário no 1º quadrante. [Gráfico.]
Como tipo II: \(0\le y\le 1\), \(g(y)\le x\le h(y)\) com \(g(y) = 0\) e \(x = h(y)\): \(y^2 + x^2 = 1 \Rightarrow x^2 = 1-y^2 \Rightarrow x = \pm\sqrt{1-y^2}\) (fica o \(+\)).
\[\int_0^1\int_0^{\sqrt{1-x^2}}(x^2+y^2)\,dy\,dx = \int_0^1\int_0^{\sqrt{1-y^2}}(x^2+y^2)\,dx\,dy\]
Complemento: em polares, \(\int_0^{\pi/2}\int_0^1 r^2\cdot r\,dr\,d\theta = \frac{\pi}{2}\cdot\frac{1}{4} = \frac{\pi}{8}\).

**Passo 2 —** Das condições originais, \(x,y\ge0\) e \(x^2+y^2\le1\). Para \(0\le y\le1\), a fatia horizontal vai de \(x=0\) a \(x=\sqrt{1-y^2}\).

**Verificação:** O quarto de disco é simétrico na troca de \(x\) com \(y\). Em polares, \(\int_0^{\pi/2}d\theta\int_0^1r^3\,dr=\pi/8\), conferindo a integral.

**Resposta:** \(\displaystyle\int_0^1\int_0^{\sqrt{1-y^2}}(x^2+y^2)\,dx\,dy=\pi/8\).

Palavras: inverter ordem de integração trocar dy dx por dx dy quarto de disco unitário x^2+y^2 pi/8 tipo I tipo II

## c3-idp-mudanca-variavel | explicacao | Mudança de variável na integral dupla: fator jacobiano; caso polar J = r; ∬ e^(x² + y²) no disco
Páginas: 7
Resolução:
Mudança de variável: \((u,v)\mapsto(x(u,v),\ y(u,v))\), \(x = x(u,v)\), \(y = y(u,v)\).
Fator jacobiano:
\[J = \begin{vmatrix}\dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v}\\ \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v}\end{vmatrix},\qquad \iint_{\Omega}f(x,y)\,dx\,dy = \iint_{\Omega^*}f(x(u,v), y(u,v))\,|J|\,du\,dv\]
Caso particular: \((x,y)\to(r,\theta)\), \(x = r\cos\theta\), \(y = r\operatorname{sen}\theta\):
\[J = \begin{vmatrix}\dfrac{\partial x}{\partial r} & \dfrac{\partial x}{\partial\theta}\\ \dfrac{\partial y}{\partial r} & \dfrac{\partial y}{\partial\theta}\end{vmatrix} = \begin{vmatrix}\cos\theta & -r\operatorname{sen}\theta\\ \operatorname{sen}\theta & r\cos\theta\end{vmatrix} = r\cos^2\theta - (-r\operatorname{sen}^2\theta) = r(1) = r\]
Ex.: \(\iint_{\Omega}e^{x^2+y^2}\,dx\,dy\), \(\Omega = \{(x,y)\in\mathbb{R}^2 : x^2+y^2\le R^2\}\): \(0\le\theta\le2\pi\), \(0\le r\le R\). Com \(u = r^2\), \(du = 2r\,dr \Rightarrow \frac{du}{2} = r\,dr\):
\[\int_0^{2\pi}\int_0^R e^{r^2}\,r\,dr\,d\theta = \int_0^{2\pi}\int e^u\frac{du}{2}\,d\theta = \int_0^{2\pi}\frac{1}{2}\left[e^{r^2}\right]_0^R d\theta = \frac{1}{2}\int_0^{2\pi}\left[e^{R^2} - e^0\right]d\theta = \pi(e^{R^2} - e^0) = \pi(e^{R^2} - 1)\]
Palavras: mudança de variável integral dupla jacobiano determinante |J| du dv coordenadas polares J=r e^(x^2+y^2) disco raio R pi(e^{R^2}-1)

## c3-idp-ln-xy-hiperboles | exercicio | ∬ ln(xy) na região entre y = x, y = 2x, xy = 1 e xy = 4 (u = xy, v = y/x)
Páginas: 8
Enunciado:
Calcule \(\iint_{\Omega}\ln(xy)\,dx\,dy\), onde \(\Omega\) é a região do 1º quadrante limitada pelas retas \(y = x\), \(y = 2x\) e pelas hipérboles \(y = \frac{1}{x}\), \(y = \frac{4}{x}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use \(u=xy\) e \(v=y/x\), que transformam as bordas do setor do primeiro quadrante em lados de um retângulo.

**Passo 1 — Desenvolvimento da transcrição**

[Gráfico: a região \(\Omega\) entre as retas \(y = x\), \(y = 2x\) e as hipérboles \(xy = 1\), \(xy = 4\).]
\(y = 2x \Rightarrow \frac{y}{x} = 2\); \(y = x \Rightarrow \frac{y}{x} = 1\) \(\Rightarrow v = \frac{y}{x}\), \(1\le v\le2\).
\(y = \frac{1}{x} \Rightarrow xy = 1\); \(y = \frac{4}{x} \Rightarrow xy = 4\) \(\Rightarrow u = xy\), \(1\le u\le4\).
[No plano \(uv\), \(\Omega^*\) é o retângulo \([1,4]\times[1,2]\).]
\[\iint_{\Omega}\ln(xy)\,dx\,dy = \iint_{\Omega^*}\ln(u)\,J\,du\,dv\]
Como \((u,v)\) estão em função de \((x,y)\), invertemos o determinante do fator jacobiano:
\[J^* = \begin{vmatrix}\dfrac{\partial u}{\partial x} & \dfrac{\partial u}{\partial y}\\ \dfrac{\partial v}{\partial x} & \dfrac{\partial v}{\partial y}\end{vmatrix} = \begin{vmatrix}y & x\\ -\dfrac{y}{x^2} & \dfrac{1}{x}\end{vmatrix} = \frac{y}{x} - \left(-\frac{xy}{x^2}\right) = \frac{y}{x} + \frac{y}{x} = \frac{2y}{x} = 2v\ \Rightarrow\ J = \frac{1}{J^*} = \frac{1}{2v}\]
\[\int_1^2\int_1^4\ln(u)\,\frac{1}{2v}\,du\,dv = \int_1^2\frac{1}{2v}\int_1^4\ln(u)\,du\,dv = \int_1^2\frac{1}{2v}\left[u\ln(u) - u\right]_1^4dv = \int_1^2\frac{1}{2v}\left[4\ln(2^2) - 4 - \ln(1) + 1\right]dv\]
\[= \int_1^2\frac{1}{2v}\left[8\ln(2) - 3\right]dv = \frac{8\ln(2)-3}{2}\left[\ln(v)\right]_1^2 = \frac{8\ln(2)-3}{2}\left[\ln(2) - \ln(1)\right] = \frac{8(\ln2)^2 - 3\ln2}{2}\]
Conferência pelo jacobiano direto: \(u\cdot v = xy\cdot\frac{y}{x} = y^2 \Rightarrow y = \sqrt{uv}\); \(\frac{u}{v} = \frac{xy}{y/x} = x^2 \Rightarrow x = \sqrt{\frac{u}{v}}\).
\[J = \begin{vmatrix}\dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v}\\ \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v}\end{vmatrix} = \begin{vmatrix}\dfrac{1}{2\sqrt{uv}} & -\dfrac{\sqrt u}{2\sqrt{v^3}}\\ \dfrac{\sqrt v}{2\sqrt u} & \dfrac{\sqrt u}{2\sqrt v}\end{vmatrix} = \frac{1}{4v} + \frac{1}{4v} = \frac{1}{2v}\]
[Nota da transcrição: no manuscrito a linha de \(J^*\) termina em "\(= 2v = \frac{1}{2v}\)"; o correto é \(J^* = 2v\) e \(J = \frac{1}{J^*} = \frac{1}{2v}\), como a conferência mostra.]

**Passo 2 —** Aplique por partes: \(\int_1^4\ln u\,du=[u\ln u-u]_1^4=4\ln4-3=8\ln2-3\). Em \(v\), \(\int_1^2 dv/(2v)=\ln2/2\). O produto dá o valor transcrito.

**Verificação:** Na inversa do primeiro quadrante, \(x=\sqrt{u/v}\), \(y=\sqrt{uv}\), os dois produtos do determinante valem \(1/(4v)\) e \(-1/(4v)\). Se a região for definida incluindo também o setor oposto no terceiro quadrante, é preciso somar a segunda folha do mapa: por simetria, obtém-se o dobro.

**Resposta:** No setor do primeiro quadrante representado, \(I=(8\ln2-3)\ln2/2\).

Palavras: mudança de variável u=xy v=y/x hipérboles xy=1 xy=4 retas y=x y=2x jacobiano inverso 1/(2v) ln(xy) integral de ln u por partes (8 ln^2 2 - 3 ln 2)/2

## c3-idp-massa-cm-inercia | explicacao | Massa, centro de massa, centroide e momento de inércia de uma lâmina
Páginas: 9
Resolução:
Massa. [Figura: lâmina \(\Omega\) no plano \(xy\), com o elemento \(dA = dx\,dy\) (elemento diferencial de área) no ponto \((x,y)\); \(\sigma(x,y)\): densidade superficial.]
\[\sigma(x,y) = \frac{dm}{dA}\ \Rightarrow\ dm = \sigma\,dA,\qquad \iint dm = \iint\sigma(x,y)\,dx\,dy,\qquad M_T = \iint_{\Omega}\sigma(x,y)\,dx\,dy\]
Centro de massa (C.M.). [Figura: um objeto empurrado por uma força \(F\) se move como se a massa estivesse no C.M.]
\[\bar x = \frac{\sum m_ix_i}{\sum m_i}\ \Rightarrow\ \frac{\iint x\,dm}{\iint dm} = \frac{\overbrace{\iint x\,dm}^{M_y}}{M_T} = \frac{\iint x\,\sigma\,dA}{M_T},\qquad \bar y = \frac{\sum m_iy_i}{\sum m_i}\ \Rightarrow\ \frac{\iint y\,dm}{\iint dm} = \frac{\overbrace{\iint y\,dm}^{M_x}}{M_T} = \frac{\iint y\,\sigma\,dA}{M_T}\]
Se a densidade for constante, \(\sigma = \sigma_0\) = cte (material homogêneo):
\[\bar x = \frac{\iint x\,\sigma_0\,dA}{\iint\sigma_0\,dA}\ \Rightarrow\ \bar x = \frac{\iint x\,dA}{\iint dA},\qquad \bar y = \frac{\iint y\,dA}{\iint dA}\]
(\(\iint dA\) = área total). Nesse caso o ponto \((\bar x, \bar y)\) é o centroide.
Momento de inércia. [Figura: o elemento \(dm\) na posição \((x,y)\), a distância \(\rho\) da origem, \(\rho^2 = x^2+y^2\).] Momento de inércia de "\(dm\)" em relação à origem (O.C.):
\[dI = dm\,\rho^2,\qquad I_m = \iint dI = \iint\rho^2\,dm\]
\[I_{O.C.} = \iint\rho^2\sigma\,dA = \iint(x^2+y^2)\,\sigma\,dA = I_y + I_x,\qquad I_y = \iint_{\Omega}x^2\sigma\,dA,\quad I_x = \iint_{\Omega}y^2\sigma\,dA\]
[Nota da transcrição: no desenho está "\(\rho = x^2+y^2\)"; o correto é \(\rho^2 = x^2+y^2\), como nas fórmulas.]

**Complemento (passo a passo)**

**Exemplo resolvido.** No quadrado \([0,1]^2\) de densidade \(\rho=2\), \(M=2\cdot1=2\). O momento para \(\bar x\) é \(\iint 2x\,dA=[x^2]_0^1=1\), logo \(\bar x=1/2\); a simetria dá \(\bar y=1/2\). Para o eixo \(x\), \(I_x=\iint 2y^2\,dA=2/3\).

Palavras: massa densidade superficial sigma dm = sigma dA centro de massa momento M_x M_y centroide material homogêneo momento de inércia I_x I_y polar I_0 = I_x + I_y lâmina

## c3-idp-lamina-parabola | exercicio | Massa e centro de massa da lâmina entre y = 0 e y = −x² + 4 com densidade 4|x|
Páginas: 9-10
Enunciado:
Determine as coordenadas do centro de massa e a massa de uma lâmina plana \(\Omega\) limitada pelas curvas \(y = 0\), \(y = -x^2+4\), cuja densidade superficial é \(\rho(x,y) = 4|x|\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use a simetria em \(x\) para reduzir a massa e os momentos, e depois divida os momentos pela massa.

**Passo 1 — Desenvolvimento da transcrição**

\(D = \{(x,y)\in\mathbb{R}^2 : -2\le x\le 2,\ 0\le y\le -x^2+4\}\).
Como calcular o C.M.: \(\bar x = \dfrac{\iint_{\Omega}x\rho(x,y)\,dA}{\iint_{\Omega}\rho(x,y)\,dA = M_T}\), \(\bar y = \dfrac{\iint_{\Omega}y\rho(x,y)\,dA}{\iint_{\Omega}\rho(x,y)\,dA = M_T}\).
Logo:
\[\iint_{\Omega}x\rho\,dA = \iint x\cdot4|x|\,dx\,dy = \int_{-2}^{2}\int_0^{4-x^2}4x|x|\,dy\,dx = \int_{-2}^{2}4x|x|\int_0^{4-x^2}dy\,dx = \int_{-2}^{2}4x|x|(4-x^2)\,dx = 0\]
Se \(f(x)\) for ímpar e estiver no intervalo \([-\Delta, \Delta]\), então \(\int_{-\Delta}^{\Delta}f(x)\,dx = 0\). Provando que \(f(x)\) é ímpar: \(f(-x) = -x\cdot4|-x|\cdot(-(-x)^2+4) = -x\cdot4|x|(-x^2+4) = -f(x)\).
Agora em \(\bar y\):
\[\iint_{\Omega}y\rho\,dA = \int_{-2}^{2}\int_0^{-x^2+4}y\cdot4|x|\,dy\,dx = \int_{-2}^{2}4|x|\left[\frac{y^2}{2}\right]_0^{-x^2+4}dx = \int_{-2}^{2}2|x|(-x^2+4)^2\,dx = 2\int_0^2 2x(-x^2+4)^2\,dx\]
Se a função for par, podemos trocar os limites de integração de \([-\Delta,\Delta]\to[0,\Delta]\cdot2 \Rightarrow 2\int_0^{\Delta}f(x)\,dx\). Provando que é par: \(f(-x) = 2|-x|(-(-x)^2+4)^2 = 2|x|(-x^2+4)^2 = f(x)\).
Com \(u = -x^2+4\), \(-du = 2x\,dx\):
\[2\int_0^2 2x(-x^2+4)^2\,dx = -2\int u^2\,du = -\frac{2}{3}\left[(-x^2+4)^3\right]_0^2 = -\frac{2}{3}\left[(-4+4)^3 - (-0^2+4)^3\right] = -\frac{2}{3}(-4^3) = \frac{128}{3}\]
Cálculo da massa:
\[M_T = \iint\rho\,dA = \int_{-2}^{2}\int_0^{-x^2+4}4|x|\,dy\,dx = \int_{-2}^{2}4|x|(-x^2+4)\,dx = 2\int_0^2 4x(-x^2+4)\,dx = 4\int_0^2 2x(-x^2+4)\,dx = 4\left[-\frac{(-x^2+4)^2}{2}\right]_0^2 = 4\cdot\frac{16}{2} = 32\]
(\(f(-x) = f(x)\), logo é par.) Então:
\[\bar x = \frac{0}{32} = 0,\qquad \bar y = \frac{128/3}{32} = \frac{128}{3}\cdot\frac{1}{32} = \frac{4}{3}\]
Logo: \(M = 32\), \((\bar x, \bar y) = \left(0, \frac{4}{3}\right)\).

**Passo 2 —** Com \(s=4-x^2\), a massa é \(8\int_0^2 x(4-x^2)\,dx=4\int_0^4 s\,ds=32\). O momento para \(\bar y\) é \(4\int_0^2 x(4-x^2)^2\,dx=2\int_0^4s^2\,ds=128/3\).

**Verificação:** O momento para \(\bar x\) é ímpar em \(x\) e vale zero. \(128/(3\cdot32)=4/3\) fica entre a base \(0\) e o topo \(4\).

**Resposta:** \(M=32\) e centro de massa \((0,4/3)\).

Palavras: lâmina massa centro de massa parábola y=-x^2+4 densidade 4|x| função par função ímpar simetria M=32 (0, 4/3)

## c3-idp-inercia-disco | exercicio | Exemplo 2: momentos de inércia de uma lâmina circular homogênea (raio R, massa M)
Páginas: 10-11
Enunciado:
Determine o momento de inércia de uma lâmina circular homogênea de raio \(R\) e massa \(M\), em relação: (1) ao eixo vertical \(z\) que passa pelo centro da lâmina; (2) ao eixo horizontal \(x\) que passa pela reta diametral da lâmina; (3) ao eixo horizontal \(y\) que passa pela reta diametral da lâmina. A lâmina está localizada no plano \(xy\) e centralizada na origem de coordenadas. Para uma lâmina: \(I_x = \iint_D y^2\rho(x,y)\,dA\), \(I_y = \iint_D x^2\rho(x,y)\,dA\). Escreva as integrais duplas; use a simetria quando possível; calcule primeiro a integral interna; interprete fisicamente os resultados.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Escreva a distância quadrática de cada eixo em polares e use a densidade constante \(M/(\pi R^2)\).

**Passo 1 — Desenvolvimento da transcrição**

[Figura: o disco de raio \(R\); tipo I: \(x^2+y^2 = R^2\), \(y = \pm\sqrt{R^2-x^2}\); tipo II: \(x = \pm\sqrt{R^2-y^2}\).]
Tipo I: \(D = \{(x,y) : -R\le x\le R,\ -\sqrt{R^2-x^2}\le y\le\sqrt{R^2-x^2}\}\). Homogêneo: \(\sigma\) = cte \(= \dfrac{M}{\pi R^2}\).
\[I^x_{\Omega} = \iint_{\Omega}y^2\sigma\,dA = \iint_{\Omega}y^2\frac{M}{\pi R^2}\,dx\,dy = \frac{M}{\pi R^2}\int_{-R}^{R}\int_{-\sqrt{R^2-x^2}}^{\sqrt{R^2-x^2}}y^2\,dy\,dx\]
Mudança de coordenada \((x,y)\to(r,\theta)\): \(W = \{(r,\theta) : 0\le\theta\le2\pi,\ 0\le r\le R\}\).
\[I^x_{\Omega} = \frac{M}{\pi R^2}\int_0^{2\pi}\int_0^R(r\operatorname{sen}\theta)^2\,r\,dr\,d\theta = \frac{M}{\pi R^2}\int_0^{2\pi}\operatorname{sen}^2\theta\,d\theta\int_0^R r^3\,dr = \frac{M}{\pi R^2}\cdot\frac{R^4}{4}\int_0^{2\pi}\frac{1-\cos(2\theta)}{2}\,d\theta\]
\[= \frac{MR^2}{4\pi}\left[\frac{\theta}{2} - \frac{\operatorname{sen}(2\theta)}{4}\right]_0^{2\pi} = \frac{MR^2}{4\pi}\cdot\pi = \frac{MR^2}{4}\]
\[I^y_{\Omega} = \iint_{\Omega}x^2\sigma\,dA = \frac{M}{\pi R^2}\int_0^{2\pi}\int_0^R(r\cos\theta)^2\,r\,dr\,d\theta = \frac{M}{\pi R^2}\cdot\frac{R^4}{4}\int_0^{2\pi}\frac{1+\cos(2\theta)}{2}\,d\theta = \frac{MR^2}{4\pi}\left[\frac{\theta}{2} + \frac{\operatorname{sen}(2\theta)}{4}\right]_0^{2\pi} = \frac{MR^2}{4}\]
Complemento (item 1, eixo \(z\)): \(I_z = I_x + I_y = \frac{MR^2}{2}\).
[Nota da transcrição: no manuscrito a primitiva aparece com \(\frac{\operatorname{sen}(2\theta)}{2}\) e o fator \(\frac{1}{2}\) é passado para \(\frac{MR^2}{8\pi}\); como \(\operatorname{sen}(2\theta)\) se anula em \(0\) e \(2\pi\), o resultado \(\frac{MR^2}{4}\) é o mesmo. Na integral cartesiana de \(I_y\) o integrando aparece como \(y^2\) em vez de \(x^2\).]

**Passo 2 —** Para o eixo \(x\), \(y^2=r^2\sin^2\theta\) e \(dA=r\,dr\,d\theta\). O radial dá \(\int_0^R r^3\,dr=R^4/4\); o angular dá \(\int_0^{2\pi}\sin^2\theta\,d\theta=\pi\). A simetria troca \(x\) e \(y\).

**Verificação:** Para o eixo perpendicular, some \(I_x+I_y\) ou use diretamente \(x^2+y^2=r^2\), com integral angular \(2\pi\).

**Resposta:** \(I_x=I_y=MR^2/4\) e \(I_z=MR^2/2\).

Palavras: momento de inércia disco homogêneo lâmina circular raio R massa M I_x I_y MR^2/4 I_z MR^2/2 coordenadas polares sen^2 cos^2 arco duplo

## c3-idp-tripla-volume-tetraedro | exercicio | Integrais triplas: passo a passo e volume do tetraedro x + y + z = 1 no 1º octante
Páginas: 11-12
Enunciado:
Calcular o volume do sólido \(W\) no primeiro octante limitado por \(x + y + z = 1\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Integre a altura vertical do tetraedro; para volume, o integrando é \(1\).

**Passo 1 — Desenvolvimento da transcrição**

Integrais triplas — passo a passo: (1) esboçar o sólido \(W\) em 3D; (2) identificar as superfícies: teto \(z = u_2(x,y)\), piso \(z = u_1(x,y)\); (3) projetar \(W\) no plano \(xy\) obtendo a região \(D\); (4) montar a integral iterada externa sobre \(D\); (5) \(D\) vai ser um retângulo, região tipo I ou região tipo II. Estrutura geral: \(\displaystyle\int_a^b\int_{g_1(x)}^{g_2(x)}\int_{u_1(x,y)}^{u_2(x,y)}f\,dz\,dy\,dx\) — integrar sempre de dentro para fora.
[Figura: o tetraedro com teto \(z = 1-x-y\); a projeção no plano \(xy\) é o triângulo \(D\).]
\[\operatorname{Vol}(W) = \iiint_W dV = \iiint_W dx\,dy\,dz = \iint_D\left[\int dz\right]dx\,dy,\qquad W = \{(x,y,z)\in\mathbb{R}^3 : (x,y)\in D,\ 0\le z\le 1-x-y\}\]
\[\operatorname{Vol}(W) = \iint_D\left[\int_0^{1-x-y}dz\right]dx\,dy = \iint_D z\Big|_0^{1-x-y}dx\,dy = \iint_D(1-x-y)\,dx\,dy\]
Gráfico da região \(D\): tipo I, \(D = \{(x,y) : x_0\le x\le x_1,\ f(x)\le y\le g(x)\}\). \(z = 1-x-y\); para \(z = 0\): \(0 = 1-x-y \Rightarrow y = 1-x\). \(D = \{(x,y)\in\mathbb{R}^2 : 0\le x\le 1,\ 0\le y\le 1-x\}\).
\[\operatorname{Vol}(W) = \int_0^1\int_0^{1-x}(1-x-y)\,dy\,dx = \int_0^1\left(y - xy - \frac{y^2}{2}\right)\Big|_0^{1-x}dx = \int_0^1\left[(1-x) - x(1-x) - \frac{1}{2}(1-x)^2\right]dx\]
\[= \int_0^1\left[(1-x)(1-x) - \frac{1}{2}(1-x)^2\right]dx = \int_0^1\frac{1}{2}(1-x)^2\,dx\]
Com \(u = 1-x\), \(-du = dx\): \(\int\frac{1}{2}u^2(-du) = -\frac{1}{2}\cdot\frac{u^3}{3}\), e
\[= -\frac{1}{6}(1-x)^3\Big|_0^1 = -\frac{1}{6}\left[(1-1)^3 - (1-0)^3\right] = \frac{1}{6}\]
[Nota da transcrição: no manuscrito a integral interna aparece como \(\int_0^{1-x-y}z\,dz\) (é \(\int dz\)), e há os deslizes \(\frac{1}{2}(1-x^2)\) por \(\frac{1}{2}(1-x)^2\) e \((1-x)\) por \((1-x)^3\) na primitiva final; o resultado \(\frac{1}{6}\) está certo.]

**Passo 2 —** Para \(x\) fixo, ponha \(s=1-x\), então \(0\le y\le s\) e \(0\le z\le s-y\). As integrais internas dão \(\int_0^s(s-y)\,dy=[sy-y^2/2]_0^s=s^2/2\).

**Verificação:** A base triangular tem área \(1/2\) e a altura da pirâmide é \(1\). O volume geométrico \((1/3)(1/2)(1)\) confirma a conta.

**Resposta:** \(V=1/6\).

Palavras: integral tripla passo a passo teto piso projeção no plano xy volume tetraedro x+y+z=1 primeiro octante 1/6 integrar de dentro para fora

## c3-idp-mudanca-tripla-elipsoide | exercicio | Mudança de variáveis na integral tripla e volume do elipsoide x²/a² + y²/b² + z²/c² ≤ 1
Páginas: 12-13
Enunciado:
Calcular o volume do elipsoide \(\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2}\le 1\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Escale cada eixo pelo seu semieixo para transformar o elipsoide na bola unitária.

**Passo 1 — Desenvolvimento da transcrição**

Mudança de variáveis em integrais triplas: considere uma transformação \(T : \Omega^*\subset\mathbb{R}^3\to\Omega\subset\mathbb{R}^3\) que mapeia uma região dada em coordenadas \((u,v,w)\) para coordenadas retangulares \((x,y,z)\): \(T(u,v,w) = (x(u,v,w),\ y(u,v,w),\ z(u,v,w))\). Para que possamos distorcer o elemento de volume de forma contínua, definimos o jacobiano de \(T\) como
\[\frac{\partial(x,y,z)}{\partial(u,v,w)} = \begin{vmatrix}\frac{\partial x}{\partial u} & \frac{\partial x}{\partial v} & \frac{\partial x}{\partial w}\\ \frac{\partial y}{\partial u} & \frac{\partial y}{\partial v} & \frac{\partial y}{\partial w}\\ \frac{\partial z}{\partial u} & \frac{\partial z}{\partial v} & \frac{\partial z}{\partial w}\end{vmatrix}\]
Elipsoide: \(\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2}\le 1\) (1). [Figura: o elipsoide \(\Omega\) de semieixos \(a, b, c\) é levado à bola unitária \(\Omega^*\) no espaço \(uvw\), \(\operatorname{Vol}(S^2) = \frac{4\pi}{3}\).]
\(x = au\), \(y = bv\), \(z = cw\) \(\Rightarrow\) (em 1) \(\dfrac{a^2u^2}{a^2} + \dfrac{b^2v^2}{b^2} + \dfrac{c^2w^2}{c^2}\le1 \Rightarrow u^2+v^2+w^2\le1\) (\(\Omega^*\)).
\[J = \frac{\partial(x,y,z)}{\partial(u,v,w)} = abc\]
\[\operatorname{Vol} = \iiint_{\Omega}1\,dV = \iiint dx\,dy\,dz = \iiint_{\Omega^*}1\,|J|\,du\,dv\,dw = abc\iiint_{\Omega^*}du\,dv\,dw = abc\cdot\frac{4\pi}{3} = \frac{4\pi}{3}abc\]
(\(\Omega^*\) é a esfera de raio 1.)

**Passo 2 —** Use \(x=au,\ y=bv,\ z=cw\). A desigualdade vira \(u^2+v^2+w^2\le1\), e o determinante diagonal vale \(abc\) para semieixos positivos.

**Verificação:** Se \(a=b=c=R\), o resultado vira \(4\pi R^3/3\), a fórmula da esfera.

**Resposta:** \(V=4\pi abc/3\).

Palavras: mudança de variáveis integral tripla jacobiano 3x3 elipsoide x=au y=bv z=cw J=abc volume 4/3 pi abc bola unitária

## c3-idp-volume-paraboloides-cilindro | exercicio | Volume entre z = 2 + x² + y² e z = −2 − x² − y² dentro do cilindro x² + y² = 4
Páginas: 13
Enunciado:
Determine o volume do sólido \(\Omega\) limitado pelas três superfícies: o paraboloide \(z = 2+x^2+y^2\), o paraboloide \(z = -2-x^2-y^2\) e o cilindro \(x^2+y^2 = 4\), no primeiro octante.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use cilíndricas para que a projeção vire um disco e as duas alturas dependam só de \(r\).

**Passo 1 — Desenvolvimento da transcrição**

[Figura: o cilindro de raio 2 com o paraboloide de cima \(z = 2+x^2+y^2\) e o de baixo \(z = -2-x^2-y^2\); a projeção é o disco de raio 2.]
\[\operatorname{Vol}(\Omega) = \iiint dV = \iint\left[\int_{\text{superfície inferior}}^{\text{superfície superior}}dz\right]dx\,dy = \iint_D\left[\int_{-2-x^2-y^2}^{2+x^2+y^2}1\,dz\right]dx\,dy\]
(\(D\): disco \(R = 2\).)
\[= \iint_D z\Big|_{-2-x^2-y^2}^{2+x^2+y^2} = \iint_D\left[(2+x^2+y^2) - (-2-x^2-y^2)\right]dx\,dy = \iint_D(4 + 2x^2 + 2y^2)\,dx\,dy\]
Mudança de coordenadas \((x,y)\to(r,\theta)\): \(x = r\cos\theta\), \(y = r\operatorname{sen}\theta\), \(x^2+y^2 = r^2\); \(D = \{(r,\theta) : 0\le r\le2,\ 0\le\theta\le2\pi\}\).
\[\iint(4 + 2r^2)\,r\,dr\,d\theta = \int_0^{2\pi}\int_0^2\left[4r + 2r^3\right]dr\,d\theta = \int_0^{2\pi}\left[\frac{4r^2}{2} + \frac{2r^4}{4}\right]_0^2d\theta = \int_0^{2\pi}[8+8]\,d\theta\]
\[\operatorname{Vol}(\Omega) = 16\,\theta\Big|_0^{2\pi} = 32\pi\]
[Nota da transcrição: o enunciado diz "no primeiro octante", mas a resolução integra no disco inteiro (\(0\le\theta\le2\pi\)) e toma também a parte com \(z<0\); \(32\pi\) é o volume do sólido inteiro dentro do cilindro. Restrito a \(x, y\ge0\) seria \(\frac{32\pi}{4} = 8\pi\), e só a parte com \(z\ge0\) nesse quadrante, \(4\pi\). Na linha "\(4 + 2x + 2y^2\)" do manuscrito falta o quadrado em \(x\).]

**Passo 2 —** A altura inteira é \(2+r^2-(-2-r^2)=4+2r^2\). A integral radial \(\int_0^2(4+2r^2)r\,dr=[2r^2+r^4/2]_0^2=8+8=16\). Em \(z\ge0\), use metade da altura e no primeiro quadrante use ângulo \(\pi/2\).

**Verificação:** O sólido é simétrico em relação aos três planos coordenados. Dividir \(32\pi\) em oito partes iguais confirma \(4\pi\) no primeiro octante.

**Resposta:** Volume inteiro \(32\pi\); para \(x,y\ge0\), \(8\pi\); no primeiro octante, \(4\pi\).

Palavras: volume entre dois paraboloides cilindro x^2+y^2=4 coordenadas cilíndricas polares 32 pi teto piso projeção disco

## c3-idp-cilindricas-area-lateral | explicacao | Volume em coordenadas cilíndricas (dV = r dr dθ dz) e área lateral do cilindro (2πRH)
Páginas: 14
Resolução:
Volume de um cilindro: [figura: o elemento de volume em coordenadas cilíndricas, com lados \(dr\), \(r\,d\theta\) e \(dz\)]
\[dV = r\,dr\,d\theta\,dz\]
Área lateral de um cilindro: [figura: cilindro de raio \(R\) e altura \(H\), com uma faixa de altura \(dz\) e arco \(R\,d\theta\)]
\[dA_L = R\,d\theta\,dz,\quad 0\le\theta\le2\pi,\quad 0\le z\le H\]
\[\iint dA_L = \int_0^H\int_0^{2\pi}R\,d\theta\,dz,\qquad A_L = R\int_0^H\theta\Big|_0^{2\pi}dz = 2\pi R\cdot z\Big|_0^H = 2\pi RH\]
Palavras: coordenadas cilíndricas elemento de volume dV = r dr dtheta dz área lateral do cilindro 2 pi R H dA = R dtheta dz

## c3-idp-cone-esfera-esfericas | exercicio | Volume do sólido entre o cone de abertura θ₀ e a esfera de raio R (coordenadas esféricas)
Páginas: 14-15
Enunciado:
Determine o volume do sólido \(\Omega\) limitado inferiormente pelo cone circular reto com abertura angular \(\theta_0\), e superiormente pela superfície esférica de raio \(R\) (figura: o "sorvete" com vértice na origem).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use coordenadas esféricas: o cone fixa o ângulo polar e a esfera fixa o raio.

**Passo 1 — Desenvolvimento da transcrição**

Padrão de coordenadas esféricas: \(r\ge0\), \(0\le\theta\le\pi\), \(0\le\phi\le2\pi\). Intervalo da figura: \(0\le r\le R\), \(0\le\theta\le\theta_0\), \(0\le\phi\le2\pi\).
\[\iiint dV = \iiint r^2\operatorname{sen}\theta\,dr\,d\theta\,d\phi \Rightarrow \operatorname{Vol}(\Omega) = \int_0^{2\pi}\int_0^{\theta_0}\int_0^R r^2\operatorname{sen}\theta\,dr\,d\theta\,d\phi = \int_0^{2\pi}\int_0^{\theta_0}\operatorname{sen}(\theta)\,\frac{r^3}{3}\Big|_0^R d\theta\,d\phi\]
\[= \int_0^{2\pi}\frac{R^3}{3}\int_0^{\theta_0}\operatorname{sen}(\theta)\,d\theta\,d\phi = \frac{R^3}{3}\int_0^{2\pi}(-\cos\theta)\Big|_0^{\theta_0}d\phi = \frac{R^3}{3}\int_0^{2\pi}(-\cos\theta_0 + \cos0)\,d\phi = \frac{R^3}{3}(1-\cos\theta_0)\int_0^{2\pi}1\,d\phi = \frac{2\pi R^3}{3}(1-\cos\theta_0)\]

**Passo 2 —** Faça as três integrais: \(\int_0^R r^2\,dr=R^3/3\), \(\int_0^{\theta_0}\sin\theta\,d\theta=[-\cos\theta]_0^{\theta_0}=1-\cos\theta_0\), e \(\int_0^{2\pi}d\phi=2\pi\).

**Verificação:** \(\theta_0=0\) dá volume zero e \(\theta_0=\pi/2\) dá a metade da esfera.

**Resposta:** \(V=(2\pi R^3/3)(1-\cos\theta_0)\).

Palavras: coordenadas esféricas volume cone e esfera sorvete abertura theta_0 r^2 sen theta 2 pi R^3 (1 - cos theta_0)/3

## c3-idp-esfericas-area-esfera | exercicio | Elemento de volume em coordenadas esféricas e área da esfera (4πR²)
Páginas: 15
Enunciado:
Calcule a área da esfera de raio \(R\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Fixe o raio esférico em \(R\); integre área usando os dois ângulos.

**Passo 1 — Desenvolvimento da transcrição**

[Figura: o elemento de volume esférico com lados \(dr\), \(r\,d\theta\) e \(r\operatorname{sen}\theta\,d\phi\).]
\(dV = r\,d\theta\,dr\,r\operatorname{sen}\theta\,d\phi\), ou seja, \(dV = r^2\operatorname{sen}\theta\,d\theta\,dr\,d\phi\) (elemento diferencial de volume em coordenadas esféricas).
Na esfera \(r = R\): \(dA = r\,d\theta\,r\operatorname{sen}\theta\,d\phi\), e
\[\iint dA = \iint R^2\operatorname{sen}\theta\,d\theta\,d\phi = R^2\int_0^{\pi}\operatorname{sen}\theta\,d\theta\int_0^{2\pi}d\phi = 4\pi R^2\]

**Passo 2 —** Os comprimentos tangenciais são \(R\,d\theta\) e \(R\sin\theta\,d\phi\), em direções ortogonais. Por isso \(dS=R^2\sin\theta\,d\theta\,d\phi\). A integral polar dá \([-\cos\theta]_0^\pi=2\), e a azimutal dá \(2\pi\).

**Verificação:** Como o raio está fixo, não há fator \(dr\). Dobrar \(R\) quadruplica a área, coerente com \(R^2\).

**Resposta:** A área da esfera é \(4\pi R^2\).

Palavras: coordenadas esféricas elemento de volume r^2 sen theta elemento de área R^2 sen theta dtheta dphi área da esfera 4 pi R^2

## c3-idp-hexagono-saturno | exercicio | Área limitada pela curva θ = 0,5 + 0,05 cos(6φ) numa esfera de raio 4 (hexágono de Saturno)
Páginas: 15
Enunciado:
Área de superfícies arbitrárias em coordenadas esféricas: determinar a área limitada pela curva \(\theta = 0{,}5 + 0{,}05\cos(6\phi)\) no entorno do polo norte, numa superfície esférica de raio \(R = 4\) (figuras: o gráfico da curva \(\theta(\phi)\) e o hexágono de Saturno).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Integre primeiro o ângulo polar até a fronteira variável e faça quadratura apenas no azimute.

**Passo 1 — Desenvolvimento da transcrição**

\(dA = R^2\operatorname{sen}(\theta)\,d\theta\,d\phi = 16\operatorname{sen}(\theta)\,d\theta\,d\phi\). [Figura: a região \(D\) em torno do polo norte, limitada pela curva.]
\(0\le\theta\le\theta_{\text{curva}} \Rightarrow 0\le\theta\le 0{,}5 + 0{,}05\cos(6\phi)\), \(0\le\phi\le2\pi\).
\[A = \iint_D dA = \int_0^{2\pi}\int_0^{0{,}5+0{,}05\cos(6\phi)}R^2\operatorname{sen}\theta\,d\theta\,d\phi = \int_0^{2\pi}16\,(-\cos\theta)\Big|_0^{0{,}5+0{,}05\cos(6\phi)}d\phi = 16\int_0^{2\pi}\left(-\cos(0{,}5+0{,}05\cos(6\phi)) + \cos(0)\right)d\phi\]
\[= 16\int_0^{2\pi}\left(1 - \cos(0{,}5 + 0{,}05\cos(6\phi))\right)d\phi = 16\cdot(0{,}772617) \Rightarrow A\approx 12{,}362\ \text{unidades}^2\]
(a última integral é calculada numericamente: \(\approx 0{,}772617\)).

**Passo 2 —** Com \(R=4\), \(A=16\int_0^{2\pi}[1-\cos(0{,}5+0{,}05\cos6\phi)]\,d\phi\). A função entre colchetes tem período \(\pi/3\), então pode-se calcular um sexto e multiplicar por \(6\).

**Verificação:** A abertura varia de \(0{,}45\) a \(0{,}55\); a área fica entre as áreas \(32\pi(1-\cos0{,}45)\) e \(32\pi(1-\cos0{,}55)\), consistente com a quadratura.

**Resposta:** \(A\approx12{,}362\) unidades de área.

Palavras: área em coordenadas esféricas curva theta(phi) hexágono de Saturno polo norte esfera raio 4 integral numérica 12,362

## c3-idp-carga-hemisferio | exercicio | Carga total no hemisfério norte com densidade σ(θ, φ) = a cos θ
Páginas: 15-16
Enunciado:
O hemisfério norte de uma superfície condutora \(S\) (raio \(R = b\)) tem uma densidade de carga elétrica superficial \(\sigma(\theta,\phi) = a\cos(\theta)\). Determine a carga total da mesma. Considere que no ponto \((\theta,\phi)\) de \(S\), \(\sigma(\theta,\phi) = \frac{dQ}{dA}\), em que \(dA\) é o elemento diferencial de área e \(dQ\) é o elemento diferencial de carga contida em \(dA\). (1,5 p)
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Parametrize o hemisfério norte e combine o fator \(\cos\theta\) da densidade com \(\sin\theta\) do elemento superficial.

**Passo 1 — Desenvolvimento da transcrição**

(Na versão resolvida, \(a = 9\) e \(R = 2\).) [Figura: o hemisfério carregado, com o elemento \(dA\) na posição \((\theta, \phi)\).]
\(\sigma(\theta,\phi) = 9\cos(\theta) = \dfrac{dQ}{dA} \Rightarrow dQ = 9\cos\theta\,dA\) (elemento diferencial de carga elétrica).
\[Q_{\text{total}} = \iint_S dQ = \int_0^{2\pi}\int_0^{\pi/2}9\cos\theta\,R^2\operatorname{sen}\theta\,d\theta\,d\phi = 9R^2\int_0^{2\pi}1\,d\phi\int_0^{\pi/2}\frac{2\cos\theta\operatorname{sen}\theta}{2}\,d\theta\]
\[= 9R^2(2\pi)\int_0^{\pi/2}\frac{\operatorname{sen}(2\theta)}{2}\,d\theta = 9R^2\pi\left[-\frac{\cos(2\theta)}{2}\right]_0^{\pi/2} = \frac{9R^2\pi}{2}\left[-\cos(\pi) - (-\cos(0))\right] = \frac{9R^2\pi}{2}\cdot2 = 9\cdot2^2\pi = 36\pi\]
Complemento (caso geral): \(Q = a b^2\cdot2\pi\cdot\frac{1}{2} = \pi a b^2\).

**Passo 2 —** Para raio \(R=b\), a carga é \(2\pi aR^2\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta\). Com \(s=\sin\theta\), a integral é \([s^2/2]_0^1=1/2\).

**Verificação:** A área é \(2\pi R^2\) e \(\cos\theta\) tem média superficial \(1/2\) no hemisfério, de modo que \(Q\) é metade desse produto por \(a\).

**Resposta:** \(Q=\pi a b^2=36\pi\) nos parâmetros \(a=9,b=2\).

Palavras: carga elétrica densidade superficial sigma = a cos theta hemisfério norte dQ = sigma dA coordenadas esféricas 36 pi pi a b^2

## c3-idp-q4-cone-paraboloide | exercicio | Questão 4: volume e centroide do sólido entre z = √(x² + y²) e z = 2a − x² − y² (a = 1)
Páginas: 16-17
Enunciado:
Determine o volume e as coordenadas do centroide do sólido limitado pela superfície cônica \(z = \varphi_2(x,y) = \sqrt{x^2+y^2}\) e a superfície \(z = \varphi_1(x,y) = 2a - x^2 - y^2\). (2,0 pontos)
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use coordenadas cilíndricas e integre a altura para o volume e \(z\) para o momento.

**Passo 1 — Desenvolvimento da transcrição**

Método das coordenadas cilíndricas. [Figura: o cone \(z = \sqrt{x^2+y^2}\) dentro do paraboloide \(z = 2 - x^2 - y^2\); a projeção é o disco de raio \(R\).]
\(z = \varphi_1 = 2 - x^2 - y^2\) e \(z = \varphi_2 = \sqrt{x^2+y^2}\): superfícies com simetria de rotação. \((\bar x, \bar y, \bar z)\) deve estar localizado no eixo de simetria do sólido: \(\bar x = 0\), \(\bar y = 0\), \(\bar z = ?\)
\(\rho\) = cte \(\Rightarrow\) sólido homogêneo. \(\Omega = \{(x,y,z) : (x,y)\in D,\ z_{\text{cone}}\le z\le z_{\text{paraboloide}}\}\).
\[\bar z = \frac{\iiint_{\Omega}z\,dm}{\iiint_{\Omega}dm} = \frac{\iiint z\rho\,dV}{\iiint\rho\,dV} = \frac{\iiint z\,dx\,dy\,dz}{\iiint dx\,dy\,dz = \operatorname{Vol}(\Omega)}\]
\[\operatorname{Vol}(\Omega) = \iiint_{\Omega}dx\,dy\,dz = \iint_D\int_{\sqrt{x^2+y^2}}^{2-x^2-y^2}dz\,dx\,dy = \iint_D\left(2 - x^2 - y^2 - \sqrt{x^2+y^2}\right)dx\,dy\]
\(x = r\cos\theta\), \(y = r\operatorname{sen}\theta\), \(x^2+y^2 = r^2\) \(\Rightarrow\) mudar para coordenadas polares:
\[\operatorname{Vol}(\Omega) = \iint(2 - r^2 - r)\,r\,dr\,d\theta = \int_0^{2\pi}d\theta\int_0^R(2r - r^3 - r^2)\,dr\]
Como encontrar o \(R\)? \(\mathcal C : S_1\cap S_2\): \(2 - x^2 - y^2 = \sqrt{x^2+y^2} \Rightarrow 0 = -2 + R^2 + R \Rightarrow R^2 + R - 2 = 0 \Rightarrow (R+2)(R-1) = 0\), \(R = -2\) e \(R = 1\) (fica \(R = 1\)).
\[\operatorname{Vol}(\Omega) = 2\pi\int_0^1(2r - r^3 - r^2)\,dr = 2\pi\left[r^2 - \frac{r^4}{4} - \frac{r^3}{3}\right]_0^1 = 2\pi\left(1 - \frac{1}{4} - \frac{1}{3}\right) = 2\pi\cdot\frac{12-3-4}{12} = \frac{10\pi}{12} = \frac{5\pi}{6}\]
\[\iiint z\,dx\,dy\,dz = \iint_D\int_{\sqrt{x^2+y^2}}^{2-x^2-y^2}z\,dz\,dx\,dy = \iint_D\frac{z^2}{2}\Big|_{\sqrt{x^2+y^2}}^{2-x^2-y^2}dx\,dy = \int_0^{2\pi}\int_0^1\frac{1}{2}\left((2-r^2)^2 - r^2\right)r\,dr\,d\theta\]
Resposta: \(\bar z = \dfrac{\iiint z\rho\,dV}{\iiint\rho\,dV}\).
Complemento (o manuscrito para aqui): \(\left((2-r^2)^2 - r^2\right)r = 4r - 5r^3 + r^5\), \(\int_0^1(4r - 5r^3 + r^5)\,dr = 2 - \frac{5}{4} + \frac{1}{6} = \frac{11}{12}\); então \(\iiint z\,dV = \frac{1}{2}\cdot2\pi\cdot\frac{11}{12} = \frac{11\pi}{12}\) e
\[\bar z = \frac{11\pi/12}{5\pi/6} = \frac{11}{10},\qquad (\bar x,\bar y,\bar z) = \left(0,\ 0,\ \frac{11}{10}\right)\]
[Nota da transcrição: o enunciado tem \(2a - x^2 - y^2\) e a resolução usa \(a = 1\); numa linha do manuscrito aparece "\(18 - x^2 - y^2\)", de outra versão da questão. Na integral de \(z\) o manuscrito escreve \((2-x^2-y^2) - (x^2+y^2)\) e \((2-r^2) - r^2\), sem os quadrados de \(\frac{z^2}{2}\); o certo é \((2-r^2)^2 - r^2\).]

**Passo 2 —** Para \(a=1\), cone e paraboloide se encontram em \(r=2-r^2\), ou \((r-1)(r+2)=0\); só \(r=1\) é possível. O volume é \(2\pi\int_0^1(2-r^2-r)r\,dr=2\pi(1-1/4-1/3)=5\pi/6\).

**Verificação:** O momento é \(\pi\int_0^1[(2-r^2)^2-r^2]r\,dr=\pi[2r^2-5r^4/4+r^6/6]_0^1=11\pi/12\). A simetria torna \(\bar x=\bar y=0\), e \(\bar z=11/10\) fica na faixa \(0\le z\le2\).

**Resposta:** \(V=5\pi/6\) e centroide \((0,0,11/10)\).

Palavras: prova questão 4 volume centroide cone z=sqrt(x^2+y^2) paraboloide z=2-x^2-y^2 coordenadas cilíndricas simetria de rotação R=1 5pi/6 zbarra 11/10

## c3-idp-centroide-cone | exercicio | Exercício 1: centroide de um cone sólido homogêneo de base de raio a e altura H
Páginas: 17-18
Enunciado:
Determine a posição do centro de massa (centroide) de um cone sólido homogêneo de base circular de raio \(a\) e altura \(h\). Resposta: \(H/4\) a partir da base circular.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use discos horizontais porque o raio de cada seção aumenta linearmente com a altura medida do vértice.

**Passo 1 — Desenvolvimento da transcrição**

[Figura: cone com vértice na origem e base no plano \(z = H\), raio \(a\); por semelhança de triângulos, \(\frac{a}{H} = \frac{r}{z} \Rightarrow z = \frac{H}{a}r\), ou seja, \(z = \frac{H}{a}\sqrt{x^2+y^2}\).]
Sólido homogêneo: o centroide se encontra num plano de simetria. Plano \(xz\): plano de simetria; plano \(yz\): plano de simetria \(\Rightarrow\) o centroide está em (plano \(xz\cap\) plano \(yz\)) = reta \(z\): \((\bar x, \bar y, \bar z) = (0, 0, ?)\). \(\rho\) = cte; \(x = r\cos\theta\), \(y = r\operatorname{sen}\theta\), \(\sqrt{x^2+y^2} = r\).
\[\bar z = \frac{\iiint z\,dm}{\iiint dm} = \frac{\iiint z\rho\,dV}{\iiint\rho\,dV} = \frac{\iiint z\,dV}{\iiint dV} = \frac{I_{xy}}{\frac{1}{3}A_{\text{base}}H}\]
\[I_{xy} = \iiint z\,dV = \iint_D\int_{\frac{H}{a}r}^{H}z\,dz\,dx\,dy = \iint_D\frac{z^2}{2}\Big|_{\frac{H}{a}\sqrt{x^2+y^2}}^{H}dx\,dy = \iint_D\frac{1}{2}\left(H^2 - \frac{H^2r^2}{a^2}\right)r\,dr\,d\theta\]
(\(z = H\): equação do plano horizontal do topo; \(z_{\text{cone}} = \frac{H}{a}r\); \(D\): disco de raio \(a\).)
\[= \theta\Big|_0^{2\pi}\left[\int_0^a\frac{1}{2}H^2r\,dr - \int_0^a\frac{1}{2}H^2\frac{r^3}{a^2}\,dr\right] = 2\pi\left[\frac{1}{2}H^2\frac{r^2}{2}\Big|_0^a - \frac{1}{2}\frac{H^2}{a^2}\frac{r^4}{4}\Big|_0^a\right] = 2\pi\left(\frac{H^2a^2}{4} - \frac{H^2a^2}{8}\right) = \frac{2\pi H^2a^2}{8} = \frac{\pi H^2a^2}{4}\]
\[\bar z = \frac{\pi H^2a^2/4}{\frac{1}{3}\pi a^2H} = \frac{\pi H^2a^2}{4}\cdot\frac{3}{\pi a^2H} = \frac{3H}{4}\]
Medido a partir do vértice (origem), \(\bar z = \frac{3H}{4}\); a partir da base circular, \(H - \frac{3H}{4} = \frac{H}{4}\), como na resposta.

**Passo 2 —** Por semelhança, \(r(z)=az/H\). Então \(A(z)=\pi a^2z^2/H^2\), \(V=(\pi a^2/H^2)[z^3/3]_0^H\), e o momento é \((\pi a^2/H^2)[z^4/4]_0^H\).

**Verificação:** A média ponderada \(\bar z\) é \(3H/4\), mais perto da base, onde há discos maiores. A distância à base é \(H/4\).

**Resposta:** O centroide está no eixo, a \(3H/4\) do vértice ou \(H/4\) da base.

Palavras: centroide cone sólido homogêneo raio a altura H plano de simetria semelhança de triângulos z = H r / a 3H/4 do vértice H/4 da base

## c3-idp-inercia-hemisferio | exercicio | Exercício 2: momento de inércia da semiesfera sólida em relação ao eixo vertical (2MR²/5)
Páginas: 18
Enunciado:
Determine o momento de inércia da metade superior de um sólido esférico de massa \(M\) e raio \(R\), em relação ao eixo vertical que passa pelo centro da base circular da esfera. Resposta: \(\frac{2MR^2}{5}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Multiplique a densidade pelo quadrado da distância ao eixo \(z\) em coordenadas esféricas.

**Passo 1 — Desenvolvimento da transcrição**

[Figura: a semiesfera; o elemento \(dV\) (de massa \(dm\)) está a distância \(d = r\operatorname{sen}\theta\) do eixo \(z\).]
\(\rho_0 = \dfrac{dm}{dV}\); \(I^z_{\Theta} = ?\)
\[dI^z = dm\,d^2 \Rightarrow \iiint dI^z = \iiint\rho\,dV\,d^2,\qquad I^z = \iiint\rho_0\,(r^2\operatorname{sen}\theta\,d\theta\,dr\,d\phi)(r\operatorname{sen}\theta)^2\]
\[= \rho_0\int_0^{2\pi}d\phi\int_0^{\pi/2}\operatorname{sen}^3\theta\,d\theta\int_0^R r^4\,dr = \frac{M}{\frac{4}{3}\pi R^3\cdot\frac{1}{2}}\cdot(2\pi)\cdot\int_0^{\pi/2}\operatorname{sen}^3\theta\,d\theta\cdot\frac{r^5}{5}\Big|_0^R\]
\(\int_0^{\pi/2}\operatorname{sen}^3\theta\,d\theta = \int_0^{\pi/2}\operatorname{sen}^2\theta\operatorname{sen}\theta\,d\theta = \int_0^{\pi/2}(1-\cos^2\theta)\operatorname{sen}\theta\,d\theta\); com \(u = \cos\theta\), \(-du = \operatorname{sen}\theta\,d\theta\):
\[\int(1-u^2)(-du) = -\int du + \int u^2\,du = \left(-u + \frac{u^3}{3}\right) = \left(-\cos\theta + \frac{\cos^3\theta}{3}\right)\Big|_0^{\pi/2}\]
Complemento (o manuscrito para aqui): \(\left(-\cos\theta + \frac{\cos^3\theta}{3}\right)\Big|_0^{\pi/2} = 0 - \left(-1 + \frac{1}{3}\right) = \frac{2}{3}\). Então
\[I^z = \frac{3M}{2\pi R^3}\cdot2\pi\cdot\frac{2}{3}\cdot\frac{R^5}{5} = \frac{2MR^2}{5}\]

**Passo 2 —** Como a distância é \(r\sin\theta\), o integrando com \(dV\) fica \(r^4\sin^3\theta\). A integral radial vale \(R^5/5\). Com \(u=\cos\theta\), a polar vira \(\int_0^1(1-u^2)\,du=2/3\).

**Verificação:** A semiesfera e sua reflexão têm o mesmo momento em torno de \(z\); dobrando massa e momento, recupera-se a relação \(2MR^2/5\) da esfera.

**Resposta:** \(I_z=2MR^2/5\).

Palavras: momento de inércia semiesfera sólida hemisfério massa M raio R eixo vertical coordenadas esféricas distância ao eixo r sen theta sen^3 2MR^2/5
