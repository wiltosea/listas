# PO-001 – Refinamento do produto: viabilidade comercial e foco em pessoas com TDAH

- **Tipo:** épico de descoberta
- **Prioridade:** Must · **Esforço:** G · **Status:** em análise
- **Pedido do usuário (2026-11-04):** "quero que seja feita uma análise completa da ideia do produto, refine-a de forma que o produto seja comercialmente interessante. Ele deve funcionar melhor para quem tem TDAH."

## História
Como **dono do produto**, quero **uma análise da ideia baseada em evidências (mercado, concorrentes, necessidades de pessoas com TDAH, monetização e riscos)**, para **definir um produto que pessoas com TDAH queiram usar todo dia e pelo qual uma parte delas aceite pagar**.

E, do ponto de vista do usuário final (hipótese a validar):
Como **pessoa com TDAH**, quero **um app de listas que eu consiga usar sem me perder nem desistir**, para **lembrar do que preciso fazer e conseguir terminar**.

## Contexto
- Estado atual da ideia: [visao.md](../visao.md). Regras já decididas: [decisoes.md](../decisoes.md) (D-001 a D-011).
- Protótipo: `prototipo/Main.dc.html` (Início, Dentro da lista, Nova lista).
- Ainda não existe código. Refinar agora evita retrabalho na implementação (PO-003).

## Critérios de aceite (do épico)
1. Existe um relatório de pesquisa em `docs/research/` que responde (ou declara explicitamente como não respondidas, com motivo) **todas** as perguntas da seção "Demanda para o pesquisador-design", com fontes citadas para cada afirmação factual.
2. O relatório separa claramente **evidência** (estudos, dados, fontes) de **opinião/relato de comunidade** e de **inferência** do pesquisador.
3. Há uma tabela comparativa de pelo menos **8 concorrentes** (pelo menos 4 voltados ou populares entre pessoas com TDAH), com preço, modelo de monetização, plataformas, disponibilidade em pt-BR, principais funcionalidades e principais críticas dos usuários.
4. Cada uma das regras atuais (seção "Avaliação inicial das regras atuais") recebe um parecer: **apoiada**, **contrariada** ou **sem evidência**, com justificativa.
5. Há uma lista de **riscos** (alegações de saúde, regras das lojas, LGPD/dados sensíveis, estigma, dependência de terceiros), cada um com mitigação sugerida.
6. Com base no relatório, o PO entrega: `visao.md` refinada (público, problema, proposta de valor, diferenciais, modelo de negócio, métricas de sucesso, o que **não** é), backlog do MVP repriorizado e roadmap atualizado.
7. O usuário revisa e **confirma ou rejeita** cada mudança nas regras já decididas; a decisão fica registrada em `decisoes.md`.

## Fora de escopo
- Implementação de código ou alteração do protótipo nesta etapa.
- Pesquisa com usuários reais (entrevistas, testes) só se o usuário aprovar; nesta etapa, pesquisa secundária (desk research) e, no máximo, um plano de pesquisa primária.
- Qualquer funcionalidade que configure diagnóstico, tratamento ou acompanhamento clínico de TDAH.

