/* Tours locais: cada etapa aponta para um elemento real. Seletores ausentes são ignorados. */
window.AULA_AJUDA_DADOS={
 tours:{
  atividade:{title:'Como usar esta atividade',steps:[
   {selector:'h1',text:'Este é o tema da atividade. Vamos localizar os controles e o gráfico sem alterar seus valores.'},
   {selector:'#manual-da-atividade>summary',text:'Abra o manual para consultar a função de cada controle. Ele fica recolhido para preservar espaço.'},
   {selector:'.act-controls,.activity-controls,.nivel-controles,form',text:'Aqui ficam as expressões e os parâmetros. Confira as variáveis e os limites indicados.'},
   {selector:'.act-stage,.nivel-vistas,.proj-visual,.local-graph-panel,#canvas-container,#applet_container,#geogebra',text:'Este é o gráfico. A câmera muda a vista; os parâmetros mudam a construção matemática.'},
   {selector:'#calculo-passo-a-passo>summary,#fluxo-contas>summary',text:'Abra Como chegar ao resultado para consultar a montagem do cálculo.'},
   {selector:'.aula-quiz-go',text:'Quando terminar, use o quiz do tema para testar o que aprendeu.'}
  ]},
  sintaxe:{title:'Como digitar funções',url:'/calc1-limites/',steps:[
   {selector:'#f',example:{selector:'#f',value:'x^2',apply:'#apply'},text:'Preenchemos x^2 como exemplo. Use ^ para potências e * para multiplicar: 2*x. Ao sair do tour, sua expressão e seus controles serão restaurados.'},
   {selector:'#f',text:'Use parênteses: sqrt(x), sin(x), ln(x), exp(x) ou e^x. pi representa π. As funções disponíveis dependem do leitor usado pela atividade; a tabela Funções suportadas distingue os leitores.'},
   {selector:'#apply',text:'Depois de escrever, clique em Atualizar. Revise parênteses, nomes de variáveis e domínio: sqrt(x) precisa de x≥0 e ln(x) de x>0 nos reais.'},
   {selector:'#act-error',text:'Se a expressão estiver inválida, a mensagem aparece aqui. Corrija o campo antes de interpretar o resultado.'},
   {selector:'#canvas-container',text:'Observe o gráfico da expressão aplicada. Sair restaura a configuração que estava presente antes do exemplo.'}
  ]},
  grafico:{title:'Usar o gráfico 3D',url:'/superficies-quadricas/',steps:[
   {selector:'#canvas-container',text:'Arraste a área livre para girar a superfície e use a roda do mouse para zoom. Arrastar um ponto selecionável em construções GeoGebra pode mover esse ponto.'},
   {selector:'.local-graph-toolbar',text:'A barra reúne zoom, restauração e tela cheia. Use os botões quando o mouse ou os gestos forem difíceis.'},
   {selector:'.local-fullscreen-button',text:'Tela cheia amplia a cena. Esc sai da tela cheia do navegador; o botão também permite retornar.'},
   {selector:'.act-controls',text:'Parâmetros mudam a superfície. Girar a câmera ou usar zoom modifica apenas a forma de observá-la.'}
  ]},
  parametros:{title:'Controles e parâmetros',url:'/superficies-quadricas/',steps:[
   {selector:'#tipo',text:'Escolha a família de superfícies. Cada família dá um significado próprio a a, b e c.'},
   {selector:'#ar',text:'Mova a para comparar sua influência na equação e na superfície. Você também pode digitar na caixa ao lado.'},
   {selector:'#br',text:'Mude b e compare com a. Testar um parâmetro por vez ajuda a perceber o efeito.'},
   {selector:'#cr',text:'Mude c para alterar escala ou abertura. Quando a equação não depende de c, o controle fica desativado.'},
   {selector:'#khr',text:'Ative o corte horizontal e varie k para deslocar z=k. Os campos numéricos permitem ajustes precisos sem arrastar.'}
  ]},
  quiz:{title:'Responder um quiz',url:'/quiz/?atividade=superficies-quadricas',steps:[
   {selector:'.ajuda-quiz-modos',text:'Estudo permite conferir cada questão e abrir a resolução. Prova oculta as correções até Finalizar prova. É um modo local de prática, sem fiscalização ou envio de respostas.'},
   {selector:'.quiz-card',text:'Leia a questão e marque uma alternativa ou digite a resposta. Nas respostas numéricas, use a sintaxe indicada no campo.'},
   {selector:'.quiz-card .quiz-btn',text:'No modo Estudo, Conferir avalia sua resposta. Em respostas numéricas, Enter no campo também aciona a conferência.'},
   {selector:'.quiz-solution>summary',text:'Abra a resolução para estudar as etapas. No modo Prova, ela só fica disponível após finalizar ou voltar ao modo Estudo.'},
   {selector:'.quiz-source',text:'A fonte fica identificada na questão. Um link leva ao material original quando disponível.'}
  ]}
 },
 atividades:{
  'fluxo-parametrico':[
   {selector:'.fx-modos',text:'Escolha a descrição da superfície: gráfico, equação implícita ou parametrização. Cada modo tem seus próprios campos.'},
   {selector:'.fx-painel',text:'Informe a superfície, os limites da região e a orientação da normal. Use os exemplos para começar, se desejar.'},
   {selector:'#xFieldFuncText',text:'As três componentes definem o campo vetorial que atravessa a superfície.'},
   {selector:'#canvas-container',text:'Confira a superfície na cena e use o zoom para examinar seus detalhes.'},
   {selector:'#fluxo-contas>summary',text:'Aqui você abre a parametrização, a normal e a integral montada. O resultado numérico permanece visível abaixo.'}
  ],
  'superficies-quadricas':[
   {selector:'#tipo',text:'Escolha a quádrica. A equação e os controles se atualizam para a família selecionada.'},
   {selector:'#ar',text:'Ajuste a pelo slider ou pela caixa numérica. Compare a forma antes e depois.'},
   {selector:'#corte-h',text:'Ative o corte horizontal para observar a interseção da superfície com z=k.'},
   {selector:'#khr',text:'Varie k pelo controle ou pelo valor digitado. O corte pode mudar de forma ou desaparecer.'},
   {selector:'#canvas-container',text:'Arraste para girar e compare os cortes. Restaurar vista recupera o enquadramento.'},
   {selector:'#calculo-passo-a-passo>summary',text:'Abra este bloco para estudar a substituição de parâmetros e a equação do corte.'}
  ],
  'intersecao-quadricas':[
   {selector:'#quadrica',text:'Selecione a superfície a ser cortada.'},
   {selector:'#plano',text:'Escolha a coordenada que ficará fixa no plano de corte.'},
   {selector:'#range',text:'Desloque o plano e observe como a interseção se modifica.'},
   {selector:'#formula',text:'A equação ajuda a relacionar a superfície selecionada à construção.'},
   {selector:'#geogebra',text:'Compare a curva espacial com a projeção. Use os controles da cena para girar ou mover a vista.'}
  ],
  'curvas-de-nivel':[
   {selector:'[data-modelo]',text:'Escolha um exemplo de função de duas variáveis.'},
   {selector:'.nivel-lab form',text:'Para uma função própria, digite f(x,y) e clique em Aplicar expressão.'},
   {selector:'[data-valor]',text:'O nível k escolhe o corte f(x,y)=k. A caixa ao lado aceita um valor preciso, inclusive com vírgula decimal.'},
   {selector:'.nivel-vistas',text:'O corte espacial e a vista 2D representam a mesma seleção em perspectivas diferentes.'},
   {selector:'.nivel-vista-corte',text:'Leia a equação e a classificação. Expressões livres podem gerar contornos aproximados numericamente.'}
  ]
 },
 atalhos:{
  'Geral':[['Abrir Ajuda fora de um campo de edição','?'],['Fechar Ajuda, janela ou tour','Esc'],['Percorrer controles / voltar','Tab / Shift+Tab'],['Abrir um bloco recolhível em foco','Enter ou Espaço']],
  'Edição de fórmulas':[['Copiar / colar texto selecionado','Ctrl+C / Ctrl+V'],['Selecionar o texto do campo','Ctrl+A'],['Aplicar nas atividades que indicam Enter','Enter'],['Ajustar um slider em foco','← / →']],
  'Gráficos 3D':[['Girar a vista dos gráficos de nível, com o gráfico em foco','← ↑ → ↓'],['Zoom nos gráficos de nível, com o gráfico em foco','+ / −'],['Sair da tela cheia','Esc'],['Avançar / voltar no tour de ajuda','→ / ←']],
  'Quiz':[['Conferir resposta numérica no modo Estudo','Enter no campo'],['Percorrer alternativas de um grupo','↑ / ↓'],['Marcar alternativa em foco','Espaço'],['Acionar o botão em foco','Enter ou Espaço']]
 },
 faq:[
  ['O gráfico não aparece','Confira a expressão e os limites, leia a mensagem de erro e use Restaurar vista. Depois atualize a página. Modelos muito complexos podem precisar de uma resolução menor.'],
  ['Minha expressão dá erro','Use as variáveis do campo, escreva multiplicações com * e feche os parênteses. Teste uma expressão simples e confira a tabela do leitor da atividade. Domínios reais também importam: ln(x) não aceita x≤0.'],
  ['Por que algumas imagens continuam claras no modo escuro?','Imagens, gráficos e materiais podem preservar as cores originais para manter fórmulas e contrastes legíveis. O botão de tema muda a interface, não necessariamente cada imagem.'],
  ['O celular está lento','Pause animações, reduza malha, número de termos ou subdivisões, feche outras abas e teste um exemplo simples. As caixas numéricas evitam gestos difíceis.'],
  ['Como citar o site?','Use o título da atividade, Aula Interativa — ECT/UFRN, o endereço consultado e a data de acesso. Confira os créditos em Sobre o projeto e a fonte de cada questão ou material.'],
  ['O que funciona sem internet?','O menu, os tours, o guia e estas tabelas usam arquivos locais. Links externos, o formulário de contato, vídeos e serviços externos precisam de conexão.']
 ]
};

