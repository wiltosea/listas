# PO-031 · B-1 – Benchmark curto da lixeira de listas

- **História:** [PO-031](../produto/historias/PO-031-lixeira-de-listas.md) (com [PO-029](../produto/historias/PO-029-apagar-lista.md)) · **Plano:** [MVP-2](../design/planos/PO-028-031-mvp2-editar-apagar-lixeira.md), demanda 1b (B-1)
- **Tipo:** benchmark (pesquisa de mesa, sem participantes) · **Status:** concluída (2026-11-16)
- **Data de acesso de todas as fontes:** 2026-11-16, salvo indicação.
- **Para quem:** `analista-ux` (UX-E), `ux-writer` (W-3), `lider-design` (conferência) e dono do produto.

**Rótulos:** **[Oficial]** = página de ajuda ou diretriz do próprio fabricante · **[Secundária]** = imprensa ou tutorial de terceiros · **[Não verificado]** = não encontrei fonte; não usar como fato · **[Inferência]** = conclusão do pesquisador. Confiança: **alta / média / baixa**.

**Limitação principal:** não tive acesso a aparelhos. Tudo vem de páginas de ajuda e de diretrizes. Elas descrevem o caminho ("Menu > Lixeira > Restaurar"), mas quase nunca mostram o que aparece na tela: aviso com "Desfazer", texto do diálogo de confirmação, como o prazo é exibido em cada item. Esses pontos ficaram como **[Não verificado]** e estão reunidos na §7.2, num roteiro de conferência em aparelho.

---

## 1. Resumo

Entre os 8 apps analisados, a lixeira com prazo é comum nos apps de **notas** e nos apps de sistema do Google e da Apple. Os **apps de tarefas** (Microsoft To Do, Todoist) não têm lixeira de listas no app: eles pedem confirmação e oferecem recuperação por fora (Outlook, backups). **30 dias** é o prazo mais frequente. A Apple Notas tem fonte oficial para o acesso que **só aparece quando há algo apagado**, que é exatamente o L-3. **Nenhum app verificado apaga de vez sem confirmação**, e não achei nenhum que ofereça "Desfazer" depois de apagar de vez: nisso o L-2 foge do padrão. Por outro lado, as diretrizes da Apple, da NN/g e do W3C aceitam trocar a confirmação por desfazer quando a ação pode ser revertida.

## 2. Pergunta de pesquisa

- **O que queremos saber:** como apps de listas e notas disponíveis no Brasil tratam o que foi apagado: confirmação, de onde se abre a lixeira, prazo e como ele aparece, ver o conteúdo, restaurar, apagar de vez, esvaziar e quais textos usam em pt-BR.
- **Decisões que isso apoia:** como a UX-E desenha as decisões já tomadas pelo dono do produto (30 dias com apagamento automático; "apagar de vez" e "Esvaziar lixeira" sem confirmação e com "Desfazer"; acesso discreto no Início, visível só quando há listas na lixeira). Também apoia o registro honesto dos pontos em que essas decisões fogem do mercado e o cuidado que isso pede. **Este documento não reabre essas decisões.**

## 3. Método

- **Pesquisa de mesa:** páginas de ajuda oficiais em pt-BR sempre que existiam; em inglês ou espanhol quando não havia versão brasileira (marcado). Imprensa brasileira (MacMagazine, Canaltech) só quando não achei fonte oficial, sempre marcada como [Secundária].
- **Apps:** os 7 pedidos (Google Keep, Microsoft To Do, Todoist, TickTick, Apple Notas, Apple Lembretes e Samsung Notes) mais o **Arquivos do Google (Files)** como referência de lixeira no Android. O Gmail e o Google Drive entram como referência de **texto e prazo** do padrão Google em pt-BR, sem contar como app de listas. Tentei o Listonic (listas de compras), mas a página de ajuda não abriu (erro de certificado), por isso ele ficou de fora.
- **Diretrizes:** Apple Human Interface Guidelines (Alerts), Nielsen Norman Group (diálogos de confirmação) e W3C WCAG 2.2 (critério 3.3.4). Entram porque o ponto mais delicado (L-2) é uma questão de "confirmar ou desfazer".
- **Por que este método:** a pergunta é sobre padrões de mercado e não sobre pessoas, e o prazo era curto (a UX-E espera por este documento).

