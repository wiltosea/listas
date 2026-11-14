# PO-001: Pesquisa TDAH e mercado (relatório final, P3)

- **História:** [PO-001](../produto/historias/PO-001-refinamento-produto-tdah.md) · **Plano:** [PO-001 (lider-design)](../design/planos/PO-001-refinamento-produto-tdah.md), seção 3, "P3 – versão final"
- **Tipo:** síntese de pesquisa secundária (benchmark, literatura, comunidade, regras), com coleta complementar curta
- **Status:** concluída. Aguarda a conferência do `lider-design` contra os critérios 1 a 5.
- **Data:** 2026-11-05 · **Autor:** `pesquisador-design`
- **Entradas (nesta ordem de prevalência):** [parecer do `seguranca-privacidade`](../seguranca/privacidade/PO-001-parecer-posicionamento-tdah.md) (prevalece em E1/E2), [P1: mercado e monetização](PO-001-p1-mercado-monetizacao.md) e [P2: TDAH e evidências](PO-001-p2-tdah-evidencias.md). Ambas foram aprovadas pelo `lider-design` em 2026-11-05.
- **Premissas (ainda sem resposta do usuário):** Brasil prioritário com referências globais, adultos (18+), todos os modelos de monetização avaliados.

**Rótulos:** **[Ciência]** = evidência científica · **[Mercado]** = dado de mercado (lojas, relatórios, páginas oficiais) · **[Comunidade]** = relato de comunidade ou avaliação de usuário · **[Diretriz]** = norma ou guia técnico (W3C, lei, política de loja) · **[Inferência]** = conclusão do pesquisador. A confiança vem como **alta / média / baixa** em cada conclusão.

As fontes de P1, P2 e do parecer foram acessadas em 2026-11-04 e estão listadas nesses documentos. As fontes novas desta P3 foram acessadas em **2026-11-05** (seção 10).

---

## 0. Resumo executivo

**Principais achados**
1. **Há espaço, mas é um nicho com teto baixo.** No Brasil, entre ~4 e ~10 milhões de adultos podem ter TDAH (estimativa por faixa, confiança média para a ordem de grandeza). Mas a "lista simples" já é atendida de graça por Google Keep, Google Tarefas e Microsoft To Do (nota 4,8 no Google Play, até mais de 1 bilhão de downloads). Na categoria Produtividade, a conversão para pagante fica perto de 2% no freemium (1,5% na América Latina) e só 4–5% dos usuários continuam ativos depois de 30 dias. **A retenção é o gargalo.** [Mercado] Confiança: média.
2. **O que falta no mercado é a combinação**, não uma função isolada: listas simples, pt-BR nativo, Android de primeira linha, preço honesto em real e cuidado com quem se distrai. Os apps de TDAH são agendas visuais (Tiimo, Structured), programas caros em inglês (Inflow) ou IA (Goblin Tools). No Google Play BR, o Tiimo e o Structured recebem críticas por terem **menos recursos no Android** e por cobrar **funções básicas**. Os apps em pt-BR sobre TDAH encontrados são pequenos ou de conteúdo e autoteste, e nenhum é uma lista simples com base relevante. [Mercado + Comunidade] Confiança: média.
3. **A ciência apoia externalizar e capturar rápido**, mas não sustenta nenhuma promessa de efeito: os apps "para TDAH" têm evidência fraca, e o que funciona são pacotes de terapia nos quais listas e lembretes são só componentes. Nas comunidades, o padrão de abandono se repete: configuração pesada, depender de "lembrar de abrir o app", notificações que viram ruído e **culpa** com o acúmulo. [Ciência + Comunidade] Confiança: média.
4. **Regras atuais (B4 revisado):** salvar na hora, adição rápida e entrar direto na lista são **apoiadas** (salvar na hora com a condição de existir "desfazer"). O deslize sem alternativa visível e sem desfazer é **contrariado**. Modo foco e Concluídos ficam **sem evidência**. Cor e ícone: **apoiada em parte**. O mercado reforça a dúvida sobre o modo foco: os concorrentes de TDAH têm caixa de entrada para captura. Confiança: média a baixa.
5. **Risco regulatório:** fica baixo enquanto o app for "simples, para quem se distrai fácil", não fizer alegação de saúde e nenhum dado identificável sair do aparelho. Ele sobe muito com "app para TDAH" no nome, com qualquer alegação de efeito ou com SDK de analytics ou anúncios (parecer do `seguranca-privacidade`, que prevalece).

**Recomendações (resumo)**
- **Posicionamento (D2):** "simples, para quem se distrai fácil", com TDAH só como complemento na descrição longa. A expressão "pensado com pessoas com TDAH" só pode ser usada depois da pesquisa primária (F2). Esta recomendação coincide com a do parecer. Confiança: média.
- **Diferenciais (D1):** (1) privacidade e confiança verificáveis (offline, sem conta, sem anúncios, "nenhum dado coletado"); (2) preço honesto em real, com núcleo completo grátis e compra única; (3) captura sem atrito e "sem culpa" como princípios de produto; (4) Android de primeira linha em pt-BR. "Simplicidade" sozinha não é diferencial. Confiança: média a baixa (nada validado com usuários).
- **Monetização:** sem anúncios; núcleo grátis generoso; extras por compra única ou vitalício. Assinatura só se houver nuvem. Confiança: média.
- **Mudanças de regra para o usuário avaliar (via PO, depois do `analista-ux`):** desfazer + alternativa visível ao deslize (D-006/D-004); testar captura rápida e contagem de pendentes (D-003); cor e ícone pré-selecionados (D-008).
- **Métricas (F1):** começar pelo que não exige SDK (consoles das lojas, notas, pesquisa primária). O analytics opt-in sem ID depende da decisão 2 do parecer.
- **Próximo passo de maior valor:** a pesquisa primária enxuta (F2): 6 a 8 sessões de entrevista com teste do protótipo, com adultos brasileiros com TDAH. Ela fecha as maiores lacunas (relatos brasileiros, modo foco, deslize, disposição a pagar) e é o lastro exigido para a frase "pensado com pessoas com TDAH".

---

## 1. Pergunta de pesquisa

- **O que queremos saber:** se um app de listas simples em pt-BR pode ser comercialmente viável no Brasil e funcionar melhor para adultos com TDAH. Para isso: mercado e concorrentes (A), necessidades e evidências sobre TDAH (B), monetização (C), diferenciais e posicionamento (D), riscos (E) e próximos passos de pesquisa (F).
- **Decisões que apoia:** `visao.md` refinada, backlog do MVP e roadmap (critério 6, PO); propostas de mudança de regra que o usuário confirma ou rejeita (critério 7); parecer curto do `analista-ux` (plano, 1.2).

## 2. Método

- **Síntese** de P1, P2 e do parecer, na ordem de prevalência definida pelo plano (seção 6): onde P1 ou P2 divergem do parecer em E1/E2, prevalece o parecer, e esta síntese cita a seção dele.
- **Coleta complementar curta (lacunas da seção 7.1 do plano), em 2026-11-05:**
  - **Google Play Brasil:** foram lidas as fichas públicas (`hl=pt_BR&gl=BR`) de 9 apps da tabela A4 e de 4 apps em pt-BR sobre TDAH achados na busca "tdah" da loja. Foram registrados nota, número de avaliações, faixa de downloads, data de atualização e as 3 avaliações em destaque que a página mostra. A coleta foi feita com `curl` e a extração por script, sem login.
  - **Relatos brasileiros em pt-BR:** as avaliações em destaque no Google Play BR estão em português e são de 2018 a 2026. O Reclame Aqui recusou o acesso (HTTP 403) e o feed público de avaliações da App Store BR veio vazio para Tiimo, Structured, Routinery e Todoist.
  - **C3 (anúncios × distração):** busca de literatura sobre estímulos irrelevantes e distração em adultos com TDAH.
  - **F1:** conferência das métricas que os consoles das lojas oferecem sem SDK.
- **Delegação ao Ollama** (`scripts/ollama.sh`, modelo `qwen3:8b`): extração das tabelas de risco de P1, P2 e parecer; extração das listas de decisões e de perguntas não respondidas; rascunhos de resumo dos blocos A, B (B1–B3, B5–B6) e C, uma seção por chamada; classificação das avaliações do Google Play por tema; revisão ortográfica por seção. Todo resultado foi conferido contra o texto de origem (ver seção 11). B4 revisado, D1, D2, recomendações e conclusões de risco **não** foram delegados.

### Limitações
1. **Nenhum dado primário.** Nenhuma regra nem diferencial foi testado com adultos brasileiros com TDAH. Tudo que é sobre "o público" é ciência sobre déficits, diretriz ou relato estrangeiro.
2. **Google Play:** a página mostra só 3 avaliações em destaque, escolhidas pelo algoritmo da loja. Isso é amostra de conveniência, não representativa. Também não foi possível confirmar se a nota e a contagem exibidas com `gl=BR` são só do Brasil ou globais.
3. **Brasil:** continuam sem fonte o tamanho do mercado em R$, a base ativa por app, a conversão e a retenção no país e a disposição a pagar (relatórios pagos ou dado inexistente).
4. As limitações de P1 (seção 3) e P2 (seção 3) continuam valendo.

---

## 3. Materiais: plano de pesquisa primária (F2)

> **Para o usuário decidir se executa.** Nada aqui foi aplicado. Este plano cumpre o item F2 do épico e o item 5 da demanda P3.

### 3.1 Objetivo e decisões que apoia

| # | Pergunta | Origem | Decisão que apoia |
|---|---|---|---|
| Q1 | Por que adultos brasileiros com TDAH abandonam apps de tarefas? É igual ao que os relatos em inglês dizem? Recrutar mulheres. | P2 §8 (1); lacuna 7.1 | Diferenciais (D1), backlog |
| Q2 | O modo foco atrapalha a captura de algo de outra lista? | P2 §8 (2); B4 D-003 | Mudança em D-003 |
| Q3 | As pessoas descobrem o deslize? Com que frequência apagam algo sem querer? | P2 §8 (3); B4 D-006 | Mudança em D-006/D-004 |
| Q4 | Que tipo de lembrete as pessoas não ignoram? | P2 §8 (4); B5 #2 | Lembretes no backlog |
| Q5 | Disposição a pagar, preferência entre grátis, compra única, vitalício e assinatura, e âncoras de preço em R$ | P1 C2, C4 e §7 | Modelo de negócio |
| Q6 | Como o público reage às 3 frases de posicionamento (alcance, estigma, confiança)? | D2 desta P3 | Posicionamento |

