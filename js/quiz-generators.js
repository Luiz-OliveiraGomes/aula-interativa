/*
 * Aula Interativa: geradores de questões para os quizzes.
 * Cada gerador sorteia números, monta o enunciado e calcula a resposta e a
 * resolução passo a passo com aritmética exata (frações), sem usar eval.
 * Formato de retorno: { text, options?, answer?, num?, tex?, steps[], source }
 */
(function () {
  'use strict';
  var R = String.raw;

  // ---------- frações exatas ----------
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function Q(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return { n: n / g, d: d / g }; }
  function add(a, b) { return Q(a.n * b.d + b.n * a.d, a.d * b.d); }
  function sub(a, b) { return Q(a.n * b.d - b.n * a.d, a.d * b.d); }
  function mul(a, b) { return Q(a.n * b.n, a.d * b.d); }
  function div(a, b) { return Q(a.n * b.d, a.d * b.n); }
  function qi(x) { return Q(x, 1); }
  function qpow(a, k) { var r = Q(1); for (var i = 0; i < k; i++) r = mul(r, a); return r; }
  function eq(a, b) { return a.n === b.n && a.d === b.d; }
  function tex(a) { if (a.d === 1) return String(a.n); return (a.n < 0 ? '-' : '') + R`\dfrac{${Math.abs(a.n)}}{${a.d}}`; }
  function str(a) { return a.d === 1 ? String(a.n) : '(' + a.n + '/' + a.d + ')'; }
  function val(a) { return a.n / a.d; }
  // "+ 3" / "- 3" para continuar uma expressão
  function sgn(a) { return (a.n < 0 ? ' - ' : ' + ') + tex(Q(Math.abs(a.n), a.d)); }
  function sgnI(k) { return (k < 0 ? ' - ' : ' + ') + Math.abs(k); }

  // ---------- sorteio ----------
  function rand(rng, a, b) { return a + Math.floor(rng() * (b - a + 1)); }
  function pick(rng, list) { return list[Math.floor(rng() * list.length)]; }
  function nz(rng, a, b) { var v; do { v = rand(rng, a, b); } while (v === 0); return v; }

  // Múltipla escolha: a correta primeiro; remove distratores repetidos.
  function mc(correct, distractors) {
    var opts = [correct];
    distractors.forEach(function (d) { if (opts.indexOf(d) < 0) opts.push(d); });
    return { options: opts, answer: 0 };
  }
  function num(q, steps, text) { return { text: text, num: str(q), tex: tex(q), steps: steps }; }
  function I(x) { return R`\(${x}\)`; }

  // ângulos notáveis: [tex, cos tex, sin tex, cos valor, sin valor]
  var ANG = [
    ['0', '1', '0', 1, 0], [R`\tfrac{\pi}{6}`, R`\tfrac{\sqrt3}{2}`, R`\tfrac{1}{2}`, Math.sqrt(3) / 2, 0.5],
    [R`\tfrac{\pi}{4}`, R`\tfrac{\sqrt2}{2}`, R`\tfrac{\sqrt2}{2}`, Math.SQRT1_2, Math.SQRT1_2], [R`\tfrac{\pi}{3}`, R`\tfrac{1}{2}`, R`\tfrac{\sqrt3}{2}`, 0.5, Math.sqrt(3) / 2],
    [R`\tfrac{\pi}{2}`, '0', '1', 0, 1], [R`\tfrac{2\pi}{3}`, R`-\tfrac{1}{2}`, R`\tfrac{\sqrt3}{2}`, -0.5, Math.sqrt(3) / 2],
    [R`\pi`, '-1', '0', -1, 0], [R`\tfrac{3\pi}{2}`, '0', '-1', 0, -1]
  ];
  // r·(cos ou sen) em TeX simplificado, para r inteiro
  function rTimes(r, t, v) {
    if (Math.abs(v) < 1e-12) return '0';
    if (Math.abs(Math.abs(v) - 1) < 1e-12) return (v < 0 ? '-' : '') + r;
    var neg = v < 0, base = t.replace(/^-/, '');
    var m = base.match(/^\\tfrac\{(.*)\}\{2\}$/);
    if (m) {
      var top = m[1];
      if (top === '1') return (neg ? '-' : '') + (r % 2 === 0 ? String(r / 2) : R`\tfrac{${r}}{2}`);
      return (neg ? '-' : '') + (r % 2 === 0 ? (r / 2 === 1 ? top : (r / 2) + top) : R`\tfrac{${r}${top}}{2}`);
    }
    return (neg ? '-' : '') + r + base;
  }
  var TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5], [12, 5, 13], [9, 12, 15], [8, 15, 17]];

  var G = {};

  // ================= ÁLGEBRA LINEAR =================
  G['independencia-linear'] = [
    function (rng) {
      var a = nz(rng, -4, 4), b = nz(rng, -4, 4), dep = rng() < 0.5, k = pick(rng, [-3, -2, 2, 3]);
      var c, d;
      if (dep) { c = k * a; d = k * b; } else { do { c = nz(rng, -5, 5); d = nz(rng, -5, 5); } while (a * d - b * c === 0); }
      var det = a * d - b * c;
      var steps = [
        R`Dois vetores do plano são L.D. exatamente quando um é múltiplo do outro, o que equivale a \(\det\begin{pmatrix} ${a} & ${c} \\ ${b} & ${d} \end{pmatrix} = 0\).`,
        R`Calcule: \(${a}\cdot(${d}) - (${c})\cdot(${b}) = ${a * d} - (${b * c}) = ${det}\).`,
        dep ? R`Como o determinante é 0, o conjunto é L.D. De fato, \(\vec u = ${k}\,\vec v\).` : R`Como o determinante é \(${det} \neq 0\), nenhum vetor é múltiplo do outro: o conjunto é L.I.`
      ];
      return Object.assign({ text: R`Os vetores \(\vec v = (${a},\,${b})\) e \(\vec u = (${c},\,${d})\) são:`, steps: steps }, mc(dep ? 'Linearmente dependentes' : 'Linearmente independentes', [dep ? 'Linearmente independentes' : 'Linearmente dependentes']));
    },
    function (rng) {
      var a = nz(rng, 1, 4), b = nz(rng, -5, 5), m = pick(rng, [2, 3, -2, 4]);
      var c = a * m;
      var steps = [
        R`Para serem L.D., o determinante deve ser zero: \(\det\begin{pmatrix} ${a} & ${c} \\ k & ${b * m} \end{pmatrix} = ${a}\cdot ${b * m} - ${c}\,k = 0\).`,
        R`\(${c}\,k = ${a * b * m} \;\Rightarrow\; k = \dfrac{${a * b * m}}{${c}} = ${b}\).`,
        R`Conferindo: \((${c},\,${b * m}) = ${m}\,(${a},\,${b})\).`
      ];
      return num(qi(b), steps, R`Para qual valor de \(k\) os vetores \((${a},\,k)\) e \((${c},\,${b * m})\) são linearmente dependentes?`);
    }
  ];

  G['LILD'] = [
    function (rng) {
      var M = [[rand(rng, -3, 3), rand(rng, -3, 3), rand(rng, -3, 3)], [rand(rng, -3, 3), rand(rng, -3, 3), rand(rng, -3, 3)], [rand(rng, -3, 3), rand(rng, -3, 3), rand(rng, -3, 3)]];
      var a = M[0], b = M[1], c = M[2];
      var m1 = b[1] * c[2] - b[2] * c[1], m2 = b[0] * c[2] - b[2] * c[0], m3 = b[0] * c[1] - b[1] * c[0];
      var det = a[0] * m1 - a[1] * m2 + a[2] * m3;
      var mat = R`\begin{pmatrix} ${a[0]} & ${a[1]} & ${a[2]} \\ ${b[0]} & ${b[1]} & ${b[2]} \\ ${c[0]} & ${c[1]} & ${c[2]} \end{pmatrix}`;
      var steps = [
        R`Expanda pela primeira linha (regra de Laplace): \(\det = a_{11}M_{11} - a_{12}M_{12} + a_{13}M_{13}\).`,
        R`\(M_{11} = (${b[1]})(${c[2]}) - (${b[2]})(${c[1]}) = ${m1}\), \(M_{12} = (${b[0]})(${c[2]}) - (${b[2]})(${c[0]}) = ${m2}\), \(M_{13} = (${b[0]})(${c[1]}) - (${b[1]})(${c[0]}) = ${m3}\).`,
        R`\(\det = ${a[0]}\cdot(${m1}) - (${a[1]})\cdot(${m2}) + ${a[2]}\cdot(${m3}) = ${det}\).`,
        det === 0 ? 'Como o determinante é 0, os três vetores (linhas) são L.D.' : R`Como \(\det \neq 0\), os três vetores (linhas) são L.I. e formam uma base de \(\mathbb{R}^3\).`
      ];
      return num(qi(det), steps, R`Calcule o determinante de \(${mat}\).`);
    },
    function (rng) {
      var v1 = [rand(rng, -2, 2), rand(rng, -2, 2), nz(rng, 1, 3)], v2 = [nz(rng, 1, 3), rand(rng, -2, 2), rand(rng, -2, 2)];
      var built = rng() < 0.5, al = nz(rng, -2, 2), be = nz(rng, -2, 2), v3;
      if (built) v3 = [al * v1[0] + be * v2[0], al * v1[1] + be * v2[1], al * v1[2] + be * v2[2]];
      else v3 = [rand(rng, -3, 3), rand(rng, -3, 3), rand(rng, -3, 3)];
      var d = det3(v1, v2, v3), dep = d === 0;
      var steps = [
        R`Monte a matriz com os vetores nas linhas; o conjunto é L.D. exatamente quando o determinante é 0.`,
        R`\(\det\begin{pmatrix} ${v1.join(' & ')} \\ ${v2.join(' & ')} \\ ${v3.join(' & ')} \end{pmatrix} = ${d}\).`,
        dep ? (built ? R`Determinante 0: L.D. Uma relação explícita é \(\vec v_3 = ${al}\,\vec v_1 ${sgnI(be)}\,\vec v_2\).` : 'Determinante 0: os vetores são L.D. (um deles é combinação dos outros).') : R`Determinante \(${d} \neq 0\): os vetores são L.I.`
      ];
      return Object.assign({ text: R`Os vetores \(\vec v_1 = (${v1.join(',\\,')})\), \(\vec v_2 = (${v2.join(',\\,')})\) e \(\vec v_3 = (${v3.join(',\\,')})\) são:`, steps: steps }, mc(dep ? 'L.D.' : 'L.I.', [dep ? 'L.I.' : 'L.D.']));
    }
  ];
  function det3(a, b, c) { return a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]); }

  G['SomaDiretaR2'] = [
    function (rng) {
      var t = nz(rng, -4, 4), s = nz(rng, -4, 4), p = t + s, q = t - s;
      var steps = [
        R`Escreva \((${p},\,${q}) = t(1,\,1) + s(1,\,-1) = (t + s,\ t - s)\).`,
        R`Sistema: \(t + s = ${p}\) e \(t - s = ${q}\).`,
        R`Somando: \(2t = ${p + q}\), logo \(t = ${t}\). Subtraindo: \(2s = ${p - q}\), logo \(s = ${s}\).`,
        R`A decomposição é única porque as retas só têm a origem em comum (soma direta).`
      ];
      return num(qi(t), steps, R`Com \(\mathbb{R}^2 = \langle(1,1)\rangle \oplus \langle(1,-1)\rangle\), escreva \((${p},\,${q}) = t(1,\,1) + s(1,\,-1)\). Quanto vale \(t\)?`);
    },
    function (rng) {
      var a = nz(rng, -3, 3), b = nz(rng, -3, 3), c, d;
      do { c = nz(rng, -3, 3); d = nz(rng, -3, 3); } while (a * d - b * c === 0);
      var t = nz(rng, -3, 3), s = nz(rng, -3, 3), x = t * a + s * c, y = t * b + s * d, D = a * d - b * c;
      var steps = [
        R`As retas \(\langle(${a},${b})\rangle\) e \(\langle(${c},${d})\rangle\) formam soma direta porque \(\det = ${a}\cdot${d} - ${b}\cdot${c} = ${D} \neq 0\).`,
        R`Resolva \(t(${a},\,${b}) + s(${c},\,${d}) = (${x},\,${y})\): \(${a}t ${sgnI(c)}s = ${x}\) e \(${b}t ${sgnI(d)}s = ${y}\).`,
        R`Pela regra de Cramer: \(t = \dfrac{${x}\cdot${d} - ${c}\cdot${y}}{${D}} = \dfrac{${x * d - c * y}}{${D}} = ${t}\).`,
        R`E \(s = \dfrac{${a}\cdot${y} - ${x}\cdot${b}}{${D}} = ${s}\).`
      ];
      return num(qi(t), steps, R`Escreva \((${x},\,${y}) = t(${a},\,${b}) + s(${c},\,${d})\). Quanto vale \(t\)?`);
    }
  ];

  G['SomaDiretaR3'] = [
    function (rng) {
      var x = rand(rng, -6, 6), y = rand(rng, -6, 6), z = nz(rng, -6, 6), which = pick(rng, ['z', 'x']);
      if (which === 'z') return num(qi(z), [R`No plano \(xy\) ficam vetores \((a,\,b,\,0)\); no eixo \(z\), vetores \((0,\,0,\,c)\).`, R`\((${x},\,${y},\,${z}) = (${x},\,${y},\,0) + (0,\,0,\,${z})\).`, R`A parcela no eixo \(z\) tem coordenada \(${z}\). A decomposição é única porque o plano e o eixo só têm a origem em comum.`], R`Em \(\mathbb{R}^3 = (\text{plano } xy) \oplus (\text{eixo } z)\), qual é a coordenada \(z\) da parcela no eixo \(z\) na decomposição de \((${x},\,${y},\,${z})\)?`);
      return num(qi(x), [R`No plano \(yz\) ficam vetores \((0,\,b,\,c)\); no eixo \(x\), vetores \((a,\,0,\,0)\).`, R`\((${x},\,${y},\,${z}) = (${x},\,0,\,0) + (0,\,${y},\,${z})\).`, R`A parcela no eixo \(x\) tem coordenada \(${x}\).`], R`Em \(\mathbb{R}^3 = (\text{eixo } x) \oplus (\text{plano } yz)\), qual é a coordenada \(x\) da parcela no eixo \(x\) na decomposição de \((${x},\,${y},\,${z})\)?`);
    },
    function (rng) {
      var d1 = rand(rng, 1, 2), d2 = 3 - d1, direct = rng() < 0.5;
      var steps = direct ? [R`Para a soma ser direta, a interseção deve ser só \(\{\vec 0\}\).`, R`Então \(\dim(E_1 \oplus E_2) = \dim E_1 + \dim E_2 = ${d1} + ${d2} = 3\): a soma é \(\mathbb{R}^3\).`]
        : [R`Se \(E_1 \cap E_2\) contém uma reta, a soma não é direta.`, R`Nesse caso \(\dim(E_1 + E_2) = \dim E_1 + \dim E_2 - \dim(E_1 \cap E_2) = ${d1} + ${d2} - 1 = 2\).`];
      return num(qi(direct ? 3 : 2), steps, direct ? R`Em \(\mathbb{R}^3\), \(E_1\) tem dimensão ${d1}, \(E_2\) tem dimensão ${d2} e \(E_1 \cap E_2 = \{\vec 0\}\). Qual é a dimensão de \(E_1 + E_2\)?` : R`Em \(\mathbb{R}^3\), \(E_1\) tem dimensão ${d1}, \(E_2\) tem dimensão ${d2} e a interseção \(E_1 \cap E_2\) é uma reta. Qual é a dimensão de \(E_1 + E_2\)?`);
    }
  ];

  G['rotacao-de-vetores'] = [
    function (rng) {
      var x = nz(rng, -4, 4), y = rand(rng, -4, 4), z = rand(rng, -3, 3), k = pick(rng, [1, 2, 3]);
      var deg = 90 * k, c = [0, -1, 0][k - 1], s = [1, 0, -1][k - 1];
      var X = x * c - y * s, Y = x * s + y * c;
      var steps = [
        R`Rotação em torno de \(z\): \(R_z(\theta)(x,\,y,\,z) = (x\cos\theta - y\sin\theta,\ x\sin\theta + y\cos\theta,\ z)\).`,
        R`Com \(\theta = ${deg}^\circ\): \(\cos\theta = ${c}\) e \(\sin\theta = ${s}\).`,
        R`\(x' = ${x}\cdot(${c}) - (${y})\cdot(${s}) = ${X}\), \(y' = ${x}\cdot(${s}) + (${y})\cdot(${c}) = ${Y}\), \(z' = ${z}\).`
      ];
      return Object.assign({ text: R`Girando \((${x},\,${y},\,${z})\) em \(${deg}^\circ\) em torno do eixo \(z\) (sentido anti-horário visto de cima), obtemos:`, steps: steps },
        mc(I(R`(${X},\,${Y},\,${z})`), [I(R`(${Y},\,${X},\,${z})`), I(R`(${-X},\,${-Y},\,${z})`), I(R`(${x},\,${y},\,${-z})`), I(R`(${-Y},\,${X},\,${z})`)].slice(0, 3)));
    },
    function (rng) {
      var t = pick(rng, TRIPLES), x = t[0], y = t[1];
      return num(qi(t[2]), [R`Rotações preservam o comprimento do vetor.`, R`\(\|(${x},\,${y})\| = \sqrt{${x * x} + ${y * y}} = \sqrt{${t[2] * t[2]}} = ${t[2]}\).`], R`O vetor \((${x},\,${y})\) é girado de um ângulo qualquer. Qual é o comprimento do vetor resultante?`);
    }
  ];

  G['operadores-lineares'] = [
    function (rng) {
      var x = nz(rng, -5, 5), y = nz(rng, -5, 5), op = pick(rng, ['rx', 'ry', 'dil', 'ch', 'cv', 'rot90']), a = pick(rng, [2, 3, -1, -2]);
      var map = {
        rx: ['a reflexão no eixo \\(x\\)', R`\mathrm{Ref}_x(x,\,y) = (x,\,-y)`, [x, -y]],
        ry: ['a reflexão no eixo \\(y\\)', R`\mathrm{Ref}_y(x,\,y) = (-x,\,y)`, [-x, y]],
        dil: [R`a dilatação de fator \(a = ${a}\)`, R`\mathrm{Dil}(x,\,y) = a(x,\,y)`, [a * x, a * y]],
        ch: [R`o cisalhamento horizontal com \(\alpha = ${a}\)`, R`\mathrm{Cis}_h(x,\,y) = (x + \alpha y,\ y)`, [x + a * y, y]],
        cv: [R`o cisalhamento vertical com \(\alpha = ${a}\)`, R`\mathrm{Cis}_v(x,\,y) = (x,\ y + \alpha x)`, [x, y + a * x]],
        rot90: [R`a rotação de \(90^\circ\) no sentido anti-horário`, R`\mathrm{Rot}(x,\,y) = (x\cos 90^\circ - y\sin 90^\circ,\ x\sin 90^\circ + y\cos 90^\circ) = (-y,\ x)`, [-y, x]]
      }[op];
      var r = map[2];
      return Object.assign({ text: R`Aplicando ${map[0]} ao ponto \(P = (${x},\,${y})\), obtemos:`, steps: [R`Fórmula: \(${map[1]}\).`, R`Substituindo \(x = ${x}\) e \(y = ${y}\): \((${r[0]},\,${r[1]})\).`] },
        mc(I(R`(${r[0]},\,${r[1]})`), [I(R`(${r[1]},\,${r[0]})`), I(R`(${-r[0]},\,${r[1]})`), I(R`(${r[0]},\,${-r[1]})`), I(R`(${x},\,${y})`)].slice(0, 3)));
    }
  ];

  G['transformacoes-lineares'] = [
    function (rng) {
      var a = rand(rng, -3, 3), b = rand(rng, -3, 3), c = rand(rng, -3, 3), d = rand(rng, -3, 3), x = nz(rng, -3, 3), y = nz(rng, -3, 3);
      var X = a * x + b * y, Y = c * x + d * y;
      return Object.assign({ text: R`A matriz \(\begin{pmatrix} ${a} & ${b} \\ ${c} & ${d} \end{pmatrix}\) transforma o vetor \((${x},\,${y})\) em:`, steps: [R`Multiplique linha por coluna: \(\begin{pmatrix} ${a}\cdot${x} + (${b})\cdot(${y}) \\ ${c}\cdot${x} + (${d})\cdot(${y}) \end{pmatrix}\).`, R`\(= \begin{pmatrix} ${X} \\ ${Y} \end{pmatrix}\).`] },
        mc(I(R`(${X},\,${Y})`), [I(R`(${a * x + c * y},\,${b * x + d * y})`), I(R`(${Y},\,${X})`), I(R`(${X + 1},\,${Y})`)]));
    },
    function (rng) {
      var a = rand(rng, -4, 4), b = rand(rng, -4, 4), c = rand(rng, -4, 4), d = rand(rng, -4, 4), D = a * d - b * c;
      return num(qi(Math.abs(D)), [R`Uma transformação linear multiplica áreas por \(|\det A|\).`, R`\(\det A = ${a}\cdot${d} - ${b}\cdot${c} = ${D}\).`, D === 0 ? 'Determinante zero: a figura é achatada sobre uma reta ou um ponto, e a área vira 0.' : R`Fator de área: \(|${D}| = ${Math.abs(D)}\).${D < 0 ? ' O sinal negativo indica que a orientação foi invertida.' : ''}`],
        R`Por qual fator a matriz \(\begin{pmatrix} ${a} & ${b} \\ ${c} & ${d} \end{pmatrix}\) multiplica as áreas das figuras do plano?`);
    }
  ];

  G['secoes-conicas'] = [
    function (rng) {
      var t = pick(rng, [[5, 3, 4], [5, 4, 3], [13, 12, 5], [13, 5, 12], [10, 6, 8], [10, 8, 6], [17, 15, 8], [25, 24, 7]]), a = t[0], b = t[1], c = t[2], horiz = rng() < 0.5;
      var eqn = horiz ? R`\dfrac{x^2}{${a * a}} + \dfrac{y^2}{${b * b}} = 1` : R`\dfrac{x^2}{${b * b}} + \dfrac{y^2}{${a * a}} = 1`;
      return num(qi(c), [R`O maior denominador é \(a^2 = ${a * a}\), então o eixo maior está sobre o eixo \(${horiz ? 'x' : 'y'}\); \(b^2 = ${b * b}\).`, R`Na elipse, \(c^2 = a^2 - b^2 = ${a * a} - ${b * b} = ${c * c}\).`, R`\(c = ${c}\): os focos são \(${horiz ? R`(\pm ${c},\,0)` : R`(0,\,\pm ${c})`}\).`],
        R`Na elipse \(${eqn}\), qual é a distância \(c\) do centro a cada foco?`);
    },
    function (rng) {
      var t = pick(rng, [[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [12, 5, 13]]), a = t[0], b = t[1], c = t[2];
      return num(qi(c), [R`Na hipérbole, \(c^2 = a^2 + b^2\).`, R`\(c^2 = ${a * a} + ${b * b} = ${c * c}\), logo \(c = ${c}\).`, R`Os focos são \((\pm ${c},\,0)\).`],
        R`Na hipérbole \(\dfrac{x^2}{${a * a}} - \dfrac{y^2}{${b * b}} = 1\), quanto vale \(c\) (distância do centro a cada foco)?`);
    },
    function (rng) {
      var p = nz(rng, -6, 6);
      return num(qi(p), [R`A forma padrão é \(y^2 = 4px\), com foco em \((p,\,0)\) e diretriz \(x = -p\).`, R`\(4p = ${4 * p} \Rightarrow p = ${p}\).`], R`A parábola \(y^2 = ${4 * p}x\) tem foco em \((p,\,0)\). Quanto vale \(p\)?`);
    }
  ];

  G['IntersecaoPlano'] = [
    function (rng) {
      var m = pick(rng, [Q(0), Q(1, 2), Q(1, 3), Q(1), Q(-1), Q(2), Q(3), Q(3, 2)]), c = nz(rng, 1, 4);
      var am = Math.abs(val(m)), kind = am < 1 ? (m.n === 0 ? 'uma circunferência' : 'uma elipse') : (am === 1 ? 'uma parábola' : 'uma hipérbole');
      var plane = m.n === 0 ? R`z = ${c}` : R`z = ${tex(m)}x + ${c}`;
      var steps = [
        R`As geratrizes do cone \(z^2 = x^2 + y^2\) têm inclinação 1 (no plano \(y = 0\), \(z = \pm x\)).`,
        R`O plano tem inclinação \(|m| = ${tex(Q(Math.abs(m.n), m.d))}\) em relação ao plano \(xy\) e não passa pelo vértice (\(c = ${c} \neq 0\)).`,
        m.n === 0 ? R`Plano horizontal: \(x^2 + y^2 = ${c * c}\), circunferência de raio ${c}.` : (am < 1 ? 'Inclinação menor que a das geratrizes: o plano corta só uma folha numa curva fechada, uma elipse.' : (am === 1 ? 'Inclinação igual à das geratrizes: o plano é paralelo a uma geratriz e a curva é uma parábola.' : 'Inclinação maior que a das geratrizes: o plano corta as duas folhas, formando uma hipérbole.'))
      ];
      return Object.assign({ text: R`O plano \(${plane}\) corta o cone \(z^2 = x^2 + y^2\) segundo:`, steps: steps }, mc(kind, ['uma circunferência', 'uma elipse', 'uma parábola', 'uma hipérbole'].filter(function (k) { return k !== kind; })));
    }
  ];

  G['intersecao-quadricas'] = [
    function (rng) {
      var t = pick(rng, TRIPLES), h = t[0], r = t[1], R0 = t[2];
      return num(qi(r), [R`Substitua \(z = ${h}\) na esfera: \(x^2 + y^2 = ${R0 * R0} - ${h * h} = ${r * r}\).`, R`É uma circunferência de raio \(\sqrt{${r * r}} = ${r}\).`], R`A esfera \(x^2 + y^2 + z^2 = ${R0 * R0}\) cortada pelo plano \(z = ${h}\) gera uma circunferência. Qual é o raio?`);
    },
    function (rng) {
      var a = rand(rng, 2, 5), b = rand(rng, 2, 5), k = rand(rng, 1, 3);
      var steps = [R`Substitua \(z = ${k}\): \(\dfrac{x^2}{${a * a}} + \dfrac{y^2}{${b * b}} = ${k * k}\).`, R`Dividindo por \(${k * k}\): \(\dfrac{x^2}{${a * a * k * k}} + \dfrac{y^2}{${b * b * k * k}} = 1\), uma ${a === b ? 'circunferência' : 'elipse'} com semieixos \(${a * k}\) e \(${b * k}\).`];
      return num(qi(a * k), steps, R`O cone elíptico \(\dfrac{x^2}{${a * a}} + \dfrac{y^2}{${b * b}} = z^2\) cortado pelo plano \(z = ${k}\) gera uma curva. Qual é o semieixo na direção \(x\)?`);
    }
  ];

  G['interseçao-hiperboloide2'] = [
    function (rng) {
      var k = pick(rng, [Q(1, 2), Q(1, 3), Q(2, 3), Q(0)]), K = pick(rng, [2, 3, 4, 5]);
      if (rng() < 0.5) return Object.assign({ text: R`O plano \(z = ${tex(k)}\) corta o hiperboloide de duas folhas \(z^2 - x^2 - y^2 = 1\)?`, steps: [R`Na superfície, \(z^2 = 1 + x^2 + y^2 \ge 1\), então todo ponto tem \(|z| \ge 1\).`, R`Como \(|${tex(k)}| < 1\), o plano passa no "vão" entre as duas folhas e não as encontra.`] }, mc('Não: a interseção é vazia', ['Sim: gera uma circunferência', 'Sim: gera uma hipérbole']));
      return num(Q(K * K - 1), [R`Substitua \(z = ${K}\): \(${K * K} - x^2 - y^2 = 1\).`, R`\(x^2 + y^2 = ${K * K - 1}\): circunferência de raio \(\sqrt{${K * K - 1}}\), cujo quadrado é \(${K * K - 1}\).`], R`O plano \(z = ${K}\) corta \(z^2 - x^2 - y^2 = 1\) numa circunferência. Quanto vale o quadrado do raio, \(r^2\)?`);
    }
  ];

  // ================= CÁLCULO =================
  G['curvasPlanas'] = [
    function (rng) {
      var n = rand(rng, 2, 7), f = pick(rng, ['\\cos', '\\sin']), a = rand(rng, 1, 4), p = n % 2 === 0 ? 2 * n : n;
      return num(qi(p), [R`Para \(r = a${f}(n\theta)\) com \(a > 0\): se \(n\) é par, há \(2n\) pétalas; se \(n\) é ímpar, há \(n\) pétalas.`, R`Aqui \(n = ${n}\), que é ${n % 2 === 0 ? 'par' : 'ímpar'}: ${p} pétalas.`, n % 2 === 1 ? R`Com \(n\) ímpar, em \(0 \le \theta \le 2\pi\) cada pétala é desenhada duas vezes (\(r\) negativo refaz as mesmas pétalas).` : 'O valor de \\(a\\) só muda o tamanho das pétalas, não a quantidade.'],
        R`Quantas pétalas tem a rosácea \(r = ${a}${f}(${n}\theta)\), com \(0 \le \theta \le 2\pi\)?`);
    },
    function (rng) {
      var r = rand(rng, 1, 6) * 2, A = pick(rng, ANG.slice(0, 7)), want = pick(rng, ['x', 'y']);
      var v = want === 'x' ? A[3] * r : A[4] * r, t = want === 'x' ? rTimes(r, A[1], A[3]) : rTimes(r, A[2], A[4]);
      return { text: R`O ponto de coordenadas polares \((r,\,\theta) = (${r},\,${A[0]})\) tem coordenada \(${want}\) igual a:`, num: String(v), tex: t,
        steps: [R`\(x = r\cos\theta\) e \(y = r\sin\theta\).`, want === 'x' ? R`\(x = ${r}\cos ${A[0]} = ${r}\cdot ${A[1]} = ${t}\).` : R`\(y = ${r}\sin ${A[0]} = ${r}\cdot ${A[2]} = ${t}\).`] };
    }
  ];

  G['polares-3d'] = [
    function (rng) {
      var R0 = rand(rng, 1, 4), c = pick(rng, [Q(1), Q(2), Q(1, 2), Q(3), Q(1, 4)]);
      return { text: R`Na hélice \(\vec r(t) = (${R0}\cos t,\ ${R0}\sin t,\ ${tex(c)}\,t)\), quanto a altura \(z\) aumenta em uma volta completa?`, num: str(c) + '*2*pi' + '*pi', tex: tex(mul(c, Q(2))) + R`\pi`,
        steps: [R`Uma volta completa corresponde a \(t\) aumentar \(2\pi\) (o raio \(${R0}\) não interfere).`, R`\(\Delta z = ${tex(c)}\cdot 2\pi = ${tex(mul(c, Q(2)))}\pi\).`] };
    }
  ];

  G['cicloides'] = [
    function (rng) {
      var R0 = rand(rng, 1, 9), what = pick(rng, ['h', 'L']);
      if (what === 'h') return num(qi(2 * R0), [R`Com \(k = 1\): \(y = R - R\cos t\). O máximo ocorre quando \(\cos t = -1\).`, R`\(y_{\max} = ${R0} + ${R0} = ${2 * R0}\): o ponto está no topo do disco.`], R`Um disco de raio \(${R0}\) rola sobre uma reta. Qual é a altura máxima atingida pelo ponto da borda que traça a ciclóide?`);
      return num(qi(8 * R0), [R`Com \(x = R(t - \sin t)\), \(y = R(1 - \cos t)\): \(\|\vec r\,'\| = R\sqrt{(1 - \cos t)^2 + \sin^2 t} = 2R\sin\tfrac{t}{2}\).`, R`\(L = \displaystyle\int_0^{2\pi} 2R\sin\tfrac{t}{2}\,dt = 2R\left[-2\cos\tfrac{t}{2}\right]_0^{2\pi} = 8R\).`, R`Com \(R = ${R0}\): \(L = ${8 * R0}\).`], R`Qual é o comprimento de um arco completo (\(0 \le t \le 2\pi\)) da ciclóide gerada por um disco de raio \(${R0}\)?`);
    },
    function (rng) {
      var k = rand(rng, 2, 8), type = pick(rng, ['epiciclóide', 'hipociclóide']);
      if (type === 'hipociclóide' && k === 2) k = 3;
      return num(qi(k), [R`Na ${type} com \(k = R/r\) inteiro, o ponto toca o círculo fixo \(k\) vezes antes de fechar a curva.`, R`Cada toque é uma cúspide: \(k = ${k}\) cúspides.`, k === 3 && type === 'hipociclóide' ? 'É a deltoide.' : (k === 4 && type === 'hipociclóide' ? 'É a astroide.' : (k === 1 ? 'É a cardioide.' : ''))].filter(Boolean),
        R`Quantas cúspides tem a ${type} com \(k = R/r = ${k}\)?`);
    }
  ];

  G['riemann'] = [
    function (rng) {
      var a = rand(rng, 1, 3), n = pick(rng, [2, 3, 4]), b = n * pick(rng, [1, 2]), side = pick(rng, ['esquerdo', 'direito']), dx = b / n;
      var pts = []; for (var i = 0; i < n; i++) pts.push(side === 'esquerdo' ? i * dx : (i + 1) * dx);
      var sum = pts.reduce(function (s, x) { return s + a * x * x; }, 0) * dx;
      var exact = Q(a * b * b * b, 3);
      return num(qi(sum), [R`\(\Delta x = \dfrac{${b} - 0}{${n}} = ${dx}\). Pontos (extremo ${side}): \(${pts.join(',\\ ')}\).`, R`Soma: \(\Delta x\,\big[${pts.map(function (x) { return 'f(' + x + ')'; }).join(' + ')}\big] = ${dx}\,\big[${pts.map(function (x) { return a * x * x; }).join(' + ')}\big] = ${sum}\).`, R`Valor exato: \(\displaystyle\int_0^{${b}} ${a === 1 ? '' : a}x^2\,dx = ${tex(exact)}\). Como \(f\) é crescente, o extremo ${side} ${side === 'esquerdo' ? 'subestima' : 'superestima'} a integral.`],
        R`Aproxime \(\displaystyle\int_0^{${b}} ${a === 1 ? '' : a}x^2\,dx\) com ${n} retângulos de mesma largura, usando o extremo ${side} de cada subintervalo.`);
    },
    function (rng) {
      var a = rand(rng, 1, 5), m = rand(rng, 1, 3), b = rand(rng, 1, 3), res = Q(a * Math.pow(b, m + 1), m + 1);
      return num(res, [R`Uma primitiva de \(${a}x^{${m}}\) é \(\dfrac{${a}x^{${m + 1}}}{${m + 1}}\).`, R`\(\displaystyle\int_0^{${b}} ${a}x^{${m}}\,dx = \frac{${a}\cdot ${b}^{${m + 1}}}{${m + 1}} = ${tex(res)}\).`, 'As somas de Riemann se aproximam desse valor quando o número de retângulos cresce.'],
        R`Calcule o valor exato de \(\displaystyle\int_0^{${b}} ${a}x^{${m}}\,dx\), o limite das somas de Riemann.`);
    }
  ];

  G['serie-geometrica'] = [
    function (rng) {
      var a = nz(rng, -4, 6), q = pick(rng, [Q(1, 2), Q(1, 3), Q(-1, 2), Q(-1, 3), Q(2, 3), Q(1, 4), Q(-1, 4), Q(3, 4)]);
      var s = div(Q(a), sub(Q(1), q));
      return num(s, [R`É uma série geométrica com primeiro termo \(a = ${a}\) e razão \(q = ${tex(q)}\).`, R`Como \(|q| < 1\), ela converge para \(\dfrac{a}{1 - q}\).`, R`\(\dfrac{${a}}{1 - (${tex(q)})} = \dfrac{${a}}{${tex(sub(Q(1), q))}} = ${tex(s)}\).`],
        R`Calcule \(\displaystyle\sum_{n=0}^{\infty} ${a}\left(${tex(q)}\right)^n\).`);
    },
    function (rng) {
      var q = pick(rng, [Q(3, 2), Q(-2), Q(5, 4), Q(1, 2), Q(-1, 3), Q(1), Q(-1)]), ok = Math.abs(val(q)) < 1;
      return Object.assign({ text: R`A série \(\displaystyle\sum_{n=0}^{\infty} \left(${tex(q)}\right)^n\):`, steps: [R`Uma série geométrica converge se, e somente se, \(|q| < 1\).`, ok ? R`\(|q| = ${tex(Q(Math.abs(q.n), q.d))} < 1\): converge para \(\dfrac{1}{1 - q} = ${tex(div(Q(1), sub(Q(1), q)))}\).` : R`\(|q| = ${tex(Q(Math.abs(q.n), q.d))} \ge 1\): os termos não tendem a zero e a série diverge.`] },
        mc(ok ? 'converge' : 'diverge', [ok ? 'diverge' : 'converge']));
    }
  ];

  G['serie-potencia'] = [
    function (rng) {
      var c = rand(rng, 2, 9), a = rand(rng, -3, 3);
      var center = a === 0 ? 'x' : R`(x ${sgnI(-a)})`;
      return num(qi(c), [R`\(\displaystyle\sum \frac{${center}^n}{${c}^n} = \sum \left(\frac{${center}}{${c}}\right)^n\) é geométrica de razão \(\dfrac{${center}}{${c}}\).`, R`Converge quando \(\left|\dfrac{${center}}{${c}}\right| < 1\), isto é, \(|${center === 'x' ? 'x' : R`x ${sgnI(-a)}`}| < ${c}\).`, R`O raio de convergência é \(R = ${c}\) (intervalo \((${a - c},\,${a + c})\)).`],
        R`Qual é o raio de convergência de \(\displaystyle\sum_{n=0}^{\infty} \frac{${center}^n}{${c}^n}\)?`);
    },
    function (rng) {
      var c = rand(rng, 2, 6), n = rand(rng, 2, 4), sign = pick(rng, [1, -1]);
      var coef = Q(Math.pow(sign, n), Math.pow(c, n));
      return num(coef, [R`\(\dfrac{1}{1 ${sign < 0 ? '+' : '-'} \frac{x}{${c}}} = \displaystyle\sum_{k=0}^{\infty} \left(${sign < 0 ? '-' : ''}\frac{x}{${c}}\right)^k\) para \(|x| < ${c}\).`, R`O termo com \(x^{${n}}\) é \(\left(${sign < 0 ? '-' : ''}\tfrac{1}{${c}}\right)^{${n}} x^{${n}}\).`, R`Coeficiente: \(${tex(coef)}\).`],
        R`Na série de potências de \(f(x) = \dfrac{1}{1 ${sign < 0 ? '+' : '-'} \frac{x}{${c}}}\) centrada em 0, qual é o coeficiente de \(x^{${n}}\)?`);
    }
  ];

  G['funcoes-vetoriais'] = [
    function (rng) {
      var a = nz(rng, -3, 3), b = nz(rng, -3, 3), c = nz(rng, -2, 2), t0 = rand(rng, -2, 2);
      var v = [a, 2 * b * t0, 3 * c * t0 * t0];
      return Object.assign({ text: R`Para \(\vec r(t) = (${a}t,\ ${b}t^2,\ ${c}t^3)\), o vetor tangente \(\vec r\,'(${t0})\) é:`, steps: [R`Derive cada coordenada: \(\vec r\,'(t) = (${a},\ ${2 * b}t,\ ${3 * c}t^2)\).`, R`Em \(t = ${t0}\): \((${v[0]},\ ${v[1]},\ ${v[2]})\).`] },
        mc(I(R`(${v[0]},\,${v[1]},\,${v[2]})`), [I(R`(${a * t0},\,${b * t0 * t0},\,${c * t0 * t0 * t0})`), I(R`(${v[0]},\,${b * t0},\,${c * t0 * t0})`), I(R`(0,\,${2 * b},\,${6 * c * t0})`)]));
    },
    function (rng) {
      var t = pick(rng, TRIPLES), R0 = t[0], c = t[1];
      return { text: R`Calcule o comprimento da hélice \(\vec r(t) = (${R0}\cos t,\ ${R0}\sin t,\ ${c}t)\), \(0 \le t \le 2\pi\).`, num: (2 * t[2]) + '*pi', tex: (2 * t[2]) + R`\pi`,
        steps: [R`\(\vec r\,'(t) = (-${R0}\sin t,\ ${R0}\cos t,\ ${c})\), com \(\|\vec r\,'(t)\| = \sqrt{${R0 * R0} + ${c * c}} = ${t[2]}\), constante.`, R`\(L = \displaystyle\int_0^{2\pi} ${t[2]}\,dt = ${2 * t[2]}\pi\).`] };
    }
  ];

  G['cinematica'] = [
    function (rng) {
      var t = pick(rng, TRIPLES), a = t[0], b = t[1], t0 = 1;
      // r = (a t^2/2, b t, c) -> v(1) = (a, b, 0)
      return num(qi(t[2]), [R`\(\vec v(t) = \vec r\,'(t) = (${a}t,\ ${b},\ 0)\).`, R`\(\vec v(1) = (${a},\ ${b},\ 0)\) e \(\|\vec v(1)\| = \sqrt{${a * a} + ${b * b}} = ${t[2]}\).`],
        R`Para \(\vec r(t) = \left(${tex(Q(a, 2))}t^2,\ ${b}t,\ 7\right)\), qual é a rapidez \(\|\vec v(${t0})\|\)?`);
    },
    function (rng) {
      var v = rand(rng, 2, 8), R0 = rand(rng, 1, 6), res = Q(v * v, R0);
      return num(res, [R`No movimento circular com rapidez constante, a aceleração é centrípeta, de módulo \(\dfrac{v^2}{R}\).`, R`\(\dfrac{${v}^2}{${R0}} = ${tex(res)}\).`], R`Uma partícula percorre uma circunferência de raio \(${R0}\) com rapidez constante \(${v}\). Qual é o módulo da aceleração?`);
    },
    function (rng) {
      var a = nz(rng, -4, 4), b = nz(rng, -4, 4);
      return Object.assign({ text: R`Para \(\vec r(t) = (${a}t^2,\ ${b}t^3,\ t)\), a aceleração \(\vec a(1)\) é:`, steps: [R`\(\vec v(t) = (${2 * a}t,\ ${3 * b}t^2,\ 1)\) e \(\vec a(t) = \vec v\,'(t) = (${2 * a},\ ${6 * b}t,\ 0)\).`, R`Em \(t = 1\): \((${2 * a},\ ${6 * b},\ 0)\).`] },
        mc(I(R`(${2 * a},\,${6 * b},\,0)`), [I(R`(${2 * a},\,${3 * b},\,1)`), I(R`(${a},\,${b},\,0)`), I(R`(${2 * a},\,${6 * b},\,1)`)]));
    }
  ];

  G['superficie-de-revolucao'] = [
    function (rng) {
      var t = pick(rng, TRIPLES), r = t[0], h = t[1], g = t[2];
      return { text: R`Girando o segmento \(y = \tfrac{${r}}{${h}}x\), \(0 \le x \le ${h}\), em torno do eixo \(x\), obtém-se um cone. Qual é a área lateral?`, num: (r * g) + '*pi', tex: (r * g) + R`\pi`,
        steps: [R`\(A = 2\pi\displaystyle\int_0^{${h}} y\sqrt{1 + (y')^2}\,dx\), com \(y' = \tfrac{${r}}{${h}}\) e \(\sqrt{1 + \tfrac{${r * r}}{${h * h}}} = \tfrac{${g}}{${h}}\).`, R`\(A = 2\pi\cdot\tfrac{${r}}{${h}}\cdot\tfrac{${g}}{${h}}\displaystyle\int_0^{${h}} x\,dx = 2\pi\cdot\frac{${r * g}}{${h * h}}\cdot\frac{${h * h}}{2} = ${r * g}\pi\).`, R`Confere com a fórmula do cone, \(\pi r g\), com raio \(${r}\) e geratriz \(${g}\).`] };
    },
    function (rng) {
      var R0 = rand(rng, 1, 6), a = rand(rng, -R0, R0 - 1), b = rand(rng, a + 1, R0), h = b - a;
      return { text: R`Girando \(y = \sqrt{${R0 * R0} - x^2}\), \(${a} \le x \le ${b}\), em torno do eixo \(x\), obtém-se uma zona esférica. Qual é a área?`, num: (2 * R0 * h) + '*pi', tex: (2 * R0 * h) + R`\pi`,
        steps: [R`\(y\sqrt{1 + (y')^2} = \sqrt{${R0 * R0} - x^2}\cdot\dfrac{${R0}}{\sqrt{${R0 * R0} - x^2}} = ${R0}\).`, R`\(A = 2\pi\displaystyle\int_{${a}}^{${b}} ${R0}\,dx = 2\pi\cdot ${R0}\cdot ${h} = ${2 * R0 * h}\pi\).`, R`Curiosidade (Arquimedes): a área só depende da largura \(${h}\) da faixa, não de onde ela está.`] };
    }
  ];

  G['limite-duas-var'] = [
    function (rng) {
      var a = nz(rng, -3, 3), b = rand(rng, -3, 3), c = nz(rng, -4, 4), p = rand(rng, -3, 3), q = rand(rng, -3, 3);
      var v = a * p * p + b * p * q + c * q;
      return num(qi(v), [R`A função é um polinômio, portanto contínua em todo \(\mathbb{R}^2\).`, R`Basta substituir: \(${a}(${p})^2 ${sgnI(b)}(${p})(${q}) ${sgnI(c)}(${q}) = ${a * p * p} ${sgnI(b * p * q)} ${sgnI(c * q)} = ${v}\).`],
        R`Calcule \(\displaystyle\lim_{(x,y)\to(${p},${q})} \left(${a}x^2 ${sgnI(b)}xy ${sgnI(c)}y\right)\).`);
    },
    function (rng) {
      var k = rand(rng, 1, 4), q = nz(rng, -3, 3), p = k * q;
      return num(qi(2 * k * q), [R`Fatore: \(x^2 - ${k * k}y^2 = (x - ${k}y)(x + ${k}y)\).`, R`Para \(x \neq ${k}y\): \(\dfrac{x^2 - ${k * k}y^2}{x - ${k}y} = x + ${k}y\).`, R`O limite é \(${p} + ${k}\cdot(${q}) = ${2 * k * q}\).`],
        R`Calcule \(\displaystyle\lim_{(x,y)\to(${p},${q})} \frac{x^2 - ${k * k}y^2}{x - ${k}y}\).`);
    },
    function (rng) {
      var c = rand(rng, 1, 12);
      return num(qi(2 * c), [R`Chame \(s = x^2 + y^2 \to 0\) e multiplique pelo conjugado:`, R`\(\dfrac{s}{\sqrt{s + ${c * c}} - ${c}}\cdot\dfrac{\sqrt{s + ${c * c}} + ${c}}{\sqrt{s + ${c * c}} + ${c}} = \dfrac{s(\sqrt{s + ${c * c}} + ${c})}{s} = \sqrt{s + ${c * c}} + ${c}\).`, R`Quando \(s \to 0\): \(${c} + ${c} = ${2 * c}\).`],
        R`Calcule \(\displaystyle\lim_{(x,y)\to(0,0)} \frac{x^2 + y^2}{\sqrt{x^2 + y^2 + ${c * c}} - ${c}}\).`);
    },
    function (rng) {
      var a = rand(rng, 1, 4), fam = pick(rng, ['ratio', 'squeeze']);
      if (fam === 'ratio') {
        return Object.assign({ text: R`O limite \(\displaystyle\lim_{(x,y)\to(0,0)} \frac{${a}xy}{x^2 + y^2}\):`, steps: [R`Ao longo de \(y = mx\): \(\dfrac{${a}m x^2}{(1 + m^2)x^2} = \dfrac{${a}m}{1 + m^2}\), que depende de \(m\).`, R`Pelo eixo \(x\) (\(m = 0\)) dá 0; pela reta \(y = x\) (\(m = 1\)) dá \(${tex(Q(a, 2))}\).`, 'Dois caminhos com valores diferentes: o limite não existe.'] }, mc('não existe', ['vale 0', R`vale \(${tex(Q(a, 2))}\)`]));
      }
      return Object.assign({ text: R`O limite \(\displaystyle\lim_{(x,y)\to(0,0)} \frac{${a}x^2y}{x^2 + y^2}\):`, steps: [R`Como \(0 \le \dfrac{x^2}{x^2 + y^2} \le 1\), temos \(\left|\dfrac{${a}x^2y}{x^2 + y^2}\right| \le ${a}|y|\).`, R`\(${a}|y| \to 0\); pelo Teorema do Confronto, o limite é 0.`] }, mc('vale 0', ['não existe', R`vale \(${a}\)`]));
    }
  ];

  G['PlanoTangente'] = [
    function (rng) {
      var a = nz(rng, -3, 3), b = nz(rng, -3, 3), p = nz(rng, -2, 2), q = rand(rng, -2, 2);
      var z0 = a * p * p + b * q * q, fx = 2 * a * p, fy = 2 * b * q, c = z0 - fx * p - fy * q;
      function plane(A, B, C) { return R`z = ${A}x ${sgnI(B)}y ${sgnI(C)}`; }
      return Object.assign({ text: R`O plano tangente a \(z = ${a}x^2 ${sgnI(b)}y^2\) no ponto \((${p},\,${q},\,${z0})\) é:`, steps: [R`\(z_x = ${2 * a}x\) e \(z_y = ${2 * b}y\); no ponto: \(z_x = ${fx}\), \(z_y = ${fy}\).`, R`\(z = ${z0} ${sgnI(fx)}(x ${sgnI(-p)}) ${sgnI(fy)}(y ${sgnI(-q)})\).`, R`Expandindo: \(${plane(fx, fy, c)}\).`] },
        mc(I(plane(fx, fy, c)), [I(plane(a * p, b * q, z0 - a * p * p - b * q * q)), I(plane(fx, fy, z0)), I(plane(-fx, -fy, z0 + fx * p + fy * q))]));
    },
    function (rng) {
      var a = nz(rng, -3, 3), b = nz(rng, -3, 3), p = nz(rng, -2, 2), q = nz(rng, -2, 2), dx = pick(rng, [Q(1, 10), Q(-1, 10), Q(1, 5)]), dy = pick(rng, [Q(1, 10), Q(-1, 10), Q(0)]);
      var z0 = a * p * q + b * q, fx = a * q, fy = a * p + b;
      var L = add(add(Q(z0), mul(Q(fx), dx)), mul(Q(fy), dy));
      return num(L, [R`\(z_x = ${a}y = ${fx}\) e \(z_y = ${a}x ${sgnI(b)} = ${fy}\) em \((${p},\,${q})\); \(z(${p},${q}) = ${z0}\).`, R`Linearização: \(L(x,y) = ${z0} ${sgnI(fx)}(x - x_0) ${sgnI(fy)}(y - y_0)\), com \(\Delta x = ${tex(dx)}\), \(\Delta y = ${tex(dy)}\).`, R`\(L = ${z0} + (${fx})(${tex(dx)}) + (${fy})(${tex(dy)}) = ${tex(L)}\).`],
        R`Use o plano tangente a \(z = ${a}xy ${sgnI(b)}y\) em \((${p},\,${q})\) para estimar \(z\) no ponto \(\left(${tex(add(Q(p), dx))},\ ${tex(add(Q(q), dy))}\right)\).`);
    }
  ];

  G['coordenadas-cilindricas'] = [
    function (rng) {
      var r = rand(rng, 1, 4) * 2, A = pick(rng, ANG.slice(0, 8)), z = rand(rng, -4, 4);
      var x = rTimes(r, A[1], A[3]), y = rTimes(r, A[2], A[4]);
      return Object.assign({ text: R`O ponto de coordenadas cilíndricas \((r,\,\theta,\,z) = (${r},\,${A[0]},\,${z})\) em coordenadas cartesianas é:`, steps: [R`\(x = r\cos\theta = ${r}\cdot ${A[1]} = ${x}\).`, R`\(y = r\sin\theta = ${r}\cdot ${A[2]} = ${y}\).`, R`\(z = ${z}\) (não muda).`] },
        mc(I(R`(${x},\,${y},\,${z})`), [I(R`(${y},\,${x},\,${z})`), I(R`(${x},\,${y},\,${r})`), I(R`(${r},\,${y},\,${z})`)]));
    },
    function (rng) {
      var t = pick(rng, TRIPLES), z = rand(rng, -5, 5);
      return num(qi(t[2]), [R`\(r = \sqrt{x^2 + y^2}\) (a coordenada \(z\) não entra).`, R`\(r = \sqrt{${t[0] * t[0]} + ${t[1] * t[1]}} = ${t[2]}\).`], R`Qual é a coordenada cilíndrica \(r\) do ponto \((${t[0]},\,${t[1]},\,${z})\)?`);
    },
    function (rng) {
      var R0 = rand(rng, 1, 4), H = rand(rng, 1, 5), k = rand(rng, 1, 2);
      var res = Q(Math.pow(R0, k + 2) * H, k + 2);
      return { text: R`Calcule \(\displaystyle\iiint_E ${k === 1 ? R`\sqrt{x^2 + y^2}` : R`(x^2 + y^2)`}\,dV\) no cilindro \(E:\ x^2 + y^2 \le ${R0 * R0},\ 0 \le z \le ${H}\).`, num: str(mul(res, Q(2))) + '*pi', tex: tex(mul(res, Q(2))) + R`\pi`,
        steps: [R`Em cilíndricas, o integrando vale \(r^{${k}}\) e \(dV = r\,dr\,d\theta\,dz\).`, R`\(\displaystyle\int_0^{${H}}\!\!\int_0^{2\pi}\!\!\int_0^{${R0}} r^{${k}}\cdot r\,dr\,d\theta\,dz = ${H}\cdot 2\pi\cdot\frac{${R0}^{${k + 2}}}{${k + 2}}\).`, R`\(= ${tex(mul(res, Q(2)))}\pi\).`] };
    }
  ];

  G['coordenadas-esfericas'] = [
    function (rng) {
      var r = rand(rng, 1, 3) * 2, th = pick(rng, [ANG[1], ANG[2], ANG[3], ANG[4]]), ph = pick(rng, [ANG[0], ANG[4], ANG[6]]);
      // x = r sinθ cosφ, y = r sinθ sinφ, z = r cosθ
      var sx = th[4] * ph[3], sy = th[4] * ph[4];
      var rs = rTimes(r, th[2], th[4]); // r sin θ
      var x = Math.abs(ph[3]) < 1e-12 ? '0' : (ph[3] < 0 ? '-' + rs : rs);
      var y = Math.abs(ph[4]) < 1e-12 ? '0' : (ph[4] < 0 ? '-' + rs : rs);
      var z = rTimes(r, th[1], th[3]);
      return Object.assign({ text: R`Com \(\theta\) medido a partir do eixo \(z\) positivo e \(\varphi\) no plano \(xy\), o ponto \((r,\,\theta,\,\varphi) = (${r},\,${th[0]},\,${ph[0]})\) em coordenadas cartesianas é:`,
        steps: [R`\(x = r\sin\theta\cos\varphi\), \(y = r\sin\theta\sin\varphi\), \(z = r\cos\theta\).`, R`\(r\sin\theta = ${r}\cdot ${th[2]} = ${rs}\) e \(z = ${r}\cdot ${th[1]} = ${z}\).`, R`Com \(\cos\varphi = ${ph[1]}\) e \(\sin\varphi = ${ph[2]}\): \(x = ${x}\), \(y = ${y}\).`] },
        mc(I(R`(${x},\,${y},\,${z})`), [I(R`(${z},\,${y},\,${x})`), I(R`(${y},\,${x},\,${z})`), I(R`(${x},\,${z},\,${y})`)]));
    },
    function (rng) {
      var a = rand(rng, 1, 3), b = rand(rng, a + 1, 5), res = Q(4 * (b * b * b - a * a * a), 3);
      return { text: R`Calcule o volume da casca esférica \(${a} \le \sqrt{x^2 + y^2 + z^2} \le ${b}\).`, num: str(res) + '*pi', tex: tex(res) + R`\pi`,
        steps: [R`Em esféricas: \(V = \displaystyle\int_0^{2\pi}\!\!\int_0^{\pi}\!\!\int_{${a}}^{${b}} r^2\sin\theta\,dr\,d\theta\,d\varphi\).`, R`\(= 2\pi\cdot 2\cdot\dfrac{${b}^3 - ${a}^3}{3} = \dfrac{4\pi(${b * b * b} - ${a * a * a})}{3} = ${tex(res)}\pi\).`] };
    },
    function (rng) {
      var R0 = rand(rng, 1, 4), k = rand(rng, 0, 2), res = Q(4 * Math.pow(R0, k + 3), k + 3);
      return { text: R`Calcule \(\displaystyle\iiint_B ${k === 0 ? '1' : (k === 1 ? R`\sqrt{x^2 + y^2 + z^2}` : R`(x^2 + y^2 + z^2)`)}\,dV\) na bola \(B\) de raio \(${R0}\) centrada na origem.`, num: str(res) + '*pi', tex: tex(res) + R`\pi`,
        steps: [R`Em esféricas o integrando vale \(r^{${k}}\) e \(dV = r^2\sin\theta\,dr\,d\theta\,d\varphi\).`, R`\(\displaystyle\int_0^{2\pi}\!\!\int_0^{\pi}\!\!\int_0^{${R0}} r^{${k + 2}}\sin\theta\,dr\,d\theta\,d\varphi = 2\pi\cdot 2\cdot\frac{${R0}^{${k + 3}}}{${k + 3}} = ${tex(res)}\pi\).`] };
    }
  ];

  G['projecao'] = [
    function (rng) {
      var a = rand(rng, 1, 6), b = rand(rng, 1, 6), c = rand(rng, 1, 6), pl = pick(rng, ['xy', 'xz', 'yz']);
      var areaV = { xy: a * b, xz: a * c, yz: b * c }[pl];
      return num(qi(areaV), [R`Projetar em \(${pl}\) descarta a coordenada \(${{ xy: 'z', xz: 'y', yz: 'x' }[pl]}\).`, R`A caixa \([0,${a}]\times[0,${b}]\times[0,${c}]\) vira o retângulo de lados \(${{ xy: a + R`\text{ e }` + b, xz: a + R`\text{ e }` + c, yz: b + R`\text{ e }` + c }[pl]}\), de área \(${areaV}\).`],
        R`Qual é a área da projeção da caixa \([0,${a}]\times[0,${b}]\times[0,${c}]\) no plano \(${pl}\)?`);
    },
    function (rng) {
      var R0 = rand(rng, 1, 12);
      return { text: R`Qual é a área da projeção, no plano \(xy\), da bola \(x^2 + y^2 + z^2 \le ${R0 * R0}\)?`, num: String(R0 * R0) + '*pi', tex: (R0 * R0) + R`\pi`, steps: [R`A projeção é o disco \(x^2 + y^2 \le ${R0 * R0}\), de raio \(${R0}\).`, R`Área: \(\pi\cdot ${R0}^2 = ${R0 * R0}\pi\).`] };
    }
  ];

  G['riemann-3d'] = [
    function (rng) {
      var A = rand(rng, 1, 3) * 2, B = rand(rng, 1, 3) * 2, n = 2, m = 2, a = rand(rng, 1, 3), b = rand(rng, 1, 3);
      var dx = A / n, dy = B / m, s = 0, terms = [];
      for (var i = 0; i < n; i++) for (var j = 0; j < m; j++) { var f = a * i * dx + b * j * dy; s += f; terms.push(f); }
      s *= dx * dy;
      var exact = Q(a * A * A * B + b * A * B * B, 2);
      return num(qi(s), [R`\(\Delta x = ${dx}\), \(\Delta y = ${dy}\), \(\Delta A = ${dx * dy}\). Cantos inferiores esquerdos: \(x_i \in \{0,\,${dx}\}\), \(y_j \in \{0,\,${dy}\}\).`, R`Valores de \(f\): \(${terms.join(',\\ ')}\).`, R`Soma: \(\Delta A\cdot(${terms.join(' + ')}) = ${dx * dy}\cdot ${terms.reduce(function (x, y) { return x + y; }, 0)} = ${s}\).`, R`O valor exato é \(\displaystyle\iint_R f\,dA = ${tex(exact)}\); a soma pelos cantos inferiores subestima porque \(f\) cresce com \(x\) e \(y\).`],
        R`Aproxime \(\displaystyle\iint_R (${a}x + ${b}y)\,dA\), com \(R = [0,${A}]\times[0,${B}]\), por uma soma de Riemann com \(2\times 2\) retângulos, usando o canto inferior esquerdo de cada um.`);
    },
    function (rng) {
      var a = rand(rng, 1, 6), b = rand(rng, 0, 3), c = rand(rng, 0, 3), p = rand(rng, 1, 4), q = rand(rng, 1, 4);
      var V = add(add(Q(a * p * q), Q(b * p * p * q, 2)), Q(c * p * q * q, 2));
      return num(V, [R`\(V = \displaystyle\int_0^{${q}}\!\!\int_0^{${p}} (${a} + ${b}x + ${c}y)\,dx\,dy\).`, R`Em \(x\): \(${a * p} + ${tex(Q(b * p * p, 2))} + ${c * p}y\).`, R`Em \(y\): \(${a * p}\cdot ${q} + ${tex(Q(b * p * p, 2))}\cdot ${q} + ${c * p}\cdot ${tex(Q(q * q, 2))} = ${tex(V)}\).`],
        R`Calcule o volume sob o plano \(z = ${a} + ${b}x + ${c}y\) e sobre o retângulo \([0,${p}]\times[0,${q}]\).`);
    }
  ];

  G['integral-dupla'] = [
    function (rng) {
      var a = rand(rng, -1, 1), b = a + rand(rng, 1, 3), c = rand(rng, 0, 1), d = c + rand(rng, 1, 3), m = rand(rng, 0, 2), n = rand(rng, 0, 2), k = nz(rng, 1, 4);
      var Ix = Q(Math.pow(b, m + 1) - Math.pow(a, m + 1), m + 1), Iy = Q(Math.pow(d, n + 1) - Math.pow(c, n + 1), n + 1), res = mul(Q(k), mul(Ix, Iy));
      var f = (k === 1 ? '' : k) + (m ? 'x' + (m > 1 ? '^' + m : '') : '') + (n ? 'y' + (n > 1 ? '^' + n : '') : '') || '1';
      if (!m && !n) f = String(k);
      return num(res, [R`O integrando é produto de uma função de \(x\) por uma de \(y\), e a região é um retângulo: a integral separa.`, R`\(\displaystyle\int_{${a}}^{${b}} x^{${m}}\,dx = \frac{${b}^{${m + 1}} - (${a})^{${m + 1}}}{${m + 1}} = ${tex(Ix)}\) e \(\displaystyle\int_{${c}}^{${d}} y^{${n}}\,dy = ${tex(Iy)}\).`, R`Resultado: \(${k}\cdot ${tex(Ix)}\cdot ${tex(Iy)} = ${tex(res)}\).`],
        R`Calcule \(\displaystyle\int_{${c}}^{${d}}\!\!\int_{${a}}^{${b}} ${f}\,dx\,dy\).`);
    },
    function (rng) {
      var A = rand(rng, 1, 3), k = rand(rng, 1, 3), i = rand(rng, 0, 2), j = rand(rng, 0, 2);
      var res = Q(Math.pow(k, j + 1) * Math.pow(A, i + j + 2), (j + 1) * (i + j + 2));
      var f = (i ? 'x' + (i > 1 ? '^' + i : '') : '') + (j ? 'y' + (j > 1 ? '^' + j : '') : '') || '1';
      return num(res, [R`Região Tipo I: \(0 \le x \le ${A}\), \(0 \le y \le ${k === 1 ? '' : k}x\).`, R`Em \(y\): \(\displaystyle\int_0^{${k === 1 ? '' : k}x} ${f}\,dy = x^{${i}}\frac{(${k}x)^{${j + 1}}}{${j + 1}} = ${tex(Q(Math.pow(k, j + 1), j + 1))}\,x^{${i + j + 1}}\).`, R`Em \(x\): \(${tex(Q(Math.pow(k, j + 1), j + 1))}\displaystyle\int_0^{${A}} x^{${i + j + 1}}\,dx = ${tex(Q(Math.pow(k, j + 1), j + 1))}\cdot\frac{${A}^{${i + j + 2}}}{${i + j + 2}} = ${tex(res)}\).`],
        R`Calcule \(\displaystyle\iint_D ${f}\,dA\), sendo \(D\) o triângulo de vértices \((0,0)\), \((${A},0)\) e \((${A},${k * A})\).`);
    },
    function (rng) {
      var c = rand(rng, 1, 10), res = Q(c * c * c, 6);
      return num(res, [R`Interseções: \(x^2 = ${c}x \Rightarrow x = 0\) ou \(x = ${c}\). Entre elas, \(${c}x \ge x^2\).`, R`\(A = \displaystyle\int_0^{${c}} (${c}x - x^2)\,dx = \frac{${c}\cdot ${c}^2}{2} - \frac{${c}^3}{3} = \frac{${c}^3}{6} = ${tex(res)}\).`],
        R`Calcule a área da região limitada pela parábola \(y = x^2\) e pela reta \(y = ${c}x\).`);
    },
    function (rng) {
      var a = rand(rng, 1, 7), b = a * a;
      return Object.assign({ text: R`Ao inverter a ordem de \(\displaystyle\int_0^{${a}}\!\!\int_{x^2}^{${b}} f(x,y)\,dy\,dx\), obtemos:`, steps: [R`A região é \(0 \le x \le ${a}\), \(x^2 \le y \le ${b}\): entre a parábola e a reta horizontal \(y = ${b}\).`, R`\(y\) varia de 0 a ${b}; para cada \(y\), \(x\) vai de 0 até a parábola, \(x = \sqrt y\).`] },
        mc(I(R`\displaystyle\int_0^{${b}}\!\!\int_0^{\sqrt y} f(x,y)\,dx\,dy`), [I(R`\displaystyle\int_0^{${b}}\!\!\int_{\sqrt y}^{${a}} f(x,y)\,dx\,dy`), I(R`\displaystyle\int_0^{${a}}\!\!\int_0^{y^2} f(x,y)\,dx\,dy`), I(R`\displaystyle\int_0^{${b}}\!\!\int_0^{y^2} f(x,y)\,dx\,dy`)]));
    }
  ];

  G['integral-tripla'] = [
    function (rng) {
      var a = rand(rng, 1, 3), b = rand(rng, 1, 3), c = rand(rng, 1, 3), i = rand(rng, 0, 2), j = rand(rng, 0, 1), k = rand(rng, 0, 2);
      var r = mul(mul(Q(Math.pow(a, i + 1), i + 1), Q(Math.pow(b, j + 1), j + 1)), Q(Math.pow(c, k + 1), k + 1));
      function pw(v, e) { return e === 0 ? '' : v + (e > 1 ? '^' + e : ''); }
      var f = pw('x', i) + pw('y', j) + pw('z', k) || '1';
      return num(r, [R`Caixa e integrando produto: a integral separa em três integrais simples.`, R`\(\displaystyle\int_0^{${a}} x^{${i}}dx = ${tex(Q(Math.pow(a, i + 1), i + 1))}\), \(\displaystyle\int_0^{${b}} y^{${j}}dy = ${tex(Q(Math.pow(b, j + 1), j + 1))}\), \(\displaystyle\int_0^{${c}} z^{${k}}dz = ${tex(Q(Math.pow(c, k + 1), k + 1))}\).`, R`Produto: \(${tex(r)}\).`],
        R`Calcule \(\displaystyle\iiint_D ${f}\,dV\), com \(D = [0,${a}]\times[0,${b}]\times[0,${c}]\).`);
    },
    function (rng) {
      var a = rand(rng, 1, 6), b = rand(rng, 1, 6), c = rand(rng, 1, 6), V = Q(a * b * c, 6);
      return num(V, [R`O plano \(\dfrac{x}{${a}} + \dfrac{y}{${b}} + \dfrac{z}{${c}} = 1\) corta os eixos em \(${a}\), \(${b}\) e \(${c}\).`, R`Tetraedro: \(V = \dfrac{1}{3}\cdot\underbrace{\dfrac{${a}\cdot ${b}}{2}}_{\text{base}}\cdot ${c} = \dfrac{${a * b * c}}{6} = ${tex(V)}\).`, R`Pela integral: \(\displaystyle\int_0^{${a}}\!\!\int_0^{${b}(1 - x/${a})}\!\!\int_0^{${c}(1 - x/${a} - y/${b})} dz\,dy\,dx\) dá o mesmo valor.`],
        R`Calcule o volume do tetraedro limitado pelos planos coordenados e por \(\dfrac{x}{${a}} + \dfrac{y}{${b}} + \dfrac{z}{${c}} = 1\).`);
    },
    function (rng) {
      var a = rand(rng, 1, 3), b = rand(rng, 1, 3), H = rand(rng, 1, 3);
      // ∫0^a ∫0^b ∫0^{x+y} dz dy dx = ∫∫ (x+y) = b a^2/2 + a b^2/2
      var V = add(Q(b * a * a, 2), Q(a * b * b, 2));
      return num(V, [R`\(V = \displaystyle\int_0^{${a}}\!\!\int_0^{${b}}\!\!\int_0^{x + y} dz\,dy\,dx = \int_0^{${a}}\!\!\int_0^{${b}} (x + y)\,dy\,dx\).`, R`Em \(y\): \(${b}x + ${tex(Q(b * b, 2))}\). Em \(x\): \(\dfrac{${b}\cdot ${a}^2}{2} + ${tex(Q(b * b, 2))}\cdot ${a} = ${tex(V)}\).`],
        R`Calcule o volume do sólido \(0 \le x \le ${a}\), \(0 \le y \le ${b}\), \(0 \le z \le x + y\).`);
    }
  ];

  G['campo-vetorial'] = [
    function (rng) {
      var a = rand(rng, -4, 4), b = rand(rng, -4, 4), c = rand(rng, -4, 4), d = rand(rng, -4, 4), what = pick(rng, ['div', 'rot']);
      var F = R`\vec F(x,y) = (${a}x ${sgnI(b)}y,\ ${c}x ${sgnI(d)}y)`;
      if (what === 'div') return num(qi(a + d), [R`\(\nabla\cdot\vec F = \dfrac{\partial P}{\partial x} + \dfrac{\partial Q}{\partial y}\), com \(P = ${a}x ${sgnI(b)}y\) e \(Q = ${c}x ${sgnI(d)}y\).`, R`\(= ${a} + (${d}) = ${a + d}\).`, a + d > 0 ? 'Positivo: o campo "espalha" (fonte).' : (a + d < 0 ? 'Negativo: o campo "converge" (sumidouro).' : 'Zero: não há fontes nem sumidouros.')], R`Calcule o divergente de \(${F}\).`);
      return num(qi(c - b), [R`No plano, \(\nabla\times\vec F = \left(\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}\right)\vec k\).`, R`\(\dfrac{\partial Q}{\partial x} = ${c}\) e \(\dfrac{\partial P}{\partial y} = ${b}\): componente \(${c} - (${b}) = ${c - b}\).`, c - b > 0 ? 'Positivo: giro anti-horário.' : (c - b < 0 ? 'Negativo: giro horário.' : 'Zero: campo irrotacional.')], R`Calcule a componente \(z\) do rotacional de \(${F}\).`);
    },
    function (rng) {
      var b = nz(rng, -3, 3), cons = rng() < 0.5, a = cons ? 2 * b : 2 * b + nz(rng, -2, 2);
      return Object.assign({ text: R`O campo \(\vec F = (${a}xy,\ ${b}x^2)\) é conservativo?`, steps: [R`Em domínio simplesmente conexo, \(\vec F = (P, Q)\) é conservativo se \(\dfrac{\partial Q}{\partial x} = \dfrac{\partial P}{\partial y}\).`, R`\(\dfrac{\partial Q}{\partial x} = ${2 * b}x\) e \(\dfrac{\partial P}{\partial y} = ${a}x\).`, cons ? R`São iguais: é conservativo, com potencial \(f = ${b}x^2y\).` : 'São diferentes: não é conservativo.'] }, mc(cons ? 'Sim' : 'Não', [cons ? 'Não' : 'Sim']));
    }
  ];

  G['campo-eletrico'] = [
    function (rng) {
      var a = rand(rng, 1, 4), b = rand(rng, 1, 4);
      return num(qi(4 * (a + b)), [R`A distância de cada carga ao ponto médio é \(d/2\).`, R`A carga \(+${a}Q\) empurra a carga de prova para a negativa: \(\dfrac{K\,${a}Q}{(d/2)^2} = ${4 * a}\dfrac{KQ}{d^2}\).`, R`A carga \(-${b}Q\) puxa no mesmo sentido: \(${4 * b}\dfrac{KQ}{d^2}\).`, R`Total: \(${4 * (a + b)}\dfrac{KQ}{d^2}\).`],
        R`Cargas \(+${a}Q\) e \(-${b}Q\) estão separadas por uma distância \(d\). Qual é o módulo do campo no ponto médio, em unidades de \(KQ/d^2\)?`);
    },
    function (rng) {
      var q1 = nz(rng, -4, 4), q2 = nz(rng, -4, 4), q3 = nz(rng, -4, 4);
      return num(qi(q1 + q2), [R`Lei de Gauss: o fluxo por uma superfície fechada é \(4\pi K\) vezes a carga interna.`, R`Só \(${q1}Q\) e \(${q2}Q\) estão dentro; a carga externa \(${q3}Q\) contribui com fluxo total zero.`, R`Fluxo \(= 4\pi K(${q1} ${sgnI(q2)})Q = ${q1 + q2}\cdot 4\pi KQ\).`],
        R`Uma esfera contém as cargas \(${q1}Q\) e \(${q2}Q\); a carga \(${q3}Q\) está fora. O fluxo do campo elétrico pela esfera é \(n\cdot 4\pi KQ\). Quanto vale \(n\)?`);
    }
  ];

  G['integral-linha'] = [
    function (rng) {
      var t = pick(rng, TRIPLES), a = t[0], b = t[1], L = t[2], c = rand(rng, 0, 3);
      var res = mul(Q(L), add(Q(a + b, 2), Q(c)));
      return num(res, [R`Parametrize: \(\vec r(t) = (${a}t,\ ${b}t)\), \(0 \le t \le 1\), com \(\|\vec r\,'(t)\| = \sqrt{${a * a} + ${b * b}} = ${L}\).`, R`\(\displaystyle\int_0^1 (${a}t + ${b}t + ${c})\cdot ${L}\,dt = ${L}\left(\frac{${a + b}}{2} + ${c}\right) = ${tex(res)}\).`],
        R`Calcule \(\displaystyle\int_C (x + y + ${c})\,ds\), sendo \(C\) o segmento de \((0,0)\) a \((${a},${b})\).`);
    },
    function (rng) {
      var R0 = rand(rng, 1, 5), f = pick(rng, ['c', 'x2']), c = rand(rng, 1, 5);
      if (f === 'c') return { text: R`Se \(C\) é a circunferência de raio \(${R0}\), quanto vale \(\displaystyle\int_C ${c}\,ds\)?`, num: String(2 * R0 * c) + '*pi', tex: (2 * R0 * c) + R`\pi`, steps: [R`Com \(f\) constante, a integral é \(${c}\) vezes o comprimento.`, R`\(${c}\cdot 2\pi\cdot ${R0} = ${2 * R0 * c}\pi\).`] };
      return { text: R`Calcule \(\displaystyle\int_C x^2\,ds\) na circunferência \(x^2 + y^2 = ${R0 * R0}\).`, num: String(R0 * R0 * R0) + '*pi', tex: (R0 * R0 * R0) + R`\pi`, steps: [R`\(\vec r(t) = (${R0}\cos t,\ ${R0}\sin t)\), \(ds = ${R0}\,dt\).`, R`\(\displaystyle\int_0^{2\pi} ${R0 * R0}\cos^2 t\cdot ${R0}\,dt = ${R0 * R0 * R0}\cdot\pi\), pois \(\displaystyle\int_0^{2\pi}\cos^2 t\,dt = \pi\).`] };
    }
  ];

  G['super-parametrica'] = [
    function (rng) {
      var R0 = rand(rng, 1, 6), H = rand(rng, 1, 6);
      return { text: R`Calcule a área de \(\vec S(u,v) = (${R0}\cos u,\ ${R0}\sin u,\ v)\), \(0 \le u \le 2\pi\), \(0 \le v \le ${H}\).`, num: String(2 * R0 * H) + '*pi', tex: (2 * R0 * H) + R`\pi`,
        steps: [R`\(\vec S_u = (-${R0}\sin u,\ ${R0}\cos u,\ 0)\), \(\vec S_v = (0,\ 0,\ 1)\).`, R`\(\vec S_u\times\vec S_v = (${R0}\cos u,\ ${R0}\sin u,\ 0)\), de módulo \(${R0}\).`, R`\(A = \displaystyle\int_0^{${H}}\!\!\int_0^{2\pi} ${R0}\,du\,dv = ${2 * R0 * H}\pi\).`] };
    },
    function (rng) {
      var ab = pick(rng, [[2, 2, 3], [4, 8, 9], [8, 4, 9], [2, -2, 3], [-4, 8, 9], [6, 2, 3 * Math.sqrt(41 / 9)]].slice(0, 5)), p = rand(rng, 1, 4), q = rand(rng, 1, 4), c = rand(rng, -3, 3);
      var a = ab[0], b = ab[1], k = ab[2];
      return num(qi(k * p * q), [R`Para \(z = f(x,y)\): \(dS = \sqrt{1 + f_x^2 + f_y^2}\,dA = \sqrt{1 + ${a * a} + ${b * b}}\,dA = ${k}\,dA\).`, R`\(A = ${k}\cdot\text{área}([0,${p}]\times[0,${q}]) = ${k}\cdot ${p * q} = ${k * p * q}\).`],
        R`Calcule a área da parte do plano \(z = ${a}x ${sgnI(b)}y ${sgnI(c)}\) sobre o retângulo \([0,${p}]\times[0,${q}]\).`);
    },
    function (rng) {
      var R0 = rand(rng, 1, 5), h = rand(rng, 1, R0);
      return { text: R`Qual é a área da calota da esfera de raio \(${R0}\) acima do plano \(z = ${R0 - h}\)?`, num: String(2 * R0 * h) + '*pi', tex: (2 * R0 * h) + R`\pi`,
        steps: [R`Em esféricas, \(dS = R^2\sin\theta\,d\theta\,d\varphi\) e a calota é \(0 \le \theta \le \theta_0\), com \(\cos\theta_0 = \dfrac{${R0 - h}}{${R0}}\).`, R`\(A = 2\pi R^2(1 - \cos\theta_0) = 2\pi\cdot ${R0 * R0}\cdot\dfrac{${h}}{${R0}} = ${2 * R0 * h}\pi\).`, R`Ou seja, \(A = 2\pi R h\), com altura da calota \(h = ${h}\).`] };
    }
  ];

  G['fluxo'] = [
    function (rng) {
      var Fm = rand(rng, 1, 6), A = rand(rng, 1, 6), ang = pick(rng, [[0, '1', 1], [60, R`\tfrac{1}{2}`, 0.5], [90, '0', 0], [120, R`-\tfrac{1}{2}`, -0.5], [180, '-1', -1]]);
      var r = Q(Fm * A * ang[2] * 2, 2);
      return num(r, [R`\(\Phi = |\vec F|\,A\cos\theta\), com \(\theta\) entre o campo e a normal.`, R`\(\Phi = ${Fm}\cdot ${A}\cdot\cos ${ang[0]}^\circ = ${Fm * A}\cdot ${ang[1]} = ${tex(r)}\).`, r.n < 0 ? 'Negativo: o campo atravessa no sentido oposto ao da normal.' : (r.n === 0 ? 'Zero: o campo é paralelo à superfície.' : '')].filter(Boolean),
        R`Um campo uniforme com \(|\vec F| = ${Fm}\) atravessa uma placa plana de área \(${A}\). O ângulo entre \(\vec F\) e a normal é \(${ang[0]}^\circ\). Qual é o fluxo?`);
    },
    function (rng) {
      var a = rand(rng, -4, 4), b = rand(rng, -4, 4), c = rand(rng, -4, 4), p = rand(rng, 1, 4), q = rand(rng, 1, 4), axis = pick(rng, ['z', 'x', 'y']);
      var comp = { x: a, y: b, z: c }[axis], other = { z: ['x', 'y'], x: ['y', 'z'], y: ['x', 'z'] }[axis];
      return num(qi(comp * p * q), [R`No plano \(${axis} = 1\) com normal \(\vec e_${axis}\), só a componente \(${axis}\) do campo atravessa: \(\vec F\cdot\vec e_${axis} = ${comp}\).`, R`Campo constante: \(\Phi = ${comp}\cdot\text{área} = ${comp}\cdot ${p * q} = ${comp * p * q}\).`],
        R`Calcule o fluxo de \(\vec F = (${a},\,${b},\,${c})\) pelo retângulo \(0 \le ${other[0]} \le ${p}\), \(0 \le ${other[1]} \le ${q}\) no plano \(${axis} = 1\), com normal no sentido positivo de \(${axis}\).`);
    }
  ];

  G['fluxo-parametrico'] = [
    function (rng) {
      var R0 = rand(rng, 1, 9);
      return { text: R`Calcule o fluxo de \(\vec F = (x,\,y,\,z)\) pela esfera de raio \(${R0}\) centrada na origem, com normal para fora.`, num: String(4 * Math.pow(R0, 3)) + '*pi', tex: (4 * Math.pow(R0, 3)) + R`\pi`,
        steps: [R`Na esfera, \(\hat n = \dfrac{(x,y,z)}{${R0}}\), logo \(\vec F\cdot\hat n = \dfrac{x^2 + y^2 + z^2}{${R0}} = ${R0}\).`, R`\(\Phi = ${R0}\cdot 4\pi\cdot ${R0}^2 = ${4 * Math.pow(R0, 3)}\pi\).`, R`Pelo Teorema da Divergência: \(\nabla\cdot\vec F = 3\) e \(3\cdot\tfrac{4}{3}\pi\cdot ${R0}^3\) dá o mesmo.`] };
    },
    function (rng) {
      var a = rand(rng, 1, 4), b = rand(rng, 0, 4), R0 = rand(rng, 1, 3), H = rand(rng, 1, 4), v = (a + b) * R0 * R0 * H;
      return { text: R`Calcule o fluxo de \(\vec F = (${a}x,\ ${b}y,\ 0)\) pela superfície lateral do cilindro \(x^2 + y^2 = ${R0 * R0}\), \(0 \le z \le ${H}\), com normal para fora.`, num: String(v) + '*pi', tex: v + R`\pi`,
        steps: [R`Parametrize \(\vec S(\theta,z) = (${R0}\cos\theta,\ ${R0}\sin\theta,\ z)\); a normal para fora é \(\vec N = (${R0}\cos\theta,\ ${R0}\sin\theta,\ 0)\).`, R`\(\vec F\cdot\vec N = ${a * R0 * R0}\cos^2\theta + ${b * R0 * R0}\sin^2\theta\).`, R`\(\displaystyle\int_0^{${H}}\!\!\int_0^{2\pi} (${a * R0 * R0}\cos^2\theta + ${b * R0 * R0}\sin^2\theta)\,d\theta\,dz = ${H}\cdot(${a * R0 * R0} + ${b * R0 * R0})\pi = ${v}\pi\).`] };
    },
    function (rng) {
      var c = nz(rng, -4, 4), R0 = rand(rng, 1, 4), g = pick(rng, [R`x^2 + y^2`, R`\sqrt{x^2 + y^2}`, R`5 - x^2 - y^2`]);
      return { text: R`Calcule o fluxo de \(\vec F = (0,\,0,\,${c})\) pela superfície \(z = ${g}\) sobre o disco \(x^2 + y^2 \le ${R0 * R0}\), com normal para cima.`, num: String(c * R0 * R0) + '*pi', tex: (c * R0 * R0) + R`\pi`,
        steps: [R`Para \(z = g(x,y)\) com normal para cima, \(\vec N = (-g_x,\ -g_y,\ 1)\) e \(\vec F\cdot\vec N = ${c}\).`, R`Então \(\Phi = \displaystyle\iint_D ${c}\,dA = ${c}\cdot\pi\cdot ${R0}^2 = ${c * R0 * R0}\pi\): a forma da superfície não importa, só a sua projeção.`] };
    }
  ];

  G['stokes'] = [
    function (rng) {
      var a = rand(rng, 1, 4), b = rand(rng, 0, 4), R0 = rand(rng, 1, 3), v = (a + b) * R0 * R0;
      return { text: R`Calcule a circulação de \(\vec F = (-${a}y,\ ${b}x,\ 0)\) na circunferência \(x^2 + y^2 = ${R0 * R0}\), \(z = 0\), no sentido anti-horário.`, num: String(v) + '*pi', tex: v + R`\pi`,
        steps: [R`\(\nabla\times\vec F = \left(0,\ 0,\ \dfrac{\partial(${b}x)}{\partial x} - \dfrac{\partial(-${a}y)}{\partial y}\right) = (0,\ 0,\ ${a + b})\).`, R`Por Stokes, usando o disco com normal \(\vec k\): \(\displaystyle\oint_C \vec F\cdot d\vec r = \iint_D ${a + b}\,dA = ${a + b}\cdot\pi\cdot ${R0}^2 = ${v}\pi\).`, R`Conferindo direto: \(\vec r = (${R0}\cos t,\ ${R0}\sin t)\) dá \(\displaystyle\int_0^{2\pi} (${a * R0 * R0}\sin^2 t + ${b * R0 * R0}\cos^2 t)\,dt = ${v}\pi\).`] };
    },
    function (rng) {
      var a = nz(rng, -3, 3), b = nz(rng, -3, 3), c = nz(rng, -3, 3);
      return num(Q(0), [R`\(\vec F = \nabla f\) com \(f = ${a}x^2y ${sgnI(b)}yz^2 ${sgnI(c)}xz\): todo gradiente de função \(C^2\) tem rotacional nulo.`, R`Por Stokes, a circulação em qualquer curva fechada é o fluxo de \(\nabla\times\vec F = \vec 0\): vale 0.`],
        R`Calcule a circulação de \(\vec F = \nabla\left(${a}x^2y ${sgnI(b)}yz^2 ${sgnI(c)}xz\right)\) ao longo de uma curva fechada qualquer.`);
    },
    function (rng) {
      var a = rand(rng, 1, 3), b = rand(rng, 1, 3), c = nz(rng, -3, 3), R0 = rand(rng, 1, 3), v = (a + b) * R0 * R0;
      return { text: R`Calcule o fluxo do rotacional de \(\vec F = (-${a}y,\ ${b}x,\ ${c}z)\) pela semiesfera \(x^2 + y^2 + z^2 = ${R0 * R0}\), \(z \ge 0\), com normal para fora.`, num: String(v) + '*pi', tex: v + R`\pi`,
        steps: [R`Por Stokes, o fluxo do rotacional é a circulação na borda: a circunferência \(x^2 + y^2 = ${R0 * R0}\), \(z = 0\), no sentido anti-horário (compatível com a normal para fora).`, R`Ou troque a semiesfera pelo disco com a mesma borda: \(\nabla\times\vec F = (0,\ 0,\ ${a + b})\) e \(\displaystyle\iint_{\text{disco}} ${a + b}\,dA = ${a + b}\cdot\pi\cdot ${R0 * R0} = ${v}\pi\).`, R`A parcela \(${c}z\) não contribui: seu rotacional é zero.`] };
    }
  ];

  G['conchas-raup'] = [
    function (rng) {
      var W = rand(rng, 2, 4), n = rand(rng, 2, 5);
      return num(qi(Math.pow(W, n)), [R`No modelo, a curva geradora é ampliada por \(W^{\theta/(2\pi)}\).`, R`${n} voltas correspondem a \(\theta = ${2 * n}\pi\): fator \(${W}^{${n}} = ${Math.pow(W, n)}\).`],
        R`Com \(W = ${W}\), por qual fator a curva geradora é ampliada depois de ${n} voltas completas?`);
    }
  ];

  window.AULA_QUIZ_GENERATORS = G;
  window.AULA_QUIZ_GEN_UTILS = { Q: Q, tex: tex, val: val };
})();