## 4. Materiais

Não há materiais de campo. O roteiro de conferência em aparelho, opcional, está na §7.2.

## 5. Achados

### 5.1 Tabela por app

Legenda das colunas: (1) ao apagar · (2) lixeira: de onde se abre · (3) prazo e como aparece · (4) ver o conteúdo na lixeira · (5) restaurar · (6) apagar de vez e esvaziar · (7) textos em pt-BR (literais).

#### Google Keep (Android) – [Oficial, pt-BR] [Keep-1]
| | Achado | Fonte / confiança |
|---|---|---|
| 1 | "Toque na nota que você quer excluir. Na parte inferior direita, toque em Ação Excluir." Confirmação ou aviso "Desfazer" ao excluir: **[Não verificado]**. | Keep-1 · alta (caminho) |
| 2 | "No canto superior esquerdo, toque em Menu Lixeira": fica no menu lateral. Se aparece com a lixeira vazia: **[Não verificado]**. | Keep-1 · alta |
| 3 | **7 dias**: "Após excluir uma nota, você tem sete dias para recuperá-la." Como o prazo aparece dentro do app: **[Não verificado]**. | Keep-1 · alta (prazo) |
| 4 | **Sim**: "Clique ou toque em uma nota para abri-la" dentro da lixeira. | Keep-1 · alta |
| 5 | "Para remover uma nota da lixeira, toque em Ação Restaurar." Para onde volta e em que posição: **[Não verificado]**. | Keep-1 · alta |
| 6 | Esvaziar existe: "É possível esvaziar a lixeira a qualquer momento. Isso exclui permanentemente todas as notas na lixeira." Fica em "Mais > Esvaziar lixeira". Confirmação ao esvaziar: **[Não verificado]**. Apagar de vez uma nota só: **[Não verificado]**. | Keep-1 · alta (existe) / sem dado (confirmação) |
| 7 | "Excluir", "Lixeira", "Restaurar", "Esvaziar lixeira", "exclui permanentemente". | Keep-1 · alta |

#### Microsoft To Do – [Oficial, pt-BR] [ToDo-1, ToDo-2]
| | Achado | Fonte / confiança |
|---|---|---|
| 1 | Excluir lista pelo menu da lista: "acessar o menu Mais. Depois, selecione Excluir lista". **Pede confirmação no celular:** "nossos aplicativos móveis solicitam automaticamente a confirmação antes da exclusão". No computador e na web isso é uma opção ("Confirmar antes de excluir"). | ToDo-1, ToDo-2 · alta |
| 2 | **Não há lixeira no app.** A recuperação é feita fora dele: "Inicie sessão no Outlook para ambiente de trabalho […] selecione Itens Eliminados" e mova a pasta para Tarefas. | ToDo-1 · alta |
| 3 | A página de ajuda não informa prazo. | ToDo-1 · alta (ausência) |
| 4 a 6 | Não se aplicam dentro do app. | — |
| 7 | "Excluir lista", "Confirmar antes de excluir", "Itens Excluídos"/"Itens Eliminados" (a página de listas mistura termos de pt-PT). | ToDo-1, ToDo-2 · alta |

#### Todoist – [Oficial, inglês] [Todoist-1, Todoist-2]
| | Achado | Fonte / confiança |
|---|---|---|
| 1 | Projeto (equivalente a lista): menu de três pontos > "Delete" e **confirmar clicando em "Delete" de novo**. A página não fala em desfazer. | Todoist-1 · alta |
| 2 | **Não há lixeira.** A ajuda sugere **arquivar** no lugar de apagar: "If you might need it again later, archive it instead." | Todoist-1 · alta |
| 3 a 5 | Recuperar só por **backup** (planos pagos, até 21 backups), importando o CSV num projeto novo. | Todoist-2 · alta |
| 6 | Não se aplica. | — |
| 7 | Textos em pt-BR: **[Não verificado]**. | — |

