---
id: c2-p3-antiga
titulo: Cálculo II · P3 antiga resolvida (parâmetros a = b = 6): série geométrica, limite com função contínua, teste da divergência, sequência monótona e limitada, teste da integral e intervalo de convergência
disciplina: Cálculo II
assunto: séries geométricas, soma infinita, limite de sequência, teorema da função contínua, teste do n-ésimo termo, teste da divergência, sequência monótona e limitada, teste da integral, série de potências, critério da razão, raio e intervalo de convergência, extremos do intervalo
origem: Anotações "P3 antiga" de 6 páginas, resolução de uma prova antiga com parâmetros a e b (aqui a = 6, b = 6)
selo: prova resolvida, transcrição não revisada
---

Os enunciados dependem de parâmetros \(a\) e \(b\) do aluno; a resolução usa \(a = b = 6\).

## c2-p3a-1-1-soma-geometrica | exercicio | Questão 1.1: soma infinita 1/2 − 1/6 + 1/18 − 1/54 + … (série geométrica, 3/8)
Páginas: 1
Enunciado:
QUESTÃO 1 (2,5 pontos). 1. Qual é o valor da soma infinita a seguir: \(\frac12 - \frac16 + \frac{1}{18} - \frac{1}{54} + \cdots\)? Escreva como somatória. (0,5 p)
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Procure uma razão constante entre termos consecutivos e use a soma geométrica.

**Passo 1 —** O primeiro termo é \(a=1/2\); \((-1/6)/(1/2)=-1/3\) e \((1/18)/(-1/6)=-1/3\). Então o termo \(n\) é \(\frac12(-1/3)^{n-1}\).

**Passo 2 —** A soma parcial é \(S_N=a(1-r^N)/(1-r)\). Como \(|r|=1/3<1\), \(r^N\to0\). Assim \(S=(1/2)/(1+1/3)=(1/2)(3/4)=3/8\).

**Verificação:** As somas de dois e três termos são \(1/3\) e \(7/18\), ficando de lados opostos de \(3/8\), como prevê a alternância.

**Resposta:** \(\sum_{n=1}^\infty \frac12(-1/3)^{n-1}=\frac38\).

Palavras: série geométrica soma infinita a/(1-r) razão -1/3 primeiro termo 1/2 |r| < 1 converge 3/8 escrever como somatória

## c2-p3a-1-2-limite-exponencial | exercicio | Questão 1.2: limite de e^(−b + an/(n² + a)) quando n → ∞ (e^(−b); com b = 6, e⁻⁶)
Páginas: 1-2
Enunciado:
2. Calcular o limite da sequência \(\left\{e^{-b + \frac{an}{n^2 + a}}\right\}_{n=1,2,\dots}\) quando \(n\to\infty\). (1 p)
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Ache primeiro o limite do expoente e só depois use a continuidade da exponencial.

**Passo 1 —** Com \(a=b=6\), escreva \(\frac{6n}{n^2+6}=\frac{6/n}{1+6/n^2}\) dividindo pelo maior grau do denominador.

**Passo 2 —** O numerador tende a \(0\), o denominador tende a \(1\), então o expoente tende a \(-6+0=-6\). Pela continuidade de \(e^x\), passe o limite para dentro da exponencial.

**Verificação:** Para \(n\ge1\), \(0<6n/(n^2+6)\le6/n\), de modo que o termo fica entre \(e^{-6}\) e \(e^{-6}e^{6/n}\), ambos com o mesmo limite pelo confronto.

**Resposta:** \(\lim_{n\to\infty}e^{-6+6n/(n^2+6)}=e^{-6}\). Em geral, o limite é \(e^{-b}\).

Palavras: limite de sequência teorema da função contínua exponencial e^(a_n) dividir por n^2 limite -6 e^-6

## c2-p3a-1-3-teste-divergencia | exercicio | Questão 1.3: Σ (−1)^(2n+2)·(bn + 2)/(an + b) diverge (teste do n-ésimo termo)
Páginas: 2
Enunciado:
3. A série a seguir converge ou diverge? \(\displaystyle\sum_{n=1}^{\infty}(-1)^{2n+2}\frac{bn + 2}{an + b}\). (1 p)
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Simplifique o sinal e aplique o teste do termo geral.

**Passo 1 —** O expoente é \(2(n+1)\), par: \((-1)^{2n+2}=1\). Para \(a=b=6\), fica \(a_n=(6n+2)/(6n+6)\).

**Passo 2 —** Divida por \(n\): \(a_n=(6+2/n)/(6+6/n)\to6/6=1\). A condição necessária de convergência falha porque o limite é diferente de zero.

**Verificação:** Também se pode escrever \(a_n=1-4/(6n+6)\), o que dá o mesmo limite e confirma que os termos não alternam.

Pelo teste do n-ésimo termo para divergência, a série diverge. [Nota da transcrição: em parte da resolução o expoente aparece como \(2n+1\); o do enunciado é \(2n+2\), sempre par.]

**Resposta:** A série diverge.

Palavras: teste da divergência teste do n-ésimo termo limite do termo geral diferente de zero (-1)^(2n+2) = 1 série diverge (6n+2)/(6n+6)

## c2-p3a-2-sequencia-limitada-monotona | exercicio | Questão 2: aₙ = a − b/(n² + 2) é limitada, crescente e converge para a (com a = b = 6: 4 ≤ aₙ < 6, limite 6)
Páginas: 2-3
Enunciado:
QUESTÃO 2 (3,0 pontos). Demonstre a convergência da sequência \(\left\{a_n = a - \frac{b}{n^2+2}\right\}_{n=1,2,\dots}\). a) A sequência é limitada? b) A sequência é crescente ou decrescente? (seq. monótona) c) A sequência converge ou diverge? Se converge, converge para qual número?
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Encontre cotas e determine o sinal da diferença entre dois termos sucessivos para aplicar o teorema da sequência monótona.

