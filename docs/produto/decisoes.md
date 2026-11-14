# Registro de decisões de produto

Cada decisão: data, quem decidiu, decisão, motivo. Mudanças em decisões do usuário só valem após confirmação dele.

> As decisões D-001 a D-011 foram tomadas pelo usuário antes da criação deste registro e estão no CLAUDE.md. Foram registradas aqui em 2026-11-04. O motivo, quando não estava escrito, aparece como "não registrado".

| ID | Data | Quem decidiu | Decisão | Motivo |
|---|---|---|---|---|
| D-001 | 2026-11-04 | Usuário | App de listas no estilo to-do, com **várias listas independentes**, textos em pt-BR. | Conceito do produto. |
| D-002 | 2026-11-04 | Usuário | Frontend em **React Native**, Android primeiro e depois iPhone; build de iOS feito pelo usuário num Mac, nada depende de iOS nesta máquina. | Restrição de ambiente (Linux/Fedora). |
| D-003 | 2026-11-04 | Usuário | **(Continua valendo; ver D-023.)** **Modo foco:** dentro de uma lista, só ela fica acessível; sem abas, menu lateral, gesto ou atalho para outras listas. Saída única: "Sair da lista" → Início. Botão voltar do Android faz o mesmo. | Evitar distração (motivo detalhado não registrado). |
| D-004 | 2026-11-04 | Usuário | **(Complementada por D-020 e D-021.)** **Sair não pede confirmação**; toda alteração é salva na hora no aparelho; não existe botão "salvar". | Não registrado (provável: sem fricção e sem perda de dados). |
| D-005 | 2026-11-04 | Usuário | **Adição rápida:** Enter adiciona o item, limpa o campo e mantém o teclado aberto; botão "+" continua existindo. | Registrar vários itens em sequência rapidamente. |
| D-006 | 2026-11-04 | Usuário | **(Revista por D-020: o deslize virou atalho.)** **Editar/apagar por deslize:** direita revela "Editar" (edição no lugar; Enter ou tocar fora salva; vazio mantém o original); esquerda revela "Apagar". Sem botão X na linha. Tocar em qualquer item fecha o item aberto. Mesmas ações como `accessibilityActions`. | Linha limpa, sem botões; acessibilidade garantida. |
| D-007 | 2026-11-04 | Usuário | **(Complementada por D-025.)** Itens concluídos vão para a seção "Concluídos", abaixo dos pendentes. | Pendentes em evidência. |
| D-008 | 2026-11-04 | Usuário | **(Complementada por D-026.)** Cada lista tem **nome, cor e ícone** (ícone substituiu a letra inicial). 5 cores (Azul, Verde, Laranja, Roxo, Rosa) e 10 ícones Lucide v0.460.0 **(versão revista por D-032: `lucide-react-native` fixado, hoje 1.69.0)**. | Reconhecimento visual das listas. |
| D-009 | 2026-11-04 | Usuário | Ao criar uma lista, o app entra direto nela. | Ir direto à ação. |
| D-010 | 2026-11-04 | Usuário | Visual: fonte do sistema, paleta definida no CLAUDE.md, áreas de toque ≥ 44px. | Consistência e acessibilidade. |
| D-011 | 2026-11-04 | Usuário | Ícones Lucide (licença ISC): manter aviso de copyright no app (ex.: tela "Sobre"). **(Complementada por D-032: também o trecho MIT do Feather.)** | Exigência da licença. |
| D-012 | 2026-11-04 | Usuário | Refinar o produto para ser **comercialmente interessante** e **funcionar melhor para quem tem TDAH**. | Pedido do usuário; aberto como épico [PO-001](historias/PO-001-refinamento-produto-tdah.md). |

### Decisões de 2026-11-05 (respostas às perguntas Q1 a Q18 da PO-001)

> **Texto do usuário (2026-11-05):** "tenho acesso a pessoas com TDAH e aceito todas as recomendações".
> Ou seja: cada pergunta Q1 a Q18 (tabela no fim deste arquivo) foi decidida **conforme a recomendação do PO**. Na Q5, a opção escolhida é (a), e o usuário informou que tem acesso a participantes com TDAH. Por privacidade, este registro **não** identifica os participantes nem guarda dados deles.
> O motivo de cada decisão é o da coluna "Motivo" da pergunta correspondente.