#### TickTick – [Oficial só em parte] [TickTick-1]
| | Achado | Fonte / confiança |
|---|---|---|
| 1 a 7 | A ajuda oficial cita uma "Trash" de onde se podem recuperar tarefas apagadas, mas a página carrega por JavaScript e só consegui ler o trecho exibido pelo buscador. Prazo, acesso, listas apagadas, esvaziar e confirmação: **[Não verificado]**. Um projeto de código aberto que imita o TickTick descreve "Restore", "Delete Forever", "Empty Trash" e 30 dias, mas **não é o app** e não entra como evidência. | TickTick-1 · baixa |

#### Apple Notas (iPhone, iOS 26/27) – [Oficial, pt-BR] [Notas-1]
| | Achado | Fonte / confiança |
|---|---|---|
| 1 | "passe o dedo para a esquerda sobre a nota e toque em Apagar. Ou mantenha a nota pressionada e toque em Apagar." A nota vai para a pasta Apagadas. A página não menciona confirmação ao apagar. | Notas-1 · alta |
| 2 | Pasta "Apagadas" na lista de pastas, que **só aparece quando há notas nela**: "Caso não veja a pasta Apagadas, significa que você não tem nenhuma nota nessa pasta e não há nada a ser recuperado." | Notas-1 · **alta** |
| 3 | **30 dias**: "ela é mantida na pasta Apagadas por 30 dias, antes de ser removida permanentemente". Se cada nota mostra quantos dias faltam: **[Não verificado]**. | Notas-1 · alta (prazo) |
| 4 | A página não diz. [Não verificado] | — |
| 5 | Recuperar = **mover**: "passe o dedo para a esquerda sobre a nota e toque em Mover. Mova a nota para uma pasta nova ou uma existente." A pessoa escolhe o destino. | Notas-1 · alta |
| 6 | Apagar de vez uma nota **tem confirmação** (dois toques): "passe o dedo para a esquerda sobre a nota, toque em Apagar e toque em Apagar Nota." "Apagar tudo" ou esvaziar: **[Não verificado]**. | Notas-1 · alta |
| 7 | "Apagar", "Apagadas", "Mover", "Apagar Nota", "Recupere ou apague permanentemente notas apagadas recentemente". | Notas-1 · alta |

#### Apple Lembretes (iPhone, iOS 18 em diante) – [Oficial para o iCloud.com; Secundária para o app] [Lemb-1, Lemb-2]
| | Achado | Fonte / confiança |
|---|---|---|
| 1 | No iCloud.com, apagar uma lista apaga também os lembretes dela: "Todos os lembretes que ela tiver também serão apagados". No app, tocar e segurar a lista e escolher "Apagar Lista" [Secundária]. Confirmação: **[Não verificado]**. | Lemb-1 alta; Lemb-2 média |
| 2 | Pasta "Apagados" na tela de pastas e listas (iOS 18). Se só aparece quando há itens: **[Não verificado]**. | Lemb-2 · média |
| 3 | 30 dias, e a remoção "pode levar até 40 dias". | Lemb-2 · média |
| 4 | [Não verificado] | — |
| 5 | No iPhone, "Mover" para outra lista; no Mac, "Recuperar". Uma **lista** apagada se recupera pelo iCloud.com ("poderá usar o iCloud.com para restaurá-la"), não pela pasta Apagados. Se listas inteiras entram em "Apagados": **[Não verificado]**. | Lemb-1 alta; Lemb-2 média |
| 6 | Apagar de vez = selecionar e tocar em "Apagar" [Secundária]. Confirmação: **[Não verificado]**. | Lemb-2 · média |
| 7 | "Apagar Lista", "Apagados", "Mover", "Recuperar", "Apagar". | Lemb-1, Lemb-2 · média |