**Passo 1 —** Para \(n\ge1\), \(0<6/(n^2+2)\le6/3=2\). Subtraia de \(6\), invertendo a ordem: \(4\le a_n<6\). Em \(n=1\), a cota inferior é atingida.

**Passo 2 —** \(\displaystyle a_{n+1}-a_n=\frac{6((n+1)^2+2)-6(n^2+2)}{(n^2+2)((n+1)^2+2)}=\frac{12n+6}{(n^2+2)((n+1)^2+2)}>0\). A sequência é crescente.

**Passo 3 —** Pelo teorema, ela converge. Como \(6/(n^2+2)\to0\), o limite é \(6\).

**Verificação:** Para \(n=1\), a diferença pela fórmula é \(18/(3\cdot6)=1\), que bate com \(a_2-a_1=5-4\).

[Nota da transcrição: o manuscrito destaca "\(a_n\le4\)"; como \(a_1 = 4\) é o menor termo, o correto é \(4\le a_n < 6\).]

O manuscrito obtém numerador \(12n - 4\). [Nota da transcrição: \(-6n^2 - 12 + 6(n^2 + 2n + 3) = 12n + 6\). O certo é]

**Resposta:** Limitada por \(4\le a_n<6\), crescente e convergente a \(6\); o limite dos parâmetros gerais é \(a\).

Palavras: sequência monótona e limitada converge crescente limitada superiormente inferiormente a - b/(n^2+2) a_(n+1) - a_n teorema da sequência monótona limite 6

## c2-p3a-3-teste-integral | exercicio | Questão 3: convergência de Σ bn/e^(an²) pelo teste da integral (integral = 1/2, converge)
Páginas: 4
Enunciado:
QUESTÃO 3 (3,0 pontos). Estudar a convergência da série a seguir: \(\displaystyle\sum_{n=0}^{\infty}\frac{bn}{e^{an^2}}\). Sugestão: método da integral.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Compare a cauda da série com a integral de \(f(x)=6xe^{-6x^2}\).

**Passo 1 —** O termo \(n=0\) vale zero e não afeta a série. Em \([1,\infty)\), \(f\) é positiva e contínua, e \(f'(x)=6e^{-6x^2}(1-12x^2)<0\), então a hipótese de decrescimento do teste vale.

**Passo 2 —** Na integral até \(M\), ponha \(u=-6x^2\), de modo que \(du=-12x\,dx\). Assim \(\int_1^M6xe^{-6x^2}\,dx=[-\tfrac12e^{-6x^2}]_1^M=\tfrac12(e^{-6}-e^{-6M^2})\to e^{-6}/2\). A integral da prova, partindo de \(0\), vale \(1/2\).

**Passo 3 —** Que a integral seja finita garante a convergência da série, sem identificar a sua soma com a área.

**Verificação:** Derivar \(-\tfrac12e^{-6x^2}\) dá \(-\tfrac12(-12x)e^{-6x^2}=6xe^{-6x^2}\).

**Resposta:** A série converge; \(\int_0^\infty 6xe^{-6x^2}\,dx=1/2\).

Palavras: teste da integral integral imprópria n e^(-a n^2) substituição u = -6x^2 converge 1/2 série de termos positivos decrescente

## c2-p3a-4-intervalo-convergencia | exercicio | Questão 4: intervalo de convergência de Σ (−1)^(n+1)(x − a)ⁿ/(n bⁿ⁺¹) (com a = b = 6: (0, 12])
Páginas: 4-6
Enunciado:
QUESTÃO 4 (2,0 pontos). Encontre o intervalo de convergência da série de potências a seguir: \(\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}(x-a)^n}{n\,b^{n+1}}\). No intervalo de convergência faça o gráfico da função correspondente aos 3 primeiros termos da série e da função correspondente aos 4 primeiros termos da série. Utilize Maple, Wolfram Alpha ou GeoGebra.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use o teste da razão na parte interna e substitua cada extremo na série antes de concluir.

**Passo 1 —** Ponha \(q=(x-6)/6\); o termo é \((-1)^{n+1}q^n/(6n)\). Para \(q\ne0\), \(|a_{n+1}/a_n|=|q|n/(n+1)\to|q|\). A convergência é absoluta para \(0<x<12\), incluindo \(x=6\), onde todos os termos são zero.

**Passo 2 —** Em \(x=0\), \(q=-1\) e a série vira \(-\frac16\sum1/n\). Em \(x=12\), \(q=1\) e vira \(\frac16\sum(-1)^{n+1}/n\); esta converge por Leibniz, e a dos módulos diverge.

**Passo 3 —** Para comparar os gráficos das somas parciais, use \(S_3=(q-q^2/2+q^3/3)/6\) e \(S_4=S_3-q^4/24\) no intervalo obtido.

**Verificação:** As duas curvas se encontram em \(q=0\). Fora desse ponto, \(S_4-S_3=-q^4/24<0\), então a aproximação de ordem 4 fica abaixo da de ordem 3.

**Resposta:** Raio \(6\), intervalo \((0,12]\), convergência condicional no extremo \(12\).

Palavras: série de potências intervalo de convergência raio de convergência critério da razão |x - 6| < 6 extremos x = 0 harmônica diverge x = 12 harmônica alternada Leibniz convergência condicional (0, 12]
