# Átomo: Checkbox (círculo de concluir)

> **Status:** DO-2 (2026-11-05): alvo na altura toda (UX-A D5), check Lucide com traço 2 (I-10), fundo do concluído = superfície (I-12), tempos de conclusão. **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)).

**Objetivo:** marcar e desmarcar um item como concluído com um toque.

## Anatomia
1. Alvo de toque transparente: `size.check-target` (52) de largura × altura toda da linha.
2. Círculo de `size.check` (24), centro a 30 da borda esquerda e na altura da primeira linha do texto.
3. Check (`check`, `icon.size.sm`, `icon.stroke`), só no concluído.

## Tokens

| Estado | Círculo | Check |
|---|---|---|
| Pendente | Sem preenchimento, `border.thick` em `color.list.current.accent` | — |
| Concluído | `color.list.current.fill` | `color.on-color` |

Raio `radius.full`. O check era 14 com traço 3 (desenhado à mão); passa a Lucide 18 com traço 2.

## Estados

| Estado | Regra |
|---|---|
| Normal (pendente / concluído) | Como acima |
| Marcado agora | Marcação **na hora**; o item fica `duration.done-hold` no lugar ([padroes §6](../padroes.md#6-concluir-d-007-d-025-ux-a-44)) |
| Pressionado | `opacity.pressed` só no círculo |
| Foco | Anel de foco no alvo |
| Com item aberto ou em edição | O toque só fecha (D-006, UX-A §3.1) |
| Logo após um deslize | Ignora o toque que encerra o deslize |
| Desativado / erro | Não existem |

## Acessibilidade
- No app, o círculo **não** é elemento próprio: o item inteiro é o `checkbox` (ver [item da lista](../moleculas/item-da-lista.md)). No protótipo, o botão do círculo tem rótulo "Concluir {item}" / "Desmarcar {item}" (W-1; troca "Reabrir").
- Alvo 52 × ≥ 54 ✅. Traço do círculo ≥ 3:1 (mínimo Laranja 4,50:1 sobre `surface`); check branco ≥ 4,5:1.
- O estado não depende só de cor: check + riscado + seção.

## Quando usar / quando não usar
- Só na linha de item. Não usar quadrado.

## Onde aparece
Dentro da lista, em cada item.