| ID | Data | Quem decidiu | Decisão | Pergunta |
|---|---|---|---|---|
| D-013 | 2026-11-05 | Usuário | Público: **só adultos (18+)**. | Q1 (a) |
| D-014 | 2026-11-05 | Usuário | Mercado: **só Brasil (pt-BR) no lançamento**; o inglês é avaliado depois do lançamento. | Q2 (c) |
| D-015 | 2026-11-05 | Usuário | **Princípio de dados:** offline, sem conta, e **nenhum dado identificável sai do aparelho** sem consentimento específico. O MVP **não tem nenhum SDK de terceiros nem analytics**. | Q3 (a) |
| D-016 | 2026-11-05 | Usuário | **Posicionamento:** rótulo principal "listas simples para quem se distrai fácil", categoria Produtividade. TDAH só na descrição longa da loja, com o aviso "não é dispositivo médico"; nunca no nome, no ícone, no título nem na descrição curta. "Pensado com pessoas com TDAH" fica proibido até a F2 acontecer e ficar registrada. | Q4 (a) |
| D-017 | 2026-11-05 | Usuário | **Fazer a pesquisa primária (F2):** núcleo de 6 a 8 sessões de 60 min com adultos brasileiros com TDAH, com teste do protótipo. O usuário tem acesso aos participantes. A primeira sessão só acontece depois que o termo de consentimento for revisado por advogado(a) (D-029). | Q5 (a) |
| D-018 | 2026-11-05 | Usuário | Construir o **núcleo do MVP em paralelo à F2**; só os itens condicionados (PO-019 a PO-021) e o preço esperam o resultado dela. | Q6 (a) |
| D-019 | 2026-11-05 | Usuário | Pedir **agora** a análise de framework visual ao `design-ops`; o usuário escolhe o framework com base nela. **(Escolha feita: D-031.)** | Q7 (a) |
| D-020 | 2026-11-05 | Usuário | **Aceitas PR-01 (revisa D-006) e PR-02 (complementa D-004).** Textos em "Regras vigentes revisadas", abaixo. | Q8 (a) |
| D-021 | 2026-11-05 | Usuário | O **desfazer** vale para: apagar item, limpar concluídos e recomeçar lista. Concluir e editar não precisam (concluir se desfaz tocando de novo; editar com texto vazio mantém o original). | Q9 (b) |
| D-022 | 2026-11-05 | Usuário | **Modelo de receita:** núcleo sempre grátis + extras por compra única, **sem anúncios**. A versão 1.0 sai grátis e sem compras; a cobrança só entra depois do portão de retenção (D30 ≥ 4,5%), com o preço definido pela F2. | Q10 (a) |
| D-023 | 2026-11-05 | Usuário | **PR-03 vira hipótese a testar:** a caixa de entrada só de escrita dentro do modo foco é testada no protótipo e na F2 (tarefa T2). **D-003 continua valendo sem exceção** até o resultado da T2 e uma nova confirmação do usuário. | Q11 (a) |
| D-024 | 2026-11-05 | Usuário | O Início mostra **quantos itens faltam** em cada lista, **no lugar** de "X de Y concluídos", em tom neutro e sem vermelho. | Q12 (a) |
| D-025 | 2026-11-05 | Usuário | **Aceita PR-04** (complementa D-007). Texto em "Regras vigentes revisadas". | Q13 (a) |
| D-026 | 2026-11-05 | Usuário | **Aceita PR-05** (complementa D-008). Texto em "Regras vigentes revisadas". | Q14 (a) |
| D-027 | 2026-11-05 | Usuário | **Fora do MVP:** lembretes, "compartilhar para o app" e widget. Compartilhar vem logo depois da F2; lembretes depois; widget depois do lançamento. | Q15 (a) |
| D-028 | 2026-11-05 | Usuário | **Escopo do MVP 1.0 aprovado** como está no [backlog](backlog.md) (fase 1). | Q16 (a) |
| D-029 | 2026-11-05 | Usuário | **Revisão jurídica pontual por advogado(a) contratado(a):** o termo de consentimento antes da F2; os textos da loja, o aviso e a política de privacidade antes do lançamento. | Q17 (a) |
| D-030 | 2026-11-05 | Usuário | **Nome e marca:** PO e `ux-writer` propõem de 3 a 5 nomes sem "TDAH", com busca no INPI e nas lojas; o usuário escolhe. | Q18 (a) |

### Decisões de 2026-11-05 (depois das análises do `design-ops` e do plano PO-007-012)

