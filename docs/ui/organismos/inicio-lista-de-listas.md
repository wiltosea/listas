# Organismo: Início (lista de listas)

> **Status:** DO-2 (2026-11-05), aplicado no protótipo pelo UI-1 (conferido no DO-3). **DO-4 (2026-11-16, MVP-2), especificação para o UI-3:** **linha de ações** de 44 sempre presente no topo, com o acesso "Lixeira" à direita e uma posição reservada para um futuro acesso (PO-004, "Sobre"); **aviso de lista apagada** acima de "Nova lista"; Início vazio com o texto neutro do W-3 e **sem "0 listas"**. Fontes: [UX-D](../../ux/PO-028-029-editar-apagar-lista.md) E9 a E11, §4.5 a §4.8; [UX-E](../../ux/PO-031-lixeira-de-listas.md) L1 a L3, L13, §4.1, §4.6; plano MVP-2 §9.2 pontos 3 e 4. Medição: [padroes §9.5](../padroes.md#95-início-com-a-linha-de-ações-a-360--640-dp-condição-do-plano-mvp-2-92-ponto-3).

**Objetivo:** mostrar todas as listas, quanto falta em cada uma, e levar a uma delas; dar acesso à lixeira quando ela tem listas.

## Anatomia
1. **Cabeçalho fixo:**
   - **Linha de ações** (44, sempre presente): à **direita**, o acesso **"Lixeira"** ([botão `text` tom `muted`](../atomos/botao.md), `trash` `icon.size.sm` + "Lixeira", `inicio.lixeira`), só quando há listas na lixeira; à **esquerda**, **posição reservada** para um futuro acesso (PO-004), hoje vazia;
   - "Minhas listas" (`text.title`, título nível 1);
   - contagem "{n} listas" / "1 lista" (`text.callout`, `color.text-secondary`); **com 0 listas, sem texto** (a linha mantém a altura).
2. **Lista rolável** de [cartões](../moleculas/cartao-de-lista.md) (≈ 78 de altura cada).
3. **Estado vazio:** "Sem listas. Toque em Nova lista para criar uma." (`inicio.vazio`, W-3; substitui "Nenhuma lista ainda. Crie a primeira abaixo.").
4. [Aviso com ação](../moleculas/aviso-com-acao.md) variação `list`, acima da barra, quando houver.
5. [Barra inferior](barra-inferior.md) com "Nova lista".

## Medidas e tokens

| Parte | Antes (MVP) | **Agora (MVP-2)** |
|---|---|---|
| Fundo | `color.background` (a tela inteira) | igual |
| Cabeçalho, padding | topo `safe.top` + `space.sm` · laterais `space.screen` · base `space.lg` | topo `safe.top` + `space.sm` (I-08 mantida) · laterais `space.screen` · **base `space.sm`** |
| Linha de ações | — | Altura `size.touch-min` (44), `flexDirection: row`, `alignItems: center`. Acesso "Lixeira" com `marginLeft: auto`, padding `0 space.xs`, margem direita −`space.xs`. Sem fundo e sem divisória (é parte do respiro do topo) |
| Linha de ações ↔ título | — | **0** (o alvo de 44 já dá o respiro visual: o texto de 20 fica centrado) |
| Título ↔ contagem | `space.2xs` | igual |
| Altura do cabeçalho (sem a área segura) | 90 (106 a 130%) | **126** (142 a 130%) |
| Lista | padding `0 space.screen space.xl`; gap entre cartões `space.sm` | igual; com o aviso visível, padding inferior extra = altura do aviso + `space.xs` |
| Estado vazio | padding `space.3xl` vertical, `space.md` lateral | igual; até 2 linhas (o texto do W-3 ocupa 2) |

**Regra da linha de ações (UX-E L3):** cada acesso tem uma **posição fixa** na linha (Lixeira: direita; reservado: esquerda). Um acesso que aparece ou some **nunca desloca o outro**, nem nada abaixo. A linha comporta no máximo os dois. O futuro acesso usa o mesmo botão `text` tom `muted`; o plano da PO-004 decide qual é e se as posições mudam. A 130%, "Lixeira" ocupa 94 de 320.

**Medição (condição do plano MVP-2 §9.2, ponto 3), a 360 × 640 dp, cartões com nome em 1 linha:**

| Escala | Navegação | Cartões inteiros antes → depois |
|---|---|---|
| 100% | gestos | **4 → 4** |
| 100% | três botões | **4 → 4** |
| 130% | gestos | **4 → 3** |
| 130% | três botões | **3 → 3** |

Detalhes, parte visível do cartão seguinte e o caso com aviso: [padroes §9.5](../padroes.md#95-início-com-a-linha-de-ações-a-360--640-dp-condição-do-plano-mvp-2-92-ponto-3).

## Estados

| Estado | O que aparece |
|---|---|
| Com listas, lixeira vazia | Linha de ações vazia (44, mesmo fundo), título, contagem, cartões na ordem de criação |
| Com listas e lixeira | Igual + "Lixeira" à direita da linha de ações |
| **Logo depois de "Apagar lista"** | Início **já sem a lista** no primeiro quadro, contagem atualizada, aviso `list` acima de "Nova lista" e, **no mesmo quadro**, "Lixeira" na linha de ações (sem salto). Com leitor de tela, foco na mensagem do aviso (`foco ao aparecer`) **[app]** |
| Aviso visível | Encerram o aviso (a lista fica na lixeira): tempo, dispensa, tocar num cartão (abre a lista), em "Nova lista", em "Lixeira" (abre a lixeira com a lista no topo), segundo plano. Rolar não encerra |
| "Desfazer" | A lista volta na mesma posição; a pessoa fica no Início; se o cartão estiver fora da vista, rola o mínimo para mostrá-lo inteiro acima do lugar do aviso (sem animação com reduzir movimento); o cartão entra com opacidade `duration.fast`, sem deslocar os outros com animação. Se a lixeira ficou vazia, "Lixeira" some, sem salto. Foco no cartão devolvido **[app]** |
| Sem listas, lixeira vazia | Linha de ações vazia, título, **contagem sem texto**, estado vazio, "Nova lista" |
| **Sem listas, com lixeira** (ex.: apagou a única) | Igual, com "Lixeira" na linha de ações. O texto vazio é o mesmo |
| Muitas listas | Rolagem; cabeçalho (com a linha de ações) e "Nova lista" sempre visíveis |
| Voltar da lixeira | Foco no acesso "Lixeira" ou, se ele sumiu, em "Minhas listas" **[app]** |

**Contagem com 0 listas (W-3 `inicio.contagem.zero`, §10 ponto 4):** o layout aceita esconder. Especificação: a linha **fica sem texto e fora da árvore de acessibilidade, mantendo a altura** (20; 26 a 130%), para o título, a linha de ações e o estado vazio não pularem quando a última lista sai e volta pelo "Desfazer". Para quem vê e para o leitor de tela, é o mesmo que "a linha não aparece".

## Acessibilidade
- Ordem de leitura: "Lixeira" (se houver) → "Minhas listas" (papel de cabeçalho) → contagem → cartões → texto vazio → aviso → "Nova lista".
- "Lixeira": papel botão; rótulo "Lixeira, {n} listas" / "Lixeira, 1 lista"; dica "Abre as listas apagadas" (W-3). **Sem número visível.** Contraste 5,70:1 sobre `color.background`. Área ≥ 44 × 44.
- Ao voltar de uma lista, foco de preferência no cartão de onde a pessoa saiu (UX-B D-4).

## Quando usar / quando não usar
- É a tela inicial e o único destino de "Sair da lista" e de "Voltar ao Início" (lixeira).
- Não editar nem apagar lista pelo Início (D-036). Não mostrar a quantidade da lixeira na tela nem selo de "novo". Não pôr na linha de ações nada que leve a uma lista.

## Onde aparece
`Main.dc.html` l. 71-127 (versão do UI-1, sem a linha de ações). O bloco da caixa de entrada (l. 79-95) e o aviso do Início (l. 113-119) são **só da variante de teste** ([prototipo-de-teste/caixa-de-entrada.md](../prototipo-de-teste/caixa-de-entrada.md)); o aviso `list` do MVP-2 usa a mesma posição (108 da base no protótipo). Linha de ações, "Lixeira", aviso `list` e texto vazio novo: UI-3, com o estado padrão **sem** listas na lixeira (a linha fica vazia).
