# Organismo: Formulário da lista (modos `criar` e `editar`)

> **Status:** DO-2 (2026-11-05) para o modo `criar`, aplicado no protótipo pelo UI-1 (conferido no DO-3). **DO-4 (2026-11-16, MVP-2), especificação para o UI-3:** modo **`editar`** (PO-028, PO-029; [UX-D](../../ux/PO-028-029-editar-apagar-lista.md) E3 a E8, §4.2 a §4.4) e contador do nome **final** (D-033), nos dois modos. O nome do arquivo continua `formulario-nova-lista.md` para não quebrar os links da UX e dos planos.
> **Por que um organismo com dois modos, e não um novo:** o conteúdo é o mesmo (D-038: "o formulário da criação, já preenchido"); muda o cabeçalho, a linha de apoio, a barra, o foco inicial e o fim da tela. No app, um componente `ListForm` com `mode: 'create' | 'edit'` (a UX-D reaproveita o `NewList`).

**Objetivo:** `criar`: criar uma lista (só o nome é obrigatório) e entrar direto nela (D-009). `editar`: mudar nome, cor e ícone de uma lista que existe, com cada mudança valendo na hora (D-004), e oferecer "Apagar lista" (D-036).

## Anatomia (ordem na tela)

| # | Parte | `criar` | `editar` |
|---|---|---|---|
| 1 | Cabeçalho fixo | [botão `text`](../atomos/botao.md) "Cancelar" à esquerda | **Saída**: botão `text` com `chevron-left` (`icon.size.lg`) + "Voltar à lista" (`editarLista.voltar`), à esquerda. **Nada à direita** |
| 2 | Título (`text.title`, nível 1) | "Nova lista" | "Editar lista" (`editarLista.titulo`) |
| 3 | Linha de apoio (`text.footnote`, `color.text-secondary`) | — (a linha "pode trocar" fica no item 4) | "As mudanças valem na hora." (`editarLista.valemNaHora`), logo abaixo do título; 1 linha a 100% e a 130% |
| 4 | [Campo com rótulo](../moleculas/campo-com-rotulo.md) "Nome", com **contador** à direita do rótulo (D-033) | Vazio; logo abaixo, a **linha "pode trocar"** | Com o nome atual; **sem** a linha "pode trocar" (UX-D Dt7) |
| 5 | [Grupo de seleção](../moleculas/grupo-de-selecao.md) "Cor" | Pela D-PO-04 | Com a cor atual |
| 6 | [Grupo de seleção](../moleculas/grupo-de-selecao.md) "Ícone" | Pela D-PO-04 | Com o ícone atual |
| 7 | "Prévia": rótulo (`text.label`, `color.text-secondary`) + [cartão `preview`](../moleculas/cartao-de-lista.md) | Contagem fixa "Sem itens" | **Contagem real** da lista ("3 pendentes", "Tudo concluído", "Sem itens"), atualizada a cada mudança (UX-D E7) |
| 8 | Fim do conteúdo | — | **Divisória + "Apagar lista"** ([botão `text` tom `danger`](../atomos/botao.md), `trash` + "Apagar lista", `editarLista.apagar`) |
| 9 | [Barra inferior](barra-inferior.md) | "Criar e abrir lista" | **Nenhuma** (não há o que confirmar; UX-D E4) |

## Medidas e tokens

| Parte | Valor |
|---|---|
| Fundo | `color.surface` (a tela inteira) |
| Cabeçalho | padding topo `safe.top` + `space.sm` · laterais `space.screen` · base `space.xs` (64 sem a área segura). Saída do `editar`: padding `0 space.sm 0 space.xs`, margem esquerda −`space.xs` (igual a "Sair da lista") |
| Corpo | padding `space.xs space.screen` + fim; gap entre blocos `space.xl` |
| Título + linha "valem na hora" (`editar`) | um bloco só: título, `space.xs`, linha. 1 linha a 100% (40 car. ≈ 280 de 320); quebra para 2 com fonte ampliada (já medido) |
| Linha "pode trocar" (`criar`) | `text.footnote`, `color.text-secondary`, 1 linha a 360 dp com fonte padrão; distância do campo `space.xs` (faz parte do bloco do Nome) |
| Rótulo ↔ prévia | `space.xs` |
| **Bloco "Apagar lista"** (`editar`) | Depois da prévia: `space.2xl` (32) + divisória (`border.hairline`, `color.border`, largura do conteúdo) + `space.md` (16) + botão (44), alinhado ao início (padding `0 space.2xs`, margem esquerda −`space.2xs`). Distância da prévia até a área de toque: **49** (≥ 32, UX-D C2) |
| Fim do corpo | `criar`: `space.xl` (a barra fica embaixo). `editar`: `safe.bottom` + `space.xl` (não há barra) |

Texto da linha "pode trocar" (W-1): versão curta "Cor e ícone já escolhidos. Pode trocar." (recomendada) ou longa. Textos do `editar`: W-3 ([PO-028-031-textos-mvp2.md](../../conteudo/PO-028-031-textos-mvp2.md)).

