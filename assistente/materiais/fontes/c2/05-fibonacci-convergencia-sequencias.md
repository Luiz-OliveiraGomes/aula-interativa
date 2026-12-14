---
id: c2-fibonacci-sequencias
titulo: Cálculo II · Sequência de Fibonacci, proporção áurea e convergência de sequências (definição com ε, divergência, unicidade do limite, sequência limitada e geométrica)
disciplina: Cálculo II
assunto: sequências numéricas, Fibonacci, fórmula de recorrência, proporção áurea, convergência de sequências, definição épsilon n0, divergência, teorema da unicidade, subsequências, sequência limitada, sequência geométrica
origem: Anotações "Sequência de Fibonacci" de 5 páginas (página 5 em branco)
selo: anotações de aula, transcrição não revisada
---

## c2-fib-fibonacci-aurea | explicacao | Sequência de Fibonacci (recorrência) e proporção áurea φ = (1 + √5)/2
Páginas: 1
Resolução:
Sequência de Fibonacci: \(1, 1, 2, 3, 5, 8, 13, \dots, F_n\). Com \(F_1 = 1\), \(F_2 = 1\), \(F_3 = F_1 + F_2\), e em geral
\[F_n = F_{n-1} + F_{n-2},\qquad n\ge3\quad\text{(fórmula de recorrência)}\]
Proporção áurea: [Figura: retângulo de lados \(a\) (base) e \(b\) (altura), \(a > b\); retirando um quadrado \(b\times b\), sobra um retângulo de lado \(a - b\).] O retângulo é áureo quando
\[\frac{a}{b} = \frac{b}{a-b}.\]
Chamando \(\varphi = \frac{a}{b}\): \(\varphi = \frac{b}{a-b} \Rightarrow \frac{a-b}{b} = \frac{1}{\varphi} \Rightarrow \frac{a}{b} - 1 = \frac{1}{\varphi} \Rightarrow \varphi - 1 = \frac{1}{\varphi} \Rightarrow \varphi^2 - \varphi = 1\), cuja raiz positiva é
\[\varphi = \frac{1 + \sqrt5}{2}\approx1{,}618.\]
[Nota da transcrição: o valor numérico no manuscrito está pouco legível; \(\frac{1+\sqrt5}{2}\approx1{,}618\).] Complemento: a razão entre termos consecutivos de Fibonacci tende à proporção áurea, \(\lim_{n\to\infty}\frac{F_{n+1}}{F_n} = \varphi\).

**Complemento (passo a passo)**

**Exemplo resolvido.** A partir de \(F_6=8\) e \(F_7=13\), calcule \(F_8=8+13=21\). A razão \(F_8/F_7=21/13\approx1{,}6154\) está a cerca de \(0{,}00265\) de \(\varphi\). Uma razão isolada ilustra a aproximação; a convergência é a afirmação sobre toda a sequência de razões.

Palavras: sequência de Fibonacci recorrência F_n = F_(n-1) + F_(n-2) proporção áurea razão áurea phi (1 + raiz de 5)/2 1,618 retângulo áureo phi^2 - phi - 1 = 0

## c2-fib-convergencia-definicao | exercicio | Convergência pela definição: a_n = 2/n + 2 converge para 2 (n₀ = [2/ε] + 1; com ε = 0,1, n₀ = 21)
Páginas: 2-3
Enunciado:
Exemplo: \(a_n = \frac{2}{n} + 2\). A sequência \(\{a_n\}_{n\in\mathbb N}\) converge? Mostre pela definição.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Escolha um índice que torne o erro \(|a_n-2|\) menor que um \(\varepsilon>0\) arbitrário.

**Passo 1 —** Como \(n\ge1\), \(|2/n+2-2|=2/n\). A desigualdade \(2/n<\varepsilon\) equivale a \(n>2/\varepsilon\).

**Passo 2 —** Tome \(n_0=\lfloor2/\varepsilon\rfloor+1\). Para todo \(n\ge n_0\), \(n>2/\varepsilon\) e, ao inverter números positivos, \(2/n<\varepsilon\).

