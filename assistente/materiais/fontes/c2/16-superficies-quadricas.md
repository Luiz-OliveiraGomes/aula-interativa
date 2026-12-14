---
id: c2-superficies-quadricas
titulo: Cálculo II · Resumo das superfícies quádricas (elipsoide, cone, paraboloides, hiperboloides) e cilindros parabólico, hiperbólico e elíptico
disciplina: Cálculo II
assunto: superfícies quádricas, elipsoide, cone, paraboloide elíptico, paraboloide hiperbólico, hiperboloide de uma folha, hiperboloide de duas folhas, cilindros, cortes, traços
origem: Anotações "Notes_260612" de 2 páginas (capturas de um aplicativo de superfícies e uma tabela-resumo de quádricas)
selo: resumo de estudo, transcrição não revisada
---

## c2-squ-tabela-quadricas | explicacao | Tabela das quádricas: equações e cortes do elipsoide, cone, paraboloides e hiperboloides
Páginas: 1
Resolução:
Resumo das superfícies quádricas (com \(a, b, c > 0\)), com a forma de cada corte (traço):
- Elipsoide: \(\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1\). Todos os cortes são elipses; se \(a = b = c\), é uma esfera.
- Cone: \(\frac{z^2}{c^2} = \frac{x^2}{a^2} + \frac{y^2}{b^2}\). Cortes horizontais são elipses; cortes verticais \(x = k\) ou \(y = k\) são hipérboles para \(k\ne0\) e um par de retas para \(k = 0\).
- Paraboloide elíptico: \(\frac zc = \frac{x^2}{a^2} + \frac{y^2}{b^2}\). Cortes horizontais são elipses e verticais são parábolas; a variável de grau 1 indica o eixo do paraboloide.
- Hiperboloide de uma folha: \(\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 1\). Cortes horizontais são elipses e verticais são hipérboles; o eixo de simetria é o da variável com coeficiente negativo.
- Paraboloide hiperbólico ("sela"): \(\frac zc = \frac{x^2}{a^2} - \frac{y^2}{b^2}\). Cortes horizontais são hipérboles e verticais são parábolas (a figura da tabela é o caso \(c < 0\)).
- Hiperboloide de duas folhas: \(-\frac{x^2}{a^2} - \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1\). Cortes horizontais \(z = k\) são elipses se \(k > c\) ou \(k < -c\) (não há pontos para \(|k| < c\)); cortes verticais são hipérboles. Os dois sinais de menos indicam duas folhas.
[Figuras: cada superfície desenhada com os eixos x, y, z.]

**Complemento (passo a passo)**

**Exemplo resolvido.** Para \(x^2+z^2-y^2=1\), fixe \(y=k\). A seção é \(x^2+z^2=1+k^2\), circunferência de raio \(\sqrt{1+k^2}\) em toda altura. O raio mínimo é \(1\) em \(y=0\) e cresce para ambos os lados. Trata-se de um hiperboloide de uma folha orientado no eixo \(y\).

Palavras: superfícies quádricas tabela elipsoide cone paraboloide elíptico paraboloide hiperbólico sela hiperboloide de uma folha duas folhas cortes horizontais verticais traços elipses parábolas hipérboles

## c2-squ-cilindros | explicacao | Cilindros: parabólico x² + by = 0, hiperbólico x²/a² − y²/b² = 1 e elíptico x²/a² + y²/b² = 1
Páginas: 1-2
Resolução:
Quando uma variável não aparece na equação, a superfície é um cilindro paralelo ao eixo dessa variável: a curva do plano se repete em todas as alturas. As capturas (aplicativo com controles deslizantes \(a = b = c = 1\)) mostram, todos paralelos ao eixo z:
- Cilindro parabólico: \(x^2 + by = 0\) (a parábola \(y = -\frac{x^2}{b}\) estendida ao longo de z).
- Cilindro hiperbólico: \(\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1\) (duas folhas, uma para cada ramo da hipérbole).
- Cilindro elíptico: \(\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1\) (com \(a = b\), cilindro circular).

**Complemento (passo a passo)**

**Exemplo resolvido.** Em \(x^2/4+y^2/9=1\), \(z\) está livre. Em \(z=0\) e \(z=2\), as seções têm a mesma elipse com semieixos \(2\) e \(3\). Repetir essa elipse para todo \(z\) forma um cilindro elíptico paralelo ao eixo \(z\).

Palavras: cilindro parabólico x^2 + by = 0 cilindro hiperbólico x^2/a^2 - y^2/b^2 = 1 cilindro elíptico x^2/a^2 + y^2/b^2 = 1 variável ausente paralelo ao eixo z
