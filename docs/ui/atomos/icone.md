# Átomo: Ícone

> **Status:** DO-2 (2026-11-05): todos os ícones de interface passam a Lucide com `icon.stroke` 2 (I-10 decidido); novos: `chevron-down` (seção Concluídos). A **versão** da Lucide ainda aguarda o usuário: ver os dois caminhos em [assets.md §3](../frontend/assets.md#3-estratégia-de-ícones-dois-caminhos-aguarda-o-usuário).

**Objetivo:** reforçar uma ação ou identificar uma lista. Sempre Lucide, mesmo traço.

## Anatomia
1. Grade 24 × 24, só traço, pontas e junções arredondadas.
2. Cor do traço herdada do contexto (token de texto ou `color.on-color`).

## Variações

| Variação | Ícones | Tamanho | Traço | Cor |
|---|---|---|---|---|
| Ícone de lista | Os 10 de [assets.md §1](../frontend/assets.md#1-ícones-das-listas) | `lg` (ladrilho 44), `md` (ladrilho 36), `xl` (grade) | `icon.stroke` | `color.on-color` no ladrilho e na opção selecionada; `color.text-secondary` na não selecionada |
| Ícone de interface | ver tabela abaixo | `xs` a `lg` | `icon.stroke` | a do texto ao lado |

| Uso | Ícone Lucide | Token | Cor |
|---|---|---|---|
| Chevron do cartão | `chevron-right` | `icon.size.md` | `color.text-secondary` |
| Seção "Concluídos" aberta / recolhida | `chevron-down` **(novo)** / `chevron-right` | `icon.size.md` | `color.text-secondary` |
| Voltar de "Sair da lista" | `chevron-left` | `icon.size.lg` | `color.text` |
| Selo "Modo foco" | `lock` | `icon.size.xs` | `color.text-secondary` |
| Check do círculo concluído | `check` | `icon.size.sm` (era 14, traço 3) | `color.on-color` |
| Editar (deslize) | `pencil` | `icon.size.sm` | `color.on-color` |
| Apagar (deslize) | `trash` (caminho A) / `trash-2` (caminho B) | `icon.size.sm` | `color.on-color` |
| Apagar (edição) | o mesmo de cima | `icon.size.sm` | `color.danger-text` |
| "+" (botão principal e adicionar) | `plus` | `md` / `lg` | `color.button-primary-text` / `color.on-color` |

## Estados
Segue o componente que o contém.

## Acessibilidade
- Sempre decorativo (`accessible={false}`); quem tem rótulo é o pai.
- ≥ 3:1 contra o fundo imediato.
- Ícone nunca é a única forma de informar algo.

## Quando usar / quando não usar
- Só Lucide da versão registrada em `assets.md`. Não misturar traços nem desenhar ícones à mão.

## Onde aparece
Todas as telas.
