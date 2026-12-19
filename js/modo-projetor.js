/*
 * Aula Interativa: modo projetor, para o professor usar a atividade em sala.
 * Usa a "Tela cheia" que já existe (gráfico + gaveta de parâmetros) e, enquanto estiver ativo:
 *  - aumenta a letra dos controles e dos textos do painel;
 *  - engrossa os traços e aumenta os textos desenhados nos gráficos 2D (Canvas), multiplicando
 *    lineWidth e o tamanho em px de font no CanvasRenderingContext2D. Nada muda nas bibliotecas;
 *    ao sair, as propriedades originais voltam. Gráficos 3D (WebGL) ficam com a espessura normal;
 *  - mostra só o gráfico (pedido do professor, 19/12/2026): a gaveta de parâmetros fecha e somem os
 *    controles, fórmulas e resultados ao redor. O botão "Mostrar controles" traz tudo de volta sem
 *    sair do modo projetor; a escolha vale até a página ser recarregada.
 * Carregado por js/activity-extras.js.
 */
(function () {
  'use strict';
  if (window.AulaProjetor) return;

  var FATOR_LINHA = 1.8;
  var FATOR_TEXTO = 1.35;
  var ativo = null; // { alvo, inicio }
  var vigia = null;

  // ---- Traços e textos do Canvas 2D ----
  var proto = window.CanvasRenderingContext2D && window.CanvasRenderingContext2D.prototype;
  var dLinha = proto && Object.getOwnPropertyDescriptor(proto, 'lineWidth');
  var dFonte = proto && Object.getOwnPropertyDescriptor(proto, 'font');
  var podeAjustarCanvas = !!(dLinha && dLinha.get && dLinha.set && dFonte && dFonte.get && dFonte.set);

  function ampliarFonte(valor) {
    return String(valor).replace(/(\d+(?:\.\d+)?)px/, function (_, n) { return (Number(n) * FATOR_TEXTO).toFixed(1) + 'px'; });
  }

  function ajustarCanvas(ligar) {
    if (!podeAjustarCanvas) return;
    if (ligar) {
      Object.defineProperty(proto, 'lineWidth', {
        configurable: true, enumerable: dLinha.enumerable,
        get: function () { return dLinha.get.call(this) / FATOR_LINHA; },
        set: function (v) { dLinha.set.call(this, Number(v) * FATOR_LINHA); }
      });
      Object.defineProperty(proto, 'font', {
        configurable: true, enumerable: dFonte.enumerable,
        get: dFonte.get,
        set: function (v) { dFonte.set.call(this, ampliarFonte(v)); }
      });
    } else {
      Object.defineProperty(proto, 'lineWidth', dLinha);
      Object.defineProperty(proto, 'font', dFonte);
    }
  }

  // Os gráficos se redesenham quando a janela muda de tamanho.
  function redesenhar() {
    [60, 350, 900].forEach(function (ms) {
      setTimeout(function () { window.dispatchEvent(new Event('resize')); }, ms);
    });
  }

  // ---- Estilos ----
  var CSS = [
    '.projetor-botao{margin-left:4px}',
    '.projetor-botao[aria-pressed="true"]{background:#351045!important;border-color:#351045!important;color:#fff!important}',
    '.projetor-botao-solto{display:inline-flex;align-items:center;gap:6px;margin:4px 0 12px;padding:8px 14px;border:1px solid #c9b6dc;border-radius:999px;background:#fff;color:#351045;font:600 14px "DM Sans",system-ui,sans-serif;cursor:pointer}',
    'html[data-tema="escuro"] .projetor-botao-solto{background:#1c1524;color:#ecdcff;border-color:#4a3560}',
    // Só os controles crescem; os textos ficam no tamanho normal, para o gráfico ter espaço.
    'html.modo-projetor :is(.fullscreen-parameter-drawer,.projetor-pagina) :is(input,select,textarea,button){font-size:18px!important}',
    'html.modo-projetor :is(.fullscreen-parameter-drawer,.projetor-pagina) :is(label,legend){font-size:16px!important}',
    'html.modo-projetor .local-graph-toolbar button{font-size:16px!important}',
    'html.modo-projetor :is(input:not([type=range]):not([type=checkbox]):not([type=radio]),select){min-height:42px!important}',
    'html.modo-projetor input[type=range]{min-height:32px}',
    'html.modo-projetor :is(input[type=checkbox],input[type=radio]){width:20px;height:20px}',
    // Explicações longas (marcadas pelo JS) e a dica da barra saem.
    'html.modo-projetor .local-graph-hint,html.modo-projetor [data-projetor-oculto]{display:none!important}',
    // O modo projetor já inclui a tela cheia: o botão "Tela cheia" some enquanto ele estiver ligado.
    'html.modo-projetor :is(.local-fullscreen-button,[data-tela-cheia]){display:none!important}',
    // Painéis .nivel-lab: controles em cima (como na tela cheia da página), gráfico ocupando a altura que sobra.
    'html.modo-projetor .nivel-lab.projetor-nivel:not(:has(>.nivel-lado)){display:flex!important;flex-direction:column;gap:8px}',
    // Divergência: parâmetros em coluna à esquerda (.nivel-lado) e gráfico à direita, como nas demais atividades.
    'html.modo-projetor .nivel-lab.projetor-nivel:has(>.nivel-lado){display:grid!important;grid-template-columns:minmax(280px,360px) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto auto;column-gap:20px;row-gap:6px}',
    'html.modo-projetor .projetor-nivel>.nivel-lado{grid-column:1;grid-row:1/-1;min-height:0;overflow:auto}',
    'html.modo-projetor .projetor-nivel:has(>.nivel-lado)>:not(.nivel-lado){grid-column:2;min-width:0}',
    'html.modo-projetor .projetor-nivel:has(>.nivel-lado)>.aulagraph-divergencia{grid-row:1/span 2;height:100%!important}',
    'html.modo-projetor .projetor-nivel:has(>.nivel-lado)>.nivel-ferramentas{grid-row:3}',
    'html.modo-projetor .projetor-nivel:has(>.nivel-lado)>output{grid-row:4}',
    'html.modo-projetor .projetor-nivel>p:not([role]){display:none!important}',
    'html.modo-projetor .projetor-nivel>:is(.nivel-vistas,.aulagraph-nivel,.aulagraph-divergencia){flex:1 1 auto;min-height:0}',
    // Curvas e superfícies de nível: 3D e corte 2D lado a lado, presos à altura que sobra.
    'html.modo-projetor .projetor-nivel>.nivel-vistas{grid-template-rows:minmax(0,1fr);align-items:stretch}',
    'html.modo-projetor .projetor-nivel .nivel-vistas>*{min-height:0;height:100%!important;max-height:100%;overflow:hidden}',
    'html.modo-projetor .projetor-nivel .nivel-vistas>section{display:flex;flex-direction:column}',
    'html.modo-projetor .projetor-nivel .nivel-vistas>section>svg{flex:1 1 auto;min-height:0;height:auto!important;max-height:none}',
    'html.modo-projetor .projetor-nivel :is(.aulagraph-nivel,.aulagraph-divergencia)>canvas{height:100%!important;width:100%!important}',
    'html.modo-projetor .projetor-nivel :is(input,select,textarea,button){font-size:18px!important}',
    'html.modo-projetor .projetor-nivel :is(label,output){font-size:16px!important}',
    // Painel em grade: barra em cima, gráfico ocupando a altura que sobra, blocos de informação lado a lado embaixo.
    'html.modo-projetor .local-graph-panel.projetor-grade{display:grid!important;grid-template-columns:repeat(var(--projetor-colunas,1),minmax(0,1fr));grid-template-rows:auto minmax(0,1fr);grid-auto-rows:auto;column-gap:12px;align-content:stretch}',
    'html.modo-projetor .projetor-grade>.local-graph-toolbar{grid-column:1/-1;grid-row:1}',
    'html.modo-projetor .projetor-grade>.local-graph-surface{grid-column:1/-1;grid-row:2;height:auto!important;min-height:0;overflow:hidden}',
    'html.modo-projetor .projetor-grade>[data-projetor-info]{margin-block:6px!important;padding:6px 14px!important;overflow:auto;max-height:28vh}',
    'html.modo-projetor .projetor-aviso{position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:2147483000;padding:8px 16px;border-radius:999px;background:rgba(53,16,69,.92);color:#fff;font:600 15px "DM Sans",system-ui,sans-serif;pointer-events:none;transition:opacity .4s}',
    'html.modo-projetor .assistente-botao,html.modo-projetor .assistente-flutuante{display:none!important}',
    // Só o gráfico: blocos ao redor e controles dos painéis .nivel-lab saem; a barra do gráfico fica.
    'html.projetor-so-grafico [data-projetor-info]{display:none!important}',
    'html.projetor-so-grafico .projetor-nivel>:is(.nivel-controles,.nivel-lado,output,p){display:none!important}',
    'html.projetor-so-grafico .nivel-lab.projetor-nivel:has(>.nivel-lado){grid-template-columns:minmax(0,1fr)!important}',
    'html.projetor-so-grafico .projetor-nivel:has(>.nivel-lado)>:not(.nivel-lado){grid-column:1!important}',
    '.projetor-controles{margin-left:4px}'
  ].join('\n');

  // ---- Só o gráfico ----
  var soGrafico = true;

  // A gaveta "Parâmetros" da tela cheia é criada por fullscreen-parameters.js quando a tela cheia começa.
  // Devolve true quando já existe e ficou no estado pedido.
  // Onde há gaveta, o próprio botão "Parâmetros" faz o papel de "Mostrar controles" (pedido do Luiz em 19/12):
  // abrir a gaveta mostra também fórmulas e resultados ao redor do gráfico; fechar volta a só o gráfico.
  function ajustarGaveta(painel) {
    if (!painel || ehNivel(painel)) return true;
    var botao = painel.querySelector('.fullscreen-parameter-toggle');
    var gaveta = painel.querySelector('.fullscreen-parameter-drawer');
    if (!botao || !gaveta) return false;
    if (!botao.dataset.projetorSincroniza) {
      botao.dataset.projetorSincroniza = '1';
      botao.addEventListener('click', function () {
        setTimeout(function () {
          if (!ativo || ativo.painel !== painel) return;
          var fechada = !!gaveta.hidden;
          if (fechada === soGrafico) return;
          soGrafico = fechada;
          document.documentElement.classList.toggle('projetor-so-grafico', soGrafico);
          redesenhar();
        }, 0);
      });
    }
    if (soGrafico === !gaveta.hidden) botao.click();
    return true;
  }

  function aplicarSoGrafico() {
    document.documentElement.classList.toggle('projetor-so-grafico', !!ativo && soGrafico);
    if (ativo && ativo.painel) ativo.gavetaOk = ajustarGaveta(ativo.painel);
    document.querySelectorAll('.projetor-controles').forEach(function (b) {
      b.textContent = soGrafico ? 'Mostrar controles' : 'Só o gráfico';
      b.setAttribute('aria-pressed', String(!soGrafico));
    });
  }

  function criarBotaoControles(painel) {
    var perto = painel && painel.querySelector('.projetor-botao');
    if (!perto || painel.querySelector('.projetor-controles')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn btn-default projetor-controles';
    b.title = 'Mostra ou esconde os controles, fórmulas e resultados ao redor do gráfico';
    b.addEventListener('click', function () { soGrafico = !soGrafico; aplicarSoGrafico(); redesenhar(); });
    perto.after(b);
  }

  function instalarEstilos() {
    if (document.getElementById('modo-projetor-estilos')) return;
    var s = document.createElement('style');
    s.id = 'modo-projetor-estilos';
    s.textContent = CSS;
    document.head.append(s);
  }

  // ---- Arrumação do painel ----
  // Marca os filhos do painel que não são barra, gráfico nem gaveta: textos longos sem controles saem;
  // os demais (fórmula, resultado, legenda) viram colunas embaixo do gráfico.
  function arrumarPainel(painel) {
    var infos = [];
    Array.prototype.forEach.call(painel.children, function (c) {
      if (c.matches('.local-graph-toolbar, .local-graph-surface, .fullscreen-parameter-drawer, .projetor-aviso, script, style')) return;
      if (getComputedStyle(c).position === 'absolute' || getComputedStyle(c).position === 'fixed') return;
      var temControle = !!c.querySelector('input, select, textarea, button, canvas, svg');
      if (!temControle && c.tagName === 'P' && c.textContent.trim().length > 120) { c.setAttribute('data-projetor-oculto', ''); return; }
      if (c.offsetHeight === 0 && !c.textContent.trim()) return;
      c.setAttribute('data-projetor-info', '');
      infos.push(c);
    });
    // Sem blocos de informação, a "Tela cheia" original já arruma o gráfico (alguns mantêm proporção fixa).
    if (!infos.length) return;
    painel.style.setProperty('--projetor-colunas', String(Math.min(3, infos.length)));
    painel.classList.add('projetor-grade');
  }

  function desarrumarPainel(painel) {
    painel.classList.remove('projetor-grade');
    painel.style.removeProperty('--projetor-colunas');
    painel.querySelectorAll('[data-projetor-oculto], [data-projetor-info]').forEach(function (c) {
      c.removeAttribute('data-projetor-oculto');
      c.removeAttribute('data-projetor-info');
    });
  }

  // ---- Entrar e sair ----
  // Dois tipos de painel: .local-graph-panel (barra com "Tela cheia") e .nivel-lab (curvas e superfícies de nível,
  // derivadas parciais, divergência), com o botão [data-tela-cheia] e o modo ampliado .nivel-tela-cheia.
  var BOTAO_TELA = '.local-fullscreen-button, [data-tela-cheia]';
  function ehNivel(painel) { return !!painel && painel.classList.contains('nivel-lab'); }
  function classeAmpliada(painel) { return ehNivel(painel) ? 'nivel-tela-cheia' : 'local-graph-expanded'; }

  function painelExpandido(painel) {
    return document.fullscreenElement === painel || painel.classList.contains(classeAmpliada(painel));
  }

  function avisar(alvo) {
    var aviso = document.createElement('div');
    aviso.className = 'projetor-aviso';
    aviso.setAttribute('role', 'status');
    aviso.textContent = 'Modo projetor · Esc para sair';
    (document.fullscreenElement || alvo || document.body).append(aviso);
    setTimeout(function () { aviso.style.opacity = '0'; }, 2600);
    setTimeout(function () { aviso.remove(); }, 3200);
  }

  function marcarBotoes(ligado) {
    document.querySelectorAll('.projetor-botao, .projetor-botao-solto').forEach(function (b) {
      b.setAttribute('aria-pressed', String(ligado));
      b.textContent = ligado ? 'Sair do modo projetor' : 'Modo projetor';
    });
  }

  function entrar(painel) {
    if (ativo) return;
    instalarEstilos();
    ajustarCanvas(true);
    document.documentElement.classList.add('modo-projetor');
    ativo = { painel: painel, inicio: Date.now() };
    if (painel) {
      if (ehNivel(painel)) painel.classList.add('projetor-nivel'); else arrumarPainel(painel);
      var tela = painel.querySelector(BOTAO_TELA);
      // Se já estava em tela cheia, o projetor só se soma a ela; ao desligar, volta para a tela cheia comum.
      ativo.jaEstavaCheia = painelExpandido(painel);
      if (ativo.jaEstavaCheia) ativo.confirmado = true;
      else if (tela) tela.click();
    } else {
      document.documentElement.classList.add('projetor-pagina');
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(function () {});
      }
    }
    marcarBotoes(true);
    // Painéis .nivel-lab não têm gaveta "Parâmetros": ganham o botão "Mostrar controles".
    if (ehNivel(painel)) criarBotaoControles(painel);
    aplicarSoGrafico();
    redesenhar();
    setTimeout(function () { avisar(painel); }, 250);
    // Sai junto quando a tela cheia acabar (Esc, botão "Sair da tela cheia" ou outro caminho).
    // Alguns navegadores embutidos nunca respondem ao pedido de tela cheia: depois de 1,5 s sem
    // resposta, usa o modo ampliado da própria página (a mesma saída que local-ui.js usa quando há erro).
    vigia = setInterval(function () {
      if (!ativo) return;
      var aberto = ativo.painel ? painelExpandido(ativo.painel) : !!document.fullscreenElement;
      if (aberto) {
        ativo.confirmado = true;
        if (!ativo.gavetaOk && ativo.painel) {
          ativo.gavetaOk = ajustarGaveta(ativo.painel);
          if (ativo.gavetaOk) redesenhar();
          // Gráfico sem gaveta de parâmetros: o botão próprio é o único jeito de trazer o resto de volta.
          else if (Date.now() - ativo.inicio > 2500) {
            ativo.gavetaOk = true;
            criarBotaoControles(ativo.painel);
            aplicarSoGrafico();
          }
        }
        return;
      }
      if (ativo.confirmado) { sair(true); return; }
      if (Date.now() - ativo.inicio < 1500) return;
      if (ativo.painel) {
        ativo.painel.classList.add(classeAmpliada(ativo.painel));
        ativo.ampliouSozinho = true;
        ativo.confirmado = true;
        redesenhar();
      } else {
        ativo.confirmado = true; // página sem gráfico: fica ampliada mesmo sem tela cheia
        ativo.semTela = true;
      }
    }, 400);
  }

  function sair(jaFechouTela) {
    if (!ativo) return;
    var painel = ativo.painel;
    var semTela = ativo.semTela;
    var manterCheia = ativo.jaEstavaCheia;
    var ampliouSozinho = ativo.ampliouSozinho;
    ativo = null;
    if (semTela || manterCheia) jaFechouTela = true;
    clearInterval(vigia);
    // Nos painéis .nivel-lab, o botão da página só conhece a tela cheia do navegador:
    // o modo ampliado posto aqui é retirado aqui mesmo.
    if (!jaFechouTela && ampliouSozinho && ehNivel(painel)) {
      painel.classList.remove('nivel-tela-cheia');
      jaFechouTela = true;
    }
    if (painel) painel.classList.remove('projetor-nivel');
    // Continuando na tela cheia comum, a gaveta de parâmetros volta a abrir.
    if (manterCheia && painel && !ehNivel(painel)) {
      var gaveta = painel.querySelector('.fullscreen-parameter-drawer');
      var botaoGaveta = painel.querySelector('.fullscreen-parameter-toggle');
      if (gaveta && gaveta.hidden && botaoGaveta) botaoGaveta.click();
    }
    if (!jaFechouTela) {
      if (painel) {
        var tela = painel.querySelector(BOTAO_TELA);
        if (tela && painelExpandido(painel)) tela.click();
      } else if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      }
    }
    ajustarCanvas(false);
    if (painel) desarrumarPainel(painel);
    document.querySelectorAll('.projetor-controles').forEach(function (b) { b.remove(); });
    document.documentElement.classList.remove('modo-projetor', 'projetor-pagina', 'projetor-so-grafico');
    marcarBotoes(false);
    redesenhar();
  }

  // ---- Botões ----
  function criarBotao(classe, painel) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = classe;
    b.textContent = 'Modo projetor';
    b.title = 'Tela cheia só com o gráfico, letras maiores e traços mais grossos, para projetar em sala';
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { if (ativo) sair(false); else entrar(painel); });
    return b;
  }

  function anexar() {
    var achou = false;
    document.querySelectorAll('.local-graph-panel').forEach(function (painel) {
      var barra = painel.querySelector('.local-graph-toolbar');
      var tela = barra && barra.querySelector('.local-fullscreen-button');
      if (!tela) return;
      achou = true;
      if (barra.querySelector('.projetor-botao')) return;
      tela.after(criarBotao('btn btn-default projetor-botao', painel));
    });
    document.querySelectorAll('.nivel-lab').forEach(function (painel) {
      var tela = painel.querySelector('[data-tela-cheia]');
      if (!tela) return;
      achou = true;
      if (painel.querySelector('.projetor-botao')) return;
      tela.after(criarBotao('btn btn-default projetor-botao', painel));
    });
    return achou;
  }

  function botaoSolto() {
    if (document.querySelector('.projetor-botao, .projetor-botao-solto')) return;
    var titulo = document.querySelector('main h1, body h1');
    if (!titulo) return;
    titulo.after(criarBotao('projetor-botao-solto', null));
  }

  function iniciar() {
    instalarEstilos();
    // Na tela cheia de verdade o navegador usa o Esc para sair dela; no modo ampliado da página, o Esc chega aqui.
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && ativo) sair(false);
    });
    // Os painéis dos gráficos podem surgir depois do carregamento: procura por alguns segundos.
    var tentativas = 0;
    var busca = setInterval(function () {
      tentativas++;
      var achou = anexar();
      if (tentativas >= 15) {
        clearInterval(busca);
        if (!achou) botaoSolto();
      }
    }, 600);
    anexar();
  }

  window.AulaProjetor = { entrar: entrar, sair: function () { sair(false); }, ativo: function () { return !!ativo; } };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
