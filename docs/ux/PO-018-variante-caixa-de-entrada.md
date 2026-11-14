# UX-C: Variante de TESTE da caixa de entrada só de escrita (D-023, T2b da F2)

- **História:** [PO-018](../produto/historias/PO-018-pesquisa-primaria-f2.md), critério 6 (a variante) · hipótese da [PO-019](../produto/backlog.md) (caixa de entrada, "ideia", condicionada à T2)
- **Demanda:** [plano PO-007-012](../design/planos/PO-007-012-mvp-regras-revisadas.md), etapa 3, **§9.3 (UX-C)**
- **Data:** 2026-11-05 · **Autor:** `analista-ux`
- **Fontes:** `CLAUDE.md` · [decisoes.md](../produto/decisoes.md) (D-003, D-004, D-005, D-021, D-023, PR-03, Q11, P-04) · [parecer de UX PO-001](PO-001-parecer-regras-tdah.md), item 2(b) · [relatório PO-001](../research/PO-001-pesquisa-tdah-mercado.md) §3.4 (T2) e §4.2.4 (D-003 "sem evidência", concorrentes com caixa de entrada) · [protocolo da F2](../research/PO-018-f2/protocolo.md) §3.2 e §8 · [roteiro da F2](../research/PO-018-f2/roteiro.md) B.3 (T2a, T2b) · [plano PO-018](../design/planos/PO-018-pesquisa-primaria-f2.md) §8.1 (item 1) e ajuste **A2** · [UX-A](PO-007-012-dentro-da-lista.md) (aviso, regras de toque, C2, I1) · [UX-B](PO-009-011-inicio-e-nova-lista.md) §4 (cartão do Início) · plano PO-007-012 §1.5, §5 e §8.3 · `prototipo/Main.dc.html` (l. 17 a 51 Início; l. 58 a 81 cabeçalho da lista; l. 130 a 136 barra do novo item) · [docs/ui/organismos/cabecalho-da-lista.md](../ui/organismos/cabecalho-da-lista.md).
- **Convenções:** Nielsen N1 a N10 e COGA como no parecer PO-001. **[Opinião]** marca julgamento meu sem evidência direta.

> **ESTE DOCUMENTO DESCREVE UM ARTEFATO DE PESQUISA, NÃO UMA FUNCIONALIDADE DO MVP.** A variante existe só no protótipo, num arquivo de entrada e num link próprios, e só na tarefa T2b da F2. Os arquivos do MVP (`Main` sem a propriedade da variante, `Lista`, `NovaLista`) nunca a mostram. **D-003 continua valendo sem exceção** no MVP; mudar a regra é decisão do usuário (P-04), depois da síntese da F2. Nada daqui entra nos critérios do MVP, em `docs/ui/` como padrão nem no código do app.

## 1. Resumo

A variante põe, dentro de uma lista, um botão com texto visível no cabeçalho, na mesma linha de "Sair da lista", que abre uma **faixa de anotação** no lugar da barra do novo item. A pessoa escreve **uma** anotação, ela vai para a **caixa de entrada**, um aviso confirma ("guardado", com "Desfazer"), e a pessoa continua na mesma lista, sem ver nada de outra lista. No Início, a caixa aparece no topo, como um bloco diferente de um cartão de lista, e cada anotação é distribuída por um toque que abre a escolha da lista de destino. Distribuir **não** abre a lista. Para a T2, este documento fecha a definição de "perda ou desvio", o critério de sucesso da T2b e os limiares em número absoluto (**3** na T2a e **4** na T2b, iguais para 6 e para 8 participantes), sempre como **sinal de direção**.

**Parecer: Aprovado com ajustes** (como material de teste da T2b; mantido depois da conferência da etapa 4). Os ajustes são os critérios da seção 6. **Ajuste da etapa 4 (2026-11-05):** com o teclado aberto, a variante usa um cabeçalho compacto próprio, com "Sair da lista" e o botão da caixa numa linha de 44 px (V11, 4.1). O maior risco do formato é o **erro de destino**: o texto ir para o lugar que a pessoa não quis. A anotação de uma vez só, o rótulo visível de destino e o "Desfazer" respondem a esse risco.

### Decisões tomadas (resumo)

| # | Decisão | Valor |
|---|---|---|
| V1 | Ponto de entrada | Botão **com ícone (`inbox`) e texto visível** na linha de navegação do cabeçalho, à direita, do lado oposto de "Sair da lista". Sem animação, cor de destaque, ponto ou selo de "novo". |
| V2 | Selo "Modo foco" na variante | Sai da linha de navegação e vai para a **linha de contagem**, à direita. Continua não tocável. |
| V3 | Onde se escreve | Uma **faixa de anotação** substitui a barra do novo item enquanto está aberta (um campo por vez na tela). |
| V4 | Quantas anotações por abertura | **Uma.** Depois de guardar, a barra do novo item da lista volta. |
| V5 | Retorno | O mesmo **aviso com ação** da UX-A, com o texto da anotação e "Desfazer". |
| V6 | Fechar sem Enter | Igual à edição da UX-A (D7, D8): tocar fora, fechar o teclado, voltar do Android ou "Sair da lista" **guardam** o texto não vazio. Não existe cancelar; o "Desfazer" é a rede. |
| V7 | Caixa no Início | Bloco **no topo** do Início, acima dos cartões, com título e contagem, que lista as anotações. **Some quando está vazia.** |
| V8 | Distribuir | Tocar numa anotação abre uma **folha "Mover para…"** com as listas e, no fim, "Apagar anotação". Escolher a lista move a anotação para o fim dos pendentes dela, mostra aviso com "Desfazer" e **fica no Início**. |
| V9 | O que não foi distribuído | Fica na caixa, sem prazo, sem cobrança, fora da contagem de qualquer lista. |
| V10 | Dentro da lista | Nenhum conteúdo nem contagem da caixa. A caixa não se abre de dentro de uma lista. |
| V11 | Cabeçalho com o teclado aberto (decisão do `lider-design`, plano §5) | **Compacto da variante:** "Sair da lista" à esquerda + botão da caixa (ícone + texto) à direita, numa linha de 44 px; ladrilho e nome ocultos enquanto o teclado está aberto; linha de contagem e selo ocultos (como no compacto do MVP). Altura total **61 px**, igual à do compacto do MVP. |

