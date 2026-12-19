(function () {
  'use strict';
  function graphKEditors() {
    document.querySelectorAll('#applet_container,#geogebra,#geogebra1').forEach(graph=>{
      const api=graph.aulaGraphApi;
      if(!api||graph.dataset.typedK||document.querySelector('#k,.typed-parameter-value'))return;
      try{
        if(!api.exists('k')||api.getObjectType('k')!=='numeric'||typeof api.isIndependent!=='function'||!api.isIndependent('k'))return;
        const initial=api.getValue('k');if(!Number.isFinite(initial))return;
        const label=document.createElement('label');label.className='graph-live-controls typed-graph-k';label.append('Valor de k ');
        const box=document.createElement('input');box.type='text';box.inputMode='decimal';box.value='';box.placeholder=String(initial);box.setAttribute('aria-label','Digitar valor de k');
        label.append(box);graph.before(label);graph.dataset.typedK='true';
        function apply(){const raw=box.value.trim();if(!raw){box.setCustomValidity('');return;}let n;try{n=window.AulaParametro?AulaParametro.parse(raw):Number(raw.replace(',','.'));}catch(_){n=NaN;}if(!Number.isFinite(n)){box.setCustomValidity('Digite um número válido.');return;}box.setCustomValidity('');api.setValue('k',n);box.placeholder=String(n);}
        box.addEventListener('input',apply);box.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();apply();}});
        graph.addEventListener('pointerup',()=>{box.placeholder=String(api.getValue('k'));box.value='';});
      }catch(_){}
    });
  }
  function start() {
    if (!document.body.classList.contains('activity-page')) return;
    document.body.classList.add('pagina-enxuta');
    const graphSelector = '.act-workspace,.integral-workspace,.nivel-lab,.proj-visual,.raup-workspace,.polar3d-workspace';
    const surfaceSelector = '.local-graph-panel,[data-aula-graph],#canvas-container,#applet_container,#geogebra,#geogebra1,.activity-controls';
    const interactive = 'input,select,textarea,button,canvas,svg,iframe,[role="alert"],[role="status"],output,'
      + graphSelector + ',' + surfaceSelector;
    function disclosure(parent, nodes, label) {
      if (!nodes.length) return null;
      const details = document.createElement('details'); details.className = 'enxuta-detalhes';
      const summary = document.createElement('summary'); summary.textContent = label;
      const content = document.createElement('div'); content.className = 'enxuta-conteudo';
      parent.insertBefore(details, nodes[0]); details.append(summary, content);
      nodes.forEach(node => content.append(node));
      details.addEventListener('toggle', () => window.dispatchEvent(new Event('resize')));
      return details;
    }
    // Keep the original elements and listeners: only their presentation changes.
    document.querySelectorAll('.learning-intro,.raup-equations').forEach(section => {
      if (section.closest('.act-controls,.activity-controls')) return;
      const title = section.querySelector('h2');
      const label = title ? title.textContent.trim() : 'Conceito e passo a passo';
      const blocks = [...section.children];
      const theory = blocks.filter(node => !node.matches(interactive) && !node.querySelector(interactive));
      if (theory.map(n => n.textContent).join('').length < 130) return;
      const details = disclosure(section, theory, 'Saiba mais · ' + label);
      // A graph embedded in a lesson stays visible, ahead of its explanation.
      if (section.querySelector(graphSelector) && details) section.append(details);
      section.classList.add('enxuta-intro');
    });
    document.querySelectorAll('.proj-painel').forEach(section => {
      if (section.querySelector(interactive) || section.querySelector('button')) return;
      const title = section.querySelector('h2');
      if (title) { disclosure(section, [...section.children], 'Saiba mais · ' + title.textContent); section.classList.add('enxuta-intro'); }
    });
    // Group existing control sections without changing input IDs or values.
    document.querySelectorAll('.act-controls').forEach(panel => {
      [...panel.querySelectorAll(':scope > h3')].forEach(heading => {
        const nodes = [heading];
        let next = heading.nextElementSibling;
        while (next && !/^H[23]$/.test(next.tagName)) { nodes.push(next); next = next.nextElementSibling; }
        const label = heading.textContent.trim();
        const group = disclosure(panel, nodes, label);
        group.classList.add('enxuta-grupo');
        group.open = !matchMedia('(max-width:900px)').matches && !/visualiza|aparência|avançad/i.test(label);
        heading.classList.add('enxuta-titulo-interno');
      });
    });
    document.querySelectorAll('#act-description,.act-description').forEach(description => {
      if (description.textContent.length > 130) disclosure(description.parentElement, [description], 'Sobre esta superfície');
    });
    // Repeated prose around the older controls can be consulted on demand.
    document.querySelectorAll('.activity-controls > p.recuo,.activity-controls > p.act-help').forEach(p => {
      if (p.id || p.hasAttribute('role') || p.closest('details') || p.textContent.length < 130) return;
      disclosure(p.parentElement, [p], 'Saiba mais · como usar');
    });
    const h1 = document.querySelector('main h1, body > .container h1');
    const graph = document.querySelector(graphSelector) || document.querySelector('#root, ' + surfaceSelector);
    if (h1 && graph) {
      if (!graph.id) graph.id = 'explorar-grafico';
      const nav = document.createElement('nav'); nav.className = 'enxuta-atalhos'; nav.setAttribute('aria-label', 'Nesta atividade');
      const add = (label, target) => { const a = document.createElement('a'); a.textContent = label; a.href = '#' + target.id; nav.append(a); };
      add('Explorar', graph);
      const details = document.querySelector('.enxuta-detalhes:not(.enxuta-grupo)');
      if (details) {
        if (!details.id) details.id = 'saiba-mais';
      }
      const quiz = document.querySelector('.aula-quiz');
      if (quiz) { if (!quiz.id) quiz.id = 'teste-se'; add('Teste-se', quiz); }
      h1.after(nav);
    }
    // Expanding a hash destination also makes links to examples work.
    function revealHash() {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!target) return;
      for (let n = target; n; n = n.parentElement) if (n.tagName === 'DETAILS') n.open = true;
    }
    window.addEventListener('hashchange', revealHash); revealHash();
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    document.querySelectorAll('input[type="range"]').forEach(range => {
      const label = range.closest('label');
      const name = (range.getAttribute('aria-label') || label?.textContent || '').replace(/\s+/g,' ').trim();
      if (!/\bk\b/i.test(name) && !(range.hasAttribute('data-corte') && range.closest('.nivel-lab'))) return;
      if (range.parentElement.querySelector('input:not([type="range"]):not([type="checkbox"])')) return;
      const row = document.createElement('span'); row.className = 'typed-parameter-row';
      range.before(row); row.append(range);
      const box = document.createElement('input'); box.type = 'text'; box.inputMode = 'decimal'; box.autocomplete = 'off';
      box.className = 'typed-parameter-value'; box.setAttribute('aria-label','Digitar '+name); box.placeholder = range.value; box.value = '';
      if(!range.hasAttribute('aria-label'))range.setAttribute('aria-label',name+' (controle deslizante)');
      const error = document.createElement('span'); error.className = 'typed-parameter-error'; error.setAttribute('role','status');
      row.append(box,error);
      function apply() {
        const raw=box.value.trim();
        if(!raw){box.setCustomValidity('');error.textContent='';return;}
        let value;
        try {value=window.AulaParametro?AulaParametro.parse(raw):window.AulaExpr?AulaExpr.compile(raw.replace(',','.'),[])():Number(raw.replace(',','.'));}catch(_){value=NaN;}
        if(!Number.isFinite(value)){box.setCustomValidity('Digite um número válido.');error.textContent='Digite um número válido.';return;}
        box.setCustomValidity('');error.textContent='';
        // Preserve the precise typed value instead of rounding it to a slider step.
        range.step='any';
        if(value<Number(range.min))range.min=String(value);
        if(value>Number(range.max))range.max=String(value);
        range.value=String(value);box.placeholder=String(value);
        range.dispatchEvent(new Event('input',{bubbles:true}));
        range.dispatchEvent(new Event('change',{bubbles:true}));
      }
      let typed=false;
      box.addEventListener('input',()=>{typed=true;apply();typed=false;});
      box.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();typed=true;apply();typed=false;}});
      range.addEventListener('input',()=>{box.placeholder=range.value;if(!typed)box.value='';});
    });
    graphKEditors();
  }
  window.addEventListener('aula:graph-ready',graphKEditors);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
