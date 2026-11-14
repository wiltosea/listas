# UX-A: Dentro da lista (PO-007, PO-008, PO-010, PO-012)

- **Histórias:** [PO-007](../produto/historias/PO-007-desfazer-apagar.md) (desfazer) · [PO-008](../produto/historias/PO-008-editar-apagar-visivel.md) (editar e apagar visíveis + dica) · [PO-010](../produto/historias/PO-010-concluir-e-concluidos.md) (concluir e Concluídos recolhível) · [PO-012](../produto/historias/PO-012-limpar-concluidos-recomecar.md) (limpar concluídos e recomeçar lista)
- **Demanda:** [plano PO-007-012](../design/planos/PO-007-012-mvp-regras-revisadas.md), etapa **1a (UX-A)**
- **Data:** 2026-11-05 · **Autor:** `analista-ux`
- **Fontes:** `CLAUDE.md` · [decisoes.md](../produto/decisoes.md) (D-003 a D-007, D-020, D-021, D-025, D-PO-03, P-08) · [parecer de UX PO-001](PO-001-parecer-regras-tdah.md) (itens 1, 3, 5.1, 5.5, seção 6) · [relatório PO-001](../research/PO-001-pesquisa-tdah-mercado.md) §4.2.4 e §4.2.5 · [P2](../research/PO-001-p2-tdah-evidencias.md) §4.7 (COGA, itens 1 a 18) · [roteiro da F2](../research/PO-018-f2/roteiro.md) B.3 · `prototipo/Main.dc.html` (linhas 56 a 141 e 275 a 411) · [docs/ui/tokens.md](../ui/tokens.md) (base em construção pelo `design-ops`).
- **Convenções:** Nielsen N1 a N10 e COGA como no parecer PO-001. **[Opinião]** marca julgamento meu sem evidência direta. Fora do escopo: Início e Nova lista (UX-B) e a variante da caixa de entrada (UX-C).

## 1. Resumo

As quatro histórias tornam a tela "Dentro da lista" mais segura (desfazer), mais fácil de descobrir (tocar no texto para editar, com "Apagar" visível) e menos cansativa (retorno ao concluir, Concluídos recolhível e ações em lote). O ponto mais arriscado é a convivência de três toques na mesma linha (concluir, editar e fechar um item aberto), e a regra é simples: **um toque faz uma coisa só**. Se houver algo aberto (deslize ou edição), o toque só fecha. O segundo risco é o espaço com o teclado aberto em telas pequenas.

**Parecer geral: Aprovado com ajustes.** Por história: PO-007 **Aprovado com ajustes** · PO-008 **Aprovado com ajustes** · PO-010 **Aprovado com ajustes** · PO-012 **Aprovado com ajustes**. Os ajustes são os critérios das seções 6 e 7. Nenhuma pergunta bloqueia a próxima etapa (seção 8). Botão voltar do Android durante a edição: **salvar**, como recomendou o PO (P-08 fechada, não vai ao usuário).

### Decisões tomadas (resumo)

| # | Decisão | Valor |
|---|---|---|
| D1 | Tempo do aviso com "Desfazer" | **8 s** no mínimo, ou o tempo de "Tempo para agir" do Android, se for maior. O tempo pausa enquanto a pessoa toca no aviso. **Com leitor de tela ativo, o aviso não expira por tempo.** |
| D2 | Vários apagamentos seguidos | O aviso novo **substitui** o anterior e reinicia o tempo. "Desfazer" devolve só a última ação. |
| D3 | Posição do aviso | Acima da barra do campo de novo item (que fica acima do teclado). Nunca cobre o campo nem o botão "+". |
| D4 | Primeiro toque com item aberto | Com um item aberto pelo deslize ou em edição, o primeiro toque em qualquer item **só fecha** (e salva, se for edição). Não edita nem conclui. |
| D5 | Alvos na linha | Círculo de concluir: alvo de 44 px de largura na altura toda da linha. Editar: o resto da linha. Sem sobreposição; 8 px de espaço inerte entre os dois. |
| D6 | "Apagar" na edição | Botão com ícone e texto "Apagar", no fim da linha em edição, visível só durante a edição. |
| D7 | Voltar do Android na edição | **Salva** (igual a tocar fora). Primeiro voltar: fecha o teclado e salva. Segundo voltar: sai da lista. |
| D8 | Substituto do "Escape cancela" | **Não existe cancelar.** Apagar todo o texto mantém o original. Escape de teclado físico salva, como o voltar. |
| D9 | Dica de primeiro uso | Cartão no topo da área de itens, acima do primeiro item, com botão "Entendi". Só esse botão dispensa a dica. Não aparece com a lista vazia. |
| D10 | Tempo até o item concluído mudar de seção | Marcação imediata. O item fica no lugar por **1 s**, e o tempo recomeça a cada nova marcação. Depois sai com transição de **250 ms**. Com "reduzir movimento", sai sem animação depois do mesmo 1 s. |
| D11 | Posição do item desmarcado | Volta à **posição original** (ordem de criação). As duas seções seguem sempre a ordem em que os itens foram escritos. |
| D12 | Ações em lote | Dois botões logo abaixo do cabeçalho "Concluídos", visíveis com a seção aberta. Também como `accessibilityActions` do cabeçalho. |
| D13 | Lote com zero concluídos | **Escondidas.** A seção não existe, então as ações também não. Nada desabilitado na tela. |
| D14 | Texto concluído | Contraste mínimo de **6:1** (ex.: `#5B616E` sobre `#FAFAFB`, cerca de 6,0:1, a medir pelo `design-ops`). Hoje é 4,68:1. |

## 2. Problema do usuário

Quem usa: adultos que se distraem com facilidade, muitos com TDAH, em listas curtas do dia a dia (mercado, trabalho, viagem). Usam com uma mão, com pressa, muitas vezes no meio de outra atividade.

- **Perder dados sem querer (PO-007):** hoje um deslize de 56 px abre "Apagar", e apagar não tem volta (`remove()`, l. 341). É o único caminho de perda de dados no app (parecer §1 e §5.1; COGA 4.5.2 e 4.5.9).
- **Não descobrir como editar (PO-008):** tocar no texto não faz nada. Editar e apagar só existem por um gesto escondido, e a dica fixa no rodapé (l. 129) some em listas longas (pesquisa §4.2.4: D-006 "contrariada no formato atual"; COGA 4.2.5).
- **Concluir sem retorno (PO-010):** o item muda de seção no instante do toque (l. 339) e some de onde o olhar estava (COGA 4.5.1 e 4.5.10). Em listas longas, os concluídos ocupam espaço (COGA 4.6.3).
- **Recomeçar dá trabalho (PO-012):** em listas recorrentes, é preciso desmarcar ou apagar item por item. Listas acumuladas viram cobrança (pesquisa §4.2.5, "recomeçar sem culpa").