#### Samsung Notes – [Oficial, Samsung Colômbia, espanhol] [Samsung-1]
| | Achado | Fonte / confiança |
|---|---|---|
| 1 | [Não verificado] | — |
| 2 | Menu de três linhas > lixeira ("Papelera de reciclaje"). | Samsung-1 · média (país e idioma diferentes) |
| 3 | **15 dias**: "Las notas eliminadas solo duran 15 días en la papelera de reciclaje." Não achei página da Samsung Brasil sobre isso. | Samsung-1 · média |
| 4 | [Não verificado] | — |
| 5 | "Presiona en Restaurar". | Samsung-1 · média |
| 6 | [Não verificado] | — |
| 7 | Rótulos em pt-BR: **[Não verificado]** (a comunidade Samsung Brasil usa "lixeira", mas isso não é texto do app). | — |

#### Arquivos do Google (Files, Android) – [Secundária, 2021] [Files-1]
| | Achado | Fonte / confiança |
|---|---|---|
| 1 | [Não verificado] | — |
| 2 | Menu de três linhas > "Lixeira". | Files-1 · média (artigo de 2021) |
| 3 | 30 dias ("será removido automaticamente após 30 dias"). Exibição por item: [Não verificado]. | Files-1 · média |
| 5 | "Restaurar X arquivos" (o botão diz quantos itens serão restaurados). | Files-1 · média |
| 6 | Excluir da lixeira **com confirmação**: um pop-up com o botão "Excluir". Esvaziar: [Não verificado]. | Files-1 · média |

#### Referências de texto do Google em pt-BR (não são apps de listas)
- **Gmail (Android) [Oficial, pt-BR] [Gmail-1]:** "Até 30 dias após a exclusão: Você pode encontrar a mensagem na Lixeira […] Após 30 dias: A mensagem é excluída permanentemente." A lixeira fica em "Menu > Lixeira". O botão de esvaziar fica **no topo da lixeira**: "Na parte de cima, toque em Esvaziar lixeira agora." Confirmação: [Não verificado]. Confiança alta (textos).
- **Google Drive [Oficial para o prazo; Secundária para a confirmação] [Drive-1, Drive-2]:** os itens da lixeira são apagados automaticamente depois de 30 dias. No computador, "clique em 'Esvaziar lixeira' e, na pop-up aberta em seguida, clique em 'Excluir definitivamente' para confirmar a ação" (Canaltech). No celular: [Não verificado]. Confiança: alta para o prazo, média para a confirmação.

### 5.2 Diretrizes sobre confirmar ou desfazer (relevantes para L-2)
- **Apple HIG, Alerts [Oficial] [HIG-1]:** "Avoid displaying alerts for common, undoable actions, even when they're destructive." E: "when people take an uncommon destructive action that they can't undo, it's important to display an alert". Sobre esvaziar a lixeira, o exemplo da própria Apple é um **alerta** (o botão "Empty Trash" num alerta, sem o estilo destrutivo, porque é a intenção da pessoa). Confiança alta.
- **NN/g [HIG-2]:** confirmações em excesso viram hábito ("if you warn people too much, they stop paying attention"), e confirmação clicada no automático "provides no protection at all". A recomendação é "go to great lengths to provide undo". O mesmo texto também diz: "consider a confirmation dialog before actions that cannot be undone." Confiança alta.
- **W3C WCAG 2.2, 3.3.4 [HIG-3]:** para ações que "modify or delete user-controllable data", basta **uma** de três saídas: *Reversible*, *Checked* ou *Confirmed*. Um desfazer real atende ao critério sem confirmação. Confiança alta.

### 5.3 Padrões que se repetem

