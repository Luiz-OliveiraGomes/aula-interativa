/* Aula Interativa (prévia 8081): questões do quiz de Superfícies quádricas. Mesmo formato de js/quiz-data.js. */
window.AULA_QUIZ_SOURCE = (window.AULA_QUIZ_SOURCE || '') + '\n' + String.raw`
@ superficies-quadricas
? A superfície \(\dfrac{x^2}{4}+\dfrac{y^2}{9}-z^2=1\) é um:
- Elipsoide
+ Hiperboloide de uma folha
- Hiperboloide de duas folhas
- Cone
> Há três termos quadráticos, igualados a \(1\), com exatamente um sinal negativo.
> Esse é o padrão do hiperboloide de uma folha; o eixo é o da variável com sinal negativo, aqui o eixo \(z\).
> Conferindo: os cortes \(z=k\) dão \(\frac{x^2}{4}+\frac{y^2}{9}=1+k^2\), elipses para todo \(k\).
& Elaborada para a plataforma
? A superfície \(z=x^2+\dfrac{y^2}{4}\) é um:
+ Paraboloide elíptico
- Paraboloide hiperbólico
- Cone
- Hiperboloide de uma folha
> Uma variável aparece no primeiro grau (\(z\)) e as outras duas ao quadrado, com o mesmo sinal.
> Esse é o paraboloide elíptico \(\frac{z}{c}=\frac{x^2}{a^2}+\frac{y^2}{b^2}\) com \(c=1\), \(a=1\), \(b=2\); o eixo é o eixo \(z\).
> Cortes \(z=k>0\) são elipses e cortes verticais são parábolas.
& Elaborada para a plataforma
? A superfície \(z=y^2-x^2\) é um:
- Paraboloide elíptico
+ Paraboloide hiperbólico
- Cone
- Hiperboloide de duas folhas
> Uma variável no primeiro grau e as outras duas ao quadrado, com sinais opostos: paraboloide hiperbólico (sela).
> Cortes \(z=k\neq0\) são hipérboles; o corte \(z=0\) é o par de retas \(y=\pm x\).
& Elaborada para a plataforma
? A superfície \(-x^2-y^2+\dfrac{z^2}{4}=1\) é um:
- Hiperboloide de uma folha
+ Hiperboloide de duas folhas
- Elipsoide
- Paraboloide elíptico
> Três termos quadráticos igualados a \(1\), com dois sinais negativos: hiperboloide de duas folhas.
> Os cortes \(z=k\) dão \(x^2+y^2=\frac{k^2}{4}-1\), que só existem se \(|k|\ge2\): por isso há duas folhas separadas.
& Elaborada para a plataforma
? A superfície \(x^2+y^2=z^2\) é um:
+ Cone
- Paraboloide elíptico
- Hiperboloide de uma folha
- Cilindro
> Os três termos são quadráticos e não há termo constante: \(z^2=x^2+y^2\) é um cone (com \(a=b=c=1\)).
> Cada corte \(z=k\) é a circunferência \(x^2+y^2=k^2\), que se reduz ao vértice quando \(k=0\).
& Elaborada para a plataforma
? A superfície \(4x^2+9y^2+36z^2=36\) é um:
+ Elipsoide
- Hiperboloide de uma folha
- Cone
- Paraboloide elíptico
> Dividindo por \(36\): \(\frac{x^2}{9}+\frac{y^2}{4}+z^2=1\).
> Todos os termos são positivos e a equação é igual a \(1\): elipsoide com semieixos \(a=3\), \(b=2\), \(c=1\).
& Elaborada para a plataforma
? No elipsoide \(\dfrac{x^2}{9}+\dfrac{y^2}{4}+z^2=1\), qual é o comprimento do maior semieixo da elipse obtida no corte \(z=0\)?
# 3 || 3
> Com \(z=0\): \(\frac{x^2}{9}+\frac{y^2}{4}=1\).
> É uma elipse com semieixos \(3\) (na direção \(x\)) e \(2\) (na direção \(y\)). O maior é \(3\).
& Elaborada para a plataforma
? No paraboloide \(z=x^2+y^2\), o corte \(z=4\) é uma circunferência. Qual é o seu raio?
# 2 || 2
> Com \(z=4\): \(x^2+y^2=4\).
> É uma circunferência de centro no eixo \(z\) e raio \(\sqrt4=2\).
& Elaborada para a plataforma
? No hiperboloide \(-x^2-y^2+z^2=1\), qual é o menor valor positivo de \(k\) para o qual o plano \(z=k\) toca a superfície?
# 1 || 1
> O corte \(z=k\) dá \(x^2+y^2=k^2-1\).
> Só há pontos se \(k^2-1\ge0\), isto é, \(|k|\ge1\). Para \(k=1\), o corte é um único ponto, o vértice \((0,0,1)\).
& Elaborada para a plataforma
? O corte do cone \(z^2=x^2+y^2\) pelo plano \(x=0\) é:
- Uma hipérbole
+ Um par de retas concorrentes
- Uma parábola
- Uma circunferência
> Com \(x=0\): \(z^2=y^2\), ou seja, \(z=y\) ou \(z=-y\).
> São duas retas que se cruzam na origem, o vértice do cone. Para \(x=k\neq0\), o corte seria a hipérbole \(z^2-y^2=k^2\).
& Elaborada para a plataforma
? Completando quadrados, a superfície \(x^2+y^2-z^2-2z=0\) é um:
- Cone com vértice na origem
+ Hiperboloide de duas folhas com centro em \((0,0,-1)\)
- Hiperboloide de uma folha com centro em \((0,0,1)\)
- Paraboloide elíptico
> \(z^2+2z=(z+1)^2-1\), então a equação fica \(x^2+y^2-(z+1)^2+1=0\).
> Reorganizando: \(-x^2-y^2+(z+1)^2=1\).
> É o hiperboloide de duas folhas \(-\frac{x^2}{a^2}-\frac{y^2}{b^2}+\frac{z^2}{c^2}=1\) com \(a=b=c=1\), deslocado para o centro \((0,0,-1)\).
& Elaborada para a plataforma
? No hiperboloide de uma folha \(x^2+y^2-z^2=1\), o corte pelo plano \(x=1\) é:
- Uma hipérbole
+ Um par de retas concorrentes
- Uma elipse
- Vazio
> Com \(x=1\): \(1+y^2-z^2=1\), ou seja, \(y^2=z^2\), que dá \(z=\pm y\).
> São duas retas: o hiperboloide de uma folha contém retas (é uma superfície regrada). Para \(|k|\neq1\), o corte \(x=k\) é uma hipérbole.
& Elaborada para a plataforma

? Segundo o livro, a superfície \(z=4-x^2-4y^2\) (Exercício 2.7) é:
+ Um paraboloide elíptico com concavidade para baixo e vértice em \((0,0,4)\)
- Um paraboloide hiperbólico
- Um elipsoide
- Um cone com vértice em \((0,0,4)\)
> Escreva \(\frac{z-4}{-1}=x^2+\frac{y^2}{1/4}\): uma variável no primeiro grau e duas ao quadrado, com o mesmo sinal.
> Os cortes \(z=k<4\) são as elipses \(x^2+4y^2=4-k\); o maior valor de \(z\) é \(4\), atingido em \((0,0)\).
& Livro Cálculo III, Exercício 2.7 (5)
? A superfície \(z=2\sqrt{x^2+y^2}\) (Exercício 2.7) é:
+ A metade superior de um cone
- Um paraboloide elíptico
- A folha superior de um hiperboloide de duas folhas
- Um cilindro circular
> Elevando ao quadrado: \(z^2=4(x^2+y^2)\), isto é, \(\frac{z^2}{4}=x^2+y^2\), um cone.
> Como a raiz é não negativa, \(z\ge0\): só a metade superior.
& Livro Cálculo III, Exercício 2.7 (7)
? A superfície \(z=-\sqrt{x^2+y^2+1}\) (Exercício 2.7) é:
- A metade inferior de um cone
+ A folha inferior de um hiperboloide de duas folhas
- Um hiperboloide de uma folha
- Um paraboloide elíptico voltado para baixo
> Elevando ao quadrado: \(z^2=x^2+y^2+1\), ou seja, \(-x^2-y^2+z^2=1\): hiperboloide de duas folhas.
> O sinal de menos diante da raiz dá \(z\le-1\): só a folha de baixo, com vértice em \((0,0,-1)\).
& Livro Cálculo III, Exercício 2.7 (8)
? O livro (Exemplo 1.39) observa que uma destas superfícies é um conjunto compacto (fechado e limitado). Qual?
+ Elipsoide
- Paraboloide elíptico
- Hiperboloide de uma folha
- Cilindro elíptico
> Compacto em \(\mathbb{R}^3\) significa fechado e limitado.
> O elipsoide cabe numa caixa \(|x|\le a\), \(|y|\le b\), \(|z|\le c\). Paraboloides, hiperboloides e cilindros são ilimitados, logo não são compactos.
& Livro Cálculo III, Exemplo 1.39
? A superfície de nível \(8x^2+3y^2-25z^2=k\), com \(k>0\) (Exercício 2.8), é:
+ Um hiperboloide de uma folha com eixo \(z\)
- Um hiperboloide de duas folhas com eixo \(z\)
- Um elipsoide
- Um cone
> Dividindo por \(k>0\): \(\frac{x^2}{k/8}+\frac{y^2}{k/3}-\frac{z^2}{k/25}=1\).
> Três quadrados igualados a \(1\) com um único sinal negativo, o de \(z\): hiperboloide de uma folha em torno do eixo \(z\).
& Livro Cálculo III, Exercício 2.8 (4)
? Qual é o maior valor de \(z\) na superfície \(z=4-x^2-y^2\) (Exemplo 2.17)?
# 4 || 4
> Como \(x^2+y^2\ge0\), vale \(z=4-(x^2+y^2)\le4\), com igualdade em \((0,0)\).
> A imagem da função é \((-\infty,4]\) e o vértice do paraboloide é \((0,0,4)\).
& Livro Cálculo III, Exemplo 2.17
? Classifique a superfície \(\dfrac{x^2}{9}+\dfrac{y^2}{4}=1\) no espaço.
- Elipsoide
+ Cilindro elíptico com geratrizes paralelas a \(z\)
- Cone elíptico
- Paraboloide elíptico
> A equação restringe \(x\) e \(y\) a uma elipse, mas deixa \(z\) livre.
> Cada ponto dessa elipse gera uma reta paralela ao eixo \(z\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 2.2.2–2.2.3.
? Em \(\dfrac{x^2}{4}-y^2=1\), o que aparece no corte pelo plano \(x=3\)?
+ Duas retas paralelas a \(z\)
- Uma hipérbole
- Uma reta só
- Um corte vazio
> Substituindo \(x=3\), obtemos \(y^2=9/4-1=5/4\).
> Há dois valores de \(y\), e \(z\) continua livre em cada um deles.
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 2.2.2–2.2.3.
? Qual equação descreve um cilindro parabólico cujas geratrizes são paralelas a \(y\)?
- \(z=x^2+y^2\)
- \(y=x^2+z^2\)
+ \(z=2x^2\)
- \(z^2=x^2+y^2\)
> A ausência de \(y\) deixa essa coordenada livre.
> No plano \(y=0\), a equação \(z=2x^2\) é uma parábola que se repete para todo \(y\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 2.2.2–2.2.3.
? No elipsoide \(\dfrac{x^2}{4}+y^2+\dfrac{z^2}{9}=1\), qual é o corte \(z=3\)?
- Uma elipse de semieixos \(2\) e \(1\)
- Uma circunferência
- Um corte vazio
+ O ponto \((0,0,3)\)
> Em \(z=3\), o termo \(z^2/9\) vale \(1\).
> Assim \(x^2/4+y^2=0\), o que força \(x=y=0\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 2.2.2–2.2.3.
? Qual equação representa um hiperboloide de duas folhas com eixo ao longo de \(x\)?
+ \(x^2-y^2-z^2=1\)
- \(x^2+y^2-z^2=1\)
- \(x^2-y^2-z^2=0\)
- \(x^2+y^2+z^2=1\)
> Em \(x^2-y^2-z^2=1\), vale \(x^2=1+y^2+z^2\).
> Portanto há uma folha em \(x\ge1\) e outra em \(x\le-1\), separadas pela faixa \(|x|<1\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 2.2.2–2.2.3.

@ curvas-de-nivel
? Qual é o nível 4 de x² + y²?
+ Círculo de raio 2
- Círculo de raio 4
- Uma esfera
> O quadrado do raio é 4.
& Elaborada para a plataforma
? Qual é o nível −1 de x² + y²?
+ Conjunto vazio
- A origem
- Círculo unitário
> Uma soma de quadrados é não negativa.
& Elaborada para a plataforma
? As curvas de nível de \(f(x,y)=x^2+y^2\) são circunferências centradas na origem. Qual é o raio da curva de nível \(k=9\)?
# 3 || 3
> A curva de nível \(k\) é \(x^2+y^2=k\), circunferência de raio \(\sqrt k\) (para \(k\ge0\)).
> Para \(k=9\): raio \(\sqrt9=3\).
& Livro Cálculo III, Exemplo 2.12
? Para \(f(x,y)=xy\), a curva de nível \(k=0\) é:
- A hipérbole \(y=\frac1x\)
+ O par de retas \(x=0\) e \(y=0\)
- O ponto \((0,0)\)
- O conjunto vazio
> \(xy=0\) exige \(x=0\) ou \(y=0\): são os dois eixos coordenados.
> Para \(k\neq0\), as curvas \(y=\frac kx\) são hipérboles.
& Livro Cálculo III, Exemplo 2.13
? No gráfico de \(z=4-x^2-y^2\), qual é o raio da curva de nível \(k=-5\)?
# 3 || 3
> A curva de nível \(k\) é \(x^2+y^2=4-k\), circunferência de raio \(\sqrt{4-k}\).
> Para \(k=-5\): \(\sqrt{9}=3\).
& Livro Cálculo III, Exemplo 2.17
? Para \(z=4-x^2-y^2\), a curva de nível \(k=4\) é:
+ Um único ponto, a origem
- Uma circunferência de raio \(2\)
- O conjunto vazio
- Uma reta
> \(4-x^2-y^2=4\) dá \(x^2+y^2=0\), que só vale em \((0,0)\).
> No gráfico, é o vértice \((0,0,4)\); acima disso (\(k>4\)) não há curva de nível.
& Livro Cálculo III, Exemplo 2.17
? Para \(u(x,y)=e^{x^2-y^2/4}\), a curva de nível \(k=1\) é:
+ O par de retas \(x=\pm\frac y2\)
- Uma hipérbole aberta ao longo do eixo \(x\)
- Uma circunferência
- O conjunto vazio
> \(e^{x^2-y^2/4}=1\iff x^2-\frac{y^2}{4}=\ln1=0\iff x=\pm\frac y2\).
> Para \(0<k<1\) as curvas são hipérboles abertas ao longo do eixo \(y\); para \(k>1\), ao longo do eixo \(x\).
& Livro Cálculo III, Exemplo 2.15
? As curvas de nível de \(z=e^{y^2}\) com \(k>1\) são:
+ Pares de retas paralelas ao eixo \(x\), \(y=\pm\sqrt{\ln k}\)
- Circunferências de raio \(\ln k\)
- Parábolas com vértice no eixo \(y\)
- Retas paralelas ao eixo \(y\)
> \(e^{y^2}=k\iff y^2=\ln k\iff y=\pm\sqrt{\ln k}\), para qualquer \(x\).
> Para \(k=1\) a curva é a reta \(y=0\); para \(k<1\) não há curva, pois a imagem é \([1,\infty)\).
& Livro Cálculo III, Exemplo 2.19
? As curvas de nível de \(f(x,y)=x^2+3y^2\), com \(k>0\), são:
+ Elipses centradas na origem
- Hipérboles
- Circunferências
- Parábolas
> \(x^2+3y^2=k\iff\frac{x^2}{k}+\frac{y^2}{k/3}=1\), elipses com semieixos \(\sqrt k\) e \(\sqrt{k/3}\).
> Para \(k=0\) a curva é só a origem; para \(k<0\) é vazia.
& Livro Cálculo III, Exercício 2.5 (1)
? As curvas de nível de \(f(x,y)=y^2-x^2\) são:
+ Hipérboles para \(k\neq0\) e o par de retas \(y=\pm x\) para \(k=0\)
- Elipses para todo \(k\)
- Parábolas para \(k>0\)
- Circunferências para \(k>0\)
> \(y^2-x^2=k\) com \(k\neq0\) é uma hipérbole (aberta ao longo de \(y\) se \(k>0\), de \(x\) se \(k<0\)).
> Para \(k=0\): \(y^2=x^2\), isto é, \(y=\pm x\).
& Livro Cálculo III, Exercício 2.5 (2)
? As curvas de nível de \(f(x,y)=x-2y\) são:
+ Retas paralelas de inclinação \(\frac12\)
- Retas que passam pela origem
- Circunferências
- Hipérboles
> \(x-2y=k\iff y=\frac x2-\frac k2\): todas têm inclinação \(\frac12\) e mudam só o coeficiente linear.
> O gráfico de \(f\) é um plano, por isso os cortes horizontais são retas paralelas.
& Livro Cálculo III, Exercício 2.5 (7)
? Qual é o nível \(k\) da curva de nível de \(f(x,y)=x^2\operatorname{arctg}y\) que passa por \(M(4,1)\)?
# 4pi || 4\pi
> O nível é o valor de \(f\) no ponto: \(k=f(4,1)=16\cdot\operatorname{arctg}1=16\cdot\frac\pi4\).
> Logo \(k=4\pi\), e a curva é \(x^2\operatorname{arctg}y=4\pi\).
& Livro Cálculo III, Exercício 2.6 (1)
? Para \(f(x,y)=\dfrac{x+y}{1+x^2+y^2}\), a curva de nível \(k=0\) é:
+ A reta \(y=-x\)
- Uma circunferência centrada na origem
- O par de retas \(x=0\) e \(y=0\)
- O conjunto vazio
> Como o denominador nunca se anula, \(f=0\iff x+y=0\iff y=-x\).
> Para \(k\neq0\), completando quadrados, as curvas são circunferências de centro \(\left(\frac1{2k},\frac1{2k}\right)\).
& Livro Cálculo III, Exemplo 2.14
? Segundo a Definição 2.6 do livro, a curva de nível de altura \(k\) de \(z=f(x,y)\) é:
+ A projeção no plano \(xy\) da interseção do plano \(z=k\) com o gráfico de \(f\)
- A interseção do gráfico de \(f\) com o plano \(x=k\)
- O gráfico de \(f\) deslocado de \(k\) unidades
- O conjunto dos pontos em que \(f\) tem derivada nula
> A curva de nível é o conjunto \(\{(x,y): f(x,y)=k\}\), com \(k\) na imagem de \(f\).
> É o corte horizontal \(z=k\) do gráfico, projetado no plano \(xy\), como as curvas de um mapa topográfico.
& Livro Cálculo III, Definição 2.6
? Em \(f(x,y)=x^2+4y^2\), quais são os semieixos do nível \(k=16\) nas direções \(x\) e \(y\), respectivamente?
- \(2\) e \(4\)
+ \(4\) e \(2\)
- \(16\) e \(4\)
- \(4\) e \(4\)
> Divida \(x^2+4y^2=16\) por \(16\) para obter \(x^2/16+y^2/4=1\).
> Os semieixos são as raízes quadradas dos denominadores, \(4\) e \(2\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 2.2.1.
? Para \(f(x,y)=x^2-y^2\), em que direção abrem os ramos do nível \(k=-4\)?
- Ao longo de \(x\)
- Ao longo da reta \(y=x\)
+ Ao longo de \(y\)
- O nível é vazio
> Reescreva a equação como \(y^2-x^2=4\).
> Como \(y^2=4+x^2\), os dois ramos têm \(|y|\ge2\) e abrem para cima e para baixo no plano \(xy\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 2.2.1.
? Curvas de níveis diferentes da mesma função podem se cruzar no domínio?
- Sim, se as duas curvas forem hipérboles
- Sim, se o cruzamento estiver na origem
- Sim, se a função tiver um máximo
+ Não, porque cada ponto do domínio tem um único valor de \(f\)
> Se \((x_0,y_0)\) pertencesse aos níveis \(k_1\) e \(k_2\), teríamos \(f(x_0,y_0)=k_1=k_2\).
> A hipótese de que os níveis são diferentes impede o cruzamento.
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 2.2.1.
? Para \(f(x,y)=\sqrt{9-x^2-y^2}\), qual é o raio da curva de nível \(k=2\)?
+ \(\sqrt5\)
- \(\sqrt7\)
- \(5\)
- \(2\)
> Como \(k=2\) é não negativo, eleve \(\sqrt{9-x^2-y^2}=2\) ao quadrado.
> O resultado é \(x^2+y^2=5\). Os pontos pertencem ao domínio original, pois \(5\le9\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 2.2.1.
? Para \(f(x,y)=x^2+y^2\), compare os níveis \(k=1,4,9\). Qual é a distância radial entre níveis consecutivos?
+ \(1\) em ambos os intervalos
- \(3\) entre os primeiros e \(5\) entre os últimos
- \(2\) em ambos os intervalos
- \(4\) em ambos os intervalos
> Calcule os raios como \(\sqrt k\): eles são \(1,2,3\).
> O espaçamento radial entre esses contornos é \(2-1=3-2=1\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 2.2.1.

@ superficies-de-nivel
? Qual é o nível 9 de x² + y² + z²?
+ Esfera de raio 3
- Bola maciça de raio 3
- Esfera de raio 9
> A igualdade fixa a distância à origem em 3.
& Elaborada para a plataforma
? Qual é o raio do corte dessa esfera por z = 2?
+ √5
- 5
- 3
> Substitua z = 2 para obter x² + y² = 5.
& Elaborada para a plataforma
? As superfícies de nível de \(f(x,y,z)=x^2+y^2+z^2\) são esferas. Qual é o raio da superfície de nível \(k=4\)?
# 2 || 2
> A superfície de nível \(k\) é \(x^2+y^2+z^2=k\), esfera de centro na origem e raio \(\sqrt k\).
> Para \(k=4\): raio \(2\).
& Livro Cálculo III, Exemplo 2.20
? As superfícies de nível de \(f(x,y,z)=e^{-x+2y}\) são:
+ Planos paralelos com vetor normal \((-1,2,0)\)
- Esferas centradas na origem
- Cilindros parabólicos
- Planos que passam pela origem
> \(e^{-x+2y}=k\) (com \(k>0\)) \(\iff -x+2y=\ln k\), com \(z\) livre.
> São planos \(-x+2y+0z=\ln k\), todos com o mesmo normal \((-1,2,0)\).
& Livro Cálculo III, Exemplo 2.21
? As superfícies de nível de \(w=\sqrt{x^2-2y}\) são:
+ Cilindros parabólicos \(x^2=2\left(y+\frac{k^2}{2}\right)\), com \(z\) livre
- Esferas de raio \(k\)
- Paraboloides de revolução
- Planos paralelos
> \(\sqrt{x^2-2y}=k\) (com \(k\ge0\)) \(\iff x^2-2y=k^2\iff x^2=2\left(y+\frac{k^2}2\right)\).
> Como \(z\) não aparece, cada parábola do plano \(xy\) é "arrastada" ao longo do eixo \(z\): um cilindro parabólico.
& Livro Cálculo III, Exemplo 2.22 (PF ECT 2019.1)
? Para \(f(x,y,z)=\dfrac{1}{\sqrt{ab-ax^2-by^2}}\) com \(a=1\) e \(b=4\), qual é o menor valor da imagem de \(f\)?
# 1/2 || \tfrac12
> Como \(ax^2+by^2\ge0\), o radicando satisfaz \(0<ab-ax^2-by^2\le ab\).
> Logo \(f\ge\frac1{\sqrt{ab}}\) e \(\operatorname{Im}(f)=\left[\frac1{\sqrt{ab}},\infty\right)\). Com \(ab=4\): \(\frac12\).
& Livro Cálculo III, Exemplo 2.23
? As superfícies de nível de \(f(x,y,z)=4x^2+y^2+6z^2\), com \(k>0\), são:
+ Elipsoides centrados na origem
- Hiperboloides de uma folha
- Cones
- Esferas
> \(4x^2+y^2+6z^2=k\iff\frac{x^2}{k/4}+\frac{y^2}{k}+\frac{z^2}{k/6}=1\).
> Todos os termos positivos e igualados a \(1\): elipsoide. Para \(k=0\) é só a origem.
& Livro Cálculo III, Exercício 2.8 (2)
? Para \(f(x,y,z)=x^2+z^2-y^2\), a superfície de nível \(k=-1\) é:
+ Um hiperboloide de duas folhas com eixo \(y\)
- Um hiperboloide de uma folha com eixo \(y\)
- Um cone
- Um elipsoide
> \(x^2+z^2-y^2=-1\iff -x^2+y^2-z^2=1\): dois sinais negativos, hiperboloide de duas folhas.
> O eixo é o da variável com sinal positivo, \(y\). Para \(k=0\) seria um cone e para \(k>0\), um hiperboloide de uma folha.
& Livro Cálculo III, Exercício 2.8 (3)
? As superfícies de nível de \(f(x,y,z)=x-y+z\) são:
+ Planos paralelos com vetor normal \((1,-1,1)\)
- Retas paralelas
- Esferas
- Cilindros
> \(x-y+z=k\) é a equação de um plano com normal \((1,-1,1)\).
> Variando \(k\), obtemos uma família de planos paralelos.
& Livro Cálculo III, Exercício 2.8 (7)
? As superfícies de nível de \(f(x,y,z)=x^2-y^2\) são:
+ Cilindros hiperbólicos (\(k\neq0\)) e o par de planos \(y=\pm x\) (\(k=0\))
- Hiperboloides de uma folha
- Cones
- Paraboloides hiperbólicos
> \(x^2-y^2=k\) é uma hipérbole no plano \(xy\) quando \(k\neq0\); como \(z\) não aparece, ela é estendida ao longo do eixo \(z\).
> Para \(k=0\): \(y=\pm x\), com \(z\) livre, dois planos.
& Livro Cálculo III, Exercício 2.8 (13)
? Para \(f(x,y,z)=e^{x+1}\), a superfície de nível \(k=e^2\) é o plano \(x=c\). Quanto vale \(c\)?
# 1 || 1
> \(e^{x+1}=e^2\iff x+1=2\iff x=1\).
> As superfícies de nível são os planos \(x=\ln k-1\), perpendiculares ao eixo \(x\).
& Livro Cálculo III, Exercício 2.8 (9)
? As superfícies de nível de \(w=4-x^2-y^2-z\) são paraboloides \(z=(4-k)-x^2-y^2\). Qual é a altura do vértice da superfície de nível \(w=1\)?
# 3 || 3
> \(4-x^2-y^2-z=1\iff z=3-x^2-y^2\).
> É um paraboloide voltado para baixo, com vértice em \((0,0,3)\).
& Livro Cálculo III, Exemplo 2.24
? Que conjunto representa o nível \(k=0\) de \(F=x^2+4y^2+9z^2\)?
- Uma superfície elipsoidal de volume positivo
+ Somente a origem
- O plano \(z=0\)
- O conjunto vazio
> Cada termo é não negativo.
> A soma zera apenas se \(x=y=z=0\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 2.2.3.
? No nível \(F=16\) de \(F=x^2+4y^2+z^2\), quais são os semieixos do corte \(z=2\) nas direções \(x\) e \(y\)?
- \(4\) e \(2\)
- \(12\) e \(3\)
+ \(2\sqrt3\) e \(\sqrt3\)
- \(2\sqrt3\) e \(2\sqrt3\)
> Fixe \(z=2\), obtendo \(x^2+4y^2=12\).
> Escreva \(x^2/12+y^2/3=1\) e extraia a raiz dos dois denominadores.
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 2.2.3.
? Qual é o plano de nível que passa por \((2,1,-1)\) para \(F(x,y,z)=2x-y+3z\)?
+ \(2x-y+3z=0\)
- \(2x-y+3z=2\)
- \(2x-y+3z=6\)
- \(x+y+z=0\)
> Avalie \(F(2,1,-1)=4-1-3=0\).
> Fixar esse valor da função dá o plano desejado.
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 2.2.3.
? Para \(F(x,y,z)=x^2+y^2-z\), como o vértice muda quando o nível passa de \(k=1\) para \(k=3\)?
- Sobe duas unidades
+ Desce duas unidades
- Move-se duas unidades no eixo \(x\)
- Fica fixo na origem
> Isole \(z=x^2+y^2-k\).
> O vértice está em \((0,0,-k)\), portanto passa da altura \(-1\) para \(-3\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 2.2.3.
? Se \(F=x^2+y^2+z^2\), qual condição garante que o corte do nível \(k>0\) em \(z=z_0\) seja um círculo de raio positivo?
- \(|z_0|>\sqrt{k}\)
- \(z_0=\sqrt{k}\)
- \(z_0=k\)
+ \(|z_0|<\sqrt{k}\)
> O corte satisfaz \(x^2+y^2=k-z_0^2\).
> Para um círculo de raio positivo, o lado direito precisa ser estritamente positivo.
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 2.2.3.

@ derivadas-parciais
? Quanto vale fₓ(2,1) para f(x,y) = x²y + 3y?
+ 4
- 7
- 2
> Derive com y fixo: fₓ = 2xy. Depois substitua o ponto.
& Elaborada para a plataforma
? Qual é fᵧ para f(x,y) = x²y + 3y?
+ x² + 3
- 2xy
- x²y
> Trate x como constante e derive os termos lineares em y.
& Elaborada para a plataforma
? Para \(f(x,y)=3x^2+xy-y^2\), quanto vale \(f_y(2,1)\)?
- \(12\)
- \(13\)
+ \(0\)
- \(2\)
> Com \(x\) fixo, \(\partial_y(3x^2)=0\), \(\partial_y(xy)=x\) e \(\partial_y(-y^2)=-2y\).
> Assim \(f_y(2,1)=2-2=0\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 3.1, 3.1.1 e 3.7.
? Se \(F(x,y,z)=x^2y+yz^3-4xyz\), qual é \(F_z\)?
- \(2xy-4yz\)
+ \(3yz^2-4xy\)
- \(x^2+z^3-4xz\)
- \(3z^2-4x\)
> Trate \(x\) e \(y\) como constantes ao derivar em \(z\).
> O primeiro termo zera, \(yz^3\) dá \(3yz^2\) e \(-4xyz\) dá \(-4xy\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 3.1, 3.1.1 e 3.7.
? Qual corte do gráfico \(z=f(x,y)\) fornece a inclinação \(f_x(2,3)\)?
+ \(y=3\)
- \(x=2\)
- \(z=3\)
- \(y=2\)
> A derivada em \(x\) mede o movimento ao longo de \(x\) com \(y\) fixo.
> Logo, use a tangente à curva \(z=f(x,3)\) no ponto de abscissa \(2\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 3.1, 3.1.1 e 3.7.
? Para \(f(x,y)=x^2y+3y\), quanto vale a inclinação da secante em \(x\) de \((1,1)\) a \((1{,}5,1)\)?
- \(2\)
+ \(2{,}5\)
- \(4\)
- \(5{,}25\)
> Com \(y=1\), o gráfico de corte é \(z=x^2+3\).
> A diferença de alturas é \(5{,}25-4=1{,}25\); dividindo pelo incremento \(0{,}5\), obtemos \(2{,}5\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 3.1, 3.1.1 e 3.7.
? Para \(f(x,y)=x^2+y^2\), calcule \(f_x(a,b)\) pela definição. Qual expressão fica após dividir por \(h\), antes de tomar o limite?
- \(2a\)
- \(2b+h\)
- \(2a+h+b^2\)
+ \(2a+h\)
> O numerador é \((a+h)^2+b^2-(a^2+b^2)=2ah+h^2\).
> Como \(h\ne0\), divida por \(h\) para obter \(2a+h\). O limite é \(2a\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 3.1, 3.1.1 e 3.7.
? Para \(f(x,y)=e^{xy}\), qual é \(f_y(2,0)\)?
+ \(2\)
- \(0\)
- \(1\)
- \(2e^2\)
> Pela regra da cadeia, \(f_y=x e^{xy}\).
> Substituir \((2,0)\) dá \(2e^0=2\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 3.1, 3.1.1 e 3.7.
? Para \(f(x,y)=\ln(x^2+y)\), qual é \(f_x(1,3)\)?
- \(1/4\)
+ \(1/2\)
- \(2\)
- \(4\)
> Derivando o logaritmo com \(y\) fixo, \(f_x=2x/(x^2+y)\).
> Em \((1,3)\), o resultado é \(2/(1+3)=1/2\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 3.1, 3.1.1 e 3.7.
? Para \(f(x,y)=x^3y^2\), quanto vale \(\dfrac{\partial}{\partial y}\!\left(\dfrac{\partial f}{\partial x}\right)\) em \((1,2)\)?
- \(6\)
- \(8\)
+ \(12\)
- \(24\)
> Primeiro calcule \(f_x=3x^2y^2\).
> Depois derive em \(y\): \(6x^2y\). Em \((1,2)\), isso vale \(12\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 3.1, 3.1.1 e 3.7.
? A origem está no domínio de \(f(x,y)=|x|+y^2\). Qual derivada parcial existe ali?
- Apenas \(f_x\)
- As duas existem
+ Apenas \(f_y\)
- Nenhuma existe
> No corte \(x=0\), temos \(f(0,y)=y^2\), cuja derivada em zero é \(0\).
> No corte \(y=0\), temos \(f(x,0)=|x|\). As inclinações laterais em zero são \(-1\) e \(1\), então \(f_x(0,0)\) não existe.
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 3.1, 3.1.1 e 3.7.
? No gráfico de \(z=f(x,y)\), se \(f_x(0,1)=0\) e \(f_y(0,1)<0\), o que podemos concluir sobre os cortes nesse ponto?
+ A tangente do corte \(y=1\) é horizontal e a do corte \(x=0\) desce no sentido de \(y\) crescente
- As duas tangentes são horizontais
- A superfície é constante em toda a reta \(y=1\)
- O ponto é necessariamente um mínimo local
> \(f_x=0\) informa a inclinação instantânea no corte \(y=1\).
> Já \(f_y<0\) dá inclinação negativa na direção positiva de \(y\), no corte \(x=0\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, §§ 3.1, 3.1.1 e 3.7.

@ teorema-da-divergencia
? Pelo Teorema da Divergência, o fluxo de um campo constante \(\vec F\) através de qualquer superfície fechada é:
# 0 || 0
> \(\operatorname{div}\vec F=\frac{\partial F_1}{\partial x}+\frac{\partial F_2}{\partial y}+\frac{\partial F_3}{\partial z}=0\), pois as componentes são constantes.
> Logo \(\oint_S\vec F\cdot\hat n\,dA=\iiint_\Omega0\,dV=0\): dentro da superfície não há fontes nem sumidouros.
& Livro Cálculo III, Exemplo 8.20
? Quanto vale \(\operatorname{div}\vec F\) para \(\vec F=(x,y,z)\)? (É esse valor que gera a fórmula do volume \(V=\frac13\oint x\,dy\,dz+y\,dx\,dz+z\,dx\,dy\).)
# 3 || 3
> \(\frac{\partial x}{\partial x}+\frac{\partial y}{\partial y}+\frac{\partial z}{\partial z}=1+1+1=3\).
> Pelo teorema, \(\oint_S(x,y,z)\cdot\hat n\,dA=\iiint_\Omega3\,dV=3\,V\), logo \(V=\frac13\oint_S(x,y,z)\cdot\hat n\,dA\).
& Livro Cálculo III, fórmula (8.29) e Exemplo 8.21
? Calcule o fluxo de \(\vec F=3(x,y,z)\) para fora da esfera de raio \(4\) centrada na origem.
# 768pi || 768\pi
> \(\operatorname{div}\vec F=3+3+3=9\).
> Pelo teorema: \(\Phi=9\cdot\operatorname{vol}(\Omega)=9\cdot\frac{4\pi\cdot4^3}{3}=9\cdot\frac{256\pi}{3}=768\pi\) (\(=3\pi\cdot4^4\), como no livro).
& Livro Cálculo III, Exemplo 8.24
? Calcule o fluxo de \(\vec F=(xy^2,\ yz^2,\ zx^2)\) para fora da superfície do cubo \(0\le x,y,z\le2\).
# 32 || 32
> \(\operatorname{div}\vec F=y^2+z^2+x^2\).
> \(\iiint_{[0,2]^3}(x^2+y^2+z^2)\,dV=3\cdot\iiint x^2\,dV=3\cdot\left(\frac{8}{3}\cdot2\cdot2\right)=3\cdot\frac{32}{3}=32\).
& Livro Cálculo III, Exemplo 8.25
? O campo \(\vec F=z^2\,\vec i+2xz\,\vec j+y\,\vec k\) atravessa a superfície fechada formada pelo paraboloide \(x^2+y^2=9-z\) (\(z\ge0\)) e o disco da base. O fluxo total é:
+ \(0\), porque o campo é solenoidal (\(\operatorname{div}\vec F=0\))
- \(81\pi/2\), o volume do sólido
- \(9\pi\), a área do disco
- Não pode ser calculado pelo teorema, pois a superfície não é fechada
> \(\operatorname{div}\vec F=\frac{\partial(z^2)}{\partial x}+\frac{\partial(2xz)}{\partial y}+\frac{\partial y}{\partial z}=0+0+0=0\).
> Como a superfície é fechada (o disco tampa o paraboloide), o teorema dá fluxo \(\iiint_\Omega0\,dV=0\).
& Livro Cálculo III, Exemplo 8.23
? Para \(S_1: z=a-x^2-y^2\) entre o vértice e o plano \(z=\frac a4\), com \(\vec F=(ax,ay,a)\) e \(a=4\), calcule o fluxo para fora de \(S_1\) (feche a superfície com um disco e use o teorema).
# 48pi || 48\pi
> \(\operatorname{div}\vec F=a+a+0=2a\). Com o disco \(S_2\) em \(z=\frac a4\) (raio \(\sqrt{3a/4}\)), o teorema dá \(\Phi_{S_1}+\Phi_{S_2}=2a\cdot\operatorname{vol}(\Omega)=\frac{9\pi a^3}{16}\).
> No disco, \(\hat n=(0,0,-1)\): \(\Phi_{S_2}=-a\cdot\pi\frac{3a}{4}=-\frac{3\pi a^2}{4}\).
> Então \(\Phi_{S_1}=\frac{9\pi a^3}{16}+\frac{3\pi a^2}{4}=\frac{3\pi a^2}{4}\left(1+\frac{3a}{4}\right)\). Com \(a=4\): \(12\pi\cdot4=48\pi\).
& Livro Cálculo III, Exemplo 8.26
? Por que o Teorema da Divergência não vale para \(\vec F=\left(xyz,\ y\ln(1+z^2),\ \frac1{1-z}\right)\) no cubo \([0,1]\times[0,1]\times[0,1)\)?
+ Porque o campo não está definido na face \(z=1\) da fronteira
- Porque o divergente de \(\vec F\) é negativo
- Porque o cubo não é uma região elementar
- Porque o campo é solenoidal
> O teorema exige \(\vec F\) e suas derivadas parciais contínuas em \(\Omega\) e na fronteira \(\partial\Omega\).
> A componente \(\frac1{1-z}\) explode em \(z=1\), justamente uma face do cubo; assim o fluxo pela fronteira não está definido.
& Livro Cálculo III, Exemplo 8.22
? Para calcular o fluxo através de uma superfície aberta (como um cone sem tampas) usando o Teorema da Divergência, o procedimento correto é:
+ Fechar a superfície com tampas, aplicar o teorema ao sólido e subtrair o fluxo pelas tampas
- Aplicar o teorema diretamente à superfície aberta
- Calcular o divergente e multiplicar pela área da superfície
- Trocar o campo pelo seu rotacional
> O teorema só vale para superfícies fechadas que limitam um sólido \(\Omega\).
> Com tampas \(S_1,S_2\): \(\Phi_{S_3}=\iiint_\Omega\operatorname{div}\vec F\,dV-\Phi_{S_1}-\Phi_{S_2}\).
& Livro Cálculo III, Exemplos 8.26 e 8.27
? Um campo vetorial \(\vec F\) é chamado de solenoidal quando:
+ \(\operatorname{div}\vec F=0\) em toda a região
- \(\operatorname{rot}\vec F=\vec0\) em toda a região
- \(\vec F\) é o gradiente de uma função
- \(\vec F\) tem módulo constante
> Definição 8.12 do livro: \(\vec F\) é solenoidal se \(\operatorname{div}\vec F=0\) em \(\Omega\).
> Pelo Teorema da Divergência, o fluxo de um campo solenoidal por qualquer superfície fechada em \(\Omega\) é zero.
& Livro Cálculo III, Definição 8.12
? Pela equação de continuidade \(\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\vec V)=0\), um fluido incompressível (densidade \(\rho\) constante) satisfaz:
+ \(\nabla\cdot\vec V=0\)
- \(\nabla\times\vec V=\vec0\)
- \(\vec V=\vec0\)
- \(\frac{\partial\vec V}{\partial t}=\vec0\)
> Com \(\rho\) constante, \(\frac{\partial\rho}{\partial t}=0\) e \(\nabla\cdot(\rho\vec V)=\rho\,\nabla\cdot\vec V\).
> Logo \(\rho\,\nabla\cdot\vec V=0\), isto é, \(\nabla\cdot\vec V=0\): o campo de velocidades é solenoidal.
& Livro Cálculo III, Teorema 8.4 (equação de continuidade)
? Calcule \(\operatorname{div}\vec F\) no ponto \((1,2,3)\), para \(\vec F=(x^2,\ y^2,\ z^2)\).
# 12 || 12
> \(\operatorname{div}\vec F=2x+2y+2z\).
> Em \((1,2,3)\): \(2+4+6=12\).
& Elaborada para a plataforma
? Calcule o fluxo de \(\vec F=(x,y,z)\) para fora da esfera unitária \(x^2+y^2+z^2=1\).
# 4pi || 4\pi
> \(\operatorname{div}\vec F=3\), então \(\Phi=3\cdot\operatorname{vol}(\text{bola})=3\cdot\frac{4\pi}{3}=4\pi\).
> Conferindo direto: na esfera unitária, \(\vec F\cdot\hat n=1\), e o fluxo é a área \(4\pi\).
& Elaborada para a plataforma
? Para \(\mathbf F=(-x,-y,-z)\), quanto vale o fluxo exterior através de uma esfera de raio \(2\) centrada na origem?
- \(32\pi\)
- \(0\)
- \(-8\pi\)
+ \(-32\pi\)
> A divergência vale \(-3\), e o volume da bola é \(4\pi\cdot 2^3/3=32\pi/3\).
> Multiplique os dois valores. O sinal negativo indica fluxo líquido entrando na esfera.
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 8.6.
? Qual é o fluxo de \(\mathbf F=(2x,-y,3z)\) pela fronteira de \([0,2]\times[0,1]\times[0,3]\), com normal exterior?
+ \(24\)
- \(4\)
- \(6\)
- \(36\)
> A divergência é \(2-1+3=4\).
> O volume da caixa é \(2\cdot1\cdot3=6\). Logo, o fluxo é \(4\cdot6=24\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 8.6.
? Para \(\mathbf F=(-y,x,0)\) e uma esfera centrada na origem, por que o fluxo é zero em cada ponto da fronteira?
- Porque \(\mathbf F\) é o vetor nulo em toda a esfera
- Porque a normal exterior é sempre paralela a \(z\)
+ Porque o campo é tangente à esfera
- Porque a esfera tem volume zero
> A normal à esfera é proporcional a \((x,y,z)\).
> O produto escalar \((-y,x,0)\cdot(x,y,z)\) vale \(-xy+xy=0\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 8.6.
? Se o fluxo exterior de um campo pela fronteira de um sólido vale \(12\), quanto vale o fluxo com a normal invertida?
- \(12\)
- \(0\)
+ \(-12\)
- \(144\)
> A orientação invertida troca \(\mathbf n\) por \(-\mathbf n\).
> Isso troca o sinal de \(\mathbf F\cdot\mathbf n\) em cada ponto e, portanto, da integral.
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 8.6.
? A divergência de \(\mathbf F=(x^2,0,0)\) varia no cubo unitário \([0,1]^3\). Qual é o fluxo exterior?
- \(0\)
+ \(1\)
- \(2\)
- \(6\)
> A divergência é \(2x\), então a integral em \(x\) vale \(\int_0^1 2x\,dx=1\).
> As integrais em \(y\) e \(z\) contribuem cada uma com um fator \(1\).
& Exercício elaborado com base em Cálculo III: Funções de Várias Variáveis, § 8.6.

@ projecoes-de-superficies
? Qual é a projeção no plano xy do paraboloide z = 4 − x² − y² acima de z = 0?
+ O disco x² + y² ≤ 4
- A circunferência x² + y² = 4
- O quadrado −2 ≤ x,y ≤ 2
- O plano inteiro
> A condição z ≥ 0 equivale a x² + y² ≤ 4. Cada par dentro do disco tem uma altura correspondente.
& Elaborada para a plataforma
? Qual coordenada é descartada ao projetar no plano xz?
- x
+ y
- z
- Nenhuma
> Na projeção no plano xz, mantém-se o par (x,z), independentemente do valor de y.
& Elaborada para a plataforma
? Qual é a projeção no plano yz da esfera x² + y² + z² = 9?
- A circunferência y² + z² = 9
- O disco y² + z² ≤ 3
+ O disco y² + z² ≤ 9
- O quadrado de lado 6
> Existe um x real exatamente quando x² = 9 − y² − z² é não negativo.
& Elaborada para a plataforma
`;
