# PO-001 · P2: TDAH, evidências e comunidade

- **História:** [PO-001](../produto/historias/PO-001-refinamento-produto-tdah.md) · **Plano:** [PO-001 (lider-design)](../design/planos/PO-001-refinamento-produto-tdah.md), seção 3, demanda P2
- **Tipo:** pesquisa secundária (desk research): literatura científica, diretrizes e relatos de comunidade
- **Escopo:** bloco B (B1 a B7), E2 (só levantamento) e E3
- **Status:** concluída (rascunho de trabalho para a P3; aguarda conferência do `lider-design`)
- **Data de referência e de acesso de todas as fontes:** 2026-11-04
- **Premissas (enquanto o usuário não responder):** Brasil prioritário com referências globais; público adulto (18+); adolescentes só como observação de risco.

## Legenda

| Rótulo | Significado |
|---|---|
| **[Evidência científica]** | Estudo revisado por pares, revisão sistemática ou meta-análise. A força da evidência vem indicada. |
| **[Diretriz]** | Norma ou guia técnico reconhecido (W3C, lei). Não é estudo empírico. Foi usado o rótulo "Diretriz" em vez de "Dado de mercado". |
| **[Relato de comunidade]** | Reddit, fóruns, entrevistas qualitativas publicadas com citações de usuários, avaliações. Não representa a população. |
| **[Inferência do pesquisador]** | Conclusão minha a partir das fontes. Precisa ser validada. |
| **Confiança** | alta / média / baixa, em cada conclusão. |

Força da evidência científica: **forte** (meta-análise ou ensaio clínico consistente), **moderada** (ensaio clínico isolado ou meta-análise com heterogeneidade alta), **fraca** (estudo pequeno, sem controle, transversal ou pré-print).

---

## 1. Resumo

A literatura confirma que adultos com TDAH têm déficits moderados de memória de trabalho, de percepção do tempo e de memória prospectiva baseada em tempo (lembrar de fazer algo numa hora), além de procrastinação associada a regulação emocional e autoestima. As estratégias com mais respaldo são **externalizar** (listas, agenda, lembretes) e **quebrar tarefas**, mas sempre dentro de pacotes de terapia (TCC); apps isolados têm evidência fraca. Nas comunidades, o padrão de abandono é consistente: configuração pesada, depender de "lembrar de abrir o app", notificações que viram ruído e **culpa** com o acúmulo de pendências.

Das 7 regras atuais: 3 **apoiadas** (salvar na hora, adição rápida, entrar direto na lista; a primeira com a condição de existir "desfazer"), 1 **contrariada** no formato atual (deslize sem alternativa visível e sem desfazer) e 3 **sem evidência** direta (modo foco, concluídos e cor/ícone, este último com apoio parcial de diretriz). As lacunas de maior valor são: desfazer, lembretes bem desenhados, visibilidade fora do app (widget) e retomada "sem culpa".

**Delegação ao Ollama:** não foi possível. Esta execução não tinha ferramenta de shell para chamar `scripts/ollama.sh`; toda a extração e classificação foi feita manualmente. Todos os fatos vêm de fontes web citadas.

## 2. Perguntas de pesquisa

- **B1 a B3:** o que se sabe (ciência × comunidade) sobre dificuldades, estratégias e abandono de ferramentas por adultos com TDAH.
- **B4:** as regras D-003 a D-009 ajudam ou atrapalham esse público?
- **B5 a B7:** quais lacunas valem mais, o que evitar, quais diretrizes de acessibilidade cognitiva aplicar.
- **E2:** quando dado de uso vira dado de saúde na LGPD (só levantamento; o parecer final é do `seguranca-privacidade`).
- **E3:** riscos de estigma e ética na comunicação.

**Decisões que apoia:** propostas de mudança de regra que o PO levará ao usuário (critério 7 do épico), backlog do MVP e posicionamento (D2, na P3).

## 3. Método

- Busca na web (PubMed/PMC, Cochrane, revistas, arXiv, W3C, Planalto, Nielsen Norman Group, Reddit via espelhos públicos, imprensa brasileira), priorizando meta-análises, revisões e ensaios clínicos com adultos. Os resumos (abstracts) foram lidos; em vários casos o texto completo estava bloqueado (HTTP 403), e isso aparece como limitação.
- Comunidade: threads de r/ADHD (2024 a 2026), estudo qualitativo com 22 + 20 adultos com TDAH (Chen et al., 2026), estudo qualitativo do "Adult ADHD App" (Seery et al., 2025). **r/adhdwomen e comunidades brasileiras:** as buscas não retornaram threads verificáveis (só blogs de fornecedores). Ver limitações.
- Exclusões: textos de fabricantes de apps de TDAH usados no máximo como "relato" e marcados como promocionais; números sem fonte primária foram descartados.
- **Por que este método:** a história limita esta etapa a pesquisa secundária; a pesquisa primária (F2) será proposta na P3.

### Limitações
1. **Pouca evidência específica de "app de listas × TDAH em adultos".** A maior parte da ciência trata de déficits cognitivos ou de terapias com vários componentes; o efeito isolado de uma funcionalidade (widget, deslize, cor) quase nunca foi testado.
2. **Viés de amostra na comunidade:** Reddit é anglófono, jovem e autosseleciona quem já testou muitos apps. Vários posts são de pessoas divulgando o próprio produto (marcado quando identificado).
3. **Brasil:** não encontrei relatos brasileiros verificáveis sobre abandono de apps (as buscas em pt-BR retornaram só conteúdo de marketing de ClickUp, Evernote etc.). Essa lacuna deve ser coberta por pesquisa primária.
4. Vários estudos foram lidos só pelo resumo; os tamanhos de efeito citados vêm do resumo ou de fonte secundária indicada.

---

## 4. Achados

### 4.0 TDAH não é um grupo homogêneo (vale para todas as seções)

