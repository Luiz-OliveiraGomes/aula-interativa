/* Interface compartilhada das atividades migradas para o Canvas e o espaço 3D. */
(function (root) {
  'use strict';

  const G = root.AulaGraph;
  const atividades = Object.create(null);
  const cores = { roxo: '#6239a2', verde: '#15786b', laranja: '#b45021', azul: '#2561ac', rosa: '#b7396d', cinza: '#697888' };
  const formato = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 5 });
  const fmt = n => Number.isFinite(n) ? formato.format(Math.abs(n) < 1e-10 ? 0 : n) : '—';
  const tupla = valores => '(' + valores.map(fmt).join('; ') + ')';
  const num = (id, label, value, min, max, step = .1) => ({ id, label, value, min, max, step, tipo: 'range' });
  const texto = (id, label, value) => ({ id, label, value, tipo: 'text' });
  const lista = (id, label, opcoes) => ({ id, label, opcoes, tipo: 'select' });
  const check = (id, label, value = false) => ({ id, label, value, tipo: 'checkbox' });
  const exp = (s, nomes) => G.expr.compilar(s, nomes);
  const escalar = s => {
    const valor = exp(s, [])();
    if (!Number.isFinite(valor)) throw new Error('Use um valor numérico finito.');
    return valor;
  };
  const vetor = (s, n) => {
    const componentes = String(s).trim().replace(/^\(|\)$/g, '').split(/[;\n]/);
    if (componentes.length !== n) throw new Error('Separe cada coordenada com ponto e vírgula.');
    return componentes.map(escalar);
  };
  const soma = (a, b) => a.map((v, i) => v + b[i]);
  const sub = (a, b) => a.map((v, i) => v - b[i]);
  const produto = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  const escala = (a, s) => a.map(v => v * s);
  const cruz = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const unidade = a => { const d = Math.hypot(...a); return d ? escala(a, 1 / d) : a.slice(); };
  const passo = (a,b,t) => a + (b-a)*t;
  const origem = [0,0,0];
  const tau = 2 * Math.PI;
  const clamp = (n,a,b) => Math.max(a, Math.min(b,n));
  const intervalo = (a,b) => {
    a=escalar(a); b=escalar(b);
    if (!(b > a)) throw new Error('O limite final deve ser maior que o inicial.');
    return [a,b];
  };

  function conectar() {
    const ambiente = document.querySelector('[data-aula-migracao]');
    if (!ambiente) return;
    const def = atividades[ambiente.dataset.aulaMigracao];
    if (!def) return;
    const form = ambiente.querySelector('form');
    const opcoes = form.querySelector('.migracao-campos');
    const host = ambiente.querySelector('[data-aula-graph]');
    const output = ambiente.querySelector('output.migracao-resultado');
    const erro = ambiente.querySelector('[role=alert]');
    const animate = ambiente.querySelector('[data-animar]');
    const campos = {};
    const rotulos = {};
    const avisos = {};
    const teclado = def.dimensao !== 'nenhuma';
    let cena = null;
    let escalaAtual;
    let contexto = null;
    let listaObjetos = [];
    let objetosNovos = [];
    let fit;
    let ultimo = 0;
    let animarCena;
    let valueState = Object.create(null);

    function ler() {
      return Object.fromEntries(def.campos.map(c => {
        const e = campos[c.id];
        if (c.tipo === 'checkbox') return [c.id, e.checked];
        return [c.id, c.tipo === 'range' ? e.valueAsNumber : e.value];
      }));
    }

    for (const c of def.campos) {
      const label = document.createElement('label');
      const entrada = document.createElement(c.tipo === 'select' ? 'select' : c.tipo === 'textarea' ? 'textarea' : 'input');
      entrada.id = 'aula-' + c.id;
      entrada.name = c.id;
      const titulo = document.createElement('span');
      titulo.textContent = c.label;
      label.htmlFor = entrada.id;
      if (c.tipo === 'checkbox') {
        label.className = 'act-check';
        entrada.type = c.tipo;
        entrada.checked = c.value;
        label.append(entrada, titulo);
      } else {
        label.append(titulo);
        if (c.tipo === 'range') {
          entrada.type = 'range';
          entrada.min = c.min; entrada.max = c.max; entrada.step = c.step;
          avisos[c.id] = document.createElement('output');
          avisos[c.id].htmlFor = entrada.id;
          label.append(avisos[c.id]);
          label.className = 'migracao-range';
        } else if (c.tipo === 'text') {
          entrada.type = 'text'; entrada.spellcheck = false; entrada.maxLength = 220;
        } else if (c.tipo === 'textarea') {
          entrada.rows = 4; entrada.spellcheck = false; entrada.maxLength = 1200;
        } else {
          for (const [valor, nome] of c.opcoes) {
            const option = document.createElement('option'); option.value = valor; option.textContent = nome; entrada.append(option);
          }
        }
        if (c.value != null) entrada.value = c.value;
      }
      opcoes.append(label);
      if (c.tipo !== 'checkbox') opcoes.append(entrada);
      campos[c.id] = entrada;
      rotulos[c.id] = label;
      entrada.addEventListener(c.tipo === 'range' ? 'input' : 'change', () => {
        def.aoEditar?.(c.id, campos);
        render(false);
      });
    }

    const escopo = {
      get cena() { return cena; },
      get caixa() { return host; },
      get valores() { return valueState; },
      limpar() { listaObjetos.forEach(obj => cena?.remover(obj)); listaObjetos = []; },
      calcular: render,
      trocar(camposNovos) {
        for (const [chave, valor] of Object.entries(camposNovos)) {
          campos[chave].value = valor;
          if (avisos[chave]) avisos[chave].value = fmt(campos[chave].valueAsNumber);
        }
      },
      resultado(t) { output.value = t; },
      put(obj) { objetosNovos.push(obj); return obj; },
      aoAnimar(fn) { animarCena = fn; },
      remover(obj) {
        const i = listaObjetos.indexOf(obj);
        if (i !== -1) listaObjetos.splice(i, 1);
        cena.remover(obj);
      },
      curva2(x, y, t, cor = cores.roxo) { return this.put(cena.adicionar({ tipo: 'parametrica', x, y, t, cor })); },
      funcao2(f, cor = cores.roxo, opcoes = {}) { return this.put(cena.adicionar({ tipo: 'funcao', f, cor, ...opcoes })); },
      linhas2(linhas, cor = cores.cinza, opcoes = {}) {
        return this.put(cena.adicionar({ tipo:'polilinhas', linhas, cor, ...opcoes }));
      },
      campo2(F, cor = cores.azul, opcoes = {}) { return this.put(cena.adicionar({ tipo:'campo', F, cor, ...opcoes })); },
      niveis2(f, niveis, cor = cores.laranja, opcoes = {}) { return this.put(cena.adicionar({ tipo:'niveis', f, niveis, cor, ...opcoes })); },
      segmento2(de, ate, cor = cores.cinza, tracejado = false) {
        return this.put(cena.adicionar({ tipo: 'segmento', de, ate, cor, tracejado }));
      },
      vetor2(de, ate, cor, rotulo) {
        const d = sub(ate, de); const L = Math.hypot(...d);
        this.segmento2(de, ate, cor);
        if (L) {
          const [x,y] = unidade(d); const h = Math.min(L * .28, .035 * escalaAtual);
          this.segmento2(ate, soma(ate, [-h*x+h*.55*y,-h*y-h*.55*x]), cor);
          this.segmento2(ate, soma(ate, [-h*x-h*.55*y,-h*y+h*.55*x]), cor);
        }
        if (rotulo) this.ponto2(ate, rotulo, cor, undefined, null, 4);
      },
      ponto2(ath, rotulo, cor, move, prender, raio) {
        return this.put(cena.adicionar({ tipo:'ponto', x:ath[0], y:ath[1], rotulo, cor, raio, arrastavel:!!move,
          aoMover:move, prender:prender || undefined }));
      },
      curva3(f, t, cor = cores.roxo, o = {}) { return this.put(cena.adicionarCurva(f, t, { cor, ...o })); },
      param(f, u, v, o = {}) { return this.put(cena.adicionarParametrica(f, u, v, { n: 24, malha:true, linhasMalha:12, ...o })); },
      superficie(f, x, y, o = {}) { return this.param((a,b)=>[a,b,f(a,b)],x,y,o); },
      implicita(f, bounds, o = {}) { return this.put(cena.adicionarImplicita(f, { x:bounds,y:bounds,z:bounds,n:26,...o })); },
      vetor3(de, ate, cor) { return this.put(cena.adicionarVetor(de, sub(ate,de), cor)); },
      ponto3(p, o) { return this.put(cena.adicionarPonto(p, o)); },
      plano(p, u, v, o) { return this.put(cena.adicionarPlano(p,u,v,{ nu:4,nv:4,...o })); },
      revolucao(f, limites, o) { const res=cena.adicionarRevolucao(f,limites,o);this.put(res.grupo);return res.volume; }
    };

    function montar(v) {
      const escala = def.escala?.(v) ?? 6;
      const tamanho = typeof escala === 'number' ? escala : escala.tamanho;
      if (!(tamanho > 0) || !Number.isFinite(tamanho)) throw new Error('A escala do gráfico precisa ser finita e positiva.');
      const centro = typeof escala === 'number' ? origem : escala.centro;
      const chave = JSON.stringify([tamanho,centro]);
      if (def.dimensao === 'nenhuma' || def.dimensao === 'campo') return;
      if (def.dimensao === '2d' && contexto) {
        if (fit !== chave) cena.vista([centro[0]-tamanho,centro[0]+tamanho],[centro[1]-tamanho,centro[1]+tamanho]);
        fit = chave;
        escalaAtual = tamanho;
        return;
      }
      if (cena && (fit === chave || ultimo)) return;
      escalaAtual = tamanho;
      const view = { x:[centro[0]-tamanho,centro[0]+tamanho], y:[centro[1]-tamanho,centro[1]+tamanho] };
      if (def.dimensao === '2d') {
        contexto = document.createElement('canvas');
        contexto.className = 'migracao-canvas'; contexto.tabIndex = 0;
        contexto.setAttribute('role', 'img'); contexto.setAttribute('aria-label', def.titulo);
        host.append(contexto);
        cena = G.plano.criar(contexto, view);
      } else {
        const nova = G.espaco.superficie(host, root.THREE, null, { ...view, alvo:centro, distancia:tamanho*3.1,
          tamanhoEixos:tamanho*.82, rotulo:def.titulo, criarRenderer:()=>root.createLocalRenderer({ antialias:true, aulaGraph:true }) });
        escopo.limpar(); cena?.destruir(); cena = nova;
      }
      fit = chave;
    }

    function render(ajustar = false) {
      try {
        const v = ler();
        valueState = v;
        // Campos com mostrarSe aparecem só quando se aplicam (por exemplo, o modo da superfície no Stokes).
        for (const c of def.campos) if (c.mostrarSe) {
          const ok = !!c.mostrarSe(v);
          rotulos[c.id].hidden = !ok; campos[c.id].hidden = !ok;
        }
        for (const [id, saida] of Object.entries(avisos)) saida.value = fmt(v[id]);
        if (ajustar && !ultimo) { fit = null; if (def.dimensao === '3d') cena?.restaurar(); }
        montar(v);
        objetosNovos = [];
        const resultado = def.desenhar(escopo,v);
        escopo.limpar(); listaObjetos = objetosNovos;
        if (resultado != null) escopo.resultado(resultado);
        cena?.desenhar?.();
        erro.textContent = '';
      } catch (error) {
        objetosNovos.forEach(obj => cena?.remover(obj));
        objetosNovos = [];
        erro.textContent = error.message;
      }
    }

    let job = null;
    let anterior = 0;
    function parar() {
      if (job !== null) cancelAnimationFrame(job);
      job = null; ultimo = 0;
      animate.setAttribute('aria-pressed','false'); animate.textContent = def.animarCena ? 'Animar setas' : 'Animar';
    }
    function quadro(t) {
      if (!ultimo) { ultimo = t; anterior = t; }
      if (t - anterior > (def.animarCena ? 24 : 61)) {
        const p = (t - ultimo) % 7000 / 7000;
        if (def.animarCena) animarCena?.(p);
        else {
          const campo = campos[def.animar];
          campo.value = passo(Number(campo.min),Number(campo.max),p);
          render(false);
        }
        anterior = t;
      }
      job = requestAnimationFrame(quadro);
    }
    function iniciarAnimacao() {
      animate.setAttribute('aria-pressed','true'); animate.textContent = def.animarCena ? 'Pausar setas' : 'Pausar';
      job = requestAnimationFrame(quadro);
    }
    animate.hidden = !def.animar && !def.animarCena;
    if (!animate.hidden) animate.addEventListener('click', () => {
      if (job !== null) parar();
      else iniciarAnimacao();
    });
    ambiente.querySelector('[data-restaurar]').hidden = !teclado;
    ambiente.querySelector('[data-restaurar]').addEventListener('click', () => { parar(); if (cena?.restaurar) cena.restaurar(); else render(true); });
    if (!teclado) host.parentElement.hidden = true;
    form.addEventListener('submit', e => { e.preventDefault(); parar(); render(false); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) parar(); });
    render(true);
    if (def.animarCena && !document.hidden && !root.matchMedia('(prefers-reduced-motion: reduce)').matches) iniciarAnimacao();
  }

  G.migracao = { atividades, cores, fmt, tupla, num, texto, lista, check, exp, escalar, vetor, soma, sub, produto,
    escala, cruz, unidade, passo, clamp, intervalo, origem, tau };
  document.addEventListener('DOMContentLoaded', conectar);
})(window);