## 3. Fluxo atual x fluxo proposto

| Tarefa | Hoje (protótipo) | Proposto | Diferença |
|---|---|---|---|
| Editar um item | Deslizar para a direita (gesto escondido) → tocar "Editar" → digitar → Enter. **2 ações + digitar.** | Tocar no texto → digitar → Enter ou tocar fora. **1 ação + digitar.** O deslize continua como atalho. | −1 ação; caminho visível |
| Apagar um item | Deslizar para a esquerda → tocar "Apagar". **2 ações, sem volta.** | (a) Tocar no texto → "Apagar"; ou (b) deslizar para a esquerda → "Apagar". **2 ações.** Aviso com "Desfazer". | Mesmo custo, com volta |
| Trazer de volta um item apagado | Impossível: digitar de novo. | Tocar "Desfazer" no aviso (8 s ou mais). **1 toque.** | Nova |
| Concluir | Tocar no círculo; o item some na hora. **1 toque.** | Tocar no círculo; a marcação aparece; o item fica 1 s no lugar e então vai para Concluídos. **1 toque.** | Mesmo custo, com retorno |
| Desmarcar | Tocar no círculo do concluído; volta para o fim dos pendentes (ordem de criação, na prática). | Igual, com o mesmo tempo de 1 s; volta para a posição original. | Regra explícita |
| Esconder os concluídos | Impossível. | Tocar no cabeçalho "Concluídos (n)". **1 toque**, lembrado por lista. | Nova |
| Recomeçar uma lista recorrente | Tocar no círculo de cada concluído (**n toques**). | Tocar em "Desmarcar todos" (**1 toque**; 2 se a seção estiver recolhida). Aviso com "Desfazer". | −(n−1) toques |
| Limpar concluídos | Deslizar e apagar cada um (**2n ações**). | Tocar em "Limpar concluídos" (**1 toque**; 2 se recolhida). Aviso com "Desfazer". | −(2n−1) ações |

### 3.1 Regras de toque da linha (resolve a decisão 2 do plano)

Um toque faz **uma coisa só**. A ordem de prioridade é esta:

1. **Há um item aberto pelo deslize?** Qualquer toque na área da lista, inclusive no próprio item aberto, no texto ou no círculo de outro item, **só fecha** esse item. Exceção: os botões revelados "Editar" e "Apagar" executam a ação deles. Isso mantém D-006 e o que o protótipo já faz no círculo (l. 338).
2. **Há um item em edição?** Qualquer toque fora do campo de edição, em outro item ou em área vazia da lista, **só salva e fecha** a edição. O teclado fecha. Não edita outro item, não conclui e não começa um deslize. Exceções: os controles explícitos fora da linha executam a própria ação **depois** de salvar: "Sair da lista", "Desfazer", o campo de novo item, o cabeçalho "Concluídos" e as ações em lote. O botão "Apagar" da própria edição apaga **sem salvar antes** (ver 4.2).
3. **Nada aberto:** toque no círculo conclui ou desmarca. Toque no resto da linha (texto ou espaço vazio à direita dele) abre a edição. Toque longo no texto faz o mesmo que o toque, para quem tenta o toque longo (T3 observa isso).

**Motivo:** COGA 4.5.1 (nada acontece de surpresa) e N5 (prevenção de erros). O custo é um toque a mais só quando já há algo aberto, e esse é exatamente o momento em que um toque acidental é mais provável. **[Opinião]** Trocar a edição direto para outro item (como no Lembretes do iOS) seria mais rápido, mas mistura "salvar" e "abrir" no mesmo toque. Vale rever se a T3 mostrar irritação.

## 4. Análise

### 4.1 Aviso com "Desfazer" (PO-007, também usado pela PO-012)

- **Tempo (D1): no mínimo 8 s.** O padrão do Material fica entre 4 e 10 s para avisos com ação. **[Opinião]** Para o público (atenção dividida, tempo de reação maior), escolho a metade de cima dessa faixa. A T4 valida. No Android, usar o maior valor entre 8 s e o "Tempo para agir" das configurações de acessibilidade (`AccessibilityInfo.getRecommendedTimeoutMillis`, só no Android). O tempo **pausa** enquanto o dedo está no aviso e só começa a contar quando ele aparece por inteiro.
- **Leitor de tela ativo:** o aviso **não expira por tempo** (WCAG 2.2.1, ajustável). Ele some quando a pessoa toca em "Desfazer", quando o dispensa, quando outra ação com desfazer o substitui, ao sair da lista ou quando o app vai para o segundo plano. Para dispensar sem tocar em "Desfazer": deslizar o aviso para o lado (padrão do Android) e a `accessibilityAction` "Fechar aviso". O texto é do `ux-writer`.
- **Vários apagamentos (D2): substitui.** Só existe um aviso por vez. Ao apagar de novo, a exclusão anterior fica definitiva, o aviso novo mostra o item novo e o tempo recomeça. **Motivo:** acumular ("3 itens apagados") faria "Desfazer" devolver também o que a pessoa apagou de propósito, e o retorno deixaria de dizer qual item volta. O risco aceito: apagar A sem querer e B logo depois perde A. A T4 observa isso.
- **O texto do aviso nomeia o item** (ex.: "“Café” apagado"; texto final do `ux-writer`). O nome é cortado com "…" numa linha; "Desfazer" **nunca** é cortado. Com fonte ampliada, até 2 linhas.
- **Posição (D3):** fixa, acima da barra do campo de novo item, com a mesma largura útil da lista. Com o teclado aberto, a barra sobe com o teclado e o aviso sobe junto. O aviso **não** recebe o foco e **não** fecha o teclado: a adição rápida (D-005) continua com o aviso visível (critério 1 da PO-007). Tocar em "Desfazer" com o teclado aberto mantém o teclado e o foco no campo (em RN: `keyboardShouldPersistTaps="handled"`).
- **Não bloqueia:** fora do retângulo do aviso, os toques chegam à lista. Enquanto o aviso estiver visível, a área rolável ganha um espaço extra embaixo, igual à altura do aviso, para o último item poder rolar até ficar acima dele (sem mexer no que já está na tela).
- **O que "Desfazer" devolve:** o item com o mesmo texto e o mesmo estado, na mesma posição da sua seção, ou seja, entre os mesmos vizinhos de antes. Mudanças feitas depois da exclusão (itens novos, outros concluídos) **ficam**. Vale o mesmo para os lotes (4.5). Um segundo toque em "Desfazer" não faz nada, porque o aviso some no primeiro.
- **Sair da lista, voltar do Android, segundo plano ou fechar o app:** a exclusão vale e o aviso some, sem reaparecer em nenhuma tela (critério 5 da PO-007). O aviso não intercepta o voltar.
- **Leitor de tela:** ao aparecer, o aviso é anunciado sem roubar o foco. No Android, usar região viva educada (`accessibilityLiveRegion="polite"`), porque `announceForAccessibility` está obsoleto nas versões recentes do Android. No iOS, `AccessibilityInfo.announceForAccessibility`. O anúncio diz o item e que dá para desfazer (texto do `ux-writer`). Na ordem de leitura, o aviso fica **depois do último elemento da lista e antes do campo de novo item**. "Desfazer" é um botão com rótulo próprio.
- **Foco depois de apagar com o leitor de tela:** vai para o item seguinte da mesma seção; se não houver, para o anterior; se a lista ficou vazia, para o campo de novo item. Depois do "Desfazer", vai para o item devolvido.
- **Android × iOS:** o RN não tem *snackbar* nativo multiplataforma, e o iOS não tem equivalente. **Recomendo um componente próprio, igual nas duas plataformas** (comportamento acima), com visual próximo do *snackbar* do Material. Sem "agitar para desfazer" (critério 9 da PO-007).

