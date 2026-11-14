# Átomo: Barra de progresso

> **Status: FORA DO MVP** (DO-2, 2026-11-05). Não usar em nenhuma tela. Documentação mantida como registro.
> **Motivo:** a UX-B tirou a barra do cartão do Início (mede o feito e não o que falta, como pede D-024; é o "X de Y" em forma de desenho; anda para trás a cada item adicionado; zera com "Limpar concluídos" e "Desmarcar todos"). O `lider-design` estendeu a decisão ao cabeçalho da lista (plano PO-007-012 §5), que passa a usar a mesma linha de contagem do cartão. Sem a barra, o cabeçalho também fica mais baixo (I1). Se a F2 mostrar falta da barra (T6), o assunto volta ao `product-owner`. Tokens ligados: `size.progress` (fora de uso).

**Objetivo (quando existia):** mostrar a proporção de itens concluídos de uma lista.

## Anatomia
1. Trilho: largura total, altura `size.progress` (6), `radius.full`, `color.fill-subtle`.
2. Preenchimento: largura = % de concluídos, `color.list.<cor>.accent`.

## Estados (protótipo até o UI-1)
Vazia 0% · parcial `round(concluídos / total × 100)`% · tudo concluído 100%. Sem animação.

## Acessibilidade
Era decorativa (o texto "X de Y concluídos" trazia a informação). Contraste do preenchimento ≥ 3:1 nas 5 cores.

## Quando usar / quando não usar
- **Não usar no MVP.** Voltar só com nova decisão de produto e de UX.

## Onde aparecia
Início, cartão (l. 37-39). Dentro da lista, cabeçalho (l. 77-79). O UI-1 remove dos dois.