/* TABELA GERADA */
window.AULA_AJUDA_DADOS.funcoes=[{"grupo":"Operações","nome":"+ − * /","exemplo":"(2+3)*4/2-1","aula":true,"nerdamer":true},{"grupo":"Operações","nome":"Comparações","exemplo":"2<3","aula":true,"nerdamer":false},{"grupo":"Operações","nome":"Fatorial","exemplo":"5!","aula":true,"nerdamer":true},{"grupo":"Operações","nome":"min / max (separador ;)","exemplo":"min(2;3)+max(2;3)","aula":true,"nerdamer":false},{"grupo":"Raízes e potências","nome":"Potência ^","exemplo":"2^3","aula":true,"nerdamer":true},{"grupo":"Raízes e potências","nome":"sqrt / raiz","exemplo":"sqrt(9)","aula":true,"nerdamer":true},{"grupo":"Raízes e potências","nome":"raiz","exemplo":"raiz(9)","aula":true,"nerdamer":false},{"grupo":"Raízes e potências","nome":"cbrt","exemplo":"cbrt(8)","aula":true,"nerdamer":false},{"grupo":"Raízes e potências","nome":"abs","exemplo":"abs(-3)","aula":true,"nerdamer":true},{"grupo":"Trigonométricas e inversas","nome":"sin","exemplo":"sin(0.5)","aula":true,"nerdamer":true},{"grupo":"Trigonométricas e inversas","nome":"sen","exemplo":"sen(0.5)","aula":true,"nerdamer":false},{"grupo":"Trigonométricas e inversas","nome":"cos","exemplo":"cos(0.5)","aula":true,"nerdamer":true},{"grupo":"Trigonométricas e inversas","nome":"tan","exemplo":"tan(0.5)","aula":true,"nerdamer":true},{"grupo":"Trigonométricas e inversas","nome":"tg","exemplo":"tg(0.5)","aula":true,"nerdamer":false},{"grupo":"Trigonométricas e inversas","nome":"sec","exemplo":"sec(0.5)","aula":true,"nerdamer":true},{"grupo":"Trigonométricas e inversas","nome":"csc","exemplo":"csc(0.5)","aula":true,"nerdamer":true},{"grupo":"Trigonométricas e inversas","nome":"cossec","exemplo":"cossec(0.5)","aula":true,"nerdamer":false},{"grupo":"Trigonométricas e inversas","nome":"cot","exemplo":"cot(0.5)","aula":true,"nerdamer":true},{"grupo":"Trigonométricas e inversas","nome":"cotg","exemplo":"cotg(0.5)","aula":true,"nerdamer":false},{"grupo":"Trigonométricas e inversas","nome":"asin","exemplo":"asin(0.5)","aula":true,"nerdamer":true},{"grupo":"Trigonométricas e inversas","nome":"arcsen","exemplo":"arcsen(0.5)","aula":true,"nerdamer":false},{"grupo":"Trigonométricas e inversas","nome":"acos","exemplo":"acos(0.5)","aula":true,"nerdamer":true},{"grupo":"Trigonométricas e inversas","nome":"arccos","exemplo":"arccos(0.5)","aula":true,"nerdamer":false},{"grupo":"Trigonométricas e inversas","nome":"atan","exemplo":"atan(0.5)","aula":true,"nerdamer":true},{"grupo":"Trigonométricas e inversas","nome":"arctg","exemplo":"arctg(0.5)","aula":true,"nerdamer":false},{"grupo":"Hiperbólicas","nome":"sinh","exemplo":"sinh(0.5)","aula":true,"nerdamer":true},{"grupo":"Hiperbólicas","nome":"senh","exemplo":"senh(0.5)","aula":true,"nerdamer":false},{"grupo":"Hiperbólicas","nome":"cosh","exemplo":"cosh(0.5)","aula":true,"nerdamer":true},{"grupo":"Hiperbólicas","nome":"tanh","exemplo":"tanh(0.5)","aula":true,"nerdamer":true},{"grupo":"Hiperbólicas","nome":"tgh","exemplo":"tgh(0.5)","aula":true,"nerdamer":false},{"grupo":"Exponencial e logaritmo","nome":"exp","exemplo":"exp(1)","aula":true,"nerdamer":true},{"grupo":"Exponencial e logaritmo","nome":"ln","exemplo":"ln(2)","aula":true,"nerdamer":false},{"grupo":"Exponencial e logaritmo","nome":"log","exemplo":"log(2)","aula":true,"nerdamer":true},{"grupo":"Exponencial e logaritmo","nome":"log10","exemplo":"log10(100)","aula":true,"nerdamer":true},{"grupo":"Constantes","nome":"pi / π","exemplo":"pi","aula":true,"nerdamer":true},{"grupo":"Constantes","nome":"π","exemplo":"π","aula":true,"nerdamer":true},{"grupo":"Constantes","nome":"e","exemplo":"e","aula":true,"nerdamer":true},{"grupo":"Exponencial e logaritmo","nome":"e^x (exemplo x=1)","exemplo":"e^1","aula":true,"nerdamer":true},{"grupo":"Outras funções","nome":"sign","exemplo":"sign(0.5)","aula":true,"nerdamer":true},{"grupo":"Outras funções","nome":"sinal","exemplo":"sinal(0.5)","aula":true,"nerdamer":false},{"grupo":"Outras funções","nome":"floor","exemplo":"floor(0.5)","aula":true,"nerdamer":true},{"grupo":"Outras funções","nome":"piso","exemplo":"piso(0.5)","aula":true,"nerdamer":false},{"grupo":"Outras funções","nome":"ceil","exemplo":"ceil(0.5)","aula":true,"nerdamer":true},{"grupo":"Outras funções","nome":"teto","exemplo":"teto(0.5)","aula":true,"nerdamer":false},{"grupo":"Outras funções","nome":"degrau / H","exemplo":"degrau(0)","aula":true,"nerdamer":false},{"grupo":"Outras funções","nome":"H","exemplo":"H(0)","aula":true,"nerdamer":false}];
/* COBERTURA COMPLETA DAS ATIVIDADES */
Object.assign(window.AULA_AJUDA_DADOS.atividades,{
  "calc1-limites": [
    {
      "selector": "h1",
      "text": "Escolha um exemplo ou escreva f(x). Defina a e reduza h para comparar as aproximações pelos dois lados na tabela. Nos exemplos de infinito, acompanhe o sentido de aproximação indicado."
    },
    {
      "selector": "[id=\"hr\"]",
      "text": "Controla log₁₀(h): mover para valores menores aproxima os pontos do alvo. A caixa h permite digitar diretamente a distância."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "calc1-derivada": [
    {
      "selector": "h1",
      "text": "Escolha f(x), mova a até o ponto desejado e reduza h. Compare a secante com a tangente; ative f′(x) e a reta normal para sobrepor essas construções."
    },
    {
      "selector": "[id=\"ar\"]",
      "text": "Muda o ponto a em que a secante e a tangente são analisadas."
    },
    {
      "selector": "[id=\"hr\"]",
      "text": "Muda o incremento h. Seu sinal escolhe o lado da aproximação; valores próximos de zero aproximam secante e tangente."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "calc1-taylor": [
    {
      "selector": "h1",
      "text": "Escolha a função, o centro x₀ e o ponto de avaliação xₑ. Aumente o grau n e compare o polinômio com a função e com o erro mostrado."
    },
    {
      "selector": "[id=\"nr\"]",
      "text": "Muda o grau n do polinômio de Taylor; um grau maior inclui mais derivadas."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "calc1-otimizacao": [
    {
      "selector": "h1",
      "text": "Digite um volume positivo, escolha caixa aberta ou fechada e aplique. Varie o lado x para comparar a caixa e a área; o botão de ótimo leva ao mínimo calculado."
    },
    {
      "selector": "[id=\"xr\"]",
      "text": "Muda o lado x da base. A altura se ajusta para manter o volume escolhido."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "calc1-area-entre-curvas": [
    {
      "selector": "h1",
      "text": "Digite f(x), g(x), a e b; clique em Atualizar. Use o botão de cruzamentos para ajustar os limites às interseções encontradas na janela. Ative o centroide para mostrar seu ponto."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "calc1-volume-revolucao": [
    {
      "selector": "h1",
      "text": "Escolha as curvas que representam os raios externo e interno, com R≥r≥0 no intervalo. Defina a e b, aplique e altere n para comparar discos finitos e volume pela integral."
    },
    {
      "selector": "[id=\"nr\"]",
      "text": "Muda a quantidade de discos ou anéis usados na soma aproximada."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "calc1-comprimento-arco": [
    {
      "selector": "h1",
      "text": "Digite f(x) e os limites a e b; atualize. Aumente n para refinar a linha poligonal e compare seu comprimento com a integral de arco."
    },
    {
      "selector": "[id=\"nr\"]",
      "text": "Muda o número de segmentos da aproximação poligonal."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "calc1-integrais-improprias": [
    {
      "selector": "h1",
      "text": "Escolha a função e o tipo de integral: intervalo infinito ou singularidade numa extremidade. Defina os limites e mova t para acompanhar as integrais parciais; a tendência numérica não substitui uma prova de convergência."
    },
    {
      "selector": "[id=\"tr\"]",
      "text": "Aproxima t da extremidade imprópria. A escala varia conforme o tipo escolhido; a caixa t permite definir o limite de truncamento."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "campo-eletrico": [
    {
      "selector": "h1",
      "text": "Mude a carga ajustável e observe a soma dos campos das duas cargas. A opção de densidade altera a quantidade de setas desenhadas, não os valores das cargas."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "campo-vetorial": [
    {
      "selector": "h1",
      "text": "Selecione campo rotacional, expansivo, contrátil ou uniforme e compare a distribuição e o sentido das setas. A animação ajuda a acompanhar o movimento; as explicações descrevem divergência e circulação."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "cicloides": [
    {
      "selector": "h1",
      "text": "Escolha o tipo de ciclóide, informe os raios e o intervalo angular e gere a curva. Os blocos de ciclóide e de curva estendida têm controles próprios; pare a animação para examinar um trecho."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "cinematica": [
    {
      "selector": "h1",
      "text": "Selecione um exemplo ou digite x(t), y(t), z(t). Defina o domínio, aplique e mova t. Use Animar para percorrer a curva e a opção de câmera para acompanhar a partícula."
    },
    {
      "selector": "[id=\"tSlider\"]",
      "text": "Percorre o tempo/parâmetro t e atualiza o ponto e os vetores associados."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "conchas-raup": [
    {
      "selector": "h1",
      "text": "Escolha Raup ou evolução. No modo Raup, ajuste D, T, W e os intervalos angulares; no modo evolução, ajuste λ e a curva inicial. Gere a superfície e compare os exemplos. Malha e grade afetam apenas a visualização."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "coordenadas-cilindricas": [
    {
      "selector": "h1",
      "text": "Ajuste a distância ao eixo r, o ângulo φ em graus e a altura z. Escolha qual coordenada varia ao arrastar a bolinha: angular, radial ou vertical. As demais permanecem fixas."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "coordenadas-esfericas": [
    {
      "selector": "h1",
      "text": "Ajuste o raio r e os ângulos em graus. Nesta atividade θ é medido a partir de +z e φ é o ângulo no plano xy. Arraste a bolinha na esfera ou fixe um dos ângulos pelos botões."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "curvas-de-nivel": [
    {
      "selector": "[data-modelo]",
      "text": "Escolha um exemplo de função de duas variáveis."
    },
    {
      "selector": ".nivel-lab form",
      "text": "Para uma função própria, digite f(x,y) e clique em Aplicar expressão."
    },
    {
      "selector": "[data-valor]",
      "text": "O nível k escolhe o corte f(x,y)=k. A caixa ao lado aceita um valor preciso, inclusive com vírgula decimal."
    },
    {
      "selector": ".nivel-vistas",
      "text": "O corte espacial e a vista 2D representam a mesma seleção em perspectivas diferentes."
    },
    {
      "selector": ".nivel-vista-corte",
      "text": "Leia a equação e a classificação. Expressões livres podem gerar contornos aproximados numericamente."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "curvasPlanas": [
    {
      "selector": "h1",
      "text": "Escolha ou digite a expressão polar, configure início, fim e passo angular e gere a curva. A segunda curva pode ser ativada para comparação; suas expressões e seus intervalos são independentes."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "derivadas-parciais": [
    {
      "selector": "h1",
      "text": "Escolha a função e a direção x ou y. Varie a coordenada do ponto, a coordenada mantida fixa e o incremento h para comparar a secante com a tangente ao corte."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "edt-campo-direcoes": [
    {
      "selector": "h1",
      "text": "Digite a EDO y′=f(x,y) e as condições iniciais, aplique e compare as curvas com os segmentos de direção. O passo h controla a aproximação numérica."
    },
    {
      "selector": "[id=\"hr\"]",
      "text": "Muda o passo h da aproximação numérica; passos menores produzem uma discretização mais fina."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "edt-equacao-calor": [
    {
      "selector": "h1",
      "text": "Escolha o perfil inicial e ajuste os dados da barra. Varie o tempo t para observar a evolução térmica e N para aumentar ou reduzir o número de termos da aproximação."
    },
    {
      "selector": "[id=\"tr\"]",
      "text": "Avança ou recua o tempo da evolução da temperatura."
    },
    {
      "selector": "[id=\"Nr\"]",
      "text": "Muda quantos termos são usados na série da solução."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "edt-fourier": [
    {
      "selector": "h1",
      "text": "Escolha a função periódica. Ajuste o semiperíodo L e aumente N para comparar a função com as somas parciais e observar o comportamento perto dos saltos."
    },
    {
      "selector": "[id=\"Lr\"]",
      "text": "Muda o semiperíodo L; o período da função é 2L."
    },
    {
      "selector": "[id=\"Nr\"]",
      "text": "Muda a quantidade de termos da soma de Fourier."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "edt-laplace": [
    {
      "selector": "h1",
      "text": "Escolha uma função da lista. Os parâmetros que se aplicam a ela ficam disponíveis; ajuste-os e mova s para relacionar o gráfico de f(t) com F(s). Respeite a região de convergência indicada."
    },
    {
      "selector": "[id=\"ar\"]",
      "text": "Muda o parâmetro a do fator exponencial nos exemplos que o utilizam."
    },
    {
      "selector": "[id=\"br\"]",
      "text": "Muda a frequência b dos exemplos com seno ou cosseno."
    },
    {
      "selector": "[id=\"nr\"]",
      "text": "Muda o expoente inteiro n nos exemplos com tⁿ."
    },
    {
      "selector": "[id=\"cr\"]",
      "text": "Muda o instante c do degrau ou atraso nos exemplos que o utilizam."
    },
    {
      "selector": "[id=\"sr\"]",
      "text": "Muda o ponto s em que a transformada F(s) é analisada. Confira a condição de convergência."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "edt-segunda-ordem": [
    {
      "selector": "h1",
      "text": "Ajuste massa, amortecimento, mola e força externa. Compare a resposta no tempo ao alterar um parâmetro por vez; os campos iniciais definem a posição e a velocidade de partida."
    },
    {
      "selector": "[id=\"mr\"]",
      "text": "Muda a massa m."
    },
    {
      "selector": "[id=\"gr\"]",
      "text": "Muda o coeficiente de amortecimento γ."
    },
    {
      "selector": "[id=\"kr\"]",
      "text": "Muda a constante da mola k."
    },
    {
      "selector": "[id=\"Fr\"]",
      "text": "Muda a amplitude F₀ da força externa."
    },
    {
      "selector": "[id=\"wr\"]",
      "text": "Muda a frequência angular ω da força externa."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "edt-serie-solucao": [
    {
      "selector": "h1",
      "text": "Escolha a EDO e as condições iniciais. Aumente N para incluir mais termos da série e compare a aproximação no intervalo exibido."
    },
    {
      "selector": "[id=\"Nr\"]",
      "text": "Muda a ordem de truncamento N da série aproximada."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "fluxo": [
    {
      "selector": "h1",
      "text": "Ajuste módulo do campo, área e ângulo. Observe o plano orientado e acompanhe a substituição em Φ=|F|Acos(θ). O sinal muda quando a normal passa a apontar contra o campo."
    },
    {
      "selector": "[id=\"angulo\"]",
      "text": "Inclina o plano. O ângulo controla o alinhamento de sua normal com o campo e, portanto, o sinal e o módulo do fluxo."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "fluxo-parametrico": [
    {
      "selector": ".fx-modos",
      "text": "Escolha a descrição da superfície: gráfico, equação implícita ou parametrização. Cada modo tem seus próprios campos."
    },
    {
      "selector": ".fx-painel",
      "text": "Informe a superfície, os limites da região e a orientação da normal. Use os exemplos para começar, se desejar."
    },
    {
      "selector": "#xFieldFuncText",
      "text": "As três componentes definem o campo vetorial que atravessa a superfície."
    },
    {
      "selector": "#canvas-container",
      "text": "Confira a superfície na cena e use o zoom para examinar seus detalhes."
    },
    {
      "selector": "#fluxo-contas>summary",
      "text": "Aqui você abre a parametrização, a normal e a integral montada. O resultado numérico permanece visível abaixo."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "funcoes-vetoriais": [
    {
      "selector": "h1",
      "text": "Digite as três componentes da curva e o intervalo do parâmetro, gere a construção e mova t para acompanhar o ponto e os vetores associados."
    },
    {
      "selector": "[id=\"deslizante\"]",
      "text": "Percorre o parâmetro t no intervalo definido e desloca o ponto sobre a curva."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "independencia-linear": [
    {
      "selector": "h1",
      "text": "Preencha as duas coordenadas de cada vetor e clique em Verificar. Compare vetores paralelos com vetores em direções diferentes; o gráfico e o resultado mostram a relação entre eles."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "integral-dupla": [
    {
      "selector": "h1",
      "text": "Escolha a região ou informe limites personalizados e o integrando. Clique em Atualizar região. Selecione a ordem I ou II e mova o corte para ver os limites internos; ao trocar a ordem de uma região livre, reescreva os limites."
    },
    {
      "selector": "[id=\"integral-position\"]",
      "text": "Desloca o corte na variável externa da ordem escolhida. A leitura ao lado converte a posição do controle para o valor da coordenada."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "integral-linha": [
    {
      "selector": "h1",
      "text": "Digite x(t), y(t), o intervalo e h(x,y). Gere a curva e mova o parâmetro para acompanhar o percurso e a integral escalar sobre o trecho considerado."
    },
    {
      "selector": "[id=\"t\"]",
      "text": "Percorre a curva até o valor atual de t; acompanhe o trecho e a integral exibidos."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "integral-tripla": [
    {
      "selector": "h1",
      "text": "Escolha o sólido ou digite os limites de x, y e z, além do integrando. Atualize a região e use os dois controles para deslocar o corte em x e o segmento dentro dele."
    },
    {
      "selector": "[id=\"integral-position\"]",
      "text": "Desloca o corte na direção x."
    },
    {
      "selector": "[id=\"integral-inner-position\"]",
      "text": "Move o segmento de integração dentro do corte, variando a posição em y."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "intersecao-quadricas": [
    {
      "selector": "#quadrica",
      "text": "Selecione a superfície a ser cortada."
    },
    {
      "selector": "#plano",
      "text": "Escolha a coordenada que ficará fixa no plano de corte."
    },
    {
      "selector": "#range",
      "text": "Desloque o plano e observe como a interseção se modifica."
    },
    {
      "selector": "#formula",
      "text": "A equação ajuda a relacionar a superfície selecionada à construção."
    },
    {
      "selector": "#geogebra",
      "text": "Compare a curva espacial com a projeção. Use os controles da cena para girar ou mover a vista."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "IntersecaoPlano": [
    {
      "selector": "h1",
      "text": "Na construção GeoGebra, ajuste os coeficientes do plano para mudar sua direção e seu deslocamento. Observe quando o corte do cone muda de tipo."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "interseçao-hiperboloide2": [
    {
      "selector": "h1",
      "text": "Desloque o plano e altere sua inclinação pelos dois controles. Compare a curva de interseção com a projeção no plano xy."
    },
    {
      "selector": "[id=\"range\"]",
      "text": "Desloca o plano paralelamente, alterando o parâmetro d."
    },
    {
      "selector": "[id=\"rangeI\"]",
      "text": "Altera a inclinação do plano e a forma da curva de interseção."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "LILD": [
    {
      "selector": "h1",
      "text": "Escolha a quantidade de vetores e de coordenadas e clique em Criar campos. Preencha a matriz e clique em Verificar. Use os exemplos L.I. e L.D. para comparar o posto."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "limite-duas-var": [
    {
      "selector": "h1",
      "text": "Escolha o modo da atividade, digite a função e o ponto e gere a construção. Compare caminhos de aproximação; caminhos com limites diferentes provam inexistência, mas poucos caminhos iguais não provam existência."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "operadores-lineares": [
    {
      "selector": "h1",
      "text": "Escolha a figura e selecione as operações desejadas. Execute e compare a figura original com a transformada. Quando houver várias operações, observe a ordem em que são aplicadas."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "PlanoTangente": [
    {
      "selector": "h1",
      "text": "Escolha a forma de superfície, digite a função e um ponto pertencente a ela e gere a construção. Compare a normal e o plano tangente; para uma forma implícita, confira o valor da constante."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "polares-3d": [
    {
      "selector": "h1",
      "text": "Escolha um exemplo ou digite r(t), z(t) e o intervalo. Gere a curva espacial. No modo de revolução, observe o perfil no plano yz e o intervalo de rotação indicado."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "projecao": [
    {
      "selector": "h1",
      "text": "Selecione um sólido e compare suas sombras nos três planos coordenados. Gire a vista para relacionar o sólido com cada projeção."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "projecoes-de-superficies": [
    {
      "selector": "h1",
      "text": "Escolha um exemplo ou monte as partes no editor. Clique em Atualizar projeções. Selecione xy, xz ou yz pelos botões ou clique numa sombra: a vista 2D mostra a região e suas fronteiras."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "riemann": [
    {
      "selector": "h1",
      "text": "Digite f(x), os limites e o número de divisões. Aumente n e compare as somas e a tabela. As alturas seguem a modalidade de soma da construção."
    },
    {
      "selector": "[id=\"rangeN\"]",
      "text": "Muda o número de partições n e recalcula as somas e a tabela."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "riemann-3d": [
    {
      "selector": "h1",
      "text": "Digite a função e a base retangular. Ajuste n e m para dividir a base nas duas direções; compare soma inferior e superior nos blocos da atividade."
    },
    {
      "selector": "[id=\"n1\"]",
      "text": "Muda as divisões na primeira direção do primeiro bloco."
    },
    {
      "selector": "[id=\"m1\"]",
      "text": "Muda as divisões na segunda direção do primeiro bloco."
    },
    {
      "selector": "[id=\"n2\"]",
      "text": "Muda as divisões na primeira direção da região digitada."
    },
    {
      "selector": "[id=\"m2\"]",
      "text": "Muda as divisões na segunda direção da região digitada."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "rotacao-de-vetores": [
    {
      "selector": "h1",
      "text": "Preencha as três coordenadas, clique em Plotar e escolha os eixos e os ângulos em graus. Clique em Rotacionar. Teste uma rotação de cada vez antes de combiná-las."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "secoes-conicas": [
    {
      "selector": "h1",
      "text": "Escolha a cônica e ajuste os parâmetros disponíveis na construção. Compare como sua equação e seu formato mudam; gire ou desloque a vista sem confundir câmera e parâmetros."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "serie-geometrica": [
    {
      "selector": "h1",
      "text": "Mova n para acrescentar etapas à construção. Compare a área acumulada e o perímetro: eles têm comportamentos distintos quando n cresce."
    },
    {
      "selector": "[id=\"nIndex\"]",
      "text": "Muda o número n de etapas da construção e atualiza área e perímetro."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "serie-potencia": [
    {
      "selector": "h1",
      "text": "Use 4 primeiros termos para começar e os botões de somas para acrescentar aproximações. Ative Manter somas parciais para comparar curvas; Resetar limpa essa comparação. Observe o intervalo de convergência."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "SomaDiretaR2": [
    {
      "selector": "h1",
      "text": "Use Animar para acompanhar a decomposição do vetor nas componentes do plano. Pause para examinar uma etapa e reinicie para voltar ao início."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "SomaDiretaR3": [
    {
      "selector": "h1",
      "text": "Use Animar para observar a componente no plano xy e a componente no eixo z. Pare a animação para comparar os vetores e reinicie para repetir."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "stokes": [
    {
      "selector": "h1",
      "text": "Preencha a superfície, a curva e seus intervalos, além do campo. Plote as construções e clique em Calcular. A curva precisa ser a borda da superfície e ter a orientação compatível."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "super-parametrica": [
    {
      "selector": "h1",
      "text": "Digite x(u,v), y(u,v), z(u,v) e os limites e gere a superfície. As opções de linhas e referencial acrescentam construções auxiliares; quando disponível, a posição em u percorre o referencial."
    },
    {
      "selector": "[id=\"uPos\"]",
      "text": "Quando o referencial está ativo, percorre a posição em u na parametrização."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "superficie-de-revolucao": [
    {
      "selector": "h1",
      "text": "Digite o perfil e seus limites, gere a curva e varie o ângulo de rotação. Compare uma rotação parcial com a volta completa."
    },
    {
      "selector": "[id=\"radianos\"]",
      "text": "Muda o ângulo de rotação em radianos: 0 inicia a construção; cerca de 6,2832 corresponde a uma volta completa."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "superficies-de-nivel": [
    {
      "selector": "h1",
      "text": "Escolha uma função ou aplique uma expressão própria F(x,y,z). Altere k para mudar a superfície de nível; use a altura do corte e a seleção de plano para examinar sua seção 2D."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "superficies-quadricas": [
    {
      "selector": "#tipo",
      "text": "Escolha a quádrica. A equação e os controles se atualizam para a família selecionada."
    },
    {
      "selector": "#ar",
      "text": "Ajuste a pelo slider ou pela caixa numérica. Compare a forma antes e depois."
    },
    {
      "selector": "#corte-h",
      "text": "Ative o corte horizontal para observar a interseção da superfície com z=k."
    },
    {
      "selector": "#khr",
      "text": "Varie k pelo controle ou pelo valor digitado. O corte pode mudar de forma ou desaparecer."
    },
    {
      "selector": "#canvas-container",
      "text": "Arraste para girar e compare os cortes. Restaurar vista recupera o enquadramento."
    },
    {
      "selector": "#calculo-passo-a-passo>summary",
      "text": "Abra este bloco para estudar a substituição de parâmetros e a equação do corte."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "teorema-da-divergencia": [
    {
      "selector": "h1",
      "text": "Selecione um campo ou digite suas componentes e aplique. Mude o raio da esfera e compare o fluxo com a integral da divergência; as normais da esfera apontam para fora."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ],
  "transformacoes-lineares": [
    {
      "selector": "h1",
      "text": "Selecione a transformação ou edite os coeficientes da matriz. Compare vetores e figuras antes e depois da aplicação; altere um coeficiente por vez para perceber seu efeito."
    },
    {
      "selector": ".act-controls,.activity-controls,.nivel-controles,.nivel-lab form,.fx-painel,form",
      "text": "Preencha os campos indicados nesta atividade e confirme pelo botão do próprio bloco. Selecione um exemplo para comparar configurações. O manual descreve cada campo e cada botão."
    },
    {
      "selector": ".local-graph-panel,.nivel-vistas,.proj-visual,#canvas-container,#applet_container,#geogebra,#geogebra1,canvas,svg[role=img]",
      "text": "Observe como a construção representa os valores escolhidos. Use os controles de câmera e zoom disponíveis; o manual desta atividade informa como interagir com esta cena."
    },
    {
      "selector": "#calculo-passo-a-passo>summary,#fluxo-contas>summary",
      "text": "Abra Como chegar ao resultado para acompanhar as etapas de cálculo. O bloco começa recolhido e pode ser aberto a qualquer momento."
    },
    {
      "selector": "#manual-da-atividade>summary",
      "text": "Aqui está o manual desta atividade: objetivo, interação com o gráfico, função de cada slider, campos, botões e uso pelo teclado ou celular."
    },
    {
      "selector": ".aula-quiz-go",
      "text": "Abra o quiz desta atividade para praticar. No modo Estudo, confira cada resposta e abra a resolução; em Prova, finalize para ver a correção."
    }
  ]
});
