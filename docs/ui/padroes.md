# Padrões de interação e composição

> **DO-4 (2026-11-16, MVP-2), especificação para o UI-3:** desfazer no Início e na lixeira (§4), medições do cabeçalho com "Editar lista", de "Editar lista", do Início com a linha de ações e da lixeira (§9.3 a §9.6), estados (§10), limites (§11), modo foco (§12), criar e editar (§13), vazios (§14), composição (§15), apagar lista e lixeira (§16). Textos finais: W-3, [docs/conteudo/PO-028-031-textos-mvp2.md](../conteudo/PO-028-031-textos-mvp2.md) (em paralelo).
> **Status:** DO-2 (2026-11-05): padrões do protótipo (DO-1) **mais** as regras revisadas D-020 a D-026, conforme a [UX-A](../ux/PO-007-012-dentro-da-lista.md), a [UX-B](../ux/PO-009-011-inicio-e-nova-lista.md) e o [plano PO-007-012](../design/planos/PO-007-012-mvp-regras-revisadas.md) §5 e §8. **Especificação para o UI-1**: **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](README.md#conferência-do-ui-1-do-3)). Textos finais: [docs/conteudo/PO-007-012-textos-mvp.md](../conteudo/PO-007-012-textos-mvp.md) (W-1).

## 1. Toque na linha do item (PO-008, UX-A §3.1)
Componente: [item da lista](moleculas/item-da-lista.md).

**Um toque faz uma coisa só.** Ordem de prioridade:
1. **Há um item aberto pelo deslize?** Qualquer toque na lista só fecha esse item. Exceção: "Editar"/"Apagar" revelados executam a ação deles.
2. **Há um item em edição?** Toque fora do campo só salva e fecha a edição (o teclado fecha). Exceções, que salvam e **depois** executam a própria ação: "Sair da lista", "Desfazer", campo de novo item, cabeçalho "Concluídos", ações em lote. "Apagar" da edição apaga **sem salvar antes** (C1).
3. **Nada aberto:** círculo conclui/desmarca; o resto da linha abre a edição. Toque longo = toque.

**Alvos da linha** (D5):

| Zona | Largura | Altura | Faz |
|---|---|---|---|
| Círculo | `size.check-target` (52: margem `space.xs` + 44) | linha inteira | Conclui / desmarca |
| Zona inerte | `space.xs` (8) | linha inteira | Nada |
| Edição | do fim da zona inerte até a borda direita (inclui o espaço vazio à direita do texto) | linha inteira | Abre a edição |

O toque que encerra um deslize **não** abre a edição (o protótipo já tem `justDragged`).

## 2. Deslizar para editar ou apagar (atalho; D-006 revista por D-020)

| Etapa | Comportamento | Token |
|---|---|---|
| Começar | Só vira deslize depois de 8 na horizontal; vertical maior = rolagem | `gesture.swipe.slop` |
| Arrastar | Segue o dedo, sem transição, limitado a ±140 | `gesture.swipe.max` |
| Soltar | Passou de ±56 → abre (direita: Editar; esquerda: Apagar); senão volta | `gesture.swipe.threshold` |
| Aberto | Parado a ±96 | `gesture.swipe.open` |
| Animação | 180ms, `easing.standard`; 0 com reduzir movimento | `duration.swipe` |
| "Editar" | Fecha e abre a mesma edição do toque (§3) | — |
| "Apagar" | Apaga e mostra o [aviso com ação](moleculas/aviso-com-acao.md) | `color.danger` |
| Item em edição | Não desliza | — |
| Voltar do Android com item aberto | Fecha o item; o voltar seguinte sai da lista | — |

**iOS:** desligar o gesto de voltar pela borda esquerda na tela da lista (disputa com o deslize para a direita; UX-A I4). Não usar o deslize nativo do iOS (só abre para um lado).

## 3. Edição no lugar (PO-008)
- Campo [`inline`](atomos/campo-de-texto.md) multilinha substitui o texto, com cursor no fim e teclado aberto; cresce até 5 linhas e depois rola. Enter **salva** (não quebra linha).
- Item concluído em edição aparece **sem riscado** e com `color.text`; continua concluído.
- **Salva:** Enter, toque fora, fechar o teclado por qualquer meio (voltar do Android, gesto), sair da lista, app em segundo plano. Texto vazio ou só espaços mantém o original. **Não existe cancelar** (Escape de teclado físico salva; o protótipo troca o "Escape cancela").
- "Apagar" no fim da linha em edição ([botão `text`, tom `danger`](atomos/botao.md)); vai para baixo do campo quando o campo ficaria com menos de `size.edit-min-width` (160).
- Cabeçalho da lista fica **compacto** enquanto o teclado estiver aberto (§9).

## 4. Desfazer (PO-007, PO-012; UX-A §4.1; MVP-2: PO-029, PO-031)
Componente: [aviso com ação](moleculas/aviso-com-acao.md).
- Aparece depois de: apagar um item (edição, deslize ou ação de acessibilidade), "Limpar concluídos", "Desmarcar todos"; **DO-4:** "Apagar lista" (no Início), "Apagar de vez" e "Esvaziar lixeira" (na lixeira).
- **Onde fica:** dentro da lista, acima da barra do novo item; no Início, acima da barra "Nova lista"; na lixeira (sem barra), acima da área segura. Sempre `space.xs` acima do que está embaixo e com a largura do conteúdo.
- **Um aviso por vez:** o novo substitui o anterior e reinicia o tempo; a ação anterior fica definitiva. **Única exceção (DO-4, plano MVP-2 §9.2 ponto 2): na lixeira, "Apagar de vez" e "Esvaziar" acumulam** num só aviso (variação `acumula`); "Restaurar" não entra no acúmulo nem mexe no aviso.
- **Foco:** o aviso nunca rouba o foco, salvo a variação `foco ao aparecer` (só depois de uma troca de tela, como "Apagar lista" → Início, ou quando o elemento focado some sem vizinho, como "Esvaziar" ou apagar de vez a última lista).
- Tempo: `duration.toast` (≥ 8 s; pausa com o dedo no aviso; sem limite com leitor de tela).
- Some ao: tocar "Desfazer", deslizar o aviso para o lado, ação "Fechar aviso", ser substituído, sair da lista, voltar do Android, segundo plano. Nunca reaparece. **No Início (DO-4):** também ao tocar num cartão, em "Nova lista" ou no acesso "Lixeira"; rolar não encerra. **Na lixeira:** ao sair dela (botão ou voltar do Android); rolar e restaurar não encerram. **Abrir "Editar lista"** encerra o aviso de item da lista (UX-D E12).
- "Desfazer" devolve **só os itens afetados** ao estado e à posição de antes (entre os mesmos vizinhos); o que foi feito depois fica (plano §8.4 Q-D).
- Não rouba o foco nem fecha o teclado; não cobre o campo de novo item. Mesmo componente no Android e no iOS; sem "agitar para desfazer".

## 5. Adição rápida (D-005)
Componente: [campo de novo item](moleculas/campo-novo-item.md).
- Enter ou "+" adiciona ao fim dos pendentes, limpa e mantém foco e teclado.
- Campo vazio: "+" **desativado de verdade** e anunciado (I-04); Enter não faz nada e o teclado fica aberto.
- Depois de adicionar, a área rolável **rola até o item novo ficar visível** acima da barra (e do aviso, se houver). Necessário porque, com o teclado aberto, cabem só 2 ou 3 linhas (§9) e a dica pode ocupar o topo.
- Concluir, deslizar ou tocar em "Desfazer" com o campo em foco não fecham o teclado. Só abrir uma edição tira o foco do campo.

## 6. Concluir (D-007, D-025; UX-A §4.4)
Componentes: [checkbox](atomos/checkbox.md), [lista de itens](organismos/lista-de-itens.md).

| Momento | Com movimento | Com reduzir movimento |
|---|---|---|
| Toque no círculo | Marcação **na hora**: círculo cheio com check, texto riscado em `color.text-done` | Igual |
| Permanência | Item fica no lugar `duration.done-hold` (1 s); nova marcação reinicia o tempo de **todos** os marcados | Igual |
| Toque de novo durante o 1 s | Desmarca; não sai do lugar | Igual |
| Saída | **Todos os marcados saem juntos**: opacidade 1 → 0 e altura → 0 em `duration.done-exit` (250ms), `easing.standard`; os de baixo sobem com o encolhimento | Saem sem transição (0), depois do mesmo 1 s |
| Chegada | Aparece na posição de criação dentro da seção de destino, **sem animação** | Igual |
| Seção recolhida | Contagem do título muda quando o item chega; a seção não abre sozinha | Igual |

Desmarcar: o mesmo, com o item voltando à **posição original entre os pendentes** (ordem de criação).
Leitor de tela: anúncio "Item concluído: {item}" etc. (W-1); foco fica no item durante o 1 s e depois vai para o item que ocupou o lugar.

## 7. Seção "Concluídos" e ações em lote (PO-010, PO-012)
Componentes: [cabeçalho de seção recolhível](moleculas/cabecalho-de-secao.md), [par de ações em lote](moleculas/acoes-em-lote.md).
- A seção só existe com ≥ 1 concluído. Começa aberta; estado gravado por lista.
- Abrir/recolher: `duration.instant` (sem deslocamento animado).
- Ações em lote logo abaixo do cabeçalho, só com a seção aberta; sempre disponíveis como `accessibilityActions` do cabeçalho. Sem concluídos, não existem (nada desativado na tela).
- "Desmarcar todos": itens voltam às posições originais entre os pendentes (`duration.done-exit`, em grupo; 0 com reduzir movimento) e a seção some. "Limpar concluídos": os itens e a seção somem (`duration.done-exit`). Os dois mostram o aviso com "Desfazer".

## 8. Dica de primeiro uso (PO-008, UX-A §4.3)
Componente: [cartão de dica](moleculas/cartao-de-dica.md).
- Aparece na primeira vez em que a lista aberta tem ≥ 1 item (uma vez por instalação), no topo da área rolável, acima do primeiro pendente. Nunca com a lista vazia.
- Só "Entendi" dispensa; a dispensa é gravada na hora. Entra e sai com `duration.instant`.
- O texto fixo do rodapé ("Deslize um item…") **sai**.
- Protótipo: recarregar a página traz a dica de volta (F2).

## 9. Teclado aberto e espaço na tela (UX-A I1, plano §8.1)

### 9.1 Medição de "Dentro da lista" a 360 × 640 dp (`size.frame-min`)
Premissas (Android, pior caso realista): barra de status 24; teclado Gboard ≈ 256 + barra de navegação. **Navegação por gestos:** teclado + alça ≈ 280 → sobram **336** acima do teclado. **Três botões:** 256 + 48 = 304 → sobram **312**. Fonte padrão. Linha de item de 1 linha = 54; passo entre linhas = 54 + 8. Cabem *n* linhas se a altura útil ≥ 54n + 8(n − 1): 1 → 54, 2 → 116, 3 → 178.

| Parte | Altura |
|---|---|
| Cabeçalho novo, nome em 1 linha (`space.sm` + 44 + `space.sm` + [34 + 2 + 20] + `space.md` + 1) | 141 |
| Cabeçalho novo, nome em 2 linhas | 175 |
| Cabeçalho **compacto** (`space.xs` + 44 + `space.xs` + 1) | 61 |
| Barra do novo item com teclado (`space.xs` + 48 + `space.xs` + 1) | 65 |
| Aviso (48) + distância da barra (`space.xs`) | 56 |

| Cabeçalho | Aviso | Gestos (336): altura útil → linhas | Três botões (312): altura útil → linhas |
|---|---|---|---|
| Novo, nome em 1 linha | não | 130 → **2** | 106 → **1** |
| Novo, nome em 1 linha | sim | 74 → **1** | 50 → **0** |
| Novo, nome em 2 linhas | sim | 40 → **0** | 16 → **0** |
| **Compacto** | não | 210 → **3** | 186 → **3** |
| **Compacto** | sim | 154 → **2** | 130 → **2** |

**Condição (a) do `lider-design`:** depois da troca para o compacto, o item em edição e o item recém-adicionado continuam visíveis (ver [cabeçalho da lista](organismos/cabecalho-da-lista.md)); no app, rolar até eles depois que o teclado terminar de abrir.

**Decisão:** mesmo sem barra, com título 28/34 e topo unificado, o cabeçalho novo deixa **menos de 2 linhas** com o aviso visível (e 0 com nome longo). Por isso o **cabeçalho compacto** é especificado ([cabeçalho da lista](organismos/cabecalho-da-lista.md)): com o teclado aberto, o cabeçalho vira uma linha de 44 ("Sair da lista" + ladrilho + nome em 1 linha), e a linha de contagem e o selo ficam ocultos até o teclado fechar. Com ele, sobram **2 linhas com o aviso e 3 sem**, nos dois tipos de navegação. A UX-A (I1) já sugeria "sem a linha de progresso e com o título menor". No iOS (menor tela suportada: 375 × 667 pt, teclado ≈ 260) sobra mais espaço; a regra é a mesma nos dois sistemas.

Observações: a dica (≈ 108 a 128 de altura) fica dentro da área rolável e sai de vista com a rolagem até o item novo (§5). Com fonte ampliada nada disso cabe; a regra é a rolagem, sem cortar texto.

### 9.2 Medição da Nova lista a 360 × 640 dp (condição do foco inicial, plano §5)

| Parte | Altura |
|---|---|
| Cabeçalho ("Cancelar": `space.sm` + 44 + `space.xs`) | 64 |
| Barra "Criar e abrir lista" com teclado (`space.xs` + 56 + `space.xs`) | 72 |
| Altura útil | gestos **200** · três botões **176** |
| Conteúdo até a linha "pode trocar": `space.xs` 8 + título 34 + `space.xl` 24 + rótulo 20 + `space.xs` 8 + campo 48 + `space.xs` 8 + linha 20 | **170** (1 linha) · 190 (2 linhas) |

**Resultado:** com a linha **logo abaixo do campo de nome** e em **1 linha**, ela fica visível com o teclado aberto nos dois casos (170 ≤ 176). Em 2 linhas, some atrás do teclado com navegação de três botões (190 > 176). Largura disponível: 320 (360 − 2 × 20).
- Texto final do W-1, "Cor e ícone já vêm escolhidos. Você pode trocar.", mede **302** em Roboto 14 → **cabe em 1 linha** a 360 dp com fonte padrão (sobram 18).
- Versão curta do W-1, "Cor e ícone já escolhidos. Pode trocar.", mede **238** → continua em 1 linha até ≈ 130% de fonte. **Recomendação ao `lider-design`:** usar a versão curta, pela folga (o texto longo vai para 2 linhas a partir de ≈ 106% de fonte).
- **Decisão:** a condição do plano §5 está atendida; **o foco inicial no campo de nome fica**.

### 9.3 Cabeçalho da lista com "Editar lista" a 360 dp
**DO-4 (2026-11-16).** Componente: [cabeçalho da lista](organismos/cabecalho-da-lista.md). Medido com Roboto (Google Fonts, eixo de peso), +5% de folga para o iOS, como no DO-2. Escalas do Android: 100%, 115%, 130% (e 150%, 180%, 200%). Só o texto cresce; ícones, paddings e a linha de 44 não.

**Linha de navegação** (largura 320 = 360 − 2 × `space.screen`; os dois botões avançam `space.xs` sobre a margem):
- "Sair da lista": área de toque 46 + texto (78 a 100%). "Editar lista": 38 + texto (71 a 100%).
- Espaço sem toque entre as duas áreas = 336 − 84 − s × 149 = **252 − s × 149** (s = escala da fonte; 149 = soma das larguras dos dois textos a 100%).

| Escala | Espaço entre "Sair da lista" e "Editar lista" | Mínimo `space.xl` (24) | Arranjo |
|---|---|---|---|
| 100% | **103** | ✅ | Uma linha |
| 115% | **81** | ✅ | Uma linha |
| 130% | **58** | ✅ | Uma linha |
| 150% | 29 | ✅ | Uma linha |
| 180% | −16 | ❌ | **"Editar lista" desce** para uma linha própria de 44, alinhado à direita |

**Ponto em que o botão desce:** s > 228 / 149 ≈ **1,53**, ou seja, a partir da escala de **180%** do Android (o 150% ainda cabe, com 29). A UX-D estimava ≈ 120%; a medição real com Roboto é menor (os botões têm 124 e 109, não ≈ 127 e 130). Com outro texto do W-3, vale a mesma conta: desce quando s × (largura dos dois textos a 100%) > 228. A regra de layout (quebra com `columnGap` 24 e `marginLeft: auto`, [cabeçalho](organismos/cabecalho-da-lista.md)) resolve sozinha, sem medir no código.

**Linha de contagem com o selo** (largura 272 = coluna do nome): texto de contagem à esquerda, selo à direita, gap `space.xs`. Pior texto: "1200 pendentes" (102 a 100%). Selo = 42 + texto "Modo foco" (64 a 100%).

| Escala | Contagem + gap + selo | Cabe em 272? |
|---|---|---|
| 100% | 102 + 8 + 106 = **216** | ✅ |
| 115% | 117 + 8 + 115 = **240** | ✅ |
| 130% | 133 + 8 + 125 = **266** | ✅ (6 de folga) |
| 150% | 153 + 8 + 138 = 299 | ❌ → o selo desce para baixo da contagem, alinhado à direita, gap `space.2xs` |

**Altura do cabeçalho normal** (sem a área segura): `space.sm` + 44 [+ 44 se "Editar lista" desceu] + `space.sm` + nome + `space.3xs` + linha de contagem (max(texto, `size.chip` 30)) + `space.md` + 1.

| Escala | Nome em 1 linha | Nome em 2 linhas | Diferença para o MVP |
|---|---|---|---|
| 100% | **151** | 185 | +10 (a linha de contagem passa de 20 para 30 por causa do selo; mesma medição da V2) |
| 115% | 156 | 195 | +10 |
| 130% | 161 | 205 | +4 (a contagem a 130% já tem 26; o selo leva a 30) |
| 180% | ≈ 265 ("Editar lista" e o selo em linhas próprias) | — | +80 (linha extra de 44 + selo abaixo da contagem) |

**Com o teclado aberto:** o cabeçalho é o **compacto, sem mudança** (61, sem "Editar lista" e sem selo). As medições de itens visíveis do §9.1 continuam valendo.

### 9.4 "Editar lista" a 360 × 640 dp
**DO-4.** Componente: [formulário da lista](organismos/formulario-nova-lista.md), modo `editar`. Premissas do §9.1 (barra de status 24; navegação por gestos ≈ 24 embaixo; três botões 48; teclado com alça ≈ 280 / 304).

| Parte | 100% | 130% |
|---|---|---|
| Cabeçalho fixo (saída: `space.sm` + 44 + `space.xs`) | 64 | 64 |
| Topo do corpo `space.xs` + título + `space.xs` + linha "valem na hora" (1 linha a 100%; 2 a 130%) | 8 + 34 + 8 + 20 = 70 | 8 + 44 + 8 + 52 = 112 |
| `space.xl` + bloco Nome (rótulo e contador + `space.xs` + campo 48) | 24 + 76 | 24 + 82 |
| **Fim do campo, a partir do topo do corpo** | **170** | **218** |
| `space.xl` + Cor (rótulo + `space.sm` + 44) | 24 + 76 | 24 + 82 |
| `space.xl` + Ícone (rótulo + `space.sm` + 2 × 56 + `space.xs`) | 24 + 152 | 24 + 158 |
| `space.xl` + Prévia (rótulo + `space.xs` + cartão) | 24 + 106 | 24 + 125 |
| `space.2xl` + divisória + `space.md` + "Apagar lista" (44) | 93 | 93 |
| Fim `space.xl` | 24 | 24 |
| **Conteúdo total** | **693** | **772** |

| Situação | Área útil (gestos · três botões) | Resultado |
|---|---|---|
| Teclado fechado, 100% | 528 · 504 | Rola. "Apagar lista" fica abaixo da dobra (começa em 625), como a UX-D previu; a saída fica fixa e sempre visível |
| Teclado fechado, 130% | 528 · 504 | Rola; nada cortado; "Apagar lista" inteiro no fim |
| **Teclado aberto, 100%** | **272 · 248** | Título, linha, rótulo, **contador** e campo visíveis (170 ≤ 248) ✅. "Apagar lista" escondido |
| **Teclado aberto, 130%** | **272 · 248** | Idem (218 ≤ 248) ✅ |

A tabela usa o pior caso do limite (40 car., 2 linhas a 130%). **Com o texto final do W-3** ("As mudanças valem na hora.", 1 linha também a 130%), o fim do campo fica em **192** a 130% e o conteúdo total em 746.

Sem barra inferior, o teclado só encolhe a área rolável; não há nada fixo embaixo para subir. **"Apagar lista" nunca encosta no teclado**, porque some (com a divisória) enquanto ele está aberto.

### 9.5 Início com a linha de ações a 360 × 640 dp (condição do plano MVP-2 §9.2, ponto 3)
**DO-4.** Componente: [Início](organismos/inicio-lista-de-listas.md). A linha de ações (44) **substitui parte do respiro**: o topo continua `safe.top` + `space.sm` (I-08), o título vem logo abaixo da linha (o próprio alvo de 44 já dá o respiro visual) e a base do cabeçalho cai de `space.lg` (20) para `space.sm` (12), igual ao gap entre cartões.

| Parte | Antes (MVP) | Depois (MVP-2) | 130% antes | 130% depois |
|---|---|---|---|---|
| Cabeçalho fixo (sem a área segura) | 12 + 34 + 4 + 20 + 20 = **90** | 12 + **44** + 34 + 4 + 20 + 12 = **126** | 106 | 142 |
| Barra "Nova lista" (sem a área segura) | 80 | 80 | 80 | 80 |
| Cartão (nome em 1 linha) / passo | 78 / 90 | 78 / 90 | 91 / 103 | 91 / 103 |

Área dos cartões = 640 − barra de status (24) − navegação (24 gestos · 48 três botões) − cabeçalho − barra.

| Escala | Navegação | Área antes → depois | **Cartões inteiros antes → depois** | Parte visível do cartão seguinte |
|---|---|---|---|---|
| 100% | gestos | 422 → 386 | **4 → 4** | 62 → 26 (de 78) |
| 100% | três botões | 398 → 362 | **4 → 4** | 38 → 2 |
| 130% | gestos | 406 → 370 | **4 → 3** | 0 → 62 (de 91) |
| 130% | três botões | 382 → 346 | **3 → 3** | 74 → 38 |

**Resultado:** com fonte padrão o Início **não perde cartão inteiro** (4 nos dois tipos de navegação). Com 130% e navegação por gestos ele perde **1** (4 → 3): antes os 4 cabiam com 7 de folga, sem nada do 5º à vista; depois cabem 3 e mais de dois terços do 4º, o que ainda indica a rolagem. Com 130% e três botões, não perde (3 → 3). Com nomes em 2 linhas (cartão de 100), cabem 3 a 100% antes e depois.

**Com o aviso de lista apagada visível** (depois): o aviso (48 + `space.xs`; a 130%, até 2 linhas: 56 + `space.xs`) cobre o fim da área. 100%: 3 cartões inteiros (gestos e três botões). 130%: 3 (gestos) e 2 (três botões). É o momento em que a lista que sumiu deixa espaço, e a área extra de rolagem deixa o último cartão subir acima do aviso.

**Sem lixeira:** a linha existe e fica vazia (44 de altura). Não vira faixa estranha: tem o mesmo fundo `color.background` do Início, sem divisória, e ocupa o lugar do respiro que já existia acima do título.

### 9.6 Lixeira a 360 × 640 dp
**DO-4.** Componentes: [Lixeira](organismos/lixeira.md), [cartão de lista na lixeira](moleculas/cartao-de-lista-na-lixeira.md).

| Parte | 100% | 130% |
|---|---|---|
| Cabeçalho fixo (saída) | 64 | 64 |
| `space.xs` + título + `space.xs` + linha do prazo (2 linhas a 100%; 3 a 130%) + `space.xl` | 8 + 34 + 8 + 40 + 24 = 114 | 8 + 44 + 8 + 78 + 24 = 162 |
| Cartão, nome em 1 linha | 1 + 16 + 44 + 12 + 44 + 16 + 1 = **134** | 1 + 16 + 57 + 12 + (44 + 16 + 44) + 16 + 1 = **207** (ações em duas linhas) |
| Gap entre cartões | `space.sm` | `space.sm` |
| Fim, com 2+ listas: `space.2xl` + divisória + `space.md` + "Esvaziar lixeira" + `space.xl` | 32 + 1 + 16 + 44 + 24 | igual |

| Escala | Navegação | Área rolável | Cartões inteiros na primeira vista |
|---|---|---|---|
| 100% | gestos · três botões | 528 · 504 | **2** (+ 122 · 98 do 3º, de 134) |
| 130% | gestos · três botões | 528 · 504 | **1** (+ 147 · 123 do 2º, de 207) |

A tabela usa o pior caso do limite (80 car., 3 linhas a 130%). **Com o texto final do W-3** (65 car., 2 linhas também a 130%), o topo a 130% cai para 136 e a primeira vista mostra 1 cartão inteiro e 173 · 149 do 2º.

**Linha de ações do cartão** (largura interna 286; "Apagar de vez" avança `space.2xs` sobre o padding): espaço entre "Restaurar" e "Apagar de vez" = **234 − s × 162** (162 = soma dos dois textos a 100%).

| Escala | Espaço | Arranjo |
|---|---|---|
| 100% | **72** | Uma linha |
| 115% | **48** | Uma linha |
| 130% | 23 (< 24) | **Duas linhas:** "Restaurar" em cima à esquerda, "Apagar de vez" embaixo à direita, `space.md` (16) entre as linhas |

Ponto de quebra: s > 210 / 162 ≈ **1,30**, ou seja, a 130% já quebra (a UX-E previa a quebra com fonte ampliada). Nada é cortado; os dois nunca ficam na mesma coluna.

**Linha secundária do cartão** (largura do texto 230, sem chevron): "Sem itens · até 16 de dez." mede 161 a 100% e 210 a 130%, cabe em 1 linha; com 30 caracteres pode ir para 2 linhas a partir de ≈ 120% (quebra, nunca corta).

**Aviso na lixeira:** fixo embaixo, `safe.bottom` + `space.sm` acima da borda; com ele visível, a área rolável ganha embaixo a altura do aviso + `space.xs`, e o "Esvaziar lixeira" e o último cartão continuam alcançáveis acima dele.

## 10. Estados de pressionado, foco e desativado
Regra geral em [tokens §9.2](tokens.md#92-pressionado-e-foco-regra-para-todo-tocável): pressionado = `opacity.pressed`; foco = `focus.ring`; desativado = `opacity.disabled` + `disabled` + anúncio.

| Tocável | Pressionado | Foco (anel) | Desativado |
|---|---|---|---|
| Botão `primary` ("Nova lista", "Criar e abrir lista") | ✓ | ✓ | "Criar" com nome vazio ou só espaços; dica de acessibilidade do W-1 |
| Botão `text` ("Sair da lista", "Cancelar", "Entendi") | ✓ | ✓ (raio `radius.sm`) | — |
| Botão `text` tom `danger` ("Apagar" da edição; "Apagar lista", "Apagar de vez", "Esvaziar lixeira") | ✓ | ✓ | — (os do MVP-2 somem quando não se aplicam) |
| Botão `text` ("Editar lista", saídas de "Editar lista" e da lixeira) e tom `muted` ("Lixeira") | ✓ | ✓ (raio `radius.sm`) | — |
| Botão `icon` "+" | ✓ | ✓ | Campo vazio ou só espaços (I-04) |
| Botão `secondary` (ações em lote, "Restaurar") | ✓ | ✓ | — (escondidas quando não se aplicam) |
| Botão `inverse` ("Desfazer") | ✓ | ✓ (anel em `color.text-inverse`, porque o fundo é invertido) | — |
| Botão `swipe-action` | ✓ | ✓ (só quando revelado) | — |
| Cartão de lista | ✓ | ✓ (raio `radius.xl` + 2) | — |
| Checkbox (círculo) | ✓ (só o círculo) | ✓ (no alvo) | — |
| Área de edição da linha | sem estilo de pressionado (evita piscar ao rolar e deslizar) | ✓ (na linha) | — |
| Cabeçalho "Concluídos (n)" | ✓ | ✓ | — |
| Opção selecionável (cor, ícone) | ✓ | ✓ (por fora do anel) | — |
| Campos de texto | — | borda `border.thick` em `color.text` (no `inline`, a cor da lista) | — |
| Cartão de lista na lixeira (corpo) | **não tocável** (sem pressionado; com leitor de tela recebe foco como texto, com ações) | — | — |
| Selo, prévia, linha "tudo concluído", linhas "valem na hora" e do prazo, textos | não tocáveis | — | — |

## 11. Limites de caracteres e medições
Medidos com Roboto (fonte do Android), com folga de 5% para o San Francisco do iOS. Largura de referência: **360 dp**. "Cabe" = medido ≤ espaço. Textos do W-1 conferidos em 2026-11-05.

| Espaço | Estilo | Espaço útil a 360 dp | Limite | Texto do W-1 (medida) | Situação |
|---|---|---|---|---|---|
| Linha de contagem (cartão, prévia, cabeçalho) | `text.footnote` | 198 (cartão) | 20 car., 1 linha | "1200 pendentes" 100 · "Tudo concluído" 96 · "Sem itens" | ✅ |
| Nome da lista no cartão / prévia | `text.headline` | 198 | **40 car.** (provisório, Q-A); 2 linhas + "…" | — | regra de corte |
| Nome da lista no cabeçalho | `text.title` | 272 | 40 car.; 2 linhas + "…" | — | regra de corte |
| Nome no cabeçalho compacto | `text.headline` | ≈ 140 | 1 linha + "…" | — | regra de corte |
| Aviso de item apagado | `text.callout` | **208** (1 linha) | 40 car. no total; corte por largura no fim (o nome vem depois do prefixo) | "Item apagado: " 100 → sobram ≈ 100 para o nome (≈ 14 car. visíveis) | ✅ |
| Aviso de lote | `text.callout` | 208 | 30 car., sem corte | "1200 itens desmarcados" 165 · "1200 itens apagados" 140 | ✅ |
| "Desfazer" | `text.callout-strong` | sem corte | 10 car. | 60 | ✅ |
| Dica | `text.callout` | 288 | 120 car., até 3 linhas | 84 car. → 2 linhas | ✅ |
| "Entendi" | `text.callout-strong` | — | 12 car. | 51 | ✅ |
| "Apagar" (edição) | `text.callout-strong` | — | 10 car. (o nome do item só no rótulo acessível) | 48 | ✅ |
| "Concluídos (n)" | `text.callout-strong` | 260 | 20 car. | "Concluídos (1200)" ≈ 125 | ✅ |
| Ações em lote (cada) | `text.callout-strong` | **132** por botão (lado a lado) | 18 car. | "Desmarcar todos" 115 · "Limpar concluídos" 124 | ✅ (o "Limpar" tem só 8 de folga; com fonte > 100% os botões empilham) |
| Linha "tudo concluído" e lista vazia (corpo) | `text.callout` | 320 | 40 car., 1 linha | "Nada pendente. Novos itens entram aqui." 275 · "Digite o primeiro item no campo abaixo." 266 | ✅ |
| Linha "pode trocar" (Nova lista) | `text.footnote` | 320 | **1 linha**: ≤ 320 medidos (≈ 48 car.) | 302 (longa) · 238 (curta) | ✅ as duas; recomendada a curta (§9.2) |
| Contador do nome (criar e editar) | `text.footnote` | à direita do rótulo "Nome" | 8 car. | "{n}/40" (W-1 `novaLista.nome.contador`; D-033): "40/40" mede 38 (49 a 130%) | ✅ |
| Rótulos acessíveis | — | não visíveis | conforme o W-1 e o W-3 (sem limite visual; anúncios até 60 car.) | — | — |

### 11.1 Espaços novos do MVP-2 (DO-4, 2026-11-16; conferido com o W-3)
Medidos com Roboto + 5%, como acima, **com os textos finais do W-3** ([PO-028-031-textos-mvp2.md](../conteudo/PO-028-031-textos-mvp2.md); chaves entre parênteses). Os limites conferem com a UX-D §7.1, a UX-E §7.1 e o W-3 §8.

| Espaço | Estilo | Espaço útil a 360 dp | Limite | Texto do W-3 (medida a 100% · 130%) | Situação |
|---|---|---|---|---|---|
| Botão do cabeçalho (`lista.cabecalho.editar`) | `text.callout-strong` | linha de navegação (§9.3) | 12 car. | "Editar lista" 71 · 92 | ✅ uma linha até 150%; desce a partir de 180% |
| Saída de "Editar lista" (`editarLista.voltar`) | `text.callout-strong` | 282 (sozinha na linha) | 16 car. | "Voltar à lista" 83 · 108 | ✅ |
| Saída da lixeira (`lixeira.voltar`) | `text.callout-strong` | 282 | 16 car. | "Voltar ao Início" 100 · 130 | ✅ **1 linha até ≈ 280% de fonte**: o "pode ir a 2 linhas" do W-3 não acontece a 360 dp |
| Título "Editar lista" / "Lixeira" | `text.title` | 320 | 20 / 12 car., 1 linha | 132 · 171 / 81 · 105 | ✅ |
| Linha "valem na hora" (`editarLista.valemNaHora`) | `text.footnote` | 320 | 40 car., 1 linha a 100% | "As mudanças valem na hora." 184 · 239 | ✅ **1 linha também a 130%** |
| "Apagar lista" (`editarLista.apagar`) | `text.callout-strong` | sozinho | 14 car. | 80 · 104 | ✅ |
| Aviso de lista apagada (`aviso.listaNaLixeira`) | `text.callout` | **208** (1 linha) | 40 car. no total, corte no fim; parte fixa antes do nome, **≤ 140** | "Lista na lixeira: " 102 → sobram 106 (≈ 14 car. de nome) | ✅ |
| Aviso de apagar de vez (`aviso.apagadaDeVez`) | `text.callout` | 208 | idem | "Lista apagada de vez: " **149** → sobram 59 (≈ 7 a 8 car. de nome) | ⚠️ **passa 9 da regra de 140** (ver D4-1 no README) |
| Aviso acumulado / esvaziar (`aviso.apagadasDeVez.outros`) | `text.callout` | 208 | 30 car., sem corte | "1200 listas apagadas de vez" 191 | ✅ |
| Acesso "Lixeira" (`inicio.lixeira`) | `text.callout-strong` | posição direita da linha de ações | 10 car. | "Lixeira" 43 · 56 | ✅ |
| Linha do prazo (`lixeira.prazo`) | `text.footnote` | 320 | 80 car., até 2 linhas a 100% | 65 car. → 405 · 526 | ✅ **2 linhas a 100% e a 130%** (o §9.6 mede 3 linhas a 130%, pelo limite de 80) |
| Nome no cartão da lixeira | `text.headline` | **230** (sem chevron) | 40 car., 2 linhas + "…" | — | regra de corte |
| Linha secundária (`lixeira.cartao.linha`) | `text.footnote` | 230 | 30 car.; quebra, nunca corta | "3 itens · até 16 de dez." 140 · 182 · pior caso "1200 itens · até 31 dez. 2027" 181 · 235 | ✅ 1 linha a 100%; o pior caso vai a 2 linhas a 130% |
| Data com outro ano (W-3 §10 ponto 1) | `text.footnote` | 230 | 16 (W-3) ou 22 (alternativa) | Curta "1200 itens · até 31 dez. 2027" 181 · longa "1200 itens · até 31 de dez. de 2027" 219 · 284 | ✅ **as duas cabem** em 1 linha a 100% e quebram a 130%; o layout não decide entre elas |
| "Restaurar" / "Apagar de vez" | `text.callout-strong` | linha de ações (§9.6) | 10 / 14 car. | 67 / 96 | ✅ uma linha até 115%; duas a partir de 130% |
| "Esvaziar lixeira" (`lixeira.esvaziar`) | `text.callout-strong` | sozinho | 16 car. | 99 · 129 | ✅ |
| Lixeira vazia (`lixeira.vazia`) | `text.callout`, centralizado | 288 | 40 car., até 2 linhas | "A lixeira está vazia." 126 | ✅ 1 linha |
| Início vazio (`inicio.vazio`) | `text.callout`, centralizado | 288 | 50 car., até 2 linhas | "Sem listas. Toque em Nova lista para criar uma." 322 · 419 | ✅ 2 linhas (2 também a 130%) |
| Contagem do Início com 0 listas (`inicio.contagem.zero`) | `text.callout` | — | sem texto | — | ✅ o layout aceita: a linha fica sem texto e fora da árvore, **mantendo a altura** (§14) |

Rótulos acessíveis maiores que 60 com nome longo (`lixeira.cartao.rotulo`, W-3 §10 ponto 2) não têm efeito no layout.

## 12. Modo foco e saídas
Regras D-003, D-004. Sem caminho para outra lista; "Sair da lista" e o voltar do Android levam ao Início, sem confirmação. Ao sair: edição salva, aviso some (a exclusão vale). O selo "Modo foco" fica oculto no cabeçalho compacto (é lembrete, não ação).

**MVP-2 (DO-4):** três saídas no **mesmo lugar e com o mesmo desenho** (canto superior esquerdo, botão `text` com `chevron-left`), cada uma com o destino no texto (W-3):

| Tela | Saída visível e voltar do Android | Destino |
|---|---|---|
| Dentro da lista | "Sair da lista" | Início |
| Editar lista | "Voltar à lista" (W-3 `editarLista.voltar`) | **A mesma lista**, nunca o Início (UX-D C1). Com teclado aberto, o primeiro voltar só fecha o teclado e encerra o campo |
| Lixeira | "Voltar ao Início" (W-3 `lixeira.voltar`) | Início (encerra o aviso da lixeira; a exclusão vale) |

No iOS não há voltar do sistema: a saída visível é o caminho. Nenhuma tela nova leva a outra lista; a lixeira não abre lista e não existe acesso a ela de dentro de uma lista nem de "Editar lista".

## 13. Criar e editar lista (D-009, D-026, D-033, D-038)
Componente: [formulário da lista](organismos/formulario-nova-lista.md) (modos `criar` e `editar`).
- **Criar:** cor e ícone pela D-PO-04, calculados a cada abertura; **foco no campo de nome com o teclado aberto** (§9.2). Enter no nome (com texto) ou "Criar e abrir lista" cria e entra na lista. Nome vazio: botão desativado e anunciado. Voltar do Android / "Cancelar": volta ao Início, sem confirmação.
- **Editar:** abre com nome, cor e ícone atuais; **sem foco e com o teclado fechado**. Cor e ícone valem no toque; o nome vale a cada mudança com texto limpo não vazio; vazio ao sair do campo ou da tela volta ao nome que a lista tinha **ao abrir a edição**, sem erro. Enter fecha o teclado e fica na tela. Sem botão de salvar, sem barra inferior, sem aviso de "salvo".
- **Contador do nome (D-033), nos dois modos:** limite 40 (o campo para de aceitar, sem cor de erro), "{n}/40" visível de 30 a 40. Ao abrir a edição com 30 ou mais, o contador já aparece, sem anúncio.

## 14. Estados vazios e de erro
- Vazios: uma frase centralizada, `text.callout` em `color.text-secondary`, padding vertical `space.3xl`, lateral `space.md`, até 2 linhas.
- **Início vazio (DO-4):** um texto neutro único, "Sem listas. Toque em Nova lista para criar uma." (W-3 `inicio.vazio`; 2 linhas), com e sem lixeira, primeiro uso ou depois de apagar a última lista. A **linha de contagem fica vazia** (sem "0 listas", UX-D Dt1): ela mantém a altura, sem texto e fora da árvore de acessibilidade, para nada pular quando a última lista é apagada ou volta pelo "Desfazer". Com listas na lixeira, o acesso "Lixeira" aparece na linha de ações; o texto vazio é o mesmo.
- **Lixeira vazia (DO-4):** título, linha do prazo e "A lixeira está vazia." (W-3 `lixeira.vazia`) no lugar dos cartões; sem "Esvaziar". Só se chega a ela pelas ações lá dentro; a tela não volta sozinha ao Início.
- Lista vazia: "Digite o primeiro item no campo abaixo." (W-1). "Tudo concluído" no corpo: ver [lista de itens](organismos/lista-de-itens.md).
- **Erro:** continua sem estado de erro (entradas inválidas são evitadas; nome vazio na edição volta ao anterior).

## 15. Composição das telas

| Faixa | Início | Dentro da lista | Nova lista | **Editar lista** | **Lixeira** |
|---|---|---|---|---|---|
| Topo (fixo; `safe.top` + `space.sm`) | **Linha de ações** (44; "Lixeira" à direita) + "Minhas listas" (`text.title`) + contagem | [Cabeçalho](organismos/cabecalho-da-lista.md) (normal com "Editar lista" / compacto sem) | "Cancelar" | Saída "Voltar à lista" | Saída "Voltar ao Início" |
| Meio (rolável) | [Cartões](organismos/inicio-lista-de-listas.md) | Dica → [lista de itens](organismos/lista-de-itens.md) | [Formulário](organismos/formulario-nova-lista.md) | Formulário modo `editar` → divisória → "Apagar lista" | Título, linha do prazo, [cartões](moleculas/cartao-de-lista-na-lixeira.md), divisória → "Esvaziar lixeira" ([organismo](organismos/lixeira.md)) |
| Sobreposto | **[Aviso](moleculas/aviso-com-acao.md) de lista apagada**, acima da barra | Aviso, acima da barra | — | — | Aviso (`acumula`), acima da área segura |
| Base (fixa; `safe.bottom` + `space.sm`) | [Barra](organismos/barra-inferior.md) "Nova lista" | Barra do novo item | Barra "Criar e abrir lista" | **sem barra** | **sem barra** |

Margem lateral `space.screen` (a barra da lista usa `space.md`). No máximo uma ação principal por tela, na base; "Editar lista" e "Lixeira" não têm ação principal.

## 16. Apagar lista e lixeira (PO-029, PO-031; DO-4)
Componentes: [botão `text` tom `danger`](atomos/botao.md), [aviso com ação](moleculas/aviso-com-acao.md), [Início](organismos/inicio-lista-de-listas.md), [Lixeira](organismos/lixeira.md), [cartão na lixeira](moleculas/cartao-de-lista-na-lixeira.md).

**Ações de apagar no fim da tela.** "Apagar lista" e "Esvaziar lixeira" seguem a mesma regra: último elemento do conteúdo rolável, depois de `space.2xl` + divisória (`border.hairline`, `color.border`, largura do conteúdo) + `space.md`; botão `text` tom `danger` com `trash`, alinhado ao início; nunca na barra fixa de baixo nem nos cantos superiores. "Apagar lista" some (com a divisória) enquanto o teclado está aberto; "Esvaziar" só existe com 2 ou mais listas. Sumir não desloca nada acima.

**Caminho de "Apagar lista":** toque → Início já sem a lista, contagem atualizada no primeiro quadro (sem animação de saída) → aviso de lista apagada acima de "Nova lista" e, **no mesmo quadro**, o acesso "Lixeira" na linha de ações (posição reservada, sem salto). Com leitor de tela, o foco vai para o aviso (variação `foco ao aparecer`).

**"Desfazer" no Início:** a lista volta na mesma posição; a pessoa fica no Início; se o cartão estiver fora da vista, a lista rola o mínimo para mostrá-lo inteiro acima do aviso; o cartão entra com opacidade (`duration.fast`, 0 com reduzir movimento), sem animar os outros. Se a lixeira ficou vazia, o acesso "Lixeira" some, sem salto.

**Na lixeira:**
- Restaurar: sem aviso; o cartão sai (opacidade `duration.fast`, 0 com reduzir movimento) e os de baixo sobem; anúncio ao leitor de tela (W-3).
- Apagar de vez / Esvaziar: o cartão (ou todos) sai do mesmo jeito; aviso com "Desfazer", que **acumula** enquanto visível.
- **Bloqueio de toque duplo:** por `duration.tap-guard` (300ms) depois de "Restaurar" ou "Apagar de vez", os toques nos cartões são ignorados (com e sem reduzir movimento). Sem mudança visual.
- "Desfazer" devolve todas as listas acumuladas à lixeira, com as datas originais e na ordem pela data de exclusão.

**Prazo sem cobrança:** a data do cartão ("até {dia} de {mês}", "até hoje") usa sempre o mesmo estilo (`text.footnote`, `color.text-secondary`): sem cor, sem negrito, sem ícone, sem destaque no último dia. Vermelho só nos botões de apagar.
