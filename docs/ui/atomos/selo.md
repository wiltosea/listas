# Átomo: Selo

> **Status:** DO-2 (2026-11-05): cor `text-secondary` (I-02), gap na escala (I-07), oculto no cabeçalho compacto. **DO-4 (2026-11-16):** muda de lugar, da linha de navegação para a **linha de contagem**, à direita (plano MVP-2 §9.2 ponto 1); o componente não muda.

**Objetivo:** informar um estado da tela, sem ação. Hoje há um só: "Modo foco", lembrando que só esta lista está acessível (D-003).

## Anatomia
1. Pílula (`radius.full`), altura `size.chip` (30), padding horizontal `space.sm`.
2. Ícone à esquerda (`lock`, `icon.size.xs`, `icon.stroke`), gap `space.2xs` (era 6; I-07).
3. Rótulo.

## Tokens
- Fundo: `color.fill-subtle`
- Texto e ícone: `color.text-secondary` (I-02; era `text-label`)
- Tipografia: `text.caption-strong`

## Variações
Só uma.

## Estados
Só o normal. **Não é tocável** (é um `span`, sem ação).

## Acessibilidade
- Lido como texto ("Modo foco"); ícone decorativo.
- Contraste 5,36:1 (claro), 5,60:1 (escuro).
- Como parece botão (pílula com ícone), não deve receber foco nem papel de botão. Se pesquisas mostrarem que as pessoas tentam tocar nele, avaliar com o `analista-ux`.

## Quando usar / não usar
- Usar para estado persistente da tela, curto (1 a 2 palavras).
- Não usar para ação nem para contagem.

## Onde aparece
Dentro da lista, cabeçalho **normal**, **na linha de contagem, à direita** (MVP-2; antes ficava à direita de "Sair da lista"). Com fonte de 150% ou mais, desce para baixo da contagem, à direita ([cabeçalho da lista](../organismos/cabecalho-da-lista.md)). **Oculto no cabeçalho compacto** (teclado aberto). Hoje no protótipo: ainda na linha de navegação (UI-3 muda).