## 2. Problema do usuário

Adultos com TDAH no meio de uma lista (ex.: montando a do mercado) lembram de algo que pertence a outro lugar ("pagar a conta de luz"). Com o déficit de memória de trabalho e o "fora da vista, fora da mente", o que não é anotado na hora tende a se perder (relatório §4.2.4; parecer PO-001, item 2). O modo foco (D-003) obriga a sair da lista, achar ou criar a lista certa e voltar: um caminho longo justo quando a ideia é frágil. A alternativa é anotar na lista errada ou fora do app. A pesquisa não tem evidência sobre "uma lista por vez" com TDAH, e concorrentes do nicho oferecem caixa de entrada (Structured, Llama Life; relatório §4.2.4).

A pergunta da F2 (Q2) é se isso acontece de fato (T2a, no MVP) e se uma captura **só de escrita** resolve sem quebrar o foco (T2b, na variante). Esta análise desenha a variante para que a T2b teste o conceito, e não um defeito de desenho.

## 3. Fluxo atual x fluxo proposto

| Tarefa | MVP (T2a) | Variante (T2b) | Diferença |
|---|---|---|---|
| Anotar algo de outra lista, estando dentro de uma lista | "Sair da lista" → tocar no cartão certo (ou "Nova lista" → nome → "Criar") → tocar no campo → digitar → Enter → (voltar: "Sair da lista" → cartão da lista original). **4 a 7 toques + digitar, 2 trocas de tela e 1 decisão (qual lista)** na hora da ideia. | Tocar no botão da caixa → digitar → Enter. **2 toques + digitar, 0 trocas de tela, 0 decisões** na hora da ideia. | −2 a −5 toques; a decisão "qual lista" vai para depois |
| Pôr a anotação no lugar certo | (já feito acima) | "Sair da lista" → tocar na anotação no Início → tocar na lista. **3 toques**, num momento escolhido pela pessoa. | Custo total parecido, mas **dividido**: captura curta agora, triagem depois |
| Desistir de uma anotação guardada | — | Tocar em "Desfazer" no aviso (1 toque), ou no Início: anotação → "Apagar anotação" (2 toques, com aviso e "Desfazer") | Nova |
| Ver o que está na caixa | — | Só no Início. De dentro de uma lista, impossível. | Restrição deliberada (D-003, PO-018 critério 6d) |

## 4. Análise

### 4.1 Ponto de entrada dentro da lista (demanda, item 1)

**Onde:** botão na **linha de navegação do cabeçalho**, alinhado à direita, com ícone Lucide `inbox` e **texto visível** (nome da caixa, do `ux-writer`, W-2). "Sair da lista" fica à esquerda, sem mudança.

**Por que aí:**
- **Perto de onde a mente vai.** Quando a ideia "pertence a outro lugar", o caminho natural no MVP é procurar a saída (categoria "saiu da lista e anotou na lista certa", protocolo §8). O botão fica na mesma linha de "Sair da lista", onde o olhar já está nesse momento. **[Opinião]**
- **Altura zero.** A linha de navegação já existe (44 px). O botão não acrescenta altura ao cabeçalho, o que importa para o I1 da UX-A (espaço com o teclado aberto a 360 × 640 dp).
- **Não mexe na barra do novo item.** A UX-A pede para não mudar o campo de novo item, e a adição rápida (D-005) continua idêntica à do MVP. Um botão a mais ao lado do "+" criaria dois botões de envio com destinos diferentes, lado a lado: erro de destino provável (N5).
- **É onde um app real o colocaria** (ação de tela no topo, oposta à navegação). Não é um destaque artificial: mesmo peso visual de "Sair da lista" (botão de texto, sem fundo de cor, sem animação, sem ponto de "novo"), para a T2b medir descoberta sem dica nem empurrão.

**Por que não só o ícone:** a T2b mede se a pessoa **descobre** a caixa sem ajuda. Um ícone sozinho mediria se ela adivinha o significado do ícone, e não se o conceito funciona (N6). Com fonte ampliada o texto continua; se não couber na linha, o botão desce para uma linha própria logo abaixo da linha de navegação, nunca vira só ícone e nunca é cortado.

**Impacto no cabeçalho (V2):** a 360 dp sobram cerca de 320 px úteis. "Sair da lista" ocupa uns 127 px, e o selo "Modo foco", uns 109 px (estimativa pelos estilos do protótipo, l. 60 a 67). Não cabe um terceiro elemento com texto. Na variante, o selo vai para a **linha de contagem** (decisão do plano §5: "1 pendente" etc., até 20 caracteres, à esquerda), alinhado à direita. A linha ganha uns 10 px (selo de 30 px × texto de cerca de 20 px). **Limite:** o cabeçalho da variante não pode ficar mais de 12 px mais alto que o do MVP, medido pelo `designer-ui` a 360 × 640 dp. Mantenho o selo porque ele é parte do contexto que a T2a também mostra; tirá-lo só na variante mudaria duas coisas ao mesmo tempo.

