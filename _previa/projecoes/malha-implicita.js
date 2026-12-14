(function(){  var TETRA = [[0, 5, 1, 6], [0, 1, 2, 6], [0, 2, 3, 6], [0, 3, 7, 6], [0, 7, 4, 6], [0, 4, 5, 6]];
  var CANTO = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
  function superficieImplicita(Ff, G, caixa, N) {
    var nx = N, ny = N, nz = N, hx = (caixa[1] - caixa[0]) / nx, hy = (caixa[3] - caixa[2]) / ny, hz = (caixa[5] - caixa[4]) / nz;
    var W = nx + 1, A = (nx + 1) * (ny + 1), vals = new Float64Array((nx + 1) * (ny + 1) * (nz + 1));
    for (var k = 0; k <= nz; k++) for (var j = 0; j <= ny; j++) for (var i = 0; i <= nx; i++) {
      var v = Ff(caixa[0] + i * hx, caixa[2] + j * hy, caixa[4] + k * hz); vals[k * A + j * W + i] = isFinite(v) ? v : NaN;
    }
    var tris = [];
    function ponto(i, j, k) { return [caixa[0] + i * hx, caixa[2] + j * hy, caixa[4] + k * hz]; }
    function projeta(P) {
      for (var it = 0; it < 2; it++) {
        var f = Ff(P[0], P[1], P[2]), g = G(P[0], P[1], P[2]), g2 = g[0] * g[0] + g[1] * g[1] + g[2] * g[2];
        if (!(g2 > 1e-14) || !isFinite(f)) break;
        var Pn = [P[0] - f * g[0] / g2, P[1] - f * g[1] / g2, P[2] - f * g[2] / g2];
        var d2 = (Pn[0] - P[0]) * (Pn[0] - P[0]) + (Pn[1] - P[1]) * (Pn[1] - P[1]) + (Pn[2] - P[2]) * (Pn[2] - P[2]);
        if (d2 > (hx * hx + hy * hy + hz * hz)) break; // não deixa o ponto "pular" de célula
        P = Pn;
      }
      return [Math.min(caixa[1], Math.max(caixa[0], P[0])), Math.min(caixa[3], Math.max(caixa[2], P[1])), Math.min(caixa[5], Math.max(caixa[4], P[2]))];
    }
    function corta(a, fa, b, fb) { var t = fa / (fa - fb); return projeta([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); }
    for (k = 0; k < nz; k++) for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
      var cp = [], cf = [], ok = true, pos = 0, neg = 0;
      for (var c = 0; c < 8; c++) {
        var ii = i + CANTO[c][0], jj = j + CANTO[c][1], kk = k + CANTO[c][2], fv = vals[kk * A + jj * W + ii];
        if (isNaN(fv)) { ok = false; break; }
        cp.push(ponto(ii, jj, kk)); cf.push(fv); if (fv > 0) pos++; else neg++;
      }
      if (!ok || pos === 0 || neg === 0) continue;
      TETRA.forEach(function (t) {
        var dentro = [], fora = [];
        t.forEach(function (idx) { (cf[idx] > 0 ? dentro : fora).push(idx); });
        if (dentro.length === 0 || fora.length === 0) return;
        if (dentro.length === 1 || fora.length === 1) {
          var s = dentro.length === 1 ? dentro[0] : fora[0], outros = dentro.length === 1 ? fora : dentro;
          tris.push(outros.map(function (o) { return corta(cp[s], cf[s], cp[o], cf[o]); }));
        } else {
          var a = corta(cp[dentro[0]], cf[dentro[0]], cp[fora[0]], cf[fora[0]]);
          var b = corta(cp[dentro[0]], cf[dentro[0]], cp[fora[1]], cf[fora[1]]);
          var c2 = corta(cp[dentro[1]], cf[dentro[1]], cp[fora[1]], cf[fora[1]]);
          var d = corta(cp[dentro[1]], cf[dentro[1]], cp[fora[0]], cf[fora[0]]);
          tris.push([a, b, c2], [a, c2, d]);
        }
      });
    }
    return tris;
  }
window.AulaFluxoCartesiano = {superficieImplicita};})();