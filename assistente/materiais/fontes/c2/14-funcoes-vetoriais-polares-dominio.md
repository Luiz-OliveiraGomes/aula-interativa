---
id: c2-vetoriais-polares-dominio
titulo: Cálculo II · Exercícios resolvidos de funções vetoriais (imagem, derivada, vetor tangente, reta tangente, comprimento de arco, vetor normal), coordenadas polares e domínio, imagem e curvas de nível de funções de duas variáveis
disciplina: Cálculo II
assunto: funções vetoriais, curva parametrizada, derivada de função vetorial, vetor tangente unitário, reta tangente, comprimento de arco, vetor normal, hélice, coordenadas polares, rosácea, domínio, imagem, curvas de nível
origem: Anotações "Notes_260311" de 19 páginas (as páginas 18 e 19 estão em branco)
selo: anotações resolvidas, transcrição não revisada
---

## c2-vpd-imagem-curvas | exercicio | Imagem de curvas: (5cos t, 5sen t), (3sen t, 2cos t), (cos t, cos²t) e (cosh t, 2senh t, 2)
Páginas: 1-2
Enunciado:
Esboce e descreva a imagem das funções vetoriais: \(r(t) = (5\cos t, 5\operatorname{sen}t)\); A) \(\vec r(t) = (3\operatorname{sen}t, 2\cos t)\); B) \(\vec r(t) = (\cos t, \cos^2t)\); C) \(\vec r(t) = (\cosh t, 2\operatorname{senh}t, 2)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Elimine \(t\) usando as relações entre componentes e conserve as restrições que o parâmetro impõe.

**Passo 1 —** Na primeira curva, \(x/5=\cos t\), \(y/5=\sin t\). Somando quadrados, \(x^2+y^2=25\). Na A, \(x/3=\sin t\), \(y/2=\cos t\), então \(x^2/9+y^2/4=1\). Uma volta em \(t\) percorre todas as duas curvas.

**Passo 2 —** Na B, \(x=\cos t\in[-1,1]\) e \(y=(\cos t)^2=x^2\); toda abscissa desse intervalo é atingida.

**Passo 3 —** Na C, use \(\cosh^2t-\sinh^2t=1\): \(x^2-y^2/4=1\), com \(z=2\) e \(x\ge1\). Como \(\sinh t\) percorre \(\mathbb R\), todo o ramo direito aparece.

**Verificação:** Em \(t=0\) e \(t=\pi/2\), as duas primeiras passam por vértices dos eixos. Na última, \(t=0\) dá \((1,0,2)\), e o ponto \((-1,0,2)\) jamais aparece, embora satisfaça a equação cartesiana.

- C) \(x = \cosh t\), \(y = 2\operatorname{senh}t\), \(z = 2\). Com \(\cosh^2t - \operatorname{senh}^2t = 1\): \(\frac{x^2}{1^2} - \frac{y^2}{4} = 1\). \(\operatorname{Im}(\vec r) = \left\{(x,y,z)\in\mathbb R^3 : x^2 - \frac{y^2}{4} = 1,\ z = 2\right\}\), hipérbole no plano \(z = 2\). [Nota da transcrição: o manuscrito desenha os dois ramos; como \(\cosh t\ge1\), a curva é só o ramo com \(x\ge1\).]

**Resposta:** Circunferência \(x^2+y^2=25\); elipse \(x^2/9+y^2/4=1\); arco \(y=x^2,\ |x|\le1\); ramo \(x^2-y^2/4=1,\ x\ge1,\ z=2\).

Palavras: imagem de função vetorial curva parametrizada circunferência x^2+y^2=25 elipse x^2/9 + y^2/4 = 1 parábola y = x^2 cosh senh hipérbole x^2 - y^2/4 = 1 plano z = 2