| ID | Data | Quem decidiu | Decisão | Motivo / origem |
|---|---|---|---|---|
| D-031 | 2026-11-05 | Usuário | **Framework visual (P-01, encerra D-019):** `StyleSheet` do React Native + tokens próprios em TypeScript. **Sem biblioteca de estilo extra.** | Recomendação do `design-ops` em [docs/ui/frontend/framework.md](../ui/frontend/framework.md). Desbloqueia a PO-002. |
| D-032 | 2026-11-05 | Usuário | **Ícones, caminho A** ([assets.md §3](../ui/frontend/assets.md)): pacote `lucide-react-native` com **versão exata fixada** (hoje 1.69.0). O protótipo e `assets/icons/` passam a seguir a mesma versão (`lucide-static`); a lixeira é `trash`. A tela "Sobre" (PO-004) traz o aviso ISC da Lucide **e** o trecho MIT do Feather. **Revisa D-008 e D-011** na versão dos ícones (antes: Lucide v0.460.0). | Recomendação do `design-ops` (DO-1); um só pacote mantido, sem componentes gerados à mão. Custo: 5 ícones de lista mudam de desenho. |
| D-033 | 2026-11-05 | Usuário | **Nome da lista (Q-A):** no máximo **40 caracteres**, com contador visível a partir de 30. | Plano PO-007-012 §8.4 (UX-B P-1); cabe em 2 linhas no cartão, na prévia e no cabeçalho. |
| D-034 | 2026-11-05 | Usuário | **Nome da caixa na variante de teste da F2:** "Caixa de entrada". Vale só para o protótipo de teste (D-023); não cria funcionalidade no app. | Escolha entre as opções do `ux-writer` (W-2). |

### Regras vigentes revisadas (valem a partir de 2026-11-05)

- **D-004 + D-020 + D-021 (salvar e desfazer):** Sair não pede confirmação; toda alteração é salva na hora no aparelho; não existe "salvar". **Toda ação destrutiva** (apagar item, limpar concluídos, recomeçar lista) **pode ser desfeita** por alguns segundos, por um aviso que não bloqueia a tela. O desfazer também é salvo na hora. Nunca há diálogo de confirmação.
- **D-006 revista por D-020 (editar e apagar):** O deslize é um **atalho**: para a direita revela "Editar", para a esquerda revela "Apagar". Editar e apagar também têm um **caminho visível**: tocar no texto do item abre a edição no próprio lugar (Enter ou tocar fora salva; texto vazio mantém o original), e "Apagar" fica disponível a partir daí. Apagar tem desfazer. No primeiro uso aparece uma dica que pode ser dispensada e que substitui o texto fixo do rodapé. Continua sem botão X na linha; tocar em qualquer item fecha um item aberto; as mesmas ações existem como `accessibilityActions`.
- **D-007 + D-025 (concluídos):** Itens concluídos vão para a seção "Concluídos", abaixo dos pendentes. Ao concluir, o item mostra a marcação **antes** de mudar de lugar, com transição curta (respeitando "reduzir movimento") e anúncio ao leitor de tela. A seção mostra a quantidade no título e **pode ser recolhida**; o app lembra o estado escolhido em cada lista.
- **D-008 + D-026 (cor e ícone):** Cada lista tem nome, cor e ícone (5 cores, 10 ícones). Na criação, cor e ícone já vêm pré-selecionados e o padrão **varia**: a próxima cor e o próximo ícone ainda não usados (quando todos estiverem em uso, o ciclo recomeça). Só o nome é obrigatório. Cor e ícone são sempre grátis.
- **D-024 (Início):** cada cartão mostra quantos itens faltam, em tom neutro, no lugar de "X de Y concluídos".
- **D-003 (modo foco):** sem mudança. A caixa de entrada só de escrita é apenas uma hipótese em teste (D-023).


## Decisões do product-owner (dentro do papel; o usuário pode rever)