### 3.2 Método e por que este método
- **Núcleo (recomendado): 6 a 8 sessões individuais remotas de 60 min**, com entrevista semiestruturada (20 min), teste moderado do protótipo publicado (30 min) e um questionário curto (10 min). **Por quê:** com 5 a 8 participantes já aparecem os principais problemas de usabilidade e os padrões de abandono. As perguntas Q1 a Q3 pedem observação de comportamento, não opinião. [Inferência]
- **Opcional A:** questionário on-line em comunidades (Q5, Q6), com cerca de 100 respostas para estimar proporções com margem de ±10 p.p. (95%). Isso é amostra de conveniência: serve para dar direção, não para inferir sobre a população. [Inferência]
- **Opcional B:** diário de 7 dias com 4 a 5 participantes sobre lembretes (Q4), só se lembretes entrarem no backlog.
- **Opcional C (sem participantes):** coleta manual no Google Play BR das 10 avaliações de 1–2 estrelas mais úteis de Google Keep, Google Tarefas, Microsoft To Do, TickTick, Todoist, Tiimo e Structured, filtrando por nota no app da loja. É o roteiro de coleta oferecido pela P1 (§7, sugestão 1) e completa a seção 4.1.1.

### 3.3 Perfil e recrutamento
- **Critérios:** 18 anos ou mais, morar no Brasil, usar Android no dia a dia (pelo menos 6 dos 8; 1 ou 2 com iPhone para comparar), **se identificar** como pessoa com TDAH (com diagnóstico ou não) e ter tentado usar algum app de tarefas ou lista nos últimos 12 meses.
- **Diversidade:** pelo menos metade mulheres; idades de 18 a 50; com e sem uso atual de medicação **sem perguntar qual** (só para equilibrar a amostra, e com resposta opcional); pelo menos 2 pessoas que abandonaram apps de tarefa.
- **Não pedir** laudo, tipo de TDAH, medicação, comorbidades nem dados de saúde além da autodeclaração opcional (parecer §4, conclusão 4).
- **Onde recrutar:** rede do dono do produto; comunidades e grupos brasileiros sobre TDAH, só com autorização dos moderadores; associações de pacientes (a confirmar). Incentivo sugerido: vale-presente de valor modesto [Inferência, sem fonte de mercado].
- **Questionário de triagem:** 5 perguntas (idade ≥ 18; estado; sistema do celular; autodeclaração opcional; último app de tarefas usado e se ainda usa). Os dados da triagem dos não selecionados são descartados ao fim do recrutamento.

### 3.4 Roteiro resumido

**Entrevista (20 min)**
1. Como você lembra o que precisa fazer hoje? Me mostre (se quiser) onde anota.
2. Conte sobre o último app de tarefas ou lista que você parou de usar. O que aconteceu? Quando percebeu que tinha parado?
3. Quando uma ideia surge no meio de outra coisa, o que você faz com ela?
4. Lembretes: algum funcionou de verdade? Quais você ignora?
5. Já pagou por um app desse tipo? Como foi (renovação, cancelamento)?

**Teste do protótipo (30 min, pensando em voz alta, sem dicas)**

| Tarefa | Critério de sucesso | O que observar |
|---|---|---|
| T1. Crie uma lista "Mercado" e adicione 5 itens | Lista criada e 5 itens adicionados sem ajuda | Uso do Enter × "+", tempo, escolha de cor e ícone (hesitação) |
| T2. Dentro de "Mercado", você lembra que precisa "ligar para o dentista". Anote isso onde faria sentido | Registro feito em algum lugar sem perder o item | Se sai da lista, se anota em "Mercado" mesmo, se desiste (Q2) |
| T3. Corrija o texto de um item | Edição concluída sem ajuda em até 2 min | Se descobre o deslize; quantas tentativas (Q3) |
| T4. Apague um item e depois traga ele de volta | Apagar: sucesso. Trazer de volta: o protótipo não tem desfazer, então registrar a reação | Apagamentos acidentais; frustração (Q3) |
| T5. Marque 2 itens como feitos e depois encontre-os | Encontra a seção "Concluídos" | Percepção de retorno ao concluir |
| T6. Volte ao início e diga quantas coisas faltam em outra lista | Resposta correta | Se precisa entrar na lista; visibilidade (Q2) |