### 4.2 Editar e apagar pelo toque (PO-008)

- **Alvos (D5):** o círculo ocupa 44 px de largura e a altura toda da linha (no mínimo 44 px). O alvo de edição começa 8 px depois do círculo e vai até a borda direita da linha, inclusive o espaço vazio à direita de um texto curto (lei de Fitts). Esses 8 px não fazem nada (espaçamento mínimo entre alvos do Material). Isso atende ao critério 6: o círculo nunca edita e o texto nunca conclui.
- **Edição no lugar:** o campo substitui o texto na mesma linha, com o texto atual, **cursor no fim** e teclado aberto. O campo é **multilinha e cresce** (até 5 linhas, depois rola), para que textos longos fiquem legíveis. Enter **salva** e não quebra linha (em RN: `multiline` com `submitBehavior="submit"`). Item concluído em edição aparece **sem o riscado**, para ser legível, e continua concluído depois de salvar (critério 7).
- **Salvar:** Enter, tocar fora (3.1), fechar o teclado por qualquer meio (voltar do Android, gesto do sistema), sair da lista e o app ir para o segundo plano (COGA 4.5.9: não perder o que foi digitado). Texto vazio ou só com espaços mantém o original (D-006). Depois de salvar, o teclado fecha e, com leitor de tela, o foco volta ao item.
- **"Apagar" na edição (D6):** botão com ícone de lixeira e texto "Apagar", no fim da linha em edição, depois do campo, com no mínimo 44 × 44 px e 8 px de distância do campo. Cor `#B42318` sobre branco (cerca de 6,6:1, a confirmar pelo `design-ops`). Só existe durante a edição, então D-006 ("sem botão X na linha") continua valendo no estado normal. Com fonte ampliada, se o campo ficar com menos de 160 px de largura, "Apagar" passa para baixo do campo, alinhado à direita, e **nunca** é cortado.
- **Corrida entre salvar e apagar:** tocar em "Apagar" tira o foco do campo, e no protótipo isso dispara `saveEdit` (`onBlur`, l. 118) **antes** de apagar. Se isso acontecer, o "Desfazer" devolve o texto editado, o que contraria o critério 10 da PO-007. **Regra:** "Apagar" descarta o texto em edição e apaga o item com o texto salvo antes; o desfazer devolve esse texto. Vale para o app e para o protótipo.
- **Voltar do Android (D7): salva.** No Android, o primeiro voltar com o teclado aberto só fecha o teclado (o sistema consome o evento). Por isso **o fechamento do teclado durante a edição salva e fecha a edição**. Assim, o primeiro voltar salva e o segundo sai da lista (D-003). Nunca existe uma edição aberta sem teclado. A regra é a mesma em qualquer item (critério 4 da PO-008) e vale também para o voltar preditivo e o gesto de voltar.
- **Cancelar (D8):** **não há** um caminho de cancelar por toque. Motivo: tudo no app é salvo na hora; um botão "Cancelar" ao lado de "Apagar" aumenta a decisão e o risco de toque errado numa linha estreita. Quem quiser desistir apaga o texto e toca fora (o original volta) ou edita de novo. Editar não tem desfazer (D-021). **[Opinião]** O risco (sobrescrever um texto sem querer) é baixo em itens curtos. O Escape de teclado físico **salva**, como o voltar (no Android ele costuma ser tratado como voltar). O protótipo deve trocar o "Escape cancela" (l. 438) por "Escape salva", para testar o mesmo comportamento do app.
- **Deslize como atalho (critério 5):** continua como hoje (limiar de 56 px; "Editar" abre a mesma edição no lugar; "Apagar" usa o mesmo aviso). Não se inicia um deslize num item em edição. **No iOS**, desligar o gesto de voltar pela borda esquerda nesta tela, porque ele disputa com o deslize para a direita de um item e tiraria a pessoa da lista sem querer. A saída continua sendo "Sair da lista" (D-003).
- **Voltar do Android com um item aberto pelo deslize:** fecha o item (estado temporário, padrão do Android); o voltar seguinte sai da lista. **[Opinião]** Sair direto também não perde nada; escolhi o padrão do sistema.
- **Leitor de tela (critério 8):** cada item é **um único elemento focável**, com papel de caixa de seleção (`accessibilityRole="checkbox"`, `accessibilityState.checked`), rótulo = **só o texto do item**, sem "pendente" nem "concluído" (o estado vem do papel `checkbox`, "marcado"/"não marcado", e a seção vem do cabeçalho "Concluídos" na ordem de leitura; ajuste da etapa 4, seção 10). Tocar duas vezes conclui ou desmarca (ação principal, igual ao círculo). `accessibilityActions`: "Editar" e "Apagar", em pendentes e concluídos. "Editar" abre a edição com o foco no campo. "Apagar" apaga direto, com o aviso. Motivo: uma parada por item, em vez de duas, reduz a navegação, e as ações aparecem no menu de ações do TalkBack e no rotor do VoiceOver. Na edição, a ordem é: campo ("Editar item", com o texto atual) → "Apagar". Os botões revelados pelo deslize continuam fora da ordem de leitura quando fechados (como os `tabIndex` do protótipo, l. 399 e 400).
- **Teclado do novo item:** concluir, deslizar ou tocar em "Desfazer" com o campo de novo item em foco **não** fecha o teclado. Só abrir uma edição tira o foco do campo.