| ID | Data | Quem decidiu | Decisão | Motivo |
|---|---|---|---|---|
| D-PO-01 | 2026-11-05 | `product-owner` | Consolidação da PO-001: visão v1, backlog e roadmap publicados **como proposta**. Tudo o que muda regra, escopo ou modelo de negócio fica marcado como "[Proposta – aguarda decisão]" até o usuário responder às perguntas Q1 a Q18. **(Encerrada: o usuário decidiu em 2026-11-05; marcas retiradas.)** | Critério 6 da PO-001; o critério 7 é do usuário. |
| D-PO-03 | 2026-11-05 | `product-owner` | **Itens concluídos podem ser editados e apagados**, pelos mesmos caminhos dos pendentes (tocar no texto, deslize, `accessibilityActions`); apagar tem desfazer; editar não muda o estado. "Limpar concluídos" **apaga** os concluídos da lista aberta; "Recomeçar lista" **desmarca** todos, sem apagar nada; com zero concluídos, nenhuma das duas pode ser acionada. A seção Concluídos começa aberta. A dica de primeiro uso aparece uma vez por instalação. | Detalhamento de D-006/D-020, D-021 e D-025 nas histórias PO-007, PO-008, PO-010 e PO-012; o protótipo já permite deslizar itens concluídos; corrigir item concluído é comum em listas recorrentes. |
| D-PO-04 | 2026-11-05 | `product-owner` | **Regra exata de D-026:** cor e ícone são independentes; pré-seleciona a primeira cor (e o primeiro ícone), na ordem fixa do CLAUDE.md, usada pelo menor número de listas existentes. "Em uso" = usado por alguma lista que existe no aparelho no momento da criação. | Torna D-026 verificável e determinística, sem guardar histórico; equivale a "próxima não usada" e a "o ciclo recomeça" (PO-011). |
| D-PO-02 | 2026-11-05 | `product-owner` | Priorização do backlog por MoSCoW, com quatro critérios explícitos: valor (evidência + impacto de UX), esforço, risco e alinhamento com a visão. A versão 1.0 é **Android, grátis e sem compras**; a monetização só entra depois do portão de retenção. | Pesquisa §4.3.1 (retenção vem antes de monetização) e parecer de UX §7 (ordem impacto × esforço). |

## Propostas de mudança de regra (decididas pelo usuário em 2026-11-05)

> Critério 7 da PO-001. Resultado: PR-01, PR-02, PR-04 e PR-05 **aceitas**; PR-03 **vira hipótese a testar na F2**, e D-003 continua valendo até lá. Os textos vigentes estão em "Regras vigentes revisadas", acima. A sessão principal atualiza o CLAUDE.md.

| Proposta | Regra anterior | Texto proposto | Base | Pergunta → resultado |
|---|---|---|---|---|
| **PR-01 (D-006)** | Editar e apagar só por deslize; sem botão X na linha. | "O deslize é um **atalho**. Editar e apagar também têm um **caminho visível**: tocar no texto do item abre a edição no próprio lugar, e 'Apagar' fica disponível a partir daí. Apagar tem **desfazer**. No primeiro uso, aparece uma dica que pode ser dispensada e que substitui o texto fixo do rodapé. Continua sem botão X na linha e com as mesmas `accessibilityActions`." | Pesquisa §4.2.4: D-006 **contrariada** no formato atual (NN/g; COGA 4.2.5 e 4.5.2). UX §1: impacto **alto**, Recomendado. | Q8 → **Aceita** (D-020) |
| **PR-02 (D-004)** | Sair não pede confirmação; tudo é salvo na hora; não existe "salvar". | Mantém o texto e acrescenta: "**Toda ação destrutiva** (apagar item; limpar concluídos; recomeçar lista) **pode ser desfeita** por alguns segundos, por um aviso que não bloqueia a tela. O desfazer também é salvo na hora. Nunca há diálogo de confirmação." | Pesquisa §4.2.4: D-004 **apoiada com a condição** de existir desfazer. UX §1 e §5.1. | Q8, Q9 → **Aceita** (D-020, D-021) |
| **PR-03 (D-003)** | Dentro de uma lista, só ela fica acessível; nenhum atalho para outras listas. | **Manter a regra.** Autorizar só o **teste** (no protótipo e na F2, tarefa T2) de uma caixa de entrada **só de escrita**: de dentro de uma lista, a pessoa anota algo sem ver o conteúdo de nenhuma outra lista e distribui o item depois, no Início. A regra só muda depois do resultado da T2. | Pesquisa §4.2.4: **sem evidência**; risco de perder a ideia ficou mais forte (concorrentes têm caixa de entrada). UX §2: Recomendado com condições. | Q11 → **Hipótese a testar na F2**; D-003 mantida (D-023) |
| **PR-04 (D-007)** | Concluídos vão para a seção "Concluídos", abaixo dos pendentes. | Mantém o texto e acrescenta: "Ao concluir, o item mostra a marcação **antes** de mudar de lugar, com transição curta (respeitando 'reduzir movimento') e anúncio ao leitor de tela. A seção mostra a quantidade no título e **pode ser recolhida**; o app lembra o estado escolhido." | Pesquisa §4.2.4: **sem evidência**; relatos pedem que os concluídos fiquem fáceis de achar. UX §3: Recomendado. | Q13 → **Aceita** (D-025) |
| **PR-05 (D-008)** | Nome, cor e ícone por lista; 5 cores e 10 ícones. | Mantém o texto e acrescenta: "Na criação, cor e ícone já vêm **pré-selecionados** e o padrão **varia**: a próxima cor e o próximo ícone ainda não usados. Só o nome é obrigatório. Cor e ícone são sempre grátis." | Pesquisa §4.2.4: D-008 **apoiada em parte**. UX §4: o protótipo já pré-seleciona, mas sempre Azul + Carrinho, o que anula o reconhecimento visual. | Q14 → **Aceita** (D-026) |