**Questionário pós-teste (10 min)**
- **UMUX-Lite** (2 itens) ou **SUS** (10 itens). Referência: SUS médio = 68, com base em 500 estudos ([MeasuringU](https://measuringu.com/sus/)) [Mercado].
- **Preço (Q5):** preferência entre grátis com extras pagos, compra única, vitalício e assinatura; e 4 perguntas de faixa de preço (barato demais, barato, caro, caro demais) para extras como sincronização e temas. Mostrar como âncoras as faixas da P1 (vitalício por cerca de R$ 149,90 no Structured; mensal de R$ 9,90 a R$ 14,90).
- **Posicionamento (Q6):** mostrar as 3 frases do D2 em ordem aleatória. Perguntar: qual faria você instalar? Alguma incomoda ou expõe você? Em qual confia mais?

### 3.5 Cuidados de privacidade e ética (do parecer: §4, conclusão 4; R8; §7, item 5)
- **Termo de consentimento** específico e destacado, em linguagem simples: finalidade, o que será coletado, gravação (consentimento separado), direito de desistir a qualquer momento sem prejuízo, contato. **O termo passa por revisão jurídica antes do uso ⚖️.**
- **Minimização:** só a autodeclaração opcional; nada de diagnóstico, medicação ou sintomas. O que o participante contar sobre saúde por conta própria **não** vai para a síntese de forma identificável.
- **Pseudonimização:** códigos P01 a P08. A planilha que liga código a contato fica separada, com acesso restrito ao dono do produto.
- **Guarda e descarte:** gravações e transcrições em local com acesso restrito; descarte das gravações em prazo definido no termo (sugestão: 90 dias depois da síntese) e da planilha de contato ao fim do estudo. Só a síntese anonimizada fica em `docs/research/`.
- **Ferramentas:** transcrições só vão para qualquer modelo (inclusive o Ollama local) **depois** de anonimizadas, conforme `docs/processo/delegacao-ollama.md`.
- **Lastro:** a frase "pensado com pessoas com TDAH" **só pode ser usada se este estudo (ou outro equivalente) acontecer** e ficar registrado na pasta de lastro (parecer §5.2 e §5.4; CDC art. 36, p.ú.). Sem F2, a frase fica proibida.
- Só adultos (18+). Se surgir participante menor de idade, encerrar e descartar.

### 3.6 Esforço estimado [Inferência]
| Etapa | Esforço |
|---|---|
| Preparar (termo + revisão jurídica, triagem, roteiro final, piloto com 1 pessoa) | ~1 semana |
| Recrutar | 1 a 2 semanas |
| Sessões (8 × 60 min + 30 min de notas) | ~12 h, em 1 a 2 semanas |
| Síntese (o `pesquisador-design` analisa as notas anonimizadas que o dono trouxer) | 2 a 3 dias |
| Opcionais A/B/C | +1 semana cada (C: ~3 h) |

---

## 4. Achados por bloco

> Resumo com remissão. Os detalhes, tabelas completas e fontes estão em P1 e P2, nas seções indicadas.

### 4.1 Bloco A: mercado e concorrentes

Detalhes, tabelas e fontes: [P1, bloco A](PO-001-p1-mercado-monetizacao.md).

| Pergunta | Resposta resumida | Rótulo | Confiança |
|---|---|---|---|
| **A1** Tamanho do mercado e público | Apps de to-do no mundo: US$ 0,5 bi a US$ 1,25 bi em 2025, com crescimento de 8% a 12,5% ao ano (estimativas divergentes). Brasil: **sem número público em R$** (relatórios pagos); o país foi o 3º em downloads de apps em 2024. Android tem 72% a 79% dos aparelhos (2025–2026). TDAH adulto: 2,58% persistente e 6,76% sintomático no mundo (Song et al., 2021); 4,4% a 4,5% nas coortes de Pelotas. **Público potencial: ≈ 3,9 a 10,3 milhões de adultos no Brasil** (≈ 2,8 a 8,2 milhões com Android). É população, não mercado endereçável. | [Mercado] + [Ciência]; cálculo [Inferência] | média (ordem de grandeza), baixa (número exato) |
| **A2** Apps mais usados no Brasil | A "lista simples" é atendida por apps grátis de plataforma (Google Keep, Google Tarefas, Apple Lembretes, Microsoft To Do) e por blocos de notas genéricos. O top grátis de Produtividade do Google Play BR é dominado por assistentes de IA. Todoist, TickTick e Any.do ficam fora do top 100 de downloads. No Google Play: Keep com 1 bi+ downloads; Tarefas, To Do, Todoist, TickTick e Any.do com 10 mi+ cada (4.1.1). | [Mercado] | média |
| **A3** Apps para TDAH ativos em 2026 | Tiimo, Structured, Goblin Tools, Routinery, Inflow (comprado pela Cerebral em 03/2026), Llama Life, Lunatask, Amazing Marvin, Focus Bear e Sunsama estão ativos. Só Tiimo, Structured e Routinery estão em pt-BR. **Correção desta P3:** há apps em pt-BR sobre TDAH no Google Play (conteúdo, autoteste, um planejador com IA de base mínima), mas nenhum é um app de listas simples com base relevante (4.1.1). | [Mercado] | média |
| **A4** Tabela comparativa | **17 apps, 10 voltados ou populares no público TDAH**, com preço em R$ e US$, modelo, plataformas, pt-BR, funções, nota na App Store BR e críticas (P1 A4). Esta P3 acrescenta notas, downloads e avaliações do **Google Play BR** para 10 deles (4.1.1). | [Mercado] + [Comunidade] | média |
| **A5** Lacunas e espaço | As lacunas são: funções básicas atrás do paywall; renovação e cancelamento difíceis; excesso de recursos e configuração; apps de TDAH caros, em inglês ou só no iPhone (e, pelo Play BR, com Android inferior); IA que não entrega. **Há espaço como nicho**, com três condições: simplicidade mais algo que os grátis não fazem bem para esse público; preço justo e transparente; aceitar o teto de receita baixo. | [Comunidade] + [Mercado]; conclusão [Inferência] | média |

#### 4.1.1 Complemento da P3: Google Play Brasil (lacuna 7.1)

Fichas públicas do Google Play BR, acessadas em **2026-11-05** (links na seção 10). As notas e as contagens são as exibidas com `hl=pt_BR&gl=BR`; não confirmamos se são só do Brasil. "Avaliações em destaque" = as 3 que a página mostra, em pt-BR, com a data. Amostra pequena e escolhida pela loja. [Mercado] para os números, [Comunidade] para as avaliações.

| App | Nota Play | Nº de avaliações | Downloads | Atualizado em | Avaliações em destaque (tema, data) |
|---|---|---|---|---|---|
| Google Keep | 4,8 | 2.305.379 | 1 bi+ | 02/11/2026 | Lentidão ao digitar (28/05/2025); falta de pastas (26/12/2024); vinculação à conta Google vista como "invasiva" (31/08/2026) |
| Google Tarefas | 4,8 | 533.677 | 10 mi+ | 29/10/2026 | Notificação para tomar remédio não disparou (20/07/2026); concluídos difíceis de ver, "rolar até o final da página" (29/08/2026); pedido de bloqueio do app (16/09/2026) |
| Microsoft To Do | 4,8 | 419.705 | 10 mi+ | 22/10/2026 | Elogio: a notificação lembra "tarefas pequenas que deixo passar" (14/07/2026); elogio à sincronização (06/05/2026); falta visão de calendário (07/02/2024) |
| Todoist | 4,9 | 270.556 | 10 mi+ | 03/11/2026 | Premium caro "por ser em dólar" para brasileiros (30/05/2019); widgets no plano grátis como diferencial (27/04/2022); recorrência por linguagem natural difícil de lembrar, "pq esqueço" (06/02/2021) |
| TickTick | 4,8 | 141.416 | 10 mi+ | 23/10/2026 | Elogios: a versão grátis atende o essencial (07/07/2026); "sem discursos motivacionais, sem firulas" (31/07/2026) |
| Any.do | 4,7 | 421.903 | 10 mi+ | 25/10/2026 | Elogio: "minimalista", mostra a quantidade de tarefas por dia, "deslizar as tarefas rapidamente" (08/09/2026); queria **pagamento único** em vez de assinatura e diz que o app "perdeu a simplicidade" (11/01/2019); paga, mas funções falham (05/11/2018) |
| **Tiimo** | 4,9 | 3.273 | 100 mil+ | 29/10/2026 | **Android inferior ao iOS** (sem widgets nem alarmes) (22/07/2026); **versão grátis cada vez mais reduzida** (24/08/2026); elogio genérico (13/09/2026) |
| **Structured** | 4,7 | 26.282 | 1 mi+ | 27/10/2026 | **Recorrência paga**, "um recurso BÁSICO" (21/06/2026); **Android com menos recursos que o iOS** (23/11/2023; 12/04/2024) |
| **Goblin Tools** | 4,8 | 1.348 | 100 mil+ | 22/08/2026 | Elogios a **dividir tarefas em mini passos** (28/05/2026; 12/11/2023); pedido de integração com WhatsApp e Google Agenda (29/05/2026) |
| **Inflow** | não exibida | não exibido | 100 mil+ | 24/08/2026 | Ficha sem avaliações visíveis |

Routinery: a ficha Android não foi localizada pela busca da loja nesta coleta.

**Leitura** [Inferência]:
- **Android em segundo plano nos apps de TDAH** (Tiimo, Structured) é uma crítica de usuários brasileiros de 2023 a 2026. Reforça o diferencial "Android de primeira linha" (D1). Confiança: média (3 relatos, 2 apps).
- **Paywall em função básica** (Structured: recorrência; Tiimo: grátis reduzido) e **vontade de pagamento único** (Any.do) aparecem em pt-BR, confirmando A5/C2 da P1 com relatos brasileiros. Confiança: média.
- **Os apps grátis dos grandes têm nota alta e base enorme** no Android. As críticas visíveis são de desempenho, organização e conta Google, não de complexidade. Isso confirma o risco R1/E4: competir em "lista grátis" é inviável. Confiança: média.
- Há sinais que pesam nas regras: elogio ao **deslize** como atalho (Any.do) e crítica a **concluídos escondidos** (Google Tarefas). Ver B4. Confiança: baixa (relatos isolados).

**Apps em pt-BR sobre TDAH no Google Play (correção da P1, A3)** [Mercado, 2026-11-05]. A P1 não achou app comercial brasileiro ativo voltado ao TDAH; a busca direta na loja, que a P1 deixou pendente, achou:

| App (desenvolvedor) | O que é (pela descrição) | Downloads · nota | Atualizado |
|---|---|---|---|
| "TDAH Adultos - FOCO" (Moorland Labs) | "Copiloto inteligente" com IA "desenvolvido especificamente para TDAH em adultos"; divide tarefas em passos | 100+ · sem nota | 13/09/2026 |
| "TDAH" (Renan Sigolo Ferreira) | Conteúdo e dicas; **"Diagnósticos e Testes incluindo o ASRS 1.1"**; reconhecimento facial de humor por IA | 100 mil+ · 4,4 (391) | 25/08/2026 |
| "Mundo TDAH" (Neuroentrelaçar) | Plataforma de aulas e trilhas, com login | 1 mil+ · sem nota | 29/10/2026 |
| "Teste TDAH: triagem adultos" (VadéApps) | Autoteste de triagem | 10 mil+ · 4,7 (116) | 18/09/2026 |

- A origem (Brasil ou não) dos desenvolvedores não foi verificada; o que se confirmou é que os apps estão **em pt-BR**.
- **Correção:** existem apps em pt-BR sobre TDAH ativos em 2026, mas são de conteúdo, autoteste ou um planejador com IA de base mínima (100+). **Nenhum é um app de listas simples com base relevante.** O espaço de "primeiro local" continua aberto, mas não está vazio. Confiança: média.
- **Sinal de risco (E3):** os autotestes populares e as alegações como "córtex pré-frontal externo" são exatamente o que o parecer classifica como proibido ou de risco (§2, §5.2). Uma avaliação de 30/07/2026 no app de autoteste mostra o efeito descrito na P2 (E3): "agora acho que tenho mesmo, pois eu marquei 14 de 18". Outra, de 07/07/2026, assinada por alguém que se diz psicólogo, chama o teste de "sem validade". [Comunidade] Confiança: média.

### 4.2 Bloco B: TDAH, listas e tarefas

Detalhes, tabelas e fontes: [P2, bloco B](PO-001-p2-tdah-evidencias.md). **TDAH não é um grupo homogêneo** (P2 §4.0): nos adultos, desatenção e esquecimento tendem a pesar mais que a hiperatividade; há subdiagnóstico em mulheres; ferramentas de organização têm valor também para quem toma medicação. O produto não pode presumir diagnóstico nem tratamento.

#### 4.2.1 B1: dificuldades (literatura)
| Dificuldade | Achado | Força | Confiança |
|---|---|---|---|
| Memória de trabalho | Déficit moderado em adultos (meta-análise de 38 estudos, Alderson et al., 2013) | forte | alta |
| Memória prospectiva | Prejuízo grande em tarefas **baseadas em tempo**; desempenho melhor quando há uma pista saliente | fraca a moderada | média |
| Percepção do tempo | Déficits de temporização (meta-análise de 55 estudos; poucos dados só de adultos) | moderada | média |
| Recompensa adiada | Desconto maior de recompensas futuras (meta-análise, N = 3.913) | forte (idades mistas) | média |
| Procrastinação, autoestima | Desatenção associada à procrastinação, mediada por regulação emocional; ciclo culpa-evitação | fraca a moderada | média |
| Abandono de ferramentas | **Sem estudo quantitativo** com apps de tarefas; só indícios indiretos | fraca | baixa |

[Inferência, confiança média] Para um app de listas, pesam mais: a captura precisa ser imediata (memória de trabalho); a lista não ajuda se a pessoa não lembra de olhá-la (memória prospectiva); o retorno precisa ser imediato; e o app não pode virar um "lembrete de fracasso".

#### 4.2.2 B2: estratégias com evidência
- **Externalizar (listas, agenda) e quebrar tarefas** têm evidência **como componentes de pacotes de terapia** (TCC: Safren et al., 2010; terapia metacognitiva: Solanto et al., 2010; curso para usar apps do smartphone: Moëll et al., 2015). Força moderada. [Ciência]
- **Apps "para TDAH" em geral:** eficácia **inconclusiva** (revisão guarda-chuva, Gabarron et al., 2025). [Ciência] Confiança alta de que a evidência é fraca.
- **Lembretes por SMS** não melhoraram a adesão (Nordby et al., 2022). **Notificações** aumentam a desatenção na população geral (Kushlev et al., 2016). [Ciência]
- *Body doubling*, recompensas em app e planos "se-então" em adultos: evidência fraca ou ausente. **Timers isolados: não respondida** (sem estudo).
- [Inferência, confiança alta] O app pode **oferecer as ferramentas** que as terapias ensinam a usar, mas **não pode alegar efeito terapêutico** (parecer §2 e §5.2).

#### 4.2.3 B3: por que apps funcionam ou são abandonados (comunidade)
Fontes: r/ADHD (2024–2026), Chen et al. (2026, qualitativo, 42 adultos), Seery et al. (2025). Todos [Comunidade]; viés anglófono.
- **Ciclo novidade → abandono:** usa por 1 a 3 semanas e para; trocar de app reinicia a empolgação.
- **Depender de "lembrar de abrir":** preferem algo visível sem abrir nada (widget, quadro branco).
- **Configuração pesada:** "mais tempo organizando o app do que fazendo a tarefa".
- **Culpa com o acúmulo** de tarefas não feitas, que leva a evitar o app.
- **Notificações viram ruído**; alarmes que exigem ação funcionam melhor.
- Também aparecem: captura instantânea (voz), variação diária de energia, estrutura social e gamificação que divide opiniões.
- **Relatos brasileiros:** a P2 não achou fontes. **Esta P3 acrescentou** avaliações em pt-BR do Google Play (4.1.1). São usuários em geral, não identificados como pessoas com TDAH. Confiança: média para os padrões, baixa para generalizar ao Brasil.

#### 4.2.4 B4 revisado: as 7 regras à luz da P1 e do Google Play

Partimos do B4 da P2 (§4.4) e cruzamos com a P1 (rec. 6; críticas de paywall e configuração) e com as avaliações do Google Play BR (4.1.1). **Nenhum parecer mudou de categoria**, mas três ficaram mais fundamentados.

| Regra | Parecer P2 | Parecer revisado (P3) | O que a P1 e o Google Play acrescentam | Confiança |
|---|---|---|---|---|
| **D-003 Modo foco** | sem evidência | **sem evidência (mantido); o risco de captura ficou mais forte** | Concorrentes de TDAH oferecem **caixa de entrada para captura**: Structured ("caixa de entrada para guardar ideias") e Llama Life (lista "Agora não") (P1 rec. 6) [Mercado]. Usuário do Any.do valoriza ver "a quantidade de tarefas no dia" sem abrir cada coisa (Play, 08/09/2026) [Comunidade]. Somado ao déficit de memória de trabalho e ao relato "fora da vista, fora da mente" (P2 B3 #2), o ponto fraco é a **captura de algo de outra lista** e a **visibilidade das outras listas**, não o "sem distração". Continua sem nenhum estudo de "uma lista por vez" com TDAH. **Testar** (F2, T2 e T6): captura rápida que não abra outra lista e contagem de pendentes no Início. | média |
| **D-004 Salvar na hora, sem confirmação** | apoiada (com condição) | **apoiada, com a condição de existir desfazer (mantido)** | Nada na P1 contraria. "Sem botão salvar" é o padrão dos concorrentes [Mercado, P1 A4]. A condição continua: sem desfazer, apagar por impulso não tem volta (COGA 4.5.2; NN/g). | média |
| **D-005 Adição rápida com Enter** | apoiada | **apoiada (mantido; reforçada)** | A captura rápida é padrão de mercado (Todoist: adição rápida com linguagem natural; P1 A4). Um usuário brasileiro do Todoist diz que a recorrência por linguagem natural é difícil "pq esqueço" (Play, 06/02/2021) [Comunidade]: **captura sem sintaxe para decorar** combina melhor com o déficit de memória de trabalho. [Inferência] | média |
| **D-006 Deslize editar/apagar, sem botão na linha** | contrariada (formato atual) | **contrariada no formato atual (mantido); o deslize como atalho tem valor** | Um usuário do Any.do elogia "deslizar as tarefas rapidamente" (Play, 08/09/2026) [Comunidade, 1 relato]. Isso **não** resolve os problemas apontados pelo NN/g e pelo COGA 4.2.5 (sem sinalizador, acionamento sem querer, sem desfazer), mas apoia a proposta da P2: **manter o deslize como atalho** e somar desfazer, um meio visível e uma dica no primeiro uso. | média |
| **D-007 Seção "Concluídos"** | sem evidência | **sem evidência (mantido); os relatos pedem que os concluídos fiquem fáceis de achar** | Google Tarefas: concluídos difíceis de ver, é preciso "rolar até o final da página" (Play, 29/08/2026); Todoist: pedido para riscar concluídos em vez de sumirem (App Store BR, 2022; P1 A4) [Comunidade]. Os relatos apontam na direção de **manter os concluídos visíveis e acessíveis**, o que é compatível com a regra. Falta testar se a seção deve ser recolhível e se o retorno ao concluir é suficiente. | baixa |
| **D-008 Cor e ícone por lista** | apoiada (parcial) | **apoiada em parte (mantido)** | Os usuários valorizam ícones e cores: Routinery é criticado por cobrar ícones extras (P1); Structured no Android, por ter poucos ícones e cores (Play, 2023/2024) [Comunidade]. Isso apoia manter cor e ícone **grátis**. O custo de decidir na criação continua sem evidência; seguir com **pré-seleção** (P2). | baixa a média |
| **D-009 Entrar direto na lista criada** | apoiada | **apoiada (mantido)** | Nada contra na P1 nem no Play. | média |

**Regras e monetização** [Inferência, confiança média]: as críticas de paywall (Structured, Tiimo, Any.do) indicam que **tudo o que as regras D-003 a D-009 descrevem, mais desfazer, deve ser grátis** (P1 C4). Cobrar por qualquer parte do núcleo repetiria a crítica mais frequente do mercado.

**Nota de honestidade:** nenhuma das 7 regras foi testada com adultos com TDAH. A validação depende da F2 (tarefas T1 a T6).

#### 4.2.5 B5, B6 e B7 (resumo)
- **B5, lacunas por força de evidência de valor:** 1) **desfazer**; 2) **lembretes** desenhados contra a habituação (necessidade com evidência moderada; formato com evidência fraca); 3) **visibilidade e captura fora do app** (widget, compartilhar para o app); 4) **quebrar tarefa em passos** (como componente de TCC; elogiado no Goblin Tools no Play BR, 4.1.1); 5) "próxima coisa a fazer"; 6) recompensa ao concluir; 7) modo escuro e redução de estímulos; 8) sincronização (sem evidência ligada ao TDAH). Itens novos: **recomeçar sem culpa**, controle do usuário sobre lembretes, manutenção de listas longas, onboarding mínimo, externalizar o tempo (opcional), *body doubling* (fora do MVP). Detalhes em P2 §4.5.
- **B6, práticas a evitar:** *streaks* que zeram; contadores de atraso em vermelho; notificações não pedidas; configuração obrigatória; ações destrutivas sem desfazer e gestos escondidos como única via; conteúdo que se move sozinho; anúncios; cobranças pouco claras; gamificação punitiva; linguagem infantilizante ou de "superpoder". P2 §4.6.
- **B7, acessibilidade cognitiva:** 18 itens acionáveis do W3C COGA (P2 §4.7). Os que mais pesam nas regras atuais: toda ação disponível por um meio **visível** (4.2.5), **desfazer** (4.5.2), nunca perder dados (4.5.9), limitar interrupções (4.6.1), caminhos curtos (4.6.2) e testar com usuários reais.

