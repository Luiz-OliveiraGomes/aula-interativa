---
id: c2-taylor-edo-serie
titulo: Cálculo II · Atividade resolvida (b = 6): série de Taylor de sen(bx) em x₀ = π/2 até ordem 5 e solução de y' = −ay por série de potências comparada com separação de variáveis
disciplina: Cálculo II
assunto: série de Taylor, polinômio de Taylor, sen(6x), intervalo de convergência, equação diferencial ordinária, solução por série de potências, relação de recorrência, separação de variáveis, exponencial
origem: Atividade "T12" de 5 páginas (página 1 com nome e turma do aluno, omitidos)
selo: atividade resolvida, transcrição não revisada
---

Os enunciados dependem de parâmetros \(a\) e \(b\) do aluno; a resolução usa \(a = b = 6\). Os dados pessoais da primeira página foram omitidos.

## c2-ted-a-taylor-sen6x | exercicio | a) Série de Taylor de sen(bx) em x₀ = π/2 (b = 6) até ordem 5 e intervalo de convergência (−∞, ∞)
Páginas: 2-3
Enunciado:
a) Encontre a série de Taylor da função \(\operatorname{sen}(bx)\) na vizinhança de \(x_0 = \frac{\pi}{2}\), escreva explicitamente a sua expansão até ordem 5, faça os gráficos da função principal \(f(x) = \operatorname{sen}(bx)\) e suas aproximações ordem a ordem até a ordem 4. Qual é o intervalo de convergência de tal série? (1 p)
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use as derivadas de \(\sin(6x)\) no centro e a fórmula de Taylor com fatoriais.

**Passo 1 —** Pela regra da cadeia, as ordens de \(0\) a \(5\) são \(\sin(6x),6\cos(6x),-36\sin(6x),-216\cos(6x),1296\sin(6x),7776\cos(6x)\). No centro \(6x=3\pi\), os valores são \(0,-6,0,216,0,-7776\).

**Passo 2 —** Com \(h=x-\pi/2\), divida por \(1!,3!,5!\): \(P_5=-6h+216h^3/6-7776h^5/120=-6h+36h^3-324h^5/5\). Para desenhar até ordem 4, use \(P_0=0\), \(P_1=P_2=-6h\) e \(P_3=P_4=-6h+36h^3\).

**Passo 3 —** O resto de ordem \(m\) é limitado por \(6^{m+1}|h|^{m+1}/(m+1)!\), que tende a zero para todo \(h\) fixo.

**Verificação:** A identidade \(\sin(3\pi+6h)=-\sin(6h)\) confirma o sinal do termo linear e por que todos os coeficientes pares se anulam.

Os termos de ordem par (2 e 4) são zero, então \(p_2 = p_1\) e \(p_4 = p_3\): na ordem 4 não aparece um gráfico diferente. [Nota da transcrição: o manuscrito escreve "não zero", mas o sentido, confirmado pelas derivadas, é que esses termos são zero.]

**Resposta:** \(\sin(6x)=\sum_{k=0}^{\infty}\frac{(-1)^{k+1}(6h)^{2k+1}}{(2k+1)!}\) em \(\mathbb R\); \(P_5=-6h+36h^3-\frac{324}{5}h^5\).

Palavras: série de Taylor sen(6x) em torno de pi/2 derivadas sucessivas termos ímpares polinômio de Taylor de ordem 5 -6(x-pi/2) + 36(x-pi/2)^3 raio de convergência infinito intervalo (-infinito, infinito)

## c2-ted-b-edo-serie-potencias | exercicio | b) y' = −ay, y(0) = b (a = b = 6) por série de potências e por separação de variáveis: y = 6e^(−6x)
Páginas: 3-5
Enunciado:
b) Seja a equação diferencial ordinária \(y'(x) = -ay(x)\) de primeira ordem com condição inicial \(y(0) = b\). Proponha a solução mais geral da forma \(y(x) = \sum_{n=0}^{\infty}b_nx^n\) e encontre a forma explícita de tal solução para \(y(x)\). Resolva a mesma EDO por integração simples e compare as suas respostas.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Faça as potências de \(x\) coincidirem para achar uma recorrência; depois compare com separação de variáveis.

**Passo 1 —** Escreva \(y=\sum_{n\ge0}b_nx^n\), com \(b_0=y(0)=6\). Derive termo a termo: \(y'=\sum_{n\ge1}nb_nx^{n-1}\). Com \(k=n-1\), fica \(\sum_{k\ge0}(k+1)b_{k+1}x^k\).

**Passo 2 —** Comparando com \(-6y\), \((k+1)b_{k+1}=-6b_k\). Logo \(b_1=-36\), \(b_2=(-6/2)(-36)=108\), \(b_3=(-6/3)(108)=-216\), e \(b_n=6(-6)^n/n!\) porque os divisores são \(1,2,\dots,n\).

**Passo 3 —** Reconheça \(6\sum(-6x)^n/n!=6e^{-6x}\), convergente em todo \(x\). Por separação, \(dy/y=-6\,dx\) dá \(\ln|y|=-6x+C\). A condição inicial positiva seleciona \(y(0)e^{-6x}=6e^{-6x}\).

**Verificação:** \(y'(x)=6(-6)e^{-6x}=-6y(x)\) e \(y(0)=6e^0=6\). Sem deslocar o índice após a derivada, os coeficientes comparariam potências diferentes.

**Resposta:** Os dois métodos dão \(y=6e^{-6x}\), ou \(y=be^{-ax}\) na formulação geral.

Palavras: equação diferencial por série de potências y' = -a y relação de recorrência b_(k+1) = -6 b_k/(k+1) coeficientes (-6)^n/n! série da exponencial e^(-6x) separação de variáveis condição inicial y(0) = 6
