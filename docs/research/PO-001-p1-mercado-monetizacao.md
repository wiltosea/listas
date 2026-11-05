# PO-001 · P1 – Mercado, concorrentes e monetização

- **História:** [PO-001](../produto/historias/PO-001-refinamento-produto-tdah.md) · **Plano:** [PO-001 (lider-design)](../design/planos/PO-001-refinamento-produto-tdah.md), execução P1
- **Tipo:** benchmark + pesquisa secundária (desk research) · **Status:** concluída (rascunho de trabalho para a P3)
- **Data de referência e de acesso de todas as fontes:** 2026-11-04 (salvo indicação)
- **Escopo:** blocos A (A1–A5), C (C1–C5), E1 (só levantamento) e E4. Os blocos B, E2, E3 ficam com a P2; D e F com a P3.
- **Premissas (o usuário ainda não respondeu):** Brasil prioritário com referências globais; público adulto (18+); todos os modelos de monetização avaliados.

**Rótulos usados:** **[Ciência]** = evidência científica · **[Mercado]** = dado de mercado (lojas, relatórios, páginas oficiais) · **[Comunidade]** = relato de comunidade ou avaliação de usuário · **[Inferência]** = conclusão do pesquisador. Confiança: **alta / média / baixa**.

---

## 1. Resumo

O mercado de apps de tarefas é grande, mas lotado e com receita concentrada. Na categoria Produtividade, a mediana de conversão para pagante fica perto de 2% no freemium, e os apps grátis do Google, da Microsoft e da Apple já atendem bem a "lista simples". O público potencial no Brasil é relevante, com cerca de **4 a 10 milhões de adultos com TDAH** (estimativa por faixa). Mas nenhum concorrente encontrado reúne quatro coisas: **listas simples, pt-BR nativo, preço em real pensado para o Brasil e cuidado com o TDAH**. Os apps para TDAH são planejadores de agenda (Tiimo, Structured), programas caros em inglês (Inflow, Llama Life) ou ferramentas de IA (Goblin Tools). As críticas mais repetidas falam de **funções básicas atrás do paywall, renovação automática e cancelamento difíceis, e excesso de recursos**. Essas são as lacunas que um app simples, honesto no preço e em pt-BR pode ocupar. A ressalva: "ser simples", sozinho, não é diferencial que se defenda (ver E4).

## 2. Pergunta de pesquisa

- **O que queremos saber:** se e como um app de listas simples, em pt-BR e pensado para adultos com TDAH, pode ser comercialmente viável no Brasil: tamanho do público, quem compete, quanto cobram, o que os usuários criticam, que modelo de receita cabe e que riscos de mercado e de regras (lojas, ANVISA, publicidade) existem.
- **Decisões que isso apoia:** modelo de negócio e preço (visão refinada pelo PO), diferenciais e posicionamento (P3, bloco D), backlog do MVP e parecer do `seguranca-privacidade`.

## 3. Método

- **Pesquisa secundária** com busca na web e leitura das fontes primárias quando acessíveis: fichas da **App Store Brasil** (preço em R$, nota, idiomas, data da versão, avaliações visíveis), páginas oficiais de preço, relatórios de mercado (RevenueCat, MWM, Phiture, Adapty), textos de normas (CDC, políticas do Google Play e da App Store, RDC 657/2022 por fontes secundárias) e literatura científica sobre prevalência.
- **Por que assim:** a demanda pede pesquisa secundária e nada de contato com usuários nesta etapa. A App Store BR foi usada porque mostra os preços em R$ por plano. As páginas do Google Play não puderam ser lidas pela ferramenta de coleta (voltaram vazias). O ranking do Google Play Brasil veio do AppBrain.
- **Delegação ao Ollama:** **não foi feita.** Nesta execução não havia acesso a shell para rodar `scripts/ollama.sh`. Toda a extração e classificação foi feita manualmente, sempre a partir das fontes coletadas.

### Limitações (valem para o documento todo)
1. **Notas e avaliações:** as notas são da **App Store BR**, não do Google Play (que é o canal principal, Android primeiro). A ficha da App Store mostra só de 2 a 4 avaliações, muitas antigas (2017–2022). Por isso, as "críticas" da tabela são **amostra pequena e não representativa**. Elas foram completadas com fóruns e sites agregadores, de qualidade variável.
2. **Preços:** a App Store BR lista vários códigos de compra (planos antigos, promoções, testes A/B de preço), muitas vezes sem dizer o período. Registramos a faixa. Preços em US$ vêm das páginas oficiais quando acessíveis; quando não, de terceiros, com aviso.
3. **Tamanho de mercado:** os números são de relatórios pagos, com definições diferentes. Só usamos os resumos públicos, e a confiança é baixa.
4. **Datas:** a App Store mostra datas relativas ("há 5 dias") ou sem ano. Quando a data aparece como relativa, consideramos a versão publicada perto de 2026-11-04.

---

## 4. Materiais

Não se aplica (pesquisa secundária, sem instrumentos de campo). O plano de pesquisa primária é da P3 (F2).

---

## 5. Achados

### Bloco A – Mercado e concorrentes

#### A1. Tamanho do mercado e público potencial