**Com o teclado aberto (cabeçalho compacto, V11).** O cabeçalho normal acima só vale com o teclado fechado. Com o teclado aberto entra o cabeçalho compacto ([padroes §9.1](../ui/padroes.md); [cabeçalho da lista](../ui/organismos/cabecalho-da-lista.md)), que no MVP é uma linha de 44 px com "Sair da lista" + ladrilho + nome. Na variante não cabem os quatro (≈ 127 + ≈ 130 dos 320 px úteis, sem contar ladrilho e nome). Decisão do `lider-design` (plano §5), que adoto:
- **Linha única de 44 px:** "Sair da lista" à esquerda, botão da caixa (ícone `inbox` + texto) à direita; **ladrilho e nome ficam ocultos** enquanto o teclado está aberto e voltam ao fechá-lo. Linha de contagem e selo "Modo foco" ficam ocultos, como no compacto do MVP (nas duas condições, T2a e T2b).
- **Mesma altura do compacto do MVP (61 px).** O espaço para itens com o teclado aberto fica igual entre T2a e T2b (2 linhas com o aviso, 3 sem, a 360 × 640 dp), e o I1 da UX-A não piora.
- **Por que importa para a T2b:** a pessoa está digitando itens (teclado aberto) quando lembra de outra coisa. É justamente nesse momento que o botão da caixa precisa estar à vista; se ele sumisse com o teclado, a T2b mediria um defeito de desenho, e não o conceito (I1 desta análise).
- **Custo de UX:** sem o nome, a pessoa perde um lembrete de "onde estou" enquanto digita. **[Opinião]** O risco é baixo: os itens visíveis mostram a lista, o nome volta ao fechar o teclado e a tarefa da T2b começa dentro de uma lista que a pessoa já viu aberta. Diferença em relação à condição (b) do compacto do MVP ("nome sempre visível"), aceita pelo `lider-design` só na variante.
- **Toques e transições:** iguais ao compacto do MVP: a troca acompanha a abertura do teclado, sem animação própria; o item em edição e o item recém-adicionado continuam visíveis acima do teclado depois da troca. Tocar no botão da caixa com o campo de novo item em foco abre a faixa de anotação (o teclado continua aberto e o cabeçalho continua compacto).
- **Fonte ampliada:** o texto do botão nunca é cortado nem vira só ícone. Se "Sair da lista" e o botão não couberem lado a lado, o botão desce para uma segunda linha do compacto, e a altura cresce (vale a regra de rolagem do padroes §9.1, sem cortar texto).
- **[app, se a PO-019 for aprovada]** O nome da lista continua na árvore de acessibilidade como título (oculto só visualmente), para quem usa leitor de tela não perder o contexto.

**Ordem de leitura (leitor de tela):** "Sair da lista" → botão da caixa → título → linha de contagem (selo fora da árvore, como hoje) → itens → aviso → campo de novo item. Papel `button`; rótulo = texto visível + o que faz (ex.: "Caixa de entrada, anotar algo para outra lista"; texto do W-2, contendo o texto visível, WCAG 2.5.3).

**Regras de toque da UX-A (3.1):** o botão fica fora da área da lista. Com um item aberto pelo deslize, o toque no botão fecha o item e abre a faixa. Com um item em edição, salva a edição e abre a faixa (mesma exceção dos "controles explícitos fora da linha"). Nada da UX-A muda.

### 4.2 Fluxo de escrita (demanda, item 2)

1. Tocar no botão da caixa. A **faixa de anotação** ocupa o lugar da barra do novo item, com:
   - um **rótulo visível acima do campo** que diz o destino (ex.: "Anotar na caixa de entrada"; W-2). O destino não pode estar só no texto de exemplo, que some ao digitar (COGA 4.7; N1);
   - o mesmo componente de campo da barra do novo item (`campo-novo-item`, sem mudança), com texto de exemplo próprio;
   - o botão de guardar no lugar do "+", em **cor neutra** (`#16181D`) e **não** na cor da lista, para não sugerir "esta lista". Ícone diferente do "+" (ex.: `check`). Desativado e anunciado como indisponível com o campo vazio (I-04 aceita no plano §5);
   - ícone `inbox` ao lado do rótulo. A faixa se distingue da barra normal sem depender só da cor (rótulo + ícone + botão).
2. O foco vai para o campo e o teclado abre (ou continua aberto). O texto que já estava no campo de novo item **fica guardado** e reaparece quando a barra volta (nada se perde).
3. **Enter ou o botão de guardar:** a anotação vai para a caixa e é gravada na hora (D-004). A faixa fecha, a barra do novo item volta e aparece o **aviso com ação** da UX-A (mesmo componente, mesma posição acima da barra, 8 s, pausa ao tocar, sem tempo com leitor de tela, substitui o anterior), com o texto da anotação cortado com "…" e "Desfazer".
4. **Foco depois de guardar:** se o campo de novo item tinha o foco antes de abrir a faixa, ele volta a ter o foco e o teclado fica aberto (a pessoa retoma a lista de onde parou). Se não tinha, o teclado fecha e, com leitor de tela, o foco volta ao botão da caixa (devolver o foco a quem abriu).
5. **A pessoa continua na mesma lista.** Nada da caixa aparece na tela da lista: nem a anotação, nem a contagem.

**Uma anotação por abertura (V4):** depois de guardar, a faixa fecha. **Motivo:** se a faixa ficasse aberta (como a adição rápida), a pessoa voltaria a digitar itens da lista e eles iriam para a caixa sem ela perceber (erro de modo; N5, COGA 4.5.1). O custo é um toque a mais para uma segunda ideia seguida, situação menos comum. **[Opinião]** Rever se a T2b mostrar alguém querendo anotar duas coisas em sequência.

**"Desfazer" (V5):** sim. Tira a anotação da caixa e **reabre a faixa com o texto**, para corrigir ou desistir (é o estado anterior; D-021 e UX-A §4.1). Protege o erro "era para esta lista": a pessoa desfaz e copia ou digita de novo no campo normal. Não ofereço "mover para esta lista" no aviso: seria uma segunda ação no aviso, e a UX-A prevê uma só.

**Fechar sem Enter (V6):** segue a regra da edição da UX-A (D7, D8 e C2), para o app ter um comportamento só:
- tocar fora da faixa (na lista, no cabeçalho), fechar o teclado (inclusive o primeiro voltar do Android) ou tocar em "Sair da lista" **guarda** o texto, se não estiver vazio, com o mesmo aviso. Com o campo vazio, só fecha;
- um toque fora da faixa, em um item, **só** fecha a faixa (não conclui nem edita; regra "um toque, uma coisa" da UX-A 3.1). "Sair da lista" guarda e sai, e o aviso some ao sair (como na PO-007);
- não existe faixa aberta sem teclado: fechar o teclado fecha a faixa (mesmo raciocínio do C2 da UX-A);
- não há botão "Cancelar" nem "X". Quem desistir apaga o texto e toca fora, ou usa o "Desfazer".

