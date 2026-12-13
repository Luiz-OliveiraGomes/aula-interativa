/* Questões das atividades de Cálculo I usadas no piloto AulaGraph. */
window.AULA_QUIZ_SOURCE += '\n' + String.raw`@ calc1-derivada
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
@ calc1-area-entre-curvas
? Desenhe e calcule a área do conjunto \(A\) limitado pelas retas \(x = 1\), \(x = 3\), pelo eixo \(Ox\) e pelo gráfico de \(y = x^3\).
# 20 || 20
> Em \([1, 3]\), \(x^3 \ge 0\): a área é \(\int_1^3 x^3 dx\).
> \(\left[\tfrac{x^4}{4}\right]_1^3 = \tfrac{81 - 1}{4} = 20\).
& Lista VI, questão 2a
? Desenhe e calcule a área do conjunto \(A\) limitado pelas retas \(x = 1\), \(x = 4\), \(y = 0\) e pelo gráfico de \(y = \sqrt{x}\).
# 14/3 || \tfrac{14}{3}
> A área é \(\int_1^4 \sqrt x\,dx = \left[\tfrac23 x^{3/2}\right]_1^4\).
> \(\tfrac23(8 - 1) = \tfrac{14}{3}\).
& Lista VI, questão 2b
? Desenhe e calcule a área do conjunto \(A\) de todos os pontos \((x, y)\) tais que \(x^2 - 1 \le y \le 0\).
# 4/3 || \tfrac43
> A condição exige \(x^2 - 1 \le 0\), isto é, \(-1 \le x \le 1\); em cada \(x\), \(y\) vai de \(x^2 - 1\) até 0.
> Área \(= \int_{-1}^{1} \left(0 - (x^2 - 1)\right)dx = \int_{-1}^1 (1 - x^2)\,dx\).
> \(\left[x - \tfrac{x^3}{3}\right]_{-1}^1 = \tfrac23 + \tfrac23 = \tfrac43\).
& Lista VI, questão 2c
? Desenhe e calcule a área do conjunto \(A\) limitado pela reta \(y = 0\) e pelo gráfico de \(y = x^3 - x\), com \(0 \le x \le 2\).
# 5/2 || \tfrac52
> \(x^3 - x = x(x-1)(x+1)\) é negativo em \((0, 1)\) e positivo em \((1, 2)\).
> Área \(= \int_0^1 (x - x^3)dx + \int_1^2 (x^3 - x)dx = \tfrac14 + \left[\tfrac{x^4}{4} - \tfrac{x^2}{2}\right]_1^2\).
> \(= \tfrac14 + \left(2 - \left(-\tfrac14\right)\right) = \tfrac14 + \tfrac94 = \tfrac52\).
& Lista VI, questão 2d
? Desenhe e calcule a área do conjunto \(A\) limitado pela reta \(y = x\) e pelo gráfico de \(y = x^3\), com \(-1 \le x \le 1\).
# 1/2 || \tfrac12
> As curvas se cruzam em \(x = -1, 0, 1\). Em \((-1, 0)\), \(x^3 \ge x\); em \((0, 1)\), \(x \ge x^3\).
> Por simetria (as duas funções são ímpares), a área é \(2\int_0^1 (x - x^3)dx = 2\left(\tfrac12 - \tfrac14\right) = \tfrac12\).
& Lista VI, questão 2e
? Desenhe e calcule a área do conjunto \(A\) limitado pelas retas \(x = 0\), \(x = \frac{\pi}{2}\) e pelos gráficos de \(y = \cos x\) e \(y = 1 - \cos x\).
# 2sqrt(3)-pi/6-2 || 2\sqrt3 - \tfrac{\pi}{6} - 2
> As curvas se cruzam quando \(\cos x = 1 - \cos x\), isto é, \(\cos x = \tfrac12\), \(x = \tfrac\pi3\).
> Em \([0, \pi/3]\), \(\cos x\) está acima: \(\int_0^{\pi/3} (2\cos x - 1)dx = \sqrt3 - \tfrac\pi3\).
> Em \([\pi/3, \pi/2]\), \(1 - \cos x\) está acima: \(\int_{\pi/3}^{\pi/2} (1 - 2\cos x)dx = \tfrac\pi6 - 2 + \sqrt3\).
> Total: \(2\sqrt3 - \tfrac\pi6 - 2 \approx 0{,}9405\).
& Lista VI, questão 2f
? Desenhe e calcule a área do conjunto \(A\) limitado pelas retas \(x = 0\), \(x = \pi\) e pelos gráficos de \(y = \cos x\) e \(y = \operatorname{sen} x\).
# 2sqrt(2) || 2\sqrt2
> As curvas se cruzam em \(x = \tfrac\pi4\).
> \(\int_0^{\pi/4} (\cos x - \operatorname{sen} x)dx = \sqrt2 - 1\).
> \(\int_{\pi/4}^{\pi} (\operatorname{sen} x - \cos x)dx = [-\cos x - \operatorname{sen} x]_{\pi/4}^{\pi} = 1 + \sqrt2\).
> Total: \((\sqrt2 - 1) + (1 + \sqrt2) = 2\sqrt2\).
& Lista VI, questão 2g
? Determine a área do conjunto \(A\) limitado pelas retas \(x = 0\), \(x = 2\pi\) e pelos gráficos de \(y = \cos x\) e \(y = \operatorname{sen} x\).
# 4sqrt(2) || 4\sqrt2
> Os cruzamentos em \([0, 2\pi]\) são \(x = \tfrac\pi4\) e \(x = \tfrac{5\pi}{4}\).
> \(\int_0^{\pi/4}(\cos x - \operatorname{sen} x)dx = \sqrt2 - 1\); \(\int_{\pi/4}^{5\pi/4}(\operatorname{sen} x - \cos x)dx = 2\sqrt2\); \(\int_{5\pi/4}^{2\pi}(\cos x - \operatorname{sen} x)dx = \sqrt2 + 1\).
> Soma: \(4\sqrt2\).
& Lista VI, questão 3
? O conjunto \(A\) é limitado pelos gráficos de \(y = 2\operatorname{sen}(x + \pi/2)\) e \(y = \operatorname{sen}(x + \pi/2)\), como na figura da lista (a região entre dois cruzamentos consecutivos de cada lado do eixo \(y\), de \(x = -\pi/2\) a \(x = 3\pi/2\)). Calcule sua área.
# 4 || 4
> \(\operatorname{sen}(x + \pi/2) = \cos x\): as curvas são \(y = 2\cos x\) e \(y = \cos x\), que se cruzam onde \(\cos x = 0\).
> A diferença é \(|2\cos x - \cos x| = |\cos x|\).
> Área \(= \int_{-\pi/2}^{3\pi/2} |\cos x|\,dx = 2 + 2 = 4\).
& Lista VI, questão 4
? Seja \(A\) o conjunto limitado pela reta \(x = 0\) e pelos gráficos de \(y = 1 - \cos x\) e \(y = 1 + \operatorname{sen} x\) (até o primeiro cruzamento das curvas para \(x > 0\)). Determine a área do conjunto \(A\).
# 1+sqrt(2) || 1 + \sqrt2
> As curvas se cruzam quando \(1 - \cos x = 1 + \operatorname{sen} x\), isto é, \(\operatorname{tg} x = -1\): o primeiro cruzamento positivo é \(x = \tfrac{3\pi}{4}\).
> Em \([0, 3\pi/4]\), \(1 + \operatorname{sen} x\) está acima. Área \(= \int_0^{3\pi/4}(\operatorname{sen} x + \cos x)\,dx\).
> \([-\cos x + \operatorname{sen} x]_0^{3\pi/4} = \left(\tfrac{\sqrt2}{2} + \tfrac{\sqrt2}{2}\right) - (-1) = 1 + \sqrt2\).
& Lista VI, questão 9a
`;