**Verificação:** Se \(\varepsilon=0{,}1\), então \(n=20\) dá exatamente \(0{,}1\), enquanto \(n_0=21\) dá \(2/21<0{,}1\). O índice deve respeitar a desigualdade estrita.

**Resposta:** Pela definição, \(a_n\to2\).

Palavras: convergência de sequência definição épsilon n0 para todo epsilon existe n0 |a_n - L| < epsilon 2/n + 2 limite 2 parte inteira n0 = [2/epsilon] + 1

## c2-fib-divergencia-unicidade | exercicio | Divergência e unicidade do limite: a_n = (−1)ⁿ·4 diverge (subsequências com limites 4 e −4)
Páginas: 3
Enunciado:
Ex.: \(a_n = (-1)^n\cdot4\). \(\{a_n\}_{n\in\mathbb N}\) diverge ou converge?
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Separe índices pares e ímpares. Se a sequência convergisse, as duas subsequências teriam o mesmo limite.

**Passo 1 —** Para \(n=2k\), \(4(-1)^{2k}=4\). Para \(n=2k+1\), \(4(-1)^{2k+1}=-4\).

**Passo 2 —** As subsequências são constantes e convergem, respectivamente, a \(4\) e \(-4\). Isso contradiz a existência de um único limite para a sequência inteira.

**Verificação:** Mesmo em uma cauda arbitrariamente distante existem termos com distância \(8\) entre si; portanto, não podem todos ficar a menos de \(1\) de um mesmo número.

**Resposta:** \(4(-1)^n\) diverge.

Palavras: sequência divergente teorema da unicidade do limite subsequências pares e ímpares (-1)^n 4 limites diferentes 4 e -4 contrapositiva

## c2-fib-limitada-geometrica | explicacao | Teorema 5.2 (toda sequência convergente é limitada) e convergência da sequência geométrica a·rⁿ⁻¹
Páginas: 4
Resolução:
Teorema 5.2: toda sequência convergente é limitada. Isto é, se \(\{a_n\}_{n\in\mathbb N}\) converge para \(L\), existem números reais \(A\), \(B\) com \(A \le a_n \le B\) para todo \(n\).
Exemplo: \(a_n = \frac{2}{n} + 2\), que converge para \(L = 2\). [Gráfico: \(a_1 = 4\), \(a_2 = 3\), e os termos descendo até perto de 2 (por exemplo \(n = 58\)); a reta \(B = 5\) acima.] Vale \(0 \le a_n \le 5\) e também \(2 \le a_n \le 4\) para todo \(n\).
O manuscrito conclui "por causa disso, essa sequência converge". [Nota da transcrição: a recíproca do teorema é falsa; ser limitada não garante convergência. Por exemplo, \((-1)^n\cdot4\) é limitada entre \(-4\) e \(4\) e diverge. A sequência \(\frac{2}{n} + 2\) converge porque o limite existe, e então é limitada. Complemento: uma sequência limitada e monótona converge.]
Sequência geométrica: \(a_n = ar^{n-1}\), com \(a\) o 1º termo e \(r\) a razão: \(a, ar, ar^2, \dots\)
\[\lim_{n\to\infty}ar^{n-1} = \begin{cases}0, & |r| < 1\ \text{(converge)}\\ a, & r = 1\ \text{(converge)}\\ \infty, & r > 1\ \text{(diverge)}\\ \nexists, & r \le -1\ \text{(diverge)}\end{cases}\]
(supondo \(a \ne 0\); para \(r > 1\) o limite é \(+\infty\) se \(a > 0\) e \(-\infty\) se \(a < 0\).)

**Complemento (passo a passo)**

**Exemplo resolvido.** Em \(a_n=3(1/2)^{n-1}\), o termo inicial é \(3\), depois vêm \(3/2\) e \(3/4\). A cada passo o módulo é dividido por \(2\), então \(a_n\to0\) e \(0<a_n\le3\). Isso ilustra que a sequência convergente é limitada; a recíproca falha em \((-1)^n\), limitada mas oscilante.

Palavras: teorema toda sequência convergente é limitada recíproca falsa limitada não implica convergente monótona e limitada sequência geométrica a r^(n-1) razão |r| < 1 converge para 0 r = 1 r > 1 diverge r <= -1