### 4.3 Bloco C: monetização e preços

Detalhes, tabelas e fontes: [P1, bloco C](PO-001-p1-mercado-monetizacao.md).

#### 4.3.1 C1, C2, C4 e C5 (resumo)
| Pergunta | Resposta resumida | Rótulo | Confiança |
|---|---|---|---|
| **C1** Modelos e preços | Grátis sem anúncios (Keep, Tarefas, To Do, Lembretes); freemium com assinatura (Todoist, TickTick, Any.do, Tiimo, Structured): **R$ 14,90 a R$ 24,90/mês, R$ 39,99 a R$ 229,90/ano**; freemium com anúncios (Routinery); só assinatura (Inflow: R$ 124,90 a R$ 259,90/mês); **vitalício** (Structured R$ 149,90; Lunatask US$ 300). A América Latina tem os preços mais baixos entre as regiões e a maior fatia de planos semanais (RevenueCat 2026). Google: 15% sobre assinaturas (regra de 2021, a confirmar). | [Mercado] | média |
| **C2** Rejeição a assinaturas | **Não há evidência científica direta** de rejeição. Há mais compra por impulso no TDAH (associação fraca quando controlada por outros fatores) e relatos recorrentes de "imposto TDAH" e de renovações não percebidas (Inflow). No Play BR, um usuário do Any.do disse que compraria se houvesse pagamento único (2019). Isso abre espaço para **compra única ou vitalício** e para aviso antes de renovar. | [Ciência] + [Comunidade]; conclusão [Inferência] | média a baixa |
| **C4** O que pagam e o que deve ser grátis | Os concorrentes cobram sincronização, calendário, recorrência, mais listas e lembretes, IA, temas e ícones. **Pelo que brasileiros com TDAH pagariam: não respondida** (vai para a F2). **Sempre grátis** (recomendado): criar listas e itens sem limite prático, captura rápida, marcar, editar, apagar, desfazer, acessibilidade, modo escuro, exportação de dados e tudo das regras D-003 a D-009. Candidatos a pago: sincronização na nuvem, widgets avançados, temas e ícones extras, lembretes avançados, listas compartilhadas. | [Mercado]; recomendação [Inferência] | média |
| **C5** Conversão e retenção | Download → pago (D35): **2,0%** de mediana global; freemium 2,1% × paywall rígido 10,7%; desenvolvedores da América Latina: **1,5%**. Produtividade: receita de 1 ano por pagante de **US$ 24,95**. Retenção em Produtividade: **D1 23,0% · D7 8,9% · D30 4,5%** (EUA, 3º tri 2025). Mesmo o top 5% da categoria faturava menos de US$ 1 mil/mês depois de 1 ano (relatório de 2024). **Não há dado específico do Brasil.** | [Mercado] | média |

[Inferência, confiança média] A cada 100 mil downloads, um freemium na mediana teria cerca de 2.100 pagantes e cerca de US$ 52 mil brutos no 1º ano, e só 4 a 5 mil usuários ativos depois de 30 dias. **A retenção vem antes da monetização.**

#### 4.3.2 C3 reconciliado: anúncios × distração

