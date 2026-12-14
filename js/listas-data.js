/* Aula Interativa: documentos das listas e provas de Cálculo I e suas questões.
   As questões são preenchidas por tools/gerar-listas.py a partir de listas/questoes/*.txt. */
window.AULA_LISTAS = {
  docs: [
    { id: 'lista-vi', titulo: 'Lista de Exercícios – Unidade III: Integrais Definidas e Aplicações', autor: 'Prof. Sebastião G. de A. Neto (ECT/UFRN)', pdf: '/materiais/calc1/listas/lista-vi-integrais-e-aplicacoes.pdf', disciplina: 'Cálculo I', solucoes: 'O arquivo traz um gabarito só com as respostas. Os passos foram elaborados para a plataforma, e cada resposta foi conferida por integração numérica; as divergências com o gabarito estão sinalizadas.' },
    { id: 'lista-ii', titulo: 'Lista de Exercícios II – Unidade III: Integrais Impróprias', autor: 'Prof. Neto (ECT/UFRN), exercícios do Anton, seção 8.8', pdf: '/materiais/calc1/listas/lista-ii-unidade-iii-integrais-improprias.pdf', disciplina: 'Cálculo II', solucoes: 'O PDF traz as respostas dos itens ímpares.' },
    { id: 'avaliacao-unidade-iii', titulo: 'Avaliação – Unidade III', autor: 'Prof. Sebastião G. de A. Neto (ECT/UFRN)', pdf: '/materiais/calc1/provas/avaliacao-unidade-iii-gabarito.pdf', enunciado: '/materiais/calc1/provas/avaliacao-unidade-iii-enunciado.pdf', disciplina: 'Cálculo I', solucoes: 'Prova para praticar e gabarito com a resolução do professor.' },
    { id: 'provas-estrela-hexagono', titulo: 'Provas Estrela e Hexágono (09/06/2025)', autor: 'Prof. Darlan (ECT/UFRN)', pdf: '/materiais/calc1/provas/2025-provas-estrela-e-hexagono-gabarito.pdf', enunciado: '/materiais/calc1/provas/2025-provas-estrela-e-hexagono-enunciado.pdf', disciplina: 'Cálculo I', solucoes: 'Duas versões da prova para praticar e gabarito com a resolução do professor.' },
    { id: 'fracoes-parciais', titulo: 'Frações Parciais – Exercício Resolvido', autor: 'Resolução manuscrita (autoria não indicada no arquivo)', pdf: '/materiais/calc1/provas/fracoes-parciais-exercicio-resolvido.pdf', disciplina: 'Cálculo I', solucoes: 'Resolução do arquivo.' },
    { id: 'stewart', titulo: 'Lista de Exercícios de Cálculo 1 (Stewart, 8ª ed.)', autor: 'Prof. Darlan (ECT/UFRN)', pdf: '/materiais/calc1/listas/lista-exercicios-calculo-1-stewart.pdf', disciplina: 'Cálculo I', solucoes: 'O PDF indica os exercícios por seção do livro.' }
  ],
  questoes: [
    {
    "id": "lista-vi.q1a",
    "doc": "lista-vi",
    "num": "1",
    "item": "a",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{3} dx\\).",
    "resposta": "\\(2\\)",
    "passos": [
    "Uma primitiva de \\(1\\) é \\(F(x) = x\\).",
    "Pelo Teorema Fundamental do Cálculo, \\(\\int_1^3 dx = F(3) - F(1) = 3 - 1 = 2\\)."
    ],
    "origem": "gabarito",
    "valor": "2",
    "gabarito": "2"
    },
    {
    "id": "lista-vi.q1b",
    "doc": "lista-vi",
    "num": "1",
    "item": "b",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{1} (x + 3)\\,dx\\).",
    "resposta": "\\(\\tfrac{7}{2}\\)",
    "passos": [
    "Primitiva: \\(F(x) = \\tfrac{x^2}{2} + 3x\\).",
    "\\(F(1) - F(0) = \\tfrac12 + 3 - 0 = \\tfrac72\\)."
    ],
    "origem": "gabarito",
    "valor": "7/2",
    "gabarito": "7/2"
    },
    {
    "id": "lista-vi.q1c",
    "doc": "lista-vi",
    "num": "1",
    "item": "c",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{4} \\frac{1}{2}\\,dx\\).",
    "resposta": "\\(2\\)",
    "passos": [
    "Primitiva: \\(F(x) = \\tfrac{x}{2}\\).",
    "\\(F(4) - F(0) = 2\\). É a área de um retângulo de base 4 e altura 1/2."
    ],
    "origem": "gabarito",
    "valor": "2",
    "gabarito": "2"
    },
    {
    "id": "lista-vi.q1d",
    "doc": "lista-vi",
    "num": "1",
    "item": "d",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{2} \\frac{1}{x^3}\\,dx\\).",
    "resposta": "\\(\\tfrac{3}{8}\\)",
    "passos": [
    "Escreva \\(\\tfrac{1}{x^3} = x^{-3}\\); primitiva \\(F(x) = \\tfrac{x^{-2}}{-2} = -\\tfrac{1}{2x^2}\\).",
    "\\(F(2) - F(1) = -\\tfrac18 + \\tfrac12 = \\tfrac38\\)."
    ],
    "origem": "gabarito",
    "valor": "3/8",
    "gabarito": "3/8"
    },
    {
    "id": "lista-vi.q1e",
    "doc": "lista-vi",
    "num": "1",
    "item": "e",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{2} \\frac{1 + x}{x^3}\\,dx\\).",
    "resposta": "\\(\\tfrac{7}{8}\\)",
    "passos": [
    "Separe: \\(\\tfrac{1+x}{x^3} = x^{-3} + x^{-2}\\).",
    "Primitiva: \\(F(x) = -\\tfrac{1}{2x^2} - \\tfrac{1}{x}\\).",
    "\\(F(2) - F(1) = \\left(-\\tfrac18 - \\tfrac12\\right) - \\left(-\\tfrac12 - 1\\right) = \\tfrac78\\)."
    ],
    "origem": "gabarito",
    "valor": "7/8",
    "gabarito": "7/8"
    },
    {
    "id": "lista-vi.q1f",
    "doc": "lista-vi",
    "num": "1",
    "item": "f",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{4} \\frac{1 + x}{\\sqrt{x}}\\,dx\\).",
    "resposta": "\\(\\tfrac{20}{3}\\)",
    "passos": [
    "Separe: \\(\\tfrac{1+x}{\\sqrt x} = x^{-1/2} + x^{1/2}\\).",
    "Primitiva: \\(F(x) = 2\\sqrt{x} + \\tfrac23 x^{3/2}\\).",
    "\\(F(4) - F(1) = \\left(4 + \\tfrac{16}{3}\\right) - \\left(2 + \\tfrac23\\right) = \\tfrac{20}{3}\\)."
    ],
    "origem": "gabarito",
    "valor": "20/3",
    "gabarito": "20/3"
    },
    {
    "id": "lista-vi.q1g",
    "doc": "lista-vi",
    "num": "1",
    "item": "g",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{4} \\frac{1}{\\sqrt{x}}\\,dx\\).",
    "resposta": "\\(2\\)",
    "passos": [
    "Primitiva de \\(x^{-1/2}\\): \\(F(x) = 2\\sqrt x\\).",
    "\\(F(4) - F(1) = 4 - 2 = 2\\)."
    ],
    "origem": "gabarito",
    "valor": "2",
    "gabarito": "2"
    },
    {
    "id": "lista-vi.q1h",
    "doc": "lista-vi",
    "num": "1",
    "item": "h",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{1} \\sqrt[8]{x}\\,dx\\).",
    "resposta": "\\(\\tfrac{8}{9}\\)",
    "passos": [
    "\\(\\sqrt[8]{x} = x^{1/8}\\); primitiva \\(F(x) = \\tfrac{x^{9/8}}{9/8} = \\tfrac89 x^{9/8}\\).",
    "\\(F(1) - F(0) = \\tfrac89\\)."
    ],
    "origem": "gabarito",
    "valor": "8/9",
    "gabarito": "8/9"
    },
    {
    "id": "lista-vi.q1i",
    "doc": "lista-vi",
    "num": "1",
    "item": "i",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{2} \\left(x^3 + x + \\frac{1}{x^3}\\right)dx\\).",
    "resposta": "\\(\\tfrac{45}{8}\\)",
    "passos": [
    "Primitiva: \\(F(x) = \\tfrac{x^4}{4} + \\tfrac{x^2}{2} - \\tfrac{1}{2x^2}\\).",
    "\\(F(2) - F(1) = \\left(4 + 2 - \\tfrac18\\right) - \\left(\\tfrac14 + \\tfrac12 - \\tfrac12\\right) = \\tfrac{47}{8} - \\tfrac{2}{8} = \\tfrac{45}{8}\\)."
    ],
    "origem": "gabarito",
    "valor": "45/8",
    "gabarito": "45/8"
    },
    {
    "id": "lista-vi.q1j",
    "doc": "lista-vi",
    "num": "1",
    "item": "j",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{2} (x^2 + 3x - 3)\\,dx\\).",
    "resposta": "\\(\\tfrac{8}{3}\\)",
    "passos": [
    "Primitiva: \\(F(x) = \\tfrac{x^3}{3} + \\tfrac{3x^2}{2} - 3x\\).",
    "\\(F(2) - F(0) = \\tfrac83 + 6 - 6 = \\tfrac83\\)."
    ],
    "origem": "plataforma",
    "valor": "8/3",
    "gabarito": "\\(\\tfrac{155}{24}\\)",
    "divergencia": true,
    "obs": "O gabarito traz \\(\\tfrac{155}{24}\\); a integral vale \\(\\tfrac83\\) (conferido numericamente)."
    },
    {
    "id": "lista-vi.q1k",
    "doc": "lista-vi",
    "num": "1",
    "item": "k",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{1} \\left(5x^3 - \\frac{1}{2}\\right)dx\\).",
    "resposta": "\\(\\tfrac{3}{4}\\)",
    "passos": [
    "Primitiva: \\(F(x) = \\tfrac{5x^4}{4} - \\tfrac{x}{2}\\).",
    "\\(F(1) - F(0) = \\tfrac54 - \\tfrac12 = \\tfrac34\\)."
    ],
    "origem": "gabarito",
    "valor": "3/4",
    "gabarito": "3/4"
    },
    {
    "id": "lista-vi.q1l",
    "doc": "lista-vi",
    "num": "1",
    "item": "l",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{2} (t^2 + 3t - 1)\\,dt\\).",
    "resposta": "\\(\\tfrac{35}{6}\\)",
    "passos": [
    "Primitiva: \\(F(t) = \\tfrac{t^3}{3} + \\tfrac{3t^2}{2} - t\\).",
    "\\(F(2) - F(1) = \\left(\\tfrac83 + 6 - 2\\right) - \\left(\\tfrac13 + \\tfrac32 - 1\\right) = \\tfrac{20}{3} - \\tfrac56 = \\tfrac{35}{6}\\)."
    ],
    "origem": "gabarito",
    "valor": "35/6",
    "gabarito": "35/6"
    },
    {
    "id": "lista-vi.q1m",
    "doc": "lista-vi",
    "num": "1",
    "item": "m",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{2} \\frac{1 + t^2}{t^4}\\,dt\\).",
    "resposta": "\\(\\tfrac{19}{24}\\)",
    "passos": [
    "Separe: \\(t^{-4} + t^{-2}\\); primitiva \\(F(t) = -\\tfrac{1}{3t^3} - \\tfrac1t\\).",
    "\\(F(2) - F(1) = \\left(-\\tfrac1{24} - \\tfrac12\\right) - \\left(-\\tfrac13 - 1\\right) = \\tfrac{19}{24}\\)."
    ],
    "origem": "gabarito",
    "valor": "19/24",
    "gabarito": "19/24"
    },
    {
    "id": "lista-vi.q1n",
    "doc": "lista-vi",
    "num": "1",
    "item": "n",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{-\\frac{\\pi}{3}}^{-\\frac{\\pi}{2}} \\cos 2x\\,dx\\).",
    "resposta": "\\(\\tfrac{\\sqrt3}{4}\\)",
    "passos": [
    "Primitiva: \\(F(x) = \\tfrac{\\operatorname{sen} 2x}{2}\\). Atenção: o limite superior \\(-\\pi/2\\) é menor que o inferior \\(-\\pi/3\\).",
    "\\(F(-\\pi/2) - F(-\\pi/3) = \\tfrac{\\operatorname{sen}(-\\pi)}{2} - \\tfrac{\\operatorname{sen}(-2\\pi/3)}{2} = 0 + \\tfrac{\\sqrt3}{4}\\)."
    ],
    "origem": "gabarito",
    "valor": "sqrt(3)/4",
    "gabarito": "\\(\\tfrac{\\sqrt3}{4}\\)"
    },
    {
    "id": "lista-vi.q1o",
    "doc": "lista-vi",
    "num": "1",
    "item": "o",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{-\\pi}^{0} \\operatorname{sen} 3x\\,dx\\).",
    "resposta": "\\(-\\tfrac{2}{3}\\)",
    "passos": [
    "Primitiva: \\(F(x) = -\\tfrac{\\cos 3x}{3}\\).",
    "\\(F(0) - F(-\\pi) = -\\tfrac13 - \\left(-\\tfrac{\\cos(-3\\pi)}{3}\\right) = -\\tfrac13 - \\tfrac13 = -\\tfrac23\\)."
    ],
    "origem": "gabarito",
    "valor": "-2/3",
    "gabarito": "\\(-\\tfrac23\\)"
    },
    {
    "id": "lista-vi.q1p",
    "doc": "lista-vi",
    "num": "1",
    "item": "p",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{-1}^{1} (e^{2x} + \\pi)\\,dx\\).",
    "resposta": "\\(2\\pi + \\dfrac{e^4 - 1}{2e^2}\\)",
    "passos": [
    "Primitiva: \\(F(x) = \\tfrac{e^{2x}}{2} + \\pi x\\).",
    "\\(F(1) - F(-1) = \\tfrac{e^2 - e^{-2}}{2} + 2\\pi = 2\\pi + \\tfrac{e^4 - 1}{2e^2}\\), que é a forma do gabarito."
    ],
    "origem": "gabarito",
    "valor": "2pi+(e^4-1)/(2e^2)",
    "gabarito": "\\(\\tfrac{4\\pi e^2 + e^4 - 1}{2e^2}\\)"
    },
    {
    "id": "lista-vi.q1q",
    "doc": "lista-vi",
    "num": "1",
    "item": "q",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{\\sqrt3} \\frac{1}{9 + t^2}\\,dt\\).",
    "resposta": "\\(\\tfrac{\\pi}{18}\\)",
    "passos": [
    "Use \\(\\int \\tfrac{dt}{a^2 + t^2} = \\tfrac1a \\operatorname{arctg}\\tfrac{t}{a}\\) com \\(a = 3\\).",
    "\\(\\tfrac13\\left[\\operatorname{arctg}\\tfrac{\\sqrt3}{3} - \\operatorname{arctg} 0\\right] = \\tfrac13 \\cdot \\tfrac{\\pi}{6} = \\tfrac{\\pi}{18}\\)."
    ],
    "origem": "plataforma",
    "valor": "pi/18",
    "gabarito": "\\(\\tfrac{\\pi}{8}\\)",
    "divergencia": true,
    "obs": "O gabarito traz \\(\\tfrac\\pi8\\); o valor correto é \\(\\tfrac{\\pi}{18}\\) (provável erro de digitação; conferido numericamente)."
    },
    {
    "id": "lista-vi.q1r",
    "doc": "lista-vi",
    "num": "1",
    "item": "r",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{-\\pi}^{0} (3 + \\cos 3x)\\,dx\\).",
    "resposta": "\\(3\\pi\\)",
    "passos": [
    "Primitiva: \\(F(x) = 3x + \\tfrac{\\operatorname{sen} 3x}{3}\\).",
    "\\(F(0) - F(-\\pi) = 0 - (-3\\pi + 0) = 3\\pi\\)."
    ],
    "origem": "gabarito",
    "valor": "3pi",
    "gabarito": "\\(3\\pi\\)"
    },
    {
    "id": "lista-vi.q1s",
    "doc": "lista-vi",
    "num": "1",
    "item": "s",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{1/2} \\frac{1}{\\sqrt{1 - x^2}}\\,dx\\).",
    "resposta": "\\(\\tfrac{\\pi}{6}\\)",
    "passos": [
    "Primitiva: \\(\\operatorname{arcsen} x\\).",
    "\\(\\operatorname{arcsen}\\tfrac12 - \\operatorname{arcsen} 0 = \\tfrac\\pi6\\)."
    ],
    "origem": "gabarito",
    "valor": "pi/6",
    "gabarito": "\\(\\tfrac\\pi6\\)"
    },
    {
    "id": "lista-vi.q1t",
    "doc": "lista-vi",
    "num": "1",
    "item": "t",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{1} 2x e^{x^2}\\,dx\\).",
    "resposta": "\\(e - 1\\)",
    "passos": [
    "Substituição \\(u = x^2\\), \\(du = 2x\\,dx\\); \\(x = 0 \\Rightarrow u = 0\\) e \\(x = 1 \\Rightarrow u = 1\\).",
    "\\(\\int_0^1 e^u du = e - 1\\)."
    ],
    "origem": "gabarito",
    "valor": "e-1",
    "gabarito": "\\(e - 1\\)"
    },
    {
    "id": "lista-vi.q1u",
    "doc": "lista-vi",
    "num": "1",
    "item": "u",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{2} \\frac{3}{2 + 5u}\\,du\\).",
    "resposta": "\\(\\tfrac35 \\ln 6\\)",
    "passos": [
    "Primitiva: \\(\\tfrac35 \\ln|2 + 5u|\\) (substituição \\(w = 2 + 5u\\)).",
    "\\(\\tfrac35(\\ln 12 - \\ln 2) = \\tfrac35 \\ln 6\\)."
    ],
    "origem": "gabarito",
    "valor": "3/5*ln(6)",
    "gabarito": "\\(\\tfrac35\\ln 6\\)"
    },
    {
    "id": "lista-vi.q1v",
    "doc": "lista-vi",
    "num": "1",
    "item": "v",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{\\pi/2} \\cos^2 x\\,dx\\).",
    "resposta": "\\(\\tfrac\\pi4\\)",
    "passos": [
    "Use \\(\\cos^2 x = \\tfrac{1 + \\cos 2x}{2}\\); primitiva \\(\\tfrac x2 + \\tfrac{\\operatorname{sen} 2x}{4}\\).",
    "De 0 a \\(\\pi/2\\): \\(\\tfrac\\pi4 + 0 - 0 = \\tfrac\\pi4\\)."
    ],
    "origem": "gabarito",
    "valor": "pi/4",
    "gabarito": "\\(\\tfrac\\pi4\\)"
    },
    {
    "id": "lista-vi.q1x",
    "doc": "lista-vi",
    "num": "1",
    "item": "x",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{\\pi/2} \\operatorname{sen}^2 x\\,dx\\).",
    "resposta": "\\(\\tfrac\\pi4\\)",
    "passos": [
    "Use \\(\\operatorname{sen}^2 x = \\tfrac{1 - \\cos 2x}{2}\\); primitiva \\(\\tfrac x2 - \\tfrac{\\operatorname{sen} 2x}{4}\\).",
    "De 0 a \\(\\pi/2\\): \\(\\tfrac\\pi4\\)."
    ],
    "origem": "gabarito",
    "valor": "pi/4",
    "gabarito": "\\(\\tfrac\\pi4\\)"
    },
    {
    "id": "lista-vi.q1y",
    "doc": "lista-vi",
    "num": "1",
    "item": "y",
    "pag": 1,
    "assunto": "Integrais definidas",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{\\pi/4} \\sec^2 x\\,dx\\).",
    "resposta": "\\(1\\)",
    "passos": [
    "Primitiva: \\(\\operatorname{tg} x\\).",
    "\\(\\operatorname{tg}\\tfrac\\pi4 - \\operatorname{tg} 0 = 1\\)."
    ],
    "origem": "gabarito",
    "valor": "1",
    "gabarito": "1"
    },
    {
    "id": "lista-vi.q2a",
    "doc": "lista-vi",
    "num": "2",
    "item": "a",
    "pag": 1,
    "assunto": "Cálculo de áreas",
    "atividade": "calc1-area-entre-curvas",
    "enunciado": "Desenhe e calcule a área do conjunto \\(A\\) limitado pelas retas \\(x = 1\\), \\(x = 3\\), pelo eixo \\(Ox\\) e pelo gráfico de \\(y = x^3\\).",
    "resposta": "\\(20\\) u.a.",
    "passos": [
    "Em \\([1, 3]\\), \\(x^3 \\ge 0\\): a área é \\(\\int_1^3 x^3 dx\\).",
    "\\(\\left[\\tfrac{x^4}{4}\\right]_1^3 = \\tfrac{81 - 1}{4} = 20\\)."
    ],
    "origem": "gabarito",
    "valor": "20",
    "gabarito": "20 u.a."
    },
    {
    "id": "lista-vi.q2b",
    "doc": "lista-vi",
    "num": "2",
    "item": "b",
    "pag": 1,
    "assunto": "Cálculo de áreas",
    "atividade": "calc1-area-entre-curvas",
    "enunciado": "Desenhe e calcule a área do conjunto \\(A\\) limitado pelas retas \\(x = 1\\), \\(x = 4\\), \\(y = 0\\) e pelo gráfico de \\(y = \\sqrt{x}\\).",
    "resposta": "\\(\\tfrac{14}{3}\\) u.a.",
    "passos": [
    "A área é \\(\\int_1^4 \\sqrt x\\,dx = \\left[\\tfrac23 x^{3/2}\\right]_1^4\\).",
    "\\(\\tfrac23(8 - 1) = \\tfrac{14}{3}\\)."
    ],
    "origem": "gabarito",
    "valor": "14/3",
    "gabarito": "\\(\\tfrac{14}{3}\\) u.a."
    },
    {
    "id": "lista-vi.q2c",
    "doc": "lista-vi",
    "num": "2",
    "item": "c",
    "pag": 1,
    "assunto": "Cálculo de áreas",
    "atividade": "calc1-area-entre-curvas",
    "enunciado": "Desenhe e calcule a área do conjunto \\(A\\) de todos os pontos \\((x, y)\\) tais que \\(x^2 - 1 \\le y \\le 0\\).",
    "resposta": "\\(\\tfrac43\\) u.a.",
    "passos": [
    "A condição exige \\(x^2 - 1 \\le 0\\), isto é, \\(-1 \\le x \\le 1\\); em cada \\(x\\), \\(y\\) vai de \\(x^2 - 1\\) até 0.",
    "Área \\(= \\int_{-1}^{1} \\left(0 - (x^2 - 1)\\right)dx = \\int_{-1}^1 (1 - x^2)\\,dx\\).",
    "\\(\\left[x - \\tfrac{x^3}{3}\\right]_{-1}^1 = \\tfrac23 + \\tfrac23 = \\tfrac43\\)."
    ],
    "origem": "plataforma",
    "valor": "4/3",
    "gabarito": "não consta",
    "obs": "O gabarito do item 2 parece deslocado: não há resposta para este item, e as respostas listadas em c), d) e e) correspondem aos itens d), e) e f)."
    },
    {
    "id": "lista-vi.q2d",
    "doc": "lista-vi",
    "num": "2",
    "item": "d",
    "pag": 1,
    "assunto": "Cálculo de áreas",
    "atividade": "calc1-area-entre-curvas",
    "enunciado": "Desenhe e calcule a área do conjunto \\(A\\) limitado pela reta \\(y = 0\\) e pelo gráfico de \\(y = x^3 - x\\), com \\(0 \\le x \\le 2\\).",
    "resposta": "\\(\\tfrac52\\) u.a.",
    "passos": [
    "\\(x^3 - x = x(x-1)(x+1)\\) é negativo em \\((0, 1)\\) e positivo em \\((1, 2)\\).",
    "Área \\(= \\int_0^1 (x - x^3)dx + \\int_1^2 (x^3 - x)dx = \\tfrac14 + \\left[\\tfrac{x^4}{4} - \\tfrac{x^2}{2}\\right]_1^2\\).",
    "\\(= \\tfrac14 + \\left(2 - \\left(-\\tfrac14\\right)\\right) = \\tfrac14 + \\tfrac94 = \\tfrac52\\)."
    ],
    "origem": "plataforma",
    "valor": "5/2",
    "gabarito": "\\(\\tfrac12\\) u.a. (listado em d)",
    "divergencia": true,
    "obs": "No gabarito, \\(\\tfrac52\\) aparece no item c) e o item d) traz \\(\\tfrac12\\), que é a resposta do item e): o gabarito parece deslocado uma posição."
    },
    {
    "id": "lista-vi.q2e",
    "doc": "lista-vi",
    "num": "2",
    "item": "e",
    "pag": 1,
    "assunto": "Cálculo de áreas",
    "atividade": "calc1-area-entre-curvas",
    "enunciado": "Desenhe e calcule a área do conjunto \\(A\\) limitado pela reta \\(y = x\\) e pelo gráfico de \\(y = x^3\\), com \\(-1 \\le x \\le 1\\).",
    "resposta": "\\(\\tfrac12\\) u.a.",
    "passos": [
    "As curvas se cruzam em \\(x = -1, 0, 1\\). Em \\((-1, 0)\\), \\(x^3 \\ge x\\); em \\((0, 1)\\), \\(x \\ge x^3\\).",
    "Por simetria (as duas funções são ímpares), a área é \\(2\\int_0^1 (x - x^3)dx = 2\\left(\\tfrac12 - \\tfrac14\\right) = \\tfrac12\\)."
    ],
    "origem": "plataforma",
    "valor": "1/2",
    "gabarito": "listado em d)",
    "obs": "Resposta listada no item d) do gabarito (gabarito deslocado)."
    },
    {
    "id": "lista-vi.q2f",
    "doc": "lista-vi",
    "num": "2",
    "item": "f",
    "pag": 1,
    "assunto": "Cálculo de áreas",
    "atividade": "calc1-area-entre-curvas",
    "enunciado": "Desenhe e calcule a área do conjunto \\(A\\) limitado pelas retas \\(x = 0\\), \\(x = \\frac{\\pi}{2}\\) e pelos gráficos de \\(y = \\cos x\\) e \\(y = 1 - \\cos x\\).",
    "resposta": "\\(2\\sqrt3 - \\tfrac{\\pi}{6} - 2\\) u.a.",
    "passos": [
    "As curvas se cruzam quando \\(\\cos x = 1 - \\cos x\\), isto é, \\(\\cos x = \\tfrac12\\), \\(x = \\tfrac\\pi3\\).",
    "Em \\([0, \\pi/3]\\), \\(\\cos x\\) está acima: \\(\\int_0^{\\pi/3} (2\\cos x - 1)dx = \\sqrt3 - \\tfrac\\pi3\\).",
    "Em \\([\\pi/3, \\pi/2]\\), \\(1 - \\cos x\\) está acima: \\(\\int_{\\pi/3}^{\\pi/2} (1 - 2\\cos x)dx = \\tfrac\\pi6 - 2 + \\sqrt3\\).",
    "Total: \\(2\\sqrt3 - \\tfrac\\pi6 - 2 \\approx 0{,}9405\\)."
    ],
    "origem": "plataforma",
    "valor": "2sqrt(3)-pi/6-2",
    "gabarito": "listado em e) como \\(2\\sqrt3 - \\pi - 2\\) (formatação ambígua)",
    "obs": "No gabarito, a resposta deste item parece estar no item e), escrita como \"2√3 − π − 2\" (provavelmente \\(2\\sqrt3 - \\tfrac\\pi6 - 2\\) com a fração perdida na formatação)."
    },
    {
    "id": "lista-vi.q2g",
    "doc": "lista-vi",
    "num": "2",
    "item": "g",
    "pag": 1,
    "assunto": "Cálculo de áreas",
    "atividade": "calc1-area-entre-curvas",
    "enunciado": "Desenhe e calcule a área do conjunto \\(A\\) limitado pelas retas \\(x = 0\\), \\(x = \\pi\\) e pelos gráficos de \\(y = \\cos x\\) e \\(y = \\operatorname{sen} x\\).",
    "resposta": "\\(2\\sqrt2\\) u.a.",
    "passos": [
    "As curvas se cruzam em \\(x = \\tfrac\\pi4\\).",
    "\\(\\int_0^{\\pi/4} (\\cos x - \\operatorname{sen} x)dx = \\sqrt2 - 1\\).",
    "\\(\\int_{\\pi/4}^{\\pi} (\\operatorname{sen} x - \\cos x)dx = [-\\cos x - \\operatorname{sen} x]_{\\pi/4}^{\\pi} = 1 + \\sqrt2\\).",
    "Total: \\((\\sqrt2 - 1) + (1 + \\sqrt2) = 2\\sqrt2\\)."
    ],
    "origem": "plataforma",
    "valor": "2sqrt(2)",
    "gabarito": "\\(2(\\sqrt2 - 1)\\) u.a. (listado em f)",
    "divergencia": true,
    "obs": "O gabarito lista \\(2(\\sqrt2 - 1)\\) no item f), mas a área com \\(0 \\le x \\le \\pi\\) é \\(2\\sqrt2\\); \\(2(\\sqrt2-1)\\) não corresponde a nenhum item."
    },
    {
    "id": "lista-vi.q3",
    "doc": "lista-vi",
    "num": "3",
    "item": "",
    "pag": 1,
    "assunto": "Cálculo de áreas",
    "atividade": "calc1-area-entre-curvas",
    "enunciado": "Determine a área do conjunto \\(A\\) limitado pelas retas \\(x = 0\\), \\(x = 2\\pi\\) e pelos gráficos de \\(y = \\cos x\\) e \\(y = \\operatorname{sen} x\\).",
    "resposta": "\\(4\\sqrt2\\) u.a.",
    "passos": [
    "Os cruzamentos em \\([0, 2\\pi]\\) são \\(x = \\tfrac\\pi4\\) e \\(x = \\tfrac{5\\pi}{4}\\).",
    "\\(\\int_0^{\\pi/4}(\\cos x - \\operatorname{sen} x)dx = \\sqrt2 - 1\\); \\(\\int_{\\pi/4}^{5\\pi/4}(\\operatorname{sen} x - \\cos x)dx = 2\\sqrt2\\); \\(\\int_{5\\pi/4}^{2\\pi}(\\cos x - \\operatorname{sen} x)dx = \\sqrt2 + 1\\).",
    "Soma: \\(4\\sqrt2\\)."
    ],
    "origem": "gabarito",
    "valor": "4sqrt(2)",
    "gabarito": "\\(4\\sqrt2\\) u.a.",
    "figura": "/listas/figuras/lista-vi-q3.png",
    "figuraLegenda": "Figura da lista: a região entre y = cos x e y = sen x para 0 ≤ x ≤ 2π."
    },
    {
    "id": "lista-vi.q4",
    "doc": "lista-vi",
    "num": "4",
    "item": "",
    "pag": 1,
    "assunto": "Cálculo de áreas",
    "atividade": "calc1-area-entre-curvas",
    "enunciado": "O conjunto \\(A\\) é limitado pelos gráficos de \\(y = 2\\operatorname{sen}(x + \\pi/2)\\) e \\(y = \\operatorname{sen}(x + \\pi/2)\\), como na figura da lista (a região entre dois cruzamentos consecutivos de cada lado do eixo \\(y\\), de \\(x = -\\pi/2\\) a \\(x = 3\\pi/2\\)). Calcule sua área.",
    "resposta": "\\(4\\) u.a.",
    "passos": [
    "\\(\\operatorname{sen}(x + \\pi/2) = \\cos x\\): as curvas são \\(y = 2\\cos x\\) e \\(y = \\cos x\\), que se cruzam onde \\(\\cos x = 0\\).",
    "A diferença é \\(|2\\cos x - \\cos x| = |\\cos x|\\).",
    "Área \\(= \\int_{-\\pi/2}^{3\\pi/2} |\\cos x|\\,dx = 2 + 2 = 4\\)."
    ],
    "origem": "gabarito",
    "valor": "4",
    "gabarito": "4 u.a.",
    "obs": "O enunciado depende da figura da lista para fixar o intervalo; a região sombreada vai de \\(-\\pi/2\\) a \\(3\\pi/2\\).",
    "figura": "/listas/figuras/lista-vi-q4.png",
    "figuraLegenda": "Figura da lista: a região entre y = 2 sen(x + π/2) e y = sen(x + π/2)."
    },
    {
    "id": "lista-vi.q5a",
    "doc": "lista-vi",
    "num": "5",
    "item": "a",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{2} (x - 2)^5\\,dx\\).",
    "resposta": "\\(-\\tfrac16\\)",
    "passos": [
    "Substituição \\(u = x - 2\\): \\(x = 1 \\Rightarrow u = -1\\), \\(x = 2 \\Rightarrow u = 0\\).",
    "\\(\\int_{-1}^0 u^5 du = \\left[\\tfrac{u^6}{6}\\right]_{-1}^0 = -\\tfrac16\\)."
    ],
    "origem": "gabarito",
    "valor": "-1/6",
    "gabarito": "\\(-\\tfrac16\\)"
    },
    {
    "id": "lista-vi.q5b",
    "doc": "lista-vi",
    "num": "5",
    "item": "b",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{1} \\sqrt{3x + 1}\\,dx\\).",
    "resposta": "\\(\\tfrac{14}{9}\\)",
    "passos": [
    "\\(u = 3x + 1\\), \\(du = 3dx\\); limites \\(u = 1\\) a \\(u = 4\\).",
    "\\(\\tfrac13\\int_1^4 u^{1/2}du = \\tfrac13\\cdot\\tfrac23[u^{3/2}]_1^4 = \\tfrac29(8 - 1) = \\tfrac{14}{9}\\)."
    ],
    "origem": "gabarito",
    "valor": "14/9",
    "gabarito": "\\(\\tfrac{14}{9}\\)"
    },
    {
    "id": "lista-vi.q5c",
    "doc": "lista-vi",
    "num": "5",
    "item": "c",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{2} \\frac{2}{(3x - 2)^3}\\,dx\\).",
    "resposta": "\\(\\tfrac{5}{16}\\)",
    "passos": [
    "\\(u = 3x - 2\\), \\(du = 3dx\\); limites 1 e 4.",
    "\\(\\tfrac23\\int_1^4 u^{-3}du = \\tfrac23\\left[-\\tfrac{1}{2u^2}\\right]_1^4 = \\tfrac23\\left(-\\tfrac1{32} + \\tfrac12\\right) = \\tfrac{5}{16}\\)."
    ],
    "origem": "gabarito",
    "valor": "5/16",
    "gabarito": "\\(\\tfrac{5}{16}\\)"
    },
    {
    "id": "lista-vi.q5d",
    "doc": "lista-vi",
    "num": "5",
    "item": "d",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{-2}^{1} \\frac{3}{4 + x}\\,dx\\).",
    "resposta": "\\(3\\ln\\tfrac52\\)",
    "passos": [
    "Primitiva: \\(3\\ln|4 + x|\\).",
    "\\(3(\\ln 5 - \\ln 2) = 3\\ln\\tfrac52\\)."
    ],
    "origem": "plataforma",
    "valor": "3ln(5/2)",
    "gabarito": "\\(6(\\sqrt5 - \\sqrt2)\\)",
    "divergencia": true,
    "obs": "A resposta do gabarito, \\(6(\\sqrt5 - \\sqrt2)\\), é a de \\(\\int_{-2}^1 \\tfrac{3}{\\sqrt{4 + x}}dx\\): provavelmente falta a raiz no enunciado impresso. Com o enunciado como está, o valor é \\(3\\ln\\tfrac52\\)."
    },
    {
    "id": "lista-vi.q5e",
    "doc": "lista-vi",
    "num": "5",
    "item": "e",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{-1}^{0} x\\sqrt{x + 1}\\,dx\\).",
    "resposta": "\\(-\\tfrac{4}{15}\\)",
    "passos": [
    "\\(u = x + 1\\), \\(x = u - 1\\); limites 0 a 1.",
    "\\(\\int_0^1 (u - 1)u^{1/2}du = \\left[\\tfrac25u^{5/2} - \\tfrac23u^{3/2}\\right]_0^1 = \\tfrac25 - \\tfrac23 = -\\tfrac{4}{15}\\)."
    ],
    "origem": "gabarito",
    "valor": "-4/15",
    "gabarito": "\\(-\\tfrac{4}{15}\\)"
    },
    {
    "id": "lista-vi.q5f",
    "doc": "lista-vi",
    "num": "5",
    "item": "f",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{1} \\frac{x^2}{1 + x^3}\\,dx\\).",
    "resposta": "\\(\\tfrac{\\ln 2}{3}\\)",
    "passos": [
    "\\(u = 1 + x^3\\), \\(du = 3x^2dx\\); limites 1 a 2.",
    "\\(\\tfrac13\\int_1^2 \\tfrac{du}{u} = \\tfrac13\\ln 2\\)."
    ],
    "origem": "gabarito",
    "valor": "ln(2)/3",
    "gabarito": "\\(\\tfrac{\\ln 2}{3}\\)"
    },
    {
    "id": "lista-vi.q5g",
    "doc": "lista-vi",
    "num": "5",
    "item": "g",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{3} \\frac{2}{5 + 3x}\\,dx\\).",
    "resposta": "\\(\\tfrac23\\ln\\tfrac74\\)",
    "passos": [
    "Primitiva: \\(\\tfrac23\\ln|5 + 3x|\\).",
    "\\(\\tfrac23(\\ln 14 - \\ln 8) = \\tfrac23\\ln\\tfrac74\\)."
    ],
    "origem": "gabarito",
    "valor": "2/3*ln(7/4)",
    "gabarito": "\\(\\tfrac23\\ln\\tfrac74\\)"
    },
    {
    "id": "lista-vi.q5h",
    "doc": "lista-vi",
    "num": "5",
    "item": "h",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{-1}^{0} x(x + 1)^{100}\\,dx\\).",
    "resposta": "\\(\\tfrac{1}{102} - \\tfrac{1}{101} = -\\tfrac{1}{10302}\\)",
    "passos": [
    "\\(u = x + 1\\), \\(x = u - 1\\); limites 0 a 1.",
    "\\(\\int_0^1 (u - 1)u^{100}du = \\tfrac{1}{102} - \\tfrac{1}{101}\\).",
    "O resultado é negativo, como esperado: em \\((-1, 0)\\) o integrando é negativo."
    ],
    "origem": "plataforma",
    "valor": "1/102-1/101",
    "gabarito": "\\(\\tfrac1{101} - \\tfrac1{102}\\)",
    "divergencia": true,
    "obs": "O gabarito traz \\(\\tfrac1{101} - \\tfrac1{102}\\), com o sinal trocado: o integrando é negativo em todo o intervalo, então a integral é negativa."
    },
    {
    "id": "lista-vi.q5i",
    "doc": "lista-vi",
    "num": "5",
    "item": "i",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{2} x^2(x - 2)^{10}\\,dx\\).",
    "resposta": "\\(\\tfrac{46}{429}\\)",
    "passos": [
    "\\(u = x - 2\\), \\(x = u + 2\\); limites \\(-1\\) a 0.",
    "\\(\\int_{-1}^0 (u + 2)^2u^{10}du = \\int_{-1}^0 (u^{12} + 4u^{11} + 4u^{10})du\\).",
    "\\(= 0 - \\left(-\\tfrac1{13} + \\tfrac13 - \\tfrac4{11}\\right) = \\tfrac{33 - 143 + 156}{429} = \\tfrac{46}{429}\\)."
    ],
    "origem": "gabarito",
    "valor": "46/429",
    "gabarito": "\\(\\tfrac{46}{429}\\)"
    },
    {
    "id": "lista-vi.q5j",
    "doc": "lista-vi",
    "num": "5",
    "item": "j",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{2} \\frac{3s}{1 + s^2}\\,ds\\).",
    "resposta": "\\(\\tfrac32\\ln\\tfrac52\\)",
    "passos": [
    "\\(u = 1 + s^2\\), \\(du = 2s\\,ds\\); limites 2 a 5.",
    "\\(\\tfrac32\\int_2^5 \\tfrac{du}{u} = \\tfrac32\\ln\\tfrac52\\)."
    ],
    "origem": "plataforma",
    "valor": "3/2*ln(5/2)",
    "gabarito": "\\(\\tfrac{63}{4}\\)",
    "divergencia": true,
    "obs": "O gabarito, \\(\\tfrac{63}{4}\\), é o valor de \\(\\int_1^2 3s(1 + s^2)ds\\) (produto em vez de quociente). Para o enunciado impresso, o valor é \\(\\tfrac32\\ln\\tfrac52\\)."
    },
    {
    "id": "lista-vi.q5l",
    "doc": "lista-vi",
    "num": "5",
    "item": "l",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{1} \\frac{1}{1 + 4s}\\,ds\\).",
    "resposta": "\\(\\tfrac{\\ln 5}{4}\\)",
    "passos": [
    "Primitiva: \\(\\tfrac14\\ln|1 + 4s|\\).",
    "\\(\\tfrac14(\\ln 5 - \\ln 1) = \\tfrac{\\ln 5}{4}\\)."
    ],
    "origem": "gabarito",
    "valor": "ln(5)/4",
    "gabarito": "\\(\\tfrac{\\ln5}{4}\\) (listado em k)",
    "obs": "A lista não tem item k) na questão 5; no gabarito as respostas de l) a p) aparecem com as letras k) a o)."
    },
    {
    "id": "lista-vi.q5m",
    "doc": "lista-vi",
    "num": "5",
    "item": "m",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{3} \\frac{x}{\\sqrt{x + 1}}\\,dx\\).",
    "resposta": "\\(\\tfrac83\\)",
    "passos": [
    "\\(u = x + 1\\); limites 1 a 4.",
    "\\(\\int_1^4 \\tfrac{u - 1}{\\sqrt u}du = \\left[\\tfrac23u^{3/2} - 2u^{1/2}\\right]_1^4 = \\left(\\tfrac{16}{3} - 4\\right) - \\left(\\tfrac23 - 2\\right) = \\tfrac83\\)."
    ],
    "origem": "gabarito",
    "valor": "8/3",
    "gabarito": "\\(\\tfrac83\\) (listado em l)"
    },
    {
    "id": "lista-vi.q5n",
    "doc": "lista-vi",
    "num": "5",
    "item": "n",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{\\pi/3} \\cos^2 x \\operatorname{sen} x\\,dx\\).",
    "resposta": "\\(\\tfrac{7}{24}\\)",
    "passos": [
    "\\(u = \\cos x\\), \\(du = -\\operatorname{sen} x\\,dx\\); limites 1 a \\(\\tfrac12\\).",
    "\\(-\\int_1^{1/2}u^2du = \\left[\\tfrac{u^3}{3}\\right]_{1/2}^1 = \\tfrac13 - \\tfrac1{24} = \\tfrac7{24}\\)."
    ],
    "origem": "gabarito",
    "valor": "7/24",
    "gabarito": "\\(\\tfrac7{24}\\) (listado em m)"
    },
    {
    "id": "lista-vi.q5o",
    "doc": "lista-vi",
    "num": "5",
    "item": "o",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{\\pi/3}^{\\pi/2} \\operatorname{sen}^3 x\\,dx\\).",
    "resposta": "\\(\\tfrac{11}{24}\\)",
    "passos": [
    "\\(\\operatorname{sen}^3 x = (1 - \\cos^2 x)\\operatorname{sen} x\\); com \\(u = \\cos x\\), primitiva \\(-\\cos x + \\tfrac{\\cos^3 x}{3}\\).",
    "\\(\\left[-\\cos x + \\tfrac{\\cos^3x}{3}\\right]_{\\pi/3}^{\\pi/2} = 0 - \\left(-\\tfrac12 + \\tfrac1{24}\\right) = \\tfrac{11}{24}\\)."
    ],
    "origem": "gabarito",
    "valor": "11/24",
    "gabarito": "\\(\\tfrac{11}{24}\\) (listado em n)"
    },
    {
    "id": "lista-vi.q5p",
    "doc": "lista-vi",
    "num": "5",
    "item": "p",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{\\pi/2} \\operatorname{sen} x\\sqrt{\\cos x}\\,dx\\).",
    "resposta": "\\(\\tfrac23\\)",
    "passos": [
    "\\(u = \\cos x\\): primitiva \\(-\\tfrac23\\cos^{3/2}x\\).",
    "\\(0 - \\left(-\\tfrac23\\right) = \\tfrac23\\)."
    ],
    "origem": "gabarito",
    "valor": "2/3",
    "gabarito": "\\(\\tfrac23\\) (listado em o)"
    },
    {
    "id": "lista-vi.q6a",
    "doc": "lista-vi",
    "num": "6",
    "item": "a",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{1} xe^x\\,dx\\).",
    "resposta": "\\(1\\)",
    "passos": [
    "Por partes: \\(u = x\\), \\(dv = e^xdx\\) ⇒ \\(\\int xe^xdx = xe^x - e^x\\).",
    "\\([xe^x - e^x]_0^1 = 0 - (-1) = 1\\)."
    ],
    "origem": "gabarito",
    "valor": "1",
    "gabarito": "1"
    },
    {
    "id": "lista-vi.q6b",
    "doc": "lista-vi",
    "num": "6",
    "item": "b",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{\\pi/2} 2x\\cos x\\,dx\\).",
    "resposta": "\\(\\pi - 2\\)",
    "passos": [
    "Por partes: \\(\\int x\\cos x\\,dx = x\\operatorname{sen} x + \\cos x\\).",
    "\\(2[x\\operatorname{sen} x + \\cos x]_0^{\\pi/2} = 2\\left(\\tfrac\\pi2 - 1\\right) = \\pi - 2\\)."
    ],
    "origem": "gabarito",
    "valor": "pi-2",
    "gabarito": "\\(\\pi - 2\\)"
    },
    {
    "id": "lista-vi.q6c",
    "doc": "lista-vi",
    "num": "6",
    "item": "c",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{e} 2x\\ln x\\,dx\\).",
    "resposta": "\\(\\tfrac{e^2 + 1}{2}\\)",
    "passos": [
    "Por partes: \\(u = \\ln x\\), \\(dv = 2x\\,dx\\) ⇒ \\(x^2\\ln x - \\int x\\,dx = x^2\\ln x - \\tfrac{x^2}{2}\\).",
    "\\(\\left(e^2 - \\tfrac{e^2}{2}\\right) - \\left(0 - \\tfrac12\\right) = \\tfrac{e^2 + 1}{2}\\)."
    ],
    "origem": "gabarito",
    "valor": "(e^2+1)/2",
    "gabarito": "\\(\\tfrac{e^2+1}{2}\\)"
    },
    {
    "id": "lista-vi.q6d",
    "doc": "lista-vi",
    "num": "6",
    "item": "d",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{e} \\ln x\\,dx\\).",
    "resposta": "\\(1\\)",
    "passos": [
    "Por partes: \\(\\int\\ln x\\,dx = x\\ln x - x\\).",
    "\\((e - e) - (0 - 1) = 1\\)."
    ],
    "origem": "gabarito",
    "valor": "1",
    "gabarito": "1"
    },
    {
    "id": "lista-vi.q6e",
    "doc": "lista-vi",
    "num": "6",
    "item": "e",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{\\frac{\\sqrt3}{2}} \\operatorname{arcsen} x\\,dx\\).",
    "resposta": "\\(\\tfrac{\\pi\\sqrt3}{6} - \\tfrac12\\)",
    "passos": [
    "Por partes: \\(\\int\\operatorname{arcsen} x\\,dx = x\\operatorname{arcsen} x + \\sqrt{1 - x^2}\\).",
    "\\(\\left(\\tfrac{\\sqrt3}{2}\\cdot\\tfrac\\pi3 + \\tfrac12\\right) - (0 + 1) = \\tfrac{\\pi\\sqrt3}{6} - \\tfrac12 \\approx 0{,}4069\\)."
    ],
    "origem": "plataforma",
    "valor": "pi*sqrt(3)/6-1/2",
    "gabarito": "1",
    "divergencia": true,
    "obs": "O gabarito indica 1, mas \\(\\int_0^{\\sqrt3/2}\\operatorname{arcsen} x\\,dx = \\tfrac{\\pi\\sqrt3}{6} - \\tfrac12 \\approx 0{,}407\\) (conferido numericamente)."
    },
    {
    "id": "lista-vi.q6f",
    "doc": "lista-vi",
    "num": "6",
    "item": "f",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{\\pi/3} x\\sec^2 x\\,dx\\).",
    "resposta": "\\(\\tfrac{\\pi\\sqrt3}{3} - \\ln 2\\)",
    "passos": [
    "Por partes: \\(u = x\\), \\(dv = \\sec^2x\\,dx\\) ⇒ \\(x\\operatorname{tg} x - \\int\\operatorname{tg} x\\,dx = x\\operatorname{tg} x + \\ln|\\cos x|\\).",
    "\\(\\tfrac\\pi3\\sqrt3 + \\ln\\tfrac12 - 0 = \\tfrac{\\pi\\sqrt3}{3} - \\ln 2\\)."
    ],
    "origem": "gabarito",
    "valor": "pi*sqrt(3)/3-ln(2)",
    "gabarito": "\\(\\tfrac{\\pi\\sqrt3}{3} - \\ln2\\)"
    },
    {
    "id": "lista-vi.q6g",
    "doc": "lista-vi",
    "num": "6",
    "item": "g",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{\\pi/4} e^x\\cos x\\,dx\\).",
    "resposta": "\\(\\tfrac{\\sqrt2}{2}e^{\\pi/4} - \\tfrac12\\)",
    "passos": [
    "Por partes duas vezes: \\(\\int e^x\\cos x\\,dx = \\tfrac{e^x(\\operatorname{sen} x + \\cos x)}{2}\\).",
    "\\(\\tfrac{e^{\\pi/4}\\sqrt2}{2} - \\tfrac{1}{2}\\)."
    ],
    "origem": "plataforma",
    "valor": "sqrt(2)/2*e^(pi/4)-1/2",
    "gabarito": "\\(\\tfrac{e^{\\pi/4}\\sqrt2}{2} - 1\\)",
    "divergencia": true,
    "obs": "O gabarito termina com \\(-1\\); o correto é \\(-\\tfrac12\\) (em \\(x = 0\\) a primitiva vale \\(\\tfrac12\\)). Conferido numericamente."
    },
    {
    "id": "lista-vi.q6h",
    "doc": "lista-vi",
    "num": "6",
    "item": "h",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{\\sqrt2} x^3e^{x^2}\\,dx\\).",
    "resposta": "\\(\\tfrac{e^2 + 1}{2}\\)",
    "passos": [
    "\\(w = x^2\\), \\(dw = 2x\\,dx\\): \\(\\tfrac12\\int_0^2 we^w dw\\).",
    "Por partes: \\(\\int we^wdw = (w - 1)e^w\\). Então \\(\\tfrac12[(w - 1)e^w]_0^2 = \\tfrac12(e^2 + 1)\\)."
    ],
    "origem": "plataforma",
    "valor": "(e^2+1)/2",
    "gabarito": "\\(\\tfrac{e^2-2}{2}\\)",
    "divergencia": true,
    "obs": "O gabarito traz \\(\\tfrac{e^2 - 2}{2}\\); a integral vale \\(\\tfrac{e^2 + 1}{2} \\approx 4{,}195\\) (conferido numericamente)."
    },
    {
    "id": "lista-vi.q6i",
    "doc": "lista-vi",
    "num": "6",
    "item": "i",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{\\frac{\\sqrt3}{3}}^{1} \\operatorname{arctg} x\\,dx\\).",
    "resposta": "\\(\\tfrac\\pi4 - \\tfrac{\\pi\\sqrt3}{18} + \\tfrac12\\ln\\tfrac23\\)",
    "passos": [
    "Por partes: \\(\\int\\operatorname{arctg} x\\,dx = x\\operatorname{arctg} x - \\tfrac12\\ln(1 + x^2)\\).",
    "Em 1: \\(\\tfrac\\pi4 - \\tfrac12\\ln 2\\). Em \\(\\tfrac{\\sqrt3}{3}\\): \\(\\tfrac{\\sqrt3}{3}\\cdot\\tfrac\\pi6 - \\tfrac12\\ln\\tfrac43\\).",
    "Diferença: \\(\\tfrac\\pi4 - \\tfrac{\\pi\\sqrt3}{18} + \\tfrac12\\ln\\tfrac23 \\approx 0{,}2804\\)."
    ],
    "origem": "plataforma",
    "valor": "pi/4-pi*sqrt(3)/18+ln(2/3)/2",
    "gabarito": "\\(\\tfrac{\\pi(3 - \\sqrt3) - 4\\sqrt6}{12}\\)",
    "divergencia": true,
    "obs": "A expressão do gabarito não coincide com o valor da integral (conferido numericamente); pode haver erro de digitação no gabarito."
    },
    {
    "id": "lista-vi.q6j",
    "doc": "lista-vi",
    "num": "6",
    "item": "j",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1}^{2} \\ln x\\,dx\\).",
    "resposta": "\\(\\ln 4 - 1\\)",
    "passos": [
    "Primitiva: \\(x\\ln x - x\\).",
    "\\((2\\ln 2 - 2) - (0 - 1) = \\ln 4 - 1\\)."
    ],
    "origem": "gabarito",
    "valor": "ln(4)-1",
    "gabarito": "\\(\\ln 4 - 1\\)"
    },
    {
    "id": "lista-vi.q6k",
    "doc": "lista-vi",
    "num": "6",
    "item": "k",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{\\pi} e^x\\operatorname{sen} x\\,dx\\).",
    "resposta": "\\(\\tfrac{e^\\pi + 1}{2}\\)",
    "passos": [
    "Por partes duas vezes: \\(\\int e^x\\operatorname{sen} x\\,dx = \\tfrac{e^x(\\operatorname{sen} x - \\cos x)}{2}\\).",
    "\\(\\tfrac{e^\\pi(0 + 1)}{2} - \\tfrac{1\\cdot(0 - 1)}{2} = \\tfrac{e^\\pi + 1}{2}\\)."
    ],
    "origem": "plataforma",
    "valor": "(e^pi+1)/2",
    "gabarito": "\\(\\tfrac{e^\\pi + 2}{2}\\)",
    "divergencia": true,
    "obs": "O gabarito traz \\(\\tfrac{e^\\pi + 2}{2}\\); o valor correto é \\(\\tfrac{e^\\pi + 1}{2}\\) (conferido numericamente)."
    },
    {
    "id": "lista-vi.q6l",
    "doc": "lista-vi",
    "num": "6",
    "item": "l",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{\\frac{\\sqrt2}{2}} \\arccos x\\,dx\\).",
    "resposta": "\\(\\tfrac{(\\pi - 4)\\sqrt2 + 8}{8}\\)",
    "passos": [
    "Por partes: \\(\\int\\arccos x\\,dx = x\\arccos x - \\sqrt{1 - x^2}\\).",
    "\\(\\tfrac{\\sqrt2}{2}\\cdot\\tfrac\\pi4 - \\tfrac{\\sqrt2}{2} - (0 - 1) = \\tfrac{\\pi\\sqrt2}{8} - \\tfrac{\\sqrt2}{2} + 1\\)."
    ],
    "origem": "gabarito",
    "valor": "((pi-4)sqrt(2)+8)/8",
    "gabarito": "\\(\\tfrac{(\\pi-4)\\sqrt2+8}{8}\\)"
    },
    {
    "id": "lista-vi.q7a",
    "doc": "lista-vi",
    "num": "7",
    "item": "a",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1/2}^{1} \\sqrt{1 - x^2}\\,dx\\).",
    "resposta": "\\(\\tfrac{4\\pi - 3\\sqrt3}{24}\\)",
    "passos": [
    "\\(x = \\operatorname{sen}\\theta\\): \\(\\int\\sqrt{1 - x^2}dx = \\tfrac12\\left(x\\sqrt{1 - x^2} + \\operatorname{arcsen} x\\right)\\).",
    "Em 1: \\(\\tfrac\\pi4\\). Em \\(\\tfrac12\\): \\(\\tfrac12\\left(\\tfrac{\\sqrt3}{4} + \\tfrac\\pi6\\right) = \\tfrac{\\sqrt3}{8} + \\tfrac{\\pi}{12}\\).",
    "Diferença: \\(\\tfrac\\pi6 - \\tfrac{\\sqrt3}{8} = \\tfrac{4\\pi - 3\\sqrt3}{24} \\approx 0{,}3071\\)."
    ],
    "origem": "plataforma",
    "valor": "(4pi-3sqrt(3))/24",
    "gabarito": "\\(\\tfrac{4\\pi + 3\\sqrt3}{24}\\)",
    "divergencia": true,
    "obs": "O gabarito traz \\(+3\\sqrt3\\); o sinal correto é \\(-\\) (conferido numericamente: ≈ 0,307)."
    },
    {
    "id": "lista-vi.q7b",
    "doc": "lista-vi",
    "num": "7",
    "item": "b",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{1/8}^{\\frac{\\sqrt3}{8}} \\frac{1}{\\sqrt{1 - 16x^2}}\\,dx\\).",
    "resposta": "\\(\\tfrac{\\pi}{24}\\)",
    "passos": [
    "\\(4x = \\operatorname{sen}\\theta\\): primitiva \\(\\tfrac14\\operatorname{arcsen}(4x)\\).",
    "\\(\\tfrac14\\left(\\operatorname{arcsen}\\tfrac{\\sqrt3}{2} - \\operatorname{arcsen}\\tfrac12\\right) = \\tfrac14\\left(\\tfrac\\pi3 - \\tfrac\\pi6\\right) = \\tfrac\\pi{24}\\)."
    ],
    "origem": "gabarito",
    "valor": "pi/24",
    "gabarito": "\\(\\tfrac\\pi{24}\\)"
    },
    {
    "id": "lista-vi.q7c",
    "doc": "lista-vi",
    "num": "7",
    "item": "c",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{\\pi/3} \\frac{1}{\\sqrt{1 + x^2}}\\,dx\\).",
    "resposta": "\\(\\ln\\left(\\tfrac\\pi3 + \\sqrt{1 + \\tfrac{\\pi^2}{9}}\\right)\\)",
    "passos": [
    "\\(x = \\operatorname{tg}\\theta\\): primitiva \\(\\ln\\left(x + \\sqrt{1 + x^2}\\right)\\).",
    "Com o limite superior \\(x = \\pi/3\\), como impresso: \\(\\ln\\left(\\tfrac\\pi3 + \\sqrt{1 + \\tfrac{\\pi^2}{9}}\\right) \\approx 0{,}9144\\)."
    ],
    "origem": "plataforma",
    "valor": "ln(pi/3+sqrt(1+pi^2/9))",
    "gabarito": "\\(\\ln|2 - \\sqrt3|\\)",
    "divergencia": true,
    "obs": "O gabarito, \\(\\ln|2 - \\sqrt3|\\), indica que \\(\\pi/3\\) foi usado como limite da variável \\(\\theta\\) (\\(x = \\operatorname{tg}\\theta\\)), isto é, \\(x\\) de 0 a \\(\\sqrt3\\); nesse caso o valor seria \\(\\ln(2 + \\sqrt3)\\), positivo (o gabarito tem também o sinal trocado, pois \\(\\ln|2 - \\sqrt3| < 0\\))."
    },
    {
    "id": "lista-vi.q7d",
    "doc": "lista-vi",
    "num": "7",
    "item": "d",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{2/\\pi}^{2} \\sqrt{x^2 - 1}\\,dx\\).",
    "resposta": "A integral não está definida no intervalo impresso; para \\(\\int_1^2\\sqrt{x^2-1}\\,dx\\) o valor é \\(\\sqrt3 - \\tfrac12\\ln(2 + \\sqrt3)\\).",
    "passos": [
    "Como \\(2/\\pi \\approx 0{,}64 < 1\\), o radicando \\(x^2 - 1\\) é negativo em \\([2/\\pi, 1)\\): a função não é real ali, e a integral, como impressa, não existe.",
    "Para o trecho em que ela está definida, \\(x = \\sec\\theta\\) dá a primitiva \\(\\tfrac{x\\sqrt{x^2 - 1}}{2} - \\tfrac12\\ln\\left(x + \\sqrt{x^2 - 1}\\right)\\).",
    "\\(\\int_1^2 \\sqrt{x^2 - 1}\\,dx = \\sqrt3 - \\tfrac12\\ln(2 + \\sqrt3) \\approx 1{,}0735\\)."
    ],
    "origem": "plataforma",
    "estudo": true,
    "gabarito": "\\(\\tfrac{4\\sqrt3 + \\ln|2 + \\sqrt3| - 3}{2}\\)",
    "divergencia": true,
    "obs": "Enunciado com problema: o limite inferior \\(2/\\pi\\) está fora do domínio do integrando. Provavelmente os limites se referem à variável \\(\\theta\\) da substituição. A resposta do gabarito não foi possível reproduzir; questão mantida como exercício de estudo."
    },
    {
    "id": "lista-vi.q7e",
    "doc": "lista-vi",
    "num": "7",
    "item": "e",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{0}^{5\\pi/12} \\sqrt{9 - 4x^2}\\,dx\\).",
    "resposta": "\\(\\approx 3{,}3452\\) com o limite impresso \\(x = 5\\pi/12\\); \\(\\tfrac{15\\pi + 9}{16}\\) se \\(5\\pi/12\\) for o limite em \\(\\theta\\)",
    "passos": [
    "\\(2x = 3\\operatorname{sen}\\theta\\), \\(dx = \\tfrac32\\cos\\theta\\,d\\theta\\): \\(\\int\\sqrt{9 - 4x^2}dx = \\tfrac94\\left(\\theta + \\tfrac{\\operatorname{sen}2\\theta}{2}\\right)\\).",
    "Se o limite superior for \\(\\theta = \\tfrac{5\\pi}{12}\\) (como no gabarito): \\(\\tfrac94\\left(\\tfrac{5\\pi}{12} + \\tfrac14\\right) = \\tfrac{15\\pi + 9}{16} \\approx 3{,}508\\).",
    "Com o limite impresso em \\(x\\), \\(x = 5\\pi/12 \\approx 1{,}309\\) dá \\(\\theta = \\operatorname{arcsen}\\left(\\tfrac{2}{3}\\cdot\\tfrac{5\\pi}{12}\\right)\\) e o valor numérico ≈ 3,3452."
    ],
    "origem": "plataforma",
    "estudo": true,
    "gabarito": "\\(\\tfrac{15\\pi + 9}{16}\\)",
    "divergencia": true,
    "obs": "Ambiguidade: o gabarito usa \\(5\\pi/12\\) como limite em \\(\\theta\\), não em \\(x\\). Mantida como exercício de estudo, com as duas leituras."
    },
    {
    "id": "lista-vi.q7f",
    "doc": "lista-vi",
    "num": "7",
    "item": "f",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{-1}^{\\frac{\\sqrt2}{2} - 1} \\sqrt{-2x - x^2}\\,dx\\).",
    "resposta": "\\(\\tfrac{\\pi + 2}{8}\\)",
    "passos": [
    "Complete o quadrado: \\(-2x - x^2 = 1 - (x + 1)^2\\). Com \\(u = x + 1\\), limites 0 a \\(\\tfrac{\\sqrt2}{2}\\).",
    "\\(\\int_0^{\\sqrt2/2}\\sqrt{1 - u^2}du = \\tfrac12\\left(u\\sqrt{1 - u^2} + \\operatorname{arcsen} u\\right)\\Big|_0^{\\sqrt2/2} = \\tfrac12\\left(\\tfrac12 + \\tfrac\\pi4\\right) = \\tfrac{\\pi + 2}{8}\\)."
    ],
    "origem": "gabarito",
    "valor": "(pi+2)/8",
    "gabarito": "\\(\\tfrac{\\pi+2}{8}\\)"
    },
    {
    "id": "lista-vi.q8a",
    "doc": "lista-vi",
    "num": "8",
    "item": "a",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{3}^{4} \\frac{x + 3}{x^2 - 3x + 2}\\,dx\\).",
    "resposta": "\\(9\\ln 2 - 4\\ln 3\\)",
    "passos": [
    "\\(x^2 - 3x + 2 = (x - 1)(x - 2)\\); \\(\\tfrac{x + 3}{(x - 1)(x - 2)} = \\tfrac{A}{x - 1} + \\tfrac{B}{x - 2}\\) com \\(A = -4\\), \\(B = 5\\).",
    "Primitiva: \\(-4\\ln|x - 1| + 5\\ln|x - 2|\\).",
    "\\((-4\\ln 3 + 5\\ln 2) - (-4\\ln 2 + 0) = 9\\ln 2 - 4\\ln 3 \\approx 1{,}844\\)."
    ],
    "origem": "plataforma",
    "valor": "9ln(2)-4ln(3)",
    "gabarito": "\\(11\\ln2 - 5\\ln3\\)",
    "divergencia": true,
    "obs": "O gabarito traz \\(11\\ln 2 - 5\\ln 3 \\approx 2{,}131\\); o cálculo direto (e a integração numérica) dá \\(9\\ln 2 - 4\\ln 3 \\approx 1{,}844\\)."
    },
    {
    "id": "lista-vi.q8b",
    "doc": "lista-vi",
    "num": "8",
    "item": "b",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{3}^{5} \\frac{1}{x^2 - 4}\\,dx\\).",
    "resposta": "\\(\\tfrac14\\ln\\tfrac{15}{7}\\)",
    "passos": [
    "\\(\\tfrac{1}{x^2 - 4} = \\tfrac14\\left(\\tfrac{1}{x - 2} - \\tfrac{1}{x + 2}\\right)\\).",
    "Primitiva: \\(\\tfrac14\\ln\\left|\\tfrac{x - 2}{x + 2}\\right|\\).",
    "\\(\\tfrac14\\left(\\ln\\tfrac37 - \\ln\\tfrac15\\right) = \\tfrac14\\ln\\tfrac{15}{7}\\)."
    ],
    "origem": "gabarito",
    "valor": "ln(15/7)/4",
    "gabarito": "\\(\\tfrac14\\ln\\tfrac{15}{7}\\)"
    },
    {
    "id": "lista-vi.q8c",
    "doc": "lista-vi",
    "num": "8",
    "item": "c",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{2}^{3} \\frac{2x + 1}{x^2 - 1}\\,dx\\).",
    "resposta": "\\(\\tfrac{5\\ln 2 - \\ln 3}{2}\\)",
    "passos": [
    "\\(\\tfrac{2x + 1}{(x - 1)(x + 1)} = \\tfrac{3/2}{x - 1} + \\tfrac{1/2}{x + 1}\\).",
    "Primitiva: \\(\\tfrac32\\ln|x - 1| + \\tfrac12\\ln|x + 1|\\).",
    "\\(\\left(\\tfrac32\\ln 2 + \\tfrac12\\ln 4\\right) - \\left(0 + \\tfrac12\\ln 3\\right) = \\tfrac{5\\ln 2 - \\ln 3}{2}\\)."
    ],
    "origem": "gabarito",
    "valor": "(5ln(2)-ln(3))/2",
    "gabarito": "\\(\\tfrac{5\\ln2 - \\ln3}{2}\\)"
    },
    {
    "id": "lista-vi.q8d",
    "doc": "lista-vi",
    "num": "8",
    "item": "d",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{2}^{3} \\frac{x + 3}{x^2 - x}\\,dx\\).",
    "resposta": "\\(7\\ln 2 - 3\\ln 3\\)",
    "passos": [
    "\\(\\tfrac{x + 3}{x(x - 1)} = -\\tfrac{3}{x} + \\tfrac{4}{x - 1}\\).",
    "Primitiva: \\(-3\\ln|x| + 4\\ln|x - 1|\\).",
    "\\((-3\\ln 3 + 4\\ln 2) - (-3\\ln 2 + 0) = 7\\ln 2 - 3\\ln 3\\)."
    ],
    "origem": "gabarito",
    "valor": "7ln(2)-3ln(3)",
    "gabarito": "\\(7\\ln2 - 3\\ln3\\)"
    },
    {
    "id": "lista-vi.q8e",
    "doc": "lista-vi",
    "num": "8",
    "item": "e",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{9}^{6} \\frac{x + 1}{x^2 - 9}\\,dx\\).",
    "resposta": "\\(\\tfrac13\\ln 3 - \\tfrac43\\ln 2\\)",
    "passos": [
    "\\(\\tfrac{x + 1}{(x - 3)(x + 3)} = \\tfrac{2/3}{x - 3} + \\tfrac{1/3}{x + 3}\\).",
    "Primitiva: \\(F(x) = \\tfrac23\\ln|x - 3| + \\tfrac13\\ln|x + 3|\\). Atenção: o limite inferior é 9 e o superior é 6.",
    "\\(F(6) - F(9) = \\left(\\tfrac23\\ln 3 + \\tfrac13\\ln 9\\right) - \\left(\\tfrac23\\ln 6 + \\tfrac13\\ln 12\\right) = \\tfrac13\\ln 3 - \\tfrac43\\ln 2 \\approx -0{,}558\\) (negativo porque os limites estão invertidos)."
    ],
    "origem": "plataforma",
    "valor": "ln(3)/3-4ln(2)/3",
    "gabarito": "\\(\\ln3 + \\tfrac43\\ln2\\)",
    "divergencia": true,
    "obs": "O gabarito traz \\(\\ln 3 + \\tfrac43\\ln 2 \\approx 2{,}023\\), que não coincide com a integral de 9 a 6 nem com a de 6 a 9 (\\(\\approx 0{,}558\\))."
    },
    {
    "id": "lista-vi.q8f",
    "doc": "lista-vi",
    "num": "8",
    "item": "f",
    "pag": 2,
    "assunto": "Técnicas de integração",
    "atividade": "riemann",
    "enunciado": "Calcule \\(\\displaystyle\\int_{3}^{7} \\frac{1}{x^2 - x - 2}\\,dx\\).",
    "resposta": "\\(\\tfrac13\\ln\\tfrac52\\)",
    "passos": [
    "\\(x^2 - x - 2 = (x - 2)(x + 1)\\); \\(\\tfrac{1}{(x - 2)(x + 1)} = \\tfrac13\\left(\\tfrac{1}{x - 2} - \\tfrac{1}{x + 1}\\right)\\).",
    "\\(\\tfrac13\\left[\\ln\\left|\\tfrac{x - 2}{x + 1}\\right|\\right]_3^7 = \\tfrac13\\left(\\ln\\tfrac58 - \\ln\\tfrac14\\right) = \\tfrac13\\ln\\tfrac52\\)."
    ],
    "origem": "gabarito",
    "valor": "ln(5/2)/3",
    "gabarito": "\\(\\tfrac13\\ln\\tfrac52\\)"
    },
    {
    "id": "lista-vi.q9a",
    "doc": "lista-vi",
    "num": "9",
    "item": "a",
    "pag": 2,
    "assunto": "Cálculo de áreas",
    "atividade": "calc1-area-entre-curvas",
    "enunciado": "Seja \\(A\\) o conjunto limitado pela reta \\(x = 0\\) e pelos gráficos de \\(y = 1 - \\cos x\\) e \\(y = 1 + \\operatorname{sen} x\\) (até o primeiro cruzamento das curvas para \\(x > 0\\)). Determine a área do conjunto \\(A\\).",
    "resposta": "\\(1 + \\sqrt2\\) u.a.",
    "passos": [
    "As curvas se cruzam quando \\(1 - \\cos x = 1 + \\operatorname{sen} x\\), isto é, \\(\\operatorname{tg} x = -1\\): o primeiro cruzamento positivo é \\(x = \\tfrac{3\\pi}{4}\\).",
    "Em \\([0, 3\\pi/4]\\), \\(1 + \\operatorname{sen} x\\) está acima. Área \\(= \\int_0^{3\\pi/4}(\\operatorname{sen} x + \\cos x)\\,dx\\).",
    "\\([-\\cos x + \\operatorname{sen} x]_0^{3\\pi/4} = \\left(\\tfrac{\\sqrt2}{2} + \\tfrac{\\sqrt2}{2}\\right) - (-1) = 1 + \\sqrt2\\)."
    ],
    "origem": "gabarito",
    "valor": "1+sqrt(2)",
    "gabarito": "\\(1 + \\sqrt2\\) u.a.",
    "figura": "/listas/figuras/lista-vi-q9.png",
    "figuraLegenda": "Figura da lista: o conjunto A (à esquerda) e o sólido de revolução formado por ele, obtido como diferença de dois sólidos."
    },
    {
    "id": "lista-vi.q9b",
    "doc": "lista-vi",
    "num": "9",
    "item": "b",
    "pag": 2,
    "assunto": "Volumes de revolução",
    "atividade": "calc1-volume-revolucao",
    "enunciado": "Para o mesmo conjunto \\(A\\) do item a) (limitado por \\(x = 0\\), \\(y = 1 - \\cos x\\) e \\(y = 1 + \\operatorname{sen} x\\)), determine o volume do sólido obtido pela rotação de \\(A\\) em torno do eixo \\(x\\).",
    "resposta": "\\(\\tfrac{\\pi}{2}(5 + 4\\sqrt2)\\) u.v.",
    "passos": [
    "Método das arruelas, com raio externo \\(R = 1 + \\operatorname{sen} x\\) e interno \\(r = 1 - \\cos x\\), para \\(0 \\le x \\le \\tfrac{3\\pi}{4}\\).",
    "\\(R^2 - r^2 = 2\\operatorname{sen} x + 2\\cos x + \\operatorname{sen}^2x - \\cos^2x = 2\\operatorname{sen} x + 2\\cos x - \\cos 2x\\).",
    "\\(V = \\pi\\left[-2\\cos x + 2\\operatorname{sen} x - \\tfrac{\\operatorname{sen}2x}{2}\\right]_0^{3\\pi/4} = \\pi\\left[\\left(\\sqrt2 + \\sqrt2 + \\tfrac12\\right) - (-2)\\right] = \\pi\\left(2\\sqrt2 + \\tfrac52\\right)\\)."
    ],
    "origem": "gabarito",
    "valor": "pi/2*(5+4sqrt(2))",
    "gabarito": "\\(\\tfrac\\pi2(5 + 4\\sqrt2)\\) u.v.",
    "figura": "/listas/figuras/lista-vi-q9.png",
    "figuraLegenda": "Figura da lista: V = (sólido externo) − (sólido interno)."
    },
    {
    "id": "lista-vi.q10a",
    "doc": "lista-vi",
    "num": "10",
    "item": "a",
    "pag": 2,
    "assunto": "Volumes de revolução",
    "atividade": "calc1-volume-revolucao",
    "enunciado": "Calcule o volume do sólido obtido pela rotação, em torno do eixo \\(x\\), do conjunto de todos os pares \\((x, y)\\) tais que \\(1 \\le x \\le 3\\) e \\(0 \\le y \\le x\\).",
    "resposta": "\\(\\tfrac{26\\pi}{3}\\) u.v.",
    "passos": [
    "Discos de raio \\(x\\): \\(V = \\pi\\int_1^3 x^2dx\\).",
    "\\(\\pi\\left[\\tfrac{x^3}{3}\\right]_1^3 = \\pi\\cdot\\tfrac{26}{3}\\)."
    ],
    "origem": "gabarito",
    "valor": "26pi/3",
    "gabarito": "\\(\\tfrac{26\\pi}{3}\\)"
    },
    {
    "id": "lista-vi.q10b",
    "doc": "lista-vi",
    "num": "10",
    "item": "b",
    "pag": 2,
    "assunto": "Volumes de revolução",
    "atividade": "calc1-volume-revolucao",
    "enunciado": "Calcule o volume do sólido obtido pela rotação, em torno do eixo \\(x\\), do conjunto de todos os pares \\((x, y)\\) tais que \\(\\tfrac12 \\le x \\le 2\\) e \\(0 \\le y \\le \\tfrac{1}{x^2}\\).",
    "resposta": "\\(\\tfrac{21\\pi}{8}\\) u.v.",
    "passos": [
    "Discos de raio \\(1/x^2\\): \\(V = \\pi\\int_{1/2}^2 x^{-4}dx\\).",
    "\\(\\pi\\left[-\\tfrac{1}{3x^3}\\right]_{1/2}^2 = \\pi\\left(-\\tfrac1{24} + \\tfrac83\\right) = \\tfrac{21\\pi}{8}\\)."
    ],
    "origem": "gabarito",
    "valor": "21pi/8",
    "gabarito": "\\(\\tfrac{21\\pi}{8}\\)"
    },
    {
    "id": "lista-vi.q10c",
    "doc": "lista-vi",
    "num": "10",
    "item": "c",
    "pag": 2,
    "assunto": "Volumes de revolução",
    "atividade": "calc1-volume-revolucao",
    "enunciado": "Calcule o volume do sólido obtido pela rotação, em torno do eixo \\(x\\), do conjunto de todos os pares \\((x, y)\\) tais que \\(2x^2 + y^2 \\le 1\\) e \\(y \\ge 0\\).",
    "resposta": "\\(\\tfrac{2\\sqrt2\\,\\pi}{3}\\) u.v.",
    "passos": [
    "A região é a metade superior da elipse; \\(x\\) varia de \\(-\\tfrac{1}{\\sqrt2}\\) a \\(\\tfrac{1}{\\sqrt2}\\) e o raio do disco é \\(y = \\sqrt{1 - 2x^2}\\).",
    "\\(V = \\pi\\int_{-1/\\sqrt2}^{1/\\sqrt2}(1 - 2x^2)dx = \\pi\\left[x - \\tfrac{2x^3}{3}\\right]_{-1/\\sqrt2}^{1/\\sqrt2} = \\pi\\left(\\sqrt2 - \\tfrac{\\sqrt2}{3}\\right) = \\tfrac{2\\sqrt2\\,\\pi}{3}\\)."
    ],
    "origem": "gabarito",
    "valor": "2sqrt(2)pi/3",
    "gabarito": "\\(\\tfrac{2\\pi\\sqrt2}{3}\\)"
    },
    {
    "id": "lista-vi.q10d",
    "doc": "lista-vi",
    "num": "10",
    "item": "d",
    "pag": 2,
    "assunto": "Volumes de revolução",
    "atividade": "calc1-volume-revolucao",
    "enunciado": "Calcule o volume do sólido obtido pela rotação, em torno do eixo \\(x\\), do conjunto de todos os pares \\((x, y)\\) tais que \\(y \\ge x^2\\) e \\(x^2 + y^2 \\le 2\\).",
    "resposta": "\\(\\tfrac{44\\pi}{15}\\) u.v.",
    "passos": [
    "As curvas \\(y = x^2\\) e \\(x^2 + y^2 = 2\\) se cruzam quando \\(x^2 + x^4 = 2\\), isto é, \\(x = \\pm1\\).",
    "Arruelas: raio externo \\(\\sqrt{2 - x^2}\\), interno \\(x^2\\). \\(V = \\pi\\int_{-1}^1 (2 - x^2 - x^4)dx\\).",
    "\\(\\pi\\left(4 - \\tfrac23 - \\tfrac25\\right) = \\tfrac{44\\pi}{15}\\)."
    ],
    "origem": "gabarito",
    "valor": "44pi/15",
    "gabarito": "\\(\\tfrac{44\\pi}{15}\\)"
    },
    {
    "id": "lista-vi.q11a",
    "doc": "lista-vi",
    "num": "11",
    "item": "a",
    "pag": 3,
    "assunto": "Volumes de revolução",
    "atividade": "calc1-volume-revolucao",
    "enunciado": "Calcule o volume do sólido obtido pela rotação, em torno do eixo \\(y\\), do conjunto de todos os pares \\((x, y)\\) tais que \\(1 \\le x \\le e\\) e \\(0 \\le y \\le \\ln x\\).",
    "resposta": "\\(\\tfrac{\\pi(e^2 + 1)}{2}\\) u.v.",
    "passos": [
    "Cascas cilíndricas: \\(V = 2\\pi\\int_1^e x\\ln x\\,dx\\).",
    "Por partes: \\(\\int x\\ln x\\,dx = \\tfrac{x^2}{2}\\ln x - \\tfrac{x^2}{4}\\).",
    "\\(2\\pi\\left[\\left(\\tfrac{e^2}{2} - \\tfrac{e^2}{4}\\right) - \\left(0 - \\tfrac14\\right)\\right] = \\tfrac{\\pi(e^2 + 1)}{2}\\)."
    ],
    "origem": "gabarito",
    "valor": "pi*(e^2+1)/2",
    "gabarito": "\\(\\tfrac{\\pi(e^2+1)}{2}\\)",
    "obs": "O enunciado impresso diz \"\\(1 \\le y \\le e\\)\"; pela resposta do gabarito e pela região \\(0 \\le y \\le \\ln x\\), o correto é \\(1 \\le x \\le e\\)."
    },
    {
    "id": "lista-vi.q11b",
    "doc": "lista-vi",
    "num": "11",
    "item": "b",
    "pag": 3,
    "assunto": "Volumes de revolução",
    "atividade": "calc1-volume-revolucao",
    "enunciado": "Calcule o volume do sólido obtido pela rotação, em torno do eixo \\(y\\), do conjunto de todos os pares \\((x, y)\\) tais que \\(0 \\le x \\le 8\\) e \\(0 \\le y \\le \\sqrt[3]{x}\\).",
    "resposta": "\\(\\tfrac{768\\pi}{7}\\) u.v.",
    "passos": [
    "Cascas: \\(V = 2\\pi\\int_0^8 x\\cdot x^{1/3}dx = 2\\pi\\int_0^8 x^{4/3}dx\\).",
    "\\(2\\pi\\cdot\\tfrac37\\left[x^{7/3}\\right]_0^8 = \\tfrac{6\\pi}{7}\\cdot 128 = \\tfrac{768\\pi}{7}\\)."
    ],
    "origem": "gabarito",
    "valor": "768pi/7",
    "gabarito": "\\(\\tfrac{768\\pi}{7}\\)"
    },
    {
    "id": "lista-vi.q11c",
    "doc": "lista-vi",
    "num": "11",
    "item": "c",
    "pag": 3,
    "assunto": "Volumes de revolução",
    "atividade": "calc1-volume-revolucao",
    "enunciado": "Calcule o volume do sólido obtido pela rotação, em torno do eixo \\(y\\), do conjunto de todos os pares \\((x, y)\\) tais que \\(y^2 \\le 2x - x^2\\) e \\(y \\ge 0\\).",
    "resposta": "\\(\\pi^2\\) u.v.",
    "passos": [
    "\\(y^2 \\le 2x - x^2\\) é o disco \\((x - 1)^2 + y^2 \\le 1\\); com \\(y \\ge 0\\), a metade superior, para \\(0 \\le x \\le 2\\).",
    "Cascas: \\(V = 2\\pi\\int_0^2 x\\sqrt{2x - x^2}\\,dx\\). Com \\(u = x - 1\\): \\(2\\pi\\int_{-1}^1 (u + 1)\\sqrt{1 - u^2}du\\).",
    "A parte com \\(u\\) é ímpar e se anula; resta \\(2\\pi\\cdot\\tfrac\\pi2 = \\pi^2\\) (área do semicírculo unitário)."
    ],
    "origem": "gabarito",
    "valor": "pi^2",
    "gabarito": "\\(\\pi^2\\)"
    },
    {
    "id": "lista-vi.q11d",
    "doc": "lista-vi",
    "num": "11",
    "item": "d",
    "pag": 3,
    "assunto": "Volumes de revolução",
    "atividade": "calc1-volume-revolucao",
    "enunciado": "Calcule o volume do sólido obtido pela rotação, em torno do eixo \\(y\\), do conjunto de todos os pares \\((x, y)\\) tais que \\(0 \\le x \\le 2\\), \\(y \\ge \\sqrt{x - 1}\\) (quando \\(x \\ge 1\\)) e \\(0 \\le y \\le x^2\\).",
    "resposta": "\\(\\tfrac{88\\pi}{15}\\) u.v.",
    "passos": [
    "Para \\(0 \\le x \\le 1\\), a altura é \\(x^2\\); para \\(1 \\le x \\le 2\\), vai de \\(\\sqrt{x - 1}\\) até \\(x^2\\).",
    "Cascas: \\(V = 2\\pi\\left[\\int_0^1 x\\cdot x^2dx + \\int_1^2 x\\left(x^2 - \\sqrt{x - 1}\\right)dx\\right]\\).",
    "\\(\\int_0^1 x^3dx = \\tfrac14\\); \\(\\int_1^2 x^3dx = \\tfrac{15}{4}\\); \\(\\int_1^2 x\\sqrt{x - 1}\\,dx = \\tfrac{16}{15}\\) (com \\(u = x - 1\\)).",
    "\\(V = 2\\pi\\left(\\tfrac14 + \\tfrac{15}{4} - \\tfrac{16}{15}\\right) = 2\\pi\\cdot\\tfrac{44}{15} = \\tfrac{88\\pi}{15}\\)."
    ],
    "origem": "gabarito",
    "valor": "88pi/15",
    "gabarito": "\\(\\tfrac{88\\pi}{15}\\)",
    "obs": "O enunciado impresso diz \"\\(0 \\le y \\le y^2\\)\"; a leitura \\(0 \\le y \\le x^2\\) é a que reproduz a resposta do gabarito, \\(\\tfrac{88\\pi}{15}\\)."
    },
    {
    "id": "lista-vi.q12a",
    "doc": "lista-vi",
    "num": "12",
    "item": "a",
    "pag": 3,
    "assunto": "Comprimento de arco",
    "atividade": "calc1-comprimento-arco",
    "enunciado": "Determine o comprimento de arco da curva paramétrica \\(\\sigma(t) = (t\\cos t,\\ t\\operatorname{sen} t)\\), \\(t \\in [0, 4\\pi]\\).",
    "resposta": "\\(2\\pi\\sqrt{1 + 16\\pi^2} + \\tfrac12\\ln\\left(4\\pi + \\sqrt{1 + 16\\pi^2}\\right)\\) u.c.",
    "passos": [
    "\\(\\sigma'(t) = (\\cos t - t\\operatorname{sen} t,\\ \\operatorname{sen} t + t\\cos t)\\), e \\(|\\sigma'(t)|^2 = 1 + t^2\\).",
    "\\(L = \\int_0^{4\\pi}\\sqrt{1 + t^2}\\,dt = \\left[\\tfrac t2\\sqrt{1 + t^2} + \\tfrac12\\ln\\left(t + \\sqrt{1 + t^2}\\right)\\right]_0^{4\\pi}\\).",
    "\\(L = 2\\pi\\sqrt{1 + 16\\pi^2} + \\tfrac12\\ln\\left(4\\pi + \\sqrt{1 + 16\\pi^2}\\right) \\approx 80{,}82\\)."
    ],
    "origem": "gabarito",
    "valor": "2pi*sqrt(1+16pi^2)+ln(4pi+sqrt(1+16pi^2))/2",
    "gabarito": "\\(2\\pi\\sqrt{1 - 16\\pi^2} + \\tfrac12\\ln\\left|\\sqrt{1 - 16\\pi^2} + 4\\pi\\right|\\)",
    "obs": "No gabarito aparece \\(\\sqrt{1 - 16\\pi^2}\\), que não é um número real; o sinal correto dentro da raiz é \\(+\\).",
    "figura": "/listas/figuras/lista-vi-q12.png",
    "figuraLegenda": "Figuras da lista: a espiral do item a) e a hélice cônica do item b)."
    },
    {
    "id": "lista-vi.q12b",
    "doc": "lista-vi",
    "num": "12",
    "item": "b",
    "pag": 3,
    "assunto": "Comprimento de arco",
    "atividade": "calc1-comprimento-arco",
    "enunciado": "Determine o comprimento de arco da curva paramétrica \\(\\sigma(t) = (t\\cos t,\\ t\\operatorname{sen} t,\\ t)\\), \\(t \\in [0, 6\\pi]\\).",
    "resposta": "\\(3\\pi\\sqrt{2 + 36\\pi^2} + \\ln\\left(\\tfrac{6\\pi + \\sqrt{2 + 36\\pi^2}}{\\sqrt2}\\right)\\) u.c.",
    "passos": [
    "\\(|\\sigma'(t)|^2 = (\\cos t - t\\operatorname{sen} t)^2 + (\\operatorname{sen} t + t\\cos t)^2 + 1 = 2 + t^2\\).",
    "\\(L = \\int_0^{6\\pi}\\sqrt{2 + t^2}\\,dt = \\left[\\tfrac t2\\sqrt{2 + t^2} + \\ln\\left(t + \\sqrt{2 + t^2}\\right)\\right]_0^{6\\pi}\\).",
    "\\(L = 3\\pi\\sqrt{2 + 36\\pi^2} + \\ln\\left(\\tfrac{6\\pi + \\sqrt{2 + 36\\pi^2}}{\\sqrt2}\\right) \\approx 181{,}0\\)."
    ],
    "origem": "plataforma",
    "valor": "3pi*sqrt(2+36pi^2)+ln((6pi+sqrt(2+36pi^2))/sqrt(2))",
    "gabarito": "\\(3\\pi\\sqrt2\\left(\\sqrt{1 - 9\\pi^2} + \\tfrac12\\ln\\left|\\sqrt{1 + 9\\pi^2} + \\tfrac{3\\pi}{2}\\right|\\right)\\)",
    "obs": "A expressão do gabarito tem \\(\\sqrt{1 - 9\\pi^2}\\) (não real) e não pôde ser comparada; o valor aqui foi conferido por integração numérica.",
    "figura": "/listas/figuras/lista-vi-q12.png",
    "figuraLegenda": "Figuras da lista: a espiral do item a) e a hélice cônica do item b)."
    },
    {
    "id": "lista-vi.q13a",
    "doc": "lista-vi",
    "num": "13",
    "item": "a",
    "pag": 3,
    "assunto": "Comprimento de arco",
    "atividade": "calc1-comprimento-arco",
    "enunciado": "Esboce o gráfico da curva paramétrica \\(x = 2t + 1\\), \\(y = t - 1\\), \\(1 \\le t \\le 2\\), e determine seu comprimento de arco.",
    "resposta": "\\(\\sqrt5\\) u.c.",
    "passos": [
    "É um segmento de reta: \\(x' = 2\\), \\(y' = 1\\), velocidade \\(\\sqrt5\\).",
    "\\(L = \\int_1^2\\sqrt5\\,dt = \\sqrt5\\)."
    ],
    "origem": "gabarito",
    "valor": "sqrt(5)",
    "gabarito": "\\(\\sqrt5\\)"
    },
    {
    "id": "lista-vi.q13b",
    "doc": "lista-vi",
    "num": "13",
    "item": "b",
    "pag": 3,
    "assunto": "Comprimento de arco",
    "atividade": "calc1-comprimento-arco",
    "enunciado": "Esboce o gráfico da curva paramétrica \\(x = 3t\\), \\(y = 2t^{3/2}\\), \\(0 \\le t \\le 1\\), e determine seu comprimento de arco.",
    "resposta": "\\(4\\sqrt2 - 2\\) u.c.",
    "passos": [
    "\\(x' = 3\\), \\(y' = 3t^{1/2}\\): \\(\\sqrt{9 + 9t} = 3\\sqrt{1 + t}\\).",
    "\\(L = 3\\int_0^1\\sqrt{1 + t}\\,dt = 2\\left[(1 + t)^{3/2}\\right]_0^1 = 2(2\\sqrt2 - 1)\\)."
    ],
    "origem": "gabarito",
    "valor": "4sqrt(2)-2",
    "gabarito": "\\(4\\sqrt2 - 2\\)"
    },
    {
    "id": "lista-vi.q13c",
    "doc": "lista-vi",
    "num": "13",
    "item": "c",
    "pag": 3,
    "assunto": "Comprimento de arco",
    "atividade": "calc1-comprimento-arco",
    "enunciado": "Esboce o gráfico da curva paramétrica \\(x = 1 - \\cos t\\), \\(y = t - \\operatorname{sen} t\\), \\(0 \\le t \\le \\pi\\), e determine seu comprimento de arco.",
    "resposta": "\\(4\\) u.c.",
    "passos": [
    "\\(x' = \\operatorname{sen} t\\), \\(y' = 1 - \\cos t\\): \\(x'^2 + y'^2 = 2 - 2\\cos t = 4\\operatorname{sen}^2\\tfrac t2\\).",
    "\\(L = \\int_0^\\pi 2\\operatorname{sen}\\tfrac t2\\,dt = \\left[-4\\cos\\tfrac t2\\right]_0^\\pi = 4\\)."
    ],
    "origem": "gabarito",
    "valor": "4",
    "gabarito": "4 (listado em f)",
    "obs": "A questão 13 tem itens a) a e); no gabarito esta resposta aparece com a letra f)."
    },
    {
    "id": "lista-vi.q13d",
    "doc": "lista-vi",
    "num": "13",
    "item": "d",
    "pag": 3,
    "assunto": "Comprimento de arco",
    "atividade": "calc1-comprimento-arco",
    "enunciado": "Esboce o gráfico da curva paramétrica \\(x = \\tfrac{t^2}{2}\\), \\(y = \\tfrac25 t^{5/2}\\), \\(0 \\le t \\le 1\\), e determine seu comprimento de arco.",
    "resposta": "\\(\\tfrac{4}{15}(\\sqrt2 + 1)\\) u.c.",
    "passos": [
    "\\(x' = t\\), \\(y' = t^{3/2}\\): \\(\\sqrt{t^2 + t^3} = t\\sqrt{1 + t}\\).",
    "Com \\(u = 1 + t\\): \\(\\int_1^2 (u - 1)\\sqrt u\\,du = \\left[\\tfrac25u^{5/2} - \\tfrac23u^{3/2}\\right]_1^2 = \\tfrac{4\\sqrt2 + 4}{15}\\)."
    ],
    "origem": "plataforma",
    "valor": "4/15*(sqrt(2)+1)",
    "gabarito": "\\(\\tfrac45(\\sqrt2 + 1)\\)",
    "divergencia": true,
    "obs": "O gabarito traz \\(\\tfrac45(\\sqrt2 + 1) \\approx 1{,}93\\); a integral vale \\(\\tfrac{4}{15}(\\sqrt2 + 1) \\approx 0{,}644\\) (conferido numericamente). A diferença é um fator 3."
    },
    {
    "id": "lista-vi.q13e",
    "doc": "lista-vi",
    "num": "13",
    "item": "e",
    "pag": 3,
    "assunto": "Comprimento de arco",
    "atividade": "calc1-comprimento-arco",
    "enunciado": "Esboce o gráfico da curva paramétrica \\(x = e^t\\cos t\\), \\(y = e^t\\operatorname{sen} t\\), \\(0 \\le t \\le \\pi\\), e determine seu comprimento de arco.",
    "resposta": "\\(\\sqrt2(e^\\pi - 1)\\) u.c.",
    "passos": [
    "\\(x' = e^t(\\cos t - \\operatorname{sen} t)\\), \\(y' = e^t(\\operatorname{sen} t + \\cos t)\\): \\(x'^2 + y'^2 = 2e^{2t}\\).",
    "\\(L = \\int_0^\\pi\\sqrt2\\,e^tdt = \\sqrt2(e^\\pi - 1)\\)."
    ],
    "origem": "gabarito",
    "valor": "sqrt(2)*(e^pi-1)",
    "gabarito": "\\(\\sqrt2(e^\\pi - 1)\\)"
    },
    {
    "id": "lista-vi.q14a",
    "doc": "lista-vi",
    "num": "14",
    "item": "a",
    "pag": 3,
    "assunto": "EDOs separáveis",
    "atividade": "edt-campo-direcoes",
    "enunciado": "Determine as soluções, caso existam, da equação diferencial \\(\\dfrac{dx}{dt} = 1 - x^2\\).",
    "resposta": "\\(\\tfrac12\\ln\\left|\\tfrac{1 + x}{1 - x}\\right| = t + c\\), ou \\(x = \\tfrac{Ce^{2t} - 1}{Ce^{2t} + 1}\\); além das soluções constantes \\(x = 1\\) e \\(x = -1\\).",
    "passos": [
    "Soluções constantes: \\(1 - x^2 = 0\\) dá \\(x = \\pm1\\).",
    "Para \\(x \\ne \\pm1\\), separe: \\(\\tfrac{dx}{1 - x^2} = dt\\). Frações parciais: \\(\\tfrac{1}{1 - x^2} = \\tfrac12\\left(\\tfrac{1}{1 + x} + \\tfrac{1}{1 - x}\\right)\\).",
    "Integrando: \\(\\tfrac12\\left(\\ln|1 + x| - \\ln|1 - x|\\right) = t + c\\).",
    "Verificação: derivando \\(x = \\tfrac{Ce^{2t} - 1}{Ce^{2t} + 1}\\) obtém-se \\(x' = \\tfrac{4Ce^{2t}}{(Ce^{2t} + 1)^2} = 1 - x^2\\)."
    ],
    "origem": "plataforma",
    "estudo": true,
    "gabarito": "\\(\\tfrac12(\\ln|1 + x| - \\ln|1 - x|) = t + c\\)",
    "obs": "O gabarito não menciona as soluções constantes \\(x = \\pm1\\), perdidas ao dividir por \\(1 - x^2\\)."
    },
    {
    "id": "lista-vi.q14b",
    "doc": "lista-vi",
    "num": "14",
    "item": "b",
    "pag": 3,
    "assunto": "EDOs separáveis",
    "atividade": "edt-campo-direcoes",
    "enunciado": "Determine as soluções, caso existam, da equação diferencial \\(\\dfrac{dy}{dx} = y + 1\\).",
    "resposta": "\\(|y + 1| = Ke^{x}\\), isto é, \\(y = -1 + Ce^x\\) (com \\(C = 0\\) incluindo a solução constante \\(y = -1\\)).",
    "passos": [
    "Solução constante: \\(y = -1\\).",
    "Separe: \\(\\tfrac{dy}{y + 1} = dx\\), logo \\(\\ln|y + 1| = x + c\\) e \\(|y + 1| = e^ce^x\\).",
    "Tirando o módulo, \\(y = -1 + Ce^x\\) com \\(C\\) real qualquer.",
    "Verificação: \\(y' = Ce^x = y + 1\\)."
    ],
    "origem": "plataforma",
    "estudo": true,
    "gabarito": "\\(|y + 1| = e^x + c\\)",
    "obs": "O gabarito escreve \\(|y + 1| = e^x + c\\); o correto é \\(|y + 1| = e^{x + c} = Ke^x\\) (a constante multiplica, não soma)."
    },
    {
    "id": "lista-vi.q14c",
    "doc": "lista-vi",
    "num": "14",
    "item": "c",
    "pag": 3,
    "assunto": "EDOs separáveis",
    "atividade": "edt-campo-direcoes",
    "enunciado": "Determine as soluções, caso existam, da equação diferencial \\(\\dfrac{dx}{dt} = t(x - 1)\\).",
    "resposta": "\\(x = 1 + Ce^{t^2/2}\\) (inclui \\(x = 1\\) com \\(C = 0\\)).",
    "passos": [
    "Solução constante: \\(x = 1\\).",
    "Separe: \\(\\tfrac{dx}{x - 1} = t\\,dt\\), logo \\(\\ln|x - 1| = \\tfrac{t^2}{2} + c\\).",
    "\\(x = 1 + Ce^{t^2/2}\\).",
    "Verificação: \\(x' = Cte^{t^2/2} = t(x - 1)\\)."
    ],
    "origem": "plataforma",
    "estudo": true,
    "gabarito": "\\(x = c\\cdot e^{t^2/2} + 1\\)"
    },
    {
    "id": "lista-vi.q14d",
    "doc": "lista-vi",
    "num": "14",
    "item": "d",
    "pag": 3,
    "assunto": "EDOs separáveis",
    "atividade": "edt-campo-direcoes",
    "enunciado": "Determine as soluções, caso existam, da equação diferencial \\(\\dfrac{dx}{dt} = tx^2\\).",
    "resposta": "\\(x = -\\dfrac{2}{t^2 + C}\\), além da solução constante \\(x = 0\\).",
    "passos": [
    "Solução constante: \\(x = 0\\).",
    "Separe: \\(\\tfrac{dx}{x^2} = t\\,dt\\), logo \\(-\\tfrac1x = \\tfrac{t^2}{2} + c\\).",
    "Isolando: \\(x = -\\tfrac{1}{t^2/2 + c} = -\\tfrac{2}{t^2 + C}\\), com \\(C = 2c\\).",
    "Verificação: \\(x' = \\tfrac{4t}{(t^2 + C)^2} = t\\cdot\\tfrac{4}{(t^2 + C)^2} = tx^2\\)."
    ],
    "origem": "plataforma",
    "estudo": true,
    "gabarito": "\\(x = -\\tfrac{2}{t^2} + c\\)",
    "obs": "O gabarito traz \\(x = -\\tfrac{2}{t^2} + c\\), que não satisfaz a equação para \\(c \\ne 0\\); a constante deve ficar no denominador: \\(x = -\\tfrac{2}{t^2 + C}\\)."
    },
    {
    "id": "lista-vi.q14e",
    "doc": "lista-vi",
    "num": "14",
    "item": "e",
    "pag": 3,
    "assunto": "EDOs separáveis",
    "atividade": "edt-campo-direcoes",
    "enunciado": "Determine as soluções, caso existam, da equação diferencial \\(\\dfrac{dy}{dx} = 1 + y^2\\).",
    "resposta": "\\(y = \\operatorname{tg}(x + c)\\).",
    "passos": [
    "Não há soluções constantes, pois \\(1 + y^2 > 0\\).",
    "Separe: \\(\\tfrac{dy}{1 + y^2} = dx\\), logo \\(\\operatorname{arctg} y = x + c\\).",
    "\\(y = \\operatorname{tg}(x + c)\\), definida em intervalos de comprimento \\(\\pi\\).",
    "Verificação: \\(y' = \\sec^2(x + c) = 1 + \\operatorname{tg}^2(x + c)\\)."
    ],
    "origem": "plataforma",
    "estudo": true,
    "gabarito": "\\(y = \\operatorname{tg}(x + c)\\)"
    },
    {
    "id": "lista-vi.q14f",
    "doc": "lista-vi",
    "num": "14",
    "item": "f",
    "pag": 3,
    "assunto": "EDOs separáveis",
    "atividade": "edt-campo-direcoes",
    "enunciado": "Determine as soluções, caso existam, da equação diferencial \\(\\dfrac{dx}{dt} = \\dfrac{x}{t},\\ t > 0\\).",
    "resposta": "\\(x = Ct\\), com \\(C\\) real.",
    "passos": [
    "Solução constante: \\(x = 0\\).",
    "Separe: \\(\\tfrac{dx}{x} = \\tfrac{dt}{t}\\), logo \\(\\ln|x| = \\ln t + c\\) e \\(|x| = e^ct\\).",
    "\\(x = Ct\\) (\\(C = 0\\) dá a solução constante).",
    "Verificação: \\(x' = C = \\tfrac{Ct}{t} = \\tfrac xt\\)."
    ],
    "origem": "plataforma",
    "estudo": true,
    "gabarito": "\\(x = c\\cdot t\\)"
    }
    ]
};