## Avaliação inicial das regras atuais × TDAH (hipóteses, não conclusões)
| Regra | Por que pode ajudar (hipótese) | Por que pode atrapalhar (hipótese) | O que validar |
|---|---|---|---|
| **Modo foco** (D-003) | Reduz estímulos e troca de contexto; uma coisa de cada vez pode diminuir a sobrecarga e a paralisia. | Tarefas de pessoas com TDAH são espalhadas; lembrar algo de outra lista no meio do uso exige sair, e a ideia pode se perder no caminho. Também pode gerar "fora da vista, fora da mente" para as listas não abertas. | Precisa de uma captura rápida para "qualquer lista"/caixa de entrada sem quebrar o foco? A tela Início deve mostrar algo das outras listas (contagem de pendentes)? |
| **Salvar na hora, sem confirmação** (D-004) | Elimina o medo de perder dados e o esforço de lembrar de salvar; zero fricção. | Apagar por impulso sem volta. | Precisamos de "desfazer" (ex.: aviso com "Desfazer" por alguns segundos) após apagar? |
| **Adição rápida com Enter** (D-005) | Captura antes que a ideia escape (memória de trabalho); permite despejar várias ideias em sequência ("brain dump"). | Listas crescem sem fim e viram fonte de ansiedade. | Captura por voz, widget ou atalho na tela inicial do celular aumentam o valor? Como lidar com listas longas? |
| **Deslize para editar/apagar** (D-006) | Linha limpa, menos botões, menos ruído visual. | Gesto escondido: difícil de descobrir; deslizes acidentais (impulsividade, mãos inquietas). | Taxa de descoberta do gesto; necessidade de dica no primeiro uso; risco de apagar sem querer (liga com "desfazer"). |
| **Seção "Concluídos"** (D-007) | Mostra progresso; ver o que já foi feito pode motivar. | Pode poluir a tela; ou, ao contrário, o feedback de conclusão pode ser fraco demais. | Recompensa ao concluir (animação, som, vibração) ajuda ou distrai? Concluídos devem ser recolhíveis? |
| **Cor e ícone por lista** (D-008) | Reconhecimento visual mais rápido que ler; pode reduzir esforço para encontrar a lista. | Escolher entre 5 cores e 10 ícones na criação é uma decisão extra (atrito/paralisia); 10 ícones podem não cobrir os usos. | A escolha deve ter padrão pré-selecionado? Mais ícones, ou menos? |
| **Entrar direto na lista criada** (D-009) | Do impulso à ação sem passo intermediário. | — | Baixo risco; manter salvo evidência contrária. |

Lacunas percebidas (hipóteses de funcionalidades, a validar na pesquisa, **não** decididas): lembretes/notificações; desfazer; captura rápida externa (widget, voz, compartilhar para o app); quebrar tarefa em passos menores; destaque de "a próxima coisa a fazer"; sensação de recompensa; modo escuro e redução de estímulos; sincronização/backup entre aparelhos.

## Encaminhamento
Ordem de acionamento:
1. **`lider-design`** – Coordenar a etapa de pesquisa da PO-001: acionar o `pesquisador-design` com a demanda abaixo (pesquisa secundária) e garantir que o relatório saia em `docs/research/` cumprindo os critérios 1 a 5. Nesta etapa não há trabalho de UX, textos ou UI; o líder decide se o `analista-ux` deve dar parecer sobre a tabela de regras.
2. **`seguranca-privacidade`** – Em paralelo ou logo após o relatório: parecer sobre riscos de posicionar o app "para TDAH" (alegações de saúde nas lojas Google Play e App Store, publicidade, LGPD e dados sensíveis de saúde, inclusive se o simples uso do app ou o marketing implicar tratamento de dado de saúde). Saída em `docs/seguranca/privacidade/`.
3. **`product-owner`** – Consolidar: visão refinada, backlog do MVP, roadmap, propostas de mudança de regra para o usuário confirmar.

Não se aplicam nesta etapa (explicitamente): `ux-writer`, `design-ops`, `designer-ui` (sem mudança de UI ainda); `tech-lead`, `dev-banco-dados`, `dev-react-native`, `qa-mobile`, `release-mobile` (sem código); pentests (sem sistema). O `tech-lead` será consultado depois da pesquisa só se surgirem funcionalidades com impacto técnico relevante (ex.: sincronização na nuvem, widgets, notificações).

## Demanda para o `pesquisador-design`

**Objetivo:** dar ao PO base de evidências para refinar o produto: comercialmente viável e realmente melhor para pessoas com TDAH. Pesquisa secundária (desk research). Mercado prioritário: **Brasil**, com referências globais. Entregar em `docs/research/` (sugestão: `PO-001-pesquisa-tdah-mercado.md`).