| Achado | Rótulo | Fonte | Confiança |
|---|---|---|---|
| Em laboratório, **imagens coloridas irrelevantes na periferia da tela** (personagens de desenho, em 10% das tentativas) atrapalharam mais os adultos com TDAH que os controles numa tarefa de busca visual. Os sintomas de desatenção previram o custo do distrator. Aumentar a "carga perceptiva" da tarefa reduziu a interferência. N = 17 + 17. | [Ciência] (fraca a moderada: amostra pequena, laboratório) | [Forster et al., 2014, Neuropsychology 28(1), PMC3906797](https://pmc.ncbi.nlm.nih.gov/articles/PMC3906797/) | média |
| Alertas e notificações ligados aumentam a desatenção autorrelatada (população geral, n = 221) | [Ciência] | Kushlev et al., 2016 (P2, B2) | média |
| COGA 4.6.1: limitar interrupções e distrações | [Diretriz] | P2, B6/B7 | alta (conteúdo da diretriz) |
| **Nenhum estudo testou anúncios em apps com adultos com TDAH** | — | busca de 2026-11-05 | — |
| Anúncios exigem SDK de terceiros. Com o posicionamento TDAH, isso cai no cenário B do parecer (dado de saúde por inferência): "anúncios ficam praticamente inviáveis" | [Diretriz] (análise do parecer) | Parecer §4 (cenário B), R2 | parecer prevalece |

**Conclusão C3** [Inferência]: **parcialmente respondida.** Não há evidência direta sobre anúncios. A evidência indireta (estímulos irrelevantes e salientes atrapalham mais quem tem TDAH; interrupções pioram a atenção) e a diretriz COGA apontam na mesma direção que o mercado (nenhum app grande de tarefas usa anúncios) e que o parecer (inviáveis com o posicionamento TDAH). **Recomendação: sem anúncios.** Confiança: média, com a evidência científica específica baixa.

### 4.4 Bloco D: diferenciais e posicionamento

#### 4.4.1 D1: diferenciais defensáveis

Critério de "defensável": (a) responde a uma crítica real ou a uma necessidade com evidência; (b) é mal atendido hoje; (c) é difícil para os concorrentes copiarem sem mudar o modelo de negócio deles.

| # | Diferencial | Por que é defensável | Base | Confiança |
|---|---|---|---|---|
| 1 | **Privacidade e confiança verificáveis:** offline, sem conta, sem anúncios, "nenhum dado coletado" nos rótulos das lojas, exportação dos próprios dados | Os grandes dependem de conta e ecossistema (Keep criticado como "invasivo", Play 31/08/2026) e os concorrentes pagos dependem de nuvem e IA. Para eles, copiar exigiria abrir mão do modelo deles. Para nós, é o caminho de menor risco regulatório (parecer, cenário A) e um argumento de discrição para quem não quer expor uma condição de saúde (parecer §4, conclusão 5). | [Mercado] P1 A4, Play; [Diretriz] parecer §1.1, §4 | média |
| 2 | **Preço honesto em real:** núcleo completo grátis (regras D-003 a D-009 + desfazer), extras por compra única ou vitalício, sem renovação surpresa | A crítica mais repetida do mercado é paywall em função básica e cobrança difícil de cancelar (Structured, Tiimo, Any.do, Inflow; Todoist "caro em dólar"). Quem vive de assinatura não troca de modelo facilmente. Também reduz o risco do CDC art. 39, IV (parecer R6). | [Mercado] P1 C1, C2; [Comunidade] Play BR 2019–2026; [Diretriz] parecer R6 | média |
| 3 | **Captura sem atrito e "sem culpa" como princípios de produto:** Enter para adicionar, salvar na hora, desfazer, nada de *streaks*, atrasos em vermelho nem notificação não pedida | Responde a déficits com evidência (memória de trabalho; ciclo culpa-evitação) e aos padrões de abandono mais citados (P2 B3 #3, #4, #5). As funções isoladas são fáceis de copiar; o que pesa é a coerência do conjunto e a promessa de marca. Os apps grandes otimizam engajamento (notificações, *streaks*). | [Ciência] + [Comunidade] P2 B1, B3, B6 | baixa a média (nada testado com usuários) |
| 4 | **Android de primeira linha, em pt-BR nativo** | O Brasil tem 72% a 79% de Android (P1 A1.4). Os apps de TDAH traduzidos têm Android pior que o iOS, segundo usuários brasileiros (Tiimo, Structured; Play 2023–2026); Inflow e Llama Life são em inglês ou só iPhone. | [Mercado] P1; [Comunidade] Play BR | média |
| 5 *(condicional)* | **"Pensado com pessoas com TDAH no Brasil"**, com participação real registrada | Só existe se a F2 acontecer. Dá lastro legal à frase (parecer §5.2) e é difícil de copiar sem fazer o mesmo trabalho. | [Diretriz] parecer; [Inferência] | baixa (depende da F2) |

**O que não é diferencial:** "simplicidade" sozinha (Keep e Google Tarefas já são simples e grátis, P1 R2) e "feito para TDAH" sem lastro (risco legal e de estigma). IA não entra no MVP: os grandes já oferecem e a crítica ao Tiimo mostra o risco de a IA "não entregar" (P1 A5).

#### 4.4.2 D2: comparação dos 3 posicionamentos

A coluna de risco regulatório e de privacidade é **copiada da tabela 5.1 do parecer, sem reavaliação**. Esta P3 avalia só alcance, estigma e confiança.

| Posicionamento | Risco regulatório/privacidade (parecer §5.1) | Alcance | Estigma | Confiança do público |
|---|---|---|---|---|
| **"App para TDAH"** (rótulo principal, no nome ou título) | **Alto** | **Estreito e disputado.** Mira 4–10 mi de adultos, muitos sem diagnóstico e que podem não se identificar com o rótulo (P1 A1). Exclui o público secundário. Na busca "tdah" do Google Play BR, o app concorreria com autotestes e apps de conteúdo (4.1.1). | **Alto.** O nome na tela inicial e nas notificações revela a condição (parecer R5). A comunidade critica marcas que "surfam" no tema e o autodiagnóstico (P2 E3). | Baixa sem lastro. Exige prova de que o app "funciona para TDAH" (CDC art. 38), e essa prova não existe para apps em geral (P2 B2). |
| **"Pensado com/para mentes neurodivergentes"** | **Médio** | Médio. Não há dado sobre o quanto o termo "neurodivergente" é conhecido no Brasil (pergunta para a F2, Q6). | Médio a baixo. Termo amplo, menos exposto, mas vago (parecer §5.2). | Média. Depende de participação real de pessoas neurodivergentes. |
| **"Simples, para quem se distrai fácil"** (+ TDAH só como complemento na descrição longa) | **Baixo** (recomendado no parecer) | **O mais amplo.** Inclui quem tem TDAH com ou sem diagnóstico e o público secundário (quem se distrai, sem tamanho conhecido). Menor ganho na busca específica por "TDAH", parcialmente compensado pela menção na descrição longa. | **Baixo.** Descreve um comportamento, não uma condição; é discreto. | **Alta, se a promessa for verificável no uso** ("anote rápido, uma lista por vez"). Risco: soar genérico, por isso precisa dos diferenciais de D1. |

**Recomendação D2** [Inferência, confiança média]: **"Simples, para quem se distrai fácil"** como rótulo principal. TDAH só na descrição longa, com o aviso de que não é dispositivo médico (parecer §5.3) e com as frases da lista "com cuidado" (parecer §5.2). A frase "pensado com pessoas com TDAH" só depois da F2. A força comercial vem dos diferenciais de D1, não do rótulo.
**Divergência com o parecer:** **nenhuma.** A avaliação de alcance, estigma e confiança leva à mesma recomendação. **Ponto para o PO:** o custo comercial dessa escolha é aparecer menos na busca direta por "TDAH". Medir na F2 (Q6) quanto o público procura por esse termo antes de reabrir a questão.

### 4.5 Bloco E: riscos

#### 4.5.1 E1: alegações de saúde (o parecer prevalece)

Resumo do parecer (§0, §1 a §3, §5). **Esta síntese não reescreve o parecer.**
- **Lojas** (parecer §1): **todos** os apps preenchem o formulário *Health apps* da Google Play. Um app de listas sem função de saúde declara **"sem funções de saúde"** e fica em **Produtividade**. TDAH fica fora do título e da descrição curta; o aviso "não é dispositivo médico…" vai na descrição longa mesmo assim. Sem dicas ou conteúdo sobre TDAH dentro do app, para não mudar a classificação etária da Apple nem atrair a diretriz 1.4.1.
  - **Correção da P1:** a P1 dizia (E1 e RR1) que citar TDAH "provavelmente exige" a declaração de saúde. **Prevalece o parecer:** o formulário é universal e a resposta correta é "sem funções de saúde". O que muda o enquadramento é a **finalidade declarada** e as **funções** (plano, seção 6).
- **ANVISA** (parecer §2): hoje o app **não é SaMD**. Vira SaMD se alegar tratamento ou melhora de sintomas, oferecer autoteste ou triagem, monitorar sintomas com pontuação ou um "programa" terapêutico. A revisão da RDC 657/2022 está na agenda de 2026–2027: reavaliar antes do lançamento.
- **CDC/CONAR** (parecer §3): "feito para TDAH" ou "pensado com pessoas com TDAH" exigem lastro (CDC art. 36 p.ú. e 38; CONAR art. 27). Alegações de eficácia exigem estudo próprio. As frases permitidas, com cuidado e proibidas estão no parecer §5.2.

#### 4.5.2 E2: dados sensíveis (LGPD; o parecer prevalece)

Resumo do parecer §4, **por cenário**:

| Cenário | Dado de saúde para o desenvolvedor? | Exigência principal |
|---|---|---|
| **A. Hoje:** offline, sem conta, sem SDK | Não (não há tratamento pelo desenvolvedor) | Política de privacidade clara; "nenhum dado coletado" nas lojas |
| **B.** Posicionamento TDAH + SDK identificável | **Provável, por inferência** (art. 11, §1º) | Consentimento específico e destacado antes de enviar; anúncios praticamente inviáveis |
| **C.** Posicionamento neutro + analytics | Inferência fraca; tende a dado pessoal comum | Base legal comum, minimização, declaração nas lojas |
| **D.** Funções que perguntam a condição | **Sim, dado de saúde direto** | **Não recomendado** |
| **E.** Conta, sincronização ou backup em servidor | O conteúdo das listas pode ter dado de saúde | Criptografia, consentimento, RIPD; reabrir o parecer |

- **Regra recomendada pelo parecer** enquanto houver menção a TDAH: **nenhum dado identificável sai do aparelho sem consentimento específico** (decisão 2 do parecer, a cargo do usuário). Consequência direta na F1 (4.6.1).
- Não perguntar diagnóstico em lugar nenhum. Manter TDAH fora do nome (discrição). A pesquisa primária tem cuidados próprios (3.5).
- O levantamento da P2 (E2) é coerente com o parecer. O ponto que a P2 deixou em aberto ("guia da ANPD sobre inferência") foi respondido pelo parecer: **não existe guia publicado**.

#### 4.5.3 E3 e E4

- **E3 (estigma e ética):** ver P2 §6. Os riscos estão consolidados em 4.5.4. A coleta no Google Play acrescentou um exemplo concreto do risco de autodiagnóstico (4.1.1).
- **E4 (mercado):** ver P1 E4 (R1 a R9). Consolidados em 4.5.4.

#### 4.5.4 Riscos consolidados

Une P1 (E4: R1 a R9; RR1 a RR4), P2 (E3 e E2) e o parecer (R1 a R9), sem duplicar. Nos riscos legais, a **gravidade é a do parecer**. Nos demais, a probabilidade e o impacto vêm da P1 ou são inferência desta P3. **Parecer final dos riscos legais, regulatórios e de privacidade: `seguranca-privacidade`.** ⚖️ = requer revisão jurídica (parecer §7).

**a) Alegações de saúde, lojas e publicidade**

| ID | Risco | Gravidade | Mitigação | Origem |
|---|---|---|---|---|
| RC-01 | Alegação terapêutica ("trata", "melhora sintomas", "terapia digital") enquadra o app como SaMD sem regularização | **Alta** (parecer) | Lista de frases proibidas (parecer §5.2); sem triagem, autoteste ou monitoramento de sintomas; revisão jurídica do texto ⚖️ | Parecer R1; P1 RR2; P2 E3 ("prometer cura") |
| RC-02 | Publicidade enganosa: "feito para TDAH" sem lastro ou números de eficácia | **Média** (parecer) | Pasta de lastro (relatório PO-001 + registros da F2); linguagem de possibilidade; sem números | Parecer R3; P1 RR2 |
| RC-03 | Rejeição ou remoção na loja por incoerência entre descrição, formulário *Health apps* e classificação etária | **Média** (parecer) | Checklist do parecer §5.4; "sem funções de saúde"; TDAH fora do título; aviso na descrição longa. **Substitui a mitigação do RR1 da P1** ("preencher a declaração de saúde") | Parecer R4; P1 RR1 |
| RC-04 | Assinatura sem "valor contínuo" (Apple 3.1.2) ou teste grátis pouco claro (Google Play) | não classificada pelo parecer (P1: média) | Assinatura só com nuvem; senão, compra única; termos claros | P1 RR3 |
| RC-05 | Mudança regulatória (revisão da RDC 657; guia da ANPD sobre saúde) | **Baixa** (parecer) | Rever antes do lançamento | Parecer R9 |

**b) LGPD e dados sensíveis**

