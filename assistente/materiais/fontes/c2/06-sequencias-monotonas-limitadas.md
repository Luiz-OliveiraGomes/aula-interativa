---
id: c2-sequencias-monotonas
titulo: Cálculo II · Função maior inteiro, sequências monótonas e limitadas (exercícios 1.5 e 1.6)
disciplina: Cálculo II
assunto: função maior inteiro, parte inteira, sequências monótonas, crescente, decrescente, não crescente, não decrescente, sequência limitada superiormente, a_(n+1) - a_n
origem: Anotações "Exercicios OK" de 3 páginas
selo: exercícios resolvidos, transcrição não revisada
---

## c2-smo-maior-inteiro-monotonas | explicacao | Função maior inteiro [x] e definições de sequência crescente, decrescente, não crescente e não decrescente
Páginas: 1
Resolução:
Função maior inteiro: se \(x\in\mathbb R\), \([\![x]\!]\) é o maior inteiro menor ou igual a \(x\). Exemplos: \([\![0{,}1]\!] = 0\), \([\![0{,}999]\!] = 0\), \([\![0]\!] = 0\), \([\![1]\!] = 1\), \([\![1{,}2]\!] = 1\).
Sequências monótonas (para todo \(n\)):
- crescente: \(a_{n+1} > a_n \iff a_{n+1} - a_n > 0\);
- decrescente: \(a_{n+1} < a_n \iff a_{n+1} - a_n < 0\);
- não crescente: \(a_{n+1} \le a_n \iff a_{n+1} - a_n \le 0\);
- não decrescente: \(a_{n+1} \ge a_n \iff a_{n+1} - a_n \ge 0\).

**Complemento (passo a passo)**

**Exemplo resolvido.** Para \(a_n=\lfloor n/2\rfloor\) com \(n=1,2,\dots\), os primeiros termos são \(0,1,1,2,2\). Para \(n=2k\) e \(n=2k+1\), o piso vale \(k\); por isso \(a_{n+1}-a_n\) é \(0\) nos índices pares e \(1\) nos ímpares. A sequência é não decrescente e não é estritamente crescente.

Palavras: função maior inteiro parte inteira piso floor sequência monótona crescente decrescente não crescente não decrescente a_(n+1) - a_n > 0

## c2-smo-n-menos-4-sobre-n-mais-1 | exercicio | Monotonia de aₙ = (n − 4)/(n + 1): aₙ₊₁ − aₙ = 5/((n + 2)(n + 1)) > 0 (crescente)
Páginas: 1
Enunciado:
Estude a monotonia de \(\left\{a_n = \frac{n-4}{n+1}\right\}_{n=1}^{\infty}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Calcule \(a_{n+1}-a_n\) com denominador comum para justificar a monotonia.

**Passo 1 —** \(\displaystyle a_{n+1}-a_n=\frac{n-3}{n+2}-\frac{n-4}{n+1}=\frac{(n-3)(n+1)-(n-4)(n+2)}{(n+2)(n+1)}\).

**Passo 2 —** Os produtos dão \(n^2-2n-3\) e \(n^2-2n-8\). A diferença é \(5\), e o denominador é positivo para \(n\ge1\).

**Verificação:** Reescrevendo \(a_n=1-5/(n+1)\), o termo subtraído diminui com \(n\); isso confirma o sentido da monotonia.

[Nota da transcrição: o exemplo aparece sob o título "sequências não monótonas", mas a conta mostra que \(a_{n+1} - a_n > 0\) para todo \(n\ge1\): a sequência é crescente, portanto monótona. Ela converge para 1.]

**Resposta:** \(a_n\) é estritamente crescente.

Palavras: monotonia de sequência (n-4)/(n+1) diferença a_(n+1) - a_n 5/((n+2)(n+1)) crescente

## c2-smo-1-5-crescentes | exercicio | Exercício 1.5: mostre que aₙ = n² + 1 e aₙ = n³ − n² são crescentes
Páginas: 1-2
Enunciado:
Exercício 1.5. Mostre quais das sequências \((a_n)_n\) a seguir são crescentes se seus termos gerais são: 1. \(a_n = n^2 + 1\); 2. \(a_n = n^3 - n^2\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Em cada sequência, prove que o termo seguinte excede o atual em todo \(n\ge1\).

**Passo 1 —** Para \(n^2+1\), a diferença é \((n+1)^2+1-(n^2+1)=2n+1>0\).

**Passo 2 —** Para \(g(n)=n^3-n^2=n^2(n-1)\), \(g(n+1)-g(n)=n(n+1)^2-n^2(n-1)=n[(n+1)^2-n(n-1)]=n(3n+1)>0\).

**Verificação:** Em \(n=1\), as diferenças valem \(3\) e \(4\), respectivamente. Se o índice começar em \(0\), a segunda sequência repete o zero no primeiro par e é apenas não decrescente nesse índice.

**Resposta:** As duas são estritamente crescentes para \(n\ge1\).

Palavras: sequência crescente n^2 + 1 n^3 - n^2 diferença de termos consecutivos 2n + 1 3n^2 + n exercício 1.5

## c2-smo-1-6-limitadas | exercicio | Exercício 1.6: mostre que aₙ = 1000 − √n e aₙ = (n² + 2)/(n² + 1) são limitadas superiormente
Páginas: 2-3
Enunciado:
Exercício 1.6. Mostre que as sequências \((a_n)_n\) são limitadas superiormente se seus termos gerais são: 1. \(a_n = 1000 - \sqrt n\); 3. \(a_n = \frac{n^2+2}{n^2+1}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Para cada expressão, separe uma constante que sirva de teto e estime o termo variável.

**Passo 1 —** Para \(n\ge1\), \(\sqrt n\ge1\); portanto \(1000-\sqrt n\le999\), com igualdade em \(n=1\). \(1000\) também é uma cota superior, menos precisa.

**Passo 2 —** \((n^2+2)/(n^2+1)=1+1/(n^2+1)\). Como \(n^2+1\ge2\), \(a_n\le1+1/2=3/2\), também atingido no primeiro termo. Se \(n=0\) fizer parte do domínio, os tetos passam a \(1000\) e \(2\).

**Verificação:** Em \(n=2\), os valores são \(1000-\sqrt2<999\) e \(6/5<3/2\); o termo variável de ambas diminui conforme o denominador ou a raiz cresce.

**Resposta:** Ambas são limitadas superiormente; para \(n\ge1\), os maiores valores são \(999\) e \(3/2\).

Palavras: sequência limitada superiormente cota superior 1000 - raiz de n 999 (n^2+2)/(n^2+1) 3/2 sequência decrescente primeiro termo é o máximo exercício 1.6
