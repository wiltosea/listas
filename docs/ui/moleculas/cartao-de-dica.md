# Molécula: Cartão de dica

> **Status:** DO-2 (2026-11-05), **novo**. **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)). Fontes: [UX-A §4.3, D9](../../ux/PO-007-012-dentro-da-lista.md), PO-008. Textos: W-1 (`dica.texto`, `dica.entendi`).

**Objetivo:** mostrar uma vez como editar e apagar um item (caminho visível primeiro, deslize como atalho), sem cobrir nada. Substitui o texto fixo do rodapé.

## Anatomia
1. Contêiner.
2. Texto da dica.
3. [Botão `text`](../atomos/botao.md) "Entendi", alinhado à direita, embaixo do texto.

## Medidas e tokens

| Parte | Valor |
|---|---|
| Posição | **Primeiro elemento da área rolável** da lista, acima do primeiro pendente; rola junto com os itens |
| Largura | A da lista (tela − 2 × `space.screen`) |
| Fundo | `color.fill-subtle` (diferente do item branco: é informação, não item) |
| Borda | nenhuma |
| Raio | `radius.md` |
| Padding | topo e laterais `space.md`; base `space.2xs` |
| Texto | `text.callout`, `color.text`; até 3 linhas a 360 dp (largura útil 288) |
| Gap texto ↔ botão | `space.2xs` |
| "Entendi" | botão `text`: altura `size.touch-min`, `text.callout-strong`, `color.text`; margem direita −`space.xs` para o texto alinhar com o padding |
| Distância até o primeiro item | gap da lista (`space.xs`) |
| Altura | ≈ 108 com 2 linhas (texto do W-1, 84 caracteres) · 128 com 3 linhas |
| Ícone | nenhum |

## Estados

| Estado | Comportamento |
|---|---|
| Oculta | Lista vazia, ou dica já dispensada (gravado no aparelho) |
| Visível | Na primeira vez que a lista aberta tem ≥ 1 item; aparece em qualquer lista com itens até ser dispensada |
| Entrando / saindo | `duration.instant`: sem deslocamento animado; a lista não "pula" com animação |
| "Entendi" pressionado / foco | `opacity.pressed` / anel de foco |
| Desativado / erro | Não existem |

Só "Entendi" dispensa; editar, concluir ou rolar não a fecham. Protótipo: recarregar a página traz a dica de volta (F2).

## Acessibilidade
- **Não é anunciada ao aparecer** (não interromper a adição rápida). É o primeiro elemento da área de itens na ordem de leitura.
- Texto com rótulo próprio para leitor de tela que cita as ações "Editar" e "Apagar" (W-1), porque o deslize não se aplica a quem usa leitor.
- "Entendi": papel botão; dica de acessibilidade "Fecha a dica" (W-1). Depois de dispensar, o foco vai para o primeiro item.
- Contraste: texto 15,32:1 (claro) / 11,40:1 (escuro). Alvo de "Entendi" ≥ 44.

## Quando usar / quando não usar
- Usar só para a dica de primeiro uso da PO-008.
- Não usar como aviso de erro, novidade ou propaganda; não criar outras dicas sem decisão de UX. Não transformar em balão flutuante com seta.

## Onde aparece
Dentro da lista, topo da [lista de itens](../organismos/lista-de-itens.md) (UI-1).
