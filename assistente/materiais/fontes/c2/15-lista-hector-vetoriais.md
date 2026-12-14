---
id: c2-lista-hector-vetoriais
titulo: Cálculo II · Lista de Hector, questão 3.2 resolvida: domínio e imagem de funções vetoriais (reta, semielipse, elipse e semirreta)
disciplina: Cálculo II
assunto: funções vetoriais, domínio, imagem, curva parametrizada, eliminação do parâmetro, reta no espaço, elipse, semirreta
origem: Anotações "Lista de Hector" de 4 páginas (Q3.3 só iniciada; a página 4 está em branco)
selo: lista resolvida, transcrição não revisada
---

## c2-lhv-3-2-a-reta | exercicio | Q3.2 (a): domínio e imagem de f(t) = (t, 4 + t, −3t), uma reta no espaço
Páginas: 1
Enunciado:
Q3.2 Determine o domínio e a imagem: (a) \(\vec f(t) = (t, 4 + t, -3t)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Verifique o domínio de cada coordenada e elimine \(t\) a partir da primeira.

**Passo 1 —** As três coordenadas são polinômios de \(t\), definidos em \(\mathbb R\). Como \(x=t\), temos \(y=4+x\) e \(z=-3x\).

**Passo 2 —** Escreva \((x,x+4,-3x)=(0,4,0)+x(1,1,-3)\). O parâmetro \(x\) é livre, então a imagem é a reta toda, não apenas a sua projeção \(y=x+4\).

**Verificação:** Em \(t=0\) aparece \((0,4,0)\); a diferença entre os pontos de \(t=1\) e \(t=0\) é \((1,1,-3)\), o vetor diretor.

**Resposta:** Domínio \(\mathbb R\) e imagem \(\{(x,x+4,-3x):x\in\mathbb R\}\).

Palavras: domínio e imagem de função vetorial reta no espaço (t, 4+t, -3t) eliminar o parâmetro y = x + 4 z = -3x vetor diretor (1,1,-3)

## c2-lhv-3-2-b-semielipse | exercicio | Q3.2 (b): domínio [−2, 2] e imagem de f(t) = (2, −√(1 − t²/4), t), meia elipse no plano x = 2
Páginas: 1-2
Enunciado:
(b) \(\vec f(t) = \left(2, -\sqrt{1 - \frac{t^2}{4}}, t\right)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Imponha a condição da raiz e conserve o sinal negativo de \(y\) ao elevar ao quadrado.

**Passo 1 —** \(1-t^2/4\ge0\) equivale a \(t^2\le4\), logo \(t\in[-2,2]\).

**Passo 2 —** Como \(z=t\), \(y=-\sqrt{1-z^2/4}\) satisfaz \(y^2+z^2/4=1\) e \(y\le0\). Reciprocamente, essas condições recuperam a expressão original para todo \(z\in[-2,2]\).

**Verificação:** Em \(t=0\), o ponto é \((2,-1,0)\). Nos extremos \(t=\pm2\), dá \((2,0,\pm2)\). O ponto \((2,1,0)\) seria acrescentado indevidamente se esquecêssemos \(y\le0\).

\(\operatorname{Im}(f) = \left\{(x,y,z)\in\mathbb R^3 : y^2 + \frac{z^2}{4} = 1,\ x = 2\right\}\). [Figura: elipse no plano yz com vértices \((\pm1)\) em y e \((\pm2)\) em z.] [Nota da transcrição: pela observação do próprio manuscrito, a imagem é só a metade com \(y\le0\): acrescente \(y\le0\) ao conjunto.]

**Resposta:** \(D=[-2,2]\), \(\operatorname{Im}=\{(2,y,z):y^2+z^2/4=1,\ y\le0\}\).

Palavras: domínio de função vetorial raiz quadrada |t| <= 2 imagem elipse y^2 + z^2/4 = 1 plano x = 2 raiz negativa y <= 0 meia elipse

## c2-lhv-3-2-c-elipse | exercicio | Q3.2 (c): imagem de f(t) = (a sen ωt, b cos ωt), a elipse x²/a² + y²/b² = 1
Páginas: 2-3
Enunciado:
(c) \(\vec f(t) = (a\operatorname{sen}\omega t, b\cos\omega t)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Elimine o ângulo pela identidade pitagórica. Primeiro faça o caso em que é possível dividir por \(a,b\) e variar \(\omega t\).

**Passo 1 —** O domínio é \(\mathbb R\). Com \(ab\omega\ne0\), \((x/a)^2+(y/b)^2=\sin^2(\omega t)+\cos^2(\omega t)=1\). Como \(\omega t\) percorre \(\mathbb R\), toda a elipse é atingida.

**Passo 2 —** Os semieixos são \(|a|\), \(|b|\). Se \(\omega=0\), sobra o ponto \((0,b)\). Se \(\omega\ne0\) e um semieixo zera, a imagem é o segmento sobre o outro eixo, incluindo a possibilidade de ambos zerarem.

**Verificação:** Os ângulos \(0,\pi/2,\pi,3\pi/2\) produzem \((0,b),(a,0),(0,-b),(-a,0)\).

**Resposta:** Domínio \(\mathbb R\). No caso não degenerado, a imagem é \(x^2/a^2+y^2/b^2=1\).

Palavras: imagem elipse a sen(wt) b cos(wt) x^2/a^2 + y^2/b^2 = 1 identidade fundamental

## c2-lhv-3-2-d-semirreta | exercicio | Q3.2 (d): imagem de f(t) = (t² + 2, t² − 2, 2t² + 4), a semirreta (x, x − 4, 2x) com x ≥ 2
Páginas: 3
Enunciado:
(d) \(\vec f(t) = (t^2 + 2, t^2 - 2, 2t^2 + 4)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Elimine \(t^2\) e mantenha a restrição \(t^2\ge0\).

**Passo 1 —** Todas as coordenadas são polinômios, então o domínio é \(\mathbb R\). Escreva \(t^2=x-2\), que exige \(x\ge2\).

**Passo 2 —** Substitua: \(y=(x-2)-2=x-4\) e \(z=2(x-2)+4=2x\). Todo \(x\ge2\) é atingido por \(t=\sqrt{x-2}\).

**Verificação:** Em \(t=0\), aparece o ponto inicial \((2,-2,4)\). Em \(t=\pm1\), aparece o mesmo ponto \((3,-1,6)\); isso confirma o sentido da semirreta e a repetição de cada ponto não inicial.

**Resposta:** Imagem \(\{(x,x-4,2x):x\ge2\}\).

Palavras: imagem semirreta t^2 + 2 eliminar t^2 = x - 2 x >= 2 (x, x-4, 2x) ponto inicial (2,-2,4)