### 4.3 Dica de primeiro uso (PO-008)

- **Quando:** na primeira vez em que a lista aberta tem ao menos um item, seja porque a pessoa adicionou o primeiro item, seja porque abriu uma lista que já tem itens. É uma vez por instalação. Enquanto não for dispensada, aparece em qualquer lista com itens; depois de dispensada, nunca mais (critério 10).
- **Onde (D9):** cartão **dentro da área rolável, no topo, acima do primeiro item pendente**. Não flutua, não cobre item e não aponta com seta (um balão flutuante depende de posição e cobre conteúdo). No topo, itens novos entram abaixo dela, e ela não muda de lugar enquanto a pessoa adiciona. Quando o primeiro item é criado, a dica entra no topo **sem animação de deslocamento** (com "reduzir movimento", aparece direto).
- **Conteúdo:** o caminho visível primeiro e o atalho depois (ex.: tocar no texto para editar ou apagar; deslizar como atalho). Até 120 caracteres e no máximo 3 linhas a 360 dp com fonte padrão. Texto do `ux-writer`.
- **Como se dispensa:** só pelo botão "Entendi" (texto do `ux-writer`, ≥ 44 px). **Não** se dispensa sozinha ao editar, porque sumir no meio da edição empurraria a lista para cima (COGA 4.5.1). Ao dispensar, o cartão some sem animação de deslocamento e, com leitor de tela, o foco vai para o primeiro item. A dispensa é gravada na hora (sobrevive a fechar o app).
- **Leitor de tela:** não é anunciada ao aparecer (não interromper a adição rápida; COGA 4.6.1). É o primeiro elemento da área de itens na ordem de leitura. **[Opinião]** Para quem usa leitor de tela, deslizar não se aplica; sugiro ao `ux-writer` um rótulo de acessibilidade que cite as ações do item ("Editar" e "Apagar" no menu de ações).
- **Rodapé:** o texto fixo "Deslize um item para a direita para editar, para a esquerda para apagar." é **removido** (critério 11).
- **Protótipo (F2):** recarregar a página faz a dica voltar (plano §1.6).

### 4.4 Concluir e a seção "Concluídos" (PO-010)

- **Retorno (D10):** ao tocar no círculo, a marcação (círculo cheio com o *check*, texto riscado com a cor de concluído) aparece **na hora**. O item **fica no lugar por 1 s**. Se a pessoa marcar outro item nesse intervalo, o tempo recomeça e **os itens saem juntos**. Depois, cada um sai com uma transição de **250 ms** (some e a linha encolhe). **Motivo:** quem marca vários itens em sequência (T5 marca 2) miraria um item que acabou de subir e tocaria no vizinho errado. Agrupar evita isso (COGA 4.5.1; N5). **[Opinião]** 1 s basta para perceber sem atrasar quem marca muitos itens; a T5 valida.
- **Tocar de novo durante o 1 s** desmarca, e o item não sai do lugar. É o "desfazer" natural de concluir (D-021).
- **Reduzir movimento** ("remover animações" no Android, "Reduzir movimento" no iOS; `AccessibilityInfo.isReduceMotionEnabled`): a marcação aparece igual, o item fica o mesmo 1 s e depois **sai sem transição** (critério 2). Não troco o tempo por zero: o 1 s é o que torna a marcação perceptível.
- **Desmarcar (D11):** mesmo comportamento (marcação vazia aparece, 1 s, sai). O item volta à **posição original entre os pendentes**, pela ordem de criação. As duas seções sempre seguem a ordem em que os itens foram escritos. **Motivo:** em listas recorrentes, "Desmarcar todos" (recomeçar lista) devolve a lista na ordem em que a pessoa a montou (por exemplo, a ordem dos corredores do mercado). Mandar para o fim embaralharia a lista a cada uso. A regra também é única e previsível. A PO-012 usa a mesma.
- **Leitor de tela (critério 3):** anunciar "concluído" ou "desmarcado" com o nome do item (texto do `ux-writer`). Se a seção estiver recolhida, o anúncio diz que o item foi para os concluídos. O foco fica no item durante o 1 s. Quando o item sai, o foco vai para o item que ocupou o lugar dele; se não houver, para o cabeçalho "Concluídos" (ou "Pendentes", ao desmarcar o último).
- **Seção recolhível (critérios 4 a 6):** o cabeçalho "Concluídos (n)" é **um botão de linha inteira** (≥ 44 px de altura), com ícone de seta que indica o estado, `accessibilityRole="button"` e `accessibilityState.expanded`. Ao recolher, os itens somem e saem da árvore de acessibilidade; a contagem fica. O estado é gravado na hora, por lista, e começa aberto. Recolher e abrir não têm animação de deslocamento com "reduzir movimento".
- **Concluir com a seção recolhida (critério 7):** mesmo retorno (marcação + 1 s); ao sair, a contagem do título muda. A seção **não** abre sozinha (nada muda sem a pessoa pedir).
- **Contraste (D14, critério 8):** no mínimo **6:1** para o texto concluído sobre o fundo do item concluído. Hoje é `#6B7180` sobre `#FAFAFB`, 4,68:1 ([tokens.md](../ui/tokens.md)). **[Opinião]** Reaproveitar `#5B616E` (texto secundário, cerca de 6,0:1, a medir) evita um token novo. Riscado + círculo cheio + seção própria garantem que o estado não depende só da cor.

### 4.5 Limpar concluídos e recomeçar lista (PO-012)