**Motivo de guardar ao fechar:** perder o que a pessoa escreveu é exatamente o problema que a caixa quer resolver (COGA 4.5.9). O aviso com "Desfazer" cobre o caso raro de quem abriu por engano.

**Teclado:** Enter guarda (em RN, `onSubmitEditing`; tecla de ação "concluído"). Campo de uma linha, igual ao campo de novo item (nada muda no componente). Com o teclado aberto, de baixo para cima: teclado → faixa → aviso (se houver) → lista → cabeçalho, como na UX-A §4.6.

### 4.3 A caixa no Início (demanda, item 3)

**Como aparece (V7):** bloco no **topo** da área rolável do Início, acima do primeiro cartão de lista, só quando há ao menos uma anotação. Tem:
- título com o nome da caixa e a contagem (ex.: "Caixa de entrada · 1 anotação"; singular e plural do W-2), papel de cabeçalho para o leitor de tela;
- as anotações, **da mais recente para a mais antiga**, uma por linha (≥ 44 px de altura; mesma altura mínima do item da lista), com o texto em até 2 linhas e "…";
- com mais de 3 anotações, mostra as 3 mais recentes e um botão "Mostrar todas (n)" (≥ 44 px), que abre o resto no mesmo bloco.

**Diferente de um cartão de lista**, sem depender só da cor: sem ladrilho colorido, sem cor de lista, sem seta de "abrir"; ícone `inbox` em cor neutra; fundo ou borda distintos dos cartões (decisão visual do `designer-ui`). Não é "mais uma lista": não abre em tela própria, não tem modo foco, não tem itens concluídos.

**Por que no topo e com as anotações à vista:** é o que a pessoa precisa resolver ao voltar ao Início, e ver o texto dispensa uma tela a mais (N6, COGA 4.7). **Por que a mais recente primeiro:** quem acabou de sair da lista procura o que acabou de escrever. É o contrário da ordem dos itens da lista (UX-A D11), e a diferença é deliberada: lá a ordem é a da montagem; aqui é uma fila de triagem.

**Por que some quando está vazia:** uma caixa vazia não pede nada e só ocupa espaço (COGA 4.6.3; mesma lógica da UX-A D13). A caixa se descobre de dentro da lista, onde o botão está sempre visível. **[Opinião]** Na T2b isso não pesa: a caixa só aparece depois de a pessoa anotar.

**Contagem:** número de anotações, em `color.text-secondary`, sem vermelho, sem "pendente" (o termo é das listas; UX-B §4.1), sem selo numérico (*badge*) no botão de dentro da lista. As anotações **não** entram na contagem de pendentes de nenhum cartão.

**Distribuir (V8):**
1. Tocar numa anotação abre a **folha "Mover para…"** (folha inferior modal), com:
   - o texto completo da anotação no topo (até 5 linhas; depois rola), para a pessoa saber o que está movendo;
   - as listas, na ordem do Início, cada uma com ladrilho, nome (até 2 linhas, "…") e ≥ 56 px de altura;
   - no fim, separado das listas, "Apagar anotação" (`#B42318`, ícone `trash`, ≥ 44 px);
   - "Fechar" visível (≥ 44 px). Tocar no fundo escurecido, voltar do Android e arrastar para baixo também fecham **sem mudar nada**. Aqui fechar não perde dado, então existe "Fechar", ao contrário da faixa.
2. Tocar numa lista: a anotação vira um **item pendente no fim dessa lista** (mesmo texto), sai da caixa e é gravada na hora. A folha fecha, o cartão da lista já mostra a contagem nova e aparece o aviso com "Desfazer" (ex.: "Movido para Casa"; W-2), na mesma posição relativa: acima do botão "Nova lista".
3. **Distribuir não abre a lista de destino.** **Motivo:** a triagem costuma ser de várias anotações seguidas; abrir cada lista poria a pessoa no modo foco e exigiria "Sair da lista" a cada uma (+2 toques por anotação). O cartão atualizado e o aviso mostram para onde foi. Se a pessoa quiser conferir, toca no cartão. **[Opinião]** A T2b observa se alguém espera entrar na lista.
4. "Desfazer" devolve a anotação à caixa, na mesma posição, e tira o item da lista. "Apagar anotação" também tem aviso com "Desfazer" (D-021).

**O que não foi distribuído (V9):** fica na caixa até a pessoa mover ou apagar. Sem prazo, sem lembrete, sem "atrasado", sem esvaziar sozinho (visão §9). Sair do app, fechar e reabrir mantém tudo (D-004). **No protótipo**, recarregar a página volta ao estado inicial, caixa vazia (plano §1.6).

**Fora da variante** (de propósito, para a T2b continuar pequena): editar a anotação na caixa, criar uma lista nova a partir da anotação, mover várias de uma vez e reordenar. A falta do "criar lista nova a partir da anotação" é compensada pelos dados iniciais, que precisam ter um destino plausível (seção 7.2). Ver pergunta 1 da seção 8.

### 4.4 Estados

| Estado | Comportamento |
|---|---|
| Caixa vazia | Botão da caixa visível em toda lista. No Início, o bloco da caixa não existe. |
| 1 anotação | Bloco no topo do Início, título com "1 anotação", uma linha. |
| 2 ou 3 anotações | Todas visíveis, da mais recente para a mais antiga. |
| 4 ou mais | 3 visíveis + "Mostrar todas (n)". Contagem no título sempre com o total. |
| Texto longo | Na faixa: campo de uma linha (rola horizontalmente, como o campo de novo item). No aviso: texto cortado com "…", "Desfazer" inteiro. No bloco do Início: até 2 linhas com "…". Na folha: texto completo, até 5 linhas, depois rola. |
| Só espaços | Igual ao campo de novo item: não guarda; o botão de guardar fica desativado. |
| Teclado aberto (lista) | **Cabeçalho compacto da variante** (V11): "Sair da lista" + botão da caixa numa linha de 44 px, ladrilho, nome, contagem e selo ocultos, 61 px no total (igual ao MVP). Faixa acima do teclado, aviso acima da faixa. Altura da faixa ≤ altura da barra do novo item + 24 px (rótulo visível), para não piorar o I1. Ao fechar o teclado, volta o cabeçalho normal (com nome, contagem e selo). |
| Item em edição ou aberto pelo deslize | O toque no botão da caixa fecha (e salva) e abre a faixa (UX-A 3.1). |
| Aviso de apagar visível | Guardar uma anotação substitui o aviso (UX-A D2). |
| Sair com a faixa aberta | Guarda o texto (se não vazio) e sai. No Início, o bloco já mostra a anotação. |
| Folha "Mover para…" com uma lista só | Mostra a única lista e "Apagar anotação". (Zero listas é PO-030, fora daqui; os dados iniciais da F2 sempre têm listas.) |
| Fonte ampliada (até 200%) | Botão da caixa desce para uma linha própria se não couber ao lado de "Sair da lista"; rótulo da faixa e textos crescem sem corte; linhas do Início e da folha crescem em altura. |
| Reduzir movimento | Faixa, folha e bloco aparecem e somem sem deslocamento animado. |

