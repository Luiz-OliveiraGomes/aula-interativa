# Resoluções do livro de Cálculo III no Aula Assistente (cap. 2 a 8)

Em 20/12/2026, o Luiz pediu, em mensagem de voz, que os exercícios dos capítulos 2 a 8 do livro *Cálculo III: Funções de Várias Variáveis* (Villanueva e Carrion, UFRN, 2024) fossem resolvidos "com base nas resoluções que tem no livro" (o gabarito, pp. 435-478) e entregues ao Aula Assistente como contexto. O pedido vale como a confirmação que o `docs/pedido-codex-livro-calc3.md` exigia para pôr conteúdo do livro nos materiais do assistente.

## O que foi feito

- Fontes em `assistente/materiais/fontes/livro-calc3/` (14 arquivos `.md`), convertidas em `assistente/materiais/livro-c3-*.json` (139 itens) por `node tools/assistente-transcricao.cjs assistente/materiais/fontes/livro-calc3`.
- Ids com prefixo `lv-c<capítulo>-…`. Cada capítulo tem um item `lv-cN-metodos` (roteiro) e itens de exercício agrupados (por exemplo `lv-c5-ex5-44-46`). Todos com `revisado: false` e selo "não revisada pelo professor".
- Disciplina: capítulos 2 a 5 como "Cálculo II", 6 a 8 como "Cálculo III".
- Cada resolução segue o estilo do `AGENTS.md`: estratégia, passos, resposta e, quando o resultado difere do gabarito impresso, "Atenção ao gabarito do livro".
- Os valores foram conferidos por integração numérica em Node (a conferência não está no repositório).
- Testes: `tests/check-assistente.php`, `tests/check-assistente.cjs` e `tests/check-assistente-anexos.php` passam.
  - A busca por "fluxo para fora pela superfície fechada com Gauss" deixou de achar o guia de divergência entre os 2 primeiros, por causa da mudança do BM25 com o acervo maior. Foi acrescentado "para fora" às palavras de `calculo-varias-guia-divergencia` em `calculo-varias-guia.json`.

## O que falta (Codex)

1. Reindexar com `php tools/assistente-indexar.php materiais`, para criar os vetores dos 139 itens novos (não foi feito, porque exige a chave).
2. Subir os JSON pelo MCP.
3. Se quiser, revisar com o professor os itens marcados "Atenção ao gabarito".

## Itens que dependem do que o livro tem e as fontes não

- 5.20 (figura 5.84), 5.35.2 e 5.35.3 (leitura do limite \(r\le H/\cos\theta\) e da figura 5.87), 5.26 (figura 5.86).
- 6.23, 7.15 e 7.24 remetem a exemplos (5.40, 7.27, 6.34) que não estavam nos arquivos consultados: o item só dá o método.
- 7.23 está impresso como hiperboloide, sem altura. O item resolve o cone.
- 3.35, 4.9 e 4.23 (veja os próprios itens) usam exemplos do livro.
- Os capítulos 3, 4 e 6 já têm resoluções do professor nas listas `fontes/c3`; os valores conferem onde se cruzam (por exemplo 6.18.2, que o professor também anotou como "diferente do gabarito").

## Erros do gabarito impresso encontrados

Lista curta; cada item tem a explicação no próprio texto.

- Cap. 2: 2.1.5, 2.4(g)(h), 2.5.1, 2.6.1, 2.8.6, 2.13 (itens 3, 8, 11 e 17), 2.18.3.
- Cap. 3: 3.9, 3.17, 3.30, 3.34, 3.43b.
- Cap. 4: 4.4.7, 4.4.8, 4.8.5.
- Cap. 5: 5.6(a), 5.12(a) e (e), 5.19, 5.30 (forma), 5.31(4) e (6), 5.32 (1 e 3), 5.33.3, 5.35.4, 5.38 (lista com 5 valores e o item 1), 5.45 (−6), 5.53.2, 5.60.
- Cap. 6: 6.2 (impressão), 6.15.3 (expoentes), 6.18.2.
- Cap. 7: 7.12(b), 7.23, 7.26(a), 7.32(c), 7.35.
- Cap. 8: 8.4.1, 8.10.5, 8.13(c), 8.14 (itens 1 e 2), 8.20, 8.21, 8.23.1, 8.25, 8.27, 8.28.