- **Onde (D12):** dois botões secundários **logo abaixo do cabeçalho "Concluídos (n)"**, lado a lado, com o mesmo peso visual: primeiro "Desmarcar todos" (recomeçar lista; não apaga nada), depois "Limpar concluídos". Cada um com ≥ 44 px e 8 px entre eles. Ficam visíveis com a seção aberta. **Motivo:** as duas ações agem só sobre os concluídos; ao lado deles, o efeito fica claro, e sem menu "⋯" (escondido; COGA 4.2.5) nem atalho para fora da lista (D-003). Logo abaixo do cabeçalho e não no fim da seção, para não exigir rolar por todos os concluídos. Com fonte ampliada, os dois quebram para duas linhas, um embaixo do outro.
- **Seção recolhida:** os botões somem junto com os itens (um toque a mais para abrir). Para o leitor de tela, o cabeçalho também oferece as duas como `accessibilityActions`, abertas ou recolhidas.
- **Sem concluídos ou lista vazia (D13): escondidas.** A seção só existe com ao menos um concluído (critério 4 da PO-010), e as ações vivem dentro dela. Nada desabilitado na tela. Motivo: botão desabilitado sem explicação confunde e o leitor de tela anuncia algo inútil (N8; COGA 4.6.3).
- **Peso visual [Opinião]:** nenhum dos dois é botão principal nem vermelho. O vermelho fica só para "Apagar" de um item. O desfazer protege o lote e o tom do produto é neutro (visão §9). Quem decide o visual é o `design-ops`.
- **Depois da ação:** aviso com "Desfazer", com as regras da 4.1 (tempo, substituição, leitor de tela, saída da lista). Texto com a quantidade (ex.: "3 itens desmarcados"). "Limpar concluídos": a seção some sem animação longa. "Desmarcar todos": os itens voltam às posições originais entre os pendentes e a seção some. É um movimento grande, mas pedido pela pessoa; segue a transição de 250 ms e, com "reduzir movimento", acontece sem animação.
- **Desfazer em lote:** devolve os mesmos itens ao estado anterior (concluídos, mesmos textos, mesma ordem). Mudanças feitas **depois** da ação (item novo, edição) ficam. Interpreto assim o "exatamente o estado anterior" da PO-012; ver a pergunta 2 da seção 8.
- **Foco com leitor de tela:** depois de "Desmarcar todos", o foco vai para o primeiro item pendente; depois de "Limpar concluídos", para o último item pendente; se não houver nenhum, para o campo de novo item. O resultado é anunciado pelo aviso.

### 4.6 Estados

| Estado | Comportamento |
|---|---|
| Lista vazia | Mensagem atual ("Lista vazia. Adicione o primeiro item abaixo."). Sem dica, sem seção Concluídos, sem ações em lote. O campo de novo item continua igual. |
| Primeiro item adicionado | A dica aparece no topo (4.3), sem tirar o foco nem fechar o teclado. |
| Tudo concluído | Sem pendentes. No lugar deles, uma linha neutra (ex.: "Nada pendente"; texto do `ux-writer`, sem comemoração e sem cobrança). Abaixo, Concluídos e as ações em lote. Se a seção estiver recolhida, a tela mostra a linha neutra e o cabeçalho com a contagem. |
| Texto longo (2+ linhas) | Na linha, o texto quebra sem corte e a linha cresce; o círculo fica alinhado à primeira linha. Na edição, o campo cresce (até 5 linhas). No aviso, o nome do item é cortado com "…" e "Desfazer" fica inteiro. |
| Lista longa | A área rolável segue como hoje. Concluídos pode estar abaixo da dobra (a T5 observa se a pessoa rola). O espaço extra embaixo enquanto há aviso (4.1) garante que o último item fique acessível. |
| Teclado aberto | De baixo para cima: teclado → barra do novo item → aviso (se houver) → lista → cabeçalho. **Risco em tela pequena:** a 360 × 640 dp, cabeçalho (~200 px) + barra (~76 px) + aviso (~56 px) + teclado (~280 px) deixam pouco ou nenhum espaço para a lista (problema I1). **Resolvido:** com o teclado aberto entra o **cabeçalho compacto** (seção 10.2). |
| Fonte ampliada (até 200%) | Linhas, dica, aviso e botões crescem sem cortar texto. "Apagar" passa para baixo do campo na edição; as ações em lote ficam uma embaixo da outra. |
| Leitor de tela ativo | Aviso sem expirar por tempo; um elemento por item com ações; anúncios de concluir, desmarcar, apagar e lote. |
| Reduzir movimento | Sem deslocamento animado; mantém o 1 s de marcação. |

### 4.7 Regras de produto

- **Modo foco (D-003):** respeitado. Nenhuma das novidades leva a outra lista; o aviso some ao sair; as ações em lote só afetam a lista aberta. No iOS, desligar o gesto de voltar pela borda (4.2) evita uma saída acidental.
- **Salvamento imediato (D-004/D-020):** respeitado. Exclusão, desfazer, concluir, lote, estado recolhido e dispensa da dica são gravados na hora. A edição também é salva ao fechar o teclado e ao ir para o segundo plano. Nenhum diálogo de confirmação.
- **Adição rápida (D-005):** respeitada. O aviso não rouba o foco nem cobre o campo; tocar em "Desfazer", concluir e deslizar não fecham o teclado do campo. O risco de espaço com o teclado aberto é o I1.
- **Deslize (D-006/D-020):** mantido como atalho; o toque no texto passa a ser o caminho visível; nada de X na linha; `accessibilityActions` em todos os itens.
- **Concluídos (D-007/D-025):** abaixo dos pendentes, com marcação antes da mudança, recolhível e com contagem.
- **Visão §9:** sem comemoração, sem vermelho de cobrança, sem configuração obrigatória. A dica é dispensável e única.

## 5. Problemas e recomendações

### Crítico
- **C1. Salvar antes de apagar faz o desfazer devolver o texto errado.** O protótipo salva a edição no `onBlur` (l. 118), que dispara antes do toque em "Apagar". **Recomendação:** "Apagar" na edição descarta o texto digitado e apaga o item com o texto salvo; o desfazer devolve esse texto (critério 10 da PO-007). Testar no app e no protótipo.
- **C2. No Android, o voltar fecha o teclado e pode deixar a edição aberta sem teclado.** Nessa situação, o próximo toque seria ambíguo, e o "voltar salva" não aconteceria. **Recomendação:** o fechamento do teclado durante a edição salva e fecha a edição (4.2, D7).

### Importante
- **I1. Pouco espaço com o teclado aberto em tela pequena.** Cabeçalho alto + barra + aviso + teclado podem esconder quase toda a lista a 360 × 640 dp. **Recomendação:** o `design-ops`/`designer-ui` mede nessa tela. Se sobrar menos de 2 linhas de item visíveis, o cabeçalho fica compacto com o teclado aberto (por exemplo, sem a linha de progresso e com o título menor). O aviso nunca cobre o campo. **Resolvido (seção 10.2):** cabeçalho compacto de 61 px com o teclado aberto (DO-2, padroes §9.1), aceito pelo `lider-design` com três condições.
- **I2. Itens mudando de lugar durante marcações em sequência.** **Recomendação:** 1 s de permanência, tempo que recomeça a cada marcação, e saída em grupo (D10).
- **I3. Toques acidentais com algo aberto.** **Recomendação:** regra "um toque, uma coisa" (3.1).
- **I4. Gesto de voltar do iOS × deslize para a direita.** **Recomendação:** desligar o gesto de borda nesta tela.
- **I5. Aviso que expira para quem usa leitor de tela.** **Recomendação:** sem tempo com leitor de tela ativo; no Android, respeitar o "Tempo para agir" (D1).
- **I6. Contraste do texto concluído sem folga (4,68:1).** **Recomendação:** no mínimo 6:1 (D14).
- **I7. Edição perdida ao ir para o segundo plano.** **Recomendação:** salvar a edição quando o app sai do primeiro plano (COGA 4.5.9).

