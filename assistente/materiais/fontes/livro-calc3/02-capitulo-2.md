---
id: livro-c3-cap2
titulo: Cálculo II · Livro de Cálculo III (Villanueva e Carrion), capítulo 2: funções de várias variáveis, curvas de nível, limite e continuidade, exercícios resolvidos
disciplina: Cálculo II
assunto: domínio e imagem, curvas de nível, superfícies de nível, limite em duas variáveis, limites iterados, coordenadas polares, continuidade
origem: Exercícios propostos 2.1 a 2.20 do capítulo 2 do livro Cálculo III: Funções de Várias Variáveis (Villanueva e Carrion, UFRN, 2024), pp. 76-82, com o gabarito das pp. 435-447. Resoluções escritas passo a passo pelo Claude Code em 20/12/2026 e conferidas numericamente; onde o gabarito impresso difere, o item avisa.
selo: resolução passo a passo baseada no gabarito do livro, não revisada pelo professor
---

Resoluções reescritas com palavras próprias a partir do gabarito do livro. Quando o resultado calculado aqui difere do gabarito impresso, o item traz a marca "Atenção ao gabarito do livro".

## lv-c2-metodos | explicacao | Capítulo 2 do livro: roteiro rápido para domínio, curvas de nível e limites
Páginas: livro, cap. 2 (pp. 33-75)
Enunciado:
Como atacar os exercícios do capítulo 2 (domínio, imagem, curvas de nível, limites e continuidade)?
Resolução:
**Domínio.** Procure o que proíbe a conta: denominador zero, raiz de número negativo, \(\ln\) de número não positivo, \(\operatorname{arcsen}\) e \(\arccos\) fora de \([-1,1]\). Escreva cada condição como desigualdade em \(x,y\) (ou \(x,y,z\)) e tome a interseção.

**Imagem.** Troque \(f(x,y)\) por um valor \(k\) e pergunte se a equação \(f(x,y)=k\) tem solução no domínio. Ou estude o menor e o maior valor da expressão dentro da raiz ou do \(\ln\).

**Curva de nível.** É o conjunto \(f(x,y)=k\). Isole \(y\) ou complete quadrados para reconhecer a cônica (elipse, hipérbole, parábola, reta). Trate à parte os valores de \(k\) em que a família muda de tipo (por exemplo \(k=0\)).

**Limite em duas variáveis.**
1. Se a função é contínua no ponto, substitua.
2. Se dá \(0/0\), fatore ou racionalize.
3. Para provar que **não existe**, ache dois caminhos com valores diferentes (\(y=kx\), \(y=kx^2\), eixos).
4. Para provar que **existe**, use coordenadas polares com \(r\to 0\) e um limitante que não depende de \(\theta\), ou o teorema do confronto.
5. Um limite que dá o mesmo valor em todas as retas ainda pode não existir (teste a parábola \(y=kx^2\)).

**Continuidade.** Funções formadas por polinômios, \(\sin\), \(\cos\), \(e^{x}\) e raízes são contínuas onde estão definidas. Os pontos suspeitos são aqueles onde a fórmula muda ou onde há divisão por zero.
Palavras: roteiro domínio imagem curva de nível limite continuidade caminhos coordenadas polares capítulo 2 livro Villanueva Carrion

## lv-c2-ex2-1 | exercicio | Exercício 2.1: calcular valores de funções de duas variáveis e determinar f a partir de uma composição
Páginas: livro, p. 76 (gabarito p. 435)
Enunciado:
1. Calcule \(f(2,-1)\) e \(f(1,\tfrac12)\) para \(f(x,y)=x^2y-\dfrac{x}{2y}\).
2. Calcule \(f(x+k,y+k)\) para \(f(x,y)=3x^2-2xy\).
3. Calcule \(f(x,y)=\dfrac{1+\sqrt{x^2+y^2}}{1-x^2-y^2}\) nos pontos da circunferência \(x^2+y^2=R^2\).
4. Encontre \(f(x)\) sabendo que \(f\!\left(\dfrac yx\right)=\dfrac{\sqrt{x^2+y^2}}{y}\), \(y>0\).
5. Encontre \(f(x,y)\) sabendo que \(f(x-y,\,x+y)=xy+y^2\).
Resolução:
**Estratégia:** nos itens 1 a 3 é só substituir. Nos itens 4 e 5 troque o argumento por uma variável nova e escreva \(x\) e \(y\) em função dela.

**Passo 1 (item 1).** \(f(2,-1)=2^2(-1)-\dfrac{2}{2(-1)}=-4+1=-3\). \(f(1,\tfrac12)=1\cdot\tfrac12-\dfrac{1}{2\cdot\frac12}=\tfrac12-1=-\tfrac12\).

**Passo 2 (item 2).** \(3(x+k)^2-2(x+k)(y+k)=3x^2+6xk+3k^2-2xy-2xk-2yk-2k^2=3x^2-2xy+4xk-2yk+k^2\). Isso é o mesmo que \(3x^2+2k(2x-y)-2xy+k^2\).

**Passo 3 (item 3).** Em \(x^2+y^2=R^2\) o numerador vira \(1+R\) e o denominador \(1-R^2=(1-R)(1+R)\). Logo \(f=\dfrac{1}{1-R}\), para \(R\neq1\).

**Passo 4 (item 4).** Faça \(t=y/x\), isto é, \(y=tx\). Então \(\sqrt{x^2+y^2}=|x|\sqrt{1+t^2}\) e \(y=tx\), de modo que \(\dfrac{\sqrt{x^2+y^2}}{y}=\dfrac{|x|}{x}\cdot\dfrac{\sqrt{1+t^2}}{t}\). Como \(y>0\), \(t\) e \(x\) têm o mesmo sinal, e \(\dfrac{|x|}{x}\cdot\dfrac1t=\dfrac{1}{|t|}\). Portanto \(f(t)=\dfrac{\sqrt{1+t^2}}{|t|}\), ou seja \(f(x)=\dfrac{\sqrt{1+x^2}}{|x|}\).

**Passo 5 (item 5).** Faça \(u=x-y\) e \(v=x+y\). Então \(x=\tfrac{u+v}{2}\) e \(y=\tfrac{v-u}{2}\). Calcule \(xy=\tfrac{v^2-u^2}{4}\) e \(y^2=\tfrac{(v-u)^2}{4}\). A soma é \(\tfrac{2v^2-2uv}{4}=\tfrac{v(v-u)}{2}\). Logo \(f(u,v)=\tfrac{v(v-u)}{2}\), isto é, \(f(x,y)=\dfrac{y(y-x)}{2}\).

**Verificação (item 5):** com \(x=2,y=1\) tem-se \(f(1,3)=2\cdot1+1=3\) e a fórmula dá \(\tfrac{3(3-1)}{2}=3\).

**Atenção ao gabarito do livro:** no item 5 o gabarito traz \(\tfrac{x(x-y)}{2}\), que dá \(-1\) em \((1,3)\), e não \(3\). O resultado certo é \(\tfrac{y(y-x)}{2}\).

