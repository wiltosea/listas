# PO-009 e PO-011: Início (pendentes) e Nova lista (cor e ícone padrão variados)

- **Histórias:** [PO-009](../produto/historias/PO-009-pendentes-no-inicio.md) · [PO-011](../produto/historias/PO-011-cor-icone-padrao-variados.md)
- **Demanda:** etapa **UX-B** do [plano PO-007-012](../design/planos/PO-007-012-mvp-regras-revisadas.md) (seção 3, "1b")
- **Data:** 2026-11-05 · **Autor:** `analista-ux`
- **Fontes:** `CLAUDE.md` · [decisoes.md](../produto/decisoes.md) (D-003, D-008, D-009, D-024, D-026, D-PO-04) · [visão §9](../produto/visao.md) (princípios 1, 5, 6, 9, 10) · [parecer de UX PO-001](PO-001-parecer-regras-tdah.md) §2(a), §4, §5.5, §6 · [relatório PO-001](../research/PO-001-pesquisa-tdah-mercado.md) §4.2.4 · [roteiro da F2](../research/PO-018-f2/roteiro.md) (T1, T6) · [docs/ui/tokens.md](../ui/tokens.md) §2.1 e §3.1 (contrastes) · `prototipo/Main.dc.html` (linhas 17–54 Início, 143–193 Nova lista, 344–358 e 413–466 lógica).
- **Fora desta análise:** a tela "Dentro da lista" (UX-A, em paralelo), inclusive o cabeçalho dela com "X de Y concluídos" e barra (ver P-3 em "Perguntas em aberto"). O Início sem nenhuma lista (PO-030), editar lista (PO-028) e apagar lista (PO-029) aguardam a decisão P-06 do usuário e aparecem aqui só como **dependências**.
- **Convenções:** Nielsen N1–N10; COGA = padrão do W3C COGA citado no parecer PO-001. **[Opinião]** marca julgamento meu sem evidência direta da pesquisa.

## 1. Resumo

O Início passa a mostrar quantos itens faltam em cada lista, com textos distintos para "lista sem itens" e "tudo concluído", e **a barra de progresso sai** do cartão, porque mede o feito, volta para trás a cada item adicionado e repete visualmente o "X de Y" que a PO-009 proíbe. Na "Nova lista", a pré-seleção variada (D-PO-04) usa os controles que já existem; o ajuste necessário é deixar claro, com uma linha curta e uma prévia acessível, que a escolha já está feita e pode ser trocada. O rótulo do cartão para o leitor de tela hoje esconde a contagem e precisa mudar.

**Parecer: Aprovado com ajustes** (PO-009: Aprovado com ajustes · PO-011: Aprovado com ajustes).

## 2. Problema do usuário

- **PO-009:** a pessoa quer saber, sem entrar numa lista (o que quebraria o foco e custaria toques), **o que ainda falta**. Hoje o cartão diz "2 de 5 concluídos" e mostra uma barra: a resposta exige uma subtração de cabeça (memória de trabalho, parecer PO-001 §2) e, numa lista acumulada, o número e a barra curta podem soar como cobrança (visão §9, princípio 5; parecer §5.5).
- **PO-011:** toda lista nova vem Azul + Carrinho. Quem não escolhe (o comportamento que queremos permitir, visão §9 princípio 6) acaba com listas iguais, e o reconhecimento visual que justifica D-008 se perde (parecer PO-001 §4). O carrinho ainda sugere "compras" para qualquer lista.
- Ambos os problemas estão claros e documentados; nenhum precisa de pesquisa nova antes de seguir. A F2 confirma (T1, T6; seção 8).

## 3. Fluxo atual x fluxo proposto

### 3.1 Saber quanto falta numa lista (PO-009)