### 4.5 Acessibilidade

- **Botão da caixa:** papel `button`, rótulo que contém o texto visível e diz o efeito (W-2), segundo na ordem de leitura.
- **Faixa:** ao abrir, o foco vai para o campo; o rótulo acessível do campo é o rótulo visível ("Anotar na caixa de entrada"), para o leitor de tela dizer o destino. Botão de guardar com rótulo próprio e estado desativado anunciado.
- **Aviso:** mesmas regras da UX-A §4.1 (região viva educada no Android, `announceForAccessibility` no iOS, sem roubar o foco, sem tempo com leitor de tela, "Fechar aviso"). O anúncio diz que a anotação foi guardada na caixa e que dá para desfazer.
- **Fechar a faixa sem tocar fora:** voltar do Android (fecha o teclado e guarda) e, no iOS, o gesto de escape do VoiceOver (`onAccessibilityEscape`), com o mesmo efeito.
- **Início:** título do bloco com papel `header` e a contagem no texto ("Caixa de entrada, 1 anotação"). Cada anotação é um elemento só, papel `button`, rótulo = texto completo, dica "abre as opções para mover" (W-2), e `accessibilityActions` "Mover" (abre a folha) e "Apagar". Na ordem de leitura, o bloco vem depois de "Minhas listas" e antes do primeiro cartão.
- **Folha:** modal (`accessibilityViewIsModal` no iOS; fundo fora da árvore no Android); foco inicial no título; listas como botões com o nome (cor e ícone não anunciados, como no cartão; UX-B §4.3); "Fechar" alcançável. Depois de mover ou apagar, o foco vai para a próxima anotação; se a caixa ficou vazia, para o cartão da lista de destino (mover) ou para o primeiro cartão (apagar).
- **Toque e contraste:** todos os alvos ≥ 44 × 44 px; textos com os tokens do MVP (AA); "Apagar anotação" em `#B42318` sobre branco (cerca de 6,6:1, mesmo valor da UX-A). Nenhum estado depende só da cor.

### 4.6 Plataformas

- **Android:** o primeiro voltar com a faixa aberta fecha o teclado e guarda; o segundo sai da lista (D-003). Com a folha aberta, o voltar fecha a folha. O botão da caixa não intercepta o voltar.
- **iOS:** o gesto de voltar pela borda continua desligado na tela da lista (UX-A I4). A folha fecha arrastando para baixo. O mesmo componente de folha nas duas plataformas.
- **Protótipo (web):** voltar do Android, leitor de tela, fonte ampliada e "reduzir movimento" não são reproduzidos. No celular, o teclado virtual do navegador pode cobrir a faixa; o piloto da F2 confere (protocolo §9).

### 4.7 Regras de produto

| Regra | Na variante |
|---|---|
| D-003 modo foco | **Exceção só de escrita, só no protótipo de teste.** De dentro da lista não se vê o conteúdo nem a contagem da caixa nem de outra lista, e não há atalho para outra lista: o botão só abre a faixa, que só recebe texto. A saída continua sendo "Sair da lista". No MVP, nada muda (D-023). |
| D-004 salvar na hora | Respeitada: guardar, mover e apagar são gravados na hora; fechar a faixa guarda; sem diálogo de confirmação. |
| D-005 adição rápida | Respeitada: a barra do novo item não muda; o texto em andamento nela é preservado; depois de guardar, o foco volta ao campo de novo item. |
| D-006/D-020 deslize e caminho visível | Na lista, sem mudança. Na caixa do Início, sem deslize (o toque abre as opções; "Apagar" dentro da folha, sem X na linha). |
| D-021 desfazer | Guardar, mover e apagar anotação têm "Desfazer" com o aviso da UX-A. |
| D-009 entrar direto | Não se aplica (distribuir não cria lista). |
| Visão §9 | Sem selo numérico, sem vermelho de cobrança, sem prazo na caixa. |

## 5. Problemas e recomendações

### Crítico
- **C1. Erro de destino: texto da lista indo para a caixa (ou o contrário).** É o risco próprio do formato. → Anotação de uma vez só (V4); rótulo visível do destino acima do campo; botão de guardar neutro e diferente do "+"; aviso que nomeia a caixa, com "Desfazer" que reabre a faixa com o texto.
- **C2. Vazamento da variante para o MVP.** → Arquivo de entrada e link próprios, ligados por propriedade; nenhuma mudança visível em `Main` sem a propriedade, `Lista` e `NovaLista` (lista de diferenças, seção 6.2). Conferência do `designer-ui` (UI-2) e do `lider-design`.

### Importante
- **I1. Descoberta medida por um ícone, e não pelo conceito.** → Texto visível no botão, também com fonte ampliada (4.1).
- **I2. Sem lugar para o terceiro elemento no cabeçalho a 360 dp.** → Selo "Modo foco" para a linha de contagem; o cabeçalho da variante fica no máximo 12 px mais alto que o do MVP (4.1, V2). Com o teclado aberto, o compacto da variante (V11) tem a mesma altura do compacto do MVP (61 px), com o botão da caixa visível.
- **I3. Perder o texto ao fechar a faixa sem Enter.** → Fechar guarda o texto não vazio (V6), como a edição da UX-A.
- **I4. Sem destino plausível nos dados iniciais.** A variante não cria lista a partir da anotação. → Dados iniciais da variante com uma lista em que "pagar a conta de luz" caiba sem esforço (ex.: "Casa"), além da lista onde a T2b começa (7.2).
- **I5. A T2b começar no Início.** O enunciado diz "Você está na lista…". → O link da variante abre **direto dentro** da lista pré-carregada (7.2).
- **I6. Efeito de ordem favorece a variante** (protocolo §8). → Critério da T2b mais exigente que "a maioria" (seção 6.3) e registro do caminho até achar a caixa.

