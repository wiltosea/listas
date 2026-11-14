# Organismo: Início (lista de listas)

> **Status:** DO-2 (2026-11-05): título 28/34 (I-01), topo unificado (I-08), cartões sem barra com pendentes (PO-009). **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)).

**Objetivo:** mostrar todas as listas, quanto falta em cada uma, e levar a uma delas.

## Anatomia
1. **Cabeçalho:** "Minhas listas" (`text.title`, título nível 1; era `text.display` 30/36) + contagem "{n} listas" / "1 lista" (`text.callout`, `color.text-secondary`).
2. **Lista rolável** de [cartões](../moleculas/cartao-de-lista.md) (sem barra; ≈ 78 de altura cada).
3. **Estado vazio:** "Nenhuma lista ainda. Crie a primeira abaixo." (sem mudança; PO-030 em aberto).
4. [Barra inferior](barra-inferior.md) com "Nova lista".

## Medidas e tokens

| Parte | Valor |
|---|---|
| Fundo | `color.background` (a tela inteira, inclusive a barra) |
| Cabeçalho | padding topo `safe.top` + `space.sm` · laterais `space.screen` · base `space.lg`; gap `space.2xs` |
| Lista | padding `0 space.screen space.xl`; gap entre cartões `space.sm` |
| Estado vazio | padding `space.3xl` vertical, `space.md` lateral |

## Estados

| Estado | O que aparece |
|---|---|
| Com listas | Cartões na ordem de criação, com a contagem de pendentes já atualizada no primeiro quadro |
| Sem listas | Estado vazio (PO-030) |
| Muitas listas | Rolagem; "Nova lista" sempre visível |

## Acessibilidade
- "Minhas listas" com papel de cabeçalho; cartões em ordem; "Nova lista" por último.
- Ao voltar de uma lista, foco de preferência no cartão de onde a pessoa saiu (UX-B D-4).

## Quando usar / quando não usar
- É a tela inicial e o único destino de "Sair da lista".

## Onde aparece
`Main.dc.html` l. 71-127 (versão do UI-1). O bloco da caixa de entrada (l. 79-95) e o aviso do Início (l. 113-119) são **só da variante de teste**: ver [prototipo-de-teste/caixa-de-entrada.md](../prototipo-de-teste/caixa-de-entrada.md).