| | Atual (protótipo) | Proposto |
|---|---|---|
| Passos | Olhar o cartão → ler "2 de 5 concluídos" → subtrair (5 − 2) | Olhar o cartão → ler "3 pendentes" (texto final do `ux-writer`) |
| Toques | 0 | 0 |
| Decisões/cálculos | 1 cálculo mental | nenhum |
| Leitor de tela | Lê só "Abrir lista Mercado": **a contagem não é anunciada** (o `aria-label` do botão substitui o conteúdo, linha 26) | Lê "Mercado, 3 pendentes, botão" |
| Alternativa sem a contagem | Sair da lista → abrir a outra → contar → sair → reabrir a primeira (≈ 4 toques e 2 trocas de contexto) | Igual, mas deixa de ser necessária |

### 3.2 Criar uma lista (PO-011)

| | Atual | Proposto |
|---|---|---|
| Caminho mínimo | "Nova lista" → digitar o nome → "Criar e abrir lista" ou Enter → entra na lista (D-009) | Igual (1 toque + digitação + 1 toque ou Enter) |
| Cor e ícone sem tocar neles | Sempre Azul + Carrinho | Primeira cor e primeiro ícone da ordem fixa usados pelo menor número de listas (D-PO-04), calculados ao abrir a tela |
| Trocar cor/ícone | 1 toque em cada | Igual |
| Indicação de que é opcional | Nenhuma (a pessoa deduz pelo anel de seleção) | Linha curta dizendo que cor e ícone já vêm escolhidos e podem ser trocados (texto do `ux-writer`) |

Nenhum toque a mais em nenhum dos dois fluxos.

## 4. Análise

### 4.1 Contagem de pendentes no cartão (PO-009)

**Formato (intenção; redação final do `ux-writer`):**

| Estado da lista | Intenção do texto | Exemplo só para ilustrar | Não pode |
|---|---|---|---|
| ≥ 1 pendente | Número **no início**, seguido de um substantivo neutro; singular e plural corretos | "1 pendente" / "3 pendentes" | "faltam só…", "ainda", "atrasado", "X de Y", porcentagem, total de itens |
| Itens existem, **todos concluídos** (0 pendentes) | Constatar, em tom neutro, que não há nada pendente; sem comemorar | "Nada pendente" | "0 pendentes" (parece erro ou vazio), ponto de exclamação, emoji, "Parabéns", "Você arrasou" (visão §9, princípios 5 e 10; parecer §6) |
| **Sem nenhum item** | Constatar que a lista não tem itens; não pode soar como abandono nem como convite insistente | "Sem itens" | Confundir com o estado anterior; "Lista abandonada"; chamada para ação ("Adicione algo!") |

Motivos:
- **Número no início:** a pessoa varre os cartões de cima para baixo e lê o começo de cada linha; o número na frente responde a pergunta sem ler a frase toda (N6, COGA 4.7). **[Opinião]**
- **Dois textos diferentes para os dois "zeros":** são situações diferentes para a pessoa (nunca usou × terminou), e o critério 3 da PO-009 pede isso. Usar a palavra "concluído" no estado "tudo concluído" é aceitável, mas o `ux-writer` deve garantir que os dois textos não comecem pela mesma palavra, para não serem confundidos numa leitura rápida.
- **Número completo, sem teto** ("120 pendentes", não "99+"): o teto esconde informação e "99+" soa como acúmulo fora de controle. O cartão comporta 3 dígitos com folga.
- **Cor do texto:** `color.text-secondary` (`#5B616E`, 6,21:1 sobre o cartão branco; tokens §3.1), igual em todos os estados. Não usar a cor da lista no texto (o Laranja fica no limite de 4,5:1) nem vermelho (visão §9). Nenhum estado ganha ícone de alerta ou de vitória.
- **Peso:** o número pode ter peso maior que o resto do texto, se o `design-ops` quiser realçar (decisão visual dele); o texto continua uma linha única.

**Atualização (critério 5):** a contagem é calculada a partir do que está salvo no momento em que o Início aparece. Depende da UX-A: se a pessoa sai da lista com um aviso de desfazer aberto, a exclusão vale (critério da PO-007) e o cartão já mostra o número sem aquele item. Limpar concluídos não muda os pendentes; "Recomeçar lista" faz todos voltarem a pendentes; se, depois de limpar, a lista ficar sem itens, o cartão mostra o estado "sem itens" (correto, e neutro).