| # | Achado | Rótulo | Fonte (acesso 2026-11-04) |
|---|---|---|---|
| A1.1 | Mercado global de **apps de to-do list** em 2025: as estimativas vão de **US$ 0,5 bi a US$ 1,25 bi**, com crescimento de 8% a 12,5% ao ano. 360iResearch: US$ 1,12 bi (2025) → US$ 1,79 bi (2030), 9,78% ao ano. Market Research Intellect: US$ 504 mi (2025). Market Reports World: US$ 846 mi (2025). | [Mercado] | [360iResearch](https://www.360iresearch.com/library/intelligence/to-do-list-apps); [Market Research Intellect](https://www.marketresearchintellect.com/product/to-do-list-apps-market/); [Market Reports World](https://www.marketreportsworld.com/market-reports/to-do-list-apps-market-14722351) |
| A1.2 | **Brasil:** não há número público confiável do mercado de apps de produtividade ou de tarefas em R$. O Statista tem uma projeção "Productivity – Brazil", mas atrás de paywall. **Pergunta não respondida em valor**: os relatórios do país são pagos. | [Mercado] | [Statista – Productivity Brazil](https://www.statista.com/outlook/amo/app/productivity/brazil/) |
| A1.3 | O Brasil foi o **3º país em downloads de apps em 2024** (Sensor Tower, State of Mobile 2025). | [Mercado] | [MacMagazine, 23/01/2025](https://macmagazine.com.br/post/2025/01/23/sensor-tower-brasil-foi-o-terceiro-pais-que-mais-baixou-apps-em-2024/) |
| A1.4 | Sistema operacional no Brasil: **Android em 72% a 79%** dos aparelhos, conforme fonte e data. Pesquisa Mobile Time/Opinion Box 2025: 72% Android, 27% iOS. StatCounter (tráfego web), jun/2026: 78,96% Android; ago/2026: 75,45% Android. | [Mercado] | [Hardware.com.br (Mobile Time/Opinion Box 2025)](https://www.hardware.com.br/noticias/samsung-domina-mercado-com-40-dos-smartphones-brasil/amp/); [StatCounter Brasil](https://gs.statcounter.com/os-market-share/mobile/brazil/2025) |
| A1.5 | Prevalência global de TDAH em adultos (metanálise, 40 estudos, 30 países, ajustada à população de 2020): **2,58% para TDAH persistente** (com início na infância) e **6,76% para TDAH sintomático** (sintomas na vida adulta). | [Ciência] | [Song et al., 2021, J Glob Health 11:04009](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7916320/) |
| A1.6 | Brasil: nas coortes de nascimento de Pelotas (RS), a prevalência de TDAH adulto foi **4,4% (coorte de 1982) e 4,5% (coorte de 1993)**. Outros estudos brasileiros vão de cerca de 2% (critérios DSM-5 completos) a cerca de 5%. | [Ciência] | [Cadernos de Saúde Pública, out/2023 (via DOAJ)](https://doaj.org/article/015fbc811c224b6cb3c28f721a50a39c); [Vitola, UFRGS 2019 (via busca)](https://repositorio.ufu.br/handle/123456789/21603) |
| A1.7 | População do Brasil: **203.080.756** (Censo 2022). Menores de 18 anos: ~24,6% (PNAD Contínua 2022, não o Censo). Isso dá **≈ 153 milhões de adultos**. | [Mercado] + [Inferência] no cálculo | [IBGE Educa – Censo 2022](https://educa.ibge.gov.br/professores/educa-noticias/22323-resultados-do-censo-2022.html); proporção de menores citada em [Poder360](https://poder360.com.br/brasil/saiba-se-a-sua-cidade-tem-mais-jovens-adultos-ou-idosos) |
| A1.8 | Só **17,6%** dos usuários brasileiros de smartphone dizem já ter pago por um app (Panorama Mobile Time/Opinion Box; a data da coleta não aparece na fonte encontrada). | [Mercado] | [Mobile Time](https://www.mobiletime.com.br/?p=213268) |

**Estimativa do público potencial no Brasil** [Inferência, confiança **média** para a ordem de grandeza e **baixa** para o número exato]:

| Base de prevalência | Adultos com TDAH (≈153 mi × %) | Desses, com Android (72–79%) |
|---|---|---|
| 2,58% (persistente, global) | ≈ 3,9 milhões | ≈ 2,8 a 3,1 milhões |
| 4,4% (Pelotas) | ≈ 6,7 milhões | ≈ 4,8 a 5,3 milhões |
| 6,76% (sintomático, global) | ≈ 10,3 milhões | ≈ 7,4 a 8,2 milhões |

Observações: (a) isso é **população**, não mercado endereçável. Faltam acesso a smartphone, interesse em apps de lista e disposição a pagar, e não há dado público para esses filtros. (b) A prevalência não depende de diagnóstico formal. Parte do público é **autoidentificada ou não diagnosticada**, o que favorece um posicionamento sem pedir diagnóstico (alinhado com E2, da P2). (c) O público secundário ("quem se distrai fácil") é muito maior, mas não tem número.

#### A2. Apps de listas e tarefas mais usados no Brasil

| Achado | Rótulo | Fonte |
|---|---|---|
| No ranking **Top grátis de Produtividade do Google Play Brasil** de 2026-11-04 (posições 1–100), o topo é dominado por **assistentes de IA** (ChatGPT, Meta AI, Claude, Gemini, Grok) e **leitores de PDF**. De notas e listas aparecem: EasyNotes (44), Notion (65), **Google Keep (67)**, vários "Notepad" genéricos (69, 86, 88, 93, 98) e **Todoery: To Do List & Planner (89)**. **Google Tarefas, Microsoft To Do, Todoist, TickTick e Any.do não estão entre os 100 primeiros.** | [Mercado] | [AppBrain – Top free Productivity BR (2026-11-04)](https://www.appbrain.com/stats/google-play-rankings/top_free/productivity/br) |
| Ranking de downloads não é o mesmo que base instalada. Google Keep, Google Tarefas e Apple Lembretes vêm pré-instalados ou integrados ao ecossistema, e por isso a base de usuários tende a ser maior que a posição no ranking sugere. **Não há dado público de usuários ativos por app no Brasil** (os dados de Sensor Tower/data.ai são pagos). | [Inferência] (confiança média) | — |
| Similarweb (mai/2026): Google Tasks aparece **em queda** dentro do top 100 de Produtividade; Trello e Loop Habit Tracker entraram no top 100. | [Mercado] | [Similarweb – trending Productivity BR](https://www.similarweb.com/top-apps/google/brazil/productivity/trending/) |
| Na App Store BR (nº de avaliações, 2026-11-04): Microsoft To Do ≈ 35 mil; Todoist ≈ 22 mil; Google Tarefas ≈ 21 mil; Structured ≈ 16 mil; TickTick ≈ 10 mil; Google Keep ≈ 6,8 mil; Any.do ≈ 5,7 mil; Tiimo ≈ 5,2 mil. É um indicador indireto da base no iPhone, não de participação de mercado. | [Mercado] | Fichas da App Store BR (links na tabela A4) |

**Conclusão A2** [Inferência, confiança **média**]: no Brasil, a "lista simples" é atendida sobretudo por **apps grátis de plataforma** (Google Keep, Google Tarefas, Apple Lembretes, Microsoft To Do) e por blocos de notas genéricos. Os apps pagos de tarefas (Todoist, TickTick, Any.do) têm presença bem menor nos rankings de download.

#### A3. Apps posicionados para TDAH ou neurodivergentes: existem e estão ativos em 2026?

| App | Existe e está ativo em 2026? | Posicionamento | pt-BR? | Foco no Brasil? |
|---|---|---|---|---|
| **Tiimo** | Sim. Versão 3.70.1 em 21/out ([App Store BR](https://apps.apple.com/br/app/id1480220328)) | Planejador visual. A busca cita a ficha BR como "desenvolvido especialmente para o TDAH" ([busca](https://apps.apple.com/br/app/tiimo-planejamento-foco/id1480220328)); terceiros relatam mudança para "todos os neurotipos" ([Neurolaunch](https://neurolaunch.com/tiimo-app-adhd/)) | Sim | Não (Dinamarca) |
| **Structured** | Sim. 4.6.7 em 28/out ([App Store BR](https://apps.apple.com/br/app/id1499198946)) | Planejador diário genérico; aparece em listas de "apps para TDAH" e como alternativa ao Tiimo ([Saner.ai](https://blog.saner.ai/best-tiimo-alternatives/)) | Sim | Não (Alemanha) |
| **Goblin Tools** | Sim. App 2.1.1 em 23/ago; site grátis ([App Store BR](https://apps.apple.com/br/app/id6449003064)) | Ferramentas para neurodivergentes (TDAH, autismo) ([UC Libraries](https://guides.libraries.uc.edu/ai-education/mt)) | Não confirmado na ficha | Não |
| **Routinery** | Sim. 3.30.6, "há 5 h" ([App Store BR](https://apps.apple.com/br/app/id1450486923)) | Rotinas com timer; citado como "Best ADHD App" pela Forbes Health 2025 (via busca, não verificado na fonte) | Sim | Não (Coreia do Sul) |
| **Inflow** | Sim. 3.3.8 em 25/ago ([App Store BR](https://apps.apple.com/br/app/id1528183849)). **Comprado pela Cerebral (telessaúde dos EUA) em 24/03/2026** ([MobiHealthNews](https://www.mobihealthnews.com/news/cerebral-acquires-adhd-app-inflow-expand-mental-health-platform); [HIT Consultant](https://hitconsultant.net/2026/03/24/cerebral-acquires-inflow-adhd-digital-therapeutic-cbt-app/)) | Programa de TCC (terapia cognitivo-comportamental) para TDAH, com coaching | **Não** | Não |
| **Llama Life** | Sim. 2.31.151 em 9/out ([App Store BR](https://apps.apple.com/br/app/id6454469750)) | "ADHD Organizer", uma tarefa por vez com timer | **Não** (só inglês) | Não (Austrália) |
| **Lunatask** | Sim. Página de preços ativa ([lunatask.app](https://lunatask.app/pricing)) | Tem página "Lunatask for ADHD"; tom de "privacidade" | Não verificado | Não |
| **Amazing Marvin** | Sim ([amazingmarvin.com](https://amazingmarvin.com/pricing/)) | "Para quem pensa diferente"; não cita TDAH na página de preços | Não verificado | Não |
| **Focus Bear** | Sim. Versões Mac/Windows recentes ([focusbear.io](https://www.focusbear.io/pricing)) | Bloqueio de distrações e rotinas; TDAH indireto (blog, quiz AuDHD) | Não verificado | Não (Austrália) |
| **Sunsama** | Sim ([sunsama.com](https://www.sunsama.com/pricing)) | Planejador diário para profissionais; **não cita TDAH** | Não verificado | Não |

**App em pt-BR ou focado no Brasil?** [Mercado + Inferência, confiança **média**]: **não encontramos app comercial brasileiro ativo e voltado ao TDAH** nas lojas. Há projetos acadêmicos (TCCs e protótipos: "Your Space" UFG 2024, "Focus Me" PUC Goiás, um app Android gratuito em TCC da Feevale) e o app "Focus" do ProDAH/UFRGS, de uso clínico. Nenhum teve publicação nas lojas ou atividade em 2026 confirmadas ([UFG](https://repositorio.bc.ufg.br//handle/ri/29909); [HCPA/UFRGS](https://seer.ufrgs.br/index.php/hcpa/article/view/106155); [PUC Goiás](https://repositorio.pucgoias.edu.br/jspui/bitstream/123456789/7058/1/TCC%20-%20Douglas%20Soares%20de%20Souza%20Ferreira.pdf)). Entre os estrangeiros, **Tiimo, Structured e Routinery** estão traduzidos para o português. Limitação: a busca nas lojas foi indireta. Uma busca direta no Google Play por "TDAH" fica para a P3 ou para o dono do produto.

#### A4. Tabela comparativa (17 apps; 10 voltados ou populares entre pessoas com TDAH)

Notas e preços em R$: **App Store Brasil, acesso 2026-11-04**. US$: página oficial, salvo "(3º)" = fonte de terceiros. "Crítica" = principal crítica encontrada, com fonte e ano.

**Apps gerais (A2)**

| App | Modelo | Preço R$ (App Store BR) | Preço US$ | Plataformas | pt-BR | Funções principais | Nota (App Store BR, 2026-11-04) | Principais críticas (fonte) |
|---|---|---|---|---|---|---|---|---|
| **Google Keep** ([ficha](https://apps.apple.com/br/app/id1029207872)) | Grátis, sem anúncios | — | — | Android, iOS, web | Sim | Notas e listas, lembrete por hora ou local, áudio com transcrição, cores e marcadores | 4,8 (≈6,8 mil) | Falta de pastas e de bloqueio de notas (avaliações BR 2019–2020). [Comunidade], amostra antiga |
| **Google Tarefas** ([ficha](https://apps.apple.com/br/app/id1353634006)) | Grátis | — | — | Android, iOS, web (Gmail/Agenda) | Sim | Listas, subtarefas, datas, lembretes, integração com Gmail e Agenda | 4,9 (≈21 mil) | "Não tem sequer uma opção de pesquisar as tarefas" (2024); app fechando ao abrir (2022). [Comunidade] |
| **Apple Lembretes** | Grátis, pré-instalado no iOS | — | — | Só ecossistema Apple | Sim | No iOS 26: controle "Novo lembrete" na Central de Controle, tela bloqueada e botão de Ação; "Auto-categorizar" listas com IA; no 26.2, alarme "Urgente" | n/a (app do sistema) | Não levantadas (fora do Android). Fontes: [9to5Mac, 28/10/2025](https://9to5mac.com/2025/10/28/ios-26-gives-apples-reminders-app-a-new-faster-way-to-add-tasks/), [9to5Mac, 13/10/2025](https://9to5mac.com/2025/10/13/heres-everything-new-in-reminders-with-ios-26/), [MacRumors](https://www.macrumors.com/guide/ios-26-2-features/) [Mercado] |
| **Microsoft To Do** ([ficha](https://apps.apple.com/br/app/id1212616790)) | Grátis | — | — | Android, iOS, Windows, web | Sim | "Meu Dia", listas com cor, lembretes, recorrência, passos (subtarefas), anexos, Outlook | 4,9 (≈35 mil) | Sincronização falha (2017); "não chega nem perto do Wunderlist" (2020); em 2025, fórum oficial com reclamações de funções perdidas e percepção de abandono ([Tech Community, fev/2025](https://techcommunity.microsoft.com/discussions/to-do/lack-of-functionalities-for-the-new-to-do-app/4375558); [mai/2025](https://techcommunity.microsoft.com/discussions/to-do/to-do-sucks/4413728)). [Comunidade] |
| **Todoist** ([ficha](https://apps.apple.com/br/app/todoist-lista-de-tarefas/id572688855)) | Freemium + assinatura | Pro: R$ 24,90/mês · R$ 199,90/ano | US$ 7/mês ou US$ 60/ano ([oficial](https://www.todoist.com/pricing)); subiu em 10/12/2025, antes US$ 5 e US$ 48 ([Todoist](https://www.todoist.com/help/articles/todoist-pro-pricing-update-in-2025-bxBvHZuJZ)) | Android, iOS, web, desktop, relógios | Sim | Adição rápida com linguagem natural, captura por voz ("Ramble"), lista/quadro/calendário, recorrência, rótulos. Grátis: 5 projetos, sem layout de calendário | 4,9 (≈22 mil) | Aumento de preço sem função nova de destaque ([Hackceleration, 2026](https://hackceleration.com/labs/review/todoist), opinião); pedido para riscar concluídos em vez de sumir (avaliação BR, 2022). [Comunidade] |
| **TickTick** ([ficha](https://apps.apple.com/br/app/id626144601)) | Freemium + assinatura | Premium: R$ 14,90/mês · R$ 137,90/ano | US$ 49,99/ano ([oficial](https://ticktick.com/about/upgrade)) | Android, iOS, web, desktop | Sim | Lembretes, recorrência, calendário, matriz de Eisenhower, Pomodoro, hábitos, IA, voz. Grátis: 9 listas, 2 lembretes por tarefa | 4,9 (≈10 mil) | Excesso de funções pode sobrecarregar; sequências (*streaks*) de hábitos quebradas levam a abandonar o app ([Fabric, comparativo](https://developers.fabric.so/comparison/best-adhd-planner), opinião). Nenhuma crítica visível na ficha BR. [Comunidade], confiança baixa |
| **Any.do** ([ficha](https://apps.apple.com/br/app/id497328576)) | Freemium + assinatura | Premium: R$ 21,90–22,90/mês · R$ 134,90–229,90/ano; muitas "ofertas" de 40–50% (R$ 9,50–87,90) | a partir de US$ 4,99/mês no plano anual (3º) | Android, iOS, web, desktop | Sim | Tarefas, calendário, planejador diário, lembretes por local, WhatsApp, widgets, voz | 4,7 (≈5,7 mil) | Paywall agressivo (recorrência, lembrete por local e rótulos são pagos); desconfiança de cobrança e renovação, atrito para reembolso ([Software Advice](https://www.softwareadvice.com/productivity/any-do-profile/); [Capterra p.2](https://www.capterra.com/p/173614/Any-do/reviews/?page=2); [checkthat.ai](https://checkthat.ai/brands/any-do/pricing)). [Comunidade] |

**Apps voltados ou populares entre pessoas com TDAH (A3)**

| App | Modelo | Preço R$ (App Store BR) | Preço US$ | Plataformas | pt-BR | Funções principais | Nota (App Store BR, 2026-11-04) | Principais críticas (fonte) |
|---|---|---|---|---|---|---|---|---|
| **Tiimo** ([ficha](https://apps.apple.com/br/app/id1480220328)) | Freemium + assinatura, sem anúncios | 10 códigos entre R$ 15,00 e R$ 120,90 (período não identificado); teste de 7 dias só no anual | US$ 6–12/mês ou ~US$ 48–80/ano; **conflitante entre terceiros** ([Lifestack](https://lifestack.ai/blog/tiimo-pricing); [Neurolaunch](https://neurolaunch.com/tiimo-review/)) | iOS, Android, web | Sim | Agenda visual, timer de foco, IA "Co-Planner", widgets, perfis familiares. Pro: sincronização entre aparelhos e calendário, IA ilimitada ([Tiimo, atualizado 18/03/2025](https://www.tiimoapp.com/blog/why-tiimo-went-freemium)) | 4,8 (≈5,2 mil) | "Ele simplesmente não faz o que você pede" (IA, avaliação BR 16/09/2025); rotinas pouco flexíveis (2021); preço confuso entre fontes (3º). [Comunidade] |
| **Structured** ([ficha](https://apps.apple.com/br/app/id1499198946)) | Freemium + assinatura **ou vitalício** | R$ 14,90/mês · R$ 39,99–49,99/ano · **R$ 149,90 vitalício** | US$ 6,99/mês, US$ 29,99/ano, US$ 99,99 vitalício (3º; era US$ 29,99 em 2024) | iOS, Android, Mac, web | Sim | Linha do tempo (agenda + tarefas), caixa de entrada para ideias, subtarefas, Pomodoro, widgets, cores e ícones. Pro: recorrência, calendários, IA, replanejar atrasadas | 4,9 (≈16 mil) | **Tarefas recorrentes só no Pro** é a crítica mais forte ([Habitbox, 2026](https://habitbox.app/blog/structured-app-review)); recursos ausentes no Android; falta visão semanal (2021); travamento no Mac (2023). [Comunidade] |
| **Goblin Tools** ([ficha](https://apps.apple.com/br/app/id6449003064)) | **App pago** + assinatura Pro; site grátis | App R$ 6,90; Pro R$ 24,90/mês · R$ 249,90/ano | US$ 1,99–2,99 o app (3º) | iOS, Android, web | Não confirmado | "Magic ToDo" (quebra tarefas em passos com IA), estimador de tempo, compilador de "brain dump", reescrita de tom | 4,7 (28 avaliações) | Sem críticas visíveis; amostra pequena. A loja alerta para **cópias não oficiais** com nome parecido. [Mercado] |
| **Routinery** ([ficha](https://apps.apple.com/br/app/id1450486923)) | Freemium **com anúncios** + assinatura | R$ 4,90/semana · R$ 16,50–18,90/mês · R$ 117,90–137,90/ano | US$ 3,99–5/mês; US$ 36/ano (3º) | iOS, Android, Apple Watch | Sim | Rotinas em passos com timer e voz, lembretes, widget, Pomodoro, servidor MCP para IA | 4,8 (551) | Ícones extras só no pago (2023); antes faltava português (2022, já corrigido). Tem aviso: "não é dispositivo médico" (via busca). [Comunidade] |
| **Inflow** ([ficha](https://apps.apple.com/br/app/id1528183849)) | Assinatura (com ou sem coaching) | **R$ 124,90–259,90/mês · R$ 489,90–1.099,90/ano** | ~US$ 22,49–47,99/mês; US$ 95,99–199,99/ano (3º) | iOS, Android | **Não** | Módulos de TCC para TDAH, IA "Quinn", coworking ao vivo (*body doubling*), comunidade | 4,0 (19) | "Mais de mil reais" por ano, "absurdo" (2023); teste exige assinar e não há como cancelar no app (2024); exige inglês (2025); no Trustpilot (2026), queixas de renovação anual e reembolso ([Trustpilot](https://fr.trustpilot.com/review/getinflow.io)). [Comunidade] |
| **Llama Life** ([ficha](https://apps.apple.com/br/app/id6454469750)) | Assinatura (teste de 7 dias) | R$ 19,90–29,90/mês · R$ 149,90/6 meses · R$ 199,90/ano | não confirmado (3º diverge) | iPhone (ficha BR), web | **Não** | Uma tarefa por vez com timer, hora estimada de término, confete ao concluir, lista "Agora não", modo escuro, integração com Todoist | 5,0 (2) | Sem críticas visíveis; base BR mínima. [Mercado] |
| **Lunatask** ([preços](https://lunatask.app/pricing)) | Freemium + assinatura **ou vitalício** | não verificado | US$ 8/mês; US$ 6/mês no anual; **US$ 300 vitalício** (fora das lojas móveis) | Windows, macOS, Linux, iOS, Android | Não verificado | Priorização automática, limite de tarefas em andamento, hábitos, humor, diário, notas; foco em privacidade | não coletada | Não levantadas nesta execução |
| **Amazing Marvin** ([preços](https://amazingmarvin.com/pricing/)) | Só assinatura (teste de 14 dias sem cartão); "pague o que puder" a pedido | não verificado | US$ 8/mês ou US$ 96/ano | Web, Mac, Windows, iOS, Android | Não verificado | Altamente configurável ("Focus Features", "Analysis Paralysis") | não coletada | Não levantadas nesta execução |
| **Focus Bear** ([preços](https://www.focusbear.io/pricing)) | Freemium + assinatura; desconto por dificuldade financeira ou deficiência | não verificado | Pro US$ 9,99/mês (teste de 7 dias) | Mac, Windows, Android, iOS | Não verificado | Bloqueio de apps e sites, rotinas, pausas, lista de tarefas | não coletada | Não levantadas nesta execução |
| **Sunsama** ([preços](https://www.sunsama.com/pricing)) | Só assinatura (teste de 14 dias) | não verificado | US$ 22/mês ou US$ 17/mês no anual | iOS, Android, macOS, Windows, Linux | Não verificado | Planejamento diário guiado, integrações (Todoist, Asana, Gmail…) | não coletada | Não levantadas. Preço de ferramenta profissional; **não é concorrente direto** de um app de listas simples [Inferência] |

**Leitura da tabela** [Inferência, confiança **média**]:
1. **Faixa de preço no Brasil:** os apps gerais cobram cerca de **R$ 14,90 a R$ 25/mês** ou **R$ 135 a R$ 200/ano**. Os de TDAH vão de **R$ 15/mês (Structured, Tiimo)** até **R$ 125–260/mês (Inflow)**. O **vitalício** existe em Structured (R$ 149,90) e Lunatask (US$ 300).
2. **Nenhum app para TDAH tem como núcleo "listas simples".** São planejadores de agenda ou linha do tempo (Tiimo, Structured), rotinas (Routinery), programa de TCC (Inflow), timer de tarefa única (Llama Life) ou IA (Goblin Tools).
3. **pt-BR:** dos apps de TDAH, só Tiimo, Structured e Routinery estão traduzidos. Nenhum é brasileiro nem usa linguagem local.

#### A5. Lacunas e espaço para um app simples para TDAH em pt-BR

| Lacuna observada | Evidência (rótulo) | Oportunidade para nós [Inferência] | Confiança |
|---|---|---|---|
| **Funções básicas atrás do paywall** (recorrência no Structured e no Any.do, ícones no Routinery, listas e lembretes limitados no TickTick e no Todoist) | [Comunidade] Habitbox 2026, Software Advice, avaliação BR do Routinery 2023; [Mercado] páginas de preço | Deixar o núcleo **inteiro grátis** e cobrar só por extras claros (ver C4) | Média |
| **Renovação e cancelamento difíceis**, medo de cobrança (Inflow, Any.do) | [Comunidade] avaliações BR do Inflow 2023–2024, Trustpilot 2026; agregadores do Any.do | Preço transparente, opção de **compra única ou vitalícia**, aviso antes de renovar | Média |
| **Excesso de recursos e configuração** (TickTick, Notion, Marvin) | [Comunidade] relatos de Reddit e blogs (ver P2/B3 para padrões de abandono) | Simplicidade como princípio: poucas telas, sem configuração obrigatória | Média (alinhar com a P2) |
| **Apps de TDAH caros, em inglês ou só no iPhone** (Inflow, Llama Life) | [Mercado] fichas App Store BR | **pt-BR nativo, Android primeiro e preço em real** | Alta (fato), média (que isso gere demanda) |
| **Nenhum app brasileiro ativo** focado em TDAH | [Mercado] busca, só projetos acadêmicos | Espaço de "primeiro local", sem barreira de idioma | Média (busca nas lojas foi indireta) |
| **IA que não entrega** (Tiimo 2025) e **IA paga** em todos os grandes | [Comunidade] 1 avaliação; [Mercado] paywalls | Não depender de IA no MVP; ser previsível e funcionar offline | Baixa |

**Existe espaço para um app simples para TDAH em pt-BR?** [Inferência, confiança **média**]. **Sim, como nicho**, com três condições: (1) a simplicidade precisa vir junto de algo que os grátis não fazem bem para esse público, como captura rápida, ausência de culpa, "próxima coisa a fazer" ou desfazer (a P2 diz quais têm evidência); (2) preço justo e transparente; (3) aceitar que o teto de receita da categoria é baixo (C5). Sem diferenciais além de "simples", o risco de ser trocado pelo Google Keep ou pelo Lembretes é alto (E4).

---

### Bloco C – Monetização e preços

#### C1. Modelos e preços praticados

| Modelo | Quem usa (exemplos) | Preço BR / US$ | Rótulo |
|---|---|---|---|
| Grátis sem anúncios (subsidiado pelo ecossistema) | Google Keep, Google Tarefas, Microsoft To Do, Apple Lembretes | R$ 0 | [Mercado] |
| Freemium + assinatura | Todoist, TickTick, Any.do, Tiimo, Structured, Lunatask, Focus Bear | R$ 14,90–24,90/mês; R$ 39,99–229,90/ano | [Mercado] |
| Freemium **com anúncios** + assinatura que remove anúncios | Routinery | R$ 4,90/semana a R$ 137,90/ano | [Mercado] |
| Só assinatura com teste | Inflow, Llama Life, Amazing Marvin, Sunsama | R$ 19,90–259,90/mês; US$ 8–22/mês | [Mercado] |
| **Compra única / vitalício** | Structured (R$ 149,90), Lunatask (US$ 300, fora das lojas), Goblin Tools (app R$ 6,90 + Pro opcional) | — | [Mercado] |
| Preço social ("pague o que puder", desconto por dificuldade ou deficiência, desconto de estudante) | Amazing Marvin, Focus Bear | 50% para estudantes | [Mercado] |

Contexto de lojas e Brasil:
- **Taxa das lojas:** o Google cobra **15% sobre assinaturas** desde o primeiro dia (2021) e 15% sobre o primeiro US$ 1 milhão de receita anual por desenvolvedor ([Mobile Time, 21/10/2021](https://www.mobiletime.com.br/noticias/21/10/2021/google-reduz-taxa-para-desenvolvedores-com-assinaturas/); [MacMagazine, 16/03/2021](https://macmagazine.com.br/post/2021/03/16/google-segue-apple-e-tambem-reduzira-sua-comissao-para-15-em-apps/)). [Mercado] Fonte de 2021: confirmar a regra vigente no Play Console antes de fechar o preço.
- **América Latina:** os preços são os mais baixos entre as regiões em todas as durações, abaixo do Oriente Médio e da África, e o **plano semanal** tem a maior fatia (29%) de todas as regiões ([RevenueCat SOSA 2026, Productivity](https://www.revenuecat.com/state-of-subscription-apps-2026-productivity)). [Mercado]
- Medianas globais (RevenueCat SOSA 2026, dados de 2025): mensal US$ 8–10, anual ≈ US$ 34,80; na América do Norte, US$ 9,99/mês e US$ 39,99/ano. O relatório tem inconsistências internas (mensal US$ 8 numa seção e US$ 10 em outra) ([RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/)). [Mercado]

#### C2. Pessoas com TDAH rejeitam assinaturas? Há espaço para compra única ou modelos "justos"?

| Achado | Rótulo | Fonte | Confiança |
|---|---|---|---|
| Amostra comunitária de 1.292 adultos: o grupo com TDAH relatou **mais compra por impulso** e decisões financeiras mais evitativas ou espontâneas, e poupava menos. Mas a associação **deixou de ser significativa** depois de controlar personalidade, depressão e dados demográficos. | [Ciência] | [Bangma et al., 2020, PLOS ONE](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7549773/) | Média |
| Universitários com TDAH (diagnóstico autorrelatado) mostram mais tendência à compra por impulso e menos capacidade de adiar recompensa. | [Ciência] | Clinical Psychology in Europe, DOI [10.32872/cpe.9339](https://doi.org/10.32872/cpe.9339) (via busca, não lido na íntegra) | Baixa a média |
| "**ADHD tax**" (custos extras do TDAH): esquecer de cancelar testes e assinaturas aparece como exemplo recorrente em r/ADHD e r/ADHD_Programmers e em associações como a ADDA. Faixa de custo citada sem fonte clara. | [Comunidade] | [ADD.org – ADHD tax](https://add.org/adhd-tax/); thread r/ADHD 2024 via espelho ([link](https://cal1.lr.ggtyler.dev/r/ADHD/comments/1e656lw/what_was_your_most_expensive_adhd_tax/ldqz2u1)) | Média (de que o tema existe); baixa (sobre o tamanho) |
| Queixas de renovação automática e reembolso em app de TDAH (Inflow). Segundo resumo da busca, a própria empresa respondeu que "muitas pessoas com TDAH têm dificuldade com renovações". | [Comunidade] | [Trustpilot – Inflow](https://fr.trustpilot.com/review/getinflow.io); avaliação BR 2024 na [App Store](https://apps.apple.com/br/app/id1528183849) | Média |
| Apps "sem assinatura" usam o tema do TDAH como argumento de marketing. | [Mercado] (marketing, não evidência) | [Kick-mint](https://kick-mint.pages.dev/blog/adhd-app-without-subscription); [DEV Community](https://dev.to/nucleusos/adhd-app-with-no-subscription-focus-and-organization-without-a-paywall-2fgk) | — |

**Conclusão C2** [Inferência, confiança **média-baixa**]:
- **Não há evidência científica direta** de que pessoas com TDAH rejeitem assinaturas. A evidência mostra **mais impulsividade de compra** (fraca quando controlada por outros fatores), e a comunidade relata **dificuldade com renovações e cancelamentos**. Isso sugere dois riscos: compra por impulso seguida de arrependimento e pedido de reembolso, e uma reputação ruim se a renovação "pegar de surpresa".
- **Isso abre espaço** para: (a) **compra única ou vitalícia** do pacote pago; (b) se houver assinatura, **lembrete antes de renovar e cancelamento fácil**, indo além do que a loja exige; (c) teste sem cobrança automática, ou desbloqueio por compra única. A disposição real a pagar precisa ser validada na pesquisa primária (F2).

#### C3. Anúncios combinam com um produto para TDAH? Que receita preserva o foco?

| Achado | Rótulo | Fonte |
|---|---|---|
| O Tiimo afirma que continua **sem anúncios** porque eles "conflitariam com um app feito para apoiar o foco". | [Mercado] (posição da empresa) | [Tiimo, atualizado 18/03/2025](https://www.tiimoapp.com/blog/why-tiimo-went-freemium) |
| O Routinery, popular entre pessoas com TDAH, **mostra anúncios no plano grátis**, e o Premium os remove. | [Mercado] | [App Store BR](https://apps.apple.com/br/app/id1450486923) |
| Nenhum dos apps gerais grandes de tarefas usa anúncios (Keep, Tarefas, To Do, Todoist, TickTick, Any.do). | [Mercado] | Fichas da tabela A4 |
| **Evidência científica sobre anúncios e distração em adultos com TDAH: não respondida nesta execução.** A literatura sobre atenção é da P2 (B1/B6). | — | — |

**Conclusão C3** [Inferência, confiança **média**]: anúncios contrariam a proposta de "modo foco" (D-003) e o padrão da categoria, que não usa anúncios. Também trazem SDKs de terceiros que coletam dados, o que aumenta o risco de LGPD se o app for posicionado para TDAH (E2, P2). **Recomendação:** sem anúncios. Alternativas que preservam o foco: freemium com desbloqueio por compra única, vitalício, assinatura opcional só para extras de custo contínuo (ex.: sincronização na nuvem) e, opcionalmente, "apoie o app" (gorjeta). Temas e ícones extras são vendáveis, mas o Routinery mostra que cobrar por ícones gera crítica.

#### C4. Pelo que os usuários aceitam pagar? O que deve ser sempre grátis?

**O que os concorrentes cobram** [Mercado, páginas oficiais e fichas]:

| Recurso pago | Onde |
|---|---|
| Sincronização e acesso em vários aparelhos | Tiimo Pro |
| Integração com calendário | Tiimo Pro, Structured Pro; layout de calendário no Todoist Pro; visões de calendário no TickTick Premium |
| Tarefas recorrentes | Structured Pro, Any.do Premium |
| Mais listas, projetos e lembretes | Todoist (5 → 300 projetos), TickTick (9 → 299 listas; 2 → 5 lembretes) |
| IA | Todoist (Task Assist), Tiimo (ilimitada), TickTick, Structured, Goblin Tools Pro |
| Temas, widgets avançados, estatísticas | TickTick Premium |
| Ícones e personalização | Routinery (criticado), Tiimo Pro ("personalização estendida") |
| Remover anúncios | Routinery |
| Coaching humano e conteúdo de TCC | Inflow (o mais caro) |

**Sinais de aceitação** [Mercado]: o Structured tem nota 4,9 com ≈16 mil avaliações na App Store BR, mesmo com paywall, e oferece vitalício. Na América do Norte, a conversão de teste para pago é maior em apps de "uso habitual", e a Produtividade é citada entre as categorias que convertem bem ([RevenueCat SOSA 2025](https://revenuecat.com/state-of-subscription-apps-2025)). **Que funções específicas os brasileiros com TDAH pagariam: não respondida**, porque não há dado público. Validar em pesquisa primária (F2).

**Sempre grátis** [Inferência, confiança **média**; base: as críticas de paywall em A5 e a proposta do produto]:
- Criar listas e itens **sem limite prático**, captura rápida, marcar e concluir, editar e apagar, **desfazer**.
- **Lembretes básicos**, se forem adotados, caso a P2 confirme o valor para TDAH.
- Acessibilidade (leitor de tela, tamanho de fonte), modo escuro e redução de estímulos, por serem acessibilidade e não luxo.
- **Exportar os próprios dados** (confiança e LGPD).
- Tudo o que hoje está nas regras D-003 a D-009.

**Candidatos a pago** [Inferência, a validar]: sincronização e backup na nuvem (tem custo contínuo e justifica assinatura nas regras da Apple 3.1.2(a), que citam "cloud support"), widgets e atalhos avançados, temas e pacotes de ícones extras, lembretes avançados (recorrência, por local), listas compartilhadas.

#### C5. Benchmarks de conversão e retenção

| Métrica | Valor | Escopo / ano | Fonte | Confiança |
|---|---|---|---|---|
| Download → pago (D35), **mediana global** | **2,0%** | Todas as categorias; dados de 2025; mais de 115 mil apps | [RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/) | Alta (para a amostra RevenueCat) |
| Download → pago (D35), **paywall rígido × freemium** | **10,7% × 2,1%** (quartil superior: >20% × >4,5%) | Idem | Idem | Alta |
| Receita por instalação D60, paywall rígido × freemium | US$ 3,09 × US$ 0,38 | Idem | Idem | Alta |
| Retenção em 1 ano, paywall rígido × freemium | "quase idêntica" (sem número na parte pública) | Idem | Idem | Média |
| Download → pago (D35), desenvolvedores com sede na **América Latina** | **1,5%** | Idem | Idem | Média |
| Teste → pago, **América Latina** (geografia do usuário) | **~20–23%** (América do Norte: 34,2%) | Idem | Idem | Média |
| Download → teste (D30), América Latina | 3,0–3,7% (mediana) | Idem | [RevenueCat SOSA 2026 – Productivity](https://www.revenuecat.com/state-of-subscription-apps-2026-productivity) | Média |
| **Produtividade:** testes iniciados no dia 0 | 78% (o menor entre as categorias); 22% começam depois | 2025 | Idem | Média |
| **Produtividade:** conversão para pago no dia 0 | 71,9% (geral: 50,6%) | 2025 | Idem | Média |
| **Produtividade:** receita de 1 ano por pagante (mediana) | **US$ 24,95** | 2025 | Idem | Média (página com contradições internas sobre o mix mensal/anual) |
| **Produtividade:** LTV de 1 ano por instalação (mediana) | US$ 1,10 | 2025, sobretudo App Store, mais de 16 mil apps | [Adapty – State of In-App Subscriptions 2026](https://adapty.io/state-of-in-app-subscriptions/) (via resumo de busca) | Baixa a média |
| **Teto de receita da categoria** | Mesmo o top 5% de produtividade e viagem fazia **menos de US$ 1.000/mês** depois de 1 ano | Relatório de 2024 | [MacRumors, 13/03/2024](https://www.macrumors.com/2024/03/13/most-subscription-apps-do-not-make-money/) | Média |
| Produtividade está entre as categorias **mais difíceis de entrar** | Qualitativo | Relatório de 2026 | [9to5Mac (via busca)](https://9to5mac.com/?p=1042212) | Média |
| **Retenção, Produtividade e Ferramentas** (mediana) | **D1 23,0% · D7 8,9% · D30 4,5%** | EUA, 3º tri de 2025 | [MWM](https://mwm.ai/glossary/retention) | Média |
| Retenção, Produtividade (aprox.) | D1 ~17% · D7 ~8% · D30 ~4% | Compilação (Statista, AppsFlyer, Adjust, Business of Apps), atualizada em mar/2026 | [Phiture](https://phiture.com/mobilegrowthstack/managing-retention-rate-benchmarks-and-expectations/) | Baixa a média |
| Retenção média entre categorias | D1 25–26% · D7 11–13% · D30 5–7% | 2025–2026, idem | Idem | Média |

**Ordem de grandeza ilustrativa** [Inferência, não é previsão]: a cada **100 mil downloads**, um freemium na mediana (2,1%) teria **~2.100 pagantes**. Com a mediana de Produtividade de US$ 24,95 por pagante no 1º ano, a receita bruta ficaria em **~US$ 52 mil** antes das taxas. No Brasil, a conversão tende a ser menor (1,5% como referência para a América Latina) e os preços também. Com D30 entre 4% e 5%, só **~4–5 mil** desses 100 mil usuários ainda estariam ativos depois de um mês. **A retenção é o gargalo**, e é o mesmo problema que o público com TDAH tem com os apps (P2/B3).

---

### Bloco E1 – Alegações de saúde: levantamento (o parecer final é do `seguranca-privacidade`)

| Fonte / regra | O que diz (resumo; citações curtas) | Relevância para nós | Rótulo |
|---|---|---|---|
| **Google Play – Health Content and Services** | Vale para apps com **recursos ou informações de saúde**, mesmo que não sejam "apps de saúde". **Todos** os desenvolvedores precisam preencher a **declaração de apps de saúde** no Play Console. Apps de saúde que não são dispositivo médico precisam de aviso na descrição: o app "not a medical device and does not diagnose, treat, cure, or prevent any medical condition", e devem lembrar o usuário de procurar um profissional de saúde. Apps regulados como dispositivo médico precisam provar a aprovação. Política de privacidade obrigatória, sem PDF e sem restrição geográfica. | Dizer "para TDAH" na ficha pode fazer o app ser tratado como app com recurso de saúde: declaração, aviso e política de privacidade | [Mercado] [Google Play Console Help](https://support.google.com/googleplay/android-developer/answer/16679511) |
| **App Store – 1.4.1 Medical Apps** | Apps médicos que possam dar dados imprecisos ou servir para **diagnosticar ou tratar** recebem análise mais rigorosa. Devem lembrar o usuário de consultar um médico. Se houver aprovação regulatória, é preciso enviar o link. | Não alegar diagnóstico nem tratamento evita o enquadramento | [Mercado] [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) |
| **App Store – 5.1.3 Health** | Dados de saúde são "especialmente sensíveis": é proibido usá-los para publicidade e mineração de dados; é proibido guardar informação pessoal de saúde no iCloud. | Afeta o design de backup e sync se algum dado for considerado de saúde (ligação com E2/P2) | [Mercado] Idem |
| **App Store – 5.1.1 (ii)** | Coleta de dados de uso exige consentimento, "mesmo que considerados anônimos". | Analytics precisa de consentimento | [Mercado] Idem |
| **App Store – 2.3 / 2.3.1** | Os metadados devem refletir a experiência real. Marketing enganoso pode levar à remoção do app e à exclusão da conta. | Cuidado com promessas na ficha ("melhora seu TDAH") | [Mercado] Idem |
| **App Store – 3.1.2** | A assinatura deve entregar "valor contínuo", durar pelo menos 7 dias e funcionar em todos os aparelhos do usuário. É preciso explicar com clareza o que se recebe antes de assinar. | Um app 100% local tem pouco "valor contínuo" para justificar assinatura; sincronização na nuvem justifica | [Mercado] Idem |
| **Google Play – assinaturas e testes grátis** | Proíbe falta de clareza sobre a duração do teste, a cobrança automática no fim e o modo de cancelar, e nomes enganosos como "Free Trial". | Alinhado com a recomendação de transparência (C2) | [Mercado] [Play Console Help 9900533](https://support.google.com/googleplay/android-developer/answer/9900533) (resumo de busca; confirmar o texto vigente) |
| **ANVISA – RDC 657/2022 (SaMD)** | Regula o software como dispositivo médico, inclusive apps. O **Art. 1º, §2º** exclui software "**para bem-estar**" (I) e os da lista de não regulados (II). O **Art. 2º, IX** define bem-estar como software para "encorajar e manter o bem-estar dos indivíduos". Publicada no DOU em 30/03/2022, vigente desde 01/07/2022. A ANVISA sinalizou revisão da norma para IA (audiência na Câmara, 05/08/2025). | Um app de listas sem finalidade de prevenir, diagnosticar ou tratar tende a ficar **fora** da RDC. O enquadramento muda se o app prometer tratar ou monitorar o TDAH | [Mercado] [Texto ANVISA (PDF)](https://antigo.anvisa.gov.br/documents/10181/5141677/RDC_657_2022_COMP.pdf/d2da154d-bd76-40ba-87ee-3d9baadb5dd3) (não abriu, 403; conteúdo conferido por fontes secundárias); [Trench Rossi](https://www.trenchrossi.com/en/legal-alerts/anvisa-regulates-software-as-a-medical-device-software-as-medical-samd/); [Perguntas e respostas ANVISA](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2022/software-como-dispositivo-medico-perguntas-e-respostas/perguntas-respostas-rdc-657-de-2022-v1-01-09-2022.pdf/@@download/file); [Câmara, 2025](https://www2.camara.leg.br/atividade-legislativa/comissoes/comissoes-permanentes/cssf/apresentacoes-em-eventos/eventos-2025/05-08-2025-audiencia-publica-regulacao-da-inteligencia-artificial-no-setor-saude-beneficios-e-riscos-1/apresentacao-anvisa/view) |
| **CDC (Lei 8.078/1990)** | **Art. 37:** "É proibida toda publicidade enganosa ou abusiva". O §1º proíbe informação "inteira ou parcialmente falsa", e o §3º também a omissão de "dado essencial". **Art. 38:** o ônus de provar a veracidade é de quem anuncia. Art. 49: direito de arrependimento em 7 dias (compra fora do estabelecimento). | "Ajuda com TDAH" precisaria ser comprovável; dizer menos é mais seguro | [Mercado] [Planalto – CDC compilado](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm) |
| **CONAR – CBAP** | Pede veracidade e **comprovação** das alegações (Art. 27, §1º, segundo fonte secundária). Tem anexos para medicamentos isentos de prescrição (Anexo I) e para profissionais e serviços de saúde (Anexo G). **Não encontramos anexo específico para apps de bem-estar.** O texto integral não pôde ser lido (PDF comprimido). | Mesma direção do CDC; é autorregulação, mas o CONAR pode pedir a retirada de anúncios | [Mercado] [Grancursos (resumo)](https://questoes.grancursosonline.com.br/questoes-de-concursos/comunicacao-social-codigo-brasileiro-de-autorregulamentacao-publicitaria-418254); [CBAP na íntegra (Conjur)](https://www.conjur.com.br/wp-content/uploads/2023/09/integra-codigo-autorregulamentacao.pdf), não verificado |
| **Prática dos concorrentes** | Inflow ("não é um dispositivo médico e não substitui orientação profissional") e Routinery ("não é dispositivo médico e não diagnostica nem trata TDAH") usam esse aviso. O Inflow, comprado por uma empresa de telessaúde, chama a si mesmo de "terapêutica digital" na imprensa. | Padrão de mercado: aviso explícito; o Inflow mostra o caminho "clínico", que está **fora do nosso escopo** | [Mercado] [App Store BR – Inflow](https://apps.apple.com/br/app/id1528183849); [busca Routinery](https://www.getinflow.io/post/best-alternatives-routinery-adhd) |

**Síntese E1** [Inferência, confiança **média**; parecer legal final é do `seguranca-privacidade`]: um app de listas **sem alegação de diagnóstico, tratamento ou melhora clínica** tende a ficar fora da RDC 657/2022 (exclusão de bem-estar) e fora do rigor de "app médico" das lojas. Mas citar TDAH na ficha **provavelmente** exige a declaração de saúde no Google Play, o aviso de "não é dispositivo médico" e a política de privacidade. Frases como "trata", "melhora seus sintomas" ou "clinicamente comprovado" teriam de ser comprovadas (CDC, Art. 38) e poderiam mudar o enquadramento.

---

### Bloco E4 – Riscos de mercado

| # | Risco | Evidência (rótulo) | Probabilidade / impacto [Inferência] | Mitigação sugerida [Inferência] |
|---|---|---|---|---|
| R1 | **Concorrência de apps grátis dos grandes** (Keep, Tarefas, To Do, Lembretes), pré-instalados e sem anúncios | [Mercado] Keep no top 100 BR; Lembretes ganhou captura rápida na tela bloqueada e no botão de Ação no iOS 26 (2025) | Alta / alto | Não competir em "lista grátis". Diferenciar no cuidado com TDAH validado pela P2 (captura, sem culpa, desfazer, próxima tarefa), em pt-BR com linguagem local e no núcleo grátis generoso |
| R2 | **O diferencial ser só "simplicidade"**, fácil de copiar e já entregue pelos grátis | [Inferência] Google Tarefas e Keep já são simples | Alta / alto | Somar 2 ou 3 diferenciais defensáveis (P3/D1): comunidade e marca local, confiança (offline, sem conta, sem anúncios, dados exportáveis), preço justo com vitalício |
| R3 | **O público abandonar o app** como abandona os outros | [Mercado] D30 de Produtividade em 4–5%; [Comunidade] padrões de abandono (detalhe na P2/B3) | Alta / alto | Métricas de retenção desde o MVP (F1); não depender de *streaks*; reentrada sem culpa depois de dias parado; pesquisa primária antes de investir em monetização |
| R4 | **Teto de receita baixo** na categoria e na região | [Mercado] top 5% de produtividade com menos de US$ 1 mil/mês após 1 ano (2024); América Latina com conversão de 1,5% e preços menores | Alta / médio-alto | Custos baixos (local-first, sem servidor no MVP); expectativa de receita realista; considerar inglês depois (pergunta 1 ao usuário) |
| R5 | **Apps de IA dominando a atenção** na categoria (o top grátis BR é de assistentes) e incorporando listas | [Mercado] AppBrain 2026-11-04; Lembretes com "auto-categorizar" por IA | Média / médio | Integração leve (ex.: receber texto compartilhado de outros apps) em vez de competir com IA; a decisão é técnica e de produto (`tech-lead`) |
| R6 | **Concorrente de TDAH entrar em pt-BR** com preço local (Tiimo e Structured já estão traduzidos) | [Mercado] Tiimo e Structured com português | Média / médio | Velocidade, foco em Android e Brasil, linguagem e comunidade locais |
| R7 | **Consolidação para o modelo clínico** (Cerebral comprou o Inflow em 2026), deslocando o público para soluções "de tratamento" | [Mercado] notícia de 24/03/2026 | Baixa a média / baixo | Ficar fora do clínico (escopo); posicionar como ferramenta do dia a dia, complementar |
| R8 | **Desgaste por cobrança**: reembolsos, avaliações ruins por renovação "surpresa" | [Comunidade] Inflow, Any.do | Média / médio | Compra única ou vitalícia; aviso antes de renovar; cancelamento explicado no app |
| R9 | **Ranking poluído por cópias** ("Goblin Tools" falsos) e nomes genéricos | [Mercado] alerta na ficha do Goblin Tools; "Notepad" genéricos no top BR | Média / baixo | Nome e marca distintivos; registrar a marca no INPI (a confirmar) |

**Riscos regulatórios e de lojas levantados** (detalhe em E1; parecer do `seguranca-privacidade`):

| # | Risco | Mitigação sugerida |
|---|---|---|
| RR1 | Ficha "para TDAH" ser tratada como app de saúde (declaração, aviso, análise mais rigorosa) | Preencher a declaração de saúde no Play Console; incluir o aviso "não é dispositivo médico…"; ter política de privacidade pública |
| RR2 | Promessa de efeito ("melhora o TDAH") virar publicidade enganosa (CDC, Art. 37/38; CONAR) ou levar ao enquadramento como SaMD | Linguagem de bem-estar e organização ("feito pensando em quem se distrai fácil"); nada de "trata", "cura" ou "comprovado" sem estudo |
| RR3 | Assinatura sem "valor contínuo" (Apple 3.1.2) ou teste pouco claro (Google Play) | Assinatura só para nuvem e sync; senão, compra única; teste com termos claros |
| RR4 | SDKs de anúncios e analytics coletarem dados de um público sensível | Sem anúncios; analytics mínimo, com consentimento (Apple 5.1.1) e anonimizado. Ver E2 na P2 |

---

## 6. Recomendações (para a P3, o `analista-ux` e o dono do produto)

1. **Modelo de receita** [confiança média]: **sem anúncios**, núcleo grátis generoso e desbloqueio pago por **compra única ou vitalícia** como opção principal. Assinatura **só** se houver sincronização na nuvem. Se houver assinatura, lembrete antes de renovar e cancelamento explicado no app. Referência de preço no Brasil: vitalício perto do Structured (R$ 149,90) ou menor; mensal entre R$ 9,90 e R$ 14,90 (o piso dos concorrentes). **Faixa a validar** em pesquisa primária, não é decisão.
2. **Sempre grátis:** tudo o que já está nas regras D-003 a D-009, mais desfazer, acessibilidade, modo escuro e exportação de dados (C4).
3. **Posicionamento e ficha da loja:** evitar alegações de efeito sobre o TDAH. Preparar desde já o aviso "não é dispositivo médico" e a declaração de saúde, caso o TDAH seja citado. A decisão de posicionamento é da P3/D2 com o `seguranca-privacidade`.
4. **Diferenciais a investigar na P3/D1:** pt-BR nativo e Android primeiro; preço justo e transparente; offline e sem conta; sem culpa. Cruzar com as evidências da P2 antes de afirmar.
5. **Métrica que importa primeiro:** retenção (D1/D7/D30), comparada aos benchmarks de C5. A monetização só faz sentido se a retenção superar a mediana da categoria.
6. **Regras atuais (D-003 a D-009):** nada nesta execução contraria as regras. Um ponto de mercado relevante para D-003 (modo foco): concorrentes de TDAH oferecem uma **caixa de entrada para captura rápida** (Structured: "caixa de entrada para guardar ideias"; Llama Life: lista "Agora não"). Isso reforça a hipótese de uma "caixa de entrada" levantada na PO-001. O parecer é da P2/P3.

## 7. Próximos passos e perguntas em aberto

**Perguntas não respondidas (e por quê):**
- A1: tamanho do mercado de apps de tarefas **no Brasil em R$**, porque os relatórios são pagos (Statista, Sensor Tower).
- A2: **base de usuários ativos** por app no Brasil, porque o dado é pago. Só há rankings de download.
- A4: **notas e críticas no Google Play**, porque as páginas não puderam ser lidas pela ferramenta. Também faltam críticas de Lunatask, Amazing Marvin, Focus Bear e Sunsama (pouca presença no Brasil e fora do núcleo).
- C3: evidência científica sobre anúncios e distração em adultos com TDAH, que fica para a P2.
- C4: funções específicas pelas quais **brasileiros com TDAH** pagariam, porque não há dado público. Fica para a pesquisa primária.
- C5: conversão e retenção de Produtividade **especificamente no Brasil**, porque nenhum relatório público separa o país.

**Sugestões para fechar lacunas:**
1. Dono do produto ou P3: **busca manual no Google Play Brasil** por "TDAH", "lista de tarefas" e "to do", registrando nota, número de avaliações, downloads e as 10 avaliações mais úteis de 1–2 estrelas de Google Keep, Google Tarefas, Microsoft To Do, TickTick, Todoist, Tiimo e Structured. Um roteiro de coleta pode ser preparado se for útil.
2. Confirmar no Play Console as regras vigentes de assinatura e teste e as taxas atuais.
3. Na pesquisa primária (F2): perguntar a disposição a pagar e preferência entre vitalício, assinatura e grátis, e testar âncoras de preço.

**Decisões que dependem do dono do produto:**
- Mercado: só Brasil ou também inglês (afeta o teto de receita, R4).
- Aceitar ou não assinatura; aceitar ou não anúncios (a recomendação é não).
- Sincronização e conta: se "offline e sem conta" for princípio, a assinatura perde a justificativa (Apple 3.1.2) e a compra única vira o caminho natural.
- Posicionamento "para TDAH" na loja (depende da P3/D2 e do `seguranca-privacidade`).