**Resposta:** 1) \(-3\) e \(-\tfrac12\); 2) \(3x^2-2xy+4kx-2ky+k^2\); 3) \(\tfrac1{1-R}\); 4) \(\tfrac{\sqrt{1+x^2}}{|x|}\); 5) \(\tfrac{y(y-x)}{2}\).
Palavras: exercício 2.1 valor de função substituição composição f(y/x) f(x-y, x+y) mudança de variável

## lv-c2-ex2-2 | exercicio | Exercício 2.2: imagem de funções de duas variáveis
Páginas: livro, p. 76 (gabarito p. 435)
Enunciado:
Encontre a imagem de (1) \(f(x,y)=\sqrt{25-2x^2-16y^2}\); (2) \(f(x,y)=x^2-y^2\); (3) \(f(x,y)=\cos\sqrt[3]{x^2-2xy^3+12x^3y^2}\).
Resolução:
**Estratégia:** a imagem é o conjunto de valores que a função assume. Estude o intervalo de variação do que está dentro da raiz ou da função de fora.

**Passo 1 (item 1).** O radicando \(25-2x^2-16y^2\) é no máximo \(25\) (em \((0,0)\)) e deve ser \(\ge0\) no domínio. Ele assume todos os valores de \(0\) a \(25\) (a função é contínua e o domínio, uma região elíptica, é conexo). Aplicando a raiz: \(f\in[0,5]\).

**Passo 2 (item 2).** Com \(y=0\), \(f=x^2\) cobre \([0,\infty)\). Com \(x=0\), \(f=-y^2\) cobre \((-\infty,0]\). Logo a imagem é \(\mathbb R\).

**Passo 3 (item 3).** A raiz cúbica existe para qualquer número real e assume todos os reais quando o polinômio \(x^2-2xy^3+12x^3y^2\) assume todos os reais. Isso acontece: com \(x=1\), \(1-2y^3+12y^2\) tende a \(\pm\infty\) quando \(y\to\mp\infty\) e é contínuo em \(y\). A cúbica então cobre \(\mathbb R\), e o cosseno de qualquer real preenche \([-1,1]\).

**Resposta:** 1) \([0,5]\); 2) \(\mathbb R\); 3) \([-1,1]\).
Palavras: exercício 2.2 imagem da função intervalo de valores raiz cúbica cosseno

## lv-c2-ex2-3a | exercicio | Exercício 2.3 (itens 1 a 7): domínio de funções de duas variáveis
Páginas: livro, pp. 76-77 (gabarito pp. 436-437)
Enunciado:
Encontre o domínio de: (1) \(\dfrac1{\sqrt{16-x^2-y^2}}\); (2) \(\sqrt{x^2-9}+\sqrt{y^2-2}\); (3) \(\dfrac1{x+2}-\dfrac{2x}{y^2}\); (4) \(\ln(x^2+9y-3)\); (5) \(\operatorname{arcsen}(x-y^2)\); (6) \(\ln(y^2-x)\); (7) \(\operatorname{sen}y\cos x\).
Resolução:
**Estratégia:** liste cada restrição e resolva a desigualdade.

**Passo 1.** Item 1: o radicando precisa ser estritamente positivo (está no denominador): \(x^2+y^2<16\), o disco aberto de raio 4.

**Passo 2.** Item 2: as duas raízes exigem \(x^2\ge9\) e \(y^2\ge2\), ou seja, \(|x|\ge3\) e \(|y|\ge\sqrt2\). São quatro regiões nos cantos do plano, incluindo as bordas.

**Passo 3.** Item 3: \(x\ne-2\) e \(y\ne0\) (duas retas retiradas).

**Passo 4.** Item 4: \(x^2+9y-3>0\), isto é, \(y>\dfrac13-\dfrac{x^2}{9}\), a região acima de uma parábola, sem a borda.

**Passo 5.** Item 5: \(-1\le x-y^2\le1\), ou seja, \(y^2-1\le x\le y^2+1\): a faixa entre duas parábolas deitadas, com as bordas.

**Passo 6.** Item 6: \(y^2-x>0\), isto é, \(x<y^2\): a região à esquerda da parábola \(x=y^2\), sem a borda.

**Passo 7.** Item 7: seno e cosseno existem sempre, e o domínio é \(\mathbb R^2\).

**Resposta:** 1) \(x^2+y^2<16\); 2) \(|x|\ge3\) e \(|y|\ge\sqrt2\); 3) \(x\neq-2,\ y\neq0\); 4) \(y>\tfrac13-\tfrac{x^2}9\); 5) \(y^2-1\le x\le y^2+1\); 6) \(x<y^2\); 7) \(\mathbb R^2\).
Palavras: exercício 2.3 domínio raiz logaritmo arcsen denominador região do plano parábola disco

## lv-c2-ex2-3b | exercicio | Exercício 2.3 (itens 8 a 13): domínio com arccos, funções de três variáveis e arcsen
Páginas: livro, p. 77 (gabarito pp. 437-438)
Enunciado:
(8) \(f=\dfrac{x^2}{2+x^4+y^2}\); (9) \(f=\arccos\dfrac{y}{2x}\); (10) \(f=\dfrac{1}{\sqrt{25-x^2-y^2-z^2}}\); (11) \(f=(x^2-y^2)\operatorname{sen}(2x^3+y)\cos z\); (12) \(f=\operatorname{arcsen}3x-\operatorname{arcsen}(x-y)+\operatorname{arcsen}(z-2)\); (13) \(f=\arctan\sqrt{x^2-y}-\dfrac{x-z}{2y^2}\).
Resolução:
**Estratégia:** igual ao item anterior, agora com três variáveis quando for o caso.

**Passo 1.** Item 8: o denominador \(2+x^4+y^2\ge2>0\). Domínio \(\mathbb R^2\).

**Passo 2.** Item 9: \(\arccos\) exige \(\left|\dfrac{y}{2x}\right|\le1\) e \(x\ne0\). Isso dá \(|y|\le2|x|\) com \(x\neq0\): duas cunhas simétricas (a região entre as retas \(y=\pm2x\) à direita e à esquerda do eixo \(y\)), sem a origem.

**Passo 3.** Item 10: \(x^2+y^2+z^2<25\), o interior da bola de raio 5 (sem a esfera).

**Passo 4.** Item 11: nenhuma restrição, domínio \(\mathbb R^3\).

**Passo 5.** Item 12: \(|3x|\le1\Rightarrow-\tfrac13\le x\le\tfrac13\); \(|x-y|\le1\Rightarrow x-1\le y\le x+1\); \(|z-2|\le1\Rightarrow1\le z\le3\). O domínio é o sólido formado por essas três condições.

**Passo 6.** Item 13: \(\sqrt{x^2-y}\) exige \(y\le x^2\), e o denominador exige \(y\ne0\). Portanto \(\{y\le x^2,\ y\ne0\}\), com \(z\) livre: a região abaixo do cilindro parabólico \(y=x^2\), sem o plano \(y=0\).

**Resposta:** 8) \(\mathbb R^2\); 9) \(|y|\le2|x|,\ x\ne0\); 10) \(x^2+y^2+z^2<25\); 11) \(\mathbb R^3\); 12) \(|x|\le\tfrac13,\ |x-y|\le1,\ 1\le z\le3\); 13) \(y\le x^2,\ y\ne0\).
Palavras: exercício 2.3 domínio três variáveis arccos arcsen arctan bola cilindro parabólico

