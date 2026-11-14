# Molécula: Grupo de seleção (cor e ícone)

> **Status:** DO-2 (2026-11-05): grupo de opção única (UX-B), pré-seleção variada (PO-011, D-026, D-PO-04), gaps na escala (I-07), cor do rótulo (I-02). **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)).

**Objetivo:** escolher a cor e o ícone de uma lista nova; os dois já vêm escolhidos e trocar é opcional.

## Anatomia
1. Rótulo do grupo (`text.label`, `color.text-secondary`): "Cor" ou "Ícone".
2. Conjunto de [opções selecionáveis](../atomos/opcao-selecionavel.md).

## Variações

| Variação | Opções | Arranjo | Gap rótulo ↔ opções | Gap entre opções |
|---|---|---|---|---|
| `color` | 5 amostras | Linha que quebra | `space.sm` | `space.sm` (era 14) |
| `icon` | 10 opções de ícone | Grade de 5 colunas iguais, 2 linhas | `space.sm` | `space.xs` (era 10) |

A opção de ícone selecionada usa a cor escolhida no grupo de cor.

## Estados
- Sempre há exatamente uma opção selecionada em cada grupo.
- **Ao abrir a Nova lista:** cor e ícone pela D-PO-04, calculados a cada abertura sobre as listas existentes (cor e ícone independentes). Nada da abertura anterior é guardado.
- Trocar a cor recolore a opção de ícone selecionada e a prévia na hora.
- **Não** mostrar quais opções estão "em uso" (sem selos, riscos ou contadores; UX-B).

## Acessibilidade
- Grupo com papel `radiogroup` e rótulo "Cor"/"Ícone"; opções `radio` com nome, estado selecionado e posição ("Azul, selecionado, 1 de 5"). Se a plataforma não falar a posição, rótulo com "{i} de 5" (W-1).
- No protótipo: `role="radiogroup"` com `aria-labelledby` no rótulo, opções `role="radio"` com `aria-checked` (troca o `aria-pressed`).
- Alvos ≥ 44 × 44.

## Quando usar / quando não usar
- Escolhas visuais curtas (até ~10 opções).

## Onde aparece
Nova lista.
