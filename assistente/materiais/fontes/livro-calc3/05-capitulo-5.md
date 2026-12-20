---
id: livro-c3-cap5
titulo: Cálculo II · Livro de Cálculo III (Villanueva e Carrion), capítulo 5: integrais múltiplas, exercícios resolvidos
disciplina: Cálculo II
assunto: integrais duplas e triplas, somas de Riemann, inversão da ordem, mudança de variáveis, coordenadas polares, cilíndricas e esféricas, áreas, volumes, massa, centro de massa e momento de inércia
origem: Exercícios propostos 5.1 a 5.60 do capítulo 5 do livro Cálculo III: Funções de Várias Variáveis (Villanueva e Carrion, UFRN, 2024), pp. 263-272, com o gabarito das pp. 458-463. Resoluções escritas passo a passo pelo Claude Code em 20/12/2026 e conferidas numericamente; onde o gabarito impresso difere, o item avisa.
selo: resolução passo a passo baseada no gabarito do livro, não revisada pelo professor
---

Resoluções reescritas com palavras próprias a partir do gabarito do livro. Quando o resultado calculado aqui difere do gabarito impresso, o item traz a marca "Atenção ao gabarito do livro".

## lv-c5-metodos | explicacao | Capítulo 5 do livro: roteiro para integrais múltiplas
Páginas: livro, cap. 5 (pp. 179-262)
Enunciado:
Como montar e calcular uma integral dupla ou tripla, e como escolher o sistema de coordenadas?
Resolução:
**Montagem.**
1. Desenhe a região. Decida qual variável fica por fora (limites constantes) e qual fica por dentro (limites dependem da de fora).
2. Integral dupla: \(\iint_D f\,dA=\int_a^b\int_{g_1(x)}^{g_2(x)}f\,dy\,dx\). Trocar a ordem exige reescrever a região por inteiro.
3. Se a região é um retângulo e \(f=g(x)h(y)\), a integral vira o produto de duas integrais simples.
4. Simetria poupa conta: integrando ímpar em x numa região simétrica em x dá zero.

**Coordenadas.**
- Polares: \(x=r\cos\theta,\ y=r\operatorname{sen}\theta,\ dA=r\,dr\,d\theta\). Use com círculos, setores, cardioides e rosáceas.
- Cilíndricas: \(dV=r\,dr\,d\theta\,dz\). Use com cilindros, cones e paraboloides.
- Esféricas: \(x=\rho\operatorname{sen}\varphi\cos\theta,\ y=\rho\operatorname{sen}\varphi\operatorname{sen}\theta,\ z=\rho\cos\varphi\), \(dV=\rho^2\operatorname{sen}\varphi\,d\rho\,d\varphi\,d\theta\). Neste livro o ângulo polar costuma ser chamado \(\theta\) e o azimutal \(\phi\), então confira a convenção do enunciado.
- Mudança geral \((x,y)=T(u,v)\): \(dx\,dy=\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|du\,dv\). Escolha \(u,v\) que transformem a fronteira em retas.

**Aplicações.** Área \(=\iint dA\); volume \(=\iint f\,dA\) ou \(\iiint dV\); massa \(=\iint\rho\,dA\) ou \(\iiint\rho\,dV\); centro de massa \(\bar x=\frac1M\iiint x\rho\,dV\); momento de inércia em torno de um eixo \(=\iiint d^2\rho\,dV\), com \(d\) a distância ao eixo.
Palavras: roteiro integrais múltiplas integral dupla tripla coordenadas polares cilíndricas esféricas jacobiano massa centro de massa momento de inércia capítulo 5 livro

## lv-c5-ex5-1 | exercicio | Exercício 5.1: seis somas
Páginas: livro, p. 263 (gabarito p. 458)
Enunciado:
Calcule: (1) \(1+2+\dots+100\); (2) \(2+4+\dots+200\); (3) \(\sum_{i=1}^{20}(2i+3)\); (4) \(\sum_{i=1}^{15}i^2\); (5) \(\sum_{i=1}^{10}\sum_{j=1}^{6}(ij+j^2)\); (6) \(\sum_{i=1}^{10}\sum_{j=1}^{10}\dfrac{-i}{j(j+1)}\).
Resolução:
**Estratégia:** use \(\sum i=\frac{n(n+1)}2\), \(\sum i^2=\frac{n(n+1)(2n+1)}6\) e, no item 6, a soma telescópica.

**Passo 1.** \(\frac{100\cdot101}2=5050\).
**Passo 2.** \(2(1+\dots+100)=10100\).
**Passo 3.** \(2\cdot\frac{20\cdot21}2+3\cdot20=420+60=480\).
**Passo 4.** \(\frac{15\cdot16\cdot31}6=1240\).
**Passo 5.** Separe: \(\sum_i i\cdot\sum_j j+10\sum_j j^2=55\cdot21+10\cdot91=1155+910=2065\).
**Passo 6.** (Leitura do termo como \(-i/[j(j+1)]\), pois a fração se perdeu no gabarito impresso.) Separe os índices: \(-\sum_i i\cdot\sum_j\frac1{j(j+1)}\). Como \(\frac1{j(j+1)}=\frac1j-\frac1{j+1}\), a soma em j é \(1-\frac1{11}=\frac{10}{11}\). Resultado: \(-55\cdot\frac{10}{11}=-50\).

**Resposta:** 5050; 10100; 480; 1240; 2065; −50.
Palavras: exercício 5.1 somas somatório série telescópica soma de quadrados

## lv-c5-ex5-2-3 | exercicio | Exercícios 5.2 e 5.3: volume por soma de Riemann
Páginas: livro, p. 263 (gabarito p. 458)
Enunciado:
5.2: volume sob \(f(x,y)=2-x\) em \([0,2]\times[0,3]\) usando soma de Riemann. 5.3: \(\int_2^4\int_0^4 f\,dx\,dy\) por soma de Riemann para (1) \(f=x+2y\); (2) \(f=xy+3y\).
Resolução:
**Estratégia:** divida cada lado em n partes, some \(f\) no ponto escolhido vezes a área \(\Delta A\) de cada célula e faça \(n\to\infty\). O valor também confere com a integral iterada.

**Passo 1 (5.2).** Tome \(\Delta x=\frac2n\), \(\Delta y=\frac3n\) e o ponto da direita \(x_i=\frac{2i}n\). A soma não depende de j: \(\sum_{i,j}\bigl(2-\tfrac{2i}n\bigr)\tfrac2n\tfrac3n\) \(=3\cdot\frac2n\sum_{i=1}^{n}\bigl(2-\tfrac{2i}n\bigr)=\frac6n\bigl(2n-(n+1)\bigr)=\frac{6(n-1)}n\to6\). Confira: \(\int_0^2(2-x)dx=2\) e \(2\cdot3=6\).

**Passo 2 (5.3.1).** O domínio é \(x\in[0,4]\), \(y\in[2,4]\). Como \(f\) é soma, \(\iint(x+2y)=\int_0^4x\,dx\cdot2+4\int_2^4 2y\,dy=8\cdot2+4\cdot12=64\). (Na soma de Riemann, os termos em x e em y se separam do mesmo modo.)

**Passo 3 (5.3.2).** \(\iint xy=\int_0^4x\,dx\int_2^4y\,dy=8\cdot6=48\); \(\iint3y=3\cdot4\int_2^4y\,dy=12\cdot6=72\). Total 120.

**Resposta:** 5.2) 6; 5.3) 64 e 120.
Palavras: exercício 5.2 exercício 5.3 soma de Riemann volume retângulo integral dupla definição limite
