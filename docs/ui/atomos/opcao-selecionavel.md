# Átomo: Opção selecionável

> **Status:** DO-2 (2026-11-05): papel `radio` decidido (UX-B), estados de pressionado e foco (I-14), cor da não selecionada (I-02), anel com token (I-13). **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)).

**Objetivo:** escolher um valor entre poucos, vendo a opção. Duas variações: amostra de cor e opção de ícone. Sempre dentro de um [grupo de seleção](../moleculas/grupo-de-selecao.md).

## Anatomia
1. Alvo tocável (contêiner).
2. Conteúdo: a cor (amostra) ou o ícone (opção de ícone).
3. Indicador de seleção.

## Variações

| | Amostra de cor (`swatch`) | Opção de ícone (`icon`) |
|---|---|---|
| Tamanho | `size.swatch` (44 × 44), círculo (`radius.full`) | Altura `size.control-xl` (56); largura = 1/5 da grade (≈ 62 no quadro de 390) |
| Fundo | `color.list.<cor>.fill` | Não selecionada: `color.surface-sunken`; selecionada: `color.list.current.fill` |
| Borda | Nenhuma | `border.hairline`: não selecionada `color.border`; selecionada `color.list.current.fill` |
| Conteúdo | — | Ícone de lista, `icon.size.xl`: não selecionada `color.text-secondary` (I-02); selecionada `color.on-color` |
| Indicador de seleção | Anel duplo: folga `ring.selected.gap` em `color.ring-gap` (nunca `#FFFFFF` fixo; I-13) + anel `ring.selected.width` em `color.list.<cor>.accent` | Fundo preenchido com a cor escolhida + ícone branco |

`color.list.current` aqui é a cor escolhida no seletor de cor, não a de uma lista existente.

## Estados

| Estado | Protótipo | Regra |
|---|---|---|
| Não selecionada | Como acima | — |
| Selecionada | Como acima | Só uma por grupo; papel `radio` + `selected` (no protótipo, `role="radio"` + `aria-checked`, no lugar de `aria-pressed`) |
| Pressionado | — | `opacity.pressed` |
| Foco | — | Anel de foco por fora do anel de seleção (na amostra) |
| Desativado / erro | Não existem | — |

## Acessibilidade
- Rótulo: nome da cor ("Azul"…) ou do ícone ("Carrinho", "Maleta", "Avião", "Livro", "Casa", "Coração", "Haltere", "Estudos", "Remédio", "Presente").
- Protótipo: botão com `aria-pressed`. **Recomendação para o app:** papel `radio` com `accessibilityState={{ selected }}`, dentro de um grupo com papel `radiogroup` e o rótulo do grupo ("Cor", "Ícone"). Assim o leitor anuncia "1 de 5, selecionado".
- Alvos: 44 × 44 (amostra) e ≈ 62 × 56 (ícone) ✅.
- A seleção não depende só de cor: amostra tem anel; ícone tem fundo preenchido e muda a cor do traço.
- Contraste: anel da amostra ≥ 3:1 contra a folga (= superfície) em todas as cores; ícone não selecionado 5,70:1 (`text-secondary` sobre `surface-sunken`); selecionado ≥ 4,5:1.

## Quando usar / não usar
- Usar para 2 a ~10 opções visuais.
- Não usar para ações (isso é [botão](botao.md)).

## Onde aparece
Nova lista: Cor (l. 160), Ícone (l. 169).