## lv-c2-ex2-4 | exercicio | Exercício 2.4: domínio e imagem de oito funções
Páginas: livro, p. 77 (gabarito pp. 438-439)
Enunciado:
Domínio e imagem de: (a) \(\dfrac{xy}{x-y}\); (b) \(\ln(y-x)\); (c) \(\sqrt{y+x^2}\); (d) \(\dfrac1{x^2+y^2+z^2+1}\); (e) \(\sqrt{x^2+y^2-1}\); (f) \(\dfrac1{\sqrt{1-x^2-y^2}}\); (g) \(\sqrt{1-x^2-y^2-z^2}\); (h) \(w=\dfrac1{1-(x_1^2+\dots+x_n^2)}\).
Resolução:
**Estratégia:** o domínio vem das restrições. Para a imagem, fixe um valor \(k\) e veja se a equação tem solução no domínio.

**Passo 1 (a).** Domínio: \(x\ne y\). Com \(y=t\) e \(x=t+d\) (\(d\ne0\)) tem-se \(f=\tfrac{t(t+d)}{d}\), uma parábola em \(t\) que cobre uma semirreta, e a união para \(d>0\) e \(d<0\) dá \(\mathbb R\).

**Passo 2 (b).** Domínio: \(y>x\) (semiplano aberto). \(y-x\) assume todo valor positivo, e o \(\ln\) cobre \(\mathbb R\).

**Passo 3 (c).** Domínio: \(y\ge-x^2\). O radicando assume todo \(t\ge0\), logo a imagem é \([0,\infty)\).

**Passo 4 (d).** Domínio \(\mathbb R^3\). Como \(x^2+y^2+z^2+1\ge1\) e cresce sem limite, a imagem é \((0,1]\).

**Passo 5 (e).** Domínio \(x^2+y^2\ge1\) (fora do cilindro de raio 1, com a borda), \(z\) livre. Imagem \([0,\infty)\).

**Passo 6 (f).** Domínio \(x^2+y^2<1\) (dentro do cilindro, sem a borda), \(z\) livre. Com \(s=x^2+y^2\in[0,1)\), \(\tfrac1{\sqrt{1-s}}\) vai de \(1\) a \(\infty\). Imagem \([1,\infty)\).

**Passo 7 (g).** Domínio: a bola fechada \(x^2+y^2+z^2\le1\). O radicando vai de \(0\) a \(1\), logo a imagem é \([0,1]\).

**Passo 8 (h).** Domínio: \(\mathbb R^n\) menos a esfera \(\sum x_i^2=1\). Com \(s=\sum x_i^2\): se \(0\le s<1\), \(1-s\in(0,1]\) e \(w\in[1,\infty)\); se \(s>1\), \(1-s\in(-\infty,0)\) e \(w\in(-\infty,0)\). Imagem \((-\infty,0)\cup[1,\infty)\).

**Atenção ao gabarito do livro:** em (g) o livro descreve o domínio como o interior da bola, sem a borda, mas a raiz existe também sobre a esfera (vale 0), então o domínio é a bola fechada. Em (h) o livro dá imagem \(\mathbb R\), mas o valor \(w\in[0,1)\) nunca é atingido; a imagem correta é \((-\infty,0)\cup[1,\infty)\).

**Resposta:** (a) \(x\neq y\), \(\mathbb R\); (b) \(y>x\), \(\mathbb R\); (c) \(y\ge-x^2\), \([0,\infty)\); (d) \(\mathbb R^3\), \((0,1]\); (e) \(x^2+y^2\ge1\), \([0,\infty)\); (f) \(x^2+y^2<1\), \([1,\infty)\); (g) bola fechada, \([0,1]\); (h) \(\mathbb R^n\) sem a esfera unitária, \((-\infty,0)\cup[1,\infty)\).
Palavras: exercício 2.4 domínio e imagem esfera cilindro bola n variáveis

## lv-c2-ex2-5a | exercicio | Exercício 2.5 (itens 1 a 6): curvas de nível de x²+3y², y²-x², y/√x, (x+5)/y², raiz de x²+y², √(xy)
Páginas: livro, p. 77 (gabarito pp. 439-440)
Enunciado:
Construa as curvas de nível de: (1) \(x^2+3y^2\); (2) \(y^2-x^2\); (3) \(y/\sqrt x\); (4) \((x+5)/y^2\); (5) \(\sqrt{x^2+y^2}\); (6) \(\sqrt{xy}\).
Resolução:
**Estratégia:** iguale a função a \(k\), reconheça a cônica e discuta os valores de \(k\) em que a família muda de tipo.

**Passo 1 (item 1).** \(x^2+3y^2=k\). Se \(k<0\), vazio. Se \(k=0\), só a origem. Se \(k>0\): \(\dfrac{x^2}{k}+\dfrac{y^2}{k/3}=1\), elipses com semieixos \(\sqrt k\) (em \(x\)) e \(\sqrt{k/3}\) (em \(y\)).

**Passo 2 (item 2).** \(y^2-x^2=k\). Se \(k=0\): \(y=\pm x\) (duas retas). Se \(k>0\): hipérboles com ramos em cima e embaixo (abertas ao longo do eixo \(y\)). Se \(k<0\): \(x^2-y^2=-k>0\), hipérboles abertas ao longo do eixo \(x\).

**Passo 3 (item 3).** \(y/\sqrt x=k\) (domínio \(x>0\)): \(y=k\sqrt x\), isto é, \(y^2=k^2x\) com o sinal de \(y\) igual ao de \(k\). São metades de parábolas deitadas; \(k>0\) no 1º quadrante, \(k<0\) no 4º, \(k=0\) é o eixo \(x\) positivo.

**Passo 4 (item 4).** \(\dfrac{x+5}{y^2}=k\) (\(y\ne0\)): \(x+5=ky^2\). Parábolas de vértice \((-5,0)\) (o vértice fica fora do domínio), abertas para a direita se \(k>0\) e para a esquerda se \(k<0\). Para \(k=0\): a reta \(x=-5\) sem o ponto \((-5,0)\).

**Passo 5 (item 5).** \(\sqrt{x^2+y^2}=k\ge0\): circunferências de raio \(k\) centradas na origem (\(k=0\) é a origem).

**Passo 6 (item 6).** \(\sqrt{xy}=k\ge0\): \(xy=k^2\). Para \(k>0\), hipérboles no 1º e no 3º quadrantes; para \(k=0\), os dois eixos coordenados.

**Atenção ao gabarito do livro:** no item 1 o gabarito escreve os semieixos como \(k\) e \(k/3\) por erro de impressão; os corretos são \(\sqrt k\) e \(\sqrt{k/3}\) (ao fazer \(k=1\), o ponto \((1,0)\) está na curva, e \((0,1/\sqrt3)\) também).
Palavras: exercício 2.5 curvas de nível elipse hipérbole parábola circunferência família de curvas