Regras **sem proposta de mudança**: D-005 (adição rápida) e D-009 (entrar direto na lista criada), ambas **apoiadas** pela pesquisa.

## Perguntas Q1 a Q18 (respondidas em 2026-11-05)

> **Todas decididas pelo usuário conforme a coluna "Recomendação do PO"** (registro em D-013 a D-030). A tabela fica como histórico do raciocínio.
>
> Lista única, **ordenada por urgência**. Junta as 9 decisões da pesquisa (§6), as 5 perguntas do `analista-ux` (§8) e as do `product-owner`, sem duplicar. Na coluna "Origem": **Pn** = pesquisa §6, item n; **UXn** = parecer de UX §8, item n; **PO** = nova.
> Urgência: 🔴 **bloqueia o próximo passo** · 🟠 **define o escopo do MVP** (antes do design) · 🟡 **antes do lançamento**.

| # | Urg. | Pergunta | Opções | Recomendação do PO | Motivo | Origem |
|---|---|---|---|---|---|---|
| Q1 | 🔴 | Público só de adultos (18+)? | (a) só 18+; (b) incluir adolescentes | **(a) só 18+** | Menores de idade reabrem o parecer de privacidade e trazem exigências extras das lojas, sem ganho claro. | P7 |
| Q2 | 🔴 | Mercado do lançamento: só Brasil (pt-BR) ou também em inglês? | (a) só Brasil; (b) Brasil + inglês desde o início; (c) Brasil agora, inglês avaliado depois do lançamento | **(c)** | O inglês aumenta o teto de receita, mas reabre o parecer (FTC/FDA, GDPR) e dobra textos e testes; o diferencial "pt-BR nativo" vale primeiro aqui. | P6 |
| Q3 | 🔴 | Princípio de dados: offline, sem conta e **nenhum dado identificável sai do aparelho** sem consentimento específico? E o MVP terá algum analytics? | (a) princípio sim + MVP **sem nenhum** SDK ou analytics; (b) princípio sim + analytics opt-in sem ID; (c) conta, nuvem e analytics comuns | **(a)** | É o diferencial nº 1 ("nenhum dado coletado"), mantém o risco de LGPD baixo (cenário A do parecer) e descarta anúncios; o que faltar de métrica sai da F2 e dos consoles das lojas. | P2 + P5 + PO |
| Q4 | 🔴 | Posicionamento: "listas simples para quem se distrai fácil" como rótulo principal, com TDAH só na descrição longa (com o aviso)? | (a) sim; (b) "para mentes neurodivergentes"; (c) "app para TDAH" no nome ou título | **(a)** | Menor risco regulatório e de estigma, maior alcance; pesquisa e parecer recomendam o mesmo. O custo (menos busca por "TDAH") será medido na F2. | P1 |
| Q5 | 🔴 | Executar a pesquisa primária (F2: 6 a 8 sessões de 60 min com adultos brasileiros com TDAH, com teste do protótipo)? Você tem acesso a essas pessoas (inclusive você mesmo)? | (a) sim, o núcleo de 6 a 8 sessões; (b) só o opcional C (avaliações do Google Play, sem participantes); (c) não fazer | **(a)** | É a ação com mais valor por esforço: fecha 6 lacunas (modo foco, deslize, preço, posicionamento) e é o único lastro legal para "pensado com pessoas com TDAH". Exige termo de consentimento revisado por advogado(a) (Q17). | P8 |
| Q6 | 🔴 | Começar a construir o núcleo do MVP **em paralelo** à F2, ou esperar o resultado dela? | (a) em paralelo; (b) esperar a F2 | **(a) em paralelo** | O núcleo (PO-002, PO-003, PO-004, PO-007, PO-008) não depende da F2; só os itens condicionados (PO-019 a PO-021 e o preço) esperam por ela. | PO |
| Q7 | 🔴 | Framework visual: pedir agora a análise do `design-ops` (Expo + Tamagui, React Native Paper ou outro) e decidir com base nela? | (a) pedir a análise agora; (b) escolher já, sem análise | **(a)** | É o que bloqueia a criação do projeto (PO-002); a análise roda em paralelo a tudo o resto. | PO (pendência antiga) |
| Q8 | 🟠 | Aceita mudar D-006 e D-004 (PR-01 e PR-02): o deslize vira **atalho**, editar e apagar ganham um **caminho visível** (tocar no texto para editar), apagar tem **desfazer** e há uma dica no primeiro uso? | (a) aceitar PR-01 e PR-02; (b) só o desfazer, mantendo o deslize como única via; (c) manter como está | **(a)** | É o único item de impacto **alto**: hoje um gesto escondido apaga sem volta, o que contraria a pesquisa e o COGA; o esforço é baixo a médio. | P9 + UX1 |
| Q9 | 🟠 | O desfazer vale para quais ações? | (a) só apagar item; (b) apagar + ações em lote (limpar concluídos, recomeçar lista); (c) também concluir e editar | **(b)** | São as ações que fazem perder dados; concluir já se desfaz tocando de novo, e editar mantém o original se o texto ficar vazio. | UX2 |
| Q10 | 🟠 | Modelo de receita | (a) núcleo grátis + extras por compra única, **sem anúncios**, 1.0 grátis; (b) assinatura; (c) anúncios; (d) app pago na entrada; (e) grátis para sempre | **(a)**, com o preço definido na F2 e a cobrança só depois do portão de retenção | Responde à crítica nº 1 do mercado (paywall em função básica e renovação surpresa); anúncios distraem e são inviáveis com o princípio de dados; assinatura sem nuvem não se justifica (Apple 3.1.2). | P3 + P4 |
| Q11 | 🟠 | Aceita **testar** (protótipo e F2, tarefa T2) uma caixa de entrada só de escrita dentro do modo foco, como possível exceção a D-003 (PR-03)? | (a) testar, decidir depois da F2; (b) implementar já; (c) não testar, D-003 fica como está | **(a)** | O risco de perder a ideia é real, mas o modo foco tem valor; sem teste, mudar a regra seria chute. Se a F2 não acontecer, D-003 fica como está. | P9 + UX3 |
| Q12 | 🟠 | O Início deve mostrar quantos itens **faltam** em cada lista? | (a) pendentes no lugar de "X de Y concluídos"; (b) pendentes junto com "X de Y"; (c) manter como está | **(a)**, em tom neutro, sem vermelho | Hoje é preciso fazer uma conta de cabeça para saber o que falta; "X de Y" numa lista acumulada pode soar como cobrança. Esforço baixo, sem tocar no modo foco. | UX4 |
| Q13 | 🟠 | Aceita PR-04 (D-007): retorno visível ao concluir e seção "Concluídos" recolhível, com contagem? | (a) aceitar; (b) manter como está | **(a)** | Impacto médio e esforço baixo; hoje o item some sem retorno, e em listas longas os concluídos ocupam espaço. | P9 + PO |
| Q14 | 🟠 | Aceita PR-05 (D-008): cor e ícone padrão variam (os próximos ainda não usados)? | (a) aceitar; (b) manter Azul + Carrinho como padrão; (c) criar um ícone neutro (muda a lista dos 10 ícones) | **(a)** | Com o padrão fixo, quem não escolhe fica com todas as listas iguais, e isso anula o motivo da regra. | P9 + PO |
| Q15 | 🟠 | Lembretes, "compartilhar para o app" e widget entram no MVP? | (a) nenhum no MVP: compartilhar logo depois da F2, lembretes depois, widget depois do lançamento; (b) compartilhar no MVP; (c) os três no MVP | **(a)** | Os três têm evidência fraca no formato, custo médio a alto (widget no iOS exige o Mac) e risco de virar ruído; o núcleo bem feito vem antes. | UX5 |
| Q16 | 🟠 | Aprova o escopo do MVP 1.0 proposto no [backlog](backlog.md) (núcleo + desfazer + caminho visível + pendentes + concluídos + padrão variado + limpar/recomeçar + exportar + "Sobre" + loja)? | (a) aprovar; (b) aprovar com cortes (dizer quais); (c) reabrir | **(a)** | É o menor conjunto que entrega a proposta de valor ("nada se perde", "sem culpa") e os diferenciais 1, 3 e 4 sem servidor. | PO |
| Q17 | 🟡 | Revisão jurídica: quem faz e quando? (Termo de consentimento da F2; textos da loja; aviso "não é dispositivo médico"; política de privacidade.) | (a) contratar advogado(a) para revisões pontuais: termo antes da F2, textos antes do lançamento; (b) só antes do lançamento; (c) não fazer | **(a)** | O parecer marca esses textos como bloqueantes; sem o termo revisado, a F2 não começa. | PO (parecer §7) |
| Q18 | 🟡 | Nome e marca do app | (a) PO e `ux-writer` propõem 3 a 5 nomes sem "TDAH", com busca no INPI e nas lojas; você escolhe; (b) você já tem um nome | **(a)** | O nome não pode ter "TDAH" (expõe a condição de quem usa) e precisa se distinguir das cópias nas lojas. | PO (RM-08, RC-07) |

