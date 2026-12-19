(function(){
 'use strict';
 const slug=document.body?.dataset.activity || decodeURIComponent(location.pathname.split('/').filter(Boolean).filter(p=>p!=='versao-teste')[0]||'');
 const guides={
 'calc1-limites':'Escolha um exemplo ou escreva f(x). Defina a e reduza h para comparar as aproximações pelos dois lados na tabela. Nos exemplos de infinito, acompanhe o sentido de aproximação indicado.',
 'calc1-derivada':'Escolha f(x), mova a até o ponto desejado e reduza h. Compare a secante com a tangente; ative f′(x) e a reta normal para sobrepor essas construções.',
 'calc1-taylor':'Escolha a função, o centro x₀ e o ponto de avaliação xₑ. Aumente o grau n e compare o polinômio com a função e com o erro mostrado.',
 'calc1-otimizacao':'Digite um volume positivo, escolha caixa aberta ou fechada e aplique. Varie o lado x para comparar a caixa e a área; o botão de ótimo leva ao mínimo calculado.',
 'calc1-area-entre-curvas':'Digite f(x), g(x), a e b; clique em Atualizar. Use o botão de cruzamentos para ajustar os limites às interseções encontradas na janela. Ative o centroide para mostrar seu ponto.',
 'calc1-volume-revolucao':'Escolha as curvas que representam os raios externo e interno, com R≥r≥0 no intervalo. Defina a e b, aplique e altere n para comparar discos finitos e volume pela integral.',
 'calc1-comprimento-arco':'Digite f(x) e os limites a e b; atualize. Aumente n para refinar a linha poligonal e compare seu comprimento com a integral de arco.',
 'calc1-integrais-improprias':'Escolha a função e o tipo de integral: intervalo infinito ou singularidade numa extremidade. Defina os limites e mova t para acompanhar as integrais parciais; a tendência numérica não substitui uma prova de convergência.',
 'campo-eletrico':'Mude a carga ajustável e observe a soma dos campos das duas cargas. A opção de densidade altera a quantidade de setas desenhadas, não os valores das cargas.',
 'campo-vetorial':'Selecione campo rotacional, expansivo, contrátil ou uniforme e compare a distribuição e o sentido das setas. A animação ajuda a acompanhar o movimento; as explicações descrevem divergência e circulação.',
 'cicloides':'Escolha o tipo de ciclóide, informe os raios e o intervalo angular e gere a curva. Os blocos de ciclóide e de curva estendida têm controles próprios; pare a animação para examinar um trecho.',
 'cinematica':'Selecione um exemplo ou digite x(t), y(t), z(t). Defina o domínio, aplique e mova t. Use Animar para percorrer a curva e a opção de câmera para acompanhar a partícula.',
 'conchas-raup':'Escolha Raup ou evolução. No modo Raup, ajuste D, T, W e os intervalos angulares; no modo evolução, ajuste λ e a curva inicial. Gere a superfície e compare os exemplos. Malha e grade afetam apenas a visualização.',
 'coordenadas-cilindricas':'Ajuste a distância ao eixo r, o ângulo φ em graus e a altura z. Escolha qual coordenada varia ao arrastar a bolinha: angular, radial ou vertical. As demais permanecem fixas.',
 'coordenadas-esfericas':'Ajuste o raio r e os ângulos em graus. Nesta atividade θ é medido a partir de +z e φ é o ângulo no plano xy. Arraste a bolinha na esfera ou fixe um dos ângulos pelos botões.',
 'curvas-de-nivel':'Escolha uma função no menu Função. Mude Nível k para subir ou descer o corte horizontal z=k. Compare o corte roxo na superfície com seu contorno na vista 2D.',
 'curvasPlanas':'Escolha ou digite a expressão polar, configure início, fim e passo angular e gere a curva. A segunda curva pode ser ativada para comparação; suas expressões e seus intervalos são independentes.',
 'derivadas-parciais':'Escolha a função e a direção x ou y. Varie a coordenada do ponto, a coordenada mantida fixa e o incremento h para comparar a secante com a tangente ao corte.',
 'edt-campo-direcoes':'Digite y′=f(t,y), t₀ e y₀ e clique em Traçar solução. O campo fica visível enquanto você acrescenta soluções com outras condições iniciais. O passo h controla a aproximação numérica.',
 'edt-equacao-calor':'Escolha o perfil inicial e ajuste os dados da barra. Varie o tempo t para observar a evolução térmica e N para aumentar ou reduzir o número de termos da aproximação.',
 'edt-fourier':'Escolha a função periódica. Ajuste o semiperíodo L e aumente N para comparar a função com as somas parciais e observar o comportamento perto dos saltos.',
 'edt-laplace':'Escolha uma função da lista. Os parâmetros que se aplicam a ela ficam disponíveis; ajuste-os e mova s para relacionar o gráfico de f(t) com F(s). Respeite a região de convergência indicada.',
 'edt-segunda-ordem':'Ajuste massa, amortecimento, mola e força externa. Compare a resposta no tempo ao alterar um parâmetro por vez; os campos iniciais definem a posição e a velocidade de partida.',
 'edt-serie-solucao':'Escolha a EDO e as condições iniciais. Aumente N para incluir mais termos da série e compare a aproximação no intervalo exibido.',
 'fluxo':'Ajuste módulo do campo, área e ângulo. Observe o plano orientado e acompanhe a substituição em Φ=|F|Acos(θ). O sinal muda quando a normal passa a apontar contra o campo.',
 'fluxo-parametrico':'Escolha gráfico, equação implícita ou parametrização. Preencha a superfície, os limites, o campo e a orientação e clique em OK. Use os exemplos para começar; o painel abaixo da cena mostra a integral antes do resultado.',
 'funcoes-vetoriais':'Digite as três componentes da curva e o intervalo do parâmetro, gere a construção e mova t para acompanhar o ponto e os vetores associados.',
 'independencia-linear':'Preencha as duas coordenadas de cada vetor e clique em Verificar. Compare vetores paralelos com vetores em direções diferentes; o gráfico e o resultado mostram a relação entre eles.',
 'integral-dupla':'Escolha a região ou informe limites personalizados e o integrando. Clique em Atualizar região. Selecione a ordem I ou II e mova o corte para ver os limites internos; ao trocar a ordem de uma região livre, reescreva os limites.',
 'integral-linha':'Digite x(t), y(t), o intervalo e h(x,y). Gere a curva e mova o parâmetro para acompanhar o percurso e a integral escalar sobre o trecho considerado.',
 'integral-tripla':'Escolha o sólido ou digite os limites de x, y e z, além do integrando. Atualize a região e use os dois controles para deslocar o corte em x e o segmento dentro dele.',
 'intersecao-quadricas':'Escolha a superfície e o plano de corte. Mova o controle para deslocar o plano e compare a interseção 3D com a vista 2D correspondente.',
 'IntersecaoPlano':'Na construção GeoGebra, ajuste os coeficientes do plano para mudar sua direção e seu deslocamento. Observe quando o corte do cone muda de tipo.',
 'interseçao-hiperboloide2':'Desloque o plano e altere sua inclinação pelos dois controles. Compare a curva de interseção com a projeção no plano xy.',
 'LILD':'Escolha a quantidade de vetores e de coordenadas e clique em Ok. Preencha a matriz e clique em Verificar. Use os exemplos L.I. e L.D. para comparar o posto.',
 'limite-duas-var':'Escolha o modo da atividade, digite a função e o ponto e gere a construção. Compare caminhos de aproximação; caminhos com limites diferentes provam inexistência, mas poucos caminhos iguais não provam existência.',
 'operadores-lineares':'Escolha a figura e selecione as operações desejadas. Execute e compare a figura original com a transformada. Quando houver várias operações, observe a ordem em que são aplicadas.',
 'PlanoTangente':'Preencha a equação da superfície de nível e clique em Plotar Superfície. Preencha as coordenadas de P e clique em Plotar Plano para ver o plano tangente e o gradiente.',
 'polares-3d':'Escolha um exemplo ou digite r(t), z(t) e o intervalo. Gere a curva espacial. No modo de revolução, observe o perfil no plano yz e o intervalo de rotação indicado.',
 'projecao':'Selecione um sólido e compare suas sombras nos três planos coordenados. Gire a vista para relacionar o sólido com cada projeção.',
 'projecoes-de-superficies':'Escolha um exemplo ou monte as partes no editor. Clique em Atualizar projeções. Selecione xy, xz ou yz pelos botões ou clique numa sombra: a vista 2D mostra a região e suas fronteiras.',
 'riemann':'Digite f(x), os limites e o número de divisões. Aumente n e compare as somas e a tabela. As alturas seguem a modalidade de soma da construção.',
 'riemann-3d':'Digite a função e a base retangular. Ajuste n e m para dividir a base nas duas direções; compare soma inferior e superior nos blocos da atividade.',
 'rotacao-de-vetores':'Preencha as três coordenadas, clique em Plotar e escolha os eixos e os ângulos em graus. Clique em Rotacionar. Teste uma rotação de cada vez antes de combiná-las.',
 'secoes-conicas':'Escolha a cônica e ajuste os parâmetros disponíveis na construção. Compare como sua equação e seu formato mudam; gire ou desloque a vista sem confundir câmera e parâmetros.',
 'serie-geometrica':'Mova n para acrescentar etapas à construção. Compare a área acumulada e o perímetro: eles têm comportamentos distintos quando n cresce.',
 'serie-potencia':'Use 4 primeiros termos para começar e os botões de somas para acrescentar aproximações. Ative Manter somas parciais para comparar curvas; Resetar limpa essa comparação. Observe o intervalo de convergência.',
 'SomaDiretaR2':'Use Animar para acompanhar a decomposição do vetor nas componentes do plano. Pause para examinar uma etapa e reinicie para voltar ao início.',
 'SomaDiretaR3':'Use Animar para observar a componente no plano xy e a componente no eixo z. Pare a animação para comparar os vetores e reinicie para repetir.',
 'stokes':'Preencha a superfície, a curva e seus intervalos, além do campo. Plote as construções e clique em Calcular. A curva precisa ser a borda da superfície e ter a orientação compatível.',
 'super-parametrica':'Digite x(u,v), y(u,v), z(u,v) e os limites e gere a superfície. As opções de linhas e referencial acrescentam construções auxiliares; quando disponível, a posição em u percorre o referencial.',
 'superficie-de-revolucao':'Digite o perfil e seus limites, gere a curva e varie o ângulo de rotação. Compare uma rotação parcial com a volta completa.',
 'superficies-de-nivel':'Escolha a função no menu Função e ajuste Nível k para mudar a superfície F(x,y,z)=k. Mova Altura do corte z para escolher a seção horizontal mostrada em 2D.',
 'superficies-quadricas':'Escolha uma das nove superfícies. Ajuste a,b,c, ative os cortes horizontal e vertical e mova os respectivos valores k.',
 'teorema-da-divergencia':'Selecione um campo ou digite suas componentes e aplique. Mude o raio da esfera e compare o fluxo com a integral da divergência; as normais da esfera apontam para fora.',
 'transformacoes-lineares':'Selecione a transformação ou edite os coeficientes da matriz. Compare vetores e figuras antes e depois da aplicação; altere um coeficiente por vez para perceber seu efeito.'
 };
 const practices={
  "calc1-limites": "Com f(x)=x² e a=2, reduza h de 0,1 para 0,01. Na tabela, as leituras à esquerda e à direita se aproximam de 4.",
  "calc1-derivada": "Com f(x)=x² e a=1, compare h=1 com h=0,1. A inclinação da secante se aproxima de 2. Ative a reta normal para ver a perpendicular à tangente.",
  "calc1-taylor": "Use f(x)=exp(x), centro x₀=0 e ponto de avaliação x=1. Compare o erro para n=1 e n=4. Use Mostrar também os graus anteriores para sobrepor as aproximações.",
  "calc1-otimizacao": "Mantenha V fixo e alterne Aberta e Fechada. Use Ir para o mínimo em cada caso e compare o lado ótimo da base e a área necessária.",
  "calc1-area-entre-curvas": "Use f(x)=x e g(x)=x² entre 0 e 1. Depois de Atualizar, confira a região sombreada. Inverta f e g para verificar que a área entre as curvas permanece 1/6.",
  "calc1-volume-revolucao": "Use R(x)=2, r(x)=1 e intervalo de 0 a 1. Observe o furo central e compare o resultado com 3π. Troque r(x) por 0 e veja o furo desaparecer.",
  "calc1-comprimento-arco": "Use f(x)=x² entre 0 e 1. Passe de n=2 para n=20 e observe a linha poligonal acompanhar melhor a curva e o comprimento se aproximar da integral.",
  "calc1-integrais-improprias": "Use f(x)=1/x², a=1 e o tipo [a, ∞). Aumente o limite t e veja a integral parcial se aproximar de 1.",
  "campo-eletrico": "Alterne positivo/negativo e positivo/positivo. Compare o sentido das setas entre as cargas. Use Densidade para mudar a quantidade de setas desenhadas.",
  "campo-vetorial": "Compare Expansivo e Contrátil. Perto do centro, observe as setas apontarem para fora ou para dentro. Em Rotacional, observe as setas acompanharem o giro.",
  "cicloides": "Mantenha R e r e alterne Hipociclóide e Epiciclóide. Clique em Desenhar curva a cada troca para comparar os trajetos. Os limites t são expressos em múltiplos de π.",
  "cinematica": "Escolha Hélice e clique em Gerar gráfico. Em dois valores de t, compare a posição da partícula e a direção da velocidade ao longo da hélice.",
  "conchas-raup": "No modo Raup, aumente W e clique em Gerar superfície para comparar como o tamanho da seção cresce a cada volta. Use Mostrar malha para acompanhar as seções.",
  "coordenadas-cilindricas": "Fixe r e z no modo angular e arraste a bolinha. Ela percorre uma circunferência horizontal. No modo radial, o arrasto muda a distância ao eixo z.",
  "coordenadas-esfericas": "Mantenha r e θ fixos e varie φ. Observe a bolinha dar uma volta mantendo a altura. Depois varie θ para percorrer um meridiano.",
  "curvas-de-nivel": "Escolha x²+4y² e digite k=4 na caixa ao lado do slider. A vista 2D mostra uma elipse que cruza x em ±2 e y em ±1. Com k=0, sobra a origem.",
  "curvasPlanas": "No campo da curva 1, digite 2. Use início 0, fim 2*pi e passo 0.02. Em Plotar Gráfico Polar, espere um círculo de raio 2. Depois ative a curva 2 para compará-lo com outro raio.",
  "derivadas-parciais": "Escolha x²+y² e mantenha a coordenada fixa em 1. Reduza o Incremento h e observe a secante se aproximar da tangente na direção escolhida.",
  "edt-campo-direcoes": "Em y′=y, trace uma solução a partir de (0,1) e outra a partir de (0,−1). Ative a aproximação de Euler e diminua h para refinar os segmentos da aproximação.",
  "edt-equacao-calor": "Escolha um perfil inicial e iguale T₁ e T₂ a zero. Avance t e observe a temperatura cair em direção a zero. Varie N para ver o efeito na aproximação do perfil inicial.",
  "edt-fourier": "Escolha uma função com salto e compare N pequeno com N maior. Marque Mostrar o último termo somado para identificar a contribuição acrescentada à série.",
  "edt-laplace": "Use um exemplo exponencial, altere a e confira como muda a condição para s. Mova s dentro da região indicada e observe F(s).",
  "edt-segunda-ordem": "Use F₀=0, posição inicial diferente de zero e velocidade inicial zero. Compare γ=0 com γ positivo. Com amortecimento, a amplitude diminui ao longo do tempo.",
  "edt-serie-solucao": "Mantenha a EDO e as condições iniciais. Compare dois valores de N no centro x=0 e longe dele. N limita o grau da soma, mesmo quando alguns coeficientes são zero.",
  "fluxo": "Mantenha o módulo do campo e a área fixos. Digite θ=0°, 90° e 180° para obter, respectivamente, fluxo positivo máximo, zero e negativo. Confira o cosseno em Como chegar ao resultado.",
  "fluxo-parametrico": "Carregue Paraboloide sobre o disco e clique em OK. Inverta a orientação da normal e aplique de novo. A superfície permanece no lugar e o fluxo troca de sinal.",
  "funcoes-vetoriais": "Use x(t)=cos(t), y(t)=sin(t), z(t)=t entre 0 e 6,28. Clique em Plotar e mova o controle de posição para acompanhar o ponto subindo na hélice.",
  "independencia-linear": "Verifique (1,2) com (2,4). Os vetores são paralelos e o par é L.D. Troque o segundo por (0,1) e verifique novamente para obter um par L.I.",
  "integral-dupla": "Compare Tipo I · dy dx com Tipo II · dx dy nos exemplos. O slider percorre a coordenada externa. Confira se o segmento atravessa a região na vertical ou na horizontal.",
  "integral-linha": "Use x(t)=cos(t), y(t)=sin(t) e h(x,y)=1. Após confirmar em OK, avance t. O valor acumulado mede o comprimento do arco percorrido.",
  "integral-tripla": "Escolha um sólido e use o primeiro slider para fixar a seção em x. Com a seção parada, mova a posição em y e acompanhe os extremos em z do segmento.",
  "intersecao-quadricas": "Escolha Elipsoide e corte em z. Comece em z=0 e afaste o plano do centro. A seção diminui e some quando o plano sai da superfície.",
  "IntersecaoPlano": "No GeoGebra, compare um plano quase horizontal que cruza uma parte do cone com um plano inclinado que cruza as duas. Observe a passagem de uma curva fechada a dois ramos.",
  "interseçao-hiperboloide2": "Mantenha a inclinação e altere o deslocamento d. Depois fixe d e mude a inclinação. Compare a interseção no espaço com seu desenho projetado no plano xy.",
  "LILD": "Crie três vetores de duas coordenadas. Mesmo que dois tenham direções distintas, o conjunto com três vetores é L.D. porque está em dimensão 2.",
  "limite-duas-var": "No 1º Exemplo, compare os caminhos y=0 e x=0 rumo à origem. As alturas tendem a 1 e −1. Na construção livre, arraste o ponto D para testar seus próprios caminhos.",
  "operadores-lineares": "Escolha Triângulo, aplique Reflexão no eixo X e clique em Executar. Compare vértices correspondentes: x é preservado e y troca de sinal.",
  "PlanoTangente": "Depois de Plotar Superfície, escolha P sobre ela e clique em Plotar Plano. Localize P e compare o gradiente exibido com a direção perpendicular ao plano.",
  "polares-3d": "Escolha Espiral ascendente e clique em Gerar gráfico. Altere θ final: isso muda quanto da espiral é desenhado. A câmera permite conferir a altura de cada volta.",
  "projecao": "Compare Cilindro e Pirâmide. Olhe de cima para reconhecer a base na sombra xy, depois gire para conferir o perfil nas sombras xz e yz.",
  "projecoes-de-superficies": "Carregue Esfera e compare xy, xz e yz. Depois escolha Elipsoide e veja como os semieixos das projeções mudam de um plano para outro.",
  "riemann": "Use f(x)=x² em [0,1]. Aumente n e compare na tabela as somas com diferentes alturas de retângulos. Elas se aproximam de 1/3.",
  "riemann-3d": "Aumente primeiro n e depois m. Observe em qual direção a base fica mais subdividida e compare a diferença entre as somas inferior e superior.",
  "rotacao-de-vetores": "Plote (1,0,0) e aplique apenas uma rotação de 90° em torno de z. Compare as coordenadas do vetor antes e depois de Rotacionar.",
  "secoes-conicas": "Selecione Elipse e acompanhe os vértices e focos na construção. Use Hipérbole para comparar seus dois ramos e Parábola para localizar o vértice e o foco.",
  "serie-geometrica": "Compare n=0, n=5 e n=10. Acompanhe as leituras de área e perímetro separadamente e veja qual grandeza muda mais a cada etapa.",
  "serie-potencia": "Clique em 4 primeiros termos, marque Manter somas parciais e acrescente termos. Compare as curvas perto do centro da série e nas bordas do intervalo de convergência.",
  "SomaDiretaR2": "Pause a animação quando as duas parcelas aparecerem. Identifique a parcela ao longo de x e a parcela ao longo de y. Compare a soma com o vetor original.",
  "SomaDiretaR3": "Pause a animação para localizar a projeção no plano xy e a parte vertical no eixo z. Veja como as duas parcelas recompõem o vetor original.",
  "stokes": "Use a construção inicial, plote a superfície e sua borda e clique em Calcular. Compare a circulação na borda com o fluxo do rotacional e confira se o sentido da curva acompanha a normal.",
  "super-parametrica": "Gere a superfície inicial e marque Mostrar linhas para distinguir as duas famílias de curvas. Ative Mostrar Frenet e mova u para acompanhar o referencial ao longo da construção.",
  "superficie-de-revolucao": "Use α=π para desenhar meia volta e depois avance até 2π. Observe como o perfil varre a superfície ao girar. Use Animação 3D para acompanhar o percurso.",
  "superficies-de-nivel": "Escolha x²+y²+z² e digite k=4 para obter uma esfera de raio 2. Mova a altura do corte de 0 até 2: a seção passa de círculo máximo a um ponto.",
  "teorema-da-divergencia": "Compare (x,y,z) com (−x,−y,−z) usando o mesmo raio. As setas passam de saída para entrada. Compare o sinal do fluxo e o da integral da divergência.",
  "transformacoes-lineares": "Experimente uma matriz diagonal com 2 e 1 na diagonal e zeros fora dela. O desenho se alonga na direção x, enquanto a altura em y é preservada."
};
 // As versões da atividade podem ter controles diferentes no mesmo endereço-base.
 const usesAulaGraph=document.body?.dataset.aulagraphPilot==='true' || !!document.querySelector('[data-aula-migracao]');
 if(usesAulaGraph){
  guides.riemann='Digite f(x) e os limites do intervalo. Escolha a modalidade para ver como a altura dos retângulos é calculada. Aumente n e compare os resultados na tabela.';
  Object.assign(guides,{
   'independencia-linear':'Digite as coordenadas de u e v separadas por ponto e vírgula, como 1; 2, e clique em Atualizar. Também é possível arrastar as pontas dos vetores no gráfico. Compare vetores paralelos com vetores em direções diferentes; o resultado mostra a dimensão do espaço gerado e det(u, v). O terceiro vetor é opcional e permite testar três vetores no plano.',
   'LILD':'Digite a matriz A com uma linha por vez e as entradas de cada linha separadas por ponto e vírgula. Cada coluna de A representa um vetor. Clique em Atualizar e compare o posto de A com a quantidade de vetores.',
   'SomaDiretaR2':'Digite as coordenadas do vetor v separadas por ponto e vírgula e clique em Atualizar. Use Animar ou o controle Etapa da decomposição para acompanhar v se decompor numa parcela sobre o eixo x e outra sobre o eixo y. Você também pode arrastar a ponta de v no gráfico.',
   'SomaDiretaR3':'Digite as três coordenadas do vetor v separadas por ponto e vírgula e clique em Atualizar. Use Animar ou o controle Etapa da decomposição para observar a componente no plano xy e a componente no eixo z.',
   'rotacao-de-vetores':'Digite as três coordenadas do vetor separadas por ponto e vírgula e clique em Atualizar. Ajuste os ângulos de rotação em torno de z, y e x, em graus; as rotações são aplicadas nessa ordem. Use Animar ou o controle Etapa para acompanhar o giro. Teste uma rotação de cada vez antes de combiná-las.',
   'operadores-lineares':'Escolha a figura e o vértice inicial e selecione até três operações. O parâmetro de cada operação é o fator, o ângulo em graus ou o deslocamento x; y da translação; nas reflexões ele não é usado. Clique em Atualizar e compare a figura original, em roxo, com a imagem, em verde. As operações são aplicadas na ordem 1, 2 e 3.',
   'secoes-conicas':'Escolha a curva e ajuste o semieixo a, ou o parâmetro p da parábola, e o semieixo b. Compare como a equação e o formato mudam e localize os focos marcados. Na hipérbole e na parábola, a caixa Mostrar diretrizes e assíntotas acrescenta as assíntotas e a diretriz.',
   'IntersecaoPlano':'Ajuste a inclinação, o azimute e o deslocamento k do plano. A curva de interseção com o cone duplo fica destacada em laranja. Observe quando o corte muda de tipo.',
   'intersecao-quadricas':'Escolha a quádrica e o eixo perpendicular ao plano de corte. Mova o controle Deslocamento k para deslocar o plano e acompanhe a seção destacada em laranja.',
   'interseçao-hiperboloide2':'Ajuste a inclinação, o azimute e o deslocamento k do plano. A curva de interseção com o hiperboloide de duas folhas fica destacada em laranja.',
   'serie-potencia':'Mova o Grau da soma parcial, ou use Animar, para acrescentar termos à soma Sₙ. Marque Mostrar os quatro primeiros termos para ver as primeiras parcelas e Comparar com as três somas anteriores para sobrepor as aproximações. Compare Sₙ com a função tracejada dentro e fora do intervalo de convergência.',
   'funcoes-vetoriais':'Digite as três componentes da curva e o intervalo do parâmetro e clique em Atualizar. Mova Posição na curva, ou use Animar, para acompanhar o ponto P, o vetor posição e o vetor tangente.',
   'polares-3d':'Escolha um exemplo ou digite r(t), z(t) e o intervalo do parâmetro e clique em Atualizar. Mova Posição na curva, ou use Animar, para acompanhar o ponto P. A projeção cinza no plano xy mostra a curva polar. No exemplo Superfície de cardioide, o perfil gira em torno do eixo z.',
   'coordenadas-cilindricas':'Ajuste o raio r, o ângulo φ em graus e a altura z. Arraste o ponto P sobre o cilindro; em Restrição, escolha se o arrasto é livre, mantém o azimute ou mantém a altura.',
   'coordenadas-esfericas':'Ajuste o raio ρ e os ângulos em graus. Nesta atividade θ é medido a partir de +z e φ é o ângulo no plano xy. Arraste o ponto P sobre a esfera; em Restrição, escolha se o arrasto é livre ou mantém um dos ângulos.',
   'superficie-de-revolucao':'Digite o perfil y = f(x) e seus limites e escolha o eixo de rotação. Clique em Atualizar e varie o ângulo de rotação, em graus. Compare uma rotação parcial com a volta completa.',
   'limite-duas-var':'Escolha um exemplo ou digite a função e o ponto de aproximação. As curvas laranja e verde mostram os caminhos pelos eixos x e y; a rosa mostra o caminho adicional, na direção escolhida. Mova Distância de aproximação, ou arraste o ponto D, para chegar perto do ponto. Caminhos com limites diferentes provam inexistência, mas poucos caminhos iguais não provam existência.',
   'PlanoTangente':'Digite F(x, y, z) e o ponto P e clique em Atualizar. Com Usar c = F(P) marcado, a superfície de nível passa por P e o plano tangente e o gradiente aparecem. Desmarque essa opção para escolher o nível c pelo controle; se P ficar fora do nível, o plano não é desenhado. Você também pode arrastar P sobre a superfície.',
   'campo-vetorial':'Selecione o campo rotacional, expansivo, contrátil ou uniforme e compare a distribuição e o sentido das setas. Mova Posição das partículas, ou use Animar, para acompanhar as partículas nas trajetórias; o resultado mostra a divergência e o rotacional.',
   'campo-eletrico':'Escolha os sinais das cargas e mude o módulo da segunda carga para observar a soma dos campos. Arraste as cargas no gráfico ou digite suas posições. As caixas acrescentam linhas de campo e linhas equipotenciais; Grade mais densa só altera a quantidade de setas desenhadas.',
   'fluxo':'Ajuste o módulo do campo, a área e o ângulo entre o campo e a normal. Observe o plano orientado e acompanhe o valor de Φ = |F| A cos(θ). O sinal muda quando a normal passa a apontar contra o campo.',
   'integral-linha':'Digite x(t), y(t), o intervalo de t e o campo h(x, y) e clique em Atualizar. Mova Porção do caminho, ou use Animar, para acompanhar o percurso e a integral escalar sobre o trecho percorrido.',
   'stokes':'Digite a superfície, a curva, seus intervalos e o campo, separando as componentes por ponto e vírgula. Clique em Atualizar para comparar a circulação na curva com o fluxo do rotacional. A curva precisa ser a borda da superfície e ter a orientação compatível.'
  });
  Object.assign(practices,{
   'independencia-linear':'Use u = 1; 2 e v = 2; 4 e clique em Atualizar. Os vetores são paralelos e o par é L.D. Troque v por 0; 1 e atualize de novo para obter um par L.I.',
   'LILD':'Digite as linhas 1; 0; 1 e 0; 1; 1. São três vetores de duas coordenadas: mesmo que dois tenham direções distintas, o conjunto é L.D. porque está em dimensão 2.',
   'SomaDiretaR2':'Leve Etapa da decomposição até 50 e depois até 100. Identifique a parcela ao longo de x e a parcela ao longo de y e compare a soma das duas com o vetor original.',
   'SomaDiretaR3':'Pare a decomposição em 50 para localizar a projeção no plano xy. Avance até 100 e veja a parte vertical no eixo z completar o vetor original.',
   'rotacao-de-vetores':'Use o vetor 1; 0; 0, deixe as rotações em y e em x em 0 e coloque 90 em z. Compare o vetor roxo, antes da rotação, com o verde, depois dela: v′ fica em (0; 1; 0).',
   'operadores-lineares':'Escolha Triângulo, use Reflexão no eixo x como Operação 1 e deixe as outras em Nenhuma. Compare A com A′: x é preservado e y troca de sinal.',
   'secoes-conicas':'Selecione Elipse e acompanhe os focos F1 e F2 ao mudar a e b. Use Hipérbole para comparar seus dois ramos e as assíntotas e Parábola para localizar o vértice, o foco e a diretriz.',
   'IntersecaoPlano':'Com k = 0,55, compare a inclinação de 20°, em que o plano corta uma só folha do cone, com uma inclinação acima de 45°, em que corta as duas. Observe a passagem de uma curva fechada a dois ramos.',
   'intersecao-quadricas':'Escolha Elipsoide e o plano z = k. Comece em k = 0 e afaste o plano do centro. A seção diminui e some quando o plano sai da superfície.',
   'interseçao-hiperboloide2':'Mantenha a inclinação e altere o deslocamento k. Depois fixe k e mude a inclinação. Observe quando o plano corta uma folha, as duas ou nenhuma.',
   'serie-potencia':'Marque Comparar com as três somas anteriores e aumente o grau. Leve o Ponto de avaliação x para perto do centro x = 2 e depois para perto das bordas −2 e 6 e compare como as somas se aproximam da função.',
   'funcoes-vetoriais':'Use x(t) = cos(t), y(t) = sen(t), z(t) = t, de 0 a 2pi, e clique em Atualizar. Mova Posição na curva para acompanhar o ponto subindo na hélice.',
   'polares-3d':'Escolha Espiral ascendente. Altere o Parâmetro final: isso muda quanto da espiral é desenhado. Gire a cena para conferir a altura de cada volta.',
   'coordenadas-cilindricas':'Escolha Fixar altura e arraste P. Ele percorre uma circunferência horizontal. Depois escolha Fixar azimute e veja o arrasto mudar só a altura.',
   'coordenadas-esfericas':'Mantenha ρ e θ fixos e varie φ. Observe o ponto dar uma volta mantendo a altura. Depois varie θ para percorrer um meridiano.',
   'superficie-de-revolucao':'Use 180° para desenhar meia volta e depois avance até 360°. Observe como o perfil varre a superfície ao girar. Use Animar para acompanhar o percurso.',
   'limite-duas-var':'Escolha Caminhos com limites 1 e −1 e reduza a Distância de aproximação. As aproximações por x e por y tendem a 1 e −1. Mude a Direção e o Caminho adicional para testar outros caminhos.',
   'PlanoTangente':'Com F = x^2+y^2+z^2 e P = 1; 1; 1, localize P e compare o gradiente, em laranja, com a direção perpendicular ao plano tangente. Arraste P e veja o plano acompanhar o ponto.',
   'campo-eletrico':'Alterne Positiva / negativa e Positiva / positiva. Compare o sentido das setas entre as cargas. Marque Grade mais densa para mudar a quantidade de setas desenhadas.',
   'fluxo':'Mantenha o módulo do campo e a área fixos. Leve o ângulo a 0°, 90° e 180° para obter, respectivamente, fluxo positivo máximo, zero e negativo.',
   'integral-linha':'Use x(t) = cos(t), y(t) = sen(t), de 0 a 2pi, e h(x, y) = 1. Avance a Porção do caminho. O valor acumulado mede o comprimento do arco percorrido.',
   'stokes':'Use a construção inicial e compare a circulação com o fluxo do rotacional. Depois troque o campo por -y; x; 0: os dois valores passam a ser 18π, cerca de 56,5.'
  });
 }
 if(!guides[slug])return;
 const rangeHelp={
 'calc1-limites':{hr:'Controla log₁₀(h): mover para valores menores aproxima os pontos do alvo. A caixa h permite digitar diretamente a distância.'},
 'calc1-derivada':{ar:'Muda o ponto a em que a secante e a tangente são analisadas.',hr:'Muda o incremento h. Seu sinal escolhe o lado da aproximação; valores próximos de zero aproximam secante e tangente.'},
 'calc1-taylor':{nr:'Muda o grau n do polinômio de Taylor; um grau maior inclui mais derivadas.'},
 'calc1-otimizacao':{xr:'Muda o lado x da base. A altura se ajusta para manter o volume escolhido.'},
 'calc1-comprimento-arco':{nr:'Muda o número de segmentos da aproximação poligonal.'},
 'calc1-volume-revolucao':{nr:'Muda a quantidade de discos ou anéis usados na soma aproximada.'},
 'calc1-integrais-improprias':{tr:'Aproxima t da extremidade imprópria. A escala varia conforme o tipo escolhido; a caixa t permite definir o limite de truncamento.'},
 'edt-campo-direcoes':{hr:'Muda o passo h da aproximação numérica; passos menores produzem uma discretização mais fina.'},
 'edt-equacao-calor':{tr:'Avança ou recua o tempo da evolução da temperatura.',Nr:'Muda quantos termos são usados na série da solução.'},
 'edt-fourier':{Lr:'Muda o semiperíodo L; o período da função é 2L.',Nr:'Muda a quantidade de termos da soma de Fourier.'},
 'edt-laplace':{ar:'Muda o parâmetro a do fator exponencial nos exemplos que o utilizam.',br:'Muda a frequência b dos exemplos com seno ou cosseno.',nr:'Muda o expoente inteiro n nos exemplos com tⁿ.',cr:'Muda o instante c do degrau ou atraso nos exemplos que o utilizam.',sr:'Muda o ponto s em que a transformada F(s) é analisada. Confira a condição de convergência.'},
 'edt-segunda-ordem':{mr:'Muda a massa m.',gr:'Muda o coeficiente de amortecimento γ.',kr:'Muda a constante da mola k.',Fr:'Muda a amplitude F₀ da força externa.',wr:'Muda a frequência angular ω da força externa.'},
 'edt-serie-solucao':{Nr:'Muda a ordem de truncamento N da série aproximada.'},
 'cinematica':{tSlider:'Percorre o tempo/parâmetro t e atualiza o ponto e os vetores associados.'},
 'fluxo':{angulo:'Inclina o plano. O ângulo controla o alinhamento de sua normal com o campo e, portanto, o sinal e o módulo do fluxo.'},
 'funcoes-vetoriais':{deslizante:'Percorre o parâmetro t no intervalo definido e desloca o ponto sobre a curva.'},
 'integral-dupla':{'integral-position':'Desloca o corte na variável externa da ordem escolhida. A leitura ao lado converte a posição do controle para o valor da coordenada.'},
 'integral-tripla':{'integral-position':'Desloca o corte na direção x.','integral-inner-position':'Move o segmento de integração dentro do corte, variando a posição em y.'},
 'integral-linha':{t:'Percorre a curva até o valor atual de t; acompanhe o trecho e a integral exibidos.'},
 'intersecao-quadricas':{range:'Desloca o plano de corte sem alterar a superfície selecionada.'},
 'interseçao-hiperboloide2':{range:'Desloca o plano paralelamente, alterando o parâmetro d.',rangeI:'Altera a inclinação do plano e a forma da curva de interseção.'},
 'riemann':{rangeN:'Muda o número de partições n e recalcula as somas e a tabela.'},
 'riemann-3d':{n1:'Muda as divisões na primeira direção do primeiro bloco.',m1:'Muda as divisões na segunda direção do primeiro bloco.',n2:'Muda as divisões na primeira direção da região digitada.',m2:'Muda as divisões na segunda direção da região digitada.'},
 'serie-geometrica':{nIndex:'Muda o número n de etapas da construção e atualiza área e perímetro.'},
 'super-parametrica':{uPos:'Quando o referencial está ativo, percorre a posição em u na parametrização.'},
 'superficie-de-revolucao':{radianos:'Muda o ângulo de rotação em radianos: 0 inicia a construção; cerca de 6,2832 corresponde a uma volta completa.'},
 'superficies-quadricas':{ar:'Muda o parâmetro a da equação; o efeito depende da superfície selecionada.',br:'Muda o parâmetro b da equação.',cr:'Muda c; pode alterar a abertura ou a escala. Nos cilindros que não dependem de c, ele fica desativado.',khr:'Muda o k do corte horizontal z=k. Primeiro ative Corte horizontal.',kvr:'Muda o k do corte vertical. Primeiro ative Corte vertical e escolha x=k ou y=k.',opr:'Muda a opacidade da superfície; não altera sua equação.'}
 };
 let manual,content,timer,last='';
 function clean(s){return (s||'').replace(/\s+/g,' ').trim();}
 function labelName(e){const source=e.labels?.[0]||e.closest('label');if(!source)return '';const copy=source.cloneNode(true);copy.querySelectorAll('input,select,textarea,button,script,.MathJax_Preview,.MJX_Assistive_MathML').forEach(n=>n.remove());return clean(copy.textContent);}
 function name(e){return clean(e.getAttribute('aria-label')||labelName(e)||e.id||e.name||'Controle');}
 function explanation(e){
  if(rangeHelp[slug]?.[e.id])return rangeHelp[slug][e.id];
  if(e.hasAttribute('data-valor'))return slug==='teorema-da-divergencia'?'Muda o raio R da esfera fechada usada no cálculo do fluxo.':slug==='derivadas-parciais'?'Muda a coordenada do ponto na direção em que a derivada é analisada.':'Muda o nível k: escolhe qual conjunto f=k ou F=k será desenhado.';
  if(e.hasAttribute('data-corte'))return slug==='derivadas-parciais'?'Muda a coordenada mantida fixa no corte vertical.':'Muda a coordenada fixa do plano de corte. É diferente do nível k da função.';
  if(e.hasAttribute('data-passo'))return 'Muda o incremento h usado para comparar a secante com a tangente.';
  const n=name(e);
  if(/Ângulo θ/.test(n)&&slug==='coordenadas-esfericas')return 'Muda o ângulo polar θ, medido a partir do eixo z positivo, em graus.';
  if(/Ângulo φ/.test(n))return 'Muda o ângulo azimutal no plano xy, em graus.';
  if(/Raio|Distância ao eixo/.test(n))return slug==='coordenadas-esfericas'?'Muda a distância do ponto à origem.':'Muda a distância do ponto ao eixo z.';
  if(/Altura z/.test(n))return 'Muda a altura do ponto, mantendo as demais coordenadas conforme o modo escolhido.';
  return '';
 }
 function section(title,items){
  if(!items.length)return;const block=document.createElement('details');block.dataset.manualSection=title;
  const heading=document.createElement('summary');heading.textContent=title;const dl=document.createElement('dl');
  items.forEach(([label,text])=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=text;dl.append(dt,dd);});block.append(heading,dl);content.append(block);
 }
 function update(){
  if(!manual)return;
  const outside=e=>!manual.contains(e)&&!e.closest('.home-header,.aula-extras,.aula-trail-top,.contas-calculo,.fluxo-contas,.ajuda-surface,#ajuda-dock,.ajuda-first,.ajuda-quiz-modos,footer');
  const ranges=[...document.querySelectorAll('input[type=range]')].filter(outside);
  const plots=[...document.querySelectorAll('[data-aula-keyboard-plot]')];
  const signature=JSON.stringify([ranges.map(e=>[e.id,name(e),e.disabled,!!e.getClientRects().length]),plots.map(e=>e.dataset.aulaKeyboardPlot)]);
  if(signature===last)return;last=signature;const openSections=[...content.querySelectorAll('[data-manual-section][open]')].map(e=>e.dataset.manualSection);content.replaceChildren();
  const custom=window.AulaManualRenderers?.[slug];if(custom)custom(content);else {
  content.classList.add('manual-enxuto');
  const h=document.createElement('h3');h.textContent='Comece por aqui';const steps=document.createElement('ol');
  guides[slug].split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú])/).forEach(text=>{const item=document.createElement('li');item.textContent=text;steps.append(item);});content.append(h,steps);
  const is2d=plots.some(e=>e.dataset.aulaKeyboardPlot==='2d');
  const geogebra=!usesAulaGraph&&!!document.querySelector('#applet_container,#applet-container,#geogebra,#geogebra1');
  const tip=document.createElement('p');tip.className='manual-quick-tip';
  const label=document.createElement('strong');label.textContent='Para mexer no gráfico: ';
  const instruction=is2d?'arraste para deslocar a janela e use a roda ou os botões + e − para zoom.':geogebra?'use Girar vista ou Mover vista, quando disponíveis na construção. Arrastar uma bolinha pode mudar os valores.':plots.some(e=>e.dataset.aulaKeyboardPlot==='3d')?'arraste a cena 3D para girar. Use a roda ou os botões de zoom disponíveis.':'';
  if(instruction){tip.append(label,document.createTextNode(instruction));content.append(tip);}
  const practice=document.createElement('p');practice.className='manual-note';
  const prompt=document.createElement('strong');prompt.textContent='Experimente na atividade';
  practice.append(prompt,document.createElement('br'),document.createTextNode(practices[slug]));content.append(practice);
  section('O que muda em cada slider?',ranges.map(e=>[name(e),explanation(e)]).filter(([,help])=>help));
  }
  const keyboard=[['Tab / Shift + Tab','Avance ou volte entre os controles. Use Enter ou Espaço para abrir um bloco recolhível em foco.']];
  if(ranges.some(e=>!e.disabled&&e.getClientRects().length))keyboard.push(['← / → em um slider','Ajuste o valor do slider em foco. Quando houver uma caixa ao lado, você também pode digitar o valor.']);
  if(plots.some(e=>e.dataset.aulaKeyboardPlot==='2d'))keyboard.push(['Gráfico 2D em foco','Setas deslocam a janela. + ou = aproxima, − afasta e 0 restaura a vista.']);
  if(plots.some(e=>e.dataset.aulaKeyboardPlot==='3d'))keyboard.push(['Cena 3D em foco','Setas giram a cena. + ou = aproxima, − afasta e 0 restaura a vista.']);
  if(document.querySelector('#calculo-passo-a-passo,#fluxo-contas,#fluxo-plano-contas'))section('Onde conferir as contas?',[['Como chegar ao resultado','Abra o bloco perto do resultado para acompanhar os valores substituídos e a montagem do cálculo.']]);
  section('Atalhos nesta atividade',keyboard);
  const keyMenu=document.createElement('button');keyMenu.type='button';keyMenu.className='btn btn-default manual-key-menu';
  keyMenu.dataset.ajudaRecurso='keys';keyMenu.textContent='Abrir menu de atalhos do teclado';content.lastElementChild.append(keyMenu);
  content.querySelectorAll('[data-manual-section]').forEach(e=>{e.open=openSections.includes(e.dataset.manualSection);});
 }
 function schedule(){clearTimeout(timer);timer=setTimeout(update,160);}
 function start(){
  if(!document.body.classList.contains('activity-page'))return;
  manual=document.createElement('details');manual.className='manual-atividade';manual.id='manual-da-atividade';
  const summary=document.createElement('summary');summary.textContent='Manual de uso desta atividade';content=document.createElement('div');content.className='manual-content';manual.append(summary,content);
  const root=document.getElementById('root'),heading=document.querySelector('h1');
  if(root)root.before(manual);else if(heading){const next=heading.nextElementSibling;next?.classList.contains('enxuta-atalhos')?next.after(manual):heading.after(manual);}else document.querySelector('body>.container,main')?.prepend(manual);
  update();document.addEventListener('change',schedule);document.addEventListener('click',e=>{if(!manual.contains(e.target))schedule();});window.addEventListener('load',schedule);window.addEventListener('aula:graph-ready',schedule);window.addEventListener('aula:parameters-change',schedule);
  new MutationObserver(records=>{if(records.some(r=>!manual.contains(r.target)&&[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches('input,select,button,[data-aula-keyboard-plot]')||n.querySelector('input,select,button,[data-aula-keyboard-plot]')))))schedule();}).observe(document.body,{subtree:true,childList:true});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
