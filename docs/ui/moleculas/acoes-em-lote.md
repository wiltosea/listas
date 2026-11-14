# Molécula: Par de ações em lote

> **Status:** DO-2 (2026-11-05), **novo**. Fontes: [UX-A §4.5, D12 e D13](../../ux/PO-007-012-dentro-da-lista.md), PO-012. Textos: W-1: **"Desmarcar todos"** (substitui "Recomeçar lista" no botão; a funcionalidade continua "recomeçar lista" nas histórias) e "Limpar concluídos".

**Objetivo:** agir sobre todos os concluídos de uma vez: devolvê-los aos pendentes ou apagá-los, com desfazer.

## Anatomia
Dois [botões `secondary`](../atomos/botao.md), nesta ordem:
1. "Desmarcar todos" (não apaga nada).
2. "Limpar concluídos".

## Medidas e tokens

| Parte | Valor |
|---|---|
| Posição | Logo abaixo do [cabeçalho "Concluídos (n)"](cabecalho-de-secao.md), antes do primeiro concluído; gap da lista (`space.xs`) acima e abaixo |
| Arranjo padrão | Lado a lado, mesma largura (cada um `flex: 1`), gap `space.xs`. A 360 dp: 156 por botão, 132 de espaço útil para o texto |
| Arranjo no protótipo (UI-1) | Grade `repeat(auto-fit, minmax(148px, 1fr))`: empilha quando a lista tem menos de 304 de largura (2 × 148 + 8). É uma aproximação por largura (o navegador não informa a escala de fonte do sistema); a 360 e a 390 os botões ficam lado a lado. **No app vale a regra abaixo.** |
| Arranjo com fonte ampliada | **Empilhados**, cada um com a largura toda, gap `space.xs`, mesma ordem. Regra: empilhar sempre que a escala de fonte do sistema for > 1 (com 1,1 "Limpar concluídos" já passa dos 132) |
| Botão | `secondary`: altura mínima `size.touch-min`, fundo `color.surface`, borda `border.hairline` `color.border`, `radius.sm`, padding horizontal `space.sm`, `text.callout-strong`, `color.text`, texto centralizado, sem ícone |
| Cor | **Sem vermelho** e **sem estilo de botão principal** (mesmo peso visual nos dois; UX-A Dt7) |

## Estados

| Estado | Comportamento |
|---|---|
| Visível | Seção "Concluídos" existe (≥ 1 concluído) **e** está aberta |
| Oculto | Seção recolhida, ou nenhum concluído. **Nunca desativado na tela** (D13) |
| Pressionado / foco | `opacity.pressed` / anel de foco |
| Depois do toque | "Desmarcar todos": itens voltam às posições originais entre os pendentes, em grupo (`duration.done-exit`; 0 com reduzir movimento), e a seção some. "Limpar concluídos": itens e seção somem (`duration.done-exit`). Os dois mostram o [aviso com ação](aviso-com-acao.md) variação `batch` |

## Acessibilidade
- Cada um: papel botão; rótulo = texto; dicas do W-1 ("Os itens voltam para os pendentes" / "Apaga os itens concluídos").
- As mesmas ações existem como `accessibilityActions` do cabeçalho "Concluídos", também com a seção recolhida.
- Foco depois da ação: primeiro pendente ("Desmarcar todos") ou último pendente ("Limpar concluídos"); campo de novo item se não houver pendentes.
- Contraste do texto 17,76:1 (claro) / 14,56:1 (escuro). Alvos ≥ 44 de altura, 8 entre eles.

## Quando usar / quando não usar
- Usar só dentro da seção "Concluídos".
- Não colocar em menu "⋯" nem no cabeçalho da lista; não usar vermelho; não pedir confirmação (o desfazer protege).

## Onde aparece
Dentro da lista, seção "Concluídos" ([lista de itens](../organismos/lista-de-itens.md)).
