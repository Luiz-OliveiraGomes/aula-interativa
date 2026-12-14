---
id: c2-prova-aula-virtual
titulo: Cálculo II · Prova da aula virtual (07/12) resolvida: sequência monótona e limitada, série alternada com termo que não tende a zero, série de potências geométrica e série de Taylor de cos(3x) em x = π
disciplina: Cálculo II
assunto: sequência monótona e limitada, teste da divergência, série alternada, série de potências, critério da razão, raio e intervalo de convergência, série geométrica, soma da série de potências, série de Taylor, polinômio de Taylor de ordem 4
origem: Anotações "PROVA AULA VIRTUAL 07 12" de 7 páginas
selo: prova resolvida, transcrição não revisada
---

## c2-pav-q1-sequencia-monotona-limitada | exercicio | Q1: convergência de bₙ = 2 + 1/(3n²) (decrescente e limitada, 2 < bₙ ≤ 7/3)
Páginas: 1-2
Enunciado:
Q1. Demonstre a convergência da sequência a seguir: \(\{b_n\} = \left\{2 + \frac{1}{3n^2},\ n\in\mathbb N\right\}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use o teorema da sequência monótona; prove a monotonia e encontre uma cota inferior.

**Passo 1 —** Subtraia \(b_n\) de \(b_{n+1}\). Ao cancelar os \(2\) e usar denominador comum, fica \(\frac{n^2-(n+1)^2}{3n^2(n+1)^2}=-\frac{2n+1}{3n^2(n+1)^2}<0\) para \(n\ge1\).

**Passo 2 —** Como \(n^2\ge1\), \(0<1/(3n^2)\le1/3\). Assim \(2<b_n\le7/3\); sendo decrescente e limitada inferiormente, ela converge.

**Verificação:** Como \(1/n^2\to0\), o limite é \(2\). A diferença \(b_2-b_1=25/12-7/3=-1/4\) confirma o sinal em \(n=1\); dois termos, sozinhos, não provariam monotonia.

pois \(n\ge1\), \(n + 1 > n\) e \((n+1)^2 > n^2\). [Nota da transcrição: o manuscrito escreve o numerador como \(n^2 - 3(n+1)^2\); com o denominador \(3(n+1)^2\cdot3n^2\), o numerador é \(3n^2 - 3(n+1)^2 = -3(2n+1)\). O sinal, negativo, não muda.] A sequência é decrescente.

**Resposta:** \((b_n)\) é estritamente decrescente, limitada e converge para \(2\).

Palavras: sequência monótona e limitada converge decrescente 2 + 1/(3n^2) limitante superior 7/3 limitante inferior 2 b_(n+1) - b_n < 0

## c2-pav-q2-alternada-diverge | exercicio | Q2: Σ (−1)ⁿ n⁴/(5n⁴ + 8n) diverge (o termo não tende a zero)
Páginas: 2-3
Enunciado:
Q2. A série \(\displaystyle\sum_{n=1}^{\infty}(-1)^n\frac{n^4}{5n^4 + 8n}\) converge ou diverge?
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Comece pelo teste da divergência, que exige termo geral tendendo a zero em toda série convergente.

**Passo 1 —** Para \(n\ge1\), divida o numerador e o denominador por \(n^4\): \(a_n=(-1)^n/(5+8/n^3)\).

**Passo 2 —** Para \(n=2k\), os termos tendem a \(1/5\); para \(n=2k+1\), tendem a \(-1/5\), já que \(8/n^3\to0\). Como os limites são distintos, \(a_n\) não tem limite.

**Verificação:** Também se vê que \(|a_n|\to1/5\), então o termo não pode tender a zero. A alternância de sinais não satisfaz a condição de Leibniz.

**Resposta:** A série diverge pelo teste do termo geral.

Palavras: série alternada teste da divergência termo geral não tende a zero (-1)^n n^4/(5n^4 + 8n) oscila entre -1/5 e 1/5 diverge Leibniz não se aplica

## c2-pav-q3-serie-potencias-geometrica | exercicio | Q3: Σ (−1)^(k+1)(x − 2)^(2k+1)/4^(2k): intervalo (−2, 6) e soma (x − 2)³/(16 + (x − 2)²)
Páginas: 3-6
Enunciado:
Q3. Analise a convergência da série de potências. Se for convergente, converge para qual função? \(\displaystyle\sum_{k=1}^{\infty}(-1)^{k+1}\frac{(x-2)^{2k+1}}{4^{2k}}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — O teste da razão determina a faixa de convergência; escreva os termos como progressão geométrica para somá-los.

**Passo 1 —** Para \(x\ne2\), \(|a_{k+1}/a_k|=|x-2|^{2k+3-(2k+1)}/4^{2k+2-2k}=|x-2|^2/16\). Isso é menor que \(1\) para \(|x-2|<4\). Em \(x=2\), todos os termos valem zero.

**Passo 2 —** Nos extremos \(x=-2\) e \(x=6\), \(|x-2|=4\) e o módulo do termo é \(4^{2k+1}/4^{2k}=4\), logo diverge. Fora do intervalo, a razão excede \(1\).

**Passo 3 —** O primeiro termo, em \(k=1\), é \(A=(x-2)^3/16\). A razão com sinal é \(r=-(x-2)^2/16\). Logo \(S=A/(1-r)=\frac{(x-2)^3/16}{1+(x-2)^2/16}=\frac{(x-2)^3}{16+(x-2)^2}\).

**Verificação:** Em \(x=3\), \(A=1/16\), \(r=-1/16\) e a soma é \(1/17\), coerente com a expressão. Usar \(x-2\) como primeiro termo faria perder o índice inicial \(k=1\).

**Resposta:** Raio \(4\), intervalo \((-2,6)\) e soma \(\frac{(x-2)^3}{16+(x-2)^2}\) nesse intervalo.

Palavras: série de potências critério da razão raio de convergência 4 intervalo (-2, 6) extremos divergem série geométrica soma da série a/(1-r) (x-2)^3/(16 + (x-2)^2) potências ímpares

## c2-pav-q4-taylor-cos3x | exercicio | Q4: série de Taylor de f(x) = cos(3x) em torno de x = π e polinômio de ordem 4
Páginas: 6-7
Enunciado:
Q4. Determinar a série de Taylor da função \(f(x) = \cos(3x)\) na vizinhança de \(x = \pi\), e desenhar as funções de aproximação até a ordem 4.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Calcule as derivadas no centro e divida cada uma pelo fatorial da ordem para construir os polinômios.

**Passo 1 —** Pela cadeia, a sequência começa com \(\cos(3x),-3\sin(3x),-9\cos(3x),27\sin(3x),81\cos(3x)\). Em \(x=\pi\), os valores são \(-1,0,9,0,-81\).

**Passo 2 —** O ciclo se repete com fator \(3\) por derivação: nos índices pares \(2k\), o coeficiente é \((-1)^{k+1}3^{2k}/(2k)!\). As ordens ímpares têm coeficiente zero.

**Passo 3 —** Escreva \(h=x-\pi\). Para plotar, use \(P_0=P_1=-1\), \(P_2=P_3=-1+9h^2/2\) e \(P_4=P_2-81h^4/24=P_2-27h^4/8\) com \(\cos(3x)\).

**Verificação:** \(\cos(3\pi+3h)=-\cos(3h)\) confirma os sinais. O resto de Taylor é limitado por \(3^{m+1}|h|^{m+1}/(m+1)!\), que tende a zero para todo \(h\) fixo; somente ser infinitamente diferenciável não provaria isso.

**Resposta:** \(\cos(3x)=\sum_{k=0}^{\infty}(-1)^{k+1}3^{2k}(x-\pi)^{2k}/(2k)!\) para todo \(x\in\mathbb R\); \(P_4=-1+9(x-\pi)^2/2-27(x-\pi)^4/8\).

Palavras: série de Taylor cos(3x) em torno de pi derivadas sucessivas termos pares polinômio de Taylor de ordem 4 -1 + 9/2 (x-pi)^2 - 27/8 (x-pi)^4 (2k)!