### 4.2 Barra de progresso: **sai**

Decisão: **remover a barra do cartão do Início.** Não substituir por outra barra (nem invertida).

| Motivo | Detalhe |
|---|---|
| Mede o oposto do que D-024 pede | A barra cresce com o **feito**; D-024 manda mostrar o que **falta**. Manter as duas informações no mesmo cartão (número de pendentes + barra do feito) faz a pessoa ler duas grandezas que andam em sentidos opostos (N4, N8). |
| É o "X de Y" em forma de desenho | A PO-009 proíbe "X de Y" e porcentagem em texto; a barra é exatamente essa razão, só que visual. Tirar o texto e deixar a barra mantém a cobrança que a história quer tirar. |
| Pune a captura | Cada item novo **diminui** a barra. A ação que o produto mais quer facilitar (princípio 1) passa a "andar para trás". Em listas acumuladas, a barra fica quase vazia por semanas (parecer §5.5: ciclo de culpa e evitação). |
| Fica incoerente com as ações novas | "Limpar concluídos" zera a barra (o trabalho feito some dela); "Recomeçar lista" também. A barra cairia logo depois de a pessoa terminar uma lista. |
| Uma barra invertida não resolve | Mostrar "quanto falta" como barra ainda exige um total como referência (volta ao "X de Y") e uma barra que **encolhe** quando a pessoa trabalha é ambígua. |
| Ganho de foco | O cartão fica menor (de ≈ 98px para ≈ 78px de altura, estimado pelos espaçamentos do protótipo), cabe mais lista na tela sem rolar e há menos elementos competindo (N8, COGA 4.6.3). A identidade da lista continua no ladrilho de cor e ícone. |
| Acessibilidade | A barra não tem rótulo nem papel para o leitor de tela hoje; tirá-la não remove informação para ninguém, porque a contagem em texto passa a ser a fonte única. |

O que se perde: a sensação visual de avanço. Para quem gosta dela, o retorno ao concluir e a seção "Concluídos" (UX-A) dão esse retorno dentro da lista, onde a pessoa está trabalhando. Se a F2 mostrar que participantes sentem falta da barra (observação passiva na T6, seção 8), isso volta ao `product-owner`. **[Opinião]** A remoção é a opção mais coerente com D-024 e com a visão §9; não há evidência a favor de barras de progresso para este público na pesquisa PO-001.

**Consistência com a tela "Dentro da lista":** o cabeçalho da lista também tem "X de Y concluídos" e barra (linhas 75–80 do protótipo). Isso é escopo da UX-A; registro só o risco de as duas telas falarem línguas diferentes (pergunta P-3).

### 4.3 Cartão para o leitor de tela (PO-009, critério 6)

- **Problema encontrado (Crítico):** no protótipo, o botão do cartão tem `aria-label="Abrir lista {nome}"`, que **substitui** o conteúdo. O leitor de tela nunca anuncia a contagem; o critério 6 falharia mesmo com o texto novo na tela.
- **Recomendação:** o cartão é **um único elemento focável** (o ícone e a seta são decorativos e ficam fora da árvore de acessibilidade), com:
  - `accessibilityRole="button"`;
  - `accessibilityLabel` = **nome da lista + contagem, nessa ordem e com o mesmo texto visível** (ex.: "Mercado, 3 pendentes"; "Viagem, nada pendente"). O texto visível tem de estar contido no nome acessível (WCAG 2.5.3);
  - `accessibilityHint` opcional dizendo o que o toque faz (ex.: "Abre a lista"), texto do `ux-writer`. Não começar o rótulo por "Abrir lista": com várias listas, a pessoa ouviria "Abrir lista" repetido antes de chegar ao que diferencia cada uma.
