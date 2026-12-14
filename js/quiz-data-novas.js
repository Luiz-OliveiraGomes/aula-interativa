/* Aula Interativa: questões elaboradas para a plataforma para as atividades de Cálculo I e EDT
   (complementam as questões importadas das listas, em js/listas-data.js). Mesmo formato de js/quiz-data.js. */
window.AULA_QUIZ_SOURCE = (window.AULA_QUIZ_SOURCE || '') + '\n' + String.raw`
@ calc1-limites
? Calcule \(\displaystyle\lim_{x \to 1} \frac{x^2 - 1}{x - 1}\).
# 2 || 2
> Para \(x \ne 1\), \(\frac{x^2 - 1}{x - 1} = \frac{(x - 1)(x + 1)}{x - 1} = x + 1\).
> O limite não depende do valor em \(x = 1\): \(\lim_{x \to 1}(x + 1) = 2\). A descontinuidade é removível.
& Elaborada para a plataforma
? Calcule \(\displaystyle\lim_{x \to 0} \frac{3e^{\operatorname{sen}(6x)} - 3}{\operatorname{sen}(2x)}\).
# 9 || 9
> Substituindo \(x = 0\): \(\frac{3 - 3}{0} = \frac00\), indeterminação; vale a regra de L'Hôpital.
> Derivando numerador e denominador: \(\frac{3e^{\operatorname{sen} 6x}\cdot 6\cos 6x}{2\cos 2x}\).
> Em \(x = 0\): \(\frac{3\cdot 1\cdot 6}{2} = 9\).
& Prova Estrela de Cálculo I (09/06/2025), questão 1; resolução do professor
? Calcule \(\displaystyle\lim_{x \to 0} \frac{\operatorname{sen} 5x}{x}\).
# 5 || 5
> Escreva \(\frac{\operatorname{sen} 5x}{x} = 5\cdot\frac{\operatorname{sen} 5x}{5x}\).
> Com \(u = 5x \to 0\), o limite fundamental \(\frac{\operatorname{sen} u}{u} \to 1\) dá \(5\cdot 1 = 5\).
& Elaborada para a plataforma
? Calcule \(\displaystyle\lim_{x \to \infty} \frac{3x^2 - x + 4}{5x^2 + 2}\).
# 3/5 || \tfrac35
> Divida numerador e denominador pela maior potência, \(x^2\): \(\frac{3 - 1/x + 4/x^2}{5 + 2/x^2}\).
> Quando \(x \to \infty\), os termos com \(x\) no denominador tendem a 0: o limite é \(\frac35\). A reta \(y = \frac35\) é assíntota horizontal.
& Elaborada para a plataforma
? Calcule \(\displaystyle\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}\).
# 1/4 || \tfrac14
> Multiplique pelo conjugado: \(\frac{\sqrt x - 2}{x - 4}\cdot\frac{\sqrt x + 2}{\sqrt x + 2} = \frac{x - 4}{(x - 4)(\sqrt x + 2)} = \frac{1}{\sqrt x + 2}\).
> Em \(x = 4\): \(\frac{1}{2 + 2} = \frac14\).
& Elaborada para a plataforma
@ calc1-derivada
? Seja \(f(x) = x^3 - 2x\). Calcule a inclinação da reta tangente ao gráfico de \(f\) no ponto de abscissa \(x = 2\).
# 10 || 10
> \(f'(x) = 3x^2 - 2\).
> \(f'(2) = 12 - 2 = 10\).
& Elaborada para a plataforma
? Use a linearização de \(f(x) = \sqrt{x}\) em \(a = 4\) para estimar \(\sqrt{4{,}1}\).
# 2.025 || 2{,}025
> \(f(4) = 2\) e \(f'(x) = \frac{1}{2\sqrt x}\), logo \(f'(4) = \frac14\).
> \(L(x) = 2 + \frac14(x - 4)\); \(L(4{,}1) = 2 + 0{,}025 = 2{,}025\) (o valor exato é \(2{,}02485\ldots\)).
& Elaborada para a plataforma
? Calcule \(\dfrac{d}{dx}\left[x^2 e^{3x}\right]\) em \(x = 0{,}5\).
# 0.5^2*3*e^1.5+2*0.5*e^1.5 || \tfrac74 e^{3/2}
> Regra do produto: \((x^2)'e^{3x} + x^2(e^{3x})' = 2xe^{3x} + 3x^2e^{3x}\).
> Em \(x = \frac12\): \(e^{3/2}\left(1 + \frac34\right) = \frac74e^{3/2} \approx 7{,}843\).
& Elaborada para a plataforma
? Para quais valores de \(x\) a função \(f(x) = 4x^3 - 2x^2\) é decrescente? Responda com o comprimento do intervalo de decrescimento.
# 1/3 || \tfrac13
> \(f'(x) = 12x^2 - 4x = 4x(3x - 1)\), que se anula em \(x = 0\) e \(x = \frac13\).
> \(f' < 0\) entre as raízes: \(f\) decresce em \(\left(0, \frac13\right)\), um intervalo de comprimento \(\frac13\).
& Prova Estrela de Cálculo I (09/06/2025), questão 2a; resolução do professor
@ calc1-taylor
? Determine o coeficiente de \(x^2\) no polinômio de Taylor de grau 2 de \(f(x) = (x + 1)^{1/4}\) centrado em \(x = 0\).
# -3/32 || -\tfrac{3}{32}
> \(f(0) = 1\); \(f'(x) = \frac14(x + 1)^{-3/4}\), \(f'(0) = \frac14\); \(f''(x) = -\frac{3}{16}(x + 1)^{-7/4}\), \(f''(0) = -\frac{3}{16}\).
> O coeficiente de \(x^2\) é \(\frac{f''(0)}{2!} = -\frac{3}{32}\). Assim \(P_2(x) = 1 + \frac x4 - \frac{3x^2}{32}\).
& Prova Estrela de Cálculo I (09/06/2025), questão 4; resolução do professor
? Use o polinômio de Taylor de grau 3 de \(e^x\) em torno de 0 para aproximar \(e^{0{,}2}\).
# 1+0.2+0.04/2+0.008/6 || 1{,}221333\ldots
> \(P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}\).
> \(P_3(0{,}2) = 1 + 0{,}2 + 0{,}02 + 0{,}001333 = 1{,}221333\) (valor real: \(1{,}221403\ldots\)).
& Elaborada para a plataforma
? Qual é o coeficiente de \(x^5\) no polinômio de Taylor de \(\operatorname{sen} x\) em torno de 0?
# 1/120 || \tfrac{1}{120}
> As derivadas de \(\operatorname{sen} x\) em 0 se repetem em ciclo: \(0, 1, 0, -1, 0, 1, \ldots\); a quinta derivada vale 1.
> Coeficiente: \(\frac{1}{5!} = \frac{1}{120}\).
& Elaborada para a plataforma
? Seja \(P_2\) o polinômio de Taylor de grau 2 de \(\ln x\) em torno de \(x_0 = 1\). Calcule \(P_2(1{,}5)\).
# 0.5-0.125 || 0{,}375
> \(f(1) = 0\), \(f'(1) = 1\), \(f''(1) = -1\): \(P_2(x) = (x - 1) - \frac{(x - 1)^2}{2}\).
> \(P_2(1{,}5) = 0{,}5 - 0{,}125 = 0{,}375\) (valor real: \(\ln 1{,}5 \approx 0{,}4055\)).
& Elaborada para a plataforma
@ calc1-otimizacao
? Uma caixa retangular sem tampa, com base quadrada, deve ter volume de 500 cm³. Determine o lado da base (em cm) que minimiza a quantidade de material usado.
# 10 || 10\ \text{cm}
> Com lado \(x\) e altura \(h\): \(x^2h = 500\), logo \(h = \frac{500}{x^2}\).
> Área de material: \(A(x) = x^2 + 4xh = x^2 + \frac{2000}{x}\), \(x > 0\).
> \(A'(x) = 2x - \frac{2000}{x^2} = 0 \Rightarrow x^3 = 1000 \Rightarrow x = 10\). Como \(A''(x) = 2 + \frac{4000}{x^3} > 0\), é mínimo; a altura é \(h = 5\) cm.
& Prova Estrela de Cálculo I (09/06/2025), questão 3; resolução do professor
? Entre todos os retângulos de perímetro 40 m, qual é a maior área possível (em m²)?
# 100 || 100\ \text{m}^2
> Com lados \(x\) e \(20 - x\): \(A(x) = x(20 - x)\), \(0 < x < 20\).
> \(A'(x) = 20 - 2x = 0 \Rightarrow x = 10\); \(A'' = -2 < 0\): máximo. É um quadrado de lado 10, com área 100.
& Elaborada para a plataforma
? Determine o valor mínimo de \(f(x) = x + \dfrac{4}{x}\) para \(x > 0\).
# 4 || 4
> \(f'(x) = 1 - \frac{4}{x^2} = 0 \Rightarrow x = 2\) (pois \(x > 0\)).
> \(f''(x) = \frac{8}{x^3} > 0\): mínimo. \(f(2) = 2 + 2 = 4\).
& Elaborada para a plataforma
@ calc1-integrais-improprias
? Calcule \(\displaystyle\int_1^{\infty} \frac{dx}{x^3}\).
# 1/2 || \tfrac12
> \(\int_1^t x^{-3}dx = \left[-\frac{1}{2x^2}\right]_1^t = \frac12 - \frac{1}{2t^2}\).
> Quando \(t \to \infty\), o resultado tende a \(\frac12\): a integral converge.
& Elaborada para a plataforma
? Calcule \(\displaystyle\int_0^{\infty} e^{-2x}\,dx\).
# 1/2 || \tfrac12
> \(\int_0^t e^{-2x}dx = \frac{1 - e^{-2t}}{2}\).
> Quando \(t \to \infty\), \(e^{-2t} \to 0\): o valor é \(\frac12\).
& Exercício 8.8.3 do Anton (Lista II, Prof. Neto); resposta do gabarito
? Calcule \(\displaystyle\int_0^{9} \frac{dx}{\sqrt{x}}\).
# 6 || 6
> O integrando é ilimitado em \(x = 0\): \(\int_0^9 = \lim_{t \to 0^+}\int_t^9 x^{-1/2}dx = \lim_{t \to 0^+}\left(6 - 2\sqrt t\right)\).
> O limite é 6: a integral converge.
& Elaborada para a plataforma
? Calcule \(\displaystyle\int_{-\infty}^{\infty} \frac{dx}{1 + x^2}\).
# pi || \pi
> Divida em \(\int_{-\infty}^0 + \int_0^\infty\). Cada parte: \(\lim \operatorname{arctg} t = \frac\pi2\).
> Soma: \(\frac\pi2 + \frac\pi2 = \pi\).
& Elaborada para a plataforma
@ edt-campo-direcoes
? Para a equação \(v' = 9{,}8 - \dfrac{v}{5}\) (queda com resistência do ar), qual é a velocidade de equilíbrio (velocidade limite)?
# 49 || 49
> No equilíbrio, \(v' = 0\): \(9{,}8 - \frac v5 = 0 \Rightarrow v = 49\).
> Como \(v' > 0\) para \(v < 49\) e \(v' < 0\) para \(v > 49\), o equilíbrio é estável: todas as soluções tendem a 49 m/s.
& Elaborada para a plataforma (modelo do Boyce, seção 1.1)
? Resolva \(y' = -2y\), \(y(0) = 3\), e calcule \(y(1)\).
# 3e^(-2) || 3e^{-2}
> Separável: \(\frac{dy}{y} = -2\,dt\), logo \(y = Ce^{-2t}\).
> \(y(0) = 3 \Rightarrow C = 3\). Então \(y(1) = 3e^{-2} \approx 0{,}406\).
& Elaborada para a plataforma
? Resolva \(y' + 2y = 4\), \(y(0) = 0\), pelo fator integrante, e calcule \(y(1)\).
# 2-2e^(-2) || 2 - 2e^{-2}
> \(\mu(t) = e^{2t}\): \((e^{2t}y)' = 4e^{2t}\), logo \(e^{2t}y = 2e^{2t} + C\).
> \(y = 2 + Ce^{-2t}\); \(y(0) = 0 \Rightarrow C = -2\). Então \(y(1) = 2 - 2e^{-2} \approx 1{,}729\).
& Elaborada para a plataforma
? Aplique um passo do método de Euler, com \(h = 0{,}1\), a \(y' = t + y\), \(y(0) = 1\). Qual é a aproximação de \(y(0{,}1)\)?
# 1.1 || 1{,}1
> Euler: \(y_1 = y_0 + h\,f(t_0, y_0) = 1 + 0{,}1\cdot(0 + 1) = 1{,}1\).
> (A solução exata é \(y = 2e^t - t - 1\), com \(y(0{,}1) \approx 1{,}1103\).)
& Elaborada para a plataforma
@ edt-segunda-ordem
? Para \(y'' + 5y' + 6y = 0\), quais são as raízes da equação característica? Responda com a soma das raízes.
# -5 || -5
> Equação característica: \(r^2 + 5r + 6 = 0 = (r + 2)(r + 3)\).
> Raízes \(r = -2\) e \(r = -3\), cuja soma é \(-5\). Solução geral: \(y = c_1e^{-2t} + c_2e^{-3t}\).
& Elaborada para a plataforma
? Resolva \(y'' + 4y = 0\), \(y(0) = 1\), \(y'(0) = 0\), e calcule \(y(\pi/6)\).
# 1/2 || \tfrac12
> Raízes \(r = \pm 2i\): \(y = c_1\cos 2t + c_2\operatorname{sen} 2t\).
> \(y(0) = 1 \Rightarrow c_1 = 1\); \(y'(0) = 2c_2 = 0 \Rightarrow c_2 = 0\). Logo \(y = \cos 2t\) e \(y(\pi/6) = \cos\frac\pi3 = \frac12\).
& Elaborada para a plataforma
? Para \(u'' + \gamma u' + 4u = 0\) (massa 1, mola \(k = 4\)), qual valor de \(\gamma\) dá amortecimento crítico?
# 4 || 4
> Amortecimento crítico quando \(\gamma^2 = 4km = 4\cdot 4\cdot 1 = 16\).
> \(\gamma = 4\).
& Elaborada para a plataforma
? Qual é a frequência natural \(\omega_0\) do sistema \(2u'' + 18u = 0\)?
# 3 || 3
> \(\omega_0 = \sqrt{k/m} = \sqrt{18/2} = 3\).
> Solução: \(u = c_1\cos 3t + c_2\operatorname{sen} 3t\), de período \(\frac{2\pi}{3}\).
& Elaborada para a plataforma
@ edt-serie-solucao
? Na solução em série \(y = \sum a_n x^n\) de \(y'' + y = 0\), com \(a_0 = 1\) e \(a_1 = 0\), calcule \(a_4\).
# 1/24 || \tfrac{1}{24}
> Recorrência: \((n + 2)(n + 1)a_{n+2} = -a_n\).
> \(a_2 = -\frac{a_0}{2} = -\frac12\); \(a_4 = -\frac{a_2}{4\cdot 3} = \frac{1}{24}\). (É a série de \(\cos x\).)
& Elaborada para a plataforma
? Para a equação de Airy \(y'' - xy = 0\), com \(a_0 = 1\) e \(a_1 = 0\), calcule \(a_3\).
# 1/6 || \tfrac16
> Recorrência: \((n + 2)(n + 1)a_{n+2} = a_{n-1}\) para \(n \ge 1\), com \(a_2 = 0\).
> \(n = 1\): \(3\cdot 2\,a_3 = a_0 = 1\), logo \(a_3 = \frac16\).
& Elaborada para a plataforma (equação do Boyce, seção 5.2)
? A equação \((1 - x^2)y'' - 2xy' + 6y = 0\) tem pontos singulares em \(x = \pm 1\). Qual é o raio de convergência garantido para a série em torno de \(x_0 = 0\)?
# 1 || 1
> O raio é pelo menos a distância de \(x_0 = 0\) até a singularidade mais próxima dos coeficientes \(\frac{-2x}{1 - x^2}\) e \(\frac{6}{1 - x^2}\) (equação dividida por \(1 - x^2\)).
> As singularidades estão em \(\pm 1\): raio garantido 1.
& Elaborada para a plataforma
@ edt-laplace
? Calcule \(\mathcal{L}\{e^{3t}\}\) em \(s = 5\).
# 1/2 || \tfrac12
> Tabela: \(\mathcal{L}\{e^{at}\} = \frac{1}{s - a}\), para \(s > a\).
> Com \(a = 3\) e \(s = 5\): \(\frac{1}{2}\).
& Elaborada para a plataforma
? Calcule \(\mathcal{L}\{t^2\}\) em \(s = 2\).
# 1/4 || \tfrac14
> \(\mathcal{L}\{t^n\} = \frac{n!}{s^{n+1}}\): \(\frac{2}{s^3}\).
> Em \(s = 2\): \(\frac{2}{8} = \frac14\).
& Elaborada para a plataforma
? Calcule \(\mathcal{L}\{\operatorname{sen} 2t\}\) em \(s = 1\).
# 2/5 || \tfrac25
> \(\mathcal{L}\{\operatorname{sen} at\} = \frac{a}{s^2 + a^2}\).
> \(\frac{2}{1 + 4} = \frac25\).
& Elaborada para a plataforma
? Resolva \(y' + y = 0\), \(y(0) = 2\), pela transformada de Laplace e calcule \(y(1)\).
# 2/e || 2e^{-1}
> Transformando: \(sY - 2 + Y = 0 \Rightarrow Y = \frac{2}{s + 1}\).
> Pela tabela, \(y = 2e^{-t}\); \(y(1) = \frac2e \approx 0{,}736\).
& Elaborada para a plataforma
@ edt-fourier
? Na série de Fourier da onda quadrada (\(-1\) em \((-\pi, 0)\), \(1\) em \((0, \pi)\)), calcule o coeficiente \(b_1\).
# 4/pi || \tfrac{4}{\pi}
> \(b_m = \frac1\pi\int_{-\pi}^{\pi} f(x)\operatorname{sen}(mx)\,dx = \frac2\pi\int_0^\pi \operatorname{sen}(mx)\,dx = \frac{2(1 - \cos m\pi)}{m\pi}\).
> Para \(m = 1\): \(\frac{2\cdot 2}{\pi} = \frac4\pi\).
& Elaborada para a plataforma
? Para \(f(x) = |x|\) em \((-\pi, \pi)\), qual é o termo constante \(\frac{a_0}{2}\) da série de Fourier?
# pi/2 || \tfrac{\pi}{2}
> \(a_0 = \frac1\pi\int_{-\pi}^{\pi}|x|\,dx = \frac1\pi\cdot\pi^2 = \pi\).
> \(\frac{a_0}{2} = \frac\pi2\): é o valor médio de \(f\) no período.
& Elaborada para a plataforma
? A série de Fourier da onda quadrada (\(-1\) em \((-\pi, 0)\), \(1\) em \((0, \pi)\)) converge para qual valor em \(x = 0\)?
# 0 || 0
> Pelo teorema de convergência, nos saltos a série converge para a média dos limites laterais.
> \(\frac{-1 + 1}{2} = 0\).
& Elaborada para a plataforma
@ edt-equacao-calor
? Na solução da equação do calor \(u_t = \alpha^2u_{xx}\) em \(0 < x < L\) com extremidades a 0, o modo \(n\) decai como \(e^{-n^2\pi^2\alpha^2t/L^2}\). Para \(L = \pi\) e \(\alpha^2 = 1\), qual é a taxa de decaimento \(\lambda\) do modo \(n = 3\) (isto é, \(e^{-\lambda t}\))?
# 9 || 9
> Com \(L = \pi\) e \(\alpha^2 = 1\): \(\frac{n^2\pi^2\alpha^2}{L^2} = n^2\).
> Para \(n = 3\): \(\lambda = 9\).
& Elaborada para a plataforma
? Uma barra de comprimento \(L = 1\) tem \(u(x, 0) = \operatorname{sen}(\pi x)\) e extremidades a 0, com \(\alpha^2 = 1\). Calcule \(u(1/2, 1/\pi^2)\).
# e^(-1) || e^{-1}
> Como \(f\) já é a autofunção do modo 1, \(u = e^{-\pi^2t}\operatorname{sen}(\pi x)\).
> Em \(x = \frac12\), \(t = \frac{1}{\pi^2}\): \(e^{-1}\cdot 1 = e^{-1} \approx 0{,}368\).
& Elaborada para a plataforma
? Uma barra de comprimento 30 tem extremidades mantidas a 20 °C e 50 °C. Qual é a temperatura de equilíbrio (estado estacionário) no ponto \(x = 10\)?
# 30 || 30
> O estado estacionário é linear: \(v(x) = 20 + \frac{50 - 20}{30}x = 20 + x\).
> \(v(10) = 30\) °C.
& Elaborada para a plataforma
`;