**Regras de qualidade:**
- Toda afirmação factual com fonte (link e data de acesso). Dados de mercado com ano.
- Separar e rotular: **Evidência científica** / **Dado de mercado** / **Relato de comunidade** / **Inferência do pesquisador**.
- Não tratar TDAH como grupo homogêneo (desatento, hiperativo-impulsivo, combinado; adultos × adolescentes; com/sem medicação).
- Indicar o grau de confiança de cada conclusão (alto/médio/baixo).

### Bloco A – Mercado e concorrentes
A1. Qual o tamanho aproximado do mercado de apps de produtividade/tarefas (global e Brasil) e da prevalência de TDAH em adultos no Brasil? Quantas pessoas seriam público potencial?
A2. Quais são os principais apps de listas/tarefas usados no Brasil (ex.: Google Tasks, Microsoft To Do, Todoist, TickTick, Any.do, Google Keep, Apple Lembretes)?
A3. Quais apps se posicionam explicitamente para TDAH/neurodivergentes (ex.: Tiimo, Structured, Goblin Tools, Routinery, Inflow, Llama Life, Focus Bear, Lunatask, Amazing Marvin, Sunsama; confirmar quais existem e estão ativos)? Algum em pt-BR ou focado no Brasil?
A4. Tabela comparativa (≥ 8 apps, ≥ 4 de TDAH): preço, modelo de monetização, plataformas, pt-BR sim/não, funcionalidades principais, nota nas lojas, **principais críticas** dos usuários (das avaliações nas lojas e comunidades).
A5. Que lacunas aparecem nas críticas que o nosso app poderia ocupar? Existe espaço para um app **simples** voltado a TDAH em pt-BR?

### Bloco B – TDAH, listas e tarefas
B1. O que a literatura científica diz sobre as dificuldades de adultos com TDAH com organização, memória de trabalho, iniciar tarefas, gestão do tempo ("cegueira temporal"), procrastinação e abandono de ferramentas?
B2. Quais estratégias e ferramentas externas têm evidência de ajudar (ex.: externalização da memória, lembretes, quebra de tarefas, pistas visuais, recompensas imediatas, *body doubling*, timers)? Qual a força da evidência?
B3. O que as comunidades (Reddit r/ADHD e r/adhdwomen, grupos e perfis brasileiros sobre TDAH, avaliações de apps) dizem sobre por que apps de tarefa **funcionam** ou são **abandonados**? Padrões recorrentes ("novidade que passa", excesso de configuração, culpa com tarefas atrasadas, notificações ignoradas, etc.).
B4. Para cada regra atual do produto (tabela "Avaliação inicial" acima: modo foco, salvar na hora, adição rápida, deslize, concluídos, cor/ícone, entrar direto), dar parecer **apoiada / contrariada / sem evidência**, com justificativa.
B5. Das lacunas listadas acima (lembretes, desfazer, captura externa via widget/voz/compartilhar, quebra em passos, "próxima coisa a fazer", recompensa, modo escuro/redução de estímulos, sincronização), quais têm mais evidência de valor para TDAH? Há algo importante que não listamos?
B6. Quais práticas de design devem ser **evitadas** para esse público (ex.: gamificação punitiva, sequências/streaks que geram culpa, contadores de atraso em vermelho, excesso de notificações)?
B7. Diretrizes de acessibilidade cognitiva aplicáveis (ex.: W3C COGA "Making Content Usable for People with Cognitive and Learning Disabilities").

