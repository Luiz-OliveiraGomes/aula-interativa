---
id: c3-anotacoes
titulo: Cálculo III · Anotações avulsas resolvidas: integrais duplas e triplas, somatórios, Riemann, inversão de ordem e superfície parametrizada
disciplina: Cálculo III
assunto: integral dupla, somas de Riemann, somatórios, inversão da ordem de integração, coordenadas polares, mudança de variáveis, integral tripla, área de superfície
origem: Arquivos de anotações manuscritas ("Notes", 1 a 7 páginas cada); o arquivo "Resolução do exercício" (Exemplo 6.36) repete o item c3-u2a-ex-6-36-trabalho-helice e não foi duplicado
selo: anotações resolvidas, transcrição não revisada
---

Transcrição fiel de anotações avulsas. Algumas páginas não trazem o enunciado; quando ele pôde ser deduzido da conta, está indicado. Observações entre colchetes que começam com "Nota da transcrição" não estão no original; os trechos "Complemento" terminam contas deixadas em aberto.

## c3-an-area-parabola-reta | exercicio | Área entre x = y² − 4 e x = 2 − y (integral dupla com x por dentro: 125/6)
Páginas: Notes (1 página)
Enunciado:
[Enunciado deduzido da conta: calcular a área da região limitada pela parábola \(x = y^2 - 4\) e pela reta \(x = 2 - y\).]
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use fatias horizontais porque a parábola e a reta já dão o valor de \(x\) em função de \(y\).

**Passo 1 — Desenvolvimento da transcrição**

As curvas se cortam em \(y^2 - 4 = 2 - y \Rightarrow y^2 + y - 6 = 0 \Rightarrow y = -3\) ou \(y = 2\).
\[\int_{-3}^{2}\int_{y^2-4}^{2-y}1\,dx\,dy = \int_{-3}^{2}[x]_{y^2-4}^{2-y}\,dy = \int_{-3}^{2}\left((2-y) - (y^2-4)\right)dy = \int_{-3}^{2}(-y^2 - y + 6)\,dy = \left[-\frac{y^3}{3} - \frac{y^2}{2} + 6y\right]_{-3}^{2}\]
\[= \left(-\frac{8}{3} - 2 + 12\right) - \left(9 - \frac92 - 18\right) = \frac{22}{3} + \frac{27}{2} = \frac{125}{6}\]

**Passo 2 —** Iguale \(y^2-4=2-y\), obtendo \((y+3)(y-2)=0\). A largura é \(6-y-y^2=(y+3)(2-y)\ge0\) para \(-3\le y\le2\).

**Verificação:** Tomando \(s=y+3\), \(s\in[0,5]\), a área é \([5s^2/2-s^3/3]_0^5=125/2-125/3\).

**Resposta:** Área \(125/6\).

Palavras: área entre parábola e reta x = y^2 - 4 x = 2 - y integral dupla ordem dx dy 125/6

## c3-an-volume-octante-esfera | exercicio | Integral de √(a² − r²) r dr dθ com 0 ≤ r ≤ a e 0 ≤ θ ≤ π/2 (volume de um oitavo de esfera: πa³/6)
Páginas: Notes (2 páginas), página 1; repetida em outra anotação de 7 páginas
Enunciado:
Calcule \(\int_0^a\int_0^{\sqrt{a^2-x^2}}\sqrt{a^2 - x^2 - y^2}\,dy\,dx\) (em polares, \(\sqrt{a^2-x^2-y^2} = \sqrt{a^2-r^2}\)).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use a substituição \(u=a^2-r^2\) porque \(r\,dr\) já aparece na integral radial.

**Passo 1 — Desenvolvimento da transcrição**