| ID | Risco | Gravidade | Mitigação | Origem |
|---|---|---|---|---|
| RC-06 | SDK identificável (analytics, crash report, anúncios, atribuição) + posicionamento TDAH = dado de saúde por inferência sem consentimento válido | **Alta, latente** (parecer) | Sem SDK de terceiros; analytics próprio só opt-in e sem ID; sem "TDAH" em nomes de eventos; gatilhos de reabertura (parecer §5.5) ⚖️ | Parecer R2; P1 RR4; P2 E2 |
| RC-07 | Nome ou ícone com "TDAH" expõe a condição do usuário a terceiros | **Média** (parecer) | TDAH fora do nome e do ícone | Parecer R5 |
| RC-08 | Pesquisa primária coleta diagnóstico dos participantes sem cuidado | **Média** (parecer) | Termo de consentimento revisado ⚖️, minimização, pseudonimização, descarte (3.5) | Parecer R8; P2 E2 (5) |
| RC-09 | Conta, sincronização ou backup futuros com conteúdo potencialmente sensível ("Ritalina 8h") | Não classificada como risco à parte pelo parecer (cenário E: reabrir) | Tratar o conteúdo como sensível; criptografia; reabrir o parecer antes de implementar | Parecer §4 (cenário E); P2 E2 (2) |

**c) Estigma e ética**

| ID | Risco | Gravidade | Mitigação | Origem |
|---|---|---|---|---|
| RC-10 | Linguagem estigmatizante, infantilizante, de "superpoder" ou que reforça culpa | **Média** (parecer) | Tom adulto e neutro; revisão do `ux-writer`; validação com pessoas com TDAH (F2) | Parecer R7; P2 E3 (superpoder, infantilizar, culpa) |
| RC-11 | Alimentar desinformação e autodiagnóstico (quizzes, listas de "sinais de TDAH") | Média [Inferência; parecer classifica autoteste como proibido] | Nenhum quiz, autoteste ou lista de sintomas no app ou no marketing. Os autotestes populares no Play BR mostram que o risco é real (4.1.1) | P2 E3; parecer §5.2 |
| RC-12 | "Surfar" no tema / segmentar anúncios por diagnóstico | Média [Inferência] | Nenhuma alegação de saúde; não segmentar campanhas por condição de saúde | P2 E3; parecer §4 (cenário C) |
| RC-13 | Tokenismo: falar "para TDAH" sem ouvir pessoas com TDAH | Média [Inferência] | F2 antes de usar qualquer frase sobre TDAH | P2 E3 |

**d) Monetização**

| ID | Risco | Gravidade | Mitigação | Origem |
|---|---|---|---|---|
| RC-14 | Monetização que explora o esquecimento (renovação silenciosa, cancelamento difícil): prática abusiva (CDC 39, IV) e desgaste por reembolsos e avaliações ruins | **Média** (parecer) | Compra única ou vitalício como opção principal; se houver assinatura, aviso antes de renovar e cancelamento explicado no app ⚖️ | Parecer R6; P1 R8; P2 B6 |

**e) Mercado**

| ID | Risco | Prob. / impacto (P1) | Mitigação | Origem |
|---|---|---|---|---|
| RM-01 | Concorrência dos apps grátis dos grandes (Keep, Tarefas, To Do, Lembretes) | Alta / alto | Não competir em "lista grátis"; diferenciais de D1 | P1 R1; Play 4.1.1 |
| RM-02 | O diferencial ser só "simplicidade" | Alta / alto | Somar os diferenciais 1 a 4 de D1 | P1 R2 |
| RM-03 | O público abandonar o app como abandona os outros (D30 de Produtividade em 4–5%) | Alta / alto | Métricas de retenção desde o MVP (F1); sem *streaks*; reentrada sem culpa; F2 antes de investir em monetização | P1 R3; P2 B3 |
| RM-04 | Teto de receita baixo na categoria e na região | Alta / médio-alto | Custos baixos (local-first, sem servidor no MVP); expectativa realista; decidir sobre inglês | P1 R4 |
| RM-05 | Apps de IA dominando a atenção e incorporando listas | Média / médio | Integração leve (receber texto compartilhado) em vez de competir com IA | P1 R5 |
| RM-06 | Concorrente de TDAH entrar forte em pt-BR (Tiimo e Structured já traduzidos; apps pequenos em pt-BR já existem, 4.1.1) | Média / médio | Velocidade; Android de primeira linha; linguagem e comunidade locais | P1 R6; Play 4.1.1 |
| RM-07 | Consolidação para o modelo clínico (Cerebral comprou o Inflow em 2026) | Baixa a média / baixo | Ficar fora do clínico; ferramenta do dia a dia | P1 R7 |
| RM-08 | Ranking poluído por cópias e nomes genéricos | Média / baixo | Nome e marca distintivos; registro de marca no INPI (a confirmar) | P1 R9 |

**f) Dependência de terceiros**

| ID | Risco | Gravidade [Inferência] | Mitigação | Origem |
|---|---|---|---|---|
| RD-01 | Dependência das lojas: taxa (15% em assinaturas no Google, regra de 2021 a confirmar), mudanças de política e revisão (formulário de saúde, classificação etária) | Média | Confirmar regras e taxas vigentes no Play Console; checklist do parecer §5.4 antes de cada versão | P1 C1; parecer §1 |
| RD-02 | Dependência de SDKs de terceiros (analytics, crash, anúncios), que trariam coleta de dados | Alta se adotados (= RC-06) | Não adotar enquanto houver menção a TDAH; preferir Android vitals e os consoles das lojas (4.6.1) | Parecer R2; P1 RR4 |
| RD-03 | Plataforma copiar o núcleo (o Apple Lembretes ganhou captura rápida na tela bloqueada no iOS 26) | Média | Diferenciais que a plataforma não tem incentivo para copiar (D1: 1, 2 e 3) | P1 A4, R1 |
| RD-04 | Licença dos ícones (Lucide, ISC) exige manter o aviso de copyright | Baixa | Aviso na tela "Sobre" (já é a decisão D-011) | `decisoes.md` D-011 |

### 4.6 Bloco F: próximos passos de pesquisa

#### 4.6.1 F1: métricas de sucesso

Separação exigida pelo plano (seção 6) e pelo parecer (§4, conclusão 2): **(a)** métricas medíveis **sem SDK** e **(b)** métricas que exigem **analytics opt-in sem ID**, **condicionadas à decisão 2 do parecer** (o usuário decide).

**(a) Medíveis sem SDK**

