# Organismo: Barra inferior

> **DO-4 (2026-11-16):** "Editar lista" e "Lixeira" **não têm barra inferior** (não há ação principal); no Início, o aviso de lista apagada fica `space.xs` acima da barra "Nova lista".
> **Status:** DO-2 (2026-11-05): base unificada (I-08), padding com teclado aberto, gap do campo na escala (I-07). **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)).

**Objetivo:** manter a ação principal da tela sempre ao alcance do polegar, fixa embaixo e acima do teclado.

## Anatomia
1. Contêiner fixo no fim da tela.
2. Conteúdo: um [botão `primary`](../atomos/botao.md) **ou** o [campo de novo item](../moleculas/campo-novo-item.md).

## Variações

| Variação | Tela | Conteúdo | Fundo | Divisória | Padding lateral |
|---|---|---|---|---|---|
| `action` | Início | "Nova lista" (com "+") | `color.background` | nenhuma | `space.screen` |
| `action` | Nova lista | "Criar e abrir lista" | `color.surface` | nenhuma | `space.screen` |
| `input` | Dentro da lista | Campo de novo item + "+" | `color.surface` | `border.hairline` `color.border` em cima | `space.md` |

Padding vertical (todas):

| Situação | Em cima | Embaixo |
|---|---|---|
| Teclado fechado | `space.sm` | `safe.bottom` + `space.sm` (protótipo: 32 nas três; a da lista era 28) |
| Teclado aberto | `space.xs` | `space.xs` |

Alturas com teclado (medição a 360 × 640): `input` 65; `action` 72.

**Protótipo (UI-1):** a barra fica sempre com 12 em cima e 32 embaixo. O protótipo não simula o teclado, então o padding `space.xs` / `space.xs` com o teclado aberto é critério **[app]** (D3-3 no README).

## Estados
- Com o teclado aberto, a barra sobe junto (Android `adjustResize`; iOS `KeyboardAvoidingView` ou equivalente). Essencial para a adição rápida (D-005) e para "Criar" ficar visível (UX-B).
- Na lista e no Início, o [aviso com ação](../moleculas/aviso-com-acao.md) fica `space.xs` acima da barra (na lista, sobe com ela).

## Acessibilidade
- Último grupo na ordem de leitura de cada tela (na lista, depois do aviso).

## Quando usar / quando não usar
- Uma barra por tela, com uma ação. Não empilhar duas barras. Telas sem ação principal (Editar lista, Lixeira) não têm barra: não criar uma só para segurar "Apagar lista" ou "Esvaziar lixeira" (ficariam acima do teclado e na zona do polegar; UX-D C2, UX-E L9).

## Onde aparece
Início (l. 47-52), Dentro da lista (l. 133-138), Nova lista (l. 189-191), versão atual.
