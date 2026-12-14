#!/usr/bin/env python3
"""Gera css/tema-escuro.css a partir das folhas de estilo do site.

Cada regra que define cores ganha uma cópia prefixada com html[data-tema="escuro"]:
fundos claros escurecem, textos escuros clareiam e bordas claras escurecem,
preservando o matiz (roxos continuam roxos). Fundos já escuros (cabeçalho,
botões roxos) e textos já claros ficam como estão. As áreas de gráfico
(canvas, JSXGraph, GeoGebra) não são alteradas, para manter as construções
exatamente como no modo claro.

Uso: python3 tools/gerar-tema-escuro.py   (rode de novo sempre que mudar um CSS)
"""
import colorsys, os, re, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FOLHAS = ['layout.css', 'estilo.css', 'template.css', 'local.css', 'home.css', 'activity.css', 'learning.css',
          'coordinate-controls.css', 'multiple-integrals.css', 'responsive-graphs.css', 'activity-extras.css',
          'aula-atividade.css', 'quiz.css', 'materiais.css', 'listas.css', 'assistant-experimental.css']
P = 'html[data-tema="escuro"]'
# Contêineres de gráfico: não mexer (as construções desenham sobre fundo claro).
# Contêineres de gráfico e molduras de imagem: mantêm o fundo claro original (imagens e
# construções transparentes foram desenhadas para fundo claro).
GRAFICO = re.compile(r'jxg|canvas|ggb|geogebra|applet|webgl|three|euclidian|act-plot-area|image|img|thumb|figure|figura|hero-art|picture|miniatura', re.I)
# Cabeçalho e rodapé já são escuros (roxo) nos dois modos.
FIXOS = re.compile(r'home-header|header-inner|menu-toggle|home-brand|brand-orbit|home-footer|footer-credit|tema-toggle', re.I)
NOMES = {'white': (255, 255, 255, 1), 'black': (0, 0, 0, 1), 'whitesmoke': (245, 245, 245, 1),
         'snow': (255, 250, 250, 1), 'ghostwhite': (248, 248, 255, 1)}
COR = re.compile(r'#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)|\b(?:white|black|whitesmoke|snow|ghostwhite)\b')


def ler(c):
    c = c.strip()
    if c.startswith('#'):
        h = c[1:]
        if len(h) in (3, 4):
            h = ''.join(x * 2 for x in h)
        if len(h) not in (6, 8):
            return None
        a = int(h[6:8], 16) / 255 if len(h) == 8 else 1
        return int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a
    if c.lower() in NOMES:
        return NOMES[c.lower()]
    m = re.match(r'(rgba?|hsla?)\(([^)]*)\)', c)
    if not m:
        return None
    partes = [x for x in re.split(r'[\s,/]+', m.group(2).strip()) if x]
    try:
        if m.group(1).startswith('rgb'):
            v = [float(x[:-1]) * 2.55 if x.endswith('%') else float(x) for x in partes[:3]]
            a = partes[3] if len(partes) > 3 else '1'
            a = float(a[:-1]) / 100 if a.endswith('%') else float(a)
            return v[0], v[1], v[2], a
        h = float(partes[0].replace('deg', '')) / 360
        s = float(partes[1].rstrip('%')) / 100
        l = float(partes[2].rstrip('%')) / 100
        a = partes[3] if len(partes) > 3 else '1'
        a = float(a[:-1]) / 100 if a.endswith('%') else float(a)
        r, g, b = colorsys.hls_to_rgb(h, l, s)
        return r * 255, g * 255, b * 255, a
    except (ValueError, IndexError):
        return None


def escrever(r, g, b, a):
    r, g, b = (max(0, min(255, round(x))) for x in (r, g, b))
    if a >= 0.999:
        return '#%02x%02x%02x' % (r, g, b)
    return 'rgba(%d, %d, %d, %s)' % (r, g, b, ('%.3f' % a).rstrip('0').rstrip('.'))


