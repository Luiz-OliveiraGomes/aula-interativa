/* Aula Interativa: cartões dos materiais publicados na área do professor.
   Na página de Materiais, lê /materiais/documento/professor.php e insere os cartões na seção da disciplina.
   window.AulaCartao.montar(entrada) também monta a pré-visualização no painel do professor. */
(function () {
  'use strict';

  function el(tag, classe, texto) {
    const n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texto != null) n.textContent = texto;
    return n;
  }

  function imagemCapa(src) {
    const img = el('img');
    img.src = src;
    img.width = 640;
    img.height = 400;
    img.loading = 'lazy';
    img.alt = '';
    return img;
  }

  /** Cartão igual aos de materiais/index.html. entrada.capaUrl (opcional) troca a capa, para a pré-visualização. */
  function montar(e) {
    const a = el('a', 'mat-card mat-doc-card');
    a.dataset.disc = e.disc || '';
    a.href = '/materiais/documento/?id=' + encodeURIComponent(e.id || '');
    a.target = '_blank';
    a.rel = 'noopener';
    const tituloId = 'mat-doc-prof-' + (e.id || 'previa');
    a.setAttribute('aria-labelledby', tituloId);
    if (document.getElementById('materiais-nova-aba')) a.setAttribute('aria-describedby', 'materiais-nova-aba');

    const capa = el('div', 'mat-doc-capa');
    const src = e.capaUrl || (e.capa ? '/materiais/' + e.capa : '');
    if (src) capa.append(imagemCapa(src)); else capa.classList.add('mat-doc-capa-vazia'); // o CSS escreve "Sem imagem"

    const resumo = el('div', 'mat-doc-resumo');
    const meta = el('div', 'mat-meta');
    meta.append(el('span', 'mat-kind', e.disciplina || ''), el('span', '', e.tipo || ''));
    if (e.novo) meta.append(el('span', 'mat-novo', 'Novo'));
    const h3 = el('h3', '', e.titulo || '');
    h3.id = tituloId;
    const acao = el('span', 'mat-artigo-acao', 'Ver material ');
    const seta = el('span', '', '↗');
    seta.setAttribute('aria-hidden', 'true');
    acao.append(seta);
    resumo.append(meta, h3, el('p', 'mat-author', e.autor || ''), el('p', 'mat-doc-descricao', e.resumo || ''), acao);
    a.append(capa, resumo);
    return a;
  }

  window.AulaCartao = { montar: montar };

  /** Grupo "Enviados pelo professor" de uma disciplina dentro da seção. */
  function grupo(secao, disc, nomeDisciplina, enviado = true) {
    const chave = (enviado ? 'prof-' : 'site-') + disc;
    let grade = secao.querySelector('.mat-grid[data-grupo="' + chave + '"]');
    if (grade) return grade;
    const titulo = el('h3', 'mat-subtitle', enviado ? 'Enviados pelo professor' : 'Materiais da seção');
    grade = el('div', 'mat-grid');
    grade.dataset.grupo = chave;
    titulo.dataset.disc = grade.dataset.disc = disc;
    if (nomeDisciplina) titulo.textContent += ' · ' + nomeDisciplina;
    secao.append(titulo, grade);
    return grade;
  }

  function inserir(lista) {
    lista.forEach(function (e) {
      const secao = document.getElementById(e.secao);
      if (!secao || !secao.classList.contains('mat-section')) return;
      grupo(secao, e.disc, e.disciplina).append(montar(e));
    });
  }

  /** Edições feitas no painel sobre os cartões que já estão na página (materiais.json). */
  function ajustar(ajustes, classificacoes, secoes) {
    const movidos = new Set();
    document.querySelectorAll('a.mat-doc-card[href*="documento/?id="]').forEach(function (a) {
      const id = new URL(a.href, location.href).searchParams.get('id');
      const aj = id && Object.prototype.hasOwnProperty.call(ajustes, id) ? ajustes[id] : null;
      const c = Object.hasOwn(classificacoes, id) ? classificacoes[id] : null;
      if (aj?.oculto || c?.oculto) { a.hidden = true; return; }
      if (c) {
        const antigo = a.dataset.disc;
        a.dataset.disc = c.disciplina_id;
        const etiqueta = a.querySelector('.mat-kind');
        if (etiqueta && c.disciplina) etiqueta.textContent = c.disciplina;
        const trocouDisciplina = aj?.disciplina_id && antigo !== c.disciplina_id && a.closest('.mat-section')?.id === c.secao;
        if ((c.mover || trocouDisciplina) && secoes.has(c.secao)) {
          if (movidos.has(id)) { a.remove(); return; }
          movidos.add(id);
          grupo(secoes.get(c.secao), c.disciplina_id, c.disciplina, false).append(a);
        }
      }
      if (!aj) return;
      const h3 = a.querySelector('h3');
      if (h3 && aj.titulo) h3.textContent = aj.titulo;
      const tipo = a.querySelector('.mat-meta > span:nth-child(2)');
      if (tipo && aj.tipo) tipo.textContent = aj.tipo;
      if (typeof aj.autor === 'string') {
        let autor = a.querySelector('.mat-author');
        if (!autor && aj.autor && h3) { autor = el('p', 'mat-author'); h3.after(autor); }
        if (autor) { autor.textContent = aj.autor; autor.hidden = !aj.autor; }
      }
      const descricao = a.querySelector('.mat-doc-descricao');
      if (descricao && aj.resumo) descricao.textContent = aj.resumo;
      const capa = a.querySelector('.mat-doc-capa');
      if (capa && aj.capa) {
        const img = capa.querySelector('img');
        if (img) img.src = '/materiais/' + aj.capa;
        else {
          // Cartão sem imagem ("Sem imagem") ou com capa de texto: a capa escolhida no painel entra no lugar.
          capa.classList.remove('mat-doc-capa-vazia', 'mat-doc-capa-editorial');
          capa.removeAttribute('aria-hidden');
          capa.replaceChildren(imagemCapa('/materiais/' + aj.capa));
        }
      }
    });
  }

  function organizar(dados) {
    const indice = document.querySelector('.mat-index');
    if (!indice || !Array.isArray(dados.secoes)) return;
    const fim = document.querySelector('.mat-note');
    const secoes = new Map();
    const disciplinas = dados.disciplinas || [];
    const originais = Object.fromEntries([...indice.querySelectorAll('a[href^="#"]')].map(a => [a.hash.slice(1), a]));
    // Insere as novas seções antes de mover os cartões, sem reescrever os blocos didáticos do HTML.
    for (const item of dados.secoes) {
      let secao = document.getElementById(item.id);
      let titulo = secao?.querySelector(':scope > h2');
      if (!secao) {
        secao = el('section', 'mat-section');
        secao.id = item.id;
        titulo = el('h2', '', item.nome);
        secao.setAttribute('aria-label', item.nome);
        secao.append(titulo);
      }
      if (item.renomeada && titulo) titulo.textContent = item.nome;
      fim.before(secao);
      secoes.set(item.id, secao);
    }
    ajustar(dados.ajustes || {}, dados.classificacoes || {}, secoes);
    inserir(dados.materiais || []);
    const porId = new Map(disciplinas.map(d => [d.id, d]));
    for (const item of dados.secoes) {
      const secao = secoes.get(item.id);
      const cartoes = [...secao.querySelectorAll('.mat-card')];
      for (const card of cartoes) {
        const id = card.dataset.disc || (item.id === 'algebra-linear' ? 'algebra' : '');
        const d = porId.get(id);
        if (d?.oculto) card.hidden = true;
        if (d && id) card.dataset.disc = id;
      }
      for (const grade of secao.querySelectorAll('.mat-grid')) {
        if (grade.querySelector('.mat-card:not([hidden])')) continue;
        grade.hidden = true;
        let anterior = grade.previousElementSibling;
        while (anterior?.matches('.mat-subtitle, .mat-tip')) {
          anterior.hidden = true;
          if (anterior.classList.contains('mat-subtitle')) break;
          anterior = anterior.previousElementSibling;
        }
      }
      const ocupadas = new Set(cartoes.filter(c => !c.hidden && c.dataset.disc).map(c => c.dataset.disc));
      let filtros = secao.querySelector('.mat-filter');
      if (filtros || ocupadas.size > 1) {
        if (!filtros) {
          filtros = el('div', 'mat-filter');
          filtros.setAttribute('role', 'group');
          filtros.setAttribute('aria-label', 'Filtrar por disciplina');
          secao.querySelector('h2').after(filtros);
        }
        const ativo = filtros.querySelector('[aria-pressed="true"]')?.dataset.filter;
        const manter = ocupadas.has(ativo) ? ativo : 'all';
        filtros.replaceChildren(...[{ id: 'all', nome: 'Todas' }, ...disciplinas.filter(d => ocupadas.has(d.id))].map(d => {
          const botao = el('button', '', d.nome);
          botao.type = 'button';
          botao.dataset.filter = d.id;
          botao.setAttribute('aria-pressed', String(d.id === manter));
          return botao;
        }));
        filtros.hidden = ocupadas.size < 2;
        if (manter !== 'all') filtros.querySelector('[aria-pressed="true"]')?.click();
      }
      // Conta como conteúdo: cartão visível, recurso da seção ou lista de PDFs escrita no HTML
      // (a seção Álgebra Linear usa .exam-row, sem .mat-card, e sumia inteira com o link do índice).
      const temConteudo = cartoes.some(c => !c.hidden) || secao.querySelector('.exam-row:not([hidden]), [data-recurso-secao]');
      secao.hidden = !!item.oculto || !temConteudo;
      if (!secao.hidden) {
        const link = originais[item.id] || el('a', '', item.nome);
        if (item.renomeada) link.textContent = item.nome;
        link.href = '#' + item.id;
        indice.append(link);
      } else {
        originais[item.id]?.remove();
      }
    }
    const alvo = location.hash.slice(1);
    if (!originais[alvo] && secoes.has(alvo) && !secoes.get(alvo).hidden) secoes.get(alvo).scrollIntoView();
  }

  if (document.querySelector('.mat-index') && !document.querySelector('.professor-page')) {
    fetch('/materiais/documento/professor.php', { headers: { Accept: 'application/json' } })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(organizar)
      .catch(function () { /* sem catálogo do professor: a página segue com os cartões de sempre */ });
  }
})();
