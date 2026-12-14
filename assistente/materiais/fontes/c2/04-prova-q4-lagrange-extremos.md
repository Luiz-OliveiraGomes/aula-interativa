---
id: c2-prova-q4-lagrange
titulo: Cálculo II · Prova, questão 4 (parâmetros a = b = 6): dois cercados com lado comum por multiplicadores de Lagrange e extremos de y² − 2ax² − 2ay³
disciplina: Cálculo II
assunto: otimização com restrição, multiplicadores de Lagrange, área máxima, cercados, pontos críticos, teste da segunda derivada, ponto de sela, máximo local
origem: Anotações "Notes" de 5 páginas (página 1 com dados do aluno, omitidos; página 5 em branco)
selo: prova resolvida, transcrição não revisada
---

Os enunciados dependem dos parâmetros \(a\) e \(b\) do aluno; a resolução usa \(a = b = 6\). Os dados pessoais da folha de rosto foram omitidos.

## c2-pq4-cercados-lagrange | exercicio | Questão 4 A: dois cercados retangulares idênticos com lado comum e b metros de cerca, área máxima (Lagrange)
Páginas: 2-3
Enunciado:
QUESTÃO 4 (2,0 pontos). A) Um fazendeiro pretende construir dois cercados retangulares idênticos com \(b\) metros de cerca; considerando que os cercados tenham um lado em comum, quais são as dimensões que devem ter para que a área cercada seja máxima? Qual é a área máxima?
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Maximize a área pelo método de Lagrange porque as dimensões dividem um orçamento fixo de cerca.

**Passo 1 —** Se cada retângulo mede \(x\) por \(y\), a área total é \(A=2xy\). O contorno tem quatro trechos de comprimento \(x\) e dois de comprimento \(y\); a divisória adiciona mais um \(y\). A restrição é \(4x+3y=b\).

**Passo 2 —** Em um máximo interno, \((2y,2x)=\lambda(4,3)\), logo \(\lambda=y/2=2x/3\), ou \(3y=4x\). Na restrição, \(4x+4x=b\), então \(x=b/8\) e \(y=b/6\).

**Passo 3 —** O segmento viável fechado vai de \((0,b/3)\) a \((b/4,0)\). Nas pontas a área é zero. O único ponto crítico interior tem \(A=2(b/8)(b/6)=b^2/24>0\), logo é o máximo global.

**Verificação:** Para \(b=6\), \(4(0{,}75)+3(1)=6\) e há \(2\cdot0{,}75\cdot1=1{,}5\,\mathrm{m}^2\). Contar a divisória duas vezes quebraria a restrição correta.

**Resposta:** Cada cercado mede \(0{,}75\,\mathrm m\times1\,\mathrm m\), com área total máxima \(1{,}5\,\mathrm{m}^2\).

Palavras: multiplicadores de Lagrange otimização com restrição cercados retangulares lado em comum cerca 4x + 3y = b área máxima 2xy gradiente de f = lambda gradiente de g

## c2-pq4-extremos-y2-2ax2-2ay3 | exercicio | Questão 4 B: extremos de f(x, y) = y² − 2ax² − 2ay³ (sela em (0, 0), máximo local em (0, 1/18))
Páginas: 3-4
Enunciado:
B) Estude os extremos da seguinte função \(f(x,y) = y^2 - 2ax^2 - 2ay^3\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Encontre todos os pontos críticos e faça o teste das segundas derivadas.

**Passo 1 —** Para \(a=6\), \(f=y^2-12x^2-12y^3\), com \(f_x=-24x\) e \(f_y=2y(1-18y)\). Zerar as duas dá \(x=0\) e \(y=0\) ou \(y=1/18\).

**Passo 2 —** \(f_{xx}=-24\), \(f_{xy}=0\), \(f_{yy}=2-72y\). Em \(y=0\), \(\Delta=(-24)2-0^2=-48<0\). Em \(y=1/18\), \(\Delta=(-24)(2-4)=48>0\); como \(f_{xx}<0\), o segundo ponto é máximo local.

**Verificação:** Na origem, \(f(x,0)=-12x^2<0\) para \(x\ne0\), mas \(f(0,y)=y^2(1-12y)>0\) para \(0<|y|<1/12\). Assim há valores dos dois lados de \(f(0,0)=0\).

[Nota da transcrição: num trecho o manuscrito escreve o ponto como \(\left(0,\frac{1}{12}\right)\); o ponto crítico é \(\left(0,\frac{1}{18}\right)\).]

**Resposta:** Sela em \((0,0)\), máximo local em \((0,1/18)\) e nenhum mínimo local.

Palavras: extremos de função de duas variáveis pontos críticos ponto de sela máximo local teste da segunda derivada determinante hessiano y^2 - 12x^2 - 12y^3 (0, 1/18)
