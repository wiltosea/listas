# Organismo: Cabeçalho da lista

> **Status:** DO-2 (2026-11-05), aplicado no protótipo pelo UI-1 (conferido no DO-3). **DO-4 (2026-11-16, MVP-2), especificação para o UI-3:** botão **"Editar lista"** à direita da linha de navegação; selo "Modo foco" na **linha de contagem** (mesmo arranjo da V2 da variante, aceito no MVP pelo `lider-design`, plano MVP-2 §9.2 ponto 1); regra de quebra com fonte ampliada; compacto **sem** o botão. Fontes: [UX-D](../../ux/PO-028-029-editar-apagar-lista.md) E1, E2, E12, §4.1; medições em [padroes §9.3](../padroes.md#93-cabeçalho-da-lista-com-editar-lista-a-360-dp).

**Objetivo:** dizer em que lista a pessoa está e quanto falta, dar a **única saída** (D-003) e o acesso a "Editar lista" (D-036).

## Anatomia (normal)
1. **Linha de navegação** (44):
   - [botão `text`](../atomos/botao.md) "Sair da lista" (com `chevron-left`, `icon.size.lg`) à esquerda;
   - **[botão `text`](../atomos/botao.md) "Editar lista"** (com `pencil`, `icon.size.sm`, antes do texto) à direita. Texto: "Editar lista" (W-3 `lista.cabecalho.editar`); dica "Muda nome, cor e ícone ou apaga a lista".
2. **Identidade:** [ladrilho](../atomos/ladrilho-da-lista.md) `md` + bloco de texto (como no cartão):
   - nome da lista (`text.title`, título nível 1), até 2 linhas com "…";
   - **linha de contagem**: texto de contagem (`text.footnote`, `color.text-secondary`) à esquerda e **[selo](../atomos/selo.md) "Modo foco" à direita** (saiu da linha de navegação).

O selo não é ação; ele só mudou de linha porque a linha de navegação não comporta "Sair da lista", selo e "Editar lista" a 360 dp.

## Medidas e tokens (normal)

| Parte | Valor |
|---|---|
| Fundo | `color.surface` |
| Divisória inferior | `border.hairline` `color.border` |
| Padding | topo `safe.top` + `space.sm` · laterais `space.screen` · base `space.md` |
| Linha de navegação | `flexDirection: row`, **`flexWrap: wrap`**, `alignItems: center`, `columnGap: space.xl` (24), `rowGap: 0`. "Sair da lista": padding `0 space.sm 0 space.xs`, margem esquerda −`space.xs`. "Editar lista": padding `0 space.xs`, margem direita −`space.xs` e **`marginLeft: auto`** (fica à direita na mesma linha e, se quebrar, à direita na linha de baixo) |
| Espaço sem toque entre os dois botões | **≥ `space.xl` (24)**, garantido pelo `columnGap`. Medido a 360 dp: 103 (100%), 81 (115%), 58 (130%), 29 (150%) |
| Quebra | Quando os dois não cabem com 24 entre eles (a 360 dp, a partir de **180%** de fonte; ≈ 153% na conta), "Editar lista" desce para uma linha própria de 44, **alinhado à direita**; o cabeçalho cresce 44. Nunca vira só ícone, nunca é cortado |
| Gap navegação ↔ identidade | `space.sm` |
| Gap ladrilho ↔ texto | `space.sm`; ladrilho alinhado à primeira linha do nome |
| Gap nome ↔ linha de contagem | `space.3xs` |
| Linha de contagem | `flexDirection: row`, `flexWrap: wrap`, `alignItems: center`, `columnGap: space.xs`, `rowGap: space.2xs`; texto com `flexShrink: 1`; selo com `flexShrink: 0` e `marginLeft: auto`. Altura = maior entre o texto e `size.chip` (30). Cabe numa linha até 130% (266 de 272 com "1200 pendentes"); com mais, o selo desce, à direita |
| Largura do nome a 360 dp | 272 (≈ 21 caracteres por linha), sem mudança |
| Altura (sem a área segura) | **151** com nome em 1 linha · **185** com 2 linhas (MVP: 141 / 175; +10 pelo selo, como na V2). 130%: 161 / 205 |

Textos da contagem: "1 pendente" · "{n} pendentes" · "Tudo concluído" · "Sem itens" (W-1). A linha **existe sempre** (não aparece e some conforme o estado), não é região viva.

## Variação compacta (teclado aberto)
**Sem mudança no MVP-2:** uma linha de 44 com "Sair da lista" + ladrilho + nome; selo, linha de contagem **e "Editar lista" ocultos** (UX-D E2: não cabe, e editar a lista é ação rara enquanto se digita). Fechar o teclado traz o botão de volta.

| Parte | Valor |
|---|---|
| Arranjo | **Uma linha de 44**: "Sair da lista" à esquerda; à direita, ladrilho `md` + nome |
| Nome | `text.headline`, `color.text`, **1 linha** com "…" (≈ 140 de largura a 360 dp) |
| Gap ladrilho ↔ nome | `space.xs`; gap entre "Sair da lista" e o ladrilho ≥ `space.sm` |
| Ocultos | Selo "Modo foco", linha de contagem, **"Editar lista"** |
| Padding | topo `safe.top` + `space.xs` · base `space.xs` · laterais `space.screen` |
| Altura (sem a área segura) | **61** |
| Troca normal ↔ compacto | `duration.instant`: acompanha a abertura do teclado, sem animação própria |

**Condições do `lider-design`** (plano PO-007-012 §5, aceite do compacto), sem mudança:
- **(a)** Depois da troca normal → compacto, o **item em edição** e o **item recém-adicionado** continuam visíveis acima do teclado.
- **(b)** O nome da lista fica sempre visível (1 linha + "…").
- **(c)** A troca acompanha a abertura do teclado, sem animação própria.

Como o UI-1 atende (DO-3): (a) com `ensureVisible`, sem teclado simulado (critério **[app]**: rolar até o item depois do `keyboardDidShow`); (b) e (c) atendidas. Medição: [padroes §9.1](../padroes.md#91-medição-de-dentro-da-lista-a-360--640-dp-sizeframe-min) (o compacto não muda, então os números valem).

**iOS (UX-D Dt5, para o `tech-lead`):** sem voltar do sistema, fechar o teclado ao rolar a lista (`keyboardDismissMode`), senão "Editar lista" não volta enquanto a pessoa digita.

## Estados
- Fixo no topo; a lista rola por baixo.
- Nome longo: 2 linhas + "…" (normal) / 1 linha + "…" (compacto). Até 40 caracteres (D-033).
- "Sair da lista" e "Editar lista": pressionado `opacity.pressed`; foco com anel (`radius.sm`).
- **Tocar em "Editar lista"** segue as regras de toque da linha ([padroes §1](../padroes.md#1-toque-na-linha-do-item-po-008-ux-a-31)): com um item aberto pelo deslize, fecha o item **e** abre "Editar lista"; com um item em edição, salva **e** abre; itens no 1 s de marcação mudam de seção na hora. O aviso de item visível some e a exclusão vale (UX-D E12).
- Ladrilho, nome, selo e contagem não são tocáveis.

## Acessibilidade
- Ordem de leitura (normal): "Sair da lista" → "Editar lista" → título → contagem → itens. Selo fora da árvore, como hoje.
- "Sair da lista" é o primeiro elemento focável; o voltar do Android faz o mesmo (com teclado aberto: o primeiro voltar fecha o teclado e salva a edição).
- "Editar lista": papel botão; rótulo = texto visível (W-3); dica opcional do W-3 (o que a tela tem). Área de toque ≥ 44 × 44.
- **Título:** papel de título nos dois modos; rótulo com o nome completo; **`accessibilityActions` "Editar lista"** nos dois modos (normal e compacto), para a ação nunca sumir com o teclado aberto (UX-D E2, I8). Não existe ação "Apagar lista" aqui (UX-D §4.4).
- Contagem lida como texto comum depois do título (no compacto ela some também da árvore).
- Ladrilho decorativo. Contrastes: nome 17,76:1; contagem 6,21:1; "Editar lista" 17,76:1; selo 5,36:1.

## Quando usar / quando não usar
- Só na tela Dentro da lista. Não acrescentar navegação para outras listas, acesso à lixeira, menu "⋯" ou ações em lote (D-003, D-042). "Editar lista" é ação **desta** lista, não navegação.
- Não pôr nada tocável no canto superior direito de "Editar lista" (é onde cai um toque duplo neste botão; UX-D C2).

## Onde aparece
Dentro da lista. Hoje (antes do UI-3): `Main.dc.html` l. 132-174 (normal, com o selo na linha de navegação) e 176-189 (compacto). O arranjo do selo na linha de contagem já existe no ramo `isVariant` (V2), que o UI-3 pode reaproveitar. A variante de teste tem cabeçalhos próprios ([prototipo-de-teste/caixa-de-entrada.md](../prototipo-de-teste/caixa-de-entrada.md)); o UI-3 não precisa levar "Editar lista" para ela, mas não pode quebrá-la (plano §9.3).