## lv-c2-ex2-5b | exercicio | Exercício 2.5 (itens 7 a 11): curvas de nível de x-2y, elipse deslocada, ln(x²+y), sen(x²-y²) e exponencial
Páginas: livro, p. 77 (gabarito pp. 440-441)
Enunciado:
Construa as curvas de nível de: (7) \(x-2y\); (8) \(\dfrac{(x-1)^2}{4}+\dfrac{(y-1)^2}{9}\); (9) \(\ln(x^2+y)\); (10) \(\operatorname{sen}(x^2-y^2)\); (11) \(e^{x^2-y^2+2}\).
Resolução:
**Estratégia:** mesma ideia: \(f=k\), isolar e reconhecer.

**Passo 1 (item 7).** \(x-2y=k\Rightarrow y=\tfrac x2-\tfrac k2\): retas paralelas de inclinação \(\tfrac12\).

**Passo 2 (item 8).** \(\dfrac{(x-1)^2}{4}+\dfrac{(y-1)^2}{9}=k\). Para \(k>0\), dividindo por \(k\): elipses centradas em \((1,1)\) com semieixos \(2\sqrt k\) (horizontal) e \(3\sqrt k\) (vertical). Para \(k=0\), o ponto \((1,1)\). Para \(k<0\), vazio.

**Passo 3 (item 9).** \(\ln(x^2+y)=k\Rightarrow x^2+y=e^k\Rightarrow y=e^k-x^2\). Parábolas voltadas para baixo, de vértice \((0,e^k)\), para todo \(k\in\mathbb R\). Elas são a parábola \(y=-x^2\) deslocada para cima.

**Passo 4 (item 10).** \(\operatorname{sen}(x^2-y^2)=k\) só tem solução para \(|k|\le1\). Então \(x^2-y^2=c\) com \(c\in\{\operatorname{arcsen}k+2m\pi,\ \pi-\operatorname{arcsen}k+2m\pi\}\), \(m\in\mathbb Z\). Cada valor de \(c\) dá uma hipérbole (\(c>0\) aberta no eixo \(x\); \(c<0\) aberta no eixo \(y\)). Para \(k=0\): \(x^2-y^2=m\pi\) e, com \(m=0\), as retas \(y=\pm x\).

**Passo 5 (item 11).** \(e^{x^2-y^2+2}=k\) exige \(k>0\), e então \(x^2-y^2=\ln k-2\). Se \(\ln k-2>0\), hipérboles abertas no eixo \(x\); se \(<0\), abertas no eixo \(y\); se \(=0\) (isto é, \(k=e^2\)), as retas \(y=\pm x\).
Palavras: exercício 2.5 curvas de nível retas paralelas elipse deslocada logaritmo seno exponencial hipérboles

## lv-c2-ex2-6 | exercicio | Exercício 2.6: equação da curva de nível que passa por um ponto M
Páginas: livro, pp. 77-78 (gabarito p. 442)
Enunciado:
Ache a curva de nível de \(f\) que contém \(M\): (1) \(f=x^2\arctan y\), \(M(4,1)\); (2) \(f=e^{x^2y}(y^2-x^2)\), \(M(0,1)\); (3) \(f=2x\operatorname{arcsen}\sqrt{x-y}\), \(M(1,0)\).
Resolução:
**Estratégia:** calcule \(k=f(M)\) e escreva \(f(x,y)=k\).

**Passo 1.** Item 1: \(k=f(4,1)=16\arctan1=16\cdot\tfrac\pi4=4\pi\). Curva: \(x^2\arctan y=4\pi\).

**Passo 2.** Item 2: \(k=f(0,1)=e^{0}\,(1-0)=1\). Curva: \(e^{x^2y}(y^2-x^2)=1\).

**Passo 3.** Item 3: \(k=f(1,0)=2\cdot1\cdot\operatorname{arcsen}1=\pi\). Curva: \(2x\operatorname{arcsen}\sqrt{x-y}=\pi\).

**Atenção ao gabarito do livro:** no item 1 o gabarito imprime \(x^2\arctan x=4\pi\); a função do enunciado leva \(\arctan y\), e é essa a curva correta.
Palavras: exercício 2.6 curva de nível que contém o ponto arctan arcsen exponencial

## lv-c2-ex2-7 | exercicio | Exercício 2.7: esboçar as superfícies z = f(x,y) de oito funções
Páginas: livro, p. 78 (gabarito pp. 442-444)
Enunciado:
Esboce: (1) \(z=4-2x\); (2) \(z=\frac{(x-1)^2}{4}+\frac{(y-1)^2}{9}\); (3) \(z=\sqrt{x^2-y}\); (4) \(z=e^x\); (5) \(z=4-x^2-4y^2\); (6) \(z=x^2\); (7) \(z=2\sqrt{x^2+y^2}\); (8) \(z=-\sqrt{x^2+y^2+1}\).
Resolução:
**Estratégia:** use as curvas de nível e os cortes por planos verticais (\(x=\) constante, \(y=\) constante) para reconhecer a quádrica.

**Passo 1.** (1) Plano \(2x+z=4\), paralelo ao eixo \(y\). Cruza o eixo \(x\) em 2 e o eixo \(z\) em 4.

**Passo 2.** (2) Paraboloide elíptico com vértice em \((1,1,0)\), aberto para cima. Cortes horizontais: elipses de semieixos \(2\sqrt z\) e \(3\sqrt z\).

**Passo 3.** (3) \(z\ge0\) e \(z^2=x^2-y\Leftrightarrow y=x^2-z^2\). É a metade (\(z\ge0\)) de um paraboloide hiperbólico (sela). Níveis: parábolas \(y=x^2-k^2\).

**Passo 4.** (4) Cilindro de base exponencial, paralelo ao eixo \(y\) (a curva \(z=e^x\) é transportada ao longo de \(y\)).

**Passo 5.** (5) Paraboloide elíptico voltado para baixo com vértice \((0,0,4)\). Em \(z=0\) corta a elipse \(\frac{x^2}{4}+y^2=1\). Níveis: \(\frac{x^2}{4-k}+\frac{4y^2}{4-k}=1\), \(k<4\).

**Passo 6.** (6) Cilindro parabólico \(z=x^2\), paralelo ao eixo \(y\). Níveis: as retas \(x=\pm\sqrt k\).

**Passo 7.** (7) \(z^2=4(x^2+y^2)\), \(z\ge0\): metade superior de um cone de vértice na origem.

**Passo 8.** (8) Se o radicando é \(x^2+y^2+1\) (leitura que bate com o gabarito), \(z^2=x^2+y^2+1\) com \(z\le-1\): folha inferior de um hiperboloide de duas folhas, vértice \((0,0,-1)\).

**Observação:** o texto extraído do PDF não mostra até onde vai a raiz no item 8; o gabarito (hiperboloide de duas folhas, vértice \((0,0,-1)\)) confirma a leitura acima. Se a função fosse \(-\sqrt{x^2+y^2}+1\), o gráfico seria um cone invertido de vértice \((0,0,1)\).
Palavras: exercício 2.7 esboço de superfícies paraboloide cone cilindro parabólico hiperboloide plano