- **Não anunciar a cor nem o ícone** no cartão: são reforço visual, não informação; anunciar alongaria cada cartão (o nome já identifica).
- "Minhas listas" com papel de cabeçalho (`accessibilityRole="header"`) para quem navega por títulos.
- Android (TalkBack) e iOS (VoiceOver) leem o mesmo rótulo; a diferença é só a frase final que cada sistema acrescenta ("toque duas vezes para ativar").

### 4.4 Estados do Início

| Estado | Comportamento esperado |
|---|---|
| Nenhuma lista | **Dependência de PO-030** (aguarda P-06). Não analisado. Hoje o protótipo mostra "Nenhuma lista ainda. Crie a primeira abaixo." |
| 1 lista / muitas listas | Lista rola; o botão "Nova lista" fica fixo embaixo (como hoje). Ordem de criação, a mais nova no fim (sem ordenação por pendentes; fora de escopo da PO-009). Sem limite de listas no MVP. |
| Nome longo | Nome em até **2 linhas** no cartão, com reticências no fim; a linha da contagem fica **sempre abaixo do nome, inteira, nunca cortada** nem sobreposta (critério 7). O nome completo continua no rótulo acessível. |
| Fonte ampliada (até 200%) | O cartão cresce em altura; nome segue com 2 linhas; a contagem pode quebrar em 2 linhas, mas nunca é cortada. O ladrilho de 44px e a seta ficam alinhados ao topo ou ao centro (decisão visual do `design-ops`), sem invadir o texto. |
| Contagem grande | Número completo (até 4 dígitos sem quebrar em 390px). |
| Ao voltar de uma lista | Contagem atualizada já no primeiro quadro do Início (sem número antigo piscando e depois mudando). Foco do leitor de tela: de preferência no cartão da lista de onde a pessoa saiu (ajuda a retomar; no Android isso exige mover o foco por código). **[Opinião]** |
| Duas listas com o mesmo nome | Permitido (nada na história proíbe). Com a PO-011, tendem a ter cor e ícone diferentes, o que ajuda a distinguir. Ver pergunta P-2. |

### 4.5 Nova lista: pré-seleção (PO-011)

**Regra:** a de D-PO-04, calculada **toda vez que a tela abre**, sobre as listas existentes naquele momento. A cor e o ícone são independentes. Observações do protótipo para quem implementar: hoje `goNew` e `createList` (linhas 351 e 422) voltam fixo para Azul + Carrinho; é aí que o cálculo entra.

**A pessoa percebe que pode trocar?** Com os controles atuais (amostras com anel e ícone preenchido na cor), a seleção é visível e o padrão é conhecido (grupo de opções com uma marcada). O risco é o oposto: achar que **precisa** escolher, o que gera a hesitação que a T1 observa. Recomendações:
1. **Uma linha curta** abaixo do título ou acima das escolhas, dizendo que cor e ícone já vêm escolhidos e podem ser trocados (intenção; texto do `ux-writer`, até ~50 caracteres para caber em uma linha a 390px). Sem asteriscos de "obrigatório"; o único campo necessário é o nome, e isso já fica claro porque o botão só se habilita com nome.
2. **Manter a "Prévia"**: ela mostra o resultado (cartão como ficará no Início) e reforça que a escolha já existe. O texto de status da prévia deve ser **o mesmo** do estado "sem itens" do cartão (hoje "Vazia"), para a prévia continuar fiel ao Início.
3. **Não mostrar quais cores ou ícones já estão "em uso"** (selos, riscos, contadores): seria informação a mais para uma decisão que a pessoa nem precisa tomar (N8, COGA 4.6.3), e poderia sugerir que repetir é proibido. Repetir é permitido.
4. **Não explicar a regra** (não escrever "escolhemos a cor menos usada"): a pessoa não precisa saber como foi calculado.