| Métrica | Como medir | Meta de referência | Fonte do benchmark | Confiança |
|---|---|---|---|---|
| Retenção de uso D1 / D7 / D30 (iOS) | App Store Connect, App Analytics: retenção dos usuários que aceitaram compartilhar dados com desenvolvedores (só aparece com amostra suficiente) | **Igual ou acima da mediana de Produtividade:** D1 ≥ 23%, D7 ≥ 8,9%, D30 ≥ 4,5% | MWM, EUA, 3º tri 2025 (P1 C5); [Apple, App Store Connect Help](https://developer.apple.com/help/app-store-connect-analytics/engagement/app-retention) | média (amostra só de quem aceita compartilhar; iOS é o 2º canal) |
| Usuários ativos (DAU/MAU) e usuários que voltam em 28 dias (Android) | Play Console, Estatísticas | Sem benchmark público por categoria; usar a razão DAU/MAU como tendência | Métricas do Play Console descritas em fontes secundárias ([Neowin](https://www.neowin.net/amp/google-is-adding-more-metrics-on-play-console-for-better-analysis-of-app-performance); [Google Play Dev, Medium](https://medium.com/googleplaydev/better-stats-for-better-decisions-3661717b4f2d)): **confirmar no Console** | baixa |
| Desinstalações / perda de usuários | Play Console | Sem benchmark; tendência por versão | Idem | baixa |
| Conversão download → pago | Relatórios de vendas dos consoles (agregados) | Freemium: **1,5% a 2,1%** (América Latina / mediana global). Atenção: o benchmark é de **assinatura**, sem referência pública para compra única | RevenueCat SOSA 2026 (P1 C5) | média |
| Taxa de falhas percebidas | Android vitals (Play Console, sem SDK) | **< 1,09%** dos usuários ativos por dia (limite de "mau comportamento" do Google) | [Android vitals: crash rate](https://developer.android.com/games/optimize/vitals/crash); [Android Developers Blog, out/2022](https://android-developers.googleblog.com/2022/10/raising-bar-on-technical-quality-on-google-play.html) | alta (limite oficial) |
| Nota média nas lojas | Fichas das lojas | **≥ 4,7**, piso dos concorrentes no Google Play BR | 4.1.1 desta P3 (Play, 2026-11-05) | média |
| Temas das avaliações (paywall, perda de dados, gesto, culpa) | Leitura mensal das avaliações (pode ser delegada ao Ollama, com conferência) | Nenhuma crítica recorrente de "perdi meus dados" ou "apaguei sem querer" | 4.1.1; P2 B6 | baixa (qualitativo) |
| Usabilidade percebida | Pesquisa primária (F2), SUS ou UMUX-Lite | **SUS ≥ 68** (média de 500 estudos) | [MeasuringU](https://measuringu.com/sus/) | média |
| Sucesso nas tarefas T1 a T6 | Pesquisa primária (F2) | T1, T3 e T5 com sucesso sem ajuda em ≥ 80% dos participantes [Inferência, meta interna] | sem benchmark externo | baixa |

**(b) Exigem analytics opt-in sem ID, condicionadas à decisão 2 do parecer**

Condições caso o usuário aprove: opt-in explícito (Apple 5.1.1 exige consentimento mesmo para dados "anônimos", P1 E1); sem ID persistente; sem conteúdo das listas; sem a palavra "TDAH" em eventos ou propriedades (P2 E2); declaração nas lojas; reavaliação pelo `seguranca-privacidade` (gatilho do parecer §5.5).

| Métrica | Evento sugerido | Meta de referência | Fonte do benchmark | Confiança |
|---|---|---|---|---|
| Retenção de uso D1/D7/D30 no Android | `app_aberto` (agregado por dia de instalação, sem ID) | Mediana de Produtividade: D1 23%, D7 8,9%, D30 4,5% | MWM 2025 (P1 C5); Phiture 2026 (D1 ~17%, D7 ~8%, D30 ~4%) | média |
| Ativação: % que adiciona ≥ 1 item na primeira sessão; tempo até o primeiro item | `lista_criada`, `item_adicionado` | Sem benchmark público; definir a linha de base no 1º mês | — | baixa |
| Uso da adição rápida (Enter × "+") e itens por sessão | `item_adicionado{via}` | Sem benchmark; acompanhar a tendência | — | baixa |
| Retorno depois de ≥ 7 dias sem uso | `app_aberto{dias_desde_ultimo}` (faixas) | Sem benchmark | P2 §8 | baixa |
| Uso de desfazer; apagar seguido de desfazer (proxy de apagar sem querer) | `item_apagado`, `desfazer_usado` | Sem benchmark; queda depois de mudanças no D-006 | P2 §8 | baixa |
| Taxa de conclusão de itens | `item_concluido` | Sem benchmark | — | baixa |

**Leitura** [Inferência]: sem a decisão 2, o produto ainda consegue medir retenção (iOS, parcial), saúde técnica, conversão e satisfação. As perguntas sobre comportamento dentro do app (ativação, desfazer, retorno) ficam para a pesquisa primária. A métrica que decide se vale investir em monetização é a **retenção acima da mediana** (P1 rec. 5).

#### 4.6.2 F2: plano de pesquisa primária
Ver seção 3 (Materiais).

---

## 5. Recomendações

**Para o `analista-ux` (parecer curto, plano 1.2):**
1. **D-006 + D-004:** avaliar o impacto de UX de manter o deslize como atalho e somar **desfazer**, um **meio visível** para editar e apagar e uma **dica no primeiro uso** (heurísticas: visibilidade, prevenção de erros, controle do usuário). Confiança: média.
2. **D-003:** avaliar direções de **captura rápida sem abrir outra lista** (ex.: caixa de entrada) e de **contagem de pendentes no Início**, sem quebrar o "sem distração". É hipótese a testar, não mudança decidida. Confiança: média a baixa.
3. **D-007 / D-008:** concluídos visíveis e possivelmente recolhíveis; cor e ícone **pré-selecionados**. Confiança: baixa.
4. **Lacunas de maior valor, em ordem de evidência (P2 B5):** desfazer → lembretes opcionais com pista saliente e controle do usuário → visibilidade e captura fora do app (widget, compartilhar para o app) → quebrar tarefa em passos (elogiado no Goblin Tools, Play BR) → "recomeçar sem culpa".
5. **Princípios "não fazer"** (P2 B6) como restrições de design: sem *streaks* que zeram, sem atrasos em vermelho, sem notificações não pedidas, sem anúncios, sem configuração obrigatória.

**Para o `product-owner` e o dono do produto:**
6. **Posicionamento:** "simples, para quem se distrai fácil"; TDAH só na descrição longa, com o aviso (D2). Confiança: média.
7. **Modelo de negócio:** sem anúncios; núcleo grátis = regras D-003 a D-009 + desfazer + acessibilidade + exportação; extras por compra única ou vitalício (referência: vitalício até cerca de R$ 149,90). Assinatura só com nuvem. **Faixa de preço a validar na F2.** Confiança: média.
8. **Diferenciais da visão:** D1, itens 1 a 4. O item 5 só depois da F2.
9. **Métricas:** adotar a F1(a) desde o lançamento; a F1(b) só se o usuário aprovar a decisão 2 com as condições listadas.
10. **Executar a F2** antes de investir em monetização ou em mudanças grandes de regra. É a ação com mais valor por esforço (fecha 6 lacunas e dá o lastro legal).
11. **Antes do lançamento:** checklist do parecer §5.4 e revisão jurídica ⚖️ (parecer §7).

## 6. Decisões para o usuário (lista única)

Consolida P1 §7, P2 §8 e parecer §8, sem duplicar. Todas passam pelo `product-owner`.

| # | Decisão | Recomendação da pesquisa | Origem |
|---|---|---|---|
| 1 | **Posicionamento:** aceitar "simples, para quem se distrai fácil" como rótulo principal, com TDAH só como complemento na descrição longa? | Sim (D2; parecer) | Parecer 8.1; P1 §7; PO-001 pergunta 3 |
| 2 | **Princípio de dados:** "nenhum dado identificável sai do aparelho sem consentimento" enquanto houver menção a TDAH? Define a F1(b) e descarta anúncios | Sim (parecer) | Parecer 8.2; P1 §7 |
| 3 | **Anúncios como receita:** aceitar ou não? | Não (C3; parecer cenário B) | P1 §7 |
| 4 | **Modelo de receita:** compra única/vitalício ou assinatura? | Compra única/vitalício; assinatura só com nuvem | P1 §7 e rec. 1 |
| 5 | **Conta e sincronização:** "offline e sem conta" é princípio? (Se for, a assinatura perde a justificativa da Apple 3.1.2, e o cenário E do parecer fica fora do MVP) | Offline e sem conta no MVP [Inferência] | P1 §7; PO-001 pergunta 5; parecer §4 |
| 6 | **Mercado:** só Brasil ou também inglês? (Afeta o teto de receita; fora do Brasil, o parecer precisa ser reaberto) | Sem recomendação: decisão comercial | P1 §7; parecer 8.4; PO-001 pergunta 1 |
| 7 | **Público:** confirmar 18+ (menores reabrem o parecer) | Confirmar 18+ | Parecer 8.4; P2 §8; PO-001 pergunta 2 |
| 8 | **Pesquisa primária (F2):** executar? Com quem (o usuário tem acesso a pessoas com TDAH)? Só ela permite usar "pensado com pessoas com TDAH" | Sim, o núcleo de 6 a 8 sessões | Parecer 8.3; P2 §8; PO-001 pergunta 6 |
| 9 | **Mudanças nas regras** (critério 7 do épico, depois do parecer do `analista-ux`): D-006 (desfazer + meio visível + dica), D-004 (condicionada a desfazer), D-003 (testar captura e contagem de pendentes), D-008 (pré-seleção) | Propostas para testar; nenhuma regra muda sem confirmação | P2 §7; B4 desta P3 |

## 7. Próximos passos e perguntas em aberto

**Próximos passos (plano, seção 2):** conferência do `lider-design` → parecer curto do `analista-ux` → consolidação do `product-owner` (critérios 6 e 7).

**Perguntas não respondidas, com motivo** (consolidadas de P1 §7, P2 §8 e desta P3):

| Pergunta | Motivo | Para onde vai |
|---|---|---|
| A1: tamanho do mercado de apps de tarefas no Brasil em R$ | Relatórios pagos (Statista, Sensor Tower) | Sem ação (baixo valor para a decisão) |
| A2: base de usuários ativos por app no Brasil | Dado pago | Sem ação |
| A4: notas e críticas no Google Play | **Respondida em parte nesta P3** (9 apps, 4.1.1); faltam o Routinery (ficha não localizada) e uma amostra maior de críticas | F2, opcional C |
| A4: críticas de Lunatask, Amazing Marvin, Focus Bear, Sunsama | Pouca presença no Brasil e fora do núcleo | Sem ação |
| B3: relatos brasileiros sobre abandono de apps | **Respondida em parte:** avaliações em pt-BR do Google Play (gerais, sem identificar quem tem TDAH). Reclame Aqui recusou o acesso (HTTP 403); feed da App Store BR vazio | F2, Q1 (prioridade) |
| B3: r/adhdwomen e relatos de mulheres | Sem threads verificáveis | F2 (recrutar ≥ metade mulheres) |
| B2: timers como funcionalidade isolada; modo escuro para TDAH | Sem estudo | Sem ação no MVP |
| C3: evidência científica sobre anúncios e distração | **Respondida em parte:** só evidência indireta (4.3.2) | Sem ação (a decisão já se sustenta) |
| C4: funções pelas quais brasileiros com TDAH pagariam; disposição a pagar; âncoras de preço | Sem dado público | F2, Q5 |
| C5: conversão e retenção específicas do Brasil | Nenhum relatório público separa o país | Medir depois do lançamento (F1) |
| D2: familiaridade do termo "neurodivergente" no Brasil e busca por "TDAH" | Sem dado | F2, Q6 |
| E2: guia da ANPD sobre inferência de dado sensível | Não existe guia publicado (parecer §4) | Gatilho de reabertura do parecer |
| F1: métricas de uso do Play Console (definições oficiais) | Só fontes secundárias encontradas | Confirmar no Play Console ao criar a conta |

---

## 8. Checklist dos critérios de aceite do épico (1 a 5)

| Critério | Situação | Onde |
|---|---|---|
| 1. Relatório em `docs/research/` responde todas as perguntas da demanda (A–F) ou declara "não respondida" com motivo, com fontes | **Atendido** | Seções 4.1 a 4.6; respostas não dadas na seção 7; fontes em P1, P2, parecer e seção 10 |
| 2. Separa evidência, relato de comunidade e inferência | **Atendido** | Rótulos em todas as tabelas e conclusões |
| 3. Tabela de ≥ 8 concorrentes (≥ 4 de TDAH) com preço, modelo, plataformas, pt-BR, funções e críticas | **Atendido** | P1 A4 (17 apps, 10 de TDAH) + Google Play BR (4.1.1) |
| 4. As 7 regras com parecer apoiada / contrariada / sem evidência e justificativa | **Atendido** | 4.2.4 (B4 revisado) |
| 5. Lista de riscos (saúde, lojas, LGPD, estigma, dependência de terceiros) com mitigação | **Atendido** | 4.5.4 (RC, RM, RD) |

**Itens 1 a 9 da demanda P3 (versão final)**

| Item | Situação |
|---|---|
| 1. Parecer prevalece em E1/E2 | Cumprido (4.5.1, 4.5.2; a correção da P1 sobre o formulário *Health apps* está registrada) |
| 2. D2 com a coluna de risco do parecer | Cumprido (4.4.2; sem divergência) |
| 3. Riscos consolidados sem duplicar, gravidade do parecer, "parecer final: `seguranca-privacidade`" | Cumprido (4.5.4) |
| 4. F1 separada em (a) sem SDK e (b) condicionada à decisão 2, com meta e fonte | Cumprido (4.6.1); várias métricas de (b) não têm benchmark público, e isso está declarado |
| 5. F2 com os cuidados do parecer, perguntas da P2 §8 e da P1, regra da frase "pensado com" | Cumprido (seção 3) |
| 6. B4 revisado com a P1 | Cumprido (4.2.4) |
| 7. Lacunas da 7.1: Google Play (≥ 5 apps), relatos em pt-BR, C3 | Google Play: cumprido (9 apps). Relatos em pt-BR: parcial (Play sim; Reclame Aqui e App Store BR sem acesso). C3: parcialmente respondida (4.3.2) |
| 8. Lista única de decisões | Cumprido (seção 6) |
| 9. Índice `docs/research/README.md` | Cumprido |

---

## 9. Correções feitas sobre P1 e P2
1. **P1 E1 e RR1:** "citar TDAH provavelmente exige a declaração de saúde" → prevalece o parecer: formulário universal, resposta "sem funções de saúde" (4.5.1).
2. **P1 A3:** "nenhum app comercial brasileiro ativo voltado ao TDAH" → existem apps em pt-BR sobre TDAH ativos em 2026 (conteúdo, autoteste, um planejador com IA de base mínima), mas nenhum app de listas simples com base relevante (4.1.1).
3. **P1 A4 (limitação 1):** notas só da App Store BR → complementadas com o Google Play BR (4.1.1).
4. **P2 E2:** "guia da ANPD sobre inferência: não encontrado" → confirmado pelo parecer que não existe (4.5.2).

## 10. Fontes novas desta P3 (acessadas em 2026-11-05)

**Google Play Brasil (fichas públicas, `hl=pt_BR&gl=BR`)** [Mercado / Comunidade]
- Google Keep: https://play.google.com/store/apps/details?id=com.google.android.keep&hl=pt_BR&gl=BR
- Google Tarefas: https://play.google.com/store/apps/details?id=com.google.android.apps.tasks&hl=pt_BR&gl=BR
- Microsoft To Do: https://play.google.com/store/apps/details?id=com.microsoft.todos&hl=pt_BR&gl=BR
- Todoist: https://play.google.com/store/apps/details?id=com.todoist&hl=pt_BR&gl=BR
- TickTick: https://play.google.com/store/apps/details?id=com.ticktick.task&hl=pt_BR&gl=BR
- Any.do: https://play.google.com/store/apps/details?id=com.anydo&hl=pt_BR&gl=BR
- Tiimo: https://play.google.com/store/apps/details?id=com.tiimo.androidappreactnative&hl=pt_BR&gl=BR
- Structured: https://play.google.com/store/apps/details?id=io.unorderly.structured&hl=pt_BR&gl=BR
- Goblin Tools: https://play.google.com/store/apps/details?id=com.goblintools&hl=pt_BR&gl=BR
- Inflow: https://play.google.com/store/apps/details?id=inflow.adhd.productivity&hl=pt_BR&gl=BR
- TDAH Adultos - FOCO: https://play.google.com/store/apps/details?id=tdah.adultos&hl=pt_BR&gl=BR
- TDAH (Renan Sigolo Ferreira): https://play.google.com/store/apps/details?id=tk.tdah&hl=pt_BR&gl=BR
- Mundo TDAH: https://play.google.com/store/apps/details?id=br.com.mundotdah&hl=pt_BR&gl=BR
- Teste TDAH: triagem adultos: https://play.google.com/store/apps/details?id=com.vadeapps.testetdah&hl=pt_BR&gl=BR
- Busca "tdah" no Google Play BR: https://play.google.com/store/search?q=tdah&c=apps&hl=pt_BR&gl=BR

**Ciência**
- Forster S., Robertson D. J., Jennings A., Asherson P., Lavie N. (2014). Plugging the attention deficit: perceptual load counters increased distraction in ADHD. Neuropsychology 28(1). https://pmc.ncbi.nlm.nih.gov/articles/PMC3906797/

**Métricas e consoles**
- Android vitals, crash rate (limite de 1,09%): https://developer.android.com/games/optimize/vitals/crash
- Android Developers Blog (out/2022), "Raising the bar on technical quality on Google Play": https://android-developers.googleblog.com/2022/10/raising-bar-on-technical-quality-on-google-play.html
- Apple, App Store Connect Analytics, retenção: https://developer.apple.com/help/app-store-connect-analytics/engagement/app-retention
- Neowin, novas métricas do Play Console [secundária]: https://www.neowin.net/amp/google-is-adding-more-metrics-on-play-console-for-better-analysis-of-app-performance
- Google Play Dev (Medium), "Better stats for better decisions" [secundária]: https://medium.com/googleplaydev/better-stats-for-better-decisions-3661717b4f2d
- Google, relatório de aquisição e retenção (antigo, descontinuado em 2020): https://support.google.com/googleplay/android-developer/answer/6263332
- MeasuringU, SUS (média 68): https://measuringu.com/sus/

**Tentativas sem resultado (registradas)**
- Reclame Aqui (`reclameaqui.com.br/empresa/any-do`, `/todoist`, `/tiimo`): HTTP 403 em 2026-11-05.
- Feed público de avaliações da App Store BR (`itunes.apple.com/br/rss/customerreviews/...`) para Tiimo, Structured, Routinery e Todoist: resposta vazia em 2026-11-05.

## 11. Registro da delegação ao Ollama

Modelo `qwen3:8b` via `scripts/ollama.sh`, com uma seção por chamada e formato fixo. **Todo resultado foi conferido contra o texto de origem.**

| Tarefa (chamadas) | Entrada | Resultado da conferência | Uso |
|---|---|---|---|
| Extrair tabelas de risco em `ID \| risco \| mitigação` (3) | P1 E4 (R1–R9, RR1–RR4); P2 E3; parecer §6 | P1 e parecer: completos e fiéis (13 e 9 linhas; gravidades corretas). P2: 9 linhas corretas, mas o modelo **numerou de 1 a 9** riscos que não têm ID (a instrução pedia "-") | Base da tabela 4.5.4 (IDs RC/RM/RD atribuídos por mim) |
| Extrair decisões para o usuário (3) | P1 §7; P2 §8; parecer §8 | P1 e parecer: corretos. P2: misturou tarefas da P3 com decisões; só 2 de 5 itens eram decisões | Base da seção 6 |
| Extrair perguntas não respondidas (2 + 1 refeita) | P1 §7; P2 §8 | P1: correto. P2: a 1ª tentativa veio vazia (entrada grande); refeita com entrada menor, correta | Base da seção 7 |
| Rascunhar resumos por bloco (7) | P1 A1–A3, A4–A5, C1–C3, C4–C5; P2 B1–B2, B3, B5–B6 | A, B e C4–C5: aproveitáveis com ajustes. **C1–C3 com erros:** faixa de preço truncada (R$ 137,90/ano, quando chega a R$ 229,90), "apps de TDAH evitam anúncios" (falso: o Routinery usa) e rótulos trocados ([Mercado] em recomendação) | Rascunho de 4.1, 4.2 e 4.3.1, reescritos e corrigidos |
| Classificar as 27 avaliações do Google Play por tema (1) | Avaliações em destaque de 9 apps | **Descartado:** cerca de 60% mal classificadas (ex.: lentidão como "paridade Android×iOS", elogios ao TickTick como "complexidade") e sem o trecho pedido | Não usado; a classificação de 4.1.1 é manual |
| Revisão ortográfica por seção (6) | Seções 0, 3, B4, 4.4, 5 e 6 | Nenhum erro apontado | — |

**Não delegado:** B4 revisado, D1, D2, recomendações, conclusões de risco e de privacidade, plano F2 e metas da F1. A coleta no Google Play foi feita por script próprio (`curl` + extração em Python), sem modelo.
