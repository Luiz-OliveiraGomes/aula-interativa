/* Aula Interativa: "✦ Arte do Aula Assistente" no painel do professor (docs/assistente-capa.md, caminho A).
   O Nemotron lê o PDF inteiro e devolve um projeto de capa em JSON (já validado no servidor, professor/sugerir.php).
   Aqui o navegador desenha a capa num canvas de 1280×800, no estilo do site. Os textos do modelo só viram
   texto desenhado no canvas, nunca HTML. */

export const LARGURA = 1280;
export const ALTURA = 800;
export const LIMITE_TEXTO = 24000; // o mesmo PROF_ARTE_TEXTO do servidor
export const MOTIVOS = ['grafico', 'integral', 'superficie', 'curvas_nivel', 'vetores', 'espiral', 'ondas', 'matriz', 'pontos'];

/**
 * Amostra do PDF inteiro para o modelo: cada página entra com o seu começo, marcada com [p. N].
 * Quando o texto todo cabe no limite, vai inteiro; senão, cada página recebe uma fatia igual,
 * e a sobra das páginas curtas é repartida entre as longas.
 * paginas: [{ numero, texto }].
 */
export function amostraDoPdf(paginas, limite = LIMITE_TEXTO) {
  const limpas = paginas
    .map(p => ({ numero: p.numero, texto: String(p.texto || '').replace(/\s+/g, ' ').trim() }))
    .filter(p => p.texto);
  if (!limpas.length) return '';
  const marca = p => `[p. ${p.numero}] `;
  const fixo = limpas.reduce((s, p) => s + marca(p).length + 1, 0);
  let resta = Math.max(0, limite - fixo);
  const fatia = new Map();
  // Repartição justa: páginas menores que a fatia ficam inteiras; o resto divide o que sobrou.
  let pendentes = [...limpas].sort((a, b) => a.texto.length - b.texto.length);
  while (pendentes.length) {
    const cota = Math.floor(resta / pendentes.length);
    const p = pendentes[0];
    if (p.texto.length <= cota) { fatia.set(p, p.texto.length); resta -= p.texto.length; pendentes.shift(); continue; }
    for (const q of pendentes) fatia.set(q, cota);
    break;
  }
  const texto = limpas.map(p => marca(p) + p.texto.slice(0, fatia.get(p))).join('\n');
  return texto.slice(0, limite);
}

/** Lê o texto de todas as páginas (até 300, espalhadas pelo PDF quando ele é maior). */
export async function textoParaArte(pdf, limite = LIMITE_TEXTO) {
  const total = pdf.numPages;
  const maximo = 300;
  const numeros = total <= maximo ? Array.from({ length: total }, (_, i) => i + 1)
    : [...new Set(Array.from({ length: maximo }, (_, i) => 1 + Math.round(i * (total - 1) / (maximo - 1))))];
  const paginas = [];
  for (const numero of numeros) {
    const conteudo = await (await pdf.getPage(numero)).getTextContent();
    paginas.push({ numero, texto: conteudo.items.map(it => it.str).join(' ') });
  }
  return { texto: amostraDoPdf(paginas, limite), paginas: total };
}

/* ---------- Cores ---------- */

function rgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function hex([r, g, b]) {
  return '#' + [r, g, b].map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
}
export function luminancia(cor) {
  const [r, g, b] = rgb(cor).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
/** Escurece a cor até o texto branco e o desenho dourado terem bom contraste (texto branco: WCAG ≥ 4,5:1 ⇔ luminância ≤ 0,183). */
export function corParaFundo(cor) {
  if (!/^#[0-9a-f]{6}$/i.test(cor || '')) return '#2a0f3d';
  let c = rgb(cor);
  for (let i = 0; i < 30 && luminancia(hex(c)) > 0.09; i++) c = c.map(v => v * 0.85);
  return hex(c);
}

/** Degradê a partir da cor escolhida pelo professor: do tom mais escuro ao tom da cor, ambos legíveis com texto branco. */
export function coresDaCor(cor) {
  const base = corParaFundo(/^#[0-9a-f]{6}$/i.test(cor || '') ? cor : '#8117cb');
  return [hex(rgb(base).map(v => v * 0.42)), base];
}

/* ---------- Texto ---------- */

/** Quebra em linhas de até `largura` px; a última leva "…" se o texto não couber em `maxLinhas`. */
function quebrar(g, texto, largura, maxLinhas) {
  const palavras = String(texto || '').split(/\s+/).filter(Boolean);
  const linhas = [];
  let linha = '';
  for (const p of palavras) {
    const teste = linha ? linha + ' ' + p : p;
    if (g.measureText(teste).width > largura && linha) { linhas.push(linha); linha = p; } else linha = teste;
  }
  if (linha) linhas.push(linha);
  if (linhas.length > maxLinhas) {
    const cortadas = linhas.slice(0, maxLinhas);
    let ultima = cortadas[maxLinhas - 1];
    while (ultima && g.measureText(ultima + '…').width > largura) ultima = ultima.slice(0, -1);
    cortadas[maxLinhas - 1] = ultima.replace(/\s+\S*$/, '') + '…';
    return cortadas;
  }
  return linhas;
}

function retanguloRedondo(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

/* ---------- Motivos (desenhos de fundo) ---------- */

/** Números pseudoaleatórios estáveis para o mesmo título: a mesma arte sai igual ao redesenhar. */
function sorteio(semente) {
  let h = 2166136261;
  for (const ch of semente) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; };
}

function seta(g, x1, y1, x2, y2, ponta) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  g.beginPath();
  g.moveTo(x2, y2);
  g.lineTo(x2 - ponta * Math.cos(a - 0.45), y2 - ponta * Math.sin(a - 0.45));
  g.lineTo(x2 - ponta * Math.cos(a + 0.45), y2 - ponta * Math.sin(a + 0.45));
  g.closePath(); g.fill();
}

function eixos(g, x, y, w, h) {
  g.save();
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.fillStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2;
  seta(g, x, y + h * 0.78, x + w, y + h * 0.78, 14);
  seta(g, x + w * 0.12, y + h, x + w * 0.12, y, 14);
  g.restore();
}

const DESENHOS = {
  grafico(g, r, x, y, w, h) {
    eixos(g, x, y, w, h);
    const a = 1 + r() * 2, b = r() * Math.PI;
    const f = t => Math.sin(a * t + b) * 0.55 + Math.sin(2.3 * t) * 0.25;
    const px = t => x + w * 0.12 + t * w * 0.85, py = v => y + h * 0.45 - v * h * 0.3;
    g.lineWidth = 5; g.strokeStyle = 'rgba(255,255,255,.75)';
    g.beginPath();
    for (let i = 0; i <= 200; i++) { const t = i / 200; const v = f(t * 4); i ? g.lineTo(px(t), py(v)) : g.moveTo(px(t), py(v)); }
    g.stroke();
    // Reta tangente num ponto da curva.
    const t0 = 0.55, d = (f(t0 * 4 + 0.01) - f(t0 * 4 - 0.01)) / 0.02 * 4;
    const x0 = px(t0), y0 = py(f(t0 * 4)), incl = -d * h * 0.3 / (w * 0.85);
    g.lineWidth = 3; g.strokeStyle = 'rgba(255,214,120,.8)';
    g.beginPath(); g.moveTo(x0 - 120, y0 - incl * 120); g.lineTo(x0 + 120, y0 + incl * 120); g.stroke();
    g.fillStyle = '#ffd678'; g.beginPath(); g.arc(x0, y0, 10, 0, 7); g.fill();
  },
  integral(g, r, x, y, w, h) {
    eixos(g, x, y, w, h);
    const base = y + h * 0.78, x0 = x + w * 0.12, largura = w * 0.82;
    const c = 0.6 + r() * 0.8;
    const f = t => 0.25 + 0.35 * Math.sin(c * t * 3 + 0.6) ** 2 + 0.25 * t;
    const n = 12;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n, v = f(t);
      g.fillStyle = `rgba(255,255,255,${0.1 + 0.12 * (i % 2)})`;
      g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 1.5;
      const rx = x0 + (i / n) * largura, rw = largura / n, rh = v * h * 0.62;
      g.fillRect(rx, base - rh, rw, rh); g.strokeRect(rx, base - rh, rw, rh);
    }
    g.lineWidth = 5; g.strokeStyle = 'rgba(255,214,120,.9)';
    g.beginPath();
    for (let i = 0; i <= 200; i++) { const t = i / 200, px = x0 + t * largura, py = base - f(t) * h * 0.62; i ? g.lineTo(px, py) : g.moveTo(px, py); }
    g.stroke();
  },
  superficie(g, r, x, y, w, h) {
    const n = 26, k = 1.2 + r() * 1.4, sela = r() < 0.4;
    const z = (u, v) => sela ? 0.55 * (u * u - v * v) : Math.cos(k * Math.hypot(u, v) * 2.4) * Math.exp(-0.35 * (u * u + v * v)) * 0.9;
    const proj = (u, v) => {
      const zz = z(u, v);
      return [x + w * 0.5 + (u - v) * w * 0.27, y + h * 0.55 + (u + v) * h * 0.15 - zz * h * 0.28];
    };
    g.lineWidth = 1.6;
    for (let dir = 0; dir < 2; dir++) {
      for (let i = 0; i <= n; i++) {
        const s = -1.6 + (3.2 * i) / n;
        g.strokeStyle = `rgba(255,255,255,${0.18 + 0.4 * (i / n)})`;
        g.beginPath();
        for (let j = 0; j <= n * 2; j++) {
          const t = -1.6 + (3.2 * j) / (n * 2);
          const [px, py] = dir ? proj(s, t) : proj(t, s);
          j ? g.lineTo(px, py) : g.moveTo(px, py);
        }
        g.stroke();
      }
    }
  },
  curvas_nivel(g, r, x, y, w, h) {
    const cx = x + w * 0.52, cy = y + h * 0.5, a = 0.25 + r() * 0.3;
    for (let k = 1; k <= 11; k++) {
      g.strokeStyle = `rgba(255,255,255,${0.15 + 0.05 * (11 - k)})`; g.lineWidth = k === 4 ? 4 : 2;
      g.beginPath();
      for (let i = 0; i <= 160; i++) {
        const t = (i / 160) * Math.PI * 2;
        const raio = k * 30 * (1 + a * Math.sin(3 * t + k * 0.35) * 0.35);
        const px = cx + raio * Math.cos(t) * 1.35, py = cy + raio * Math.sin(t);
        i ? g.lineTo(px, py) : g.moveTo(px, py);
      }
      g.closePath(); g.stroke();
    }
    g.strokeStyle = '#ffd678'; g.fillStyle = '#ffd678'; g.lineWidth = 4;
    seta(g, cx + 120 * 1.35, cy - 40, cx + 200 * 1.35, cy - 110, 18); // gradiente
  },
  vetores(g, r, x, y, w, h) {
    const cx = x + w * 0.5, cy = y + h * 0.5, giro = r() < 0.5;
    const passo = 62;
    for (let px = x + 30; px < x + w; px += passo) {
      for (let py = y + 30; py < y + h; py += passo) {
        const dx = (px - cx) / 200, dy = (py - cy) / 200;
        let vx = giro ? -dy : Math.sin(dy * 2.2), vy = giro ? dx : Math.cos(dx * 2.2);
        const m = Math.hypot(vx, vy) || 1;
        const comp = 18 + 14 * Math.min(1, m);
        vx /= m; vy /= m;
        const alfa = 0.3 + 0.45 * Math.min(1, m);
        g.strokeStyle = `rgba(255,255,255,${alfa})`; g.fillStyle = `rgba(255,255,255,${alfa})`; g.lineWidth = 2.5;
        seta(g, px - vx * comp, py - vy * comp, px + vx * comp, py + vy * comp, 9);
      }
    }
  },
  espiral(g, r, x, y, w, h) {
    const cx = x + w * 0.5, cy = y + h * 0.52, voltas = 4 + Math.floor(r() * 3);
    g.lineWidth = 4;
    g.beginPath();
    for (let i = 0; i <= 900; i++) {
      const t = (i / 900) * voltas * Math.PI * 2;
      const raio = 34 + i * 0.29;
      const px = cx + raio * Math.cos(t) * 1.1, py = cy + raio * Math.sin(t) * 0.45 - (i - 450) * 0.42;
      i ? g.lineTo(px, py) : g.moveTo(px, py);
    }
    const grad = g.createLinearGradient(cx, y + h, cx, y);
    grad.addColorStop(0, 'rgba(255,255,255,.25)'); grad.addColorStop(1, 'rgba(255,214,120,.9)');
    g.strokeStyle = grad; g.stroke();
  },
  ondas(g, r, x, y, w, h) {
    const f1 = 2 + Math.floor(r() * 2), f2 = f1 * 2 + 1;
    const ondas = [
      [t => Math.sin(f1 * t), 0.3, 'rgba(255,255,255,.35)', 2.5],
      [t => Math.sin(f2 * t) / 2, 0.5, 'rgba(255,255,255,.35)', 2.5],
      [t => Math.sin(f1 * t) + Math.sin(f2 * t) / 2 + Math.sin((f2 + 2) * t) / 3, 0.72, 'rgba(255,214,120,.9)', 5],
    ];
    for (const [f, nivel, cor, linha] of ondas) {
      g.strokeStyle = cor; g.lineWidth = linha;
      g.beginPath();
      for (let i = 0; i <= 300; i++) {
        const t = (i / 300) * Math.PI * 2, px = x + (i / 300) * w, py = y + h * nivel - f(t) * h * 0.11;
        i ? g.lineTo(px, py) : g.moveTo(px, py);
      }
      g.stroke();
    }
  },
  matriz(g, r, x, y, w, h) {
    const lin = 4, col = 4, cw = 96, ch = 86;
    const x0 = x + w * 0.5 - (col * cw) / 2, y0 = y + h * 0.5 - (lin * ch) / 2;
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 5;
    for (const lado of [-1, 1]) {
      const bx = lado < 0 ? x0 - 20 : x0 + col * cw + 20;
      const ponta = bx - lado * 24; // as pontas do colchete apontam para dentro
      g.beginPath(); g.moveTo(ponta, y0 - 20); g.lineTo(bx, y0 - 20); g.lineTo(bx, y0 + lin * ch + 4); g.lineTo(ponta, y0 + lin * ch + 4); g.stroke();
    }
    g.font = '600 40px "DM Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i < lin; i++) {
      for (let j = 0; j < col; j++) {
        const diag = i === j;
        g.fillStyle = diag ? '#ffd678' : 'rgba(255,255,255,.55)';
        const v = diag ? ['λ₁', 'λ₂', 'λ₃', 'λ₄'][i] : String(Math.floor(r() * 9) - (r() < 0.3 ? 4 : 0));
        g.fillText(v, x0 + j * cw + cw / 2, y0 + i * ch + ch / 2 - 8);
      }
    }
    g.textAlign = 'start'; g.textBaseline = 'alphabetic';
  },
  pontos(g, r, x, y, w, h) {
    eixos(g, x, y, w, h);
    const limite = y + h * 0.4, x0 = x + w * 0.12, largura = w * 0.85;
    g.setLineDash([10, 10]); g.strokeStyle = 'rgba(255,214,120,.8)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(x0, limite); g.lineTo(x0 + largura, limite); g.stroke(); g.setLineDash([]);
    const alterna = r() < 0.5;
    for (let n = 1; n <= 26; n++) {
      const v = (alterna ? (n % 2 ? 1 : -1) : 1) / n;
      const px = x0 + (n / 27) * largura, py = limite + v * h * 0.32;
      g.fillStyle = `rgba(255,255,255,${0.4 + 0.5 * (n / 26)})`;
      g.beginPath(); g.arc(px, py, 9 - n * 0.18, 0, 7); g.fill();
    }
  },
};

