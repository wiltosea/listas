# Molécula: Cartão de lista

> **Status:** DO-2 (2026-11-05): **sem barra de progresso**, com a linha de contagem de pendentes (PO-009, D-024; [UX-B §4.1 a §4.4](../../ux/PO-009-011-inicio-e-nova-lista.md)) e a prévia igual ao cartão (I-11). **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)).

**Objetivo:** representar uma lista no Início, dizer quantos itens faltam e abri-la com um toque.

## Anatomia
1. Contêiner tocável (o cartão inteiro é um botão).
2. [Ladrilho](../atomos/ladrilho-da-lista.md) `lg`.
3. Bloco de texto: nome (até 2 linhas) + linha de contagem.
4. Chevron `chevron-right`.

A barra de progresso **saiu** (ver [barra de progresso](../atomos/barra-de-progresso.md)).

## Medidas e tokens

| Parte | Valor |
|---|---|
| Fundo | `color.surface` |
| Borda | `border.hairline` `color.border` |
| Raio | `radius.xl` |
| Padding | `space.md` |
| Arranjo | Uma linha: ladrilho · texto · chevron; tudo **alinhado ao topo** |
| Gap ladrilho ↔ texto e texto ↔ chevron | `space.sm` |
| Nome | `text.headline`, `color.text`; **até 2 linhas, "…" no fim** |
| Gap nome ↔ contagem | `space.3xs` |
| Contagem | `text.footnote`, `color.text-secondary`, **sempre inteira** (nunca cortada; com fonte ampliada pode quebrar em 2 linhas) |
| Peso do número | **Igual ao resto da linha** (decisão: a UX-B deixou opcional; um peso só mantém o tom neutro de D-024 e uma linha homogênea; o número já vem primeiro) |
| Chevron | `icon.size.md`, `color.text-secondary`, margem superior derivada `(44 − 20) / 2` = 12 (centro na altura do ladrilho) |
| Largura do nome a 360 dp | 198 (≈ 25 caracteres por linha) |
| Altura | **78** com nome em 1 linha (16 + 44 + 16 + 2; antes ≈ 98) · **100** com 2 linhas |

Textos da contagem (W-1, conjunto único com o cabeçalho e a prévia): "1 pendente" · "{n} pendentes" · "Tudo concluído" · "Sem itens". Número completo, sem "99+".

## Variações

| Variação | Diferenças |
|---|---|
| `default` (Início) | Como acima; tocável |
| `preview` (Nova lista e **Editar lista**) | **Igual ao `default`** (fundo `color.surface`, borda, chevron, mesma regra de 2 linhas; I-11), mas **não tocável** (sem pressionado nem foco). Nome = digitado ou "Nova lista"; contagem: "Sem itens" na criação, **contagem real** na edição (DO-4, UX-D E7) |

## Estados

| Estado | Comportamento |
|---|---|
| Normal | Como acima |
| Pressionado | `opacity.pressed` no cartão |
| Foco | Anel de foco (raio `radius.xl` + 2) |
| Nome longo | 2 linhas + "…"; a contagem continua abaixo, inteira. Nome com até **40 caracteres** (limite provisório no campo, Q-A); o corte vale com ou sem limite |
| Fonte 200% | O cartão cresce; nome em 2 linhas; contagem pode quebrar; ladrilho e chevron no topo, sem invadir o texto |

## Acessibilidade
- **Um único elemento**: papel `button`; rótulo "{nome}, {contagem}" (W-1 `inicio.cartao.rotulo`, mesmo texto visível; WCAG 2.5.3); dica "Abre a lista". O rótulo leva o nome completo, mesmo cortado na tela.
- Ladrilho e chevron decorativos; cor e ícone não são anunciados.
- Prévia: um único elemento, sem papel de botão, rótulo "Prévia: {nome}, cor {cor}, ícone {ícone}, sem itens" (W-1), atualizado a cada troca.
- Alvo: o cartão inteiro (≥ 78). Contrastes: nome 17,76:1; contagem 6,21:1.

**Identidade compartilhada (DO-4):** ladrilho + nome + linha secundária são a mesma peça do [cartão de lista na lixeira](cartao-de-lista-na-lixeira.md) (no app, um subcomponente `ListIdentity`). O cartão na lixeira é molécula própria porque não é tocável e tem botões dentro.

## Quando usar / quando não usar
- Usar para cada lista no Início, na ordem de criação; e como prévia na Nova lista.
- Não colocar barra, porcentagem, "X de Y", vermelho ou ícone de alerta/vitória. Não colocar ações secundárias no cartão.

## Onde aparece
Início: `Main.dc.html` l. 96-106. Prévia na Nova lista: l. 359-374 (versão do UI-1).
