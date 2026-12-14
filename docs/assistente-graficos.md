# Aula Assistente: gráficos exatos na resposta

Pedido do Luiz em 14/12/2026, escrito pelo Claude Code para o Codex. A implementação está em `js/assistente-graficos.js` e a integração em `js/assistente.js` e `assistente/lib.php`.

## O que o Luiz quer

O assistente deve poder **mostrar gráficos matemáticos** na resposta. Exemplos:
- "esboce a região entre y = x² e y = 2x";
- "mostre a reta tangente a y = x² em x = 1";
- "desenhe o paraboloide z = x² + y²".

O Luiz escolheu **gráficos exatos, desenhados pelo próprio site com a AulaGraph**, e não imagens de um modelo gerador de imagens. Esses modelos erram eixos, curvas e fórmulas, e custam mais.

## Como encaixar no que já existe

- **Ferramenta:** o assistente já tem ferramentas que o modelo chama e que rodam no navegador. Por exemplo, `analisar_serie` é declarada em `assistente_ferramentas()` (`assistente/lib.php`) e executada em `js/assistente.js` (mapa de ferramentas, perto da linha 157). Crie do mesmo jeito uma ferramenta **`desenhar_grafico`**:
  - o modelo manda uma "receita" do gráfico em JSON;
  - o navegador desenha o gráfico dentro do balão da resposta;
  - o navegador devolve ao modelo um resumo curto, como "gráfico desenhado: 2 curvas, região sombreada em [0, 2]" ou o erro de validação, para ele poder corrigir.
- **Desenho em 2D:** `js/aula-graph/plano.js` (`criar(canvas, opcoes)`) já tem as camadas `funcao`, `parametrica`, `area` (região entre f e g em [a, b]), `tangente`, `riemann`, `campo`, `niveis`, `segmento`, `ponto` e `texto`, além de grade, eixos, tema escuro, arraste e zoom.
- **Desenho em 3D:** `js/aula-graph/espaco.js` usa o Three.js r88 local, que já está no site.
- **Expressões:** use `js/aula-graph/expr.js` para ler as expressões, como já fazem as atividades. **Nunca use `eval` nem `new Function`** com texto vindo do modelo.

## Receita proposta (validar com cuidado)

```json
{
  "tipo": "2d",
  "titulo": "Região entre y = x² e y = 2x",
  "vista": { "x": [-1, 3], "y": [-1, 5] },
  "camadas": [
    { "tipo": "funcao", "expr": "x^2", "rotulo": "y = x^2" },
    { "tipo": "funcao", "expr": "2*x", "rotulo": "y = 2x" },
    { "tipo": "area", "f": "2*x", "g": "x^2", "a": 0, "b": 2 },
    { "tipo": "ponto", "x": 2, "y": 4, "rotulo": "(2, 4)" }
  ]
}
```

- **Gráficos 2D:** camadas `funcao`, `parametrica` (x(t), y(t), intervalo de t), `polar`, `area`, `tangente`, `ponto`, `segmento`, `texto` e `campo` (campo vetorial).
- **Gráficos 3D:** `"tipo": "3d"`, com as camadas `superficie` (z = f(x, y) num domínio), `curva` (r(t)), `ponto` e `vetor`.
- **Limites:**
  - até 8 camadas;
  - expressões com no máximo 200 caracteres e só com o que `expr.js` aceita;
  - números finitos, intervalos com mínimo menor que o máximo e vista com tamanho razoável;
  - rótulos curtos, como texto simples ou TeX simples.

  Uma receita que não passar na validação não desenha nada e devolve o erro ao modelo.

## Na tela

- **Posição:** o gráfico aparece no balão, depois do texto, com altura de 260 a 320 px no painel flutuante e maior na página do chat. Abaixo dele, uma legenda curta com o título e as cores.
- **Interação:** dá para arrastar e dar zoom no 2D e girar o 3D. O botão "Ampliar" abre o gráfico maior.
- **Visual:** respeita o tema escuro e a largura do celular.
- **Nova aba:** a receita é guardada na conversa, para o gráfico reaparecer quando a conversa passar para a nova aba ("Abrir em nova aba") e quando o histórico for recarregado.
- **Acessibilidade:** o `aria-label` do canvas descreve o gráfico pelo título e pelas camadas.

## Instruções ao modelo

Acrescente ao prompt de sistema (`assistente/lib.php`, perto da linha 597):
- use `desenhar_grafico` quando um desenho ajudar a entender, como regiões de integração, retas tangentes, curvas de nível, superfícies e campos, ou quando o aluno pedir;
- não desenhe em toda resposta;
- confira se o gráfico mostra o que o texto diz, com os mesmos limites e os mesmos pontos de interseção.

## Testes

- **Teste Node** (no estilo dos `tests/*.cjs`) da validação da receita:
  - aceita os exemplos acima;
  - recusa camadas demais, expressão longa, `NaN` e `Infinity`, intervalos invertidos e tipos desconhecidos;
  - recusa texto que tente executar código, como `constructor`, `alert(1)` ou `__proto__`.
- **No navegador**, no 8081, com chamadas simuladas da ferramenta (sem gastar a API): 2D e 3D, tema escuro, celular e passagem para a nova aba.
- **Teste real:** só com o Luiz, porque usa a chave.

A verificação local no 8081 usou uma resposta simulada com a região entre a parábola e a reta, um paraboloide e uma receita inválida. Também foram conferidos o tema escuro, a ampliação, a largura de 375 px, a transferência para outra aba, o recarregamento das receitas e a limpeza em **Nova conversa**.

## Versões e documentação

- Suba `assistente.js?v=` e `assistente.css?v=` com `tools/assistente-paginas.cjs`.
- Atualize `docs/assistente.md` e a lista "O que falta" do `AGENTS.md`.
- Não faça commit sem o Luiz pedir.
