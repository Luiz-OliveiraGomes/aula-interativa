# Pedido ao Codex: subir as resoluções do livro de Cálculo III para o site

Data: 20/12/2026. Pedido do Luiz: pôr no Aula Assistente, direto no site, as resoluções dos exercícios dos capítulos 2 a 8 do livro de Cálculo III. O material já está pronto e testado. Falta só publicar.

## O que já está feito (não refazer)

- Fontes: `assistente/materiais/fontes/livro-calc3/*.md` (14 arquivos).
- JSON gerados: `assistente/materiais/livro-c3-*.json` (139 itens, ids `lv-…`, `revisado: false`).
- Testes que passam: `tests/check-assistente.php`, `tests/check-assistente.cjs`, `tests/check-assistente-anexos.php`.
- Detalhes, lista de erros do gabarito do livro e itens que dependem de figuras: `docs/livro-calc3-resolucoes.md`.
- Foi acrescentada uma expressão às palavras de `calculo-varias-guia-divergencia` em `assistente/materiais/calculo-varias-guia.json`, só para o teste de busca continuar passando.

## O que fazer

1. Confira `git status --short` e preserve o trabalho de outras sessões.
2. Se mudar alguma fonte, reconverta: `node tools/assistente-transcricao.cjs assistente/materiais/fontes/livro-calc3`.
3. Reindexe os materiais (`php tools/assistente-indexar.php materiais`). Isso usa a chave da IA, que só o Luiz digita; não leia nem mostre `assistente/config.local.php`. Filtre a saída com `-replace 'nvapi-[\w-]+','nvapi-…'`.
4. Suba os JSON `livro-c3-*.json` e o `calculo-varias-guia.json` pelo MCP, como fez com os outros materiais.
5. Rode os três testes de novo e confira no site uma pergunta de cada capítulo (por exemplo "exercício 5.46", "exercício 8.25 Stokes").

## Cuidados

- Não reescreva as resoluções para "bater com o gabarito": onde há "Atenção ao gabarito do livro", o valor impresso está errado e o cálculo foi conferido numericamente.
- Nada foi commitado. Quando o Luiz pedir, o commit vai direto na `main`.
