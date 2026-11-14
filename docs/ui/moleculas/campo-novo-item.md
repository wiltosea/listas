# Molécula: Campo de novo item

> **Status:** DO-2 (2026-11-05): "+" desativado de verdade com campo vazio (I-04), gap na escala (I-07), rolagem até o item novo. **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)).

**Objetivo:** adicionar itens em sequência rápida (D-005).

## Anatomia
1. [Campo de texto `default`](../atomos/campo-de-texto.md) ("Novo item"), ocupa o espaço disponível.
2. [Botão `icon`](../atomos/botao.md) "+" na cor da lista ("Adicionar item").

## Tokens
- Gap campo ↔ botão: `space.xs` (era 10).
- Alinhamento: centro vertical.

## Estados

| Estado | Comportamento |
|---|---|
| Vazio (ou só espaços) | Placeholder; "+" **desativado** (`opacity.disabled`, não recebe toque, anunciado; dica "Digite um item primeiro", W-1). Enter não faz nada e mantém o teclado |
| Com texto | "+" ativo |
| Enter ou "+" | Adiciona ao fim dos pendentes, limpa, **mantém o foco e o teclado**; a lista rola até o item novo |
| Foco | Borda `border.thick` em `color.text` |
| Teclado aberto | Cabeçalho da lista vira compacto; barra com `space.xs` em cima e embaixo |
| Com aviso visível | O aviso fica acima da barra e nunca cobre o campo nem o "+" |

No RN: `onSubmitEditing` + `blurOnSubmit={false}` (ou `submitBehavior="submit"`).

## Acessibilidade
- Campo "Novo item"; botão "Adicionar item", anunciado como desativado com o campo vazio.
- Alvos 48 × 48 ✅.

## Quando usar / quando não usar
- Fixo na barra inferior da lista. Não usar para editar item.

## Onde aparece
Dentro da lista, [barra inferior](../organismos/barra-inferior.md).