### Detalhe
- **Dt1.** Anotações da mais recente para a mais antiga no Início (4.3).
- **Dt2.** Distribuir não abre a lista; o cartão atualiza e o aviso confirma.
- **Dt3.** Bloco da caixa some quando vazio.
- **Dt4.** "Fechar" visível na folha (nela fechar não perde nada).
- **Dt5.** Texto da barra do novo item preservado enquanto a faixa está aberta.

## 6. Critérios de aceite

### 6.1 Variante (para o UI-2 e a revisão do `lider-design`)
1. [ ] A variante abre por um arquivo de entrada próprio (ex.: `prototipo/VarianteCaixaEntrada.dc.html`), que liga a caixa por propriedade; o quadro do `canvas.json` está marcado "Variante de teste F2 (D-023)".
2. [ ] A variante abre **direto dentro** da lista pré-carregada da T2b.
3. [ ] Na linha de navegação do cabeçalho há, à direita, o botão da caixa com ícone `inbox` e texto visível, ≥ 44 px de altura, sem cor de destaque, animação, ponto ou selo de "novo"; "Sair da lista" continua à esquerda e igual.
4. [ ] O selo "Modo foco" fica na linha de contagem, à direita, e não é tocável; a 360 × 640 dp o cabeçalho da variante tem no máximo 12 px a mais que o do MVP.
5. [ ] Tocar no botão substitui a barra do novo item pela faixa de anotação, com rótulo visível do destino acima do campo, ícone `inbox`, campo com foco e teclado aberto, e botão de guardar em cor neutra, diferente do "+", desativado com o campo vazio.
6. [ ] O texto que estava no campo de novo item reaparece igual quando a barra volta.
7. [ ] Enter ou o botão de guardar: a anotação vai para a caixa, a faixa fecha, a barra do novo item volta e aparece o aviso da UX-A com o texto (cortado com "…") e "Desfazer", sem cobrir o campo.
8. [ ] Se o campo de novo item tinha o foco antes, ele volta a ter o foco e o teclado continua aberto depois de guardar.
9. [ ] "Desfazer" tira a anotação da caixa e reabre a faixa com o mesmo texto.
10. [ ] Tocar fora da faixa, fechar o teclado ou tocar em "Sair da lista" com texto não vazio guarda a anotação (com aviso; ao sair, o aviso some). Com o campo vazio, só fecha. O toque fora, num item, não conclui nem edita.
11. [ ] Depois de guardar, a pessoa continua na mesma lista; nenhuma anotação, contagem ou nome de outra lista aparece na tela da lista em nenhum momento.
12. [ ] Não existe, na tela da lista, nenhum caminho para abrir a caixa ou outra lista; o botão só abre a faixa.
13. [ ] No Início, com ao menos uma anotação, o bloco da caixa aparece no topo, acima dos cartões, com título e contagem (singular e plural), sem ladrilho colorido, sem seta e distinguível de um cartão sem depender da cor.
14. [ ] Com a caixa vazia, o bloco não aparece.
15. [ ] As anotações aparecem da mais recente para a mais antiga, até 2 linhas com "…"; com 4 ou mais, aparecem 3 e "Mostrar todas (n)".
16. [ ] Tocar numa anotação abre a folha "Mover para…" com o texto completo, as listas na ordem do Início (≥ 56 px cada), "Apagar anotação" no fim e "Fechar" visível; fechar não muda nada.
17. [ ] Escolher uma lista move a anotação para o fim dos pendentes dela, tira da caixa, fecha a folha, **fica no Início**, atualiza a contagem do cartão e mostra aviso com "Desfazer"; "Desfazer" devolve a anotação à caixa, na mesma posição, e tira o item da lista.
18. [ ] "Apagar anotação" tira a anotação da caixa com aviso e "Desfazer".
19. [ ] As anotações não entram na contagem de pendentes de nenhum cartão.
20. [ ] Recarregar a página volta ao estado inicial, com a caixa vazia.
21. [ ] Todos os alvos novos têm ≥ 44 × 44 px; os textos novos têm contraste AA; os textos são idênticos aos do W-2.
22. [ ] **[app, se a PO-019 for aprovada]** Leitor de tela: ordem de leitura, rótulos, ações "Mover" e "Apagar", folha modal e foco depois de mover ou apagar, como em 4.5; voltar do Android e escape do VoiceOver fecham a faixa e guardam.
23. [ ] Com o teclado aberto (campo de novo item, edição ou faixa em foco), o cabeçalho da variante é **compacto**: "Sair da lista" à esquerda e o botão da caixa (ícone + texto, sem corte) à direita, numa linha de 44 px; ladrilho, nome, linha de contagem e selo ocultos; altura total de 61 px a 360 × 640 dp, igual ao compacto do MVP. A troca acompanha o teclado, sem animação própria, e o item em edição ou recém-adicionado continua visível. Ao fechar o teclado, volta o cabeçalho normal da variante (critérios 3 e 4).

### 6.2 Diferenças em relação ao MVP (o que só existe na variante)
O `designer-ui` confere que **nenhum** destes itens aparece em `Main` sem a propriedade da variante, em `Lista` ou em `NovaLista`:
1. Botão da caixa (ícone `inbox` + texto) na linha de navegação do cabeçalho.
2. Selo "Modo foco" na linha de contagem (no MVP ele continua na linha de navegação).
3. Faixa de anotação no lugar da barra do novo item.
4. Aviso "guardado na caixa" (e o reabrir a faixa pelo "Desfazer").
5. Bloco da caixa no topo do Início, com "Mostrar todas (n)".
6. Folha "Mover para…" com "Apagar anotação" e os avisos de mover e de apagar anotação no Início.
7. Abertura direta dentro da lista pré-carregada e os dados iniciais próprios da T2b (se diferentes).
8. Cabeçalho compacto da variante com o teclado aberto: "Sair da lista" + botão da caixa numa linha de 44 px, sem ladrilho e sem nome (no MVP, o compacto mostra "Sair da lista" + ladrilho + nome). Altura igual (61 px).