### Detalhe
- **Dt1.** Toque longo no texto = toque (abre a edição).
- **Dt2.** Escape de teclado físico salva (o protótipo troca o "Escape cancela").
- **Dt3.** Voltar do Android com item aberto pelo deslize fecha o item primeiro.
- **Dt4.** Cursor no fim do texto ao abrir a edição; item concluído em edição sem riscado.
- **Dt5.** Aviso dispensável deslizando para o lado e pela ação "Fechar aviso".
- **Dt6.** A dica entra e sai sem animação de deslocamento.
- **Dt7.** Ações em lote sem vermelho e sem destaque de botão principal.

## 6. Critérios de aceite de UX (por história)

> Complementam os critérios de produto das histórias. Os que o protótipo não reproduz (leitor de tela real, botão voltar, reduzir movimento, segundo plano) ficam para o `qa-mobile`, marcados **[app]**.

### PO-007 – Desfazer (parecer: Aprovado com ajustes)
1. Depois de apagar um item por qualquer caminho, aparece um aviso acima da barra do novo item, com o nome do item e o botão "Desfazer" (≥ 44 px), sem cobrir o campo nem o "+".
2. O aviso fica visível por no mínimo 8 s. **[app]** No Android, pelo maior valor entre 8 s e o "Tempo para agir" do sistema. O tempo pausa enquanto o dedo está no aviso.
3. **[app]** Com TalkBack ou VoiceOver ativo, o aviso não some por tempo; some ao desfazer, ao dispensar, ao ser substituído, ao sair da lista ou com o app em segundo plano.
4. Apagar outro item com o aviso visível substitui o aviso (novo nome, tempo reiniciado); "Desfazer" devolve só o último item; o anterior não volta.
5. Com o teclado aberto no campo de novo item: o aviso aparece acima da barra, o campo continua com o foco, e tocar em "Desfazer" não fecha o teclado.
6. "Desfazer" devolve o item com o mesmo texto e estado, entre os mesmos vizinhos de antes; itens adicionados ou alterados depois continuam como estão.
7. Apagar pela edição e desfazer devolve o texto que estava salvo antes da edição, nunca o texto digitado.
8. Com o aviso aberto: "Sair da lista" (e **[app]** voltar do Android ou ir para o segundo plano) faz o aviso sumir; ao voltar para a lista, o item não está lá e não há aviso.
9. O nome do item no aviso é cortado com "…" se for longo; "Desfazer" nunca é cortado.
10. **[app]** O aparecimento do aviso é anunciado sem mover o foco; "Desfazer" é alcançável na ordem de leitura entre o último elemento da lista e o campo de novo item; existe a ação "Fechar aviso".
11. **[app]** Depois de apagar com o leitor de tela, o foco vai para o item seguinte (ou anterior, ou para o campo se a lista ficou vazia); depois de desfazer, para o item devolvido.
12. O aviso é o mesmo componente no Android e no iOS; não há "agitar para desfazer".

### PO-008 – Editar e apagar visíveis + dica (parecer: Aprovado com ajustes)
1. Sem nada aberto, tocar no texto ou no espaço vazio à direita dele abre a edição no lugar, com o texto atual, cursor no fim e teclado aberto. O toque longo faz o mesmo.
2. O círculo tem alvo de 44 px de largura na altura toda da linha; entre ele e a área de edição há 8 px que não fazem nada; tocar no círculo nunca edita e tocar no texto nunca conclui.
3. Com um item aberto pelo deslize, qualquer toque na lista (exceto "Editar"/"Apagar" revelados) só fecha esse item, sem editar nem concluir.
4. Com um item em edição, qualquer toque em outro item ou em área vazia da lista só salva e fecha a edição; "Sair da lista", "Desfazer", o campo de novo item, o cabeçalho "Concluídos" e as ações em lote salvam e então executam a própria ação.
5. Durante a edição, "Apagar" (ícone + texto, ≥ 44 × 44 px, `#B42318`) aparece no fim da linha; com fonte ampliada, vai para baixo do campo e não é cortado.
6. O campo de edição é multilinha, cresce até 5 linhas, e Enter salva sem quebrar linha.
7. Enter, tocar fora, fechar o teclado e **[app]** ir para o segundo plano salvam; texto vazio ou só com espaços mantém o original.
8. **[app]** No Android, o primeiro voltar durante a edição fecha o teclado e salva; o segundo sai da lista. Não existe edição aberta sem teclado.
9. Não há botão nem gesto de cancelar; Escape de teclado físico salva.
10. Um item concluído em edição aparece sem riscado e continua concluído, na seção Concluídos, depois de salvar.
11. Deslizar para a direita revela "Editar" e para a esquerda revela "Apagar", como hoje; não é possível deslizar um item em edição.
12. **[app]** No iOS, o gesto de voltar pela borda esquerda está desligado na tela da lista.
13. **[app]** Cada item é um elemento só para o leitor de tela (caixa de seleção com estado), com rótulo igual ao texto do item, sem "pendente" nem "concluído", e com as ações "Editar" e "Apagar"; tocar duas vezes conclui ou desmarca.
14. Concluir, deslizar ou desfazer com o campo de novo item em foco não fecham o teclado.
15. A dica aparece no topo da área de itens, acima do primeiro item, na primeira vez em que a lista aberta tem um item; não aparece com a lista vazia; não cobre nenhum item.
16. A dica só some pelo botão "Entendi" (≥ 44 px); depois disso não aparece em nenhuma lista, nem depois de fechar e reabrir o app. **[protótipo]** Recarregar a página a traz de volta.
17. A dica tem no máximo 3 linhas a 360 dp com fonte padrão, entra e sai sem animação de deslocamento e **[app]** não é anunciada ao aparecer, mas é o primeiro elemento da área de itens na ordem de leitura.
18. O texto fixo do rodapé não existe mais.

