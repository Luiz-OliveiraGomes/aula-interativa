/* Receitas declarativas de gráficos do Aula Assistente. */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) {
    module.exports = fabrica(raiz, require('./aula-graph/expr.js'), require('./aula-graph/espaco.js'));
  } else {
    const expr = [raiz.AulaExpr, raiz.AulaGraph?.expr].find(e => e?.ler && e.compilar && e.derivar);
    raiz.AulaAssistenteGraficos = fabrica(raiz, expr);
  }
})(globalThis, function (raiz, Expr, EspacoNode) {
  'use strict';

  const LIMITE = 1e6;
  const MAX_CAMADAS = 8;
  const COR = ['#185abd', '#a32978', '#00836b', '#ae5112', '#7044c4', '#aa2d35', '#176e84', '#655c22'];
  const COR_ESCURA = ['#78b5ff', '#f590c7', '#55d6b2', '#ffab70', '#bea8ff', '#ff9097', '#6ad1e8', '#e0ce79'];

  function objeto(valor, campos) {
    if (!valor || Object.getPrototypeOf(valor) !== Object.prototype ||
        Object.keys(valor).some(chave => !campos.includes(chave))) {
      throw new Error('Use apenas os campos previstos na receita.');
    }
  }

  function numero(v) {
    if (!Number.isFinite(v) || Math.abs(v) > LIMITE) throw new Error('Use números finitos entre -1 milhão e 1 milhão.');
    return v;
  }

  function coordenadas(v, dimensao) {
    if (!Array.isArray(v) || v.length !== dimensao) throw new Error('Informe ' + dimensao + ' coordenadas.');
    return Array.from(v, numero);
  }

  function intervalo(v) {
    const [a, b] = coordenadas(v, 2);
    if (a >= b || b - a < .000001) throw new Error('Informe um intervalo crescente com comprimento de pelo menos 0,000001.');
    return [a, b];
  }

  function texto(v, limite = 100) {
    if (typeof v !== 'string' || !v.trim() || v.length > limite || /[\u0000-\u001f\u007f]/.test(v)) {
      throw new Error('Informe um texto de uma linha com até ' + limite + ' caracteres.');
    }
    return v.trim();
  }

  function expressao(variaveis) {
    return v => {
      const expr = texto(v, 200);
      Expr.compilar(expr, variaveis); // Também confere nomes de variáveis e funções.
      return expr;
    };
  }

  const emX = expressao(['x']);
  const emXY = expressao(['x', 'y']);
  const emT = expressao(['t']);
  const par = v => coordenadas(v, 2);
  const trio = v => coordenadas(v, 3);
  const niveis = v => {
    if (!Array.isArray(v) || v.length < 1 || v.length > 8) throw new Error('Informe de 1 a 8 níveis.');
    return Array.from(v, numero);
  };
  const esquemas = {
    '2d': {
      funcao: { expr: emX },
      parametrica: { x: emT, y: emT, t: intervalo },
      polar: { r: emT, t: intervalo },
      area: { f: emX, g: emX, a: numero, b: numero },
      tangente: { f: emX, x0: numero },
      ponto: { x: numero, y: numero },
      segmento: { de: par, ate: par },
      texto: { em: par, texto },
      campo: { x: emXY, y: emXY },
      niveis: { expr: emXY, niveis }
    },
    '3d': {
      superficie: { expr: emXY, x: intervalo, y: intervalo },
      curva: { x: emT, y: emT, z: emT, t: intervalo },
      ponto: { x: numero, y: numero, z: numero },
      vetor: { origem: trio, componentes: trio }
    }
  };

  function validar(receita) {
    objeto(receita, ['tipo', 'titulo', 'vista', 'camadas']);
    const { tipo, camadas } = receita;
    if (tipo !== '2d' && tipo !== '3d') throw new Error('O tipo do gráfico deve ser 2d ou 3d.');
    if (!Array.isArray(camadas) || camadas.length < 1 || camadas.length > MAX_CAMADAS) {
      throw new Error('Informe de 1 a 8 camadas.');
    }
    const eixos = tipo === '2d' ? ['x', 'y'] : ['x', 'y', 'z'];
    const vista = {};
    if (receita.vista !== undefined) {
      objeto(receita.vista, eixos);
      for (const eixo of Object.keys(receita.vista)) vista[eixo] = intervalo(receita.vista[eixo]);
    }
    return {
      tipo, titulo: receita.titulo === undefined ? (tipo === '2d' ? 'Gráfico 2D' : 'Gráfico 3D') : texto(receita.titulo),
      vista,
      camadas: Array.from(camadas, (c, i) => {
        try {
          if (!c || typeof c.tipo !== 'string' || !Object.hasOwn(esquemas[tipo], c.tipo)) {
            throw new Error('Tipo de camada desconhecido para ' + tipo + '.');
          }
          const esquema = esquemas[tipo][c.tipo];
          objeto(c, ['tipo', 'rotulo', ...Object.keys(esquema)]);
          const camada = { tipo: c.tipo };
          if (c.rotulo !== undefined) camada.rotulo = texto(c.rotulo);
          for (const [campo, ler] of Object.entries(esquema)) {
            if (campo === 'g' && c.g === undefined) continue;
            camada[campo] = ler(c[campo]);
          }
          if (c.tipo === 'area') intervalo([camada.a, camada.b]);
          if (c.tipo === 'tangente') {
            const f = Expr.ler(camada.f);
            numero(Expr.compilar(f)(camada.x0));
            numero(Expr.compilar(Expr.derivar(f, 'x'))(camada.x0));
          }
          if (c.tipo === 'vetor') {
            if (camada.componentes.every(v => v === 0)) throw new Error('O vetor precisa ter direção.');
            camada.origem.forEach((v, eixo) => numero(v + camada.componentes[eixo]));
          }
          return camada;
        } catch (e) {
          throw new Error('Camada ' + (i + 1) + ': ' + e.message);
        }
      })
    };
  }

  function compilar(expr, variaveis) {
    const f = Expr.compilar(expr, variaveis);
    return (...args) => {
      const v = f(...args);
      return Math.abs(v) <= LIMITE ? v : NaN;
    };
  }

  const rotulos = {
    funcao: c => 'y = ' + c.expr,
    parametrica: c => 'Curva (' + c.x + ', ' + c.y + ')',
    polar: c => 'r = ' + c.r,
    area: (c, es) => (es ? 'Región en [' : 'Região em [') + c.a + ', ' + c.b + ']',
    tangente: (c, es) => (es ? 'Tangente en x = ' : 'Tangente em x = ') + c.x0,
    ponto: c => '(' + [c.x, c.y, c.z].filter(v => v !== undefined).join(', ') + ')',
    segmento: () => 'Segmento',
    texto: c => c.texto,
    campo: c => 'Campo (' + c.x + ', ' + c.y + ')',
    niveis: (c, es) => (es ? 'Curvas de nivel de ' : 'Curvas de nível de ') + c.expr,
    superficie: c => 'z = ' + c.expr,
    curva: c => 'Curva (' + [c.x, c.y, c.z].join(', ') + ')',
    vetor: (c, es) => (es ? 'Vector (' : 'Vetor (') + c.componentes.join(', ') + ')'
  };

  function desenho2d(c) {
    switch (c.tipo) {
      case 'funcao': return { f: compilar(c.expr, ['x']) };
      case 'parametrica': return { x: compilar(c.x, ['t']), y: compilar(c.y, ['t']), n: 500 };
      case 'polar': {
        const r = compilar(c.r, ['t']);
        return { tipo: 'parametrica', x: t => r(t) * Math.cos(t), y: t => r(t) * Math.sin(t), n: 500 };
      }
      case 'area': return { f: compilar(c.f, ['x']), g: c.g && compilar(c.g, ['x']), opacidade: .24 };
      case 'campo': {
        const x = compilar(c.x, ['x', 'y']), y = compilar(c.y, ['x', 'y']);
        return { F: (a, b) => [x(a, b), y(a, b)] };
      }
      case 'niveis': return { f: compilar(c.expr, ['x', 'y']), n: 60 };
      default: return {};
    }
  }

  function preparar3d(receita, espaco) {
    const pontos = [];
    const camadas = receita.camadas.map((c, i) => {
      switch (c.tipo) {
        case 'superficie': {
          const malha = espaco.malhaGrafico(compilar(c.expr, ['x', 'y']), c.x, c.y, 30);
          if (!malha.indices.length) throw new Error('Camada ' + (i + 1) + ': a superfície não tem região finita no domínio.');
          pontos.push(malha.min, malha.max);
          return { malha };
        }
        case 'curva': {
          const f = [c.x, c.y, c.z].map(e => compilar(e, ['t']));
          function r(t) { return f.map(g => g(t)); }
          let anterior = false, segmento = false;
          for (let j = 0; j <= 180; j++) {
            const p = r(c.t[0] + (c.t[1] - c.t[0]) * j / 180);
            const valido = p.every(Number.isFinite);
            if (valido) pontos.push(p);
            segmento ||= anterior && valido;
            anterior = valido;
          }
          if (!segmento) throw new Error('Camada ' + (i + 1) + ': a curva não tem trecho finito no intervalo.');
          return { r };
        }
        case 'ponto': pontos.push([c.x, c.y, c.z]); break;
        case 'vetor': pontos.push(c.origem, c.origem.map((v, j) => v + c.componentes[j])); break;
      }
      return {};
    });
    const limites = ['x', 'y', 'z'].map((eixo, i) => {
      if (receita.vista[eixo]) return receita.vista[eixo];
      const valores = pontos.map(p => p[i]);
      const min = Math.min(...valores), max = Math.max(...valores);
      return max - min >= .000001 ? [min, max] : [min - .5, max + .5];
    });
    return { camadas, limites };
  }

  const espaco = () => EspacoNode || raiz.AulaGraph.espaco;

  function resumir(receita) {
    const descricoes = receita.camadas.map(c => c.tipo === 'area' ? rotulos.area(c) : c.tipo);
    return 'Gráfico ' + receita.tipo.toUpperCase() + ' preparado com ' + descricoes.join(', ') + '.';
  }

  function renderizar2d(visor, receita, descricao, cores) {
    const canvas = visor.ownerDocument.createElement('canvas');
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', descricao);
    visor.append(canvas);
    const p = raiz.AulaGraph.plano.criar(canvas, receita.vista);
    const camadas = receita.camadas.map((c, i) => ({ ...c, ...desenho2d(c), cor: cores[i], indice: i }));
    // Primeiro o preenchimento, para deixar os traços e os pontos em primeiro plano.
    camadas.filter(c => c.tipo === 'area').concat(camadas.filter(c => c.tipo !== 'area')).forEach(p.adicionar);
    return p;
  }

  function renderizar3d(visor, receita, descricao, cores, escuro, preparado) {
    const E = espaco(), THREE = raiz.THREE;
    const [x, y, z] = preparado.limites;
    const largura = Math.max(x[1] - x[0], y[1] - y[0], z[1] - z[0]);
    const p = E.superficie(visor, THREE, null, {
      x, y, rotulo: descricao, alvo: [x, y, z].map(([a, b]) => (a + b) / 2),
      fundo: escuro ? 0x18212f : 0xffffff, distancia: 2.4 * largura, tamanhoEixos: .76 * largura,
      criarRenderer: () => raiz.createLocalRenderer({ antialias: true, aulaGraph: true })
    });
    try {
      receita.camadas.forEach((c, i) => {
        const cor = parseInt(cores[i].slice(1), 16);
        switch (c.tipo) {
          case 'superficie':
            p.cena.add(E.paraThree(THREE, preparado.camadas[i].malha, {
              cor, opacidade: .84, corMalha: escuro ? 0xb6c8df : 0x1d2b3a
            }));
            break;
          case 'curva': p.adicionarCurva(preparado.camadas[i].r, c.t, { n: 180, cor }); break;
          case 'ponto': p.adicionarPonto([c.x, c.y, c.z], { cor, raio: .019 * largura, rotulo: c.rotulo }); break;
          case 'vetor': p.adicionarSeta(c.origem, c.componentes, cor, .013 * largura); break;
        }
      });
      p.atualizar();
      return p;
    } catch (e) {
      p.destruir();
      throw e;
    }
  }

  function montar(local, dados, ampliado = false, idioma = 'pt') {
    const es = idioma === 'es';
    const t = (pt, espanhol) => es ? espanhol : pt;
    const receita = validar(dados);
    const doc = local.ownerDocument;
    const figura = doc.createElement('figure');
    const visor = doc.createElement('div');
    const legenda = doc.createElement('figcaption');
    const titulo = doc.createElement('strong');
    const lista = doc.createElement('ul');
    const controles = doc.createElement('div');
    figura.className = 'assistente-grafico';
    visor.className = 'assistente-grafico-visor';
    controles.className = 'assistente-grafico-controles';
    titulo.textContent = receita.titulo;
    legenda.append(titulo, lista);
    figura.append(visor, legenda, controles);
    local.append(figura);
    const nomes = receita.camadas.map(c => c.rotulo || rotulos[c.tipo](c, es));
    const descricao = receita.titulo + t('. Camadas: ', '. Capas: ') + nomes.join('; ') + '.';
    const preparado = receita.tipo === '3d' ? preparar3d(receita, espaco()) : null;
    const marcas = nomes.map(nome => {
      const item = doc.createElement('li');
      const marca = doc.createElement('span');
      marca.setAttribute('aria-hidden', 'true');
      item.append(marca, nome);
      lista.append(item);
      return marca;
    });
    let renderizador, anterior, modal;

    function atualizarTema() {
      const escuro = doc.documentElement.getAttribute('data-tema') === 'escuro';
      if (escuro === anterior) return;
      anterior = escuro;
      const cores = escuro ? COR_ESCURA : COR;
      marcas.forEach((marca, i) => { marca.style.backgroundColor = cores[i]; });
      if (renderizador) {
        if (receita.tipo === '2d') {
          renderizador.objetos.forEach(c => { c.cor = cores[c.indice]; });
          renderizador.desenhar();
          return;
        }
        renderizador.destruir();
      }
      renderizador = receita.tipo === '2d'
        ? renderizar2d(visor, receita, descricao, cores)
        : renderizar3d(visor, receita, descricao, cores, escuro, preparado);
    }

    function botao(texto, acao, rotulo) {
      const b = doc.createElement('button');
      b.type = 'button';
      b.textContent = texto;
      if (rotulo) b.setAttribute('aria-label', rotulo);
      b.addEventListener('click', acao);
      controles.append(b);
      return b;
    }

    function abrir() {
      const dialogo = doc.createElement('dialog');
      const conteudo = doc.createElement('div');
      const fechar = doc.createElement('button');
      dialogo.className = 'assistente-grafico-dialogo';
      dialogo.setAttribute('aria-label', receita.titulo);
      fechar.type = 'button';
      fechar.textContent = t('Fechar gráfico', 'Cerrar gráfico');
      fechar.addEventListener('click', () => dialogo.close());
      dialogo.append(fechar, conteudo);
      doc.body.append(dialogo);
      dialogo.showModal();
      fechar.focus();
      let destruir;
      modal = dialogo;
      dialogo.addEventListener('close', () => {
        destruir?.();
        dialogo.remove();
        modal = null;
      }, { once: true });
      try { destruir = montar(conteudo, receita, true, idioma); }
      catch (e) { conteudo.textContent = t('Não foi possível ampliar este gráfico.', 'No se pudo ampliar este gráfico.'); }
    }

    // Alguns navegadores só entregam tamanho após inserir o elemento no painel.
    try { atualizarTema(); }
    catch (e) { figura.remove(); throw e; }
    const observador = new MutationObserver(atualizarTema);
    observador.observe(doc.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
    botao('−', () => renderizador.zoom(1 / 1.2), t('Reduzir zoom do gráfico', 'Alejar el gráfico'));
    botao('+', () => renderizador.zoom(1.2), t('Aumentar zoom do gráfico', 'Acercar el gráfico'));
    if (!ampliado) botao('Ampliar', abrir);
    return () => {
      modal?.close();
      observador.disconnect();
      renderizador.destruir?.();
      figura.remove();
    };
  }

  return { validar, resumir, montar, preparar3d: receita => preparar3d(receita, espaco()) };
});
