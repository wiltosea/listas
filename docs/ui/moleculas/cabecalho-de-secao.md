# Molécula: Cabeçalho de seção recolhível ("Concluídos (n)")

> **Status:** DO-2 (2026-11-05), **novo**: substitui o título fixo "Concluídos" (`text.overline`) do protótipo. Fontes: [UX-A §4.4 e §4.5](../../ux/PO-007-012-dentro-da-lista.md), PO-010, PO-012. Textos: W-1 (`concluidos.*`).

**Objetivo:** mostrar quantos itens estão concluídos e deixar a pessoa recolher ou abrir a seção com um toque. O estado é lembrado por lista.

## Anatomia
1. Botão de linha inteira.
2. Título com contagem: "Concluídos ({n})".
3. Ícone de estado à direita: `chevron-down` (aberta) / `chevron-right` (recolhida).

## Medidas e tokens

| Parte | Valor |
|---|---|
| Largura | A da lista inteira (alvo de toque de borda a borda) |
| Altura | mínimo `size.touch-min` (44) |
| Padding horizontal | `space.xs`, com margem horizontal −`space.xs`, para o texto alinhar com a borda dos itens |
| Distância do último pendente | `space.md` acima (somado ao gap da lista, `space.xs`) |
| Título | `text.callout-strong`, `color.text-secondary`, caixa normal (sem maiúsculas) |
| Ícone | `icon.size.md`, `icon.stroke`, `color.text-secondary`, decorativo |
| Fundo | transparente (sobre `color.background`) |
| Raio (pressionado/foco) | `radius.sm` |

## Estados

| Estado | Visual | Comportamento |
|---|---|---|
| Aberta (padrão) | `chevron-down` | Itens concluídos e [ações em lote](acoes-em-lote.md) visíveis abaixo |
| Recolhida | `chevron-right` | Itens e ações somem da tela e da árvore de acessibilidade; a contagem fica |
| Trocar de estado | ícone troca na hora | `duration.instant` (sem rotação nem deslocamento animado); estado gravado na hora, por lista |
| Pressionado | `opacity.pressed` | — |
| Foco | anel de foco | — |
| Item concluído chegando com a seção recolhida | só a contagem muda | A seção **não** abre sozinha |
| Sem concluídos | O cabeçalho não existe | — |

## Acessibilidade
- Papel `button`; `accessibilityState={{ expanded }}`; rótulo "Concluídos, {n} itens" / "Concluídos, 1 item" (W-1). O sistema fala "expandido/recolhido".
- `accessibilityActions`: "Desmarcar todos" e "Limpar concluídos", disponíveis **com a seção aberta ou recolhida** (W-1 `concluidos.acao.*`).
- Contraste do título 5,70:1 sobre `color.background` (claro) / 7,95:1 (escuro).
- O estado não depende de cor: ícone + estado anunciado.

## Quando usar / quando não usar
- Usar para a seção "Concluídos". Se um dia houver outra seção recolhível, reaproveitar este componente.
- Não usar como menu nem para navegar para fora da lista (D-003).

## Onde aparece
Dentro da lista, entre pendentes e concluídos ([lista de itens](../organismos/lista-de-itens.md)).
