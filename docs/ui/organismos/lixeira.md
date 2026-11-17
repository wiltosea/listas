# Organismo: Lixeira

> **Status:** **novo, DO-4 (2026-11-16)**, especificação para o UI-3. Fontes: [UX-E](../../ux/PO-031-lixeira-de-listas.md) L4 a L12, §4.2 a §4.6; PO-031; D-040 a D-042, D-PO-06. Textos: [W-3](../../conteudo/PO-028-031-textos-mvp2.md) §6. Medições: [padroes §9.6](../padroes.md#96-lixeira-a-360--640-dp).

**Objetivo:** guardar as listas apagadas por 30 dias (D-040), deixar a pessoa reconhecê-las e restaurar, apagar de vez ou esvaziar, sem diálogo (D-041) e sem pressão de prazo (visão §9).

## Anatomia (de cima para baixo)
1. **Cabeçalho fixo:** saída à esquerda, [botão `text`](../atomos/botao.md) com `chevron-left` + "Voltar ao Início" (`lixeira.voltar`). **Nada tocável à direita** (é onde cai um toque duplo no acesso "Lixeira" do Início; UX-E C1).
2. Título "Lixeira" (`text.title`, nível 1).
3. **Linha do prazo:** "Listas apagadas ficam aqui por 30 dias. Dá para restaurar até lá." (`lixeira.prazo`; `text.footnote`, `color.text-secondary`), logo abaixo do título. Continua com a lixeira vazia.
4. [Cartões de lista na lixeira](../moleculas/cartao-de-lista-na-lixeira.md), **a lista apagada mais recentemente primeiro**.
5. Se houver **2 ou mais** listas: divisória + "Esvaziar lixeira" ([botão `text` tom `danger`](../atomos/botao.md), `trash`).
6. Lixeira vazia: no lugar dos cartões, "A lixeira está vazia." (`lixeira.vazia`).
7. [Aviso com ação](../moleculas/aviso-com-acao.md), quando houver, preso embaixo.
8. **Sem barra inferior** e sem botão `primary`.

## Medidas e tokens

| Parte | Valor |
|---|---|
| Fundo | `color.background` (como o Início: os cartões brancos se destacam) |
| Cabeçalho | padding topo `safe.top` + `space.sm` · laterais `space.screen` · base `space.xs` (64 sem a área segura); saída com padding `0 space.sm 0 space.xs`, margem esquerda −`space.xs` |
| Corpo (rolável) | padding `space.xs space.screen` + fim |
| Título + linha do prazo | um bloco: título, `space.xs`, linha (até 2 linhas a 360 dp; 2 também a 130% com o texto do W-3) |
| Bloco do título ↔ primeiro cartão | `space.xl` |
| Gap entre cartões | `space.sm` |
| "Esvaziar lixeira" | Depois do último cartão: `space.2xl` + divisória (`border.hairline`, `color.border`) + `space.md` + botão (44), alinhado ao início (padding `0 space.2xs`, margem esquerda −`space.2xs`) |
| Lixeira vazia | `text.callout`, `color.text-secondary`, centralizado, padding vertical `space.3xl`, lateral `space.md` |
| Fim do corpo | `safe.bottom` + `space.xl`; com aviso visível, `safe.bottom` + `space.sm` + altura do aviso + `space.xs` |
| Aviso | `safe.bottom` + `space.sm` acima da borda de baixo; largura do conteúdo |

A 360 × 640 dp: com fonte padrão, 2 cartões inteiros na primeira vista (e quase todo o 3º); a 130%, 1 inteiro e boa parte do 2º. "Esvaziar" fica no fim, por rolagem.

## Estados

| Estado | O que aparece |
|---|---|
| 1 lista | Um cartão; **sem** "Esvaziar" (some, não fica desativado) |
| 2 ou mais | Cartões + divisória + "Esvaziar lixeira" no fim |
| Muitas | Rola; mais recente primeiro |
| Restaurar | Cartão sai; a pessoa fica; sem aviso; anúncio ao leitor de tela |
| Apagar de vez | Cartão sai; aviso `purge`; com aviso visível, **soma** (`acumula`, `purge-many`) |
| Esvaziar | Todos os cartões e "Esvaziar" saem; aparecem o texto de lixeira vazia e o aviso `purge-many` (`foco ao aparecer`). A pessoa **fica** na lixeira |
| "Desfazer" | Todas as listas acumuladas voltam, com as datas originais, na ordem pela data de exclusão; "Esvaziar" volta se forem 2+ |
| Lixeira vazia | Título, linha do prazo e o texto vazio; **não volta sozinha ao Início** |
| Bloqueio de toque duplo | `duration.tap-guard` depois de restaurar ou apagar de vez ([cartão](../moleculas/cartao-de-lista-na-lixeira.md)) |
| Reduzir movimento | Cartões e aviso entram e saem sem animação; o bloqueio de 300ms continua |
| Sair (botão, voltar do Android **[app]**) | Vai ao Início; o aviso some e a exclusão vale. No Início, foco no acesso "Lixeira" ou, se ele sumiu, em "Minhas listas" **[app]** |

## Acessibilidade
- Ordem: saída → título → linha do prazo → cartões (três paradas cada) → "Esvaziar lixeira" → aviso.
- Saída: rótulo "Voltar ao Início". Voltar do Android, gesto e voltar preditivo fazem o mesmo; no iOS, só o botão.
- "Esvaziar lixeira": rótulo "Esvaziar lixeira, {n} listas", dica "Apaga todas de vez. Dá para desfazer."
- Foco quando o elemento focado some sem vizinho: aviso (se houver) ou "A lixeira está vazia.", movido por código **[app]**.
- Contrastes (claro): título 16,28:1; linha do prazo e texto vazio 5,70:1 sobre `color.background`. "Esvaziar lixeira" fica sobre o **fundo** da tela, não sobre um cartão: `color.danger-text` sobre `color.background` = **6,03:1** (escuro: `#CF726B` sobre `#101216` = 5,60:1), AA. Par novo, registrado em [tokens §3](../tokens.md#3-contraste-wcag-2x-medido-em-2026-11-05). Alvos ≥ 44.
- Nenhum texto ou ícone em vermelho, laranja ou de alerta, exceto "Apagar de vez" e "Esvaziar lixeira".

## Quando usar / quando não usar
- Só aberta pelo acesso "Lixeira" do Início (D-042). Nunca de dentro de uma lista ou de "Editar lista".
- Não abre lista, não mostra itens, não leva a nenhuma lista (D-003, D-PO-06). Restaurar **não** abre a lista.
- Nunca diálogo de confirmação. "Esvaziar" nunca no topo, no canto superior direito nem numa barra fixa.

## Onde aparece
Tela nova. **Ainda não existe no protótipo** (UI-3; estado padrão sem listas na lixeira e entrada própria, ex.: `prototipo/Lixeira.dc.html`, com datas de exclusão variadas).