| Padrão | Apps (com fonte) | Confiança |
|---|---|---|
| **Prazo de 30 dias** | Apple Notas, Apple Lembretes [Sec.], Gmail, Drive, Files [Sec.] | alta |
| Prazo menor | Keep (7 dias), Samsung Notes (15 dias, fonte de outro país) | alta / média |
| **Apagamento automático** ao fim do prazo, sem aviso antes (nenhuma fonte cita aviso) | Notas, Keep, Gmail, Drive, Files, Samsung Notes | média (a ausência de aviso não está documentada como regra) |
| Lixeira no **menu lateral** (sempre no mesmo lugar) | Keep, Samsung Notes, Files, Gmail | alta |
| Lixeira como **pasta na lista de pastas**, junto do conteúdo | Notas (só quando há algo), Lembretes | alta (Notas) / média |
| **Acesso que só aparece quando há algo apagado** | **Apple Notas** (única fonte encontrada) | alta |
| Apps de **tarefas sem lixeira**: confirmam e recuperam por fora | To Do (Outlook), Todoist (backup, ou arquivar em vez de apagar) | alta |
| **Restaurar** com verbo próprio, separado de "apagar" | Keep ("Restaurar"), Files ("Restaurar X arquivos"), Samsung ("Restaurar"), Lembretes no Mac ("Recuperar"); Apple Notas usa "Mover" | alta |
| **Apagar de vez com confirmação** | Apple Notas (Apagar > Apagar Nota), Files [Sec.], Drive [Sec.], Todoist (apagar projeto), To Do (apagar lista) | alta (Notas, To Do, Todoist) / média |
| **Esvaziar** como ação única para tudo | Keep ("Mais > Esvaziar lixeira"), Gmail ("Esvaziar lixeira agora", no topo), Drive [Sec.] | alta |
| **Ver o conteúdo dentro da lixeira** | Keep (abre a nota) | alta só para o Keep |

### 5.4 Divergências entre os apps
- **Prazo:** 7 (Keep), 15 (Samsung Notes) ou 30 dias (Apple e demais Google). Não existe um número único de mercado, mas 30 dias aparece em mais fontes.
- **Para onde volta o que é restaurado:** a Apple Notas pede que a pessoa **escolha** a pasta ("Mover"). O Keep e o Files "restauram" sem perguntar. Nenhuma fonte diz em que **posição** o item volta. **[Não verificado]**
- **Lista inteira na lixeira:** só a Apple (Lembretes, pelo iCloud.com) documenta a recuperação de uma **lista** com seus itens. Os demais tratam notas, arquivos ou mensagens. Não achei nenhum app de listas que mostre "lista com N itens" na lixeira. **[Não verificado]**

### 5.5 Destaques pedidos pelo plano

**a) Quantos apps esvaziam ou apagam de vez sem confirmação?**
- **Nenhum, entre os que têm fonte.** Os que têm fonte **confirmam**: Apple Notas (apagar de vez), Todoist e To Do (apagar lista ou projeto) e, por fonte secundária, Files e Drive. Para o Keep e o Gmail, a confirmação ao esvaziar **não foi verificada**.
- **Nenhum oferece "Desfazer" depois de apagar de vez**, em nenhuma fonte. Também não achei fonte de nenhum app que **não** ofereça; simplesmente nenhuma página trata do assunto. Confiança: média. É a ausência de evidência mais importante deste documento, e a §7.2 diz como fechá-la no aparelho.
- **[Inferência]** A decisão L-2 é **minoria ou sem precedente** no mercado observado. Ela tem base nas diretrizes (HIG-1 quanto à letra, HIG-2 e HIG-3), **com uma condição**: o "Desfazer" tem de ser real e fácil de alcançar. O próprio exemplo da Apple mostra que o mercado trata "Esvaziar lixeira" como a ação destrutiva rara que merece alerta.

**b) Como os apps mostram o prazo sem criar pressão?**
- **O que as fontes mostram:** os textos de ajuda do Google e da Apple falam do prazo como **regra geral, em frase neutra**, sem contagem por item: "você tem sete dias para recuperá-la" (Keep); "Até 30 dias após a exclusão: Você pode encontrar a mensagem na Lixeira" (Gmail); "mantida na pasta Apagadas por 30 dias" (Notas). Confiança alta para os **textos de ajuda**.
- **O que não consegui verificar:** se esses textos aparecem dentro do app (faixa no topo da lixeira) e se cada item mostra "N dias". **[Não verificado]** Não uso aqui nenhuma lembrança de tela como fato.
- **[Inferência]** Os textos de referência têm três traços em comum: falam do **direito** ("você pode recuperar"), e não da perda; usam **dias**, nunca horas; e não usam cor nem urgência.

## 6. Recomendações (evidência para a UX-E; a decisão é do `analista-ux`)

As decisões do dono do produto (30 dias com apagamento automático; L-2; L-3) **não estão em discussão**. As recomendações abaixo tratam só de **como** desenhá-las.

