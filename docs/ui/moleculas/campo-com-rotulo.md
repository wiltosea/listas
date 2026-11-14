# Molécula: Campo com rótulo

> **Status:** DO-2 (2026-11-05): campo de 48 (I-09), cor do rótulo (I-02), espaço do contador do nome (Q-A, provisório). **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)).

**Objetivo:** pedir um texto num formulário, com rótulo visível acima.

## Anatomia
1. Linha do rótulo:
   - rótulo ([texto](../atomos/texto.md) `text.label`, `color.text-secondary`), ligado ao campo;
   - **contador** à direita (opcional; só se o PO aprovar a Q-A).
2. [Campo de texto `default`](../atomos/campo-de-texto.md).

## Tokens
- Gap rótulo ↔ campo: `space.xs`.
- Contador: `text.footnote`, `color.text-secondary`, alinhado à direita na linha do rótulo (não ocupa altura extra e não disputa espaço com a linha "pode trocar" abaixo do campo). Aparece **a partir de 30 caracteres**; limite do campo **40** (`maxLength`, provisório). Texto do contador: W-1, só depois da Q-A (até 8 caracteres).

## Variações
Só uma ("Nome").

## Estados
Os do campo. Sem mensagem de erro: nome vazio desativa "Criar". Ao chegar a 40, o campo não aceita mais caracteres (sem cor de erro).

## Acessibilidade
- O rótulo visível é o nome acessível do campo. O contador, quando existir, entra como dica do campo (texto do W-1), não como região viva.
- Placeholder é exemplo, não substitui o rótulo.

## Quando usar / quando não usar
- Usar em formulários. Não usar dentro da tela da lista.

## Onde aparece
Nova lista ("Nome").