## lv-c2-ex2-8a | exercicio | Exercício 2.8 (itens 1 a 7): superfícies de nível de esfera, elipsoide, hiperboloides, paraboloide de revolução e planos
Páginas: livro, p. 78 (gabarito p. 444)
Enunciado:
Superfícies de nível de: (1) \(x^2+y^2+z^2\); (2) \(4x^2+\tfrac29y^2+6z^2\); (3) \(x^2+z^2-y^2\); (4) \(8x^2-25z^2+3y^2\); (5) \(\dfrac{y^2+z^2}{x}\); (6) \(\dfrac{y}{x-z}\); (7) \(x-y+z\).
Resolução:
**Estratégia:** faça \(f=k\) e classifique a quádrica pelos sinais dos termos.

**Passo 1 (1).** \(x^2+y^2+z^2=k\), \(k>0\): esferas de raio \(\sqrt k\); \(k=0\) é a origem.

**Passo 2 (2).** \(4x^2+\tfrac29y^2+6z^2=k>0\): elipsoides de semieixos \(\tfrac{\sqrt k}{2}\) (em \(x\)), \(3\sqrt{k/2}\) (em \(y\)) e \(\sqrt{k/6}\) (em \(z\)).

**Passo 3 (3).** \(x^2+z^2-y^2=k\): \(k>0\), hiperboloides de uma folha com eixo \(y\); \(k<0\), de duas folhas com eixo \(y\); \(k=0\), cone de eixo \(y\).

**Passo 4 (4).** \(8x^2+3y^2-25z^2=k\): como o termo negativo é o de \(z\), o eixo é \(z\): \(k>0\), uma folha; \(k<0\), duas folhas; \(k=0\), cone de eixo \(z\).

**Passo 5 (5).** \(y^2+z^2=kx\) (\(x\ne0\)): paraboloides de revolução em torno do eixo \(x\), abrindo para \(+x\) se \(k>0\) e para \(-x\) se \(k<0\). Para \(k=0\), o eixo \(x\) (sem a origem).

**Passo 6 (6).** \(y=k(x-z)\) (\(x\ne z\)), isto é, \(kx-y-kz=0\): planos de normal \((k,-1,-k)\), todos contendo a reta \(y=0,\ x=z\) (que deve ser retirada). Para \(k=0\): o plano \(y=0\) sem essa reta.

**Passo 7 (7).** \(x-y+z=k\): planos paralelos de normal \((1,-1,1)\).

**Atenção ao gabarito do livro:** no item 6 o gabarito dá a normal \((k,-1,k)\); da equação \(kx-y-kz=0\) a normal é \((k,-1,-k)\).
Palavras: exercício 2.8 superfícies de nível esfera elipsoide hiperboloide cone paraboloide de revolução planos paralelos

## lv-c2-ex2-8b | exercicio | Exercício 2.8 (itens 8 a 13) e 2.9: cilindros, planos e a função arccos(z/(x²+2y²))
Páginas: livro, pp. 78 (gabarito pp. 444-445)
Enunciado:
Superfícies de nível de: (8) \(\frac{(x-1)^2}{4}+(y-1)^2\); (9) \(e^{x+1}\); (10) \(\sqrt{x^2-y}\); (11) \(e^{3x-2y+z}\); (12) \(e^{x+y^2+2y-2}\); (13) \(x^2-y^2\). Exercício 2.9: níveis de \(w=\arccos\dfrac{z}{x^2+2y^2}\).
Resolução:
**Estratégia:** quando a função não depende de uma variável, a superfície de nível é um cilindro (a curva de nível se repete ao longo do eixo da variável ausente).

**Passo 1 (8).** \(\frac{(x-1)^2}{4}+(y-1)^2=k\): cilindros elípticos de eixo paralelo a \(z\), passando por \((1,1,\cdot)\), \(k\ge0\) (\(k=0\) é uma reta).

**Passo 2 (9).** \(e^{x+1}=k>0\Rightarrow x=\ln k-1\): planos \(x=\) constante.

**Passo 3 (10).** \(\sqrt{x^2-y}=k\ge0\Rightarrow y=x^2-k^2\): cilindros parabólicos paralelos a \(z\).

**Passo 4 (11).** \(3x-2y+z=\ln k\), \(k>0\): planos paralelos de normal \((3,-2,1)\).

**Passo 5 (12).** \(x+y^2+2y-2=\ln k\Rightarrow x=\ln k+3-(y+1)^2\): cilindros parabólicos paralelos a \(z\), de vértices na reta \((\ln k+3,-1,z)\).

**Passo 6 (13).** \(x^2-y^2=k\): cilindros hiperbólicos paralelos a \(z\); para \(k=0\), os planos \(x=y\) e \(x=-y\).

**Passo 7 (Exercício 2.9).** \(w=c\in[0,\pi]\) dá \(\dfrac{z}{x^2+2y^2}=\cos c\), logo \(z=k(x^2+2y^2)\) com \(k=\cos c\in[-1,1]\): paraboloides elípticos com vértice na origem (que não pertence ao domínio), abertos para cima se \(k>0\) e para baixo se \(k<0\); \(k=0\) é o plano \(z=0\) sem a origem.
Palavras: exercício 2.8 exercício 2.9 superfícies de nível cilindros parabólicos hiperbólicos planos arccos paraboloide

## lv-c2-ex2-10 | exercicio | Exercício 2.10: f(x,y) = √(4 − x² − 4y²), domínio, imagem, curvas de nível e gráfico
Páginas: livro, p. 78 (gabarito p. 445)
Enunciado:
Para \(z=f(x,y)=\sqrt{4-x^2-4y^2}\): (a) domínio e imagem; (b) curvas de nível; (c) esboço do gráfico.
Resolução:
**Estratégia:** o radicando limita o domínio; os níveis vêm de elevar ao quadrado.

**Passo 1 (a).** \(4-x^2-4y^2\ge0\Leftrightarrow\dfrac{x^2}{4}+y^2\le1\): a elipse cheia (com a borda) de semieixos 2 e 1. No centro, \(f=2\); na borda, \(f=0\). Imagem \([0,2]\).

**Passo 2 (b).** \(f=k\in[0,2]\Rightarrow4-x^2-4y^2=k^2\Rightarrow\dfrac{x^2}{4-k^2}+\dfrac{y^2}{(4-k^2)/4}=1\). Elipses semelhantes à do domínio. Exemplos: \(k=0\): \(\frac{x^2}{4}+y^2=1\); \(k=1\): \(\frac{x^2}{3}+\frac{y^2}{3/4}=1\); \(k=2\): só o ponto \((0,0)\).

**Passo 3 (c).** De \(z^2=4-x^2-4y^2\) vem \(x^2+4y^2+z^2=4\), um elipsoide de semieixos 2, 1, 2. Como \(z\ge0\), o gráfico é a **metade superior** (o hemisfério norte) desse elipsoide.

**Resposta:** domínio: elipse cheia; imagem \([0,2]\); níveis: elipses \(\frac{x^2}{4-k^2}+\frac{4y^2}{4-k^2}=1\); gráfico: meio elipsoide.
Palavras: exercício 2.10 domínio imagem curvas de nível gráfico elipsoide hemisfério