### PO-010 – Concluir e Concluídos (parecer: Aprovado com ajustes)
1. Ao tocar no círculo, a marcação aparece na hora; o item fica no lugar por 1 s e depois vai para Concluídos com transição de 250 ms.
2. Marcar outro item dentro desse 1 s reinicia o tempo, e os itens marcados saem juntos; nenhum item muda de lugar enquanto a pessoa marca em sequência.
3. Tocar de novo no círculo durante o 1 s desmarca, e o item não muda de lugar.
4. Desmarcar segue o mesmo tempo, e o item volta à sua posição original entre os pendentes (ordem de criação).
5. **[app]** Com "remover animações" (Android) ou "Reduzir movimento" (iOS), a marcação e o 1 s se mantêm, e o item muda de seção sem animação.
6. **[app]** O leitor de tela anuncia "concluído" ou "desmarcado" com o nome do item; o foco fica no item durante o 1 s e depois vai para o item que ocupou o lugar dele.
7. O cabeçalho "Concluídos (n)" é um botão de linha inteira (≥ 44 px) com seta de estado; **[app]** informa aberto/recolhido ao leitor de tela.
8. Recolhida, a seção esconde os itens (e os tira da leitura), mantém a contagem e não abre sozinha ao concluir.
9. O estado aberto/recolhido começa aberto, é por lista e é mantido depois de sair da lista e de reabrir o app.
10. Sem pendentes, aparece uma linha neutra no lugar deles, sem comemoração.
11. O texto concluído tem contraste ≥ 6:1 sobre o fundo do item concluído.

### PO-012 – Limpar concluídos e recomeçar lista (parecer: Aprovado com ajustes)
1. "Desmarcar todos" e "Limpar concluídos" aparecem logo abaixo do cabeçalho "Concluídos (n)", nessa ordem, com o mesmo peso visual, ≥ 44 px cada e 8 px entre eles, sem vermelho.
2. Com a seção recolhida, os dois botões não aparecem; **[app]** continuam disponíveis como ações do cabeçalho para o leitor de tela.
3. Sem itens concluídos (inclusive com a lista vazia), as duas ações não existem na tela nem como ação de acessibilidade.
4. Depois de cada ação aparece o aviso com a quantidade e "Desfazer", com as mesmas regras da PO-007 (tempo, substituição, saída da lista).
5. Depois de "Desmarcar todos", cada item volta à sua posição original entre os pendentes; desfazer devolve os mesmos itens a Concluídos, na mesma ordem.
6. Desfazer um lote não desfaz o que a pessoa fez depois da ação (item novo, edição).
7. Com fonte ampliada, os dois botões ficam um embaixo do outro, sem texto cortado.
8. **[app]** O resultado é anunciado; o foco vai para o primeiro pendente (recomeçar) ou para o último pendente (limpar), ou para o campo de novo item se não houver pendentes.

## 7. Dependências, limites de texto e F2

### 7.1 Para o `ux-writer` (W-1), com limite de caracteres sugerido
| Texto | Limite | Observação |
|---|---|---|
| Aviso de item apagado (com o nome) | 40 no total a 360 dp; nome cortado com "…" | Até 2 linhas com fonte ampliada |
| Aviso de lote (limpar / recomeçar) | 30 | Com a quantidade; singular e plural |
| "Desfazer" | 10 | Nunca cortado |
| Ação de acessibilidade "Fechar aviso" | 20 | — |
| Anúncio do aviso para o leitor de tela | 60 | Inclui que dá para desfazer |
| Dica de primeiro uso | 120; até 3 linhas | Caminho visível primeiro; versão de acessibilidade citando as ações |
| Botão da dica ("Entendi") | 12 | — |
| "Apagar" (edição) | 10 | Rótulo de acessibilidade pode ter o nome do item |
| Rótulo do campo de edição | 30 | Hoje "Editar item" |
| Título "Concluídos (n)" | 20 | Com estado aberto/recolhido para o leitor de tela |
| "Desmarcar todos" / "Limpar concluídos" | 18 cada | Dois lado a lado a 360 dp; linguagem neutra. **Resolvido (plano §5, 2026-11-05):** o rótulo da tela é "Desmarcar todos" (deixa claro que nada é apagado); "Recomeçar lista" fica só como nome interno da funcionalidade |
| Anúncio de concluir / desmarcar | 60 | Com o nome do item; variante com a seção recolhida |
| Estado "tudo concluído" | 40 | Neutro, sem comemoração nem cobrança |
| Rótulo do item para o leitor de tela e ações "Editar"/"Apagar" | 30 (ações) | Rótulo do item = só o texto do item, sem estado (seção 10.3) |

### 7.2 Para o `design-ops` (DO-2)
Aviso com ação (posição com o teclado, espaço extra na rolagem, dispensa por deslize) · linha em edição com "Apagar" e a variante com fonte ampliada · campo de edição multilinha · cartão de dica · cabeçalho recolhível com contagem · par de ações em lote · linha "tudo concluído" · transição de concluir (1 s + 250 ms) e alternativa sem movimento · token de texto concluído (≥ 6:1) · alvos da linha (44 px + 8 px inertes) · cabeçalho compacto com o teclado aberto, se a medição do I1 pedir.

### 7.3 Para o `designer-ui` (UI-1)
Distinguir toque de deslize (o toque que encerra um deslize não abre a edição; o protótipo já tem `justDragged`) · "Escape salva" · "Apagar" sem salvar antes (C1) · interruptor só de demonstração para "reduzir movimento", fora da tela do app · lista do que não dá para simular: leitor de tela, voltar do Android, gesto de borda do iOS, "Tempo para agir", segundo plano.

### 7.4 O que validar na F2 (para o `pesquisador-design`, F2-2)
| Tarefa | Critério de sucesso com o protótipo novo | O que observar |
|---|---|---|
| **T3** | Texto corrigido ("café" → "café em pó") sem ajuda, em até 2 min, **sem** nenhum item concluído ou apagado sem querer (ou, se aconteceu, desfeito pela própria pessoa). Meta O1: ≥ 80%. | Primeiro gesto (toque, toque longo, deslize); se leu ou só dispensou a dica na T1; se tocou no círculo achando que editava; irritação com "o primeiro toque só fecha". |
| **T4** | Parte 1: sabão removido. Parte 2: **sucesso pleno** = volta pelo "Desfazer"; **parcial** = digita de novo; **falha** = não volta. | **O moderador dá a parte 2 logo depois da exclusão (em até 3 s), sem pausa**, senão o teste mede a velocidade do moderador e não o aviso; registrar se o aviso ainda estava na tela. Percebe o aviso? Apaga outro item sem querer? |
| **T5** | Marca arroz e pão e encontra os dois em "Concluídos" sem ajuda (seção começa aberta). | Percebe a marcação antes de o item sair (perguntar depois: "o que aconteceu quando você marcou?"); toca no item errado ao marcar o segundo; rola para achar; tenta recolher. |

