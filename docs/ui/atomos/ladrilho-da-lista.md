# Átomo: Ladrilho da lista

> **Status:** DO-2 (2026-11-05): raio do `md` passa a `radius.sm` (I-06). Resto sem mudança.

**Objetivo:** identificar uma lista pela cor e pelo ícone (substituiu a letra inicial; D-008).

## Anatomia
1. Quadrado de cantos arredondados, preenchido com a cor da lista.
2. Ícone da lista centralizado, branco ([icone.md](icone.md)).

## Tokens
- Fundo: `color.list.<cor>.fill`
- Ícone: `color.on-color`, `icon.stroke`

## Variações

| Variação | Tamanho | Raio | Ícone | Onde |
|---|---|---|---|---|
| `lg` | `size.tile-lg` (44) | `radius.md` (14) | `icon.size.lg` (22) | Cartão de lista, prévia |
| `md` | `size.tile-md` (36) | `radius.sm` (10; era 11, I-06) | `icon.size.md` (20) | Cabeçalho da lista (normal e compacto) |

Não encolhe (`flex-shrink: 0`).

## Estados
Só o normal. Não é tocável por si: faz parte do cartão ou do cabeçalho.

## Acessibilidade
- Decorativo: o nome da lista ao lado é a informação. Não tem rótulo próprio.
- Contraste do ícone sobre o fundo ≥ 4,5:1 nas 5 cores (Laranja no limite, 4,50:1). Ver [tokens §3](../tokens.md#3-contraste-wcag-2x-medido-em-2026-11-05).
- No tema escuro o fundo continua `fill` (mesma cor); o contraste do ladrilho com a tela fica baixo, mas o ícone branco identifica o elemento.

## Quando usar / não usar
- Usar sempre junto do nome da lista.
- Não usar sozinho como botão nem como única identificação da lista.

## Onde aparece
Início (cartões, l. 28), Dentro da lista (cabeçalho, l. 70), Nova lista (prévia, l. 179).
