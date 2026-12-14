#!/usr/bin/env python3
"""Insere (ou atualiza) o bloco do modo claro/escuro antes de </head> nas páginas indicadas."""
import re, sys
V = '20261201-tema'
BLOCO = ('<!-- tema claro/escuro -->'
         '<script>(function(){try{var t=localStorage.getItem("aula-tema");if(t!=="claro"&&t!=="escuro")t=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"escuro":"claro";document.documentElement.setAttribute("data-tema",t)}catch(e){}})();</script>'
         '<link rel="stylesheet" href="/css/tema-escuro.css?v=%s"><link rel="stylesheet" href="/css/tema.css?v=%s">'
         '<script src="/js/tema.js?v=%s" defer></script><!-- /tema -->') % (V, V, V)
for f in sys.argv[1:]:
    s = open(f, encoding='utf-8', newline='').read()
    nl = '\r\n' if '\r\n' in s else '\n'
    if '<!-- tema claro/escuro -->' in s:
        s2 = re.sub(r'<!-- tema claro/escuro -->.*?<!-- /tema -->', lambda m: BLOCO, s, flags=re.S)
    elif '</head>' in s:
        s2 = s.replace('</head>', '  ' + BLOCO + nl + '</head>', 1)
    else:
        print('SEM </head>:', f); continue
    if s2 != s:
        open(f, 'w', encoding='utf-8', newline='').write(s2)
print('ok')