## Decisões ainda pendentes do usuário (depois de 2026-11-05)

| # | Pergunta | Quando | Depende de |
|---|---|---|---|
| ~~P-01~~ | ~~Qual framework visual usar (D-019)?~~ **Decidida em 2026-11-05: D-031.** | — | — |
| P-02 | Quem é o(a) advogado(a) e quando começa (D-029)? | 🔴 Bloqueia a primeira sessão da F2 (termo) | Contratação pelo usuário |
| P-03 | Qual nome escolher entre as opções (D-030)? | 🟡 Antes do lançamento | Proposta do PO e do `ux-writer` (PO-016) |
| P-04 | A caixa de entrada só de escrita vira exceção a D-003? | Depois da F2 | Resultado da tarefa T2 (D-023) |
| P-05 | Preço dos extras pagos | Depois da F2 e do portão de retenção | F2 + retenção D30 (D-022) |
| P-06 | PO-030 (primeiro uso sem listas), PO-028 (editar lista) e PO-029 (apagar lista) entram no MVP 1.0, com PO-004 e PO-013, num segundo plano de design (MVP-2)? **Recomendação do PO: sim, os três como Must** (ver backlog, "Lacunas de escopo"). | 🟠 Antes de o `lider-design` abrir o plano MVP-2 | — |
| P-07 | Estender D-021: **apagar lista** também tem desfazer (aviso de alguns segundos, sem diálogo de confirmação)? **Recomendação do PO: sim**, pela mesma regra "nunca há confirmação, sempre há desfazer" (D-020). | 🟠 Junto com P-06 | P-06 |
| ~~Ícones A/B~~ | ~~Caminho A ou B dos ícones (plano PO-007-012 §8.5)?~~ **Decidida em 2026-11-05: D-032 (caminho A).** | — | — |
| ~~Q-A~~ | ~~Limite de caracteres no nome da lista?~~ **Decidida em 2026-11-05: D-033.** | — | — |
| ~~Nome da caixa~~ | ~~Nome da caixa na variante de teste da F2?~~ **Decidida em 2026-11-05: D-034.** | — | — |
| P-09 | Decisões da F2 do [protocolo §11](../research/PO-018-f2/protocolo.md) (U1 a U12: moderação, incentivo, ferramentas, aparelho, contato, responsável, advogado(a) e links, autodeclaração A/B, IA na síntese, transcrição, prazo das gravações, criptografia). Os materiais já trazem a opção recomendada. | 🔴 U3, U5, U6 e U8 bloqueiam a triagem; os demais, a 1ª sessão | Protocolo F2-1b; P-02 |
| P-08 | Botão voltar do Android durante a edição de um item: salvar ou cancelar? **Recomendação do PO: salvar** (tudo é salvo na hora). Decisão de UX (UX-A); só vira pergunta se o `analista-ux` recomendar cancelar. | Durante a UX-A | UX-A |