**Toque e acessibilidade dos seletores:**
- As amostras (44×44px, círculo) e as opções de ícone (56px de altura) já cumprem 44px. Manter.
- Amostras e ícones devem ser anunciados como **grupos de opção única**: papel `radio` (ou equivalente) dentro de um grupo rotulado "Cor" e "Ícone", com estado "selecionado" e posição ("Azul, selecionado, 1 de 5"). O protótipo usa `aria-pressed` (alternância), que no leitor de tela soa como "ativado/desativado", não "um entre vários".
- **Prévia acessível:** hoje o ícone é `aria-hidden` e o leitor de tela lê só "Nova lista" e "Vazia" soltos. A prévia deve ser um único elemento com rótulo que inclua nome, cor e ícone (ex.: "Prévia: Farmácia, cor Rosa, ícone Remédio"). Assim a pessoa que usa leitor de tela fica sabendo da pré-seleção sem visitar as 15 opções (critério 5 da PO-011).
- O anel de seleção da amostra (traço da cor sobre branco) tem pelo menos 4,50:1 (tokens §3.1) e o estado não depende só da cor (há o anel). A opção de ícone selecionada muda o fundo e o traço; ok.
- As cores não têm nome visível na tela. É aceitável: a cor é identidade, não informação, e o nome está no rótulo acessível.

**Teclado e plataformas:**
- **Enter no campo de nome cria a lista** (como no protótipo, linha 452): com a pré-seleção variada, "digitar o nome + Enter" vira o caminho mais rápido e já gera listas distintas. Manter. Com nome vazio ou só espaços, Enter não faz nada e o teclado continua aberto.
- **Foco inicial no campo de nome** com o teclado aberto ao entrar na tela **[Opinião]**: tira um toque do caminho principal da T1. O teclado cobre a parte de baixo da tela (cor, ícone e prévia), o que é aceitável justamente porque cor e ícone já vêm escolhidos. É uma recomendação de baixo custo fora dos critérios da história; o `lider-design` decide se entra agora (Detalhe D-3).
- O botão "Criar e abrir lista" precisa ficar visível acima do teclado (Android `adjustResize`; iOS `KeyboardAvoidingView` ou equivalente).
- **Botão voltar do Android** na Nova lista = "Cancelar" (volta ao Início, sem confirmação, o nome digitado é descartado). No iOS, o gesto de voltar pela borda faz o mesmo, se a tela for empilhada; se for modal, o arrastar para baixo também cancela. Perder um nome digitado é uma perda pequena e coerente com "sem confirmações" (D-004); não pedir confirmação.
- Botão "Criar" desabilitado: anunciado como "indisponível" (`accessibilityState={{ disabled: true }}`), não só com opacidade.

### 4.6 Regras de produto

| Regra | Situação |
|---|---|
| D-003 modo foco | **Respeitada.** O Início está fora do modo foco; a contagem mostra **quanto** falta, nunca **o quê** (prévia de itens é fora de escopo da PO-009). Nenhum atalho de dentro da lista. |
| D-004 salvar na hora | Respeitada. A contagem lê o que está salvo; a criação da lista é imediata. |
| D-005 adição rápida | Não afetada. A remoção da barra elimina o "andar para trás" a cada item adicionado. |
| D-006/D-020 deslize | Não se aplica a estas telas (o cartão não tem deslize; editar e apagar lista são PO-028/029). |
| D-009 entrar direto | Respeitada: "Criar" e Enter levam direto à lista. |
| D-024 | Atendida, com a barra removida. |
| D-026 / D-PO-04 | Atendidas; cor e ícone continuam grátis e opcionais. |
| Visão §9 | Sem vermelho, sem cobrança, sem comemoração, sem configuração obrigatória. |

### 4.7 Dependências (não analisadas aqui)

