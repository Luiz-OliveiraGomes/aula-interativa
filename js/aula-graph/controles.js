/* Controles do núcleo comum da AulaGraph. */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else (raiz.AulaGraph ??= {}).controles = fabrica();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function slider(conteiner, nome, opcoes) {
    const { min, max, passo = 0.1, valor = min, aoMudar = () => {} } = opcoes;
    if (![min, max, passo, valor].every(Number.isFinite) || min >= max || passo <= 0) {
      throw new Error('Configure os limites e o passo do controle.');
    }
    const doc = conteiner.ownerDocument;
    const rotulo = doc.createElement('label');
    const titulo = doc.createElement('span');
    titulo.textContent = nome;
    const campo = doc.createElement('input');
    campo.type = 'range';
    campo.min = min;
    campo.max = max;
    campo.step = passo;
    const saida = doc.createElement('output');
    const formato = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 8 });
    function atualizar() {
      saida.value = formato.format(campo.valueAsNumber);
    }
    campo.value = valor;
    atualizar();
    campo.addEventListener('input', () => {
      atualizar();
      aoMudar(campo.valueAsNumber);
    });
    rotulo.append(titulo, campo, saida);
    conteiner.append(rotulo);
    return {
      elemento: rotulo,
      get valor() { return campo.valueAsNumber; },
      definir(novo, avisar = true) {
        if (!Number.isFinite(novo)) throw new Error('O controle precisa de um número finito.');
        campo.value = novo;
        atualizar();
        if (avisar) aoMudar(campo.valueAsNumber);
      },
      remover() { rotulo.remove(); }
    };
  }

  function rotuloLatex(elemento, tex, mathjax = elemento.ownerDocument.defaultView.MathJax) {
    if (elemento.dataset.aulaTex === tex) return;
    elemento.dataset.aulaTex = tex;
    elemento.textContent = '\\(' + tex + '\\)';
    if (mathjax?.Hub?.Queue) mathjax.Hub.Queue(['Typeset', mathjax.Hub, elemento]);
  }

  function animacao(atualizar, ambiente = globalThis) {
    let ativo = false;
    let quadro = null;
    let anterior = null;
    let tempo = 0;
    function avancar(agora) {
      if (!ativo) return;
      quadro = null;
      const delta = anterior === null ? 0 : Math.min(0.05, Math.max(0, (agora - anterior) / 1000));
      anterior = agora;
      tempo += delta;
      try { atualizar(tempo, delta); }
      catch (erro) { ativo = false; anterior = null; throw erro; }
      if (ativo && quadro === null) quadro = ambiente.requestAnimationFrame(avancar);
    }
    return {
      iniciar() {
        if (ativo) return;
        ativo = true;
        quadro = ambiente.requestAnimationFrame(avancar);
      },
      parar() {
        ativo = false;
        anterior = null;
        if (quadro !== null) ambiente.cancelAnimationFrame(quadro);
        quadro = null;
      },
      get ativa() { return ativo; }
    };
  }

  return { slider, rotuloLatex, animacao };
});