### 6.1 Prazo (L-1 = 30 dias)
1. **30 dias está alinhado ao mercado** (Apple, Gmail, Drive, Files). Confiança alta. Nada a ajustar.
2. **Hipótese para a UX-E:** mostrar o prazo em **dois níveis**: uma frase geral e neutra no topo da lixeira, no estilo das ajudas do Google e da Apple, que fale do que a pessoa **pode** fazer; e, em cada lista, o prazo em **texto secundário**, em dias, sem destaque. O critério 2 da PO-031 exige o prazo por lista; a forma (data, "em N dias") **não tem precedente verificado** e pede teste.
3. **Evitar:** horas, segundos ou barra de progresso; vermelho, laranja ou ícone de alerta no prazo (vermelho só na ação de apagar, regra do plano); verbos de perda ou urgência ("expira", "restam apenas", "última chance"). No último dia, manter o mesmo tom dos outros dias. Isso é [Inferência] apoiada na visão §9 e nos textos de referência (§5.5b).
4. **Data absoluta ou relativa:** sem evidência para escolher. Fica como pergunta para a UX-E e o W-3 (§7.1). A data relativa ("em 12 dias") lembra contagem regressiva; a data absoluta ("até 16 de dez.") é mais neutra, mas obriga a fazer conta. [Inferência, confiança baixa]

### 6.2 Acesso no Início (L-3)
5. **O "só aparece quando há algo" tem precedente oficial forte: a Apple Notas** (§5.1). Pode ser citado na UX-E como padrão conhecido no iOS. No Android, o padrão do Google é o **menu lateral fixo** (Keep, Gmail, Files), que o app não tem por causa do modo foco. Lá a lixeira está sempre no mesmo lugar, e não "aparece".
6. **Cuidado que o L-3 pede (hipótese):** um acesso que aparece e some pode **não ser encontrado** dias depois, justo quando a pessoa se arrepende ("onde estava aquilo?"). Para reduzir o risco: o acesso aparece sempre **no mesmo lugar** do Início e com **rótulo em texto** (não só ícone); o aviso "Desfazer" depois de apagar a lista (UX-D) **diz que a lista foi para a lixeira**, e é isso que ensina que a lixeira existe; uma contagem neutra no acesso ("Lixeira, 2") é opcional e não deve usar badge colorido. Confiança baixa (não há dado de uso).

### 6.3 Restaurar × Apagar de vez × Esvaziar (L-2)
7. **Registrar no documento da UX-E que o L-2 foge do padrão** (§5.5a) e por que ele continua defensável: o desfazer é real (HIG-1, HIG-3) e confirmações viram hábito (HIG-2). Também registrar o risco: depois que o aviso some, a perda é **definitiva** e, no "Esvaziar", atinge **várias listas de uma vez**. A Apple usa "Esvaziar lixeira" como o exemplo de ação que merece alerta.
8. **Separar as ações pela hierarquia, já que não há confirmação** [Inferência apoiada no padrão de mercado]:
   - **"Restaurar"** é a ação principal de cada lista, a mais visível e a mais fácil de alcançar, com verbo próprio (como no Keep, Files e Samsung). Evitar "Mover" (Apple), que não combina com o modelo "volta para onde estava".
   - **"Apagar de vez"** fica em segundo plano: texto, tom `danger`, **afastado** de "Restaurar" (sem os dois botões colados na mesma linha) e nunca no lugar onde "Restaurar" estava depois que a lista some da tela.
   - **"Esvaziar lixeira"** fica **longe das linhas** das listas, como o "Esvaziar lixeira agora" no topo do Gmail ou o "Mais > Esvaziar lixeira" do Keep, e não no rodapé, onde o polegar pousa. Avaliar mostrar só com 2 ou mais listas (com 1 lista, "apagar de vez" já resolve). Hipótese.