## lv-c2-ex2-11 | exercicio | Exercício 2.11: provar limites pela definição (épsilon e delta)
Páginas: livro, p. 78 (gabarito pp. 445-446)
Enunciado:
Prove, pela definição, que (1) \(\displaystyle\lim_{(x,y)\to(0,0)}(x^2+y^4+4)=4\) e (2) \(\displaystyle\lim_{(x,y)\to(0,0)}\sqrt{x^2+4y^2}=0\).
Resolução:
**Estratégia:** dado \(\varepsilon>0\), ache \(\delta>0\) tal que \(\sqrt{x^2+y^2}<\delta\Rightarrow|f-L|<\varepsilon\). Majore \(|f-L|\) por uma expressão em \(\sqrt{x^2+y^2}\).

**Passo 1 (item 1).** \(|f-4|=x^2+y^4\). Se \(\sqrt{x^2+y^2}<\delta\le1\), então \(|y|<1\) e \(y^4\le y^2\). Logo \(|f-4|\le x^2+y^2<\delta^2\). Basta \(\delta=\min\{1,\sqrt\varepsilon\}\); então \(|f-4|<\varepsilon\).

**Passo 2 (item 2).** \(|f-0|=\sqrt{x^2+4y^2}\le\sqrt{4x^2+4y^2}=2\sqrt{x^2+y^2}<2\delta\). Tome \(\delta=\varepsilon/2\). Qualquer \(\delta\) menor também serve, por exemplo \(\delta=\varepsilon/\sqrt5\), a escolha do gabarito.

**Verificação:** em (1), com \(\varepsilon=0{,}01\), \(\delta=0{,}1\): em \((0{,}07,0{,}07)\) tem-se \(\sqrt{x^2+y^2}\approx0{,}099<\delta\) e \(x^2+y^4\approx0{,}0049+0{,}00002<0{,}01\).

**Resposta:** (1) \(\delta=\min\{1,\sqrt\varepsilon\}\); (2) \(\delta=\varepsilon/2\) (ou \(\varepsilon/\sqrt5\)).
Palavras: exercício 2.11 limite pela definição épsilon delta provar limite duas variáveis

## lv-c2-ex2-12 | exercicio | Exercício 2.12: limites iterados
Páginas: livro, p. 79 (gabarito p. 446)
Enunciado:
Calcule \(\displaystyle\lim_{x\to\alpha}\Bigl(\lim_{y\to\beta}f\Bigr)\) e \(\displaystyle\lim_{y\to\beta}\Bigl(\lim_{x\to\alpha}f\Bigr)\) para: (1) \(f=\dfrac{2x^2+y^2}{x^2+y^4}\), \(\alpha=\beta=\infty\); (2) \(f=\dfrac{x^y}{1+x^y}\), \(\alpha=\infty\), \(\beta=0^+\); (3) \(f=\operatorname{sen}\dfrac{\pi x}{2x+y}\), \(\alpha=\beta=\infty\).
Resolução:
**Estratégia:** calcule o limite de dentro com a outra variável fixa e depois o de fora. Os dois resultados podem ser diferentes (e então o limite duplo não existe).

**Passo 1 (item 1).** Primeira ordem: com \(x\) fixo, \(y\to\infty\): \(\dfrac{2x^2+y^2}{x^2+y^4}\sim\dfrac{y^2}{y^4}\to0\). Então o limite externo é \(0\). Segunda ordem: com \(y\) fixo, \(x\to\infty\): \(\dfrac{2x^2+y^2}{x^2+y^4}\to2\). Então o limite externo é \(2\). Valores: \(0\) e \(2\).

**Passo 2 (item 2).** Com \(x>0\) fixo, \(y\to0^+\): \(x^y\to1\) e \(f\to\tfrac12\); depois \(x\to\infty\) mantém \(\tfrac12\). Com \(y>0\) fixo, \(x\to\infty\): \(x^y\to\infty\) e \(f\to1\); depois \(y\to0^+\) mantém \(1\). Valores: \(\tfrac12\) e \(1\).

**Passo 3 (item 3).** Com \(x\) fixo, \(y\to\infty\): \(\dfrac{\pi x}{2x+y}\to0\), \(\operatorname{sen}\to0\). Com \(y\) fixo, \(x\to\infty\): \(\dfrac{\pi x}{2x+y}\to\dfrac\pi2\), \(\operatorname{sen}\to1\). Valores: \(0\) e \(1\).

**Conclusão:** nos três casos os dois limites iterados são diferentes, então o limite duplo (sem ordem) não existe.

**Resposta:** 1) \(0\) e \(2\); 2) \(\tfrac12\) e \(1\); 3) \(0\) e \(1\).
Palavras: exercício 2.12 limites iterados limite duplo ordem dos limites infinito

## lv-c2-ex2-13a | exercicio | Exercício 2.13 (itens 1 a 9): cálculo de limites por fatoração, substituição e confronto
Páginas: livro, p. 79 (gabarito p. 446)
Enunciado:
Calcule: (1) \(\lim\dfrac{x(x^2-xy)}{\sqrt x-\sqrt y}\) em \((0,0)\); (2) \(\lim\sqrt{x^2+y^2+z^2-5}\) em \((3,4,2)\); (3) \(\lim\dfrac{xy-y-2x+2}{x-1}\) em \((0,0)\); (4) \(\lim\dfrac{x+y}{\sqrt{1-x^2-y^2}}\) em \((0,0)\); (5) \(\lim\dfrac{\operatorname{sen}x\,e^y}{x}\) em \((0,0)\); (6) \(\lim\dfrac{x\operatorname{sen}(yx+2)}{x^2+1}\) em \((0,0)\); (7) \(\lim_{x,y\to\infty}\dfrac{2x^2+y^2}{x^4+y^4}\); (8) \(\lim_{x,y\to+\infty}\Bigl(\dfrac{xy}{x^2+y^2}\Bigr)^{x^2}\); (9) \(\lim_{x\to+\infty,\,y\to\alpha}\Bigl(1+\dfrac1x\Bigr)^{\frac{x^2}{x+y}}\).
Resolução:
**Estratégia:** primeiro tente substituir. Se der \(0/0\), fatore. Se envolver infinito, majore.

**Passo 1 (1).** \(x-y=(\sqrt x-\sqrt y)(\sqrt x+\sqrt y)\). Então \(\dfrac{x^2(x-y)}{\sqrt x-\sqrt y}=x^2(\sqrt x+\sqrt y)\to0\).

**Passo 2 (2).** A função é contínua em \((3,4,2)\): \(\sqrt{9+16+4-5}=\sqrt{24}=2\sqrt6\).

**Passo 3 (3).** \(xy-y-2x+2=y(x-1)-2(x-1)=(x-1)(y-2)\). Para \(x\ne1\) o quociente vale \(y-2\), que tende a \(-2\) em \((0,0)\).

**Passo 4 (4).** O denominador tende a \(1\), o numerador a \(0\): limite \(0\).

**Passo 5 (5).** \(\dfrac{\operatorname{sen}x}{x}\to1\) e \(e^y\to1\): limite \(1\).