## 8. Perguntas em aberto

Nenhuma bloqueia a próxima etapa; todas têm uma recomendação aplicada acima.

**Para o `product-owner` (confirmar):**
1. **Rascunho do campo de novo item ao sair da lista.** O protótipo apaga o texto digitado e não enviado ao sair (`exit()`, l. 276). Isso contraria COGA 4.5.9 ("manter também o texto digitado e não enviado"). Está fora destas histórias. **Recomendação:** guardar o rascunho por lista ou adicioná-lo como item ao sair; decidir numa história própria.
2. **"Desfazer devolve exatamente o estado anterior" (PO-012, critério 4).** Interpretei como "devolve os itens afetados pela ação", sem desfazer o que a pessoa fez depois (item novo, edição). Confirmar.
3. **Progresso no cabeçalho da lista.** O cabeçalho ainda mostra "X de Y concluídos" e uma barra (l. 76 a 79). Com D-024 (Início em "quantos faltam") e a contagem em "Concluídos (n)", isso fica redundante e com o tom que D-024 quis evitar. A [UX-B](PO-009-011-inicio-e-nova-lista.md) tirou a barra do cartão do Início e levantou o mesmo ponto (P-3). **Recomendação:** no cabeçalho da lista, usar o mesmo formato de pendentes da UX-B e tirar a barra, num ajuste pequeno, o que também ajuda no I1 (cabeçalho mais baixo). Decidir junto com a P-3 da UX-B.

**Para a F2 (`pesquisador-design`):** os tempos de 8 s (aviso) e 1 s (marcação) são **[Opinião]** baseada em diretrizes; a T4 e a T5 confirmam ou ajustam.

## 9. Registro da delegação ao Ollama (`qwen3:8b`)

| Tarefa | Entrada | Conferência |
|---|---|---|
| Extração literal dos textos visíveis e rótulos | `Main.dc.html`, l. 56 a 141 | **Fraco:** omitiu 4 textos ("Lista vazia…", "Concluídos", o texto do rodapé e "Adicionar item"), repetiu "Editar"/"Apagar" 3 vezes e listou um valor de estilo como texto. Descartado; usei a minha leitura. |
| Revisão ortográfica | Trechos de até 22 linhas, um por chamada (cerca de 20 chamadas) | Nenhum erro real. As "correções" sugeridas foram só troca de aspas, remoção de negrito e cópias idênticas ao original; apliquei uma (aspas em "Concluídos", PO-008, critério 4). Não conta como garantia: reli o texto. |
| Revisão ortográfica (`qwen3:8b`, 1 chamada, < 1 min), ajuste da etapa 4 | Seção 10.1 | "Nenhum erro"; reli o resto da seção 10 sem Ollama. |

Não delegados: decisões, regras de toque, tempos, critérios de aceite, pareceres e perguntas.

## 10. Ajustes da conferência do `lider-design` (etapa 4, 2026-11-05)

Fonte: [plano PO-007-012](../design/planos/PO-007-012-mvp-regras-revisadas.md) §5 e §10.2 e §10.6. Nenhuma outra decisão desta análise mudou. **Parecer mantido: Aprovado com ajustes** (as quatro histórias).

### 10.1 Rótulo "Desmarcar todos"
O botão, a `accessibilityAction` do cabeçalho "Concluídos" e o aviso usam **"Desmarcar todos"** (texto do W-1, T4). **"Recomeçar lista" fica só como nome interno da funcionalidade** (título da PO-012, D-021, título da seção 4.5). Trocado na seção 3, na 4.4 (D11), na 4.5, nos critérios 1 e 5 da PO-012 e na tabela 7.1. A dúvida que eu tinha levantado na 7.1 ("deixa claro que nada é apagado?") fica respondida.

### 10.2 Cabeçalho compacto com o teclado aberto (resolve o I1)
O DO-2 mediu a 360 × 640 dp ([padroes §9.1](../ui/padroes.md)): com o cabeçalho normal (141 px, nome em 1 linha) sobram 0 a 1 linha de item com o aviso visível; com o **cabeçalho compacto** (61 px: uma linha de 44 com "Sair da lista" + ladrilho + nome em 1 linha), sobram 2 com o aviso e 3 sem. Especificação em [cabeçalho da lista](../ui/organismos/cabecalho-da-lista.md).

- **Quando:** enquanto o teclado está aberto (campo de novo item ou campo de edição em foco). A linha de contagem e o selo "Modo foco" ficam ocultos (também para o leitor de tela) e voltam ao fechar o teclado.
- **Não contradiz "a linha de contagem existe sempre" (plano §5):** "sempre" vale para o estado dos dados; o compacto é um modo de layout. Do ponto de vista de UX, a perda é pequena: contagem e selo não são ação, e os anúncios de concluir e apagar já informam o leitor de tela.
- **Condições do `lider-design`, que adoto como critérios:**
  1. O item em edição e o item recém-adicionado continuam visíveis acima do teclado depois da troca normal → compacto, sem pular para fora da vista.
  2. O nome da lista fica sempre visível no compacto (1 linha + "…").
  3. A troca acompanha a abertura do teclado, sem animação própria (`duration.instant`).

### 10.3 Rótulo do item para o leitor de tela
Rótulo = **só o texto do item**, sem "pendente" nem "concluído". O estado vem do papel `checkbox` ("marcado"/"não marcado") e a seção vem do cabeçalho "Concluídos" na ordem de leitura. Repetir o estado no rótulo faria o leitor falar duas vezes. Substitui o "texto do item e seção" da 4.2 (já corrigido) e atende ao mesmo objetivo.

### 10.4 Critérios de aceite acrescentados
**Tela inteira (vale para PO-007, PO-008 e PO-010):**
1. Com o teclado aberto (campo de novo item ou edição em foco), o cabeçalho fica compacto: uma linha de 44 px com "Sair da lista", ladrilho e nome em 1 linha com "…"; altura total de 61 px; linha de contagem e selo ocultos (também para o leitor de tela). Ao fechar o teclado, o cabeçalho normal volta.
2. Na troca normal ↔ compacto, o item em edição e o item recém-adicionado continuam visíveis acima do teclado (e acima do aviso, se houver).
3. A troca acompanha o teclado, sem animação própria.
4. A 360 × 640 dp, com o teclado aberto e o aviso visível, aparecem ao menos 2 linhas de item de 1 linha (3 sem o aviso).
5. **[app]** O rótulo de acessibilidade de cada item é só o texto do item; o estado é dado pelo papel de caixa de seleção.