Medição a 360 × 640 dp (100% e 130%, com e sem teclado): [padroes §9.4](../padroes.md#94-editar-lista-a-360--640-dp) (`editar`) e [§9.2](../padroes.md#92-medição-da-nova-lista-a-360--640-dp-condição-do-foco-inicial-plano-5) (`criar`). Resultado do `editar`: com teclado, título, linha, contador e campo cabem (170 de 248 a 100%; 218 de 248 a 130%); sem teclado, a tela rola e "Apagar lista" fica no fim, abaixo da dobra.

## Estados

| Estado | `criar` | `editar` |
|---|---|---|
| Ao abrir | Nome vazio; **foco no nome, teclado aberto**; cor e ícone pela D-PO-04; prévia "Nova lista" / "Sem itens"; "Criar" desativado | Nome, cor e ícone **atuais**; **nenhum foco, teclado fechado** (UX-D E6); prévia com a contagem real; "Apagar lista" visível no fim |
| Teclado aberto | "Criar" acima do teclado; título, campo e linha "pode trocar" visíveis | Título, linha "valem na hora", campo e contador visíveis; **"Apagar lista" e a divisória somem** (fora da tela e da árvore de acessibilidade) e voltam quando o teclado fecha, sem deslocar nada acima |
| Digitar o nome | Prévia mostra o nome; "Criar" ativo com texto | Grava a cada mudança se o texto limpo não for vazio; prévia e valor mudam juntos |
| Nome vazio ou só espaços | "Criar" desativado | Nada é gravado; ao sair do campo (tocar fora, numa cor, num ícone, fechar o teclado, voltar do Android) ou da tela, o campo volta ao nome que a lista tinha **ao abrir a edição**. Sem mensagem nem cor de erro |
| Nome com 30 a 40 caracteres | Contador "{n}/40" visível | Igual; se o nome já tem 30+ ao abrir, o contador aparece **sem anúncio** |
| Nome com 40 caracteres | O campo para de aceitar, sem cor de erro | Igual |
| Enter no nome | Cria e entra (com texto); vazio: nada, teclado continua | **Fecha o teclado e fica na tela** (UX-D Dt2) |
| Tocar numa cor ou num ícone | Muda a seleção e a prévia | Muda a seleção, a prévia e o valor gravado **na hora** |
| Sair | "Cancelar" / voltar do Android → Início, sem criar | Saída / voltar do Android → **a mesma lista**, com nome, cor e ícone novos no cabeçalho (UX-D C1). Com teclado aberto, o primeiro voltar só fecha o teclado |
| Tocar em "Apagar lista" | — | Vai direto ao Início, sem diálogo; aviso de lista apagada ([aviso com ação](../moleculas/aviso-com-acao.md)) e acesso "Lixeira" ([Início](inicio-lista-de-listas.md)) |

## Acessibilidade
- Ordem `criar`: Cancelar → título → Nome → linha "pode trocar" → Cor → Ícone → Prévia → Criar.
- Ordem `editar`: saída → título → linha "valem na hora" → Nome → Cor → Ícone → Prévia → "Apagar lista". Ao abrir, o foco do leitor de tela vai para o **título** "Editar lista" (**[app]**).
- Grupos "Cor" e "Ícone" com papel `radiogroup`; opções `radio` com selecionado e posição ("Azul, selecionado, 1 de 5"). Sem indicação de "em uso" nos dois modos.
- Prévia: um único elemento, sem papel de botão, rótulo com nome, cor, ícone e contagem (no `editar`, a contagem real), atualizado a cada troca, sem região viva.
- "Criar" desativado: `accessibilityState.disabled` + dica "Digite um nome primeiro" (W-1).
- "Apagar lista": papel botão; rótulo com o nome da lista ("Apagar lista {nome}", W-3); dica de que vai para a lixeira e dá para desfazer (W-3). Sem `accessibilityAction` "Apagar lista" em outro lugar.
- Contador: anúncios ao **chegar** a 30 e a 40 (W-1), nos dois modos; o contador é dica do campo, não região viva.
- Sem asterisco de obrigatório. Contrastes: título 17,76:1; linhas de apoio 6,21:1; "Apagar lista" 6,57:1.

## Quando usar / quando não usar
- `criar`: só pela "Nova lista" do Início.
- `editar`: só pelo botão "Editar lista" do cabeçalho da lista (D-036). Nunca pelo Início, nunca para outra lista.
- Não acrescentar "Salvar", "Pronto" ou "Cancelar" ao `editar`. Se um dia entrar outra ação da lista (ex.: "Exportar esta lista", PO-013, R13), ela fica **acima** da divisória, nunca perto de "Apagar lista".
- Não abrir o `editar` como folha sobreposta: é tela inteira (UX-D E3).

## Onde aparece
`criar`: `Main.dc.html` l. 325-380 (versão do UI-1), aberta por `NovaLista.dc.html`; foco inicial `focusName`. `editar`: **ainda não existe no protótipo** (UI-3; quarto estado de tela, `edit`, sem mudar o estado inicial padrão).
