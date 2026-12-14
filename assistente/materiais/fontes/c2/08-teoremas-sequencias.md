---
id: c2-teoremas-sequencias
titulo: Cálculo II · Teoremas para limites de sequências: confronto, função contínua (ⁿ√(4n) → 1, (1 + 1/n)^(dn) → e^d) e sequência monótona e limitada
disciplina: Cálculo II
assunto: teorema do confronto, teorema do sanduíche, teorema da função contínua, limite de sequência, logaritmo, L'Hôpital, raiz n-ésima, limite exponencial fundamental, sequência monótona e limitada
origem: Anotações "Sequencias" de 4 páginas
selo: anotações de aula, transcrição não revisada
---

## c2-tsq-confronto | exercicio | Teorema do confronto: lim cos(n + 4)/(n² + 3) = 0
Páginas: 1
Enunciado:
Use o teorema do confronto para calcular \(\lim_{n\to\infty}\frac{\cos(n+4)}{n^2+3}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Enquadre o cosseno entre \(-1\) e \(1\) e faça as cotas tenderem ao mesmo valor.

**Passo 1 —** Como \(n^2+3>0\), \(-1/(n^2+3)\le\cos(n+4)/(n^2+3)\le1/(n^2+3)\).

**Passo 2 —** As duas cotas convergem a zero, pois \(n^2+3\to\infty\). O teorema do confronto dá o limite mesmo que \(\cos(n+4)\) oscile.

**Verificação:** A estimativa em módulo \(|a_n|\le1/(n^2+3)\le1/n^2\) mostra diretamente que o erro pode ser tornado arbitrariamente pequeno.

**Resposta:** O limite é \(0\).

Palavras: teorema do confronto teorema do sanduíche cos(n+4)/(n^2+3) limitar cosseno entre -1 e 1 limite zero

## c2-tsq-funcao-continua-raiz | exercicio | Teorema da função contínua: lim ⁿ√(4n) = 1 (usando ln e L'Hôpital)
Páginas: 2-3
Enunciado:
Calcule \(\lim_{n\to\infty}\sqrt[n]{4n}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Transforme a raiz em exponencial e trate o limite do expoente.

**Passo 1 —** Para \(n\ge1\), \(\sqrt[n]{4n}=\exp(\ln(4n)/n)\). Considere a função correspondente em \(x>0\).

**Passo 2 —** No quociente \(\ln(4x)/x\), numerador e denominador vão a \(+\infty\). Pelo teorema de L’Hôpital, \(\lim_{x\to\infty}\ln(4x)/x=\lim_{x\to\infty}(1/x)/1=0\). Isso implica o mesmo limite ao restringir a \(x=n\).

**Passo 3 —** A exponencial é contínua, então \(\exp(\ln(4n)/n)\to e^0\).

**Verificação:** Separe o expoente em \(\ln4/n+\ln n/n\): as duas parcelas tendem a zero. O limite da raiz aproxima \(1\) por valores maiores, pois \(4n>1\).

O manuscrito anota: "independentemente do que tiver dentro da raiz, ela sempre irá convergir para 1". [Nota da transcrição: isso vale quando o radicando cresce como uma potência de \(n\) (por exemplo \(\sqrt[n]{n}\), \(\sqrt[n]{4n}\), \(\sqrt[n]{n^2+1}\)), mas não em geral: \(\sqrt[n]{2^n} = 2\).]

**Resposta:** \(\lim_{n\to\infty}\sqrt[n]{4n}=1\).

Palavras: teorema da função contínua raiz n-ésima de 4n limite 1 ln(b_n) L'Hôpital e^(a_n) e^0 = 1

## c2-tsq-limite-e-d | exercicio | Teorema da função contínua: lim (1 + 1/n)^(dn) = e^d
Páginas: 3
Enunciado:
Calcule \(\lim_{n\to\infty}\left(1 + \frac1n\right)^{dn}\), com \(d\) constante.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Reconheça a sequência que define \(e\) e aplique a continuidade da potência fixa.

**Passo 1 —** Como \(1+1/n>0\), \((1+1/n)^{dn}=[(1+1/n)^n]^d\) para \(d\) real fixo.

**Passo 2 —** A base entre colchetes converge a \(e>0\), e \(u\mapsto u^d\) é contínua em \(u>0\). Logo o limite é \(e^d\).

**Verificação:** Para \(d=0\), a sequência é identicamente \(1\). Para \(d=-1\), ela é o recíproco da sequência que define \(e\), tendendo a \(1/e\).

**Resposta:** \(\lim_{n\to\infty}(1+1/n)^{dn}=e^d\).

Palavras: limite fundamental (1 + 1/n)^n = e (1 + 1/n)^(dn) e^d teorema da função contínua logaritmo L'Hôpital 0/0

## c2-tsq-monotona-limitada | explicacao | Teorema: toda sequência monótona e limitada é convergente (exemplo da sequência geométrica)
Páginas: 4
Resolução:
Teorema: se \(\{a_n\}\) é monótona (crescente, decrescente, não crescente ou não decrescente) e limitada (\(A\le a_n\le B\), \(A, B\in\mathbb R\)), então \(\{a_n\}_{n\in\mathbb N}\) é convergente.
O manuscrito propõe o exemplo: \(\{b_n = ar^{n-1}\}_{n\in\mathbb N}\), sequência geométrica; prove que \(\{b_n\}\) é convergente (a resolução não está no manuscrito).
Complemento: com \(a > 0\) e \(0 < r < 1\), \(b_{n+1} - b_n = ar^{n-1}(r - 1) < 0\), então a sequência é decrescente, e \(0 < b_n\le a\), então é limitada. Pelo teorema, converge (para 0). Com \(r = 1\) é constante; com \(-1 < r < 0\) não é monótona, mas \(|b_n| = |a||r|^{n-1}\to0\).
Palavras: teorema da sequência monótona e limitada convergente crescente decrescente limitada sequência geométrica a r^(n-1) 0 < r < 1