- **PO-030 (Início sem listas):** o estado vazio do Início e o primeiro uso.
- **PO-028 (editar lista):** trocar cor e ícone de uma lista existente muda o "em uso"; a regra D-PO-04, calculada na hora, já cobre isso sem mudança. A forma de editar fica para a análise da PO-028.
- **PO-029 (apagar lista):** cor e ícone de uma lista apagada voltam a ficar livres; uma lista restaurada pelo desfazer volta a contar. Também afeta o Início (cartão some e volta). Analisar com a PO-029.
- **UX-A:** comportamento do desfazer ao sair da lista (afeta o critério 5 da PO-009) e o cabeçalho da lista (P-3).

## 5. Problemas e recomendações

### Crítico
- **C-1. O leitor de tela não anuncia a contagem.** O `aria-label="Abrir lista {nome}"` do cartão substitui todo o conteúdo. → Rótulo = nome + contagem (texto visível contido no rótulo), papel botão, dica opcional; ícone e seta fora da árvore (4.3).

### Importante
- **I-1. A barra de progresso contradiz D-024 e pune a captura.** → Remover a barra do cartão; não substituir (4.2).
- **I-2. Os dois "zeros" (sem itens × tudo concluído) precisam de textos diferentes e neutros**, e "0 pendentes" não deve aparecer. → Intenções da tabela 4.1 para o `ux-writer`.
- **I-3. Pré-seleção fixa Azul + Carrinho.** → Calcular pela D-PO-04 a cada abertura da Nova lista (e não reaproveitar o estado da criação anterior).
- **I-4. Pré-seleção pouco clara para quem usa leitor de tela.** → Prévia como um único elemento com nome, cor e ícone no rótulo; seletores como grupos de opção única ("radio"), não alternância (4.5).
- **I-5. Nome longo sem regra.** O nome não tem limite no campo e o cartão não tem regra de corte. → Nome em até 2 linhas com reticências no cartão e na prévia; contagem sempre inteira abaixo (4.4). Limite de caracteres no campo: pergunta P-1.
- **I-6. Dados iniciais da F2 × T1.** O protótipo já vem com uma lista "Mercado" (verde, carrinho) e a T1 pede para criar "Mercado". A pessoa veria dois "Mercado" e o carrinho já estaria "em uso" (a pré-seleção daria Rosa + Casa). → O `designer-ui` e o `pesquisador-design` devem combinar os dados iniciais da F2 para que **não exista "Mercado" antes da T1** (o plano, §1.6, já pede "ao menos uma lista além de 'Mercado'"). Sugestão: dados iniciais com 2 ou 3 listas de outros temas, e uma delas com pendentes e concluídos para a T6 (seção 8).

### Detalhe
- **D-1. Linha "pode trocar" na Nova lista** (até ~50 caracteres, `ux-writer`), sem asterisco de obrigatório; não explicar a regra nem marcar cores "em uso".
- **D-2. Botão "Criar" desabilitado** anunciado como indisponível, não só com opacidade.
- **D-3. Foco inicial no campo de nome** ao abrir a Nova lista, com o botão "Criar" acima do teclado (fora dos critérios da PO-011; decisão do `lider-design`).
- **D-4. Foco do leitor de tela ao voltar ao Início** no cartão da lista de onde a pessoa saiu.
- **D-5. "Minhas listas" com papel de cabeçalho.**
- **D-6. Texto de status da prévia** igual ao do estado "sem itens" do cartão.

## 6. Critérios de aceite de UX

