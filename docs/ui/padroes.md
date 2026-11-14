# Padrões de interação e composição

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

## 4. Desfazer (PO-007, PO-012; UX-A §4.1)
Componente: [aviso com ação](moleculas/aviso-com-acao.md).
- Aparece depois de: apagar um item (edição, deslize ou ação de acessibilidade), "Limpar concluídos", "Desmarcar todos".
- **Um aviso por vez:** o novo substitui o anterior e reinicia o tempo; a ação anterior fica definitiva.
- Tempo: `duration.toast` (≥ 8 s; pausa com o dedo no aviso; sem limite com leitor de tela).
- Some ao: tocar "Desfazer", deslizar o aviso para o lado, ação "Fechar aviso", ser substituído, sair da lista, voltar do Android, segundo plano. Nunca reaparece.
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

## 10. Estados de pressionado, foco e desativado
Regra geral em [tokens §9.2](tokens.md#92-pressionado-e-foco-regra-para-todo-tocável): pressionado = `opacity.pressed`; foco = `focus.ring`; desativado = `opacity.disabled` + `disabled` + anúncio.

| Tocável | Pressionado | Foco (anel) | Desativado |
|---|---|---|---|
| Botão `primary` ("Nova lista", "Criar e abrir lista") | ✓ | ✓ | "Criar" com nome vazio ou só espaços; dica de acessibilidade do W-1 |
| Botão `text` ("Sair da lista", "Cancelar", "Entendi") | ✓ | ✓ (raio `radius.sm`) | — |
| Botão `text` tom `danger` ("Apagar" da edição) | ✓ | ✓ | — |
| Botão `icon` "+" | ✓ | ✓ | Campo vazio ou só espaços (I-04) |
| Botão `secondary` (ações em lote) | ✓ | ✓ | — (escondidas quando não se aplicam) |
| Botão `inverse` ("Desfazer") | ✓ | ✓ (anel em `color.text-inverse`, porque o fundo é invertido) | — |
| Botão `swipe-action` | ✓ | ✓ (só quando revelado) | — |
| Cartão de lista | ✓ | ✓ (raio `radius.xl` + 2) | — |
| Checkbox (círculo) | ✓ (só o círculo) | ✓ (no alvo) | — |
| Área de edição da linha | sem estilo de pressionado (evita piscar ao rolar e deslizar) | ✓ (na linha) | — |
| Cabeçalho "Concluídos (n)" | ✓ | ✓ | — |
| Opção selecionável (cor, ícone) | ✓ | ✓ (por fora do anel) | — |
| Campos de texto | — | borda `border.thick` em `color.text` (no `inline`, a cor da lista) | — |
| Selo, prévia, linha "tudo concluído", textos | não tocáveis | — | — |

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
| Contador do nome | `text.footnote` | à direita do rótulo "Nome" | 8 car. | não escrito (condicional à Q-A) | — |
| Rótulos acessíveis | — | não visíveis | conforme o W-1 (sem limite visual) | — | — |

## 12. Modo foco e saída da lista
Regras D-003, D-004. Sem caminho para outra lista; "Sair da lista" e o voltar do Android levam ao Início, sem confirmação. Ao sair: edição salva, aviso some (a exclusão vale). O selo "Modo foco" fica oculto no cabeçalho compacto (é lembrete, não ação).

## 13. Criar lista e entrar (D-009, D-026)
- Ao abrir a Nova lista: cor e ícone pré-selecionados pela D-PO-04, calculados a cada abertura; **foco no campo de nome com o teclado aberto** (§9.2).
- Enter no nome (com texto) ou "Criar e abrir lista" cria e entra na lista. Nome vazio: botão desativado e anunciado.
- Voltar do Android / "Cancelar": volta ao Início, sem confirmação.

## 14. Estados vazios e de erro
- Vazios: uma frase centralizada, `text.callout` em `color.text-secondary`, padding vertical `space.3xl`. Textos: Início (sem mudança, PO-030 em aberto); lista vazia "Digite o primeiro item no campo abaixo." (W-1).
- "Tudo concluído" no corpo: ver [lista de itens](organismos/lista-de-itens.md).
- **Erro:** continua sem estado de erro (entradas inválidas são evitadas).

## 15. Composição das telas

| Faixa | Início | Dentro da lista | Nova lista |
|---|---|---|---|
| Topo (fixo; `safe.top` + `space.sm`) | "Minhas listas" (`text.title`) + contagem | [Cabeçalho](organismos/cabecalho-da-lista.md) (normal / compacto) | "Cancelar" |
| Meio (rolável) | [Cartões](organismos/inicio-lista-de-listas.md) | Dica → [lista de itens](organismos/lista-de-itens.md) | [Formulário](organismos/formulario-nova-lista.md) |
| Sobreposto | — | [Aviso com ação](moleculas/aviso-com-acao.md), acima da barra | — |
| Base (fixa; `safe.bottom` + `space.sm`) | [Barra](organismos/barra-inferior.md) "Nova lista" | Barra do novo item | Barra "Criar e abrir lista" |

Margem lateral `space.screen` (a barra da lista usa `space.md`). Uma ação principal por tela, na base.
