# Molécula: Item da lista

> **Status:** DO-2 (2026-11-05): especificação nova (PO-008, PO-010, PO-007; I-07, I-12). **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)). Fontes: [UX-A §3.1, §4.2, §4.4](../../ux/PO-007-012-dentro-da-lista.md). Padrões: [padroes §1 a §3 e §6](../padroes.md).

**Objetivo:** mostrar uma tarefa; concluí-la com um toque no círculo; editá-la ou apagá-la tocando no texto (caminho visível) ou deslizando (atalho).

## Anatomia
1. **Camada de trás** (só durante/depois de um deslize): [ações `swipe-action`](../atomos/botao.md) "Editar" (esquerda) e "Apagar" (direita).
2. **Linha** (frente):
   - Alvo do [checkbox](../atomos/checkbox.md) (`size.check-target`, altura toda).
   - Zona inerte (`space.xs`).
   - Área de edição: texto do item **ou**, em edição, [campo `inline`](../atomos/campo-de-texto.md) + [botão `text` tom `danger`](../atomos/botao.md) "Apagar".
3. Contêiner que corta as duas camadas no mesmo raio.

## Medidas e tokens

| Parte | Valor |
|---|---|
| Fundo | `color.surface` (pendente **e** concluído; I-12) |
| Borda | `border.hairline` `color.border` |
| Raio | `radius.md` |
| Altura mínima | `size.item-min` (54); cresce com o texto |
| Padding | vertical `space.2xs`; esquerda 0 (a margem faz parte do alvo do círculo); direita `space.sm` (`space.2xs` em edição) |
| Alvo do círculo | `size.check-target` (52) × altura toda; círculo de 24 centrado na horizontal (centro a 30 da borda, como hoje) e alinhado à **primeira linha** do texto (centro a 26 do topo) |
| Zona inerte | `space.xs` (8), altura toda, sem ação |
| Área de edição | do fim da zona inerte até a borda direita, altura toda |
| Texto | `text.body`; padding vertical derivado `(size.touch-min − 22) / 2` = 11, para a primeira linha ficar na altura do círculo; quebra em várias linhas, sem corte |
| Texto pendente | `color.text` |
| Texto concluído | `color.text-done` (6,21:1), riscado |
| Movimento | `gesture.swipe.*`, `duration.swipe`; conclusão: `duration.done-hold`, `duration.done-exit` |

**No protótipo (UI-1):** o alvo do círculo tem padding superior de 13, então o centro do círculo fica a **25** do topo, e a primeira linha do texto (padding 15 + 11) a **26**. A diferença é de 1 px (D3-2 no README). O app segue a especificação (26).

Altura com 1 linha: 4 + 11 + 22 + 11 + 4 + 2 = 54; com 2 linhas: 76.

## Variações

| Variação | Diferença |
|---|---|
| Pendente | Círculo vazio; texto `color.text` |
| Concluído | Círculo cheio com check; texto `color.text-done` riscado (mesmo fundo do pendente) |
| Em edição | Ver abaixo |
| Em edição, campo estreito | "Apagar" abaixo do campo (ver abaixo) |

### Em edição (PO-008, D6)
- O texto vira o campo `inline` (multilinha, 1 a 5 linhas, depois rola), com o texto atual, cursor no fim, teclado aberto. A primeira linha do campo fica centrada com o círculo.
- **Concluído em edição:** sem riscado e em `color.text`; continua concluído depois de salvar.
- "Apagar" à direita do campo: botão `text` tom `danger` (ícone `trash` `icon.size.sm` + "Apagar", `text.callout-strong`, `color.danger-text`), altura `size.touch-min`, padding horizontal `space.2xs`, gap do campo `space.xs`, alinhado ao topo (primeira linha). Largura ≈ 79 com Roboto.
- **Regra do campo estreito:** se a largura do campo ficaria < `size.edit-min-width` (160), "Apagar" passa para **baixo** do campo, alinhado à direita, gap `space.xs`; a linha cresce. Nunca é cortado.
  - A 360 dp com fonte padrão, o campo tem 167 (318 − 52 − 8 − 8 − 79 − 4) → "Apagar" fica **ao lado**. Com fonte ampliada ou telas mais estreitas, vai para baixo.
- A camada de deslize fica bloqueada nessa linha.
- "Apagar" apaga **com o texto salvo antes da edição** (descarta o digitado; C1) e mostra o aviso.

## Estados

| Estado | Comportamento |
|---|---|
| Fechado | Nada revelado |
| Arrastando / aberto / soltar | Como hoje ([padroes §2](../padroes.md#2-deslizar-para-editar-ou-apagar)); ações a ±96 |
| Outro item aberto ou em edição | O primeiro toque em qualquer item só fecha (e salva a edição) ([padroes §1](../padroes.md#1-toque-na-linha-do-item-po-008-ux-a-31)) |
| Marcado, esperando | Marcação na hora; fica `duration.done-hold` (1 s) no lugar |
| Saindo | Opacidade e altura → 0 em `duration.done-exit`, com os outros marcados (0 com reduzir movimento) |
| Pressionado | Só o círculo (`opacity.pressed`); a área de edição não mostra pressionado (evita piscar ao rolar/deslizar) |
| Foco | Anel de foco na linha |
| Texto longo | Quebra sem corte; o círculo fica na primeira linha |

## Acessibilidade
- **Um único elemento** por item: papel `checkbox`, `accessibilityState.checked`, rótulo = texto do item (W-1 `item.rotulo`). Tocar duas vezes conclui/desmarca.
- `accessibilityActions`: "Editar" e "Apagar" (pendentes e concluídos). "Editar" abre a edição com foco no campo; "Apagar" apaga direto, com o aviso.
- Em edição: campo ("Editar item", com o texto atual) → "Apagar" (rótulo "Apagar item {item}", com o texto salvo).
- Botões do deslize fora da ordem de leitura quando fechados.
- Anúncios de concluir/desmarcar: W-1 §5. Foco: [padroes §6](../padroes.md#6-concluir-d-007-d-025-ux-a-44).
- Alvos: círculo 52 × ≥ 54; edição ≥ 44 de altura; "Apagar" 79 × 44; 8 inertes entre círculo e edição.
- Contrastes: texto 17,76:1; concluído 6,21:1; "Apagar" 6,57:1 (claro) / 5,04:1 (escuro).

## Quando usar / quando não usar
- Usar para cada item dentro de uma lista.
- Não colocar botão X nem "Apagar" fora da edição (D-006). Não pôr "Cancelar" na edição (UX-A D8).

## Onde aparece
Dentro da lista: `Main.dc.html` l. 242-286 (versão do UI-1); lógica de conclusão em grupo l. 740-770.
