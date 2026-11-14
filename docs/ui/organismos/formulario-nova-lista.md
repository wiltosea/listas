# Organismo: Formulário de nova lista

> **Status:** DO-2 (2026-11-05): pré-seleção variada (PO-011, D-026), linha "pode trocar", seletores como opção única, prévia igual ao cartão (I-11), **foco inicial no nome** (condição do plano §5 medida e atendida: [padroes §9.2](../padroes.md#92-medição-da-nova-lista-a-360--640-dp-condição-do-foco-inicial-plano-5)), campo de 48 (I-09). **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)).

**Objetivo:** criar uma lista (só o nome é obrigatório) e entrar direto nela (D-009).

## Anatomia (ordem na tela)
1. **Cabeçalho:** [botão `text`](../atomos/botao.md) "Cancelar" à esquerda.
2. Título "Nova lista" (`text.title`, nível 1).
3. [Campo com rótulo](../moleculas/campo-com-rotulo.md) "Nome" (com contador à direita do rótulo, se a Q-A for aprovada).
4. **Linha "pode trocar"**, logo abaixo do campo.
5. [Grupo de seleção](../moleculas/grupo-de-selecao.md) "Cor" (opção única).
6. [Grupo de seleção](../moleculas/grupo-de-selecao.md) "Ícone" (opção única).
7. "Prévia": rótulo (`text.label`, `color.text-secondary`) + [cartão `preview`](../moleculas/cartao-de-lista.md).
8. [Barra inferior](barra-inferior.md) com "Criar e abrir lista".

## Medidas e tokens

| Parte | Valor |
|---|---|
| Fundo | `color.surface` (a tela inteira) |
| Cabeçalho | padding topo `safe.top` + `space.sm` · laterais `space.screen` · base `space.xs` |
| Corpo | padding `space.xs space.screen space.xl`; gap entre blocos `space.xl` (era 28; I-07) |
| Linha "pode trocar" | `text.footnote`, `color.text-secondary`, **1 linha** a 360 dp com fonte padrão (≤ 320 medidos); distância do campo `space.xs` (faz parte do bloco do Nome, não é bloco próprio) |
| Rótulo ↔ prévia | `space.xs` |

Texto da linha (W-1): "Cor e ícone já vêm escolhidos. Você pode trocar." (302 medidos) ou a versão curta "Cor e ícone já escolhidos. Pode trocar." (238). **Recomendada a curta**, pela folga com fonte ampliada.

## Estados

| Estado | Comportamento |
|---|---|
| Ao abrir | Nome vazio; **foco no campo de nome, teclado aberto**; cor e ícone pela D-PO-04 (calculados a cada abertura); prévia "Nova lista" / "Sem itens"; "Criar" desativado |
| Teclado aberto | "Criar e abrir lista" fica acima do teclado; título, campo e linha "pode trocar" visíveis a 360 × 640 dp; cor, ícone e prévia ficam abaixo e rolam |
| Nome preenchido | "Criar" ativo; prévia mostra o nome (2 linhas + "…") |
| Nome com ≥ 30 caracteres | Contador aparece (só se a Q-A for aprovada; limite provisório 40) |
| Enter no nome | Cria e entra (se houver nome); vazio: nada acontece, teclado continua |
| Cancelar / voltar do Android | Volta ao Início, sem criar e sem confirmação |

## Acessibilidade
- Ordem: Cancelar → título → Nome → linha "pode trocar" → Cor → Ícone → Prévia → Criar.
- Grupos "Cor" e "Ícone" com papel `radiogroup`; opções `radio` com selecionado e posição ("Azul, selecionado, 1 de 5").
- Prévia: um único elemento com rótulo de nome, cor, ícone e "sem itens" (W-1).
- "Criar" desativado: `accessibilityState.disabled` + dica "Digite um nome primeiro" (W-1).
- Sem asterisco de obrigatório; sem indicação de cor/ícone "em uso".

## Quando usar / quando não usar
- Só para criar lista. Editar lista (PO-028) não está neste escopo.

## Onde aparece
`Main.dc.html` l. 325-380 (versão do UI-1), aberta por `NovaLista.dc.html`. Foco inicial no nome: `focusName` (l. 487, 597, 1167). Com os dados iniciais da F2, a pré-seleção sugere Rosa + Casa (comentário l. 428-430).