### PO-009 (cartão do Início)
1. [ ] O cartão mostra, numa linha abaixo do nome, o número de itens pendentes **no início do texto**, com singular e plural corretos (texto do `ux-writer`).
2. [ ] Uma lista sem nenhum item e uma lista com itens todos concluídos mostram textos diferentes entre si; nenhum dos dois é "0 …"; nenhum tem exclamação, emoji ou elogio.
3. [ ] O cartão **não tem barra de progresso** nem outro indicador de proporção (anel, porcentagem, "X de Y", total de itens).
4. [ ] O texto da contagem usa a cor de texto secundário (≥ 4,5:1 sobre o cartão) em todos os estados; nada em vermelho nem na cor da lista.
5. [ ] Com o leitor de tela (TalkBack e VoiceOver), cada cartão é um único elemento, anunciado como botão, com nome e contagem na mesma ordem e com o mesmo texto que aparece na tela; ícone e seta não são anunciados.
6. [ ] Com um nome de 80 caracteres, o cartão mostra no máximo 2 linhas do nome com reticências, e a contagem aparece inteira, sem sobreposição.
7. [ ] Com fonte do sistema em 200%, nome e contagem continuam legíveis, sem corte do número e sem sobreposição com o ícone ou a seta.
8. [ ] Ao sair de uma lista depois de adicionar, concluir, desmarcar, apagar (mesmo com o aviso de desfazer aberto), limpar concluídos ou recomeçar, o cartão dela já mostra a contagem nova na primeira vez que o Início aparece.
9. [ ] Com 15 listas, o Início rola, todos os cartões são alcançáveis e o botão "Nova lista" continua visível.
10. [ ] "Minhas listas" é anunciado como cabeçalho.

### PO-011 (Nova lista)
1. [ ] Ao abrir "Nova lista", a cor e o ícone pré-selecionados seguem a D-PO-04 sobre as listas existentes naquele momento, inclusive nos quatro exemplos da história.
2. [ ] Abrir a tela, trocar a cor, cancelar e abrir de novo mostra outra vez a pré-seleção calculada (a troca anterior não fica guardada).
3. [ ] A tela mostra uma linha curta (texto do `ux-writer`) dizendo que cor e ícone já vêm escolhidos e podem ser trocados; não há asterisco nem indicação de "em uso".
4. [ ] Com só o nome preenchido, "Criar e abrir lista" e o Enter do campo de nome criam a lista com a cor e o ícone pré-selecionados e entram nela.
5. [ ] Nome vazio ou só com espaços: o botão fica desabilitado e o leitor de tela o anuncia como indisponível; Enter não cria nada.
6. [ ] Com o leitor de tela, cada amostra de cor e cada ícone são anunciados como opção de um grupo ("Cor", "Ícone"), com nome, estado selecionado e posição.
7. [ ] A prévia é um único elemento cujo rótulo inclui o nome (ou o texto padrão), a cor e o ícone selecionados, e é atualizada quando a pessoa troca qualquer um deles.
8. [ ] O texto de status da prévia é o mesmo do estado "sem itens" do cartão do Início.
9. [ ] Com nome longo, a prévia segue a mesma regra de 2 linhas do cartão.
10. [ ] Todas as opções de cor e ícone têm área de toque ≥ 44×44px; o estado selecionado não depende só da cor.
11. [ ] Com o teclado aberto, o botão "Criar e abrir lista" continua visível e tocável.
12. [ ] Botão voltar do Android (e gesto de voltar no iOS) na Nova lista volta ao Início sem criar lista e sem pedir confirmação.

## 7. Dependências para as próximas etapas

| Para | O quê | Limite sugerido |
|---|---|---|
| `ux-writer` (W-1) | Contagem singular e plural; texto "tudo concluído"; texto "sem itens" (também usado na prévia); rótulo acessível do cartão (nome + contagem) e dica opcional; linha "pode trocar" da Nova lista; rótulos acessíveis dos grupos "Cor" e "Ícone" e da prévia | Contagem e estados: até 20 caracteres. Linha "pode trocar": até 50. |
| `design-ops` (DO-2) | Cartão de lista sem barra (nova altura, nome em 2 linhas, linha de contagem, peso opcional do número, comportamento em fonte 200%); prévia na Nova lista com a mesma regra; seletores como grupo de opção única | — |
| `designer-ui` (UI-1) | Aplicar o acima; regra D-PO-04 no protótipo; dados iniciais da F2 sem "Mercado" (I-6) | — |
| `tech-lead` / `dev-banco-dados` | Contagem de pendentes por lista e uso de cor/ícone por lista (consultas já previstas nas histórias) | — |

## 8. O que observar na F2 (para o F2-2 do `pesquisador-design`)