### Bloco C – Monetização e preços
C1. Que modelos os concorrentes usam (grátis com anúncios, freemium, assinatura, compra única, *lifetime*) e quais preços praticam no Brasil (em R$) e fora?
C2. Há evidência ou relatos de que pessoas com TDAH rejeitam assinaturas (ex.: esquecer de cancelar, "imposto TDAH", compra por impulso seguida de arrependimento)? Isso abre espaço para compra única ou modelos mais "justos"?
C3. Anúncios são compatíveis com um produto para TDAH (distração)? Que alternativa de receita preserva o foco?
C4. Que funcionalidades os usuários aceitam pagar (ex.: sincronização, widgets, temas, lembretes avançados)? O que deve ser **sempre gratuito** para não trair a proposta?
C5. Ordem de grandeza de conversão grátis→pago e de retenção em apps de produtividade (benchmarks públicos, ex.: relatórios da RevenueCat, Sensor Tower, data.ai).

### Bloco D – Diferenciais possíveis
D1. Com base nos blocos A–C, quais 3 a 5 diferenciais seriam defensáveis para nós (difíceis de copiar ou mal atendidos hoje)? Ex. de hipóteses: simplicidade extrema; pt-BR nativo; funciona offline sem conta; sem culpa; preço justo.
D2. Qual o posicionamento mais seguro: "app para TDAH", "app pensado com/para mentes neurodivergentes" ou "app simples que funciona para quem se distrai fácil"? Prós e contras de cada um (alcance, estigma, regras das lojas, confiança).

### Bloco E – Riscos
E1. **Alegações de saúde:** o que as políticas da Google Play e da App Store dizem sobre apps que mencionam condições de saúde (TDAH)? Quando um app vira "app de saúde/médico" e o que isso exige? Há regras da ANVISA (software como dispositivo médico, RDC 657/2022) ou do CONAR/CDC sobre publicidade que diga "ajuda com TDAH"?
E2. **Dados sensíveis (LGPD):** se o app for posicionado para TDAH, os dados de uso podem ser considerados dado de saúde? Que cuidados isso implica (ex.: não perguntar diagnóstico, não coletar analytics identificável)? (O `seguranca-privacidade` dará o parecer final; aqui, levantar os pontos.)
E3. **Estigma e ética:** riscos de comunicação (infantilizar, prometer "cura", reforçar estereótipos). Como a comunidade reage a marcas que "surfam" no tema TDAH?
E4. **Riscos de mercado:** concorrência de apps gratuitos dos grandes (Google, Microsoft, Apple); risco de o diferencial ser só "simplicidade"; risco de o público abandonar o app como abandona os outros.

### Bloco F – Próximos passos de pesquisa
F1. Proponha métricas de sucesso do produto (retenção, ativação, conversão) com metas de referência baseadas nos benchmarks.
F2. Proponha um plano enxuto de pesquisa primária (ex.: 5 a 8 entrevistas com adultos com TDAH no Brasil, questionário em comunidades, teste do protótipo), para o usuário decidir se executa.

## Perguntas para o usuário
1. **Mercado:** só Brasil (pt-BR) no lançamento, ou já pensar em inglês/outros países?
2. **Público:** adultos apenas, ou também adolescentes/estudantes? (Menores de idade trazem exigências extras de LGPD e lojas.)
3. **Posicionamento:** você quer que o app diga abertamente "para TDAH" na loja e no marketing, ou prefere "feito pensando em quem tem TDAH" sem ser o rótulo principal? (Pode esperar a pesquisa.)
4. **Monetização:** há alguma preferência ou restrição (ex.: sem anúncios, sem assinatura, gratuito para sempre)?
5. **Sem conta/nuvem:** hoje tudo fica no aparelho. Sincronização e login estão abertos, ou "offline e sem conta" é um princípio?
6. **Pesquisa primária:** você tem acesso a pessoas com TDAH (inclusive você mesmo?) para entrevistas ou teste do protótipo?
7. **Framework visual** (independente desta história): Expo + Tamagui, React Native Paper ou outro?

## Documentos gerados
- Pesquisa: _pendente_ (`docs/research/`)
- Parecer de privacidade/riscos: _pendente_ (`docs/seguranca/privacidade/`)
- Visão refinada: _pendente_ (`docs/produto/visao.md`)

## Resultado do aceite
_Pendente._
