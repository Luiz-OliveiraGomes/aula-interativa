(() => {
  'use strict';
  const montar = document.querySelector('#sugestao-montar');
  if (montar) {
    const original = montar.elements.namedItem('original');
    if (!original.value) {
      let contexto;
      try {
        const chave = 'aula-assistente:sugestao-contexto';
        const bruto = sessionStorage.getItem(chave);
        sessionStorage.removeItem(chave);
        contexto = JSON.parse(bruto || 'null');
      } catch (e) { /* O professor pode escolher a página e escrever o pedido. */ }
      if (contexto && Date.now() - contexto.capturado < 120000) {
        if (typeof contexto.pedido === 'string') original.value = contexto.pedido.slice(0, 2000);
        if (typeof contexto.pagina === 'string') montar.elements.namedItem('aberta').value = contexto.pagina;
        if (Array.isArray(contexto.estado) && contexto.estado.length) {
          montar.elements.namedItem('estado').value = JSON.stringify(contexto.estado);
        }
      }
    }
    const incluir = document.querySelector('#sugestao-usar-estado');
    const dados = montar.elements.namedItem('estado');
    if (dados.value) incluir.parentElement.hidden = false;
    const botao = montar.querySelector('button[type="submit"]');
    const andamento = document.querySelector('#sugestao-andamento');
    montar.addEventListener('submit', () => {
      if (!incluir.checked) dados.value = '';
      botao.disabled = true;
      andamento.textContent = 'Montando a sugestão…';
    });
    window.addEventListener('pageshow', () => {
      botao.disabled = false;
      andamento.textContent = '';
    });
  }

  for (const botao of document.querySelectorAll('.sugestoes-copiar')) {
    botao.addEventListener('click', async () => {
      const bloco = botao.closest('article').querySelector('.sugestoes-exportar');
      const texto = bloco.querySelector('textarea');
      const status = botao.parentElement.querySelector('[role="status"]');
      try {
        await navigator.clipboard.writeText(texto.value);
        status.textContent = 'Markdown copiado.';
      } catch (e) {
        bloco.open = true;
        texto.select();
        status.textContent = 'Texto selecionado. Use Ctrl+C para copiar.';
      }
    });
  }

  for (const formulario of document.querySelectorAll('.sugestoes-apagar')) {
    formulario.addEventListener('submit', evento => {
      if (!window.confirm('Apagar esta sugestão?')) evento.preventDefault();
    });
  }
})();