## c2-vpd-derivadas-vetoriais | exercicio | Derivadas de funções vetoriais (exercícios 9 a 14)
Páginas: 3-4
Enunciado:
Calcule \(r'(t)\): 9. \(r(t) = (t\operatorname{sen}t, t^2, t\cos2t)\); 10. \(r(t) = \left(\operatorname{tg}t, \sec t, \frac{1}{t^2}\right)\); 11. \(r(t) = \hat i - \hat j + e^{4t}\hat k\); 12. \(r(t) = \frac{1}{1+t}\hat i + \frac{t}{1+t}\hat j + \frac{t^2}{1+t}\hat k\); 13. \(r(t) = e^{t^2}\hat i - \hat j + \ln(1+3t)\hat k\); 14. \(r(t) = at\cos(3t)\hat i + b\operatorname{sen}^3t\,\hat j + c\cos^3t\,\hat k\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Trate cada coordenada como função escalar de \(t\), usando a regra correspondente à sua expressão.

**Passo 1 —** Nos itens 9 e 14, use produto e cadeia: \((t\sin t)'=\sin t+t\cos t\), \((t\cos(2t))'=\cos(2t)-2t\sin(2t)\) e \((t\cos(3t))'=\cos(3t)-3t\sin(3t)\). As potências dão \((\sin^3t)'=3\sin^2t\cos t\) e \((\cos^3t)'=-3\cos^2t\sin t\).

**Passo 2 —** Nos itens 10, 11 e 13, use \((t^{-2})'=-2t^{-3}\), \((e^{4t})'=4e^{4t}\), \((e^{t^2})'=2te^{t^2}\), \((\ln(1+3t))'=3/(1+3t)\); coordenadas constantes têm derivada zero.

**Passo 3 —** No 12, o denominador comum é \((1+t)^2\). Os numeradores pelo quociente são \(0(1+t)-1=-1\), \(1(1+t)-t=1\) e \(2t(1+t)-t^2=2t+t^2\).

**Verificação:** Em \(t=0\), o vetor do item 14 tem derivada \((a,0,0)\), compatível com \(\cos(3t)\) perto de \(1\) e o seno perto de \(0\). No item 12, a soma das duas primeiras componentes originais é \(1\), então suas derivadas devem se cancelar.

14. \((t\cos3t)' = -3t\operatorname{sen}(3t) + \cos(3t)\); \((\operatorname{sen}^3t)' = 3\operatorname{sen}^2t\cos t\); \((\cos^3t)' = 3\cos^2t\cdot(-\operatorname{sen}t) = -3\cos^2t\operatorname{sen}t\). [Nota da transcrição: o manuscrito escreve \(3\cos^3t\operatorname{sen}t\); o correto é \(-3\cos^2t\operatorname{sen}t\).] Então \(r'(t) = \left(a(\cos3t - 3t\operatorname{sen}3t),\ 3b\operatorname{sen}^2t\cos t,\ -3c\cos^2t\operatorname{sen}t\right)\).

**Resposta:** 9: \((\sin t+t\cos t,2t,\cos(2t)-2t\sin(2t))\). 10: \((\sec^2t,\sec t\tan t,-2/t^3)\). 11: \((0,0,4e^{4t})\). 12: \((-1,1,2t+t^2)/(1+t)^2\). 13: \((2te^{t^2},0,3/(1+3t))\). 14: \((a(\cos(3t)-3t\sin(3t)),3b\sin^2t\cos t,-3c\cos^2t\sin t)\).

Palavras: derivada de função vetorial componente a componente regra do produto regra do quociente regra da cadeia t sen t tg t sec t e^(t^2) ln(1+3t) sen^3 t cos^3 t

## c2-vpd-17-tangente-unitario | exercicio | Ex. 17: vetor tangente unitário de r(t) = (te^(−t), 2 arctg t, 2e^t) em t = 0: (1/3, 2/3, 2/3)
Páginas: 4
Enunciado:
17. Encontre o vetor tangente unitário \(T(t)\) de \(r(t) = (te^{-t}, 2\operatorname{arctg}t, 2e^t)\) no ponto \(t = 0\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — A derivada fornece a direção tangente; divida pela velocidade escalar para obter norma \(1\).

**Passo 1 —** Pelo produto, \((te^{-t})'=e^{-t}-te^{-t}\). As outras derivadas são \(2/(1+t^2)\) e \(2e^t\).

**Passo 2 —** Em \(t=0\), \(r'(0)=(1,2,2)\), com norma \(\sqrt{1+4+4}=3\). Divida as componentes por \(3\).

**Verificação:** \(\|T(0)\|^2=1/9+4/9+4/9=1\), e o vetor tem o mesmo sentido de \(r'(0)\).

**Resposta:** \(T(0)=(1/3,2/3,2/3)\).

Palavras: vetor tangente unitário T = r'/|r'| t e^(-t) arctg derivada 2/(1+t^2) t = 0 (1/3, 2/3, 2/3)

## c2-vpd-23-24-reta-tangente | exercicio | Ex. 23 e 24: equações paramétricas da reta tangente a curvas no espaço
Páginas: 4-5
Enunciado:
Determine as equações paramétricas para a reta tangente à curva dada pelas equações paramétricas, no ponto especificado. 23. \(x = 1 + 2\sqrt t\), \(y = t^3 - t\), \(z = t^3 + t\); \((3, 0, 2)\). 24. \(x = e^t\), \(y = te^t\), \(z = te^{t^2}\); \((1, 0, 0)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Encontre o parâmetro do ponto e use a velocidade como vetor diretor da reta.

**Passo 1 —** No 23, \(3=1+2\sqrt t\) dá \(t=1\), e \(r(1)=(3,0,2)\). Derive: \(r'=(1/\sqrt t,3t^2-1,3t^2+1)\), logo \(r'(1)=(1,2,4)\).

**Passo 2 —** No 24, \(1=e^t\) dá \(t=0\). Pela regra do produto, \(r'=(e^t,(1+t)e^t,(1+2t^2)e^{t^2})\), logo \(r'(0)=(1,1,1)\).

**Passo 3 —** Para cada reta, use \(P+s\,r'(t_0)\) com parâmetro \(s\) livre.

**Verificação:** Em \(s=0\), as retas passam pelos pontos dados. Para o item 23, as razões \(dy/dx=2\) e \(dz/dx=4\) da curva no ponto batem com as da reta.

**Resposta:** 23: \((3+s,2s,2+4s)\). 24: \((1+s,s,s)\), \(s\in\mathbb R\).

Palavras: reta tangente equações paramétricas vetor diretor r'(t) achar t do ponto (3,0,2) (1,2,4) x = 3 + s y = 2s z = 2 + 4s (1,0,0) (1,1,1)

## c2-vpd-comprimento-arco | exercicio | Comprimento de arco de r(t) = (2, −6sen 2t, 6cos 2t), 0 ≤ t ≤ 2π: 24π
Páginas: 6
Enunciado:
Exemplo 1: Determine o comprimento de arco da curva \(\vec r(t) = (2, -6\operatorname{sen}(2t), 6\cos(2t))\), \(0\le t\le2\pi\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Integre o módulo da velocidade porque o comprimento conta todo o trajeto percorrido.

**Passo 1 —** Pela cadeia, \(r'(t)=(0,-12\cos(2t),-12\sin(2t))\). O módulo é \(\sqrt{144(\cos^2(2t)+\sin^2(2t))}=12\).

**Passo 2 —** Integre de \(0\) a \(2\pi\): \(L=[12t]_0^{2\pi}=24\pi\).

**Verificação:** A curva está em \(x=2\) e tem raio \(6\). Como \(2t\) vai de \(0\) a \(4\pi\), são duas voltas de comprimento \(12\pi\) cada.

**Resposta:** \(L=24\pi\).

Palavras: comprimento de arco integral da norma de r'(t) (2, -6 sen 2t, 6 cos 2t) norma 12 resultado 24 pi circunferência de raio 6 percorrida duas vezes

## c2-vpd-normal-helice | exercicio | Vetor normal à hélice circular r(t) = cos t î + sen t ĵ + t k̂: N = (−cos t, −sen t, 0)
Páginas: 6-7
Enunciado:
Determine o vetor normal à hélice circular \(\vec r(t) = \cos t\,\hat i + \operatorname{sen}t\,\hat j + t\,\hat k\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Calcule a tangente de norma \(1\), derive-a e normalize sua derivada.

**Passo 1 —** \(r'=(-\sin t,\cos t,1)\) e \(\|r'\|=\sqrt{\sin^2t+\cos^2t+1}=\sqrt2\). Logo \(T=(-\sin t,\cos t,1)/\sqrt2\).

**Passo 2 —** Derive \(T'=(-\cos t,-\sin t,0)/\sqrt2\); sua norma é \(1/\sqrt2\). Portanto \(N=T'/\|T'\|=(-\cos t,-\sin t,0)\).

**Verificação:** \(N\cdot T=(\cos t\sin t-\sin t\cos t)/\sqrt2=0\), e \(\|N\|=1\). Sua projeção horizontal aponta para o eixo \(z\).

[Nota da transcrição: o manuscrito escreve a fórmula como \(N = \frac{r''(t)}{\|r''(t)\|}\), mas o cálculo usa \(T'(t)\). A definição é \(N = \frac{T'}{\|T'\|}\); aqui os dois coincidem porque \(\|r'(t)\| = \sqrt2\) é constante.] O vetor normal aponta horizontalmente para o eixo z.

**Resposta:** \(N=(-\cos t,-\sin t,0)\).

Palavras: vetor normal principal hélice circular N = T'/|T'| tangente unitário (-sen t, cos t, 1)/sqrt2 (-cos t, -sen t, 0) aponta para o eixo

## c2-vpd-polar-circunferencia | exercicio | Coordenadas polares: x² + y² = 4x vira r = 4cos θ, circunferência de centro (2, 0) e raio 2
Páginas: 7-9
Enunciado:
Considere a curva dada em coordenadas cartesianas por \(x^2 + y^2 = 4x\). Pede-se: 1. Transformar a equação para coordenadas polares. 2. Identificar e descrever a curva obtida. 3. Plotar mentalmente o gráfico. 4. Analisar todas as simetrias da curva: em relação ao eixo polar (eixo x), à reta \(\theta = \frac\pi2\) e à origem.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Faça a substituição polar, identifique a curva completando o quadrado e teste as simetrias no plano.

**Passo 1 —** \(x=r\cos\theta\), \(y=r\sin\theta\) dão \(r^2=4r\cos\theta\). Fora da origem, divida por \(r\). O ponto \(r=0\) também aparece em \(r=4\cos\theta\) para \(\theta=\pi/2\).

**Passo 2 —** Em cartesianas, \(x^2-4x+y^2=0\). Some \(4\): \((x-2)^2+y^2=4\). Esboce um círculo com diâmetro de \((0,0)\) a \((4,0)\) e extremos verticais em \((2,\pm2)\).

**Passo 3 —** A troca de \(y\) por \(-y\) preserva a equação. A reflexão em \(x=0\) ou na origem leva \((4,0)\) a \((-4,0)\), que não pertence ao círculo.

**Verificação:** Em \(\theta=0,\pi/4,\pi/2,3\pi/4,\pi\), os pontos são \((4,0),(2,2),(0,0),(2,-2),(4,0)\), usando o sinal de \(r\).

2. \(x^2 - 4x + y^2 = 0 \Rightarrow (x-2)^2 - 4 + y^2 = 0 \Rightarrow (x-2)^2 + y^2 = 4\): circunferência de centro \((2,0)\) e raio 2, passando pela origem. [Nota da transcrição: o manuscrito escreve "\((x-2)^2 + 4 + y^2 = 0\)"; ao completar o quadrado, o termo é \(-4\). O resultado final está certo.]

**Resposta:** \(r=4\cos\theta\): circunferência de centro \((2,0)\) e raio \(2\), simétrica em relação ao eixo \(x\) entre as simetrias propostas.

Palavras: coordenadas polares x = r cos theta y = r sen theta x^2 + y^2 = 4x r = 4 cos theta circunferência centro (2,0) raio 2 completar quadrado simetria eixo polar

## c2-vpd-rosacea-3cos2t | exercicio | Coordenadas polares: zeros, máximos e mínimos de r = 3cos(2θ) (rosácea de 4 pétalas)
Páginas: 9-10
Enunciado:
Ex: \(r = 3\cos(2\theta)\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Resolva as equações trigonométricas no ângulo \(2\theta\), e só então converta os valores para \(\theta\).

**Passo 1 —** Os zeros têm \(2\theta=\pi/2+k\pi\); portanto \(\theta=\pi/4+k\pi/2\). Em uma volta, há quatro zeros distintos.

**Passo 2 —** O máximo \(3\) ocorre quando \(2\theta=2k\pi\), isto é, \(\theta=k\pi\). O mínimo \(-3\) ocorre quando \(2\theta=\pi+2k\pi\), isto é, \(\theta=\pi/2+k\pi\).

**Passo 3 —** Em coordenadas polares, raio negativo aponta no sentido oposto. Assim \(r=-3,\theta=\pi/2\) representa a ponta \((0,-3)\), e \(r=-3,\theta=3\pi/2\) representa \((0,3)\).

**Verificação:** Os máximos fornecem as outras pontas \((\pm3,0)\). Entre zeros sucessivos, o traçado sai da origem, atinge distância \(3\) e retorna.

Valor máximo de \(r\): 3; valor mínimo: \(-3\) (\(|r|\le3\)). [Nota da transcrição: o manuscrito escreve "Mínimo: 3".]

Mínimo (\(r = -3\)): \(\cos(2\theta) = -1\Rightarrow2\theta = \pi + 2k\pi\Rightarrow\theta = \frac\pi2 + k\pi\): \(\frac\pi2\) e \(\frac{3\pi}{2}\). [Nota da transcrição: o manuscrito escreve \(\pi\) para \(k = 1\) e depois risca \(\frac{5\pi}{2}\); o correto para \(k = 1\) é \(\frac{3\pi}{2}\).]

**Resposta:** Rosácea de quatro pétalas, com zeros \(\pi/4+k\pi/2\), máximos em \(k\pi\) e mínimos em \(\pi/2+k\pi\).

Palavras: coordenadas polares rosácea r = 3 cos(2 theta) quatro pétalas zeros theta = pi/4 + k pi/2 máximo r = 3 em theta = k pi mínimo -3 em pi/2 e 3pi/2

## c2-vpd-2-2-imagem-dominio | exercicio | Ex. 2.2: domínio e imagem de √(25 − 2x² − 16y²), x² − y² e cos ∛(x² − 2xy³ + 12x³y²)
Páginas: 11-13
Enunciado:
Exercício 2.2 (Unidade 2). Encontre a imagem e o domínio: 1. \(f(x,y) = \sqrt{25 - 2x^2 - 16y^2}\); 2. \(f(x,y) = x^2 - y^2\); 3. \(f(x,y) = \cos\sqrt[3]{x^2 - 2xy^3 + 12x^3y^2}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Verifique onde cada expressão está definida e mostre que os valores candidatos da imagem são realmente atingidos.

**Passo 1 —** Na raiz quadrada, \(2x^2+16y^2\le25\), ou \(x^2/(25/2)+y^2/(25/16)\le1\). Como \(0\le25-2x^2-16y^2\le25\), a imagem está em \([0,5]\); no segmento \(y=0,0\le x\le 5/\sqrt2\), a expressão percorre todo o intervalo.

**Passo 2 —** Em \(x^2-y^2\), o domínio é \(\mathbb R^2\). Dado \(c\ge0\), use \((\sqrt c,0)\); dado \(c<0\), use \((0,\sqrt{-c})\). Assim todo real é atingido.

**Passo 3 —** A raiz cúbica e o cosseno aceitam todo real. Fixando \(x=-1\), o radicando vira \(1+2y^3-12y^2\), contínuo e com limites de sinais opostos nos dois infinitos. Logo o argumento do cosseno percorre \(\mathbb R\), e a imagem exterior é \([-1,1]\).

**Verificação:** Para a terceira função, \(y=0\) já permite obter \(1\) em \(x=0\) e \(-1\) em \(x=\pi^{3/2}\); a continuidade confirma todos os valores intermediários.

1. Domínio: \(25 - 2x^2 - 16y^2\ge0\Rightarrow2x^2 + 16y^2\le25\Rightarrow\frac{2x^2}{25} + \frac{16y^2}{25}\le1\Rightarrow\frac{x^2}{25/2} + \frac{y^2}{25/16}\le1\). Elipse fechada (com o interior), semieixos \(\frac{5}{\sqrt2}\) em x e \(\frac54\) em y: vértices \(\left(\pm\frac{5}{\sqrt2}, 0\right)\) e \(\left(0, \pm\frac54\right)\). [Nota da transcrição: na primeira tentativa o manuscrito escreve os denominadores como \(\sqrt{25/2}\) e \(\sqrt{25/16}\) e marca os vértices do eixo y como \(\left(\pm\frac54, 0\right)\); a versão refeita está correta.]

3. Como o cosseno não tem restrições e a raiz cúbica não restringe, \(D(f) = \mathbb R^2\). O argumento \(\Delta\) de \(\sqrt[3]\Delta\) percorre todos os reais, e o cosseno percorre todo o seu período. O manuscrito conclui \(\operatorname{Im}(f) = \mathbb R\). [Nota da transcrição: a imagem do cosseno é \([-1, 1]\); como o argumento percorre todos os reais, \(\operatorname{Im}(f) = [-1, 1]\).]

**Resposta:** Domínios: elipse fechada, \(\mathbb R^2\), \(\mathbb R^2\). Imagens: \([0,5]\), \(\mathbb R\), \([-1,1]\).

Palavras: domínio e imagem raiz quadrada elipse fechada sqrt(25 - 2x^2 - 16y^2) imagem [0,5] x^2 - y^2 imagem todos os reais cosseno raiz cúbica imagem [-1,1]

## c2-vpd-2-3-dominio | exercicio | Ex. 2.3: domínio de 1/√(16 − x² − y²) e de √(x² − 9) + √(y² − 2)
Páginas: 13-14
Enunciado:
Exercício 2.3 (domínio). 1. \(f(x,y) = \frac{1}{\sqrt{16 - x^2 - y^2}}\); 2. \(f(x,y) = \sqrt{x^2 - 9} + \sqrt{y^2 - 2}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Use desigualdade estrita quando a raiz estiver no denominador e não estrita quando estiver no numerador.

**Passo 1 —** No primeiro caso, \(16-x^2-y^2>0\), ou \(x^2+y^2<16\). É o disco aberto de raio \(4\).

**Passo 2 —** No segundo caso, é preciso \(x^2-9\ge0\) e \(y^2-2\ge0\) simultaneamente. São as condições \(|x|\ge3\) e \(|y|\ge\sqrt2\); forme todos os pares permitidos, incluindo as fronteiras.

**Verificação:** O ponto \((4,0)\) é excluído do primeiro porque zera o denominador. O ponto \((3,\sqrt2)\) pertence ao segundo porque duas raízes de zero são permitidas.

O manuscrito escreve a resposta como interseção dos dois conjuntos de números. [Nota da transcrição: as condições valem para variáveis diferentes, então o domínio é o produto \(D = \left((-\infty,-3]\cup[3,\infty)\right)\times\left((-\infty,-\sqrt2]\cup[\sqrt2,\infty)\right) = \{(x,y) : |x|\ge3\text{ e }|y|\ge\sqrt2\}\), quatro regiões nos cantos do plano.]

**Resposta:** \(D_1=\{x^2+y^2<16\}\) e \(D_2=\{(x,y):|x|\ge3,\ |y|\ge\sqrt2\}\).

Palavras: domínio de função de duas variáveis disco aberto x^2 + y^2 < 16 raiz no denominador |x| >= 3 |y| >= sqrt2 produto cartesiano

## c2-vpd-2-5-curvas-nivel | exercicio | Ex. 2.5: curvas de nível de x² + 3y², y² − x² e y/√x
Páginas: 14-17
Enunciado:
Exercício 2.5. Esboce as curvas de nível: 1. \(f(x,y) = x^2 + 3y^2\); 2. \(f(x,y) = y^2 - x^2\); 3. \(f(x,y) = \frac{y}{\sqrt x}\).
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Fixe \(f=k\), retenha o domínio e examine separadamente o sinal de \(k\).

**Passo 1 —** \(x^2+3y^2=k\) dá elipses de semieixos \(\sqrt k,\sqrt{k/3}\) para \(k>0\); em \(k=0\) só a origem e em \(k<0\) nenhum ponto.

**Passo 2 —** \(y^2-x^2=k\) abre no eixo \(y\) para \(k>0\); para \(k<0\), reescreva \(x^2-y^2=-k>0\), abrindo no eixo \(x\). Quando \(k=0\), \((y-x)(y+x)=0\) dá duas retas.

**Passo 3 —** Na terceira, \(x>0\), então multiplique por \(\sqrt{x}\) e retenha \(y=k\sqrt x\). Se \(k>0\), pegue a metade superior de \(y^2=k^2x\); para \(k<0\), a inferior. Em \(k=0\), sobra \(y=0,x>0\).

**Verificação:** Em \(x=1\), a terceira curva passa por \((1,k)\) e \((1,-k)\) está no nível oposto quando \(k\ne0\). Esquecer o sinal após elevar ao quadrado faria misturar esses níveis.

[Nota da transcrição: o domínio exige \(x > 0\), e elevar ao quadrado junta dois casos. A curva de nível \(k\) é \(y = k\sqrt x\), \(x > 0\): para \(k > 0\) é só a metade superior da parábola \(y^2 = k^2x\); para \(k < 0\), a metade inferior; para \(k = 0\), o semieixo \(y = 0\), \(x > 0\) (a origem não está no domínio).]

**Resposta:** Elipses (ou origem/conjunto vazio), hipérboles ou as retas \(y=\pm x\), e \(y=k\sqrt x\) com \(x>0\), respectivamente.

Palavras: curvas de nível família de elipses x^2 + 3y^2 hipérboles y^2 - x^2 retas y = ±x y/sqrt(x) meia parábola y = k sqrt(x) domínio x > 0
