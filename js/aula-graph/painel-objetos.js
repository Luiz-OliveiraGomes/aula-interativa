  /* Estado e links dos objetos do gráfico. Base: painel-objetos.js do Apêndice A. */
  (function (raiz, fabrica) {
    if (typeof module === 'object' && module.exports) module.exports = fabrica();
    else {
      raiz.AulaPainel = fabrica();
      (raiz.AulaGraph ??= {}).painel = raiz.AulaPainel;
    }
  })(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';
    var CORES = ['#2563eb', '#dc2626', '#16a34a', '#9333ea', '#ea580c', '#0891b2'];
    var TIPOS = Object.freeze(['funcao', 'parametrica', 'superficie', 'curvaNivel', 'campo', 'ponto', 'vetor', 'regiao']);
    var LIMITE = 100;
    function base64(texto) {
      return btoa(Array.from(new TextEncoder().encode(texto), byte => String.fromCharCode(byte)).join(''));
    }
    function deBase64(b) {
      return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(b), c => c.charCodeAt(0)));
    }
    function validar(o, id, corPadrao) {
      if (!o || !TIPOS.includes(o.tipo)) throw new Error('Tipo de objeto desconhecido.');
      const { expr = '', cor = corPadrao, visivel = true, parametros = {}, rotulo = '' } = o;
      if (typeof expr !== 'string' || expr.length > 200 || typeof rotulo !== 'string' || rotulo.length > 160 ||
          typeof cor !== 'string' || !/^#[0-9a-f]{6}$/i.test(cor) || typeof visivel !== 'boolean' ||
          !parametros || typeof parametros !== 'object' || Array.isArray(parametros)) {
        throw new Error('Dados de objeto inválidos.');
      }
      const entradas = Object.entries(parametros);
      if (entradas.length > 20 || entradas.some(([nome, valor]) =>
        !/^[a-z][a-z0-9_]{0,19}$/i.test(nome) || ['constructor', 'prototype'].includes(nome) || !Number.isFinite(valor))) {
        throw new Error('Parâmetros inválidos.');
      }
      return { id, tipo: o.tipo, expr, cor, visivel, parametros: Object.fromEntries(entradas), rotulo };
    }
    function criar() {
      var objetos = [], ouvintes = [], proximo = 1;
      function avisar() { var c = copia(); ouvintes.forEach(function (f) { f(c); }); }
      function copia() { return JSON.parse(JSON.stringify(objetos)); }
      return {
        adicionar: function (o) {
          if (objetos.length >= LIMITE) throw new Error('A cena atingiu o limite de objetos.');
          var obj = validar(o, proximo, CORES[objetos.length % CORES.length]);
          proximo++;
          objetos.push(obj); avisar(); return obj.id;
        },
        alterar: function (id, mudancas) {
          var posicao = objetos.findIndex(x => x.id === id);
          if (posicao < 0) return false;
          objetos[posicao] = validar({ ...objetos[posicao], ...mudancas }, id);
          avisar(); return true;
        },
        remover: function (id) { objetos = objetos.filter(function (x) { return x.id !== id; }); avisar(); },
        mover: function (id, novaPosicao) { // reordenar (arrastar na lista)
          var i = objetos.findIndex(function (x) { return x.id === id; }); if (i < 0 || !Number.isInteger(novaPosicao)) return;
          novaPosicao = Math.max(0, Math.min(objetos.length - 1, novaPosicao));
          var o = objetos.splice(i, 1)[0]; objetos.splice(novaPosicao, 0, o); avisar();
        },
        lista: copia,
        aoMudar: function (f) {
          ouvintes.push(f);
          return () => { ouvintes = ouvintes.filter(ouvinte => ouvinte !== f); };
        },
        paraHash: function () { return '#g=' + base64(JSON.stringify(objetos)); },
        deHash: function (hash) {
          var m = /^#g=([A-Za-z0-9+/=]{1,240000})$/.exec(hash || ''); if (!m) return false;
          try {
            var lista = JSON.parse(deBase64(m[1]));
            if (!Array.isArray(lista) || lista.length > LIMITE) return false;
            var ids = new Set();
            var novaLista = lista.map(o => {
              if (!o || !Number.isSafeInteger(o.id) || o.id < 1 || o.id >= Number.MAX_SAFE_INTEGER || ids.has(o.id)) {
                throw new Error('Identificador inválido.');
              }
              ids.add(o.id);
              return validar(o, o.id);
            });
            objetos = novaLista;
          } catch {
            return false;
          }
          proximo = objetos.reduce(function (mx, o) { return Math.max(mx, o.id); }, 0) + 1;
          avisar(); return true;
        }
      };
    }
    return { criar: criar, TIPOS: TIPOS };
  });