[Gráfico: o quarto de disco de raio \(a\) no 1º quadrante, hachurado.]
\[\int_0^{\pi/2}\int_0^a\sqrt{a^2-r^2}\,r\,dr\,d\theta\qquad(u = a^2 - r^2,\ du = -2r\,dr,\ \tfrac{du}{-2} = r\,dr,\ \tfrac12 + 1 = \tfrac32)\]
\[= \int_0^{\pi/2}-\frac12\left[\frac{2u^{3/2}}{3}\right]d\theta = \int_0^{\pi/2}-\left[\frac{(a^2-r^2)^{3/2}}{3}\right]_0^a d\theta = \int_0^{\pi/2}-\frac{(a^2-a^2)^{3/2} - (a^2-0^2)^{3/2}}{3}\,d\theta = \int_0^{\pi/2}\frac{(a^2)^{3/2}}{3}\,d\theta = \frac{a^3}{3}\cdot\frac{\pi}{2} = \frac{\pi a^3}{6}\]

**Passo 2 —** Em \(r=0,a\), os limites de \(u\) são \(a^2,0\). Logo \(\int_0^a\sqrt{a^2-r^2}\,r\,dr=\tfrac12\int_0^{a^2}\sqrt u\,du=a^3/3\). Multiplique por \(\pi/2\) para o primeiro quadrante.

**Verificação:** O sólido está acima do primeiro quadrante e acima de \(z=0\) na esfera. Um oitavo do volume inteiro \(4\pi a^3/3\) dá o mesmo resultado.

**Resposta:** \(V=\pi a^3/6\).

Palavras: integral dupla em coordenadas polares raiz de a^2 - x^2 - y^2 quarto de disco volume de um oitavo de esfera pi a^3/6 substituição u = a^2 - r^2