| Dimensão | O que se sabe | Rótulo | Implicação para o produto | Confiança |
|---|---|---|---|---|
| Prevalência e idade | Meta-análise (40 artigos, 30 países): TDAH adulto **persistente** ~2,6% e **sintomático** ~6,8% (ajustado à população mundial); a prevalência cai com a idade (de ~9% em adultos jovens para ~4,5% acima de 60, sintomático, segundo comentário de Vos & Hartman, 2022). [Song et al., 2021](https://www.jogh.org/documents/2021/jogh-11-04009.htm); [Vos & Hartman, 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9197091/) | Evidência científica (moderada: heterogeneidade alta entre estudos) | O público potencial se concentra em adultos jovens; o produto não deve supor um único perfil. (Tamanho de mercado no Brasil é escopo da P1.) | média |
| Apresentações | DSM-5 usa "apresentações" (desatenta, hiperativa-impulsiva, combinada), que podem mudar ao longo da vida. Sintomas de hiperatividade/impulsividade remitem mais que os de desatenção. [Biederman, Mick & Faraone, 2000](https://pubmed.ncbi.nlm.nih.gov/10784477/); [Faraone et al., 2006](https://pubmed.ncbi.nlm.nih.gov/16420712/) | Evidência científica (moderada; amostra de 2000 só de meninos) | Em adultos, **desatenção e esquecimento** tendem a pesar mais que a impulsividade motora; a impulsividade ainda importa para ações destrutivas (apagar por engano). | média |
| Mulheres e diagnóstico tardio | Literatura aponta subdiagnóstico em mulheres, mais apresentação desatenta e quadros internalizantes. Fontes encontradas são majoritariamente secundárias. | Evidência científica fraca + relato | Comunicação não deve usar estereótipo do "menino hiperativo"; recrutar mulheres na pesquisa primária. | baixa |
| Com × sem medicação | Medicamentos têm eficácia de curto prazo comprovada em adultos (rede de 133 ECRs, 51 com adultos). [Cortese et al., 2018](https://nottingham-repository.worktribe.com/output/945114). No ECR de Safren (2010), os participantes **já medicados** ainda tinham sintomas residuais e melhoraram com TCC focada em organização. [Safren et al., 2010 (JAMA)](https://anhoriga.se/Artiklar-och-rapporter/2010/cognitive-behavioral-therapy-vs-relaxation-with-educational-support-for-medication-treated-adults-with-adhd-and-persistent-symptoms-a-randomized-controlled-trial) | Evidência científica (forte para medicação; moderada para TCC em medicados) | Ferramentas de organização têm valor **também** para quem é medicado; o app não deve presumir diagnóstico nem tratamento. | média |
| Adolescentes | Fora do público-alvo (premissa 18+). Observação de risco: LGPD art. 14 exige "melhor interesse" para dados de crianças e adolescentes ([Lei 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)). | Diretriz (lei) | Ver E2. | alta |

### 4.1 B1. Dificuldades de adultos com TDAH (literatura científica)

| Dificuldade | Achado | Fonte | Força | Confiança |
|---|---|---|---|---|
| **Memória de trabalho** | Meta-análise de 38 estudos com adultos: déficit moderado na memória de trabalho fonológica e visuoespacial (efeitos de ~0,55 e ~0,49, segundo fonte secundária). | [Alderson et al., 2013 (Neuropsychology)](https://pubmed.ncbi.nlm.nih.gov/23688211/) | forte (meta-análise) | alta |
| **Memória prospectiva** (lembrar de fazer algo no futuro) | Adultos com TDAH: prejuízo grande em tarefas **baseadas em tempo** ("às 15h, faça X") e desempenho preservado ou misto em tarefas **baseadas em evento** com pista saliente (ex.: um bipe). No dia a dia, adultos com TDAH cumprem menos das próprias intenções, e isso se associou à procrastinação. | Estudo com 25 adultos com TDAH × 25 controles (tarefa "Dresden Breakfast") e estudos relacionados: [ADHD Atten Def Hyp Disord, 2018](https://link.springer.com/article/10.1007/s12402-018-0273-x); [PMC3590133](https://pmc.ncbi.nlm.nih.gov/articles/PMC3590133). Autoria e ano de cada estudo não foram conferidos no texto completo. | fraca a moderada (amostras de 25 a 30 por grupo) | média |
| **Percepção do tempo** ("cegueira temporal") | Meta-análise de 55 estudos: déficits de temporização em discriminação, estimativa, produção e reprodução de durações. Amostras mistas (crianças e adultos); dados só de adultos são escassos. | [Marx et al., 2022 (JAACAP)](https://eprints.soton.ac.uk/456003); [Metcalfe et al., 2024](https://pesquisa.bvsalud.org/ses/resource/es/mdl-38145491) | moderada (forte para a população geral com TDAH; fraca para adultos) | média |
| **Recompensa adiada** | Pessoas com TDAH descontam mais as recompensas futuras (preferem a imediata): meta-análise de 21 estudos, N = 3.913. | [Jackson & MacKillop, 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC5049699) | forte (meta-análise; amostras mistas de idade) | média para adultos |
| **Iniciar tarefas e procrastinação** | Em adultos, a desatenção se associa à procrastinação; dificuldade de regulação emocional e baixa autoestima explicam parte da relação. Estudos transversais. | [Netzer Turgeman & Pollak (n = 640)](https://cris.huji.ac.il/en/publications/what-are-you-waiting-for-roles-of-motivation-goal-orientation-and/); [Bodalski et al., 2023](https://mijn.bsl.nl/adhd-symptoms-and-procrastination-in-college-students-the-roles-/23602698) | fraca a moderada (transversal) | média |
| **Autoestima e ciclo de evitação** | Crenças negativas sobre si levam a evitação e procrastinação, que reforçam as crenças (modelo terapêutico). Adultos com TDAH têm autoestima e autoeficácia menores que controles. | [Newark & Stieglitz, 2010](https://doc.rero.ch/record/317794?ln=it); [Newark et al. (J Atten Disord)](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_1765985508) | moderada (modelo + estudo caso-controle) | média |
| **Abandono de ferramentas** | Não há estudo quantitativo de abandono de apps de tarefa por adultos com TDAH. Indícios indiretos: ~77% não concluíram uma intervenção on-line autoguiada em estudo anterior citado por [Nordby et al., 2022](https://www.frontiersin.org/journals/digital-health/articles/10.3389/fdgth.2022.821031/full); no "Adult ADHD App", ~51% dos usuários ativos voltaram e o uso se concentrou nas 2 primeiras semanas ([Seery et al., 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11847728/)). | ver fontes | fraca (indireta) | baixa |

**[Inferência do pesquisador]** Para um app de listas, os déficits mais relevantes são: (1) memória de trabalho, ou seja, a ideia some se a captura demora; (2) memória prospectiva baseada em tempo, ou seja, a lista não ajuda se a pessoa não lembra de olhá-la; (3) recompensa adiada, ou seja, o retorno precisa ser imediato; (4) ciclo culpa-evitação, ou seja, o app não pode virar um "lembrete de fracasso". Confiança: média.

### 4.2 B2. Estratégias e ferramentas externas com evidência

| Estratégia | O que a evidência mostra | Fonte | Força | Confiança |
|---|---|---|---|---|
| **Externalizar (lista de tarefas, agenda) + quebrar tarefas** dentro de TCC | ECR (n = 86, adultos já medicados): TCC com módulo de organização e planejamento (agenda, sistema de lista de tarefas, quebrar tarefas grandes em passos) superou relaxamento + educação; ganhos mantidos em 6 a 12 meses. | [Safren et al., 2010 (JAMA)](https://www.eurekalert.org/news-releases/632583); detalhe do módulo por fonte secundária: [Sharma](https://www.drsharma.ca/?p=5352) | moderada | média |
| Terapia metacognitiva (gestão do tempo, organização, planejamento) | ECR em grupo (n = 88): resposta maior que psicoterapia de apoio (OR 5,41); melhora de desatenção. | [Solanto et al., 2010 (Am J Psychiatry)](https://psychiatryonline.org/doi/abs/10.1176/appi.ajp.2009.09081123) | moderada | média |
| TCC para adultos em geral | Revisão Cochrane (14 ECRs, ~700 adultos): TCC **pode** ajudar no curto prazo; qualidade da evidência **baixa**. | [Lopez et al., 2018 (Cochrane)](https://www.cochrane.org/evidence/CD010840_cognitive-behavioural-therapy-attention-deficit-hyperactivity-disorder-adhd-adults) | moderada a fraca | média |
| **Aprender a usar apps do smartphone para se organizar** | ECR (n = 57): curso on-line de 6 semanas com coach ensinando a usar apps de smartphone para rotina; melhora em organização e desatenção (ASRS-desatenção 28,1 → 22,9), mantida em 6 meses. | [Moëll et al., 2015 (Internet Interventions)](https://doaj.org/article/1b7369c5f7174fb7a75c47bdf1fceb47); [tese KI](https://openarchive.ki.se/xmlui/handle/10616/46005) | moderada (amostra pequena; lista de espera) | média |
| App com base em TCC | ECR (n = 154, 8 semanas, controle em lista de espera): menos desatenção; mudança em comportamentos de organização, gestão do tempo e planejamento mediou parte do efeito; mais exercícios feitos, mais efeito; sem melhora no prejuízo funcional. | [Antshel, McBride & Knouse, 2025 (J Atten Disord)](https://journals.sagepub.com/doi/pdf/10.1177/10870547251384462) (resumo) | moderada (lista de espera infla efeito) | média |
| Apps de TDAH em geral | Revisão guarda-chuva (26 revisões, maioria com crianças): eficácia **inconclusiva** por baixa qualidade. Revisão de 2020 com 109 apps "para TDAH" não achou nenhum com base em evidência informada. | [Gabarron et al., 2025 (BMC Psychiatry)](https://doaj.org/article/789ef3c13fd143468097858bb49f61e5); citado em [Frontiers 2022](https://www.frontiersin.org/articles/10.3389/fpsyt.2022.857304/full) | fraca | alta (de que a evidência é fraca) |
| **Lembretes** | Lembretes por SMS numa intervenção on-line (n = 109, Noruega) **não** melhoraram conclusão de módulos nem logins (efeito só em 1 de 6 semanas). Habituação foi considerada provável, mas não testada. | [Nordby et al., 2022](https://www.frontiersin.org/journals/digital-health/articles/10.3389/fdgth.2022.821031/full) | fraca a moderada | média |
| Notificações e atenção (população geral) | Experimento com 221 estudantes: semana com alertas ligados → mais desatenção e hiperatividade autorrelatadas que semana com alertas desligados. | [Kushlev, Proulx & Dunn, 2016 (CHI)](https://www.interruptions.net/literature/Kushlev-CHI16.pdf) | moderada (não é amostra com TDAH) | média |
| **Pistas visuais / "ponto de execução"** | Modelo de Barkley: intervir no "ponto de execução", externalizando informação, tempo e motivação. Teoria amplamente citada; a formulação "ponto de execução" chegou por fonte secundária. | [Revisão do modelo de Barkley](https://neurologia.com/articulo/2004364/eng) | teoria (não testada como funcionalidade de app) | média |
| **Planos "se-então"** (intenções de implementação) | Melhoram inibição e adiamento de gratificação em **crianças** com TDAH; em adultos com TDAH, não estudados de forma controlada. | [Gawrilow & Gollwitzer, 2008](https://www.socmot.uni-konstanz.de/sites/default/files/08_Gawrilow_Gollwitzer_Implementation_intentions_facilit.pdf); [APSARD](https://apsard.org/?p=4314) | fraca para adultos | baixa |
| **Recompensas imediatas** | Reforço melhora desempenho e motivação em crianças com e sem TDAH; a sensibilidade ao reforço é diferente no TDAH. Nenhum estudo achado sobre recompensa **em app** para adultos. | [Luman et al., 2005](https://dissem.in/p/39143171/luman-m-oosterlaan-j-sergeant-ja-the-impact-of-reinforcement-contingencies-on-adhd-a-review-and-theoretical-appraisal-clin-psychol-rev-25-183-213) | moderada (crianças); sem evidência para app | baixa |
| ***Body doubling*** (trabalhar com outra pessoa presente) | Sem ensaio controlado revisado por pares em adultos com TDAH; um pré-print de RV com 12 participantes; uma pesquisa de empresa com 117 usuários, sem controle. | [pré-print arXiv 2509.12153](https://arxiv.org/html/2509.12153v1); [Medical News Today](https://www.medicalnewstoday.com/articles/body-doubling-adhd) | fraca | alta (de que a evidência é fraca) |
| **Timers** | Usados nas terapias como parte de "externalizar o tempo"; não achei estudo isolado de timer em adultos com TDAH. | (sem fonte específica) | **não respondida**: sem estudo isolado | n/a |

**[Inferência do pesquisador]** O que tem evidência são **pacotes** (TCC, terapia metacognitiva, curso para usar o smartphone) em que lista de tarefas, agenda, lembretes e quebra de tarefas são componentes. Não dá para atribuir o efeito a uma funcionalidade isolada. O app pode **oferecer as ferramentas** que essas terapias ensinam a usar, mas **não pode** alegar efeito terapêutico (ver E3 e o parecer do `seguranca-privacidade`). Confiança: alta.

### 4.3 B3. Por que apps de tarefa funcionam ou são abandonados (comunidade)

Fontes de relato: estudo qualitativo com 22 entrevistados + 20 em sessões de "speed dating" ([Chen, Meng & Nie, 2026, aceito no CSCW 2026, pré-print](https://arxiv.org/html/2603.17258v1)); entrevistas com 14 usuários do Adult ADHD App ([Seery et al., 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11847728/)); threads do r/ADHD ([2026-03, "every productivity app i've tried assumes my brain works the way it doesn't"](https://reddit.sentinel-team.org/posts/1rn77k0/snapshots/2026-03-13T19%3A10%3A13.708674Z); [2025-2026, "How do you actually handle reminders?"](https://reddit.sentinel-team.org/posts/1sau2f6/snapshots/2026-04-03T16%3A51%3A00.928384Z), cujo autor está criando uma ferramenta; [2024-08, "What ADHD apps do you use?"](https://cal1.lr.ggtyler.dev/r/ADHD/comments/1ervz6i/what_adhd_apps_do_you_use/li2lm9g/?context=3)); fórum HealthUnlocked ([adult-adhd](https://healthunlocked.com/adult-adhd/posts/150866960/to-do-list-update)).

Todos rotulados **[Relato de comunidade]**, salvo indicação.

| # | Padrão | Exemplos (paráfrase ou citação curta) | Fontes | Recorrência | Confiança |
|---|---|---|---|---|---|
| 1 | **Ciclo novidade → abandono** | "baixa, se empolga, configura tudo, usa religiosamente por 1 a 3 semanas" e para; trocar de app reinicia a empolgação. | r/ADHD 2026-03; busca agregada r/ADHD | alta | média |
| 2 | **O app depende de "lembrar de abrir"** | apps "exigem que eu ESCOLHA abri-los"; preferem quadro branco visível "sem abrir nada" ou widget na tela inicial ("fora da vista, fora da mente"). | r/ADHD 2026-03; HealthUnlocked; r/ADHD 2024-08 | alta | média |
| 3 | **Configuração pesada / complexidade** | Notion "complexo demais", sistema "nunca mais aberto depois da semana 2"; app "complicado de configurar" e poluído; "mais tempo organizando o app do que fazendo a tarefa". | r/ADHD 2026-03; Chen et al. (P4, P9) | alta | média |
| 4 | **Culpa com o acúmulo** | apps "guardam toda tarefa que você não fez" e geram culpa; planos feitos num dia bom e abandonados; "toda vez que escrevo um plano fico ansioso porque sei que não vou seguir". | r/ADHD 2026-03; Chen et al. (P10) | alta | média |
| 5 | **Notificações viram ruído** | lembretes "ficam invisíveis depois de uns dias"; "eu deslizava a notificação antes mesmo de ler"; preferência por **alarmes que exigem ação** a notificações. | Chen et al. (P11); r/ADHD reminders; r/ADHD 2026-03 | alta | média |
| 6 | **Captura precisa ser instantânea** | despejo por voz pela manhã e escolha de 3 tarefas; captura por voz com revisão semanal "fez o sistema pegar". | r/ADHD 2026-03 | média | baixa |
| 7 | **Variação diária de energia** | "não tenho o mesmo cérebro todo dia": agrupar por nível de energia; plano "ideal" e plano "mínimo". | r/ADHD 2026-03; Chen et al. (implicações) | média | baixa |
| 8 | **Estrutura "emprestada" de outras pessoas** | *body doubling*, check-ins com amigos, cobrança humana ("não dá para trapacear"). | Chen et al.; r/ADHD 2026-03 | média | média (no estudo qualitativo) |
| 9 | **Gamificação divide opiniões** | uns acham barra de XP "viciante"; usuários do Adult ADHD App pediram selos, sequências e lembretes; Chen et al. relatam que recompensas e timers funcionaram mal quando a tarefa não tinha significado pessoal. | r/ADHD 2026-03; Seery et al.; Chen et al. | média | baixa (contraditório) |
| 10 | **Controle e tom** | querem que o app "sugira, não decida"; controle da frequência e do tom dos lembretes. | Chen et al. | média | média |
| 11 | **Excesso de conteúdo e de páginas sobrecarrega** | navegação difícil e muitas páginas exigem "muita energia"; preferem liberar o conteúdo aos poucos. | Seery et al. | média | média |
| 12 | **Apps simples de propósito único persistem** | apps de lista de compras (Grocery, AnyList) e lembretes nativos do celular citados como os que "ficaram". | r/ADHD 2024-08 | baixa a média | baixa |

**O que funciona, segundo relatos:** visibilidade sem abrir o app (widget, tela inicial), captura em 1 passo, alarmes que exigem ação, recomeçar sem punição, poucas tarefas por dia, estrutura social. **[Inferência do pesquisador]** Os padrões 2, 4 e 5 são consistentes com a ciência (memória prospectiva baseada em tempo, ciclo culpa-evitação, habituação/interrupção). Confiança: média.

**Não respondido:** r/adhdwomen e comunidades brasileiras. Motivo: as buscas não retornaram threads verificáveis (só páginas de fornecedores em pt-BR). Recomendo cobrir na pesquisa primária (F2).

### 4.4 B4. Parecer sobre as regras atuais (D-003 a D-009)

Parecer: **apoiada** (há evidência ou diretriz a favor e nada relevante contra), **contrariada** (há evidência ou diretriz contra a regra **como está**), **sem evidência** (não há evidência direta suficiente, para nenhum lado).

| Regra | Parecer | Justificativa | Fontes | Confiança |
|---|---|---|---|---|
| **D-003 Modo foco** (dentro de uma lista, só ela; saída única para o Início) | **sem evidência** | **A favor:** limitar interrupções e conteúdo é diretriz do COGA (4.6.1, 4.6.3) **[Diretriz]**; interrupções pioram a atenção autorrelatada **[Evidência científica, população geral]**. **Contra:** a regra impede **capturar** algo de outra lista sem sair, e a memória de trabalho é deficitária (a ideia pode se perder no caminho) **[Evidência científica + Inferência]**; listas fora da vista são esquecidas **[Relato]**. Nenhum estudo testou "uma lista por vez" com TDAH. **[Inferência]** O valor está em **não distrair** (sem abas, sem menu); o risco está em **bloquear captura e visibilidade**. Sugere-se testar uma captura rápida que não quebre o foco e a contagem de pendentes no Início. | [COGA](https://www.w3.org/TR/coga-usable/); [Kushlev et al., 2016](https://www.interruptions.net/literature/Kushlev-CHI16.pdf); [Alderson et al., 2013](https://pubmed.ncbi.nlm.nih.gov/23688211/); relatos B3 #2 | média |
| **D-004 Salvar na hora, sem confirmação ao sair** | **apoiada** (com condição) | "Evitar perda de dados" (4.5.9) e "não depender da memória" (4.7) são diretrizes COGA; elimina a tarefa de lembrar de salvar **[Diretriz]**. **Condição:** COGA 4.5.2 ("deixar o usuário voltar") e NN/g recomendam desfazer para ações destrutivas; sem "desfazer", a regra deixa a impulsividade sem rede de proteção **[Diretriz + Inferência]**. | [COGA](https://www.w3.org/TR/coga-usable/); [NN/g, Li 2017](https://www.nngroup.com/articles/contextual-swipe/) | média |
| **D-005 Adição rápida com Enter** (teclado continua aberto) | **apoiada** | Déficit de memória de trabalho (meta-análise) torna a captura imediata valiosa **[Evidência científica]**; COGA 4.6.2 "caminhos críticos curtos" **[Diretriz]**; comunidade pede captura com o mínimo de passos **[Relato]**. **Ressalva:** listas que crescem sem fim geram culpa (B3 #4); isso pede uma solução de manutenção, não mudança desta regra. | [Alderson et al., 2013](https://pubmed.ncbi.nlm.nih.gov/23688211/); [COGA](https://www.w3.org/TR/coga-usable/); relatos B3 #3, #6 | média |
| **D-006 Deslize para editar (direita) / apagar (esquerda), sem botão na linha** | **contrariada** (no formato atual) | NN/g: o deslize contextual **não tem sinalizador** (difícil de descobrir), é **fácil de acionar sem querer** e deve vir com **confirmação ou desfazer** em destaque; esconder ações principais atrás do deslize impede que sejam descobertas; recomenda limitar o deslize a ações destrutivas (editar por deslize é menos esperado). COGA 4.2.5 pede controles claramente identificados **[Diretriz]**. Para TDAH, a impulsividade aumenta o risco de apagar sem querer **[Inferência]**. A `accessibilityActions` resolve leitores de tela, mas não a descoberta para quem enxerga. **O que mudaria o parecer:** desfazer após apagar + alternativa visível (ex.: tocar no texto para editar, menu de toque longo) + dica no primeiro uso. | [NN/g, Li 2017](https://www.nngroup.com/articles/contextual-swipe/); [COGA](https://www.w3.org/TR/coga-usable/) | média (evidência de usabilidade geral, não específica de TDAH) |
| **D-007 Seção "Concluídos"** | **sem evidência** | **A favor:** COGA 4.5.10 "dar retorno" **[Diretriz]**; preferência por recompensa imediata (desconto de atraso) sugere que o retorno ao concluir importa **[Evidência científica + Inferência]**. Não há estudo sobre mostrar concluídos a adultos com TDAH; relatos de gamificação são contraditórios (B3 #9). **[Inferência]** A seção em si é neutra; o que precisa ser testado é a **força do retorno ao marcar** e se a seção deve ser recolhível. | [COGA](https://www.w3.org/TR/coga-usable/); [Jackson & MacKillop, 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC5049699) | baixa |
| **D-008 Cor e ícone por lista** | **apoiada** (parcial) | COGA 4.2.7 "usar ícones que ajudem" e 4.2.3 "design visual consistente"; reconhecer é mais fácil que lembrar **[Diretriz]**. **Sem evidência** sobre o custo de escolher na criação (paralisia de decisão) para TDAH. **[Inferência]** Pré-selecionar cor e ícone padrão mantém o benefício sem acrescentar uma decisão obrigatória. | [COGA](https://www.w3.org/TR/coga-usable/) | baixa a média |
| **D-009 Entrar direto na lista criada** | **apoiada** | COGA 4.6.2 "caminhos críticos curtos"; do impulso à ação sem passo extra **[Diretriz]**. Nada contra encontrado. | [COGA](https://www.w3.org/TR/coga-usable/) | média |

**Nota de honestidade:** nenhuma das 7 regras foi testada diretamente com adultos com TDAH. Os pareceres se apoiam em diretrizes de acessibilidade cognitiva e usabilidade, em evidência sobre déficits e em relatos. A P3 deve revisar à luz das críticas de concorrentes (P1); a validação real depende da pesquisa primária.

### 4.5 B5. Lacunas, ordenadas por força de evidência de valor

| Ordem | Lacuna | Evidência de valor | Força | Confiança |
|---|---|---|---|---|
| 1 | **Desfazer** (aviso com "Desfazer" após apagar/concluir) | Diretriz COGA 4.5.2 e NN/g para ações destrutivas por deslize **[Diretriz]**; impulsividade **[Inferência]**. Custo baixo, risco baixo. | média (diretriz consolidada; não testada com TDAH) | alta |
| 2 | **Lembretes**, desenhados contra a habituação | **Necessidade:** déficit de memória prospectiva **baseada em tempo** **[Evidência científica]**; COGA 4.8.7 "fornecer lembretes" **[Diretriz]**. **Formato:** SMS semanais não melhoraram adesão **[Evidência científica]**; notificações viram ruído e são deslizadas sem ler **[Relato]**; pistas salientes e alarmes que exigem ação funcionam melhor **[Relato + Evidência sobre tarefas baseadas em evento com pista saliente]**. | moderada para a necessidade; fraca para o formato | média |
| 3 | **Visibilidade/captura fora do app** (widget na tela inicial, "compartilhar para o app", atalho) | Memória de trabalho e "lembrar de abrir o app" **[Evidência + Relato forte e recorrente]**. Nenhum estudo de widget com TDAH. Voz: só relatos. | fraca (indireta), mas relato muito consistente | média |
| 4 | **Quebrar tarefa em passos** | Componente das TCCs com ECR (Safren, Solanto); princípio de Barkley **[Evidência científica, como componente]**; pedido em Chen et al. **[Relato]**. Efeito isolado não testado. | moderada (como componente) | média |
| 5 | **"Próxima coisa a fazer" / poucas tarefas por vez** | Relatos de escolher 3 tarefas por dia e de visão "só hoje" **[Relato]**; planos se-então só com crianças **[Evidência fraca]**. | fraca | baixa |
| 6 | **Recompensa ao concluir** (animação, vibração) | Desconto de atraso e sensibilidade ao reforço **[Evidência científica]**; relatos contraditórios; risco de virar gamificação que pune (B6). | fraca para app | baixa |
| 7 | **Modo escuro / redução de estímulos** | Adultos com TDAH relatam mais hiper e hipossensibilidade sensorial **[Evidência fraca, autorrelato, n = 45]**; COGA 4.9 personalização **[Diretriz]**. Nada específico sobre modo escuro. | fraca | baixa |
| 8 | **Sincronização / backup** | Nenhuma evidência ligada a TDAH. **[Inferência]** Perder a lista ao trocar de celular reforça a culpa; o valor é de confiança, não terapêutico. Tema de P1/`tech-lead`. | sem evidência TDAH | baixa |

**O que não estava na lista e tem evidência ou relato relevante:**

| Item novo | Base | Confiança |
|---|---|---|
| **Retomar sem culpa:** não acumular "atrasados" em vermelho; permitir limpar, arquivar ou "recomeçar" a lista facilmente | Ciclo culpa-evitação (Newark & Stieglitz) **[Evidência]**; quebra de sequência reduz engajamento (Silverman & Barasch) **[Evidência, consumidores em geral]**; relatos B3 #4 | média |
| **Controle do usuário sobre lembretes** (frequência, tom, ligar/desligar) | Chen et al. **[Relato qualitativo]**; COGA 4.9 **[Diretriz]** | média |
| **Manutenção de listas longas** (revisão rápida, arquivar concluídos antigos) | Relatos de revisão semanal e de culpa com o acúmulo **[Relato]** | baixa |
| **Onboarding mínimo, nada a configurar antes de usar** | Relatos de abandono por configuração (B3 #3); COGA 4.6.2 | média |
| **Externalizar o tempo** (ex.: data/hora opcional, estimativa) | Déficit de percepção do tempo **[Evidência moderada]**; não testado como funcionalidade. Atenção: aumenta a complexidade. | baixa |
| ***Body doubling* / componente social** | Muito citado nos relatos, evidência fraca; foge ao escopo de um app simples e offline. Registrar como **fora do MVP**. | baixa |

### 4.6 B6. Práticas a evitar

| Prática | Por quê | Rótulo / fonte | Confiança |
|---|---|---|---|
| **Sequências (*streaks*) que zeram** e mensagens "você perdeu X dias" | Quebrar uma sequência registrada reduz o engajamento futuro, sobretudo quando a pessoa se culpa (7 estudos com consumidores em geral); o efeito diminui quando há como "reparar". Em TDAH, combina com o ciclo autoestima-evitação. | [Silverman & Barasch, 2023 (JCR)](https://www.colorado.edu/business/faculty-research/2023/04/19/or-track-how-broken-streaks-affect-consumer-decisions) **[Evidência, não TDAH]** + [Newark & Stieglitz, 2010](https://doc.rero.ch/record/317794?ln=it) **[Evidência]** + **[Inferência]** | média |
| **Contadores de atraso em vermelho / listas de "falhas"** | Relatos de culpa com acúmulo levando a evitar o app. Sem estudo direto. | **[Relato]** B3 #4 + **[Inferência]** | média |
| **Excesso de notificações / notificações não solicitadas** | Alertas aumentam desatenção autorrelatada (população geral); notificações repetidas viram ruído. COGA 4.6.1 "limitar interrupções". | [Kushlev et al., 2016](https://www.interruptions.net/literature/Kushlev-CHI16.pdf) **[Evidência]**; [COGA](https://www.w3.org/TR/coga-usable/) **[Diretriz]**; **[Relato]** | média |
| **Configuração obrigatória antes de usar; muitas opções e telas** | Abandono por complexidade; "organizar o app em vez da tarefa". COGA 4.6.3 "evitar conteúdo demais". | **[Relato]** Chen et al., r/ADHD; **[Diretriz]** | média |
| **Ações destrutivas sem desfazer; gestos escondidos como única via** | Ver D-006. | [NN/g](https://www.nngroup.com/articles/contextual-swipe/) **[Diretriz]** | média |
| **Conteúdo que se move ou muda sozinho** (reordenar itens sem aviso, animações longas) | COGA 4.5.1 e 4.9.1. | **[Diretriz]** | média |
| **Anúncios e elementos de distração** | COGA 4.6.1. (Análise de monetização é da P1, C3.) | **[Diretriz]** | média |
| **Cobranças e renovações pouco claras** | COGA 4.5.3 "avisar taxas no início da tarefa"; o "imposto TDAH" (assinaturas esquecidas) é conceito popular, não clínico ([add.org](https://add.org/adhd-tax/)). Escopo da P1 (C2). | **[Diretriz]** + **[Relato]** | média |
| **Gamificação obrigatória ou punitiva** | Relatos contraditórios: se existir, deve ser opcional e sem punição. | **[Relato]** + [Silverman & Barasch](https://www.colorado.edu/business/faculty-research/2023/04/19/or-track-how-broken-streaks-affect-consumer-decisions) | baixa a média |
| **Linguagem infantilizante, culpabilizante ou de "superpoder"** | Ver E3. | **[Relato]** + **[Inferência]** | média |

### 4.7 B7. Acessibilidade cognitiva: itens acionáveis

Base principal: W3C, [Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/) (Working Group Note, 29/04/2021; orientação complementar à WCAG 2.2, não obrigatória para conformidade) **[Diretriz]**. Complementos: [NN/g sobre deslize contextual](https://www.nngroup.com/articles/contextual-swipe/). Confiança: alta quanto ao conteúdo da diretriz; média quanto à aplicação ao TDAH (o COGA cobre deficiências cognitivas e de aprendizagem em geral).

| # | Item acionável para o app | Padrão COGA |
|---|---|---|
| 1 | Cada tela com um propósito claro e um título; a ação principal (adicionar item) sempre visível. | 4.2.1, 4.3.4 |
| 2 | Padrões familiares do sistema (Android/iOS); comportamento consistente entre telas. | 4.2.2, 4.2.3 |
| 3 | Controles identificáveis: toda ação disponível por um meio **visível**, não só por gesto. | 4.2.5 |
| 4 | Ícones que ajudam, sempre acompanhados do nome da lista (não só o ícone). | 4.2.7 |
| 5 | Textos curtos, literais, sem dupla negação; uma instrução por vez. | 4.4.1 a 4.4.5, 4.4.9 |
| 6 | Nada se move sem o usuário pedir (sem reordenar de surpresa; animações curtas e desligáveis). | 4.5.1, 4.9.1 |
| 7 | Sempre dá para voltar e **desfazer**. | 4.5.2, 4.5.5 |
| 8 | Nunca perder dados (salvar na hora já atende; manter também o texto digitado e não enviado). | 4.5.9 |
| 9 | Retorno claro e imediato a cada ação (item adicionado, concluído, apagado). | 4.5.10 |
| 10 | Limitar interrupções: nenhuma notificação, aviso ou pop-up que o usuário não pediu. | 4.6.1 |
| 11 | Caminhos críticos curtos: abrir → adicionar em 1 a 2 toques. | 4.6.2 |
| 12 | Evitar conteúdo demais na tela; permitir recolher seções (ex.: Concluídos). | 4.6.3 |
| 13 | Não depender da memória: sem senha/login obrigatório para começar; não exigir lembrar onde algo está. | 4.7.1, 4.7.5 |
| 14 | Lembretes como recurso de apoio, opcionais e configuráveis. | 4.8.7 |
| 15 | Ajuda fácil de achar (inclusive explicação dos gestos). | 4.8.5 |
| 16 | Personalização e simplificação (tema, reduzir animações/sons). | 4.9.3, 4.9.4 |
| 17 | Avisar custos e condições no início de qualquer compra. | 4.5.3 |
| 18 | Testar com usuários reais do público. | Seção de testes do COGA |

---

## 5. E2. Dados sensíveis (LGPD): levantamento

> O **parecer final** é do `seguranca-privacidade`. Aqui só organizo os pontos com fonte. Nada abaixo é parecer jurídico.

| Ponto | Texto/fonte | Rótulo | Observação para o parecer |
|---|---|---|---|
| Dado de saúde é **dado pessoal sensível** | LGPD art. 5º, II | Diretriz (lei) ([Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)) | Perguntar "você tem TDAH?" ou guardar diagnóstico/medicação seria coletar dado sensível. |
| Tratamento que **revele** dado sensível segue as regras de dado sensível | art. 11, §1º | Diretriz (lei) | **Ponto central:** se o app for "para TDAH", ter uma conta/perfil identificável nele, ou analytics identificável dentro dele, pode **revelar** condição de saúde por inferência. A interpretação cabe ao `seguranca-privacidade`. |
| Hipóteses legais para dado sensível são restritas; consentimento deve ser "específico e destacado" | art. 11, caput e I | Diretriz (lei) | Blog jurídico afirma que legítimo interesse não serve para dado sensível ([Confidata](https://confidata.com.br/blog/dados-sensiveis-lgpd-bases-legais-cuidados)); confirmar. |
| Vedado compartilhar dado sensível de saúde para vantagem econômica (com exceções) | art. 11, §4º | Diretriz (lei) | Relevante para SDKs de anúncios e analytics de terceiros. |
| Necessidade (mínimo necessário) | art. 6º, III | Diretriz (lei) | Favorece o desenho atual: tudo no aparelho, sem conta. |
| Anonimizado não é dado pessoal, salvo se reversível; dados usados para **perfil comportamental** de pessoa identificada são dado pessoal | art. 12, caput e §2º | Diretriz (lei) | Analytics por evento com ID persistente é **pseudonimizado**, não anonimizado ([Confidata](https://confidata.com.br/blog/lgpd-saude-prontuarios-pesquisa-dados-sensiveis)). |
| Crianças e adolescentes: melhor interesse | art. 14 | Diretriz (lei) | Reforça a premissa 18+. |
| Conceito aberto de dado pessoal | [FAQ ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/201105-faq-anpd-finalrev.pdf/@@download/file) | Diretriz | — |
| Guia da ANPD sobre **inferência** de dado sensível a partir de dados de uso | **não respondida**: não encontrei guia oficial específico nas buscas | — | Pedir ao `seguranca-privacidade`. |

**Cuidados sugeridos (a validar pelo `seguranca-privacidade`)** **[Inferência do pesquisador]**:
1. **Não perguntar** diagnóstico, medicação nem sintomas, nem mesmo no onboarding "para personalizar".
2. Manter **tudo local e sem conta** como padrão; se houver sincronização, tratar o conteúdo das listas como potencialmente sensível (pode conter "tomar remédio X", consultas médicas). O ícone "remédio" (`pill`) já sugere esse uso.
3. Analytics, se houver: **opt-in**, agregado, sem ID persistente, sem conteúdo das listas, sem SDK de anúncios.
4. Não usar a palavra "TDAH" em nomes de eventos, propriedades de usuário ou públicos de anúncio (evita inferência e segmentação).
5. Pesquisa primária (F2): consentimento específico, autodeclaração opcional, anonimização das transcrições, descarte em prazo definido.

## 6. E3. Estigma e ética

| Risco | Evidência / relato | Rótulo | Mitigação sugerida | Confiança |
|---|---|---|---|---|
| **Desinformação e banalização** do TDAH nas redes | Dos 100 vídeos mais populares sobre TDAH no TikTok, **52% foram classificados como enganosos** (71% deles atribuíam ao TDAH sintomas que aparecem em vários transtornos); média de ~3 milhões de visualizações por vídeo. | [Yeung et al., 2022 (Can J Psychiatry)](https://www.psypost.org/2022/03/misleading-videos-about-adhd-are-being-widely-disseminated-on-tiktok-study-finds-62705) **[Evidência]** | Não usar listas de "sinais de TDAH" nem quizzes no marketing; não sugerir que "se você esquece coisas, tem TDAH". | alta |
| Brasil: **onda de autodiagnóstico** é pauta da imprensa e de conselhos profissionais | Reportagens de 2023 a 2026 e posição do CRP contra estimular autodiagnóstico. | [O Liberal](https://www.oliberal.com/belem/tdah-sintomas-testes-para-autodiagnostico-on-line-apresentam-riscos-alertam-especialistas-1.712528); [Forbes Brasil, 2023](https://forbes.com.br/forbes-saude/2023/09/arthur-guerra-as-redes-sociais-estao-estimulando-o-autodiagnostico-de-transtornos-mentais/); [O POVO, 2025](https://mais.opovo.com.br/jornal/ciencia-e-saude/2025/08/10/nem-tudo-e-tdah.html) **[Relato/imprensa]** | Mesmo acima; não oferecer teste ou triagem (também é fora de escopo: diagnóstico). | média |
| **Marcas que "surfam" no tema** e são punidas | Meta e TikTok retiraram anúncios da Cerebral por alegações de saúde enganosas; anúncios da Done ligavam sintomas vagos ("sentir-se vazio") ao TDAH (2022). Empresas de telessaúde, não apps de lista. | [NBC News, 2022](https://www.nbcnews.com/tech/social-media/instagram-tiktok-cerebral-startup-ads-pulled-rcna13476) **[Relato/imprensa]** | Nenhuma alegação de saúde ("trata", "melhora sintomas", "clinicamente comprovado"); revisão do `seguranca-privacidade` antes de publicar textos de loja. | média |
| **Narrativa de "superpoder"** | Comunidade e autores criticam como "positividade tóxica" que apaga dificuldades; outros acham que empodera. Sem estudo sistemático do efeito. | [ADDitude](https://www.additudemag.com/what-is-your-greatest-strength-adhd-superpowers-toxic-positivity/); [Inflow (fornecedor)](https://www.getinflow.io/post/my-adhd-is-not-a-superpower) **[Relato]** | Tom neutro e respeitoso: nem "superpoder", nem "conserte seu cérebro". | média |
| **Infantilizar** (linguagem de criança, recompensas pueris, "parabéns!!!" a cada toque) | Público adulto; Chen et al. recomendam afirmar a cognição neurodivergente sem patologizar e dar controle ao usuário. | [Chen et al., 2026](https://arxiv.org/html/2603.17258v1) **[Relato qualitativo]** + **[Inferência]** | Microtextos adultos e sóbrios; celebração opcional e discreta. | média |
| **Prometer "cura" ou resultado** | Apps de TDAH em geral têm evidência fraca (seção 4.2); prometer efeito seria enganoso. | **[Evidência]** + **[Inferência]** | Prometer só o que o app faz ("anote rápido, uma lista por vez"). | alta |
| **Segmentar anúncios por diagnóstico** | Relato pessoal de anúncios de apps "para TDAH" após diagnóstico, com sensação de vigilância (essay em inkl; texto não acessível, só o resumo). | **[Relato]**, fonte não verificada integralmente | Não segmentar campanhas por condição de saúde; ver E2. | baixa |
| **Reforçar culpa** (estereótipo "preguiçoso", "desorganizado") | Ciclo autoestima-evitação (Newark & Stieglitz). | **[Evidência]** | Ver B6: nada de contadores de falha nem mensagens de cobrança. | média |
| **Tokenismo** (falar "para TDAH" sem ouvir pessoas com TDAH) | Chen et al. e COGA recomendam envolver usuários reais. | **[Relato + Diretriz]** | Pesquisa primária com adultos com TDAH no Brasil antes de assumir o posicionamento (decisão D2 na P3). | média |

**Como a comunidade reage a marcas que "surfam" no tema:** **parcialmente respondida.** Há evidência de reação de plataformas e imprensa a alegações enganosas (Cerebral/Done) e críticas da comunidade a "superpoder" e ao "imposto TDAH"; **não** encontrei estudo nem episódio documentado de boicote a um app de produtividade específico. Confiança: baixa a média.

---

## 7. Recomendações (para o `analista-ux`, o PO e a P3)

Todas são **propostas para testar**; nenhuma regra muda sem confirmação do usuário.

1. **D-006 (deslize):** propor ao usuário manter o deslize como **atalho**, mas acrescentar: (a) **desfazer** após apagar, (b) um meio **visível** para editar e apagar, (c) dica no primeiro uso. Confiança: média.
2. **D-004:** manter "salvar na hora", condicionado a **desfazer** (mesmo recurso do item 1). Confiança: média.
3. **D-003 (modo foco):** manter o "sem distração", mas testar **captura rápida sem sair do foco** e **contagem de pendentes no Início**. Não é uma mudança decidida; é hipótese de maior risco a validar na pesquisa primária. Confiança: média-baixa.
4. **D-008:** cor e ícone **pré-selecionados** na criação. Confiança: baixa-média.
5. **Lacunas para o backlog, nesta ordem de evidência:** desfazer → lembretes opcionais com alarme/pista saliente e controle do usuário → widget/compartilhar para o app → quebrar em passos → "recomeçar sem culpa". Recompensa, modo escuro e sincronização ficam como hipóteses de evidência fraca.
6. **Princípios "não fazer"** (B6) como regra de produto: sem sequências que zeram, sem atrasos em vermelho, sem notificações não pedidas, sem anúncios intrusivos, sem configuração obrigatória.
7. **Comunicação (E3):** nenhuma alegação de saúde, nenhum quiz ou lista de sintomas, tom adulto e neutro. Insumo para D2 (P3) e para o `seguranca-privacidade`.
8. **Dados (E2):** não perguntar diagnóstico; local e sem conta por padrão; analytics só opt-in e agregado. Parecer final: `seguranca-privacidade`.

## 8. Próximos passos e perguntas em aberto

- **Para a P3:** revisar B4 com as críticas de concorrentes da P1; usar B3/B5 em D1 (diferenciais) e F1 (métricas, ex.: retorno após 7 dias sem uso, uso de desfazer, taxa de apagar seguido de desfazer).
- **Para a pesquisa primária (F2), perguntas que esta P2 não conseguiu responder:**
  1. Relatos brasileiros (e de mulheres) sobre abandono de apps: **não respondida** (sem fontes verificáveis).
  2. O modo foco atrapalha a captura de ideias de outras listas? (teste do protótipo com tarefa de "lembrar de algo de outra lista").
  3. Descoberta do deslize e frequência de apagar por engano (teste de usabilidade).
  4. Que tipo de lembrete as pessoas não ignoram (estudo de diário curto).
- **Não respondidas nesta P2:** timers como funcionalidade isolada (sem estudo); guia da ANPD sobre inferência de dado sensível (não encontrado); efeito de modo escuro para TDAH (sem estudo).
- **Para o usuário (via PO):** confirmar as premissas Brasil + 18+; decidir se a pesquisa primária será feita.

## 9. Checklist da demanda P2

| Item | Situação |
|---|---|
| B1 literatura (memória de trabalho, iniciar tarefas, tempo, procrastinação, abandono) | respondido (abandono: evidência só indireta) |
| B2 estratégias com força da evidência | respondido (timers: não respondido, sem estudo isolado) |
| B3 comunidade (r/ADHD, r/adhdwomen, Brasil, avaliações) | parcial: r/ADHD e estudos qualitativos ok; r/adhdwomen e Brasil **não respondidos** (motivo na seção 4.3) |
| Heterogeneidade do TDAH | seção 4.0 |
| B4: 7 regras com parecer, justificativa, fonte, confiança | respondido (seção 4.4) |
| B5 lacunas ordenadas + itens novos | respondido |
| B6 práticas a evitar | respondido |
| B7 COGA em itens acionáveis | respondido (18 itens) |
| E2 levantamento LGPD | respondido (guia ANPD sobre inferência: não encontrado) |
| E3 estigma e ética, com mitigação | respondido (reação a marcas: parcial) |
| Fontes com link e data de acesso; rótulos e confiança | sim (acesso: 2026-11-04 para todas) |
| Delegação ao Ollama | **não realizada**: sem ferramenta de shell nesta execução |

## Fontes (todas acessadas em 2026-11-04)

**Evidência científica**
- Song P. et al. (2021). Prevalência de TDAH adulto persistente e sintomático. J Glob Health. https://www.jogh.org/documents/2021/jogh-11-04009.htm
- Vos M., Hartman C. (2022). The decreasing prevalence of ADHD across the adult lifespan confirmed. https://pmc.ncbi.nlm.nih.gov/articles/PMC9197091/
- Biederman J., Mick E., Faraone S. (2000). Am J Psychiatry 157(5). https://pubmed.ncbi.nlm.nih.gov/10784477/
- Faraone S. et al. (2006). Age-dependent decline of ADHD: meta-analysis. https://pubmed.ncbi.nlm.nih.gov/16420712/
- Cortese S. et al. (2018). Lancet Psychiatry 5(9). https://nottingham-repository.worktribe.com/output/945114
- Alderson R. et al. (2013). ADHD and working memory in adults: meta-analytic review. https://pubmed.ncbi.nlm.nih.gov/23688211/
- Memória prospectiva em adultos com TDAH. https://link.springer.com/article/10.1007/s12402-018-0273-x ; https://pmc.ncbi.nlm.nih.gov/articles/PMC3590133
- Marx I. et al. (2022). Altered perceptual timing in ADHD: meta-analysis. https://eprints.soton.ac.uk/456003
- Metcalfe et al. (2024). Time perception in ADHD across the lifespan. https://pesquisa.bvsalud.org/ses/resource/es/mdl-38145491
- Jackson J., MacKillop J. (2016). ADHD and monetary delay discounting: meta-analysis. https://pmc.ncbi.nlm.nih.gov/articles/PMC5049699
- Netzer Turgeman R., Pollak Y. Procrastinação e desatenção (n = 640). https://cris.huji.ac.il/en/publications/what-are-you-waiting-for-roles-of-motivation-goal-orientation-and/
- Bodalski E. et al. (2023). ADHD symptoms and procrastination in college students. https://mijn.bsl.nl/adhd-symptoms-and-procrastination-in-college-students-the-roles-/23602698
- Newark P., Stieglitz R. (2010). Therapy-relevant factors in adult ADHD. https://doc.rero.ch/record/317794?ln=it
- Newark P. et al. Self-esteem, self-efficacy and resources in adults with ADHD. https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_1765985508
- Safren S. et al. (2010). JAMA 304(8). https://www.eurekalert.org/news-releases/632583 ; https://anhoriga.se/Artiklar-och-rapporter/2010/cognitive-behavioral-therapy-vs-relaxation-with-educational-support-for-medication-treated-adults-with-adhd-and-persistent-symptoms-a-randomized-controlled-trial ; detalhe do módulo (secundário): https://www.drsharma.ca/?p=5352
- Solanto M. et al. (2010). Am J Psychiatry 167. https://psychiatryonline.org/doi/abs/10.1176/appi.ajp.2009.09081123
- Lopez P. et al. (2018). Cochrane CD010840. https://www.cochrane.org/evidence/CD010840_cognitive-behavioural-therapy-attention-deficit-hyperactivity-disorder-adhd-adults
- Moëll B. et al. (2015). Living SMART. Internet Interventions 2(1). https://doaj.org/article/1b7369c5f7174fb7a75c47bdf1fceb47 ; https://openarchive.ki.se/xmlui/handle/10616/46005
- Antshel K., McBride, Knouse L. (2025). J Atten Disord. https://journals.sagepub.com/doi/pdf/10.1177/10870547251384462
- Gabarron E. et al. (2025). Revisão guarda-chuva de intervenções digitais para TDAH. https://doaj.org/article/789ef3c13fd143468097858bb49f61e5
- Revisão de apps para TDAH (citada). https://www.frontiersin.org/articles/10.3389/fpsyt.2022.857304/full
- Nordby E. et al. (2022). SMS reminders, adultos com TDAH. Front Digit Health. https://www.frontiersin.org/journals/digital-health/articles/10.3389/fdgth.2022.821031/full
- Kushlev K., Proulx J., Dunn E. (2016). Silence your phones. CHI. https://www.interruptions.net/literature/Kushlev-CHI16.pdf
- Seery C. et al. (2025). Adult ADHD App. Internet Interventions 39. https://pmc.ncbi.nlm.nih.gov/articles/PMC11847728/
- Chen J., Meng Y., Nie K. (2026). "Not Just Me and My To-Do List". arXiv 2603.17258 (aceito no CSCW 2026, segundo os autores). https://arxiv.org/html/2603.17258v1
- Gawrilow C., Gollwitzer P. (2008). Implementation intentions in ADHD. https://www.socmot.uni-konstanz.de/sites/default/files/08_Gawrilow_Gollwitzer_Implementation_intentions_facilit.pdf ; https://apsard.org/?p=4314
- Luman M. et al. (2005). Reinforcement contingencies on AD/HD. https://dissem.in/p/39143171/luman-m-oosterlaan-j-sergeant-ja-the-impact-of-reinforcement-contingencies-on-adhd-a-review-and-theoretical-appraisal-clin-psychol-rev-25-183-213
- Revisão do modelo de Barkley. https://neurologia.com/articulo/2004364/eng
- Perfis sensoriais em adultos com TDAH. https://pure.psu.edu/en/publications/sensory-profiles-in-adults-with-and-without-adhd/
- Silverman J., Barasch A. (2023). On or Off Track. J Consumer Research 49(6). https://www.colorado.edu/business/faculty-research/2023/04/19/or-track-how-broken-streaks-affect-consumer-decisions
- Yeung A., Ng E., Abi-Jaoude E. (2022). TikTok e TDAH. Can J Psychiatry. https://www.psypost.org/2022/03/misleading-videos-about-adhd-are-being-widely-disseminated-on-tiktok-study-finds-62705
- Pré-print sobre *body doubling* em RV (2025). https://arxiv.org/html/2509.12153v1

**Diretrizes e leis**
- W3C (2021). Making Content Usable for People with Cognitive and Learning Disabilities. https://www.w3.org/TR/coga-usable/
- Li A. (2017). Using Swipe to Trigger Contextual Actions. Nielsen Norman Group. https://www.nngroup.com/articles/contextual-swipe/
- Lei 13.709/2018 (LGPD). https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
- ANPD, perguntas frequentes. https://www.gov.br/anpd/pt-br/centrais-de-conteudo/201105-faq-anpd-finalrev.pdf/@@download/file
- Confidata (blog jurídico, secundário). https://confidata.com.br/blog/dados-sensiveis-lgpd-bases-legais-cuidados ; https://confidata.com.br/blog/lgpd-saude-prontuarios-pesquisa-dados-sensiveis

**Relatos de comunidade e imprensa**
- r/ADHD (snapshot 2026-03-13). https://reddit.sentinel-team.org/posts/1rn77k0/snapshots/2026-03-13T19%3A10%3A13.708674Z
- r/ADHD, lembretes (snapshot 2026-04-03; autor desenvolve ferramenta). https://reddit.sentinel-team.org/posts/1sau2f6/snapshots/2026-04-03T16%3A51%3A00.928384Z
- r/ADHD, "What ADHD apps do you use?" (2024-08). https://cal1.lr.ggtyler.dev/r/ADHD/comments/1ervz6i/what_adhd_apps_do_you_use/li2lm9g/?context=3
- HealthUnlocked, adult ADHD. https://healthunlocked.com/adult-adhd/posts/150866960/to-do-list-update
- Medical News Today, *body doubling*. https://www.medicalnewstoday.com/articles/body-doubling-adhd
- NBC News (2022), Cerebral/Done. https://www.nbcnews.com/tech/social-media/instagram-tiktok-cerebral-startup-ads-pulled-rcna13476
- ADDitude, "superpoder". https://www.additudemag.com/what-is-your-greatest-strength-adhd-superpowers-toxic-positivity/
- Inflow (fornecedor), "ADHD is not a superpower". https://www.getinflow.io/post/my-adhd-is-not-a-superpower
- ADD.org, "ADHD tax". https://add.org/adhd-tax/
- O Liberal (CRP e autodiagnóstico). https://www.oliberal.com/belem/tdah-sintomas-testes-para-autodiagnostico-on-line-apresentam-riscos-alertam-especialistas-1.712528
- Forbes Brasil (2023). https://forbes.com.br/forbes-saude/2023/09/arthur-guerra-as-redes-sociais-estao-estimulando-o-autodiagnostico-de-transtornos-mentais/
- O POVO+ (2025). https://mais.opovo.com.br/jornal/ciencia-e-saude/2025/08/10/nem-tudo-e-tdah.html