**T1 (criar "Mercado" e adicionar 5 itens), parte cor e ícone:**
- **Estado inicial:** sem lista "Mercado" pré-carregada (I-6). Anotar qual cor e ícone a pré-seleção vai sugerir com os dados iniciais escolhidos (ex.: se o carrinho estiver livre e for o primeiro da ordem, a sugestão "acerta" o tema e a observação perde valor; preferir dados em que o ícone sugerido **não** seja o carrinho, para ver se a pessoa troca ou aceita).
- **Observar:** tempo entre terminar de digitar o nome e tocar em "Criar"; se a pessoa toca em cor ou ícone (e se troca só o ícone, só a cor ou os dois); falas como "preciso escolher?", "qual eu escolho?"; se lê a linha "pode trocar"; se usa o Enter para criar; se percebe que entrou direto na lista.
- **Sucesso (inalterado, meta O1):** lista criada e 5 itens adicionados sem ajuda. **Indicador secundário** da PO-011: ≤ 10 segundos na escolha de cor e ícone, ou nenhuma hesitação verbalizada.

**T6 (dizer quanto falta na outra lista, opcional):**
- **Estado inicial:** a lista indicada tem **pendentes e concluídos** ao mesmo tempo (ex.: 3 pendentes e 2 concluídos), para verificar se a pessoa confunde os dois números; nenhuma lista com 0 pendentes na mesma posição.
- **Observar:** sai para o Início e lê o cartão, ou entra na outra lista? Usa o botão voltar do aparelho? Lê o número sem hesitar? Comenta a falta da barra ou de "quantos já fiz"? Algum desconforto com o texto (cobrança)?
- **Sucesso:** resposta correta **sem abrir a outra lista**. Resposta correta abrindo a lista conta como sucesso parcial (a contagem não foi notada ou não inspirou confiança).
- Se houver tempo, mostrar rapidamente uma lista "tudo concluído" e uma "sem itens" e perguntar o que cada uma quer dizer (checar se os textos se distinguem).

## 9. Perguntas em aberto

- **P-1 (para o `product-owner`):** o nome da lista deve ter um limite de caracteres no campo? **Recomendação:** 40 caracteres, com contador visível só a partir de 30, para o nome caber em 2 linhas no cartão e no cabeçalho da lista. Sem limite, o corte com reticências resolve o cartão, mas o cabeçalho da lista (UX-A) também precisa de regra.
- **P-2 (para o `product-owner`):** nomes de lista repetidos são permitidos? A história não diz. **Recomendação:** permitir (bloquear exigiria mensagem de erro, e a pré-seleção já diferencia a cor e o ícone).
- **P-3 (para o `lider-design`):** com a barra e o "X de Y" saindo do Início, o cabeçalho "Dentro da lista" (que tem os dois) deve seguir a mesma linha? É escopo da UX-A; registro para que as duas análises não se contradigam na conferência (etapa 2).
- **Dependência de decisão do usuário (P-06):** PO-030, PO-028 e PO-029 (seção 4.7). Nada nesta análise fica bloqueado por elas.

## 10. Registro da delegação ao Ollama (`qwen3:8b`, via `scripts/ollama.sh`)

| Tarefa | Entrada | Resultado da conferência |
|---|---|---|
| Extrair textos visíveis e `aria-label` (`tipo \| texto`) | `Main.dc.html`, linhas 17–54 e 143–193, sem estilos | **Sem resultado** (tempo esgotado, saída vazia). Li o trecho eu mesmo. |
| Revisão ortográfica | Seções 1 e 2 (uma por chamada) | "Nenhum erro". Não é garantia; reli. |
| Revisão ortográfica | Seção 5 | **Inútil:** repetiu cada linha como "correção" idêntica. Descartado; reli. |
| Revisão ortográfica | Seção 9 | Tempo esgotado. Reli eu mesmo. |

Não delegados: análise, decisões (incluindo a remoção da barra), prioridades, critérios de aceite, parecer e perguntas.