9. **O aviso "Desfazer" do apagar de vez precisa dizer o alcance**: quantas listas e que é "de vez". Precisa também seguir as regras da UX-A (≥ 8 s, pausa com o dedo, sem tempo com leitor de tela). Com "Esvaziar", o "Desfazer" devolve **todas** as listas, com os prazos originais (critério 5 da PO-031). [Inferência]
10. **Ver o conteúdo:** o Keep deixa abrir a nota na lixeira; o produto decidiu que não (D-PO-06). Sem conflito, mas para a pessoa decidir entre restaurar e apagar de vez, o cartão precisa de **nome, ícone, cor e quantidade de itens** (já previstos). Hipótese: isso basta para reconhecer a lista.

### 6.4 Textos (para o W-3)
11. **Família de verbos:** o app já usa "Apagar" (D-020 e textos do MVP), como a Apple. O Google usa "Excluir", "Restaurar" e "Esvaziar lixeira". Proposta [Inferência]: **"Lixeira"** (termo mais comum em pt-BR, usado pelo Google, pela Samsung e pelo Files) + **"Restaurar"** + **"Apagar de vez"** + **"Esvaziar lixeira"**. Não misturar com "excluir" nem "permanentemente". "Apagar de vez" é mais simples que "apagar permanentemente" (Apple) e "excluir permanentemente" (Google).
12. **Frase do prazo:** seguir o tom dos textos de ajuda citados, falando do que a pessoa pode fazer ("ficam aqui por 30 dias" ou "dá para restaurar por 30 dias"), e não do que vai perder. Quem escreve é o `ux-writer`.

### 6.5 Para o `seguranca-privacidade` (só registro)
13. A Apple avisa que a remoção dos lembretes "pode levar até 40 dias" (Lemb-2, secundária). O texto do app não deve prometer "apagado de vez" se o dado continuar recuperável no arquivo do SQLite. Isso reforça a nota da PO-031 sobre `secure_delete` e o `pentest-banco-dados`.

## 7. Próximos passos e perguntas em aberto

### 7.1 Perguntas para a UX-E e o W-3 (sem evidência para decidir)
- Prazo por lista: data absoluta ou "em N dias"? Como ficam o último dia e o dia em que a lista foi apagada?
- "Esvaziar lixeira" aparece com uma lista só?
- O acesso no Início mostra a quantidade?

### 7.2 Conferência em aparelho (opcional, fecha os [Não verificado])
Se o dono do produto ou o `analista-ux` tiverem um Android (e, depois, um iPhone), 15 a 20 minutos fecham as lacunas principais. **Usar uma conta de teste ou notas falsas, nunca dados reais**, e as capturas de tela ficam fora do repositório se mostrarem conta ou e-mail.

| # | App | O que conferir |
|---|---|---|
| V1 | Google Keep | Ao excluir uma nota: aparece aviso com "Desfazer"? Texto literal. |
| V2 | Google Keep | Na lixeira: existe uma faixa com o prazo? Texto literal. Cada nota mostra dias? |
| V3 | Google Keep | "Esvaziar lixeira": pede confirmação? Texto do diálogo e dos botões. Existe "Excluir permanentemente" para uma nota? Tem desfazer? |
| V4 | Gmail (Android) | "Esvaziar lixeira agora": pede confirmação? Texto. |
| V5 | Samsung Notes (se houver Galaxy) | Rótulos em pt-BR, prazo exibido, confirmação ao apagar de vez e esvaziar. |
| V6 | Apple Notas | Na pasta "Apagadas", cada nota mostra quantos dias faltam? Existe "Apagar Tudo"? Pede confirmação? |
| V7 | Apple Lembretes | Uma lista apagada vai para "Apagados" com os itens? Confirmação ao apagar a lista? |
| V8 | TickTick | Lista apagada vai para a lixeira? Prazo, esvaziar, confirmação. |

Se V3, V4 ou V6 mostrarem algum app que esvazia **sem confirmação e com desfazer**, esse é o precedente mais forte para o L-2 e deve ser anotado aqui.

### 7.3 Validação com pessoas (proposta, não decidido)
- **[Hipótese a validar]** "Apagar de vez" e "Esvaziar lixeira" sem confirmação causam perda indesejada em pessoas que tocam por impulso? E a lixeira que só aparece quando há algo é encontrada dias depois?
- Caminho sugerido: incluir **uma tarefa curta de lixeira** numa rodada **depois** da F2 (o protótipo da F2 não pode mudar, plano §1.4), com o critério "a pessoa encontra a lixeira e restaura a lista sem ajuda" e a pergunta de acompanhamento "o que você esperava que acontecesse ao tocar em Esvaziar?". O app não tem analytics (CLAUDE.md), então teste A/B não se aplica antes do lançamento.

