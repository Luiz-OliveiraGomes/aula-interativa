/* Questões elaboradas para as atividades da Aula Interativa. */
window.AULA_QUIZ_SOURCE += '\n' + String.raw`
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

@ teorema-da-divergencia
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

`;