**Passo 6 (6).** \(|\operatorname{sen}(\cdot)|\le1\), então \(\left|\dfrac{x\operatorname{sen}(yx+2)}{x^2+1}\right|\le|x|\to0\).

**Passo 7 (7).** \(2x^2+y^2\le2(x^2+y^2)\) e \(x^4+y^4\ge\tfrac12(x^2+y^2)^2\). Logo \(0\le f\le\dfrac{4}{x^2+y^2}\to0\).

**Passo 8 (8).** Por \(2xy\le x^2+y^2\), \(\dfrac{xy}{x^2+y^2}\le\tfrac12\). Então \(0\le\Bigl(\dfrac{xy}{x^2+y^2}\Bigr)^{x^2}\le\bigl(\tfrac12\bigr)^{x^2}\to0\).

**Passo 9 (9).** \(\ln f=\dfrac{x^2}{x+y}\ln\!\bigl(1+\tfrac1x\bigr)=\dfrac{x^2}{x+y}\Bigl(\tfrac1x-\tfrac1{2x^2}+\cdots\Bigr)\to1\). Logo \(f\to e\).

**Atenção ao gabarito do livro:** o gabarito imprime \(-3\) no item 3 e \(1\) no item 8. Para o ponto \((0,0)\) o item 3 vale \(-2\) (o valor \(-3\) corresponderia a \(y\to-1\)), e o item 8 vale \(0\) porque a base é no máximo \(\tfrac12\).

**Resposta:** 1) \(0\); 2) \(2\sqrt6\); 3) \(-2\); 4) \(0\); 5) \(1\); 6) \(0\); 7) \(0\); 8) \(0\); 9) \(e\).
Palavras: exercício 2.13 limites fatoração racionalizar confronto infinito número e limite fundamental

## lv-c2-ex2-13b | exercicio | Exercício 2.13 (itens 10 a 18): mais limites, com caminhos e coordenadas polares
Páginas: livro, p. 79 (gabarito p. 446)
Enunciado:
Calcule: (10) \(\lim\dfrac{xy^2}{x^2+y^2}\); (11) \(\lim_{(x,y)\to(2,2)}\dfrac{x^2-y^2}{x-y}\); (12) \(\lim(x^2+y^2)\cos\dfrac1{xy}\); (13) \(\lim_{x\to0,y\to2}\dfrac{y^3\operatorname{sen}x}{x}\); (14) \(\lim\dfrac{x^2+y^2}{\sqrt{x^2+y^2+1}-1}\); (15) \(\lim_{(1,1)}\dfrac{x^3-y^3}{x-y}\); (16) \(\lim_{(3,3)}\dfrac{x^2-xy}{\sqrt x-\sqrt y}\); (17) \(\lim\dfrac{x^2y}{x^4+y^2}\); (18) \(\lim\dfrac{x^3+xy}{x^2+y^2}\). (Os itens sem ponto indicado são em \((0,0)\).)
Resolução:
**Estratégia:** fatore quando houver \(x-y\) no denominador, use confronto quando houver fator limitado e caminhos diferentes para provar a inexistência.

**Passo 1 (10).** \(\left|\dfrac{xy^2}{x^2+y^2}\right|\le|x|\), pois \(\tfrac{y^2}{x^2+y^2}\le1\). Limite \(0\).

**Passo 2 (11).** Para \(x\ne y\), \(\dfrac{x^2-y^2}{x-y}=x+y\to4\).

**Passo 3 (12).** \(|\cos(\cdot)|\le1\), então \(|f|\le x^2+y^2\to0\). Limite \(0\).

**Passo 4 (13).** \(y^3\to8\) e \(\dfrac{\operatorname{sen}x}{x}\to1\). Limite \(8\).

**Passo 5 (14).** Multiplique por \(\sqrt{x^2+y^2+1}+1\): \(\dfrac{(x^2+y^2)(\sqrt{x^2+y^2+1}+1)}{x^2+y^2}=\sqrt{x^2+y^2+1}+1\to2\).

**Passo 6 (15).** \(x^3-y^3=(x-y)(x^2+xy+y^2)\). Limite \(3\).

**Passo 7 (16).** \(x^2-xy=x(x-y)=x(\sqrt x-\sqrt y)(\sqrt x+\sqrt y)\). O quociente é \(x(\sqrt x+\sqrt y)\to3\cdot2\sqrt3=6\sqrt3\).

**Passo 8 (17).** Pela reta \(y=kx\): \(\dfrac{kx^3}{x^4+k^2x^2}=\dfrac{kx}{x^2+k^2}\to0\). Mas pela parábola \(y=kx^2\): \(\dfrac{kx^4}{x^4+k^2x^4}=\dfrac{k}{1+k^2}\). Com \(k=1\) o valor é \(\tfrac12\). Os caminhos dão valores diferentes: **o limite não existe**.

**Passo 9 (18).** Em \(y=0\): \(x\to0\). Em \(y=x\): \(\dfrac{x^3+x^2}{2x^2}\to\tfrac12\). Valores diferentes: **o limite não existe**.

**Atenção ao gabarito do livro:** o gabarito imprime \(0\) no item 11 (o valor é \(4\)) e \(0\) no item 17 (o limite não existe, como mostra a parábola \(y=x^2\)). Os demais itens batem com o gabarito.

**Resposta:** 10) \(0\); 11) \(4\); 12) \(0\); 13) \(8\); 14) \(2\); 15) \(3\); 16) \(6\sqrt3\); 17) não existe; 18) não existe.
Palavras: exercício 2.13 limites inexistência parábola y=x² caminhos fatoração a³-b³ conjugado

## lv-c2-ex2-14 | exercicio | Exercício 2.14: limite de 2xy/(x²+y²) com coordenadas polares
Páginas: livro, p. 79 (gabarito p. 446)
Enunciado:
Calcule \(\displaystyle\lim_{(x,y)\to(0,0)}\dfrac{2xy}{x^2+y^2}\) (dica: coordenadas polares).
Resolução:
**Estratégia:** em polares, \(x=r\cos\theta\), \(y=r\operatorname{sen}\theta\), \(r\to0\). Se o resultado depende de \(\theta\), o limite não existe.

**Passo 1.** \(\dfrac{2xy}{x^2+y^2}=\dfrac{2r^2\cos\theta\operatorname{sen}\theta}{r^2}=\operatorname{sen}2\theta\), que não depende de \(r\) mas depende de \(\theta\).

**Passo 2 (confirmação por retas).** Em \(y=kx\): \(\dfrac{2kx^2}{x^2(1+k^2)}=\dfrac{2k}{1+k^2}\). Com \(k=0\) o valor é \(0\), com \(k=1\) é \(1\).

**Resposta:** o limite **não existe**.
Palavras: exercício 2.14 limite coordenadas polares sen 2θ não existe dependência do caminho