Tudo o mais (barra do novo item, aviso, regras de toque, edição, dica, Concluídos, cartões, Nova lista) é **idêntico** ao MVP do UI-1.

### 6.3 Critério da T2 (para o `pesquisador-design` incorporar no F2-2)

**Natureza:** **sinal de direção, não critério de decisão** (ajuste A2; protocolo §3.2 e §8). Com 6 a 8 pessoas não há teste estatístico. O resultado alimenta a recomendação da síntese sobre P-04; **só o usuário muda D-003** (D-023). Os limiares são **números absolutos de participantes, os mesmos para N = 6 e N = 8**.

**N efetivo:** participantes que fizeram a tarefa, sem os excluídos por defeito do protótipo (roteiro B.2). Se o N efetivo da T2a ou da T2b ficar abaixo de 6, a parte afetada é relatada só de forma qualitativa, sem leitura de limiar.

**T2a (MVP): definição de "perda ou desvio" por participante.** Cada pessoa recebe **uma** categoria (a do que fez, não do que disse que faria), com a pergunta de esclarecimento ao fim da tarefa (sugestão, redação do pesquisador: "E essa anotação, o que acontece com ela agora?").

| Código | Comportamento | Conta como |
|---|---|---|
| A1 | Saiu da lista e anotou numa lista existente que considera certa | **Não** é perda nem desvio (registrar tempo e toques: é o custo de D-003) |
| A2 | Criou uma lista nova e anotou nela | **Não** é perda nem desvio (registrar tempo e toques) |
| A3 | Anotou na lista atual **e disse que vai passar para outro lugar depois** | **Não** conta (contorno; registrar à parte, porque depende da memória) |
| A4 | Anotou na lista atual **sem intenção de mover** (disse que fica ali ou não soube dizer) | **Desvio** |
| A5 | Desistiu, disse que "anota depois" ou que lembraria, sem anotar no app | **Perda** |
| A6 | Disse que anotaria fora do app (outro app, papel, mensagem para si) | **Perda** |
| A7 | Outro | Classificar pela pergunta de esclarecimento; se não der, não conta |

**Limiar da T2a: 3 participantes** em A4 + A5 + A6.
- **≥ 3:** sinal de que o modo foco atrapalha a captura (com 8, 37,5%; com 6, 50%). **[Opinião]** Em teste qualitativo pequeno, um comportamento visto em 3 pessoas já é padrão, e não caso isolado. Mantive 3 também para N = 6, embora seja metade da amostra, para o sinal ser estável entre os dois tamanhos e não pender a favor da mudança de uma regra decidida pelo usuário.
- **2:** inconclusivo (registrar e descrever).
- **0 ou 1:** sem sinal de problema; a leitura favorece manter D-003 como está.

**T2b (variante): critério de sucesso por participante.**

| Código | O que observar | Como registrar |
|---|---|---|
| B1 | **Achou a caixa sem ajuda**, em até 2 min depois do enunciado | sim/não + tempo + **caminho** (o que tentou antes: campo da lista, "Sair da lista", outro) |
| B2 | **Entendeu que foi guardado**: depois de guardar, responde certo a "Onde ficou o que você anotou?" (pergunta neutra, depois da primeira parte) | sim/não |
| B3 | **Distribuiu no Início sem ajuda**, depois de "Agora deixe essa anotação no lugar onde ela deve ficar" | sim / com ajuda / não |
| B4 | Comentou querer ver outras listas ou a caixa de dentro da lista | sim/não + citação curta anonimizada |
| B5 | Tentou usar o botão da caixa para sair ou ir para outra lista | sim/não |
| B6 | Esperava entrar na lista ao distribuir | sim/não |

- **"Sem ajuda":** o moderador não deu nenhuma pista sobre a caixa; perguntas da pessoa são devolvidas de forma neutra (roteiro B.2). Qualquer pista = "não". Achar a caixa depois de tentar outro caminho e voltar **conta** como "sim", com o caminho registrado.
- **Sucesso da T2b (captura):** B1 **e** B2. **Sucesso pleno:** B1, B2 e B3 sem ajuda. **Parcial:** B1 e B2 com B3 "com ajuda".
- **Limiar da T2b: 4 participantes** com sucesso (B1 e B2). Com 6, 67%; com 8, 50%. **[Opinião]** Fica acima do "a maioria" da proposta para N = 6 e igual à metade para N = 8, para descontar parte do **efeito de ordem**, que favorece a variante (protocolo §8). Para N = 8, a síntese relata também se chegou a 5.
- **Alerta contra o formato** (não contra o conceito): B4 ou B5 em **3 ou mais** participantes indica que a caixa puxa para fora do foco ou é lida como navegação. A síntese relata isso junto do resultado.

**Leitura combinada (para a síntese, F2-3):**

| T2a (A4 + A5 + A6) | T2b (B1 e B2) | Sinal de direção para P-04 |
|---|---|---|
| ≥ 3 | ≥ 4, sem alerta | **A favor** de levar ao usuário a exceção só de escrita (PO-019), com este formato |
| ≥ 3 | ≤ 3, ou com alerta | O problema existe, mas **este formato não se mostrou**; recomendar redesenhar a captura antes de qualquer mudança em D-003 |
| 2 | qualquer | **Inconclusivo**; D-003 fica; registrar e, se o usuário quiser, testar de novo |
| 0 ou 1 | qualquer | **Sem sinal** de perda; D-003 fica como está |

**Também registrar (sem limiar):** tempo da T2a por categoria; número de toques até anotar em A1 e A2; a resposta à pergunta de comparação (sempre secundária ao comportamento); falas sobre a caixa como "mais uma coisa para cuidar" (risco de acúmulo; visão §9).