/* ---------- Capa ---------- */

/**
 * Desenha a capa a partir do projeto do modelo e devolve um data URL JPEG.
 * arte: { titulo_curto, subtitulo, formula, motivo, palavras: [] }; cor: a cor escolhida pelo professor (#rrggbb).
 */
export async function desenharArte(arte, cor) {
  if (document.fonts?.load) {
    await Promise.all(['600 80px "Bricolage Grotesque"', '400 32px "DM Sans"', '600 24px "DM Sans"']
      .map(f => document.fonts.load(f).catch(() => null)));
  }
  const c = document.createElement('canvas');
  c.width = LARGURA; c.height = ALTURA;
  const g = c.getContext('2d');
  const [fundo0, fundo1] = coresDaCor(cor);

  // Fundo: degradê das duas cores e um brilho suave no canto.
  const grad = g.createLinearGradient(0, 0, LARGURA, ALTURA);
  grad.addColorStop(0, fundo0); grad.addColorStop(1, fundo1);
  g.fillStyle = grad; g.fillRect(0, 0, LARGURA, ALTURA);
  const brilho = g.createRadialGradient(1040, 140, 20, 1040, 140, 620);
  brilho.addColorStop(0, 'rgba(255,255,255,.16)'); brilho.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = brilho; g.fillRect(0, 0, LARGURA, ALTURA);

  // Motivo no lado direito.
  const r = sorteio((arte.titulo_curto || '') + (arte.motivo || ''));
  g.save();
  (DESENHOS[arte.motivo] || DESENHOS.grafico)(g, r, 560, 60, 680, 680);
  g.restore();

  // Véu à esquerda, para o texto ficar legível sobre o desenho.
  const veu = g.createLinearGradient(0, 0, 820, 0);
  veu.addColorStop(0, fundo0 + 'f2'); veu.addColorStop(0.6, fundo0 + 'b3'); veu.addColorStop(1, fundo0 + '00');
  g.fillStyle = veu; g.fillRect(0, 0, 820, ALTURA);

  const margem = 80, largura = 700;
  g.fillStyle = 'rgba(255,255,255,.78)';
  g.font = '600 22px "DM Sans", sans-serif';
  if ('letterSpacing' in g) g.letterSpacing = '4px';
  g.fillText('AULA INTERATIVA', margem, 110);
  if ('letterSpacing' in g) g.letterSpacing = '0px';

  // Título: diminui a fonte até caber em 3 linhas.
  let tamanho = 84, linhas;
  for (; tamanho >= 52; tamanho -= 4) {
    g.font = `700 ${tamanho}px "Bricolage Grotesque", "DM Sans", sans-serif`;
    linhas = quebrar(g, arte.titulo_curto, largura, 3);
    if (linhas.length <= 3 && !linhas.some(l => l.endsWith('…'))) break;
  }
  g.font = `700 ${Math.max(tamanho, 52)}px "Bricolage Grotesque", "DM Sans", sans-serif`;
  linhas = quebrar(g, arte.titulo_curto, largura, 3);
  let yTexto = 150 + tamanho;
  g.fillStyle = '#fff';
  for (const l of linhas) { g.fillText(l, margem, yTexto); yTexto += tamanho * 1.08; }

  if (arte.subtitulo) {
    g.font = '400 32px "DM Sans", sans-serif';
    g.fillStyle = 'rgba(255,255,255,.86)';
    yTexto += 14;
    for (const l of quebrar(g, arte.subtitulo, largura, 2)) { g.fillText(l, margem, yTexto); yTexto += 42; }
  }

  if (arte.formula) {
    let fonte = 44;
    g.font = `${fonte}px "Cambria Math", "STIX Two Math", "Latin Modern Math", "Times New Roman", serif`;
    while (g.measureText(arte.formula).width > largura - 56 && fonte > 24) {
      fonte -= 2;
      g.font = `${fonte}px "Cambria Math", "STIX Two Math", "Latin Modern Math", "Times New Roman", serif`;
    }
    const caixaW = Math.min(largura, g.measureText(arte.formula).width + 56), caixaH = fonte + 44;
    const caixaY = Math.min(yTexto + 22, 640 - caixaH);
    retanguloRedondo(g, margem, caixaY, caixaW, caixaH, 18);
    g.fillStyle = 'rgba(255,255,255,.12)'; g.fill();
    g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 2; g.stroke();
    g.fillStyle = '#fff';
    g.fillText(arte.formula, margem + 28, caixaY + caixaH / 2 + fonte * 0.35);
  }

  // Palavras-chave em etiquetas no rodapé.
  let xEtiqueta = margem;
  g.font = '600 24px "DM Sans", sans-serif';
  for (const p of (arte.palavras || []).slice(0, 3)) {
    const lw = g.measureText(p).width + 36;
    if (xEtiqueta + lw > margem + largura) break;
    retanguloRedondo(g, xEtiqueta, 690, lw, 46, 23);
    g.fillStyle = 'rgba(255,255,255,.16)'; g.fill();
    g.fillStyle = 'rgba(255,255,255,.92)';
    g.fillText(p, xEtiqueta + 18, 721);
    xEtiqueta += lw + 12;
  }

  return c.toDataURL('image/jpeg', 0.88);
}
