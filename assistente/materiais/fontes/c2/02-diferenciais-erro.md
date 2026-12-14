---
id: c2-diferenciais-erro
titulo: Cálculo II · Diferenciais: estimativa do erro máximo na área de um retângulo e na área da superfície de uma caixa
disciplina: Cálculo II
assunto: diferencial total, estimativa de erro, propagação de erro, derivadas parciais, área do retângulo, área da superfície de uma caixa
origem: Anotações "Notes" de 2 páginas, sobre exercícios de lista (um sem número e o exercício 17)
selo: exercícios resolvidos, transcrição não revisada
---

## c2-dif-retangulo-erro-area | exercicio | Diferenciais: erro máximo na área de um retângulo de 30 cm × 24 cm com erro de 0,1 cm (5,4 cm²)
Páginas: 1
Enunciado:
O comprimento e a largura de um retângulo foram medidos como 30 cm e 24 cm, respectivamente, com um erro de medida de, no máximo, 0,1 cm. Utilize os diferenciais para estimar o erro máximo cometido no cálculo da área do retângulo.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Linearize a área e some as maiores contribuições em módulo.

**Passo 1 —** Para \(A(B,h)=Bh\), as derivadas são \(A_B=h\), \(A_h=B\). Então \(dA=h\,dB+B\,dh\).

**Passo 2 —** Com \((B,h)=(30,24)\) e \(|dB|,|dh|\le0{,}1\), obtemos \(|dA|\le24(0{,}1)+30(0{,}1)=2{,}4+3=5{,}4\,\mathrm{cm}^2\). Os erros com o mesmo sinal atingem essa cota linear.

**Verificação:** No extremo positivo, a variação exata é \(30{,}1\cdot24{,}1-720=5{,}41\,\mathrm{cm}^2\). O termo desprezado \(0{,}1^2=0{,}01\,\mathrm{cm}^2\) explica a diferença.

**Resposta:** Erro máximo estimado: \(5{,}4\,\mathrm{cm}^2\).

Palavras: diferencial total erro máximo área do retângulo dA = h dB + B dh 30 cm 24 cm 0,1 cm 5,4 cm^2

## c2-dif-caixa-erro-area | exercicio | Exercício 17: erro máximo na área da superfície de uma caixa de 80 × 60 × 50 cm com erro de 0,2 cm (152 cm²)
Páginas: 1-2
Enunciado:
17. As dimensões de uma caixa retangular fechada foram medidas como 80 cm, 60 cm e 50 cm, respectivamente, com erro máximo de 0,2 cm em cada dimensão. Utilize os diferenciais para estimar o erro máximo no cálculo da área da superfície da caixa.
Resolução:
**Complemento (passo a passo)**

**Estratégia** — Some a área dos três pares de faces e use o diferencial total no ponto nominal.

**Passo 1 —** \(\displaystyle A=2(xy+xz+yz)\), logo \(A_x=2(y+z)\), \(A_y=2(x+z)\), \(A_z=2(x+y)\). Na ordem \((80,50,60)\) do manuscrito, isso dá \((220,280,260)\).

**Passo 2 —** Como cada erro tem módulo de até \(0{,}2\), \(|dA|\le(220+280+260)0{,}2=760\cdot0{,}2=152\). A cota linear é atingida quando os três incrementos têm o mesmo sinal.

**Verificação:** À parte linear da expansão exata somam-se \(2(dx\,dy+dx\,dz+dy\,dz)\). Com os três incrementos positivos máximos, o termo extra vale \(2\cdot3\cdot0{,}04=0{,}24\,\mathrm{cm}^2\).

**Resposta:** Erro estimado pelo diferencial: \(152\,\mathrm{cm}^2\).

Palavras: diferencial total erro máximo área da superfície caixa retangular fechada 2xy + 2xz + 2yz derivadas parciais 80 60 50 0,2 cm 152 cm^2 exercício 17