## lv-c2-ex2-15 | exercicio | Exercício 2.15: limites em polares ou por caminhos
Páginas: livro, pp. 79-80 (gabarito p. 446)
Enunciado:
Calcule, se existirem: (1) \(\lim\dfrac{x^3}{x^2+y^2}\); (2) \(\lim\dfrac{y^2}{x^2+y^2}\); (3) \(\lim\dfrac{x^3\cos(x^2+y)+xy^2}{x+2x^3y^2}\) (dica: polares ou teorema 2.4). Todos em \((0,0)\).
Resolução:
**Estratégia:** polares quando o limitante não depende de \(\theta\); caminhos quando se desconfia que não existe.

**Passo 1 (item 1).** \(\dfrac{x^3}{x^2+y^2}=r\cos^3\theta\) e \(|r\cos^3\theta|\le r\to0\). Limite \(0\).

**Passo 2 (item 2).** \(\dfrac{y^2}{x^2+y^2}=\operatorname{sen}^2\theta\). Em \(x=0\) vale \(1\); em \(y=x\) vale \(\tfrac12\). Não existe.

**Passo 3 (item 3).** Fatore \(x\): numerador \(x\,(x^2\cos(x^2+y)+y^2)\), denominador \(x\,(1+2x^2y^2)\). Para \(x\ne0\) fica \(\dfrac{x^2\cos(x^2+y)+y^2}{1+2x^2y^2}\), cujo numerador tende a \(0\) e cujo denominador tende a \(1\). Limite \(0\).

**Observação:** a leitura do denominador do item 3 vem do texto extraído do PDF. O gabarito (\(0\)) bate com a fatoração acima.

**Resposta:** 1) \(0\); 2) não existe; 3) \(0\).
Palavras: exercício 2.15 limites coordenadas polares caminhos x=0 y=x teorema confronto

## lv-c2-ex2-16 | exercicio | Exercício 2.16: mostrar que o limite não existe com caminhos distintos
Páginas: livro, p. 80 (gabarito p. 447)
Enunciado:
Mostre, por caminhos, que não há limite na origem de: (1) \(f=-\dfrac{2x}{\sqrt{x^2+y^2}}\); (2) \(f=\dfrac{2x^2}{xy+y^2}\).
Resolução:
**Estratégia:** escolha duas famílias de caminhos que deem valores diferentes.

**Passo 1 (item 1).** Em \(y=kx\) com \(x>0\): \(f=-\dfrac{2x}{x\sqrt{1+k^2}}=-\dfrac2{\sqrt{1+k^2}}\). O valor depende de \(k\): \(k=0\) dá \(-2\); \(k=1\) dá \(-\sqrt2\). Não existe.

**Passo 2 (item 2).** Em \(x=0\): \(f=0\). Em \(x=y\): \(f=\dfrac{2y^2}{2y^2}=1\). Valores diferentes: não existe. (Em \(x=-y\) o denominador é zero, e o gabarito usa esse caminho para ver que \(f\) é ilimitada perto dele.)

**Resposta:** nos dois casos o limite não existe.
Palavras: exercício 2.16 inexistência do limite caminhos y=kx x=y x=0

## lv-c2-ex2-17 | exercicio | Exercício 2.17: região de continuidade
Páginas: livro, p. 80 (gabarito p. 447)
Enunciado:
Encontre a região onde é contínua: (1) \(f=\dfrac{2xy}{x^2+y^2}\) para \((x,y)\ne(0,0)\) e \(f(0,0)=0\); (2) \(\dfrac{x+y}{x-y}\); (3) \(\sqrt{x^2+y^2-1}\) em \(\mathbb R^3\); (4) \(f=5\) se \(x^2+y^2\le1\) e \(f=0\) se \(x^2+y^2>1\).
Resolução:
**Estratégia:** funções racionais, raízes e compostas são contínuas onde estão definidas. Examine os pontos de definição por partes e os de divisão por zero.

**Passo 1 (item 1).** Fora da origem é um quociente de polinômios com denominador não nulo: contínua. Na origem, por \(y=x\): \(f=1\ne f(0,0)=0\) (e o limite nem existe, como no Exercício 2.14). Região: \(\mathbb R^2\setminus\{(0,0)\}\).

**Passo 2 (item 2).** Contínua onde \(x\ne y\): \(\mathbb R^2\setminus\{(x,x)\}\).

**Passo 3 (item 3).** Precisa de \(x^2+y^2\ge1\), com \(z\) livre. Contínua em \(\{x^2+y^2\ge1\}\subset\mathbb R^3\).

**Passo 4 (item 4).** Em cada região aberta a função é constante, portanto contínua. Na circunferência \(x^2+y^2=1\), o valor é \(5\) mas o limite pelo lado de fora é \(0\): descontínua. Região: \(\mathbb R^2\setminus\{x^2+y^2=1\}\).

**Resposta:** 1) \(\mathbb R^2\setminus\{0\}\); 2) \(\mathbb R^2\setminus\{y=x\}\); 3) \(x^2+y^2\ge1\); 4) \(\mathbb R^2\setminus\{x^2+y^2=1\}\).
Palavras: exercício 2.17 continuidade região de continuidade função por partes descontinuidade na circunferência

## lv-c2-ex2-18-20 | exercicio | Exercícios 2.18 a 2.20: pontos de continuidade e de descontinuidade
Páginas: livro, pp. 80-81 (gabarito p. 447)
Enunciado:
2.18: onde são contínuas (1) \(\cos(x-y)\); (2) \(\ln(x^2+y^2)\); (3) \(\sqrt{x^2+y^2+1}\). 2.19: pontos de descontinuidade de (1) \(z=\dfrac{x^2y+2x}{x-y^3}\); (2) \(w=\ln\sqrt{x^2+y^2+z^2}\); (3) \(z=\cos\dfrac1{xy}\); (4) \(z=\dfrac{2x}{x-y}\). 2.20: \(f=\sqrt{1-x^2-y^2}\) se \(x^2+y^2\le1\) e \(f=0\) se \(x^2+y^2>1\) é contínua?
Resolução:
**Estratégia:** identifique onde a fórmula não está definida; em funções por partes, compare os limites laterais na fronteira.

**Passo 1 (2.18).** (1) Em todo \(\mathbb R^2\). (2) Em \(\mathbb R^2\setminus\{(0,0)\}\), porque \(\ln\) exige argumento positivo. (3) Em todo \(\mathbb R^2\) (o radicando é \(\ge1\)). O gabarito diz \(\mathbb R^3\) por engano de digitação: a função é de duas variáveis.

**Passo 2 (2.19).** (1) A curva \(x=y^3\) (denominador nulo). (2) A origem \((0,0,0)\). (3) Os eixos coordenados \(xy=0\). (4) A reta \(x=y\).

**Passo 3 (2.20).** Dentro do disco, \(f\) é contínua; fora, é constante. Na circunferência, \(f\to\sqrt{1-1}=0\) por dentro, e vale \(0\) por fora e na própria circunferência. Os três valores coincidem: a função é **contínua em todo \(\mathbb R^2\)**.

**Resposta:** 2.18) \(\mathbb R^2\); \(\mathbb R^2\setminus\{0\}\); \(\mathbb R^2\); 2.19) \(x=y^3\); origem; eixos; \(x=y\); 2.20) contínua.
Palavras: exercício 2.18 2.19 2.20 continuidade descontinuidade ln raiz função por partes disco