## c3-an-5-21-volume-mudanca | exercicio | Exercício 5.21: volume sob z = x² + y² sobre o paralelogramo y = x, y = −2x, y = 2 − 2x, y = x − 2 (88/81)
Páginas: Notes (2 páginas), páginas 1-2; repetida em outra anotação de 7 páginas
Enunciado:
Determine o volume do sólido limitado na base pelas retas \(y = x\), \(y = -2x\), \(y = 2 - 2x\), \(y = x - 2\), e \(z = 0\), e na parte superior pela função \(z = x^2 + y^2\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Escolha coordenadas que sejam constantes nos pares de retas, fazendo a região virar um quadrado.

**Passo 1 — Desenvolvimento da transcrição**

[Gráfico: as quatro retas formando um paralelogramo hachurado perto da origem.] Anotação: "Muito difícil de resolver" (sem mudança de variáveis).
Resolvendo por mudança de variável: \(y = x\) e \(y = x - 2\) dão \(x - y = 0 \Rightarrow u = 0\) e \(x - y = 2 \Rightarrow u = 2\), \(0\le u\le2\); \(y = -2x\) e \(y = 2 - 2x\) dão \(2x + y = 0 \Rightarrow v = 0\) e \(2x + y = 2 \Rightarrow v = 2\), \(0\le v\le2\).
\(u = x - y\), \(v = 2x + y\) (somando): \(u + v = 3x \Rightarrow x = \frac{u}{3} + \frac{v}{3}\); \(y = x - u = \frac{u+v}{3} - u = \frac{v - 2u}{3} \Rightarrow y = \frac{v}{3} - \frac{2u}{3}\).
Fator jacobiano, como \((x,y)\) estão em função de \((u,v)\):
\[\frac{1}{J} = \left|\begin{vmatrix}\frac{\partial x}{\partial u} & \frac{\partial x}{\partial v}\\ \frac{\partial y}{\partial u} & \frac{\partial y}{\partial v}\end{vmatrix}\right| = \left|\begin{vmatrix}\frac13 & \frac13\\ -\frac23 & \frac13\end{vmatrix}\right| = \frac19 + \frac29 = \frac39 = \frac13\]
[Nota da transcrição: o manuscrito escreve "\(\frac14 + \frac29\)"; o primeiro termo é \(\frac13\cdot\frac13 = \frac19\), e o resultado \(\frac13\) está certo.]
Substituindo em \(f(x,y)\):
\[x^2 + y^2 = \left(\frac{u+v}{3}\right)^2 + \left(\frac{v-2u}{3}\right)^2 = \frac{u^2 + 2uv + v^2 + v^2 - 4uv + 4u^2}{9} = \frac{5u^2 + 2v^2 - 2uv}{9}\]
\[\int_0^2\int_0^2\frac{5u^2 + 2v^2 - 2uv}{9}\cdot\frac13\,dv\,du = \frac{1}{27}\int_0^2\left[5u^2v + \frac{2v^3}{3} - uv^2\right]_0^2du = \frac{1}{27}\int_0^2\left(10u^2 + \frac{16}{3} - 4u\right)du\]
\[= \frac{1}{27}\left[\frac{10u^3}{3} + \frac{16}{3}u - 2u^2\right]_0^2 = \frac{1}{27}\cdot\frac{80 + 32 - 24}{3} = \frac{1}{27}\cdot\frac{88}{3} = \frac{88}{81}\]

**Passo 2 —** Para \(u=x-y,\ v=2x+y\), a inversa é \(x=(u+v)/3,\ y=(v-2u)/3\). A área é multiplicada por \(1/3\). Expandindo \(x^2+y^2\), os produtos cruzados dão \(2uv-4uv=-2uv\).

**Verificação:** No quadrado \([0,2]^2\), as médias de \(u^2,v^2,uv\) são \(4/3,4/3,1\). Assim a média de \(x^2+y^2\) é \((20/3+8/3-2)/9=22/27\), e a área da base é \(4/3\).

**Resposta:** \(V=(22/27)(4/3)=88/81\).

Palavras: volume integral dupla mudança de variáveis paralelogramo u = x - y v = 2x + y jacobiano 1/3 z = x^2 + y^2 88/81 exercício 5.21

## c3-an-momento-inercia-disco | exercicio | Momento de inércia I_x de um disco homogêneo de massa M e raio R (MR²/4)
Páginas: Notes (1 página)
Enunciado:
[Enunciado deduzido da conta: momento de inércia \(I_x\) de um disco homogêneo de raio \(R\) e massa \(M\), densidade \(\frac{M}{\pi R^2}\).]
Resolução:
**Complemento (passo a passo)**

**Estratégia** — O momento em torno do eixo \(x\) usa a distância \(|y|\); use coordenadas polares no disco.

**Passo 1 — Desenvolvimento da transcrição**

\[I_x = \frac{M}{\pi R^2}\int_0^{2\pi}\int_0^R r^3\operatorname{sen}^2\theta\,dr\,d\theta = \frac{M}{\pi R^2}\int_0^{2\pi}\operatorname{sen}^2\theta\left[\frac{r^4}{4}\right]_0^R d\theta = \frac{MR^2}{4\pi}\int_0^{2\pi}\frac{1-\cos(2\theta)}{2}\,d\theta\]
\[= \frac{MR^2}{4\pi}\left(\frac12[\theta]_0^{2\pi} - \frac12\left[\frac{\operatorname{sen}(2\theta)}{2}\right]_0^{2\pi}\right) = \frac{MR^2}{4\pi}\left(\frac12\cdot2\pi - 0\right) = \frac{MR^2}{4}\]
[Nota da transcrição: no início o manuscrito escreve \(\frac{M}{\pi r^2}\) com \(r\) minúsculo; é o raio \(R\) do disco.]

**Passo 2 —** \(\rho=M/(\pi R^2)\), \(y^2=r^2\sin^2\theta\), e \(dA=r\,dr\,d\theta\). Portanto, \(I_x=\rho[R^4/4]\int_0^{2\pi}\sin^2\theta\,d\theta=\rho(R^4/4)\pi\).

**Verificação:** A simetria fornece \(I_x=I_y\). A soma vale \(MR^2/2\), que se obtém diretamente usando a distância \(r\) ao eixo perpendicular.

**Resposta:** \(I_x=MR^2/4\).

Palavras: momento de inércia disco homogêneo I_x = MR^2/4 densidade M/(pi R^2) coordenadas polares y^2 = r^2 sen^2 theta

## c3-an-somatorio-duplo | exercicio | Somatório duplo de (ij + j²) com i de 1 a 10 e j de 1 a 6 (2065)
Páginas: Notes (7 páginas), página 1
Enunciado:
Calcule \(\sum_{i=1}^{10}\sum_{j=1}^{6}(ij + j^2)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Some em \(j\) primeiro, tratando \(i\) como constante.

**Passo 1 — Desenvolvimento da transcrição**

\[\sum_{i=1}^{10}\sum_{j=1}^{6}(ij + j^2) = \sum_{i=1}^{10}\left(i\sum_{j=1}^{6}j + \sum_{j=1}^{6}j^2\right) = \sum_{i=1}^{10}\left(i(1+2+3+4+5+6) + (1^2+2^2+3^2+4^2+5^2+6^2)\right)\]
\[= \sum_{i=1}^{10}21i + \sum_{i=1}^{10}91 = 21\sum_{i=1}^{10}i + 91\sum_{i=1}^{10}1 = 21\cdot\frac{10\cdot11}{2} + 91\cdot10 = 21\cdot55 + 910 = 1155 + 910 = 2065\]
(usando \(\sum_{i=1}^{n}i = \frac{n(n+1)}{2}\)). [Nota da transcrição: o manuscrito escreve "\(1125 + 910 = 2065\)"; \(21\cdot55 = 1155\), e a soma 2065 está certa.]

**Passo 2 —** \(\sum_{j=1}^6j=6\cdot7/2=21\), e \(\sum_{j=1}^6 j^2=6\cdot7\cdot13/6=91\). Assim o somatório interno dá \(21i+91\).

**Verificação:** Somando em \(i\), \(21(55)+10(91)=1155+910\). Se inverter a ordem, o interno vira \(55j+10j^2\), confirmando o mesmo valor.

**Resposta:** \(2065\).

Palavras: somatório duplo soma de i j + j^2 soma dos n primeiros naturais n(n+1)/2 soma dos quadrados 91 2065

## c3-an-riemann-x-mais-2y | exercicio | Integral dupla de f(x, y) = x + 2y em [0, 4] × [2, 4] pela definição (somas de Riemann: 64)
Páginas: Notes (7 páginas), páginas 1-2
Enunciado:
Calcule pela definição (limite de somas de Riemann) a integral dupla de \(f(x,y) = x + 2y\) em \(D = [0,4]\times[2,4]\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Forme a soma em uma malha \(n\) por \(m\), com cantos superiores direitos em cada retângulo.

**Passo 1 — Desenvolvimento da transcrição**

Proposta: partição homogênea. \(\Delta x = \frac{4-0}{n} = \frac4n\), \(\Delta y = \frac{4-2}{m} = \frac2m\), \(\Delta x\,\Delta y = \frac4n\cdot\frac2m = \frac{8}{nm}\).
\(S_{n,m} = \sum_{i=1}^{n}\sum_{j=1}^{m}f(x_i^*, y_j^*)\Delta x_i\Delta y_j\); tomando os cantos superiores, \(x_i = x_0 + i\Delta x = \frac{4i}{n}\), \(y_j = y_0 + j\Delta y = 2 + \frac{2j}{m}\), e \(f(x_i, y_j) = \frac{4i}{n} + 2\left(2 + \frac{2j}{m}\right) = \frac{4i}{n} + 4 + \frac{4j}{m}\).
\[S_{n,m} = \sum_{i=1}^{n}\sum_{j=1}^{m}\left(\frac{4i}{n} + 4 + \frac{4j}{m}\right)\frac{8}{nm} = \frac{8}{nm}\left[\sum\sum\frac{4i}{n} + \sum\sum4 + \sum\sum\frac{4j}{m}\right]\]
Calculando separadamente cada termo: \(\sum_{i=1}^{n}\sum_{j=1}^{m}\frac{4i}{n} = \frac{4m}{n}\cdot\frac{n(n+1)}{2} = 2m(n+1)\); \(\sum_{i=1}^{n}\sum_{j=1}^{m}4 = 4mn\); \(\sum_{i=1}^{n}\sum_{j=1}^{m}\frac{4j}{m} = n\cdot\frac4m\cdot\frac{m(m+1)}{2} = 2n(m+1)\).
\[S_{n,m} = \frac{8}{nm}\left[2m(n+1) + 4nm + 2n(m+1)\right] = \frac{8}{nm}\left[8mn + 2m + 2n\right] = 64 + \frac{16}{n} + \frac{16}{m}\]
\[\lim_{n,m\to\infty}\left(64 + \frac{16}{n} + \frac{16}{m}\right) = 64\]

**Passo 2 —** As coordenadas são \(x_i=4i/n\), \(y_j=2+2j/m\), e \(\Delta A=8/(nm)\). Os termos \(4i/n\) repetem \(m\) vezes; os termos \(4j/m\), \(n\) vezes, e cada retângulo contribui também a constante \(4\).

**Verificação:** O erro da soma finita é \(16/n+16/m\), que tende a zero quando \(n\) e \(m\) crescem independentemente. Pela integral iterada, \(\int_0^4(2x+12)\,dx=64\) também.

**Resposta:** A integral vale \(64\).

Palavras: soma de Riemann dupla definição de integral dupla partição homogênea x + 2y retângulo [0,4]x[2,4] limite 64

## c3-an-1-sobre-x-mais-y-quadrado | exercicio | ∫₃⁴∫₁² dx dy/(x + y)² = ln(25/24)
Páginas: Notes (7 páginas), página 2
Enunciado:
Calcule \(\int_3^4\int_1^2\frac{dx\,dy}{(x+y)^2}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Integre em \(x\) com \(y\) constante e reduza os logaritmos depois de avaliar em \(y\).

**Passo 1 — Desenvolvimento da transcrição**

Com \(u = x + y\), \(du = dx\):
\[\int_3^4\int_1^2\frac{1}{(x+y)^2}\,dx\,dy = \int_3^4\left[-\frac{1}{x+y}\right]_1^2dy = \int_3^4\left(-\frac{1}{2+y} + \frac{1}{1+y}\right)dy = \left[\ln(y+1) - \ln(y+2)\right]_3^4\]
\[= (\ln5 - \ln6) - (\ln4 - \ln5) = 2\ln5 - \ln6 - \ln4 = \ln25 - \ln24 = \ln\frac{25}{24}\approx0{,}04082\]

**Passo 2 —** A primitiva em \(x\) é \(-1/(x+y)\). Aplicar \(1,2\) dá \(1/(y+1)-1/(y+2)\). A integral externa é \([\ln(y+1)-\ln(y+2)]_3^4\).

**Verificação:** Pelas regras dos logaritmos, o resultado é \(\ln((5/6)/(4/5))=\ln(25/24)>0\), como esperado para o integrando positivo.

**Resposta:** \(I=\ln(25/24)\).

Palavras: integral dupla 1/(x+y)^2 retângulo substituição u = x+y logaritmo ln(25/24)

## c3-an-inverter-sen-cos | exercicio | Inverter a ordem de integração com cos x ≤ y ≤ sen x e π/4 ≤ x ≤ π/2
Páginas: Notes (7 páginas), página 3
Enunciado:
(c) Inverta a ordem de integração em \(I = \int_{\pi/4}^{\pi/2}\int_{\cos x}^{\operatorname{sen}x}f(x,y)\,dy\,dx\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Para trocar a ordem, resolva as duas desigualdades originais em \(x\), usando o sentido de monotonia do seno e do cosseno.

**Passo 1 — Desenvolvimento da transcrição**

[Gráfico: \(y = \operatorname{sen}x\) e \(y = \cos x\), que se cortam em \(x = \frac{\pi}{4}\), \(\operatorname{sen}\frac{\pi}{4} = \frac{\sqrt2}{2}\); a região hachurada fica entre as duas curvas, de \(x = \frac{\pi}{4}\) a \(x = \frac{\pi}{2}\).]
Como no intervalo \(\frac{\pi}{4}\le x\le\frac{\pi}{2}\) tanto \(y = \operatorname{sen}x\) quanto \(y = \cos x\) são \(\ge0\), não temos a parte negativa. As curvas invertidas ficam: \(y = \cos x \Rightarrow x = \arccos y\); \(y = \operatorname{sen}x \Rightarrow x = \operatorname{arcsen}y\). Então:
\[I = \int_0^{\sqrt2/2}\int_{\arccos y}^{\pi/2}f(x,y)\,dx\,dy + \int_{\sqrt2/2}^{1}\int_{\operatorname{arcsen}y}^{\pi/2}f(x,y)\,dx\,dy\]

**Passo 2 —** Em \([\pi/4,\pi/2]\), \(y\ge\cos x\) dá \(x\ge\arccos y\), e \(y\le\sin x\) dá \(x\ge\arcsin y\). A fronteira esquerda é a maior das duas; elas coincidem em \(y=1/\sqrt2\). A direita é \(\pi/2\).

**Verificação:** Perto de \(y=0\), vale \(\arccos y\approx\pi/2\); perto de \(y=1\), vale \(\arcsin y\approx\pi/2\). Isso recupera o fechamento da região nos dois extremos.

**Resposta:** Use \(0\le y\le1/\sqrt2\) com \(\arccos y\le x\le\pi/2\), e \(1/\sqrt2\le y\le1\) com \(\arcsin y\le x\le\pi/2\).

Palavras: inverter a ordem de integração sen x cos x arccos arcsen dividir a região em duas raiz de 2 sobre 2 integral dupla

## c3-an-5-8-1-x3y2 | exercicio | Exercício 5.8.1: ∬ x³y² dx dy em 0 ≤ x ≤ 4, −1 ≤ y ≤ 1 (128/3)
Páginas: Notes (7 páginas), página 3
Enunciado:
Calcular \(\iint_\Omega f(x,y)\,dx\,dy\) com \(f(x,y) = x^3y^2\), \(\Omega = \{0\le x\le4,\ -1\le y\le1\}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Separe o produto em duas integrais simples porque o domínio é retangular.

**Passo 1 — Desenvolvimento da transcrição**

\[\int_{-1}^{1}\int_0^4x^3y^2\,dx\,dy = \int_{-1}^{1}\left[\frac{x^4y^2}{4}\right]_0^4dy = \int_{-1}^{1}\frac{4^4}{4}y^2\,dy = \int_{-1}^{1}64y^2\,dy = \left[\frac{64y^3}{3}\right]_{-1}^{1} = \frac{64}{3} + \frac{64}{3} = \frac{128}{3}\]

**Passo 2 —** \(\int_0^4x^3dx=[x^4/4]_0^4=64\), e \(\int_{-1}^1y^2dy=2[y^3/3]_0^1=2/3\). O produto vale \(128/3\).

**Verificação:** O termo \(y^2\) é par, por isso as metades em \(y\) se somam. Trocar a ordem da integração preserva os mesmos fatores.

**Resposta:** \(I=128/3\).

Palavras: integral dupla retângulo x^3 y^2 integral iterada 128/3 exercício 5.8

## c3-an-lemniscata | exercicio | Área limitada pela lemniscata ρ² = a² cos 2φ (a²)
Páginas: Notes (7 páginas), página 4
Enunciado:
3. (c) Calcule a área da região limitada pela lemniscata \(\rho^2 = a^2\cos2\varphi\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Integre a área de um laço em polares e duplique pela simetria.

**Passo 1 — Desenvolvimento da transcrição**

Como calcular a área de regiões: \(A = \iint_R\rho\,d\rho\,d\varphi\). Esboçando o gráfico: \(\rho = a\sqrt{\cos(2\varphi)}\), com \(\cos(2\varphi)\ge0\), então não teremos mínimo negativo. Tabela: \(\varphi = 0\to r = a\); \(\varphi = \frac{\pi}{4}\to r = 0\); \(\varphi = \frac{\pi}{2}\to\) "\(-a\)", fora do escopo de \(R\); \(\frac{3\pi}{4}\to0\); \(\pi\to a\); \(\frac{5\pi}{4}\to0\). [Gráfico: o laço da lemniscata sobre o eixo polar, entre \(\varphi = -\frac{\pi}{4}\) e \(\frac{\pi}{4}\).]
\[A = 2\int_{-\pi/4}^{\pi/4}\int_0^{a\sqrt{\cos2\varphi}}\rho\,d\rho\,d\varphi = 2\int_{-\pi/4}^{\pi/4}\left[\frac{\rho^2}{2}\right]_0^{a\sqrt{\cos2\varphi}}d\varphi = a^2\int_{-\pi/4}^{\pi/4}\cos(2\varphi)\,d\varphi = a^2\left[\frac{\operatorname{sen}(2\varphi)}{2}\right]_{-\pi/4}^{\pi/4} = a^2\cdot\frac{1+1}{2} = a^2\]
(o fator 2 conta os dois laços; substituição \(u = 2\varphi\), \(\frac{du}{2} = d\varphi\)). [Nota da transcrição: a sequência de constantes no manuscrito ("\(\frac{2a^2}{4}[1+1] = \frac{2\cdot2a^2}{4} = \frac{2a^2}{2}\)") é confusa, mas o resultado \(a^2\), área total dos dois laços, está certo.]

**Passo 2 —** O laço da direita tem \(\cos2\varphi\ge0\) para \(-\pi/4\le\varphi\le\pi/4\). A integral radial é \(\int_0^{a\sqrt{\cos2\varphi}}\rho\,d\rho=a^2\cos2\varphi/2\). O angular dá \([\sin2\varphi/2]_{-\pi/4}^{\pi/4}=1\).

**Verificação:** Cada metade tem área \(a^2/2\) e os dois laços só se encontram na origem, que não contribui área.

**Resposta:** Área total \(a^2\).

Palavras: área em coordenadas polares lemniscata rho^2 = a^2 cos 2 phi dois laços integral dupla polar a^2

## c3-an-5-33-4-tripla | exercicio | Exercício 5.33.4: ∭ rz dr dz dθ com 0 ≤ θ ≤ π/2, 0 ≤ z ≤ 2 e limite de r dependente de z (π/12)
Páginas: Notes (7 páginas), páginas 6-7
Enunciado:
Determine a integral \(\iiint_D f(r,\theta,z)\,dr\,dz\,d\theta\), sendo \(f(r,\theta,z) = rz\) e \(D = \{0\le\theta\le\frac{\pi}{2},\ 0\le z\le2,\ 0\le r\le1 - \frac{r}{2}\}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Separe a leitura literal da desigualdade e a versão com limite dependente de \(z\) sugerida na transcrição.

**Passo 1 — Desenvolvimento da transcrição**

O manuscrito integra com o limite escrito no enunciado:
\[\int_0^{\pi/2}\int_0^2\int_0^{1-\frac r2}rz\,dr\,dz\,d\theta = \int_0^{\pi/2}\int_0^2\left.\frac{r^2z}{2}\right|_0^{1-\frac r2}dz\,d\theta = \int_0^{\pi/2}\frac12\int_0^2\left(1 - \frac r2\right)^2z\,dz\,d\theta = \frac{(1-\frac r2)^2}{2}\int_0^{\pi/2}\left.\frac{z^2}{2}\right|_0^2d\theta = \left(1 - \frac r2\right)^2\frac{\pi}{2} = \frac{4 - 4r + r^2}{4}\]
[Nota da transcrição: o limite "\(0\le r\le1 - \frac r2\)" não faz sentido, porque o limite de \(r\) depende do próprio \(r\); por isso a conta acima termina com \(r\) solto, e o último passo ainda perde o fator \(\frac{\pi}{2}\). O limite certo é provavelmente \(0\le r\le1 - \frac z2\).]
Complemento, com \(0\le r\le1 - \frac z2\):
\[\int_0^{\pi/2}\int_0^2\int_0^{1-\frac z2}rz\,dr\,dz\,d\theta = \frac{\pi}{2}\int_0^2\frac{z}{2}\left(1 - \frac z2\right)^2dz = \frac{\pi}{4}\left[\frac{z^2}{2} - \frac{z^3}{3} + \frac{z^4}{16}\right]_0^2 = \frac{\pi}{4}\left(2 - \frac83 + 1\right) = \frac{\pi}{4}\cdot\frac13 = \frac{\pi}{12}\]

**Passo 2 —** Na leitura literal, \(r\le1-r/2\) equivale a \(3r/2\le1\), então \(0\le r\le2/3\). As três integrais se separam: \((\pi/2)[z^2/2]_0^2[r^2/2]_0^{2/3}=(\pi/2)\cdot2\cdot(2/9)=2\pi/9\).

**Verificação:** Na versão \(r\le1-z/2\), a integral interna é \(z(1-z/2)^2/2\). A expansão \(z-z^2+z^3/4\) da parte sem \(1/2\) tem integral \(2-8/3+1=1/3\). Quadratura confirma \(2\pi/9\) na versão literal e \(\pi/12\) na dependente de \(z\). [Nota da transcrição: a desigualdade escrita admite a leitura literal \(r\le2/3\); tratá-la como limite dependente de \(z\) descreve outra região.]

**Resposta:** \(2\pi/9\) para o enunciado literal; \(\pi/12\) para a região com \(r\le1-z/2\).

Palavras: integral tripla coordenadas cilíndricas r z limite de r dependente de z cone enunciado inconsistente pi/12 exercício 5.33

## c3-an-superficie-helicoide | exercicio | Elemento de área da superfície φ(u, v) = (u cos v, u sen v, u + v), 0 ≤ u ≤ 1, 0 ≤ v ≤ 2π
Páginas: Notes (1 página)
Enunciado:
[Enunciado deduzido: calcular o elemento de área (e a área) da superfície parametrizada \(\varphi(u,v) = (u\cos v,\ u\operatorname{sen}v,\ u + v)\), \(0\le u\le1\), \(0\le v\le2\pi\).]
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Calcule a área pela norma do produto vetorial das tangentes da parametrização.

**Passo 1 — Desenvolvimento da transcrição**

\(dA = du\,dv\left\|\frac{\partial\varphi}{\partial u}\times\frac{\partial\varphi}{\partial v}\right\|\), com \(\frac{\partial\varphi}{\partial u} = (\cos v,\ \operatorname{sen}v,\ 1)\), \(\frac{\partial\varphi}{\partial v} = (-u\operatorname{sen}v,\ u\cos v,\ 1)\):
\[\frac{\partial\varphi}{\partial u}\times\frac{\partial\varphi}{\partial v} = \begin{vmatrix}\hat\imath & \hat\jmath & \hat k\\ \cos v & \operatorname{sen}v & 1\\ -u\operatorname{sen}v & u\cos v & 1\end{vmatrix} = \hat\imath(\operatorname{sen}v - u\cos v) - \hat\jmath(\cos v + u\operatorname{sen}v) + \hat k(u\cos^2v + u\operatorname{sen}^2v)\]
\[\left\|\cdot\right\| = \sqrt{(\operatorname{sen}v - u\cos v)^2 + (\cos v + u\operatorname{sen}v)^2 + u^2} = \sqrt{1 + u^2 + u^2} = \sqrt{1 + 2u^2}\]
(os termos cruzados \(\mp2u\operatorname{sen}v\cos v\) se cancelam). Logo \(dA = \sqrt{1+2u^2}\,du\,dv\).
Complemento (a anotação para aqui): a área é
\[A = \int_0^{2\pi}\int_0^1\sqrt{1+2u^2}\,du\,dv = 2\pi\left[\frac u2\sqrt{1+2u^2} + \frac{1}{2\sqrt2}\ln\left(\sqrt2u + \sqrt{1+2u^2}\right)\right]_0^1 = 2\pi\left(\frac{\sqrt3}{2} + \frac{\ln(\sqrt2+\sqrt3)}{2\sqrt2}\right)\approx7{,}988\]

**Passo 2 —** O vetor tem componentes \(\sin v-u\cos v,\ -\cos v-u\sin v,\ u\). Ao elevar ao quadrado, \(2u\sin v\cos v\) aparece com sinais opostos nas duas primeiras. O restante dá \(1+u^2+u^2=1+2u^2\).

**Verificação:** O fator de área independe de \(v\), então integra-se \(2\pi\) vezes a primitiva em \(u\). Em \(u=0\), o fator vale \(1\); para \(0<u\le1\), varia entre \(1\) e \(\sqrt3\).

**Resposta:** \(dS=\sqrt{1+2u^2}\,du\,dv\) e \(A=2\pi\left(\frac{\sqrt3}{2}+\frac{\ln(\sqrt2+\sqrt3)}{2\sqrt2}\right)\).

Palavras: superfície parametrizada helicoide u cos v u sen v u+v produto vetorial elemento de área sqrt(1+2u^2) área de superfície