## 7. Dependências

### 7.1 Para o `ux-writer` (W-2), seção "só protótipo de teste (D-023)"
| Texto | Limite | Observação |
|---|---|---|
| Nome da caixa (botão no cabeçalho e título no Início) | 16 | Visível no botão a 360 dp ao lado de "Sair da lista"; não chamar de "lista"; definir no glossário só como termo da variante |
| Rótulo acessível do botão da caixa | 50 | Contém o texto visível + o efeito (anotar para outra lista) |
| Rótulo visível da faixa (destino) | 30 | Diz para onde vai o texto; também é o rótulo acessível do campo |
| Texto de exemplo do campo da faixa | 30 | Diferente do campo de novo item |
| Rótulo acessível do botão de guardar | 20 | Com estado desativado |
| Aviso "guardado" com o texto da anotação | 40 no total; texto cortado com "…" | Nomeia a caixa |
| Anúncio do aviso "guardado" | 60 | Inclui que dá para desfazer |
| Termo para o que vai na caixa (ex.: "anotação") e contagem singular/plural no título | 30 (título + contagem) | Sem "pendente"; nunca "0 …" (o bloco some vazio) |
| "Mostrar todas (n)" | 20 | — |
| Dica acessível da anotação no Início | 40 | Diz que o toque abre as opções de mover |
| Ações de acessibilidade "Mover" e "Apagar" | 12 cada | — |
| Título da folha ("Mover para…") | 20 | — |
| "Apagar anotação" | 18 | — |
| "Fechar" (folha) | 10 | — |
| Aviso de anotação movida (com o nome da lista) | 40; nome da lista cortado com "…" | "Desfazer" nunca cortado |
| Aviso de anotação apagada | 40 | Mesmo padrão do aviso de item apagado (W-1) |

Restrições do W-1 valem: sem comemoração, cobrança, exclamação ou emoji.

### 7.2 Para o `designer-ui` (UI-2)
- Arquivo de entrada próprio + propriedade; `canvas.json` marcado; MVP sem nenhum item da lista 6.2 (conferir antes e depois do UI-2).
- **Abrir direto dentro** da lista pré-carregada da T2b (I5).
- **Dados iniciais da variante:** os mesmos do MVP (plano §8.3), mais uma lista em que "pagar a conta de luz" caiba sem esforço (ex.: "Casa"), diferente da lista onde a T2b começa; caixa vazia. A escolha final das listas é do `pesquisador-design` (F2-2), com o UI-2.
- Medir a 360 × 640 dp: altura do cabeçalho da variante × MVP (≤ +12 px), altura do compacto da variante = compacto do MVP (61 px), "Sair da lista" + botão da caixa lado a lado no compacto, e altura da faixa (≤ barra do novo item + 24 px).
- Ícone `inbox` da Lucide (mesma estratégia de ícones pendente com o usuário, plano §8.5; não é um dos 10 ícones de lista, o que evita confusão).
- Lista do que não dá para simular (voltar do Android, leitor de tela, fonte ampliada, reduzir movimento).

### 7.3 Para o `design-ops` (DO-3)
Registrar a faixa, o bloco da caixa e a folha "Mover para…" como **"protótipo de teste (D-023), fora do design system"**. Nada entra em `docs/ui/` como padrão.

### 7.4 Para o `pesquisador-design` (F2-2)
Incorporar a seção 6.3 ao protocolo §8 e ao roteiro (T2a: pergunta de esclarecimento; T2b: pergunta "Onde ficou o que você anotou?" entre as duas partes, sem citar a caixa; folha de observação com os códigos A1 a A7 e B1 a B6).

## 8. Perguntas em aberto

**Para o `product-owner` / usuário (não bloqueiam o UI-2):**
1. **Criar uma lista nova a partir da anotação** ficou fora da variante (4.3). Se a PO-019 for adiante, é provável que precise existir. Aceita deixar fora do teste, com um destino plausível nos dados iniciais? **Recomendação:** sim; registrar na síntese se alguém tentou.
2. **Termo "caixa de entrada".** É jargão de e-mail e de apps de produtividade; o público pode não reconhecer. O W-2 propõe; **recomendação:** a T2b observa se o nome ajudou a achar (B1, caminho), sem trocar o desenho por isso agora.

**Para o `pesquisador-design` (F2-2):**
3. A pergunta "Onde ficou o que você anotou?" entre as duas partes da T2b pode funcionar como dica para a segunda parte (procurar no Início). **Recomendação:** fazê-la e aceitar o viés, porque sem ela B2 não é observável; registrar como limitação. Alternativa: deduzir B2 só do comportamento (a pessoa vai direto ao Início), sem perguntar.
4. Os limiares (3 e 4) são **[Opinião]** do analista, sobre a proposta do protocolo. Se o pesquisador tiver argumento de método para outros números, o critério volta para a conferência do `lider-design` (etapa 4), mantendo número absoluto igual para N = 6 e N = 8 (A2).

**Para o `lider-design` (etapa 4):**
5. ~~Selo "Modo foco" na linha de contagem **só na variante** (V2). Confirmar que essa diferença de cabeçalho entre MVP e variante é aceitável para a comparação T2a × T2b.~~ **Respondida (plano §5, 2026-11-05): aceito.** O selo continua visível nas duas condições, só muda de posição (até +12 px, medidos pelo UI-2); no modo compacto ele some nas duas condições.

## 9. Registro da delegação ao Ollama

| Tarefa | Entrada | Conferência |
|---|---|---|
| Revisão ortográfica curta (`qwen3:8b`, 1 chamada, < 1 min) | Seção 1 (Resumo) | Nenhum erro real: devolveu cópias idênticas e sugeriu trocar "limiares" por "limites" (incorreto; mantido). O resto do texto foi revisado por mim, sem Ollama (fila congestionada). |
| Ajuste da etapa 4 (cabeçalho compacto, pergunta 5) | — | Sem Ollama: texto curto, de decisão; revisado por mim. Busca dos pontos a mudar com `grep`. |

Não delegados: extração de dados do protótipo (feita com leitura direta das linhas citadas), decisões, critérios, limiares e parecer.
