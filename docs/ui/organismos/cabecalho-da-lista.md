# Organismo: Cabeçalho da lista

> **Status:** DO-2 (2026-11-05): cabeçalho novo, **sem "X de Y" e sem barra**, com a mesma linha de contagem do cartão (plano PO-007-012 §5), título 28/34 (I-01), topo unificado (I-08) e **variação compacta com teclado aberto** (UX-A I1, medição em [padroes §9.1](../padroes.md#91-medição-de-dentro-da-lista-a-360--640-dp-sizeframe-min)). **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)).

**Objetivo:** dizer em que lista a pessoa está e quanto falta, e dar a **única saída** (D-003).

## Anatomia (normal)
1. **Linha de navegação** (44): [botão `text`](../atomos/botao.md) "Sair da lista" (com `chevron-left`) à esquerda; [selo](../atomos/selo.md) "Modo foco" à direita.
2. **Identidade:** [ladrilho](../atomos/ladrilho-da-lista.md) `md` + bloco de texto (como no cartão):
   - nome da lista (`text.title`, título nível 1), até 2 linhas com "…";
   - linha de contagem (`text.footnote`, `color.text-secondary`), mesmo texto do cartão do Início.

## Medidas e tokens (normal)

| Parte | Valor |
|---|---|
| Fundo | `color.surface` |
| Divisória inferior | `border.hairline` `color.border` |
| Padding | topo `safe.top` + `space.sm` · laterais `space.screen` · base `space.md` |
| Gap navegação ↔ identidade | `space.sm` |
| Gap ladrilho ↔ texto | `space.sm`; ladrilho alinhado à primeira linha do nome (margem superior derivada `(34 − 36) / 2` ≈ −1, pode ser 0) |
| Gap nome ↔ contagem | `space.3xs` |
| Largura do nome a 360 dp | 272 (≈ 21 caracteres por linha) |
| Altura (sem a área segura) | **141** com nome em 1 linha · **175** com 2 linhas (antes ≈ 175 com 1 linha) |

Textos da contagem: "1 pendente" · "{n} pendentes" · "Tudo concluído" · "Sem itens" (W-1). A linha **existe sempre** (não aparece e some conforme o estado), não é região viva.

## Variação compacta (teclado aberto)
Usada **enquanto o teclado estiver aberto nesta tela** (campo de novo item ou edição de item). Volta ao normal quando o teclado fecha.

| Parte | Valor |
|---|---|
| Arranjo | **Uma linha de 44**: "Sair da lista" à esquerda (mesma posição do normal); à direita, ladrilho `md` + nome |
| Nome | `text.headline`, `color.text`, **1 linha** com "…" (≈ 140 de largura a 360 dp) |
| Gap ladrilho ↔ nome | `space.xs`; gap entre "Sair da lista" e o ladrilho ≥ `space.sm` |
| Ocultos | Selo "Modo foco" e linha de contagem |
| Padding | topo `safe.top` + `space.xs` · base `space.xs` · laterais `space.screen` |
| Altura (sem a área segura) | **61** |
| Troca normal ↔ compacto | `duration.instant`: acompanha a abertura do teclado, sem animação própria |

**Condições do `lider-design`** (plano PO-007-012 §5, aceite do compacto). "A linha de contagem existe sempre" quer dizer *independente do estado dos dados*; escondê-la com o teclado aberto é um modo de layout. O compacto vale com três condições:
- **(a)** Depois da troca normal → compacto, o **item em edição** e o **item recém-adicionado** continuam visíveis acima do teclado, sem pular para fora da vista.
- **(b)** O nome da lista fica sempre visível (1 linha + "…").
- **(c)** A troca acompanha a abertura do teclado, sem animação própria.

**Como o UI-1 atende (conferido no DO-3):**
- **(a)** Atendida dentro do que o protótipo simula. Ao abrir a edição (`startEdit`) e ao adicionar (`addItem`), o protótipo chama `ensureVisible`, que rola a lista até o item ficar inteiro na área visível, descontando o aviso (56) quando ele existe. O protótipo **não simula a altura do teclado**: a área útil não diminui como no aparelho. Por isso, "visível acima do teclado" fica como critério **[app]** para engenharia e `qa-mobile`: depois da troca para o compacto e do encolhimento pelo teclado, rolar até o item em edição ou o novo item (no RN, depois do `keyboardDidShow`).
- **(b)** Atendida: nome em `text.headline`, 1 linha, `text-overflow: ellipsis`.
- **(c)** Atendida: troca por renderização condicional, sem transição.

Motivo e medição: com o cabeçalho normal, a 360 × 640 dp com teclado e aviso, sobram 0 a 1 linha de item; com o compacto, 2 (com aviso) ou 3 (sem). Detalhes em [padroes §9.1](../padroes.md#91-medição-de-dentro-da-lista-a-360--640-dp-sizeframe-min).

## Estados
- Fixo no topo; a lista rola por baixo.
- Nome longo: 2 linhas + "…" (normal) / 1 linha + "…" (compacto). Até 40 caracteres no campo (provisório, Q-A).
- "Sair da lista": pressionado `opacity.pressed`; foco com anel (`radius.sm`).
- Ladrilho, nome, selo e contagem não são tocáveis.

## Acessibilidade
- "Sair da lista" é o primeiro elemento focável; o voltar do Android faz o mesmo (com teclado aberto: o primeiro voltar fecha o teclado e salva a edição).
- Nome com papel de título nos dois modos; o rótulo leva o nome completo.
- Contagem lida como texto comum depois do título (no compacto ela some também da árvore de acessibilidade).
- Selo não focável; ladrilho decorativo.
- Contrastes: nome 17,76:1; contagem 6,21:1.

## Quando usar / quando não usar
- Só na tela Dentro da lista. Não acrescentar navegação para outras listas, menu ou ações em lote (D-003; as ações em lote ficam na seção Concluídos).

## Onde aparece
Dentro da lista: `Main.dc.html` l. 132-174 (normal) e 176-189 (compacto), versão do UI-1. O protótipo usa o compacto enquanto o campo de novo item ou a edição de um item estiver em foco (`compact = editingId || draftFocused`, l. 1075). A variante de teste tem cabeçalhos próprios (normal e compacto), registrados em [prototipo-de-teste/caixa-de-entrada.md](../prototipo-de-teste/caixa-de-entrada.md), fora deste componente.