## 8. Fontes (acesso em 2026-11-16)

- **[Keep-1]** Google. *Arquivar notas e listas – Ajuda do Google Keep* (Android, pt-BR; inclui excluir, lixeira e esvaziar). https://support.google.com/keep/answer/6262770?hl=pt-BR&co=GENIE.Platform%3DAndroid
- **[ToDo-1]** Microsoft. *Excluir e restaurar listas – Microsoft To Do* (pt-BR, com trechos em pt-PT). https://support.microsoft.com/pt-br/todo/delete-and-restore-lists
- **[ToDo-2]** Microsoft. *Criar, editar, excluir e restaurar tarefas* (pt-BR). https://support.microsoft.com/pt-br/todo/create-edit-delete-and-restore-tasks
- **[Todoist-1]** Doist. *Introduction to projects* (en). https://www.todoist.com/help/articles/introduction-to-projects-TLTjNftLM
- **[Todoist-2]** Doist. *Download or restore backups in Todoist* (en). https://www.todoist.com/help/articles/download-or-restore-backups-in-todoist-ywaJeQbN
- **[TickTick-1]** TickTick. *Multilevel Tasks* (en; página por JavaScript, lida só pelo trecho do buscador). https://help.ticktick.com/articles/7055782219767349248
- **[Notas-1]** Apple. *Apague e recupere notas no app Notas do iPhone – Manual de Uso do iPhone* (pt-BR, iOS 26/27). https://support.apple.com/pt-br/guide/iphone/iph904eee369/ios
- **[Lemb-1]** Apple. *Adicionar e apagar listas de lembretes no iCloud.com* (pt). https://help.apple.com/icloud/pt.lproj/mmc0cd7764.html
- **[Lemb-2]** MacMagazine. *Como localizar e recuperar lembretes apagados (iPhone, iPad e Mac)*, 05/01/2025, atualizado em 02/06/2025. [Secundária] https://macmagazine.com.br/post/2025/01/05/como-localizar-e-recuperar-lembretes-apagados-iphone-ipad-e-mac/
- **[Samsung-1]** Samsung Colômbia. *Galaxy S10 – Recuperar una nota eliminada de Samsung Notes* (es). https://www.samsung.com/co/support/mobile-devices/galaxy-s10-how-to-recover-a-deleted-note-from-samsung-notes/
- **[Files-1]** Canaltech. *Como usar a lixeira do Google Files*, 07/10/2021. [Secundária] https://canaltech.com.br/android/como-usar-a-lixeira-do-google-files/
- **[Gmail-1]** Google. *Excluir ou recuperar mensagens – Ajuda do Gmail* (Android, pt-BR). https://support.google.com/mail/answer/7401?hl=pt-BR&co=GENIE.Platform%3DAndroid
- **[Drive-1]** Google for Developers. *Lixeira ou excluir arquivos e pastas* (pt-BR; prazo de 30 dias). https://developers.google.com/workspace/drive/api/guides/delete?hl=pt-br
- **[Drive-2]** Canaltech. *Onde fica a lixeira do Google Drive* (confirmação "Excluir definitivamente"). [Secundária] https://canaltech.com.br/apps/onde-fica-a-lixeira-do-google-drive/
- **[HIG-1]** Apple. *Human Interface Guidelines – Alerts* (en). https://developer.apple.com/design/human-interface-guidelines/alerts
- **[HIG-2]** Nielsen, J. *Confirmation Dialogs Can Prevent User Errors — If Not Overused*. Nielsen Norman Group, 18/02/2018 (revisado em 07/08/2026). https://www.nngroup.com/articles/confirmation-dialog/
- **[HIG-3]** W3C. *Understanding SC 3.3.4: Error Prevention (Legal, Financial, Data)* – WCAG 2.2. https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html