def mapear(c, papel):
    """Devolve a cor do tema escuro ou None se ela já serve."""
    v = ler(c)
    if v is None:
        return None
    r, g, b, a = v
    if a < 0.6:
        return None  # véus translúcidos funcionam nos dois modos
    h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
    if papel == 'auto':
        papel = 'fundo' if l >= 0.75 else ('texto' if l < 0.3 else None)
        if papel is None:
            return None
    if papel == 'texto':
        if l >= 0.55:
            return None
        l2 = max(0.66, 1 - l * 0.85)
        s2 = min(s, 0.45)
    elif papel == 'fundo':
        if l < 0.6:
            return None
        l2 = 0.09 + (1 - l) * 0.55
        s2 = s * 0.55
        if s * (1 - abs(2 * l - 1)) < 0.09:  # quase branco: vira o roxo-escuro da identidade
            h, s2 = 280 / 360, 0.2
    else:  # borda
        if l >= 0.6:
            l2, s2 = 0.2 + (1 - l) * 0.5, s * 0.5
            if s * (1 - abs(2 * l - 1)) < 0.09:
                h, s2 = 280 / 360, 0.15
        elif l < 0.3:
            l2, s2 = 0.42, s * 0.7
        else:
            return None
    r2, g2, b2 = colorsys.hls_to_rgb(h, l2, s2)
    return escrever(r2 * 255, g2 * 255, b2 * 255, a)


def papel_da_prop(prop):
    p = prop.lower()
    if p.startswith('--'):
        if re.search(r'ink|text|muted|fg|cor-texto', p):
            return 'texto'
        if re.search(r'line|border|borda', p):
            return 'borda'
        if re.search(r'bg|fundo|surface|paper|card', p):
            return 'fundo'
        return 'auto'
    if p in ('color', '-webkit-text-fill-color', 'caret-color', 'text-decoration-color', 'fill', 'column-rule-color'):
        return 'texto'
    if p.startswith('background'):
        return 'fundo'
    if p.startswith('border') or p.startswith('outline') or p == 'stroke':
        return 'borda'
    return None  # sombras e o resto ficam iguais


def converter_valor(valor, papel):
    mudou = [False]

    def troca(m):
        novo = mapear(m.group(0), papel)
        if novo is None:
            return m.group(0)
        mudou[0] = True
        return novo
    if re.search(r'url\(', valor):
        return None
    novo = COR.sub(troca, valor)
    return novo if mudou[0] else None


def prefixar(sel):
    out = []
    for s in sel.split(','):
        s = s.strip()
        if not s:
            continue
        if re.match(r'^(:root|html)\b', s):
            out.append(re.sub(r'^(:root|html)', P, s, count=1))
        else:
            out.append(P + ' ' + s)
    return ',\n'.join(out)


def blocos(css):
    """Itera (cabeçalho, corpo) de nível superior respeitando chaves aninhadas."""
    i, n = 0, len(css)
    while i < n:
        j = css.find('{', i)
        if j < 0:
            return
        cab = css[i:j].strip()
        prof, k = 1, j + 1
        while k < n and prof:
            if css[k] == '{':
                prof += 1
            elif css[k] == '}':
                prof -= 1
            k += 1
        yield cab, css[j + 1:k - 1]
        i = k


def processar(css):
    saida = []
    for cab, corpo in blocos(css):
        if cab.startswith('@'):
            if re.match(r'@(media|supports|layer|container)', cab):
                dentro = processar(corpo)
                if dentro:
                    saida.append(cab + ' {\n' + dentro + '\n}')
            continue  # @keyframes, @font-face, @page: sem alteração
        if GRAFICO.search(cab) or FIXOS.search(cab):
            continue
        decls = []
        for d in re.split(r';(?![^(]*\))', corpo):
            if ':' not in d:
                continue
            prop, val = d.split(':', 1)
            prop, val = prop.strip(), val.strip()
            papel = papel_da_prop(prop)
            if not papel:
                continue
            imp = ''
            if val.endswith('!important'):
                val, imp = val[:-10].strip(), ' !important'
            novo = converter_valor(val, papel)
            if novo:
                decls.append('  %s: %s%s;' % (prop, novo, imp))
        if decls:
            saida.append(prefixar(cab) + ' {\n' + '\n'.join(decls) + '\n}')
    return '\n'.join(saida)


BASE = '''/* Gerado por tools/gerar-tema-escuro.py: não edite à mão. Ajustes finos ficam em css/tema.css. */
'''


def main():
    partes = [BASE]
    for f in FOLHAS:
        caminho = os.path.join(RAIZ, 'css', f)
        if not os.path.exists(caminho):
            continue
        css = re.sub(r'/\*.*?\*/', '', open(caminho, encoding='utf-8').read(), flags=re.S)
        gerado = processar(css)
        if gerado:
            partes.append('/* ---- %s ---- */\n%s\n' % (f, gerado))
    destino = os.path.join(RAIZ, 'css', 'tema-escuro.css')
    open(destino, 'w', encoding='utf-8').write('\n'.join(partes))
    print('ok', destino, sum(p.count('{') for p in partes), 'regras')


if __name__ == '__main__':
    sys.exit(main())
