/* Controles e exemplos específicos de Superfícies quádricas. */
window.AulaManualRenderers=window.AulaManualRenderers||{};
window.AulaManualRenderers['superficies-quadricas']=function(content){
 const el=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
 content.classList.add('manual-quad');
 content.append(el('h3','Comece em 3 passos'));
 const steps=el('ol');[
 'Escolha uma superfície no menu Superfície.',
 'Mude a, b ou c e observe a forma e a equação.',
 'Marque Corte horizontal e varie k para ver a curva formada pelo corte.'
 ].forEach(text=>steps.append(el('li',text)));content.append(steps);
 const tip=el('p');tip.className='manual-quad-tip';tip.append(el('strong','Para mexer no gráfico: '),document.createTextNode('arraste para girar e use a roda ou os botões + e − para zoom. Restaurar vista volta ao enquadramento inicial.'));content.append(tip);
 function group(id,title,rows,note){const d=el('details');d.dataset.manualSection=id;d.append(el('summary',title));const dl=el('dl');rows.forEach(([label,text])=>{dl.append(el('dt',label),el('dd',text));});d.append(dl);if(note)d.append(el('p',note));content.append(d);}
 group('forma','O que muda a forma? — a, b e c',[
 ['Superfície','Troca o tipo: elipsoide, cone, cilindro, paraboloide ou hiperboloide.'],
 ['a e b','Mudam as escalas nas direções indicadas pela equação. No elipsoide, por exemplo, aumentar a alonga a superfície na direção x.'],
 ['c','Muda a escala ou a abertura, conforme a superfície. Nos cilindros, fica desativado porque a equação não usa c.']
 ],'Arraste o slider ou digite na caixa ao lado. Teste um parâmetro por vez para perceber seu efeito.');
 group('cortes','Como usar os cortes?',[
 ['Corte horizontal','Marque a opção. O plano z=k atravessa a superfície; variar k sobe ou desce o plano.'],
 ['Corte vertical','Marque a opção e escolha x=k ou y=k. Varie k para deslocar esse plano.'],
 ['O que observar','A curva pode ser uma elipse, uma hipérbole, uma parábola ou uma reta. Em algumas posições, não há interseção.']
 ],'Exemplo: no elipsoide, comece com z=0 e aumente k. O corte encolhe até desaparecer ao ultrapassar a superfície. Os valores k horizontal e vertical são independentes.');
 group('aparencia','Como ajustar a aparência?',[
 ['Exibição','Escolha superfície com malha, só malha, superfície translúcida ou maciça.'],
 ['Opacidade','Um valor menor deixa a superfície mais transparente.'],
 ['Plano xy','Mostra ou esconde o plano de referência z=0.'],
 ['Tela cheia','Amplia o gráfico. Use o mesmo botão ou Esc para voltar.']
 ],'Esses controles mudam a visualização; a equação continua a mesma.');
 group('leitura','Como interpretar o corte?',[
 ['Equação e corte','Compare a equação com a curva desenhada. Abra Como chegar ao resultado para acompanhar a substituição dos valores.'],
 ['Caixas de k','Digite o valor do corte horizontal ou vertical na caixa correspondente. O valor em cinza é o atual. Você pode usar vírgula decimal.'],
 ['Mensagem de erro','Revise a expressão e os valores indicados antes de interpretar o desenho.'],
 ['Para praticar','Abra Teste-se no final da atividade.']
 ]);
};
