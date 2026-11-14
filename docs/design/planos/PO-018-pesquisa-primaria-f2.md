# Plano de design – PO-018 Pesquisa primária (F2) com adultos com TDAH

- **História:** [PO-018](../../produto/historias/PO-018-pesquisa-primaria-f2.md). Decisões: D-017 (fazer a F2, 6 a 8 sessões de 60 min), D-023 (testar a caixa de entrada só de escrita na T2), D-029 (termo revisado por advogado(a) antes da primeira sessão), D-015 (nenhum dado sai do aparelho; aqui: nenhum dado de participante no repositório).
- **Base:** [relatório final](../../research/PO-001-pesquisa-tdah-mercado.md) §3 (plano F2: objetivos Q1–Q6, método, perfil, roteiro, cuidados §3.5, esforço) · [parecer de privacidade](../../seguranca/privacidade/PO-001-parecer-posicionamento-tdah.md) §4, §5.2, §7 · [visão](../../produto/visao.md) §11 (O1: SUS ≥ 68; sucesso ≥ 80% em T1, T3 e T5).
- **Protótipo de teste:** o atualizado pelo plano [PO-007 a PO-012](PO-007-012-mvp-regras-revisadas.md) (link do MVP + link da variante).
- **Status:** em andamento (F2-1 aprovado em 2026-11-05; próxima etapa: SP-1)
- **Criado em:** 2026-11-05 · **Autor:** `lider-design`

## 1. Decisões de coordenação

### 1.1 Começar pelo termo, que é o caminho mais longo
O termo passa por `pesquisador-design` → `seguranca-privacidade` → ajuste → advogado(a) (contratação pendente, P-02). Por isso o F2-1 começa **agora**, em paralelo ao design do MVP. As tarefas do teste são escritas como **objetivos neutros** ("corrija o texto de um item"), que não dependem da UI; os critérios de sucesso finais e os dados do protótipo ficam para o F2-2, depois da revisão final do protótipo.

### 1.2 Nenhum dado de participante no repositório
Em `docs/research/` só entram materiais em branco (roteiro, triagem, termo, protocolo) e, no fim, a síntese anonimizada (códigos P01 a P08). Contato, respostas de triagem, gravações, transcrições e a planilha código ↔ pessoa ficam com o usuário, fora do repositório e fora de qualquer modelo (Ollama inclusive) até serem anonimizadas.

### 1.3 Questionário pós-teste: SUS
A meta O1 da visão é SUS ≥ 68; por isso o SUS (10 itens), não o UMUX-Lite.

### 1.4 T2 com a variante
O desenho da T2 (ex.: primeiro observar o comportamento natural na versão do MVP e depois repetir na variante, ou dividir participantes) é do `pesquisador-design`, combinado com a UX-C. Com 6 a 8 pessoas, a comparação é qualitativa; o plano deve dizer isso.

## 2. Sequência

| Ordem | Etapa | Agente | Depende de | Paralelo com |
|---|---|---|---|---|
| 0 | História PO-018 (com o critério da variante) | `product-owner` | — | F2-1 (o backlog e o relatório §3 bastam para começar) |
| 1 | **F2-1** Materiais e rascunho do termo | `pesquisador-design` | — | todo o plano do MVP; N-1 |
| 2 | Conferência do F2-1 | `lider-design` | 1 | — |
| 3 | **SP-1** Parecer sobre o termo e o tratamento dos dados | `seguranca-privacidade` | 2 | plano do MVP |
| 4 | **F2-1b** Ajuste do termo e do protocolo ao parecer (e aos ajustes da conferência, §8) | `pesquisador-design` | 3 | plano do MVP |
| 4b | **UW-1** Linguagem do convite, das mensagens da triagem e do termo (sem mudar conteúdo jurídico) | `ux-writer` | 4 | plano do MVP |
| 5 | Revisão jurídica do termo (PO-017, D-029) | usuário + advogado(a) | 4b | plano do MVP |
| 6 | **F2-2** Tarefas finais contra o protótipo e guia do piloto | `pesquisador-design` | revisão final do plano do MVP (etapa 9) e UX-C | 5 |
| 7 | Conferência do F2-2 | `lider-design` | 6 | — |
| 8 | Piloto (1 pessoa, fora da amostra) e sessões | usuário | 5 e 7 | — |
| 9 | **F2-3** Síntese anonimizada | `pesquisador-design` | 8 | — |

## 3. Demandas

### 1 – `pesquisador-design`: F2-1 materiais e rascunho do termo
- **Objetivo:** deixar a F2 pronta para revisão de privacidade e jurídica, sem depender do protótipo novo.
- **Entradas:** relatório §3 inteiro; parecer de privacidade §4 (conclusão 4), §5.2, §7 (item 5); visão §11; D-013, D-015, D-017, D-023, D-029; `docs/processo/delegacao-ollama.md`.
- **Entregável:** pasta `docs/research/PO-018-f2/` com:
  1. `protocolo.md`: objetivos (Q1–Q6), método (60 min: entrevista 20, teste 30, questionário 10), perfil e cotas, recrutamento, papéis (moderador, observador), logística remota, desenho da T2 com a variante, plano do piloto e como será a síntese.
  2. `triagem.md`: as 5 perguntas do §3.3, com a autodeclaração **opcional** e sem pedir laudo, tipo, medicação nem comorbidades; regra de descarte dos não selecionados; encerramento se surgir menor de idade.
  3. `roteiro.md`: entrevista (perguntas 1 a 5 do §3.4, mais uma sobre quebrar tarefas em passos, sugerida no parecer de UX 5.4), roteiro do moderador para o teste (pensar em voz alta, sem dicas, quando intervir), tarefas **T1 a T5** como objetivos neutros (T6 a critério do pesquisador, se couber no tempo), questionário pós-teste (SUS; preço Q5 com as âncoras do §3.4; posicionamento Q6 com as 3 frases em ordem aleatória).
  4. `termo-consentimento-rascunho.md`: em linguagem simples, com finalidade, o que é coletado (incluindo que a autodeclaração é dado de saúde e é opcional), gravação com consentimento **separado**, quem acessa, onde fica guardado, prazos de descarte, direito de desistir a qualquer momento sem prejuízo, incentivo (se houver), contato. Marcado "RASCUNHO – não usar antes da revisão jurídica (D-029)".
  5. `dados.md`: inventário do que se coleta em cada etapa, onde fica, quem acessa, quando é descartado, pseudonimização (P01–P08), regra de nada de participante no repositório nem em modelo antes de anonimizar.
- **Lacunas que viram pergunta ao usuário (não inventar):** quem modera, ferramenta de chamada e de gravação, incentivo (sim/não, valor), aparelho do teste (celular do participante pelo link ou outro).
- **Ollama:** só revisão ortográfica e extração literal curta (ex.: copiar as perguntas do §3.4 como lista). O termo e o protocolo de dados **não** são delegados.
- **Pronto quando:** os 5 arquivos existem; o termo cobre todos os itens do §3.5; nenhuma pergunta pede dado de saúde além da autodeclaração opcional; as lacunas estão listadas como perguntas; índice `docs/research/README.md` atualizado (e, de passagem, o status da P3 corrigido para "Aprovada pelo `lider-design` (2026-11-05)", pendência do plano PO-001, seção 7.2).

### 3 – `seguranca-privacidade`: SP-1 parecer sobre o termo e os dados
Demanda final, escrita depois da conferência do F2-1 (§8). É o texto repassado ao agente.

- **Objetivo:** dar parecer de privacidade sobre o rascunho do termo, a triagem e o tratamento de dados da F2, para que o termo chegue ao advogado(a) (D-029) já sem problema de privacidade conhecido e com as perguntas jurídicas organizadas.
- **Contexto:** pesquisa qualitativa de produto (não é atendimento de saúde): 6 a 8 adultos brasileiros que se identificam com o TDAH, sessões remotas de 60 min, com triagem por formulário, chamada de vídeo, tela do celular compartilhada e gravação opcional (áudio + tela). Guardião dos dados: o dono do produto. Nenhum dado de participante entra no repositório nem em modelo antes de anonimizado (D-015, CA 4 da PO-018). Ferramentas de formulário, chamada e gravação, incentivo, responsável e contato ainda **não** foram definidos pelo usuário (protocolo §11, U1 a U7): o parecer deve dizer o que exigir de cada ferramenta, não escolher uma.
- **Entradas:** `docs/research/PO-018-f2/termo-consentimento-rascunho.md`, `dados.md`, `triagem.md`, `protocolo.md` (§4 a §7, §11, §12) e `roteiro.md` (Parte 0, pergunta A1, linha "notificação na tela" de B.2, Parte D); `docs/seguranca/privacidade/PO-001-parecer-posicionamento-tdah.md` §4 e §7; história PO-018 (CA 2, 3 e 4); este plano §8.
- **Entregável:** `docs/seguranca/privacidade/PO-018-parecer-termo-f2.md`, com um parecer por item abaixo, achados classificados (Crítico, Alto, Médio, Baixo) com a correção sugerida e quem corrige (`pesquisador-design` no F2-1b, usuário ou advogado(a)), e uma lista final "**bloqueia a triagem**", "**bloqueia a 1ª sessão**" e "**só para o advogado(a)**".
  1. **Base legal do dado sensível:** autodeclaração de TDAH (LGPD art. 11, I). O item 1 da seção 11 do termo está específico e destacado? Os demais dados (contato, perfil, gravação) têm qual base?
  2. **Aceite da triagem:** a pergunta 4 coleta dado de saúde **antes** do termo. O aviso de abertura basta ou é preciso um aceite próprio antes da pergunta 4? Se for preciso, dizer o mínimo que ele deve conter (texto final fica com o `pesquisador-design` e o `ux-writer`).
  3. **Aceite separado para uso público agregado:** o item 2 junta "participar" com "usar o resultado para dizer 'pensado com pessoas com TDAH'" (D-016). Precisa de item separado? Se a pessoa não aceitar, ela pode participar e entrar na contagem?
  4. **Gênero (pergunta 6, opcional):** proporcional à finalidade (cota de mulheres, Q1)? Opções adequadas?
  5. **Gravação e transcrição:** consentimento separado e confirmação verbal bastam? Requisitos mínimos para a ferramenta de gravação e para a transcrição (local ou manual). Risco de dados de terceiros e de saúde na tela e na fala (Não perturbe, corte de trechos, pergunta A1).
  6. **Transferência internacional (art. 33):** o que muda no termo se a ferramenta de formulário, de chamada ou de gravação guardar dados fora do Brasil; requisitos para escolher a ferramenta (inclusive recursos de IA, resumo ou transcrição automática da própria ferramenta, que devem ficar desligados ou constar no termo, porque o termo §5 promete que nada vai a serviços de IA).
  7. **Prazos:** 7 dias (não selecionados), 90 dias depois da síntese (gravações), data-limite da planilha código ↔ pessoa, guarda do termo aceito e prazo de resposta ao titular. Propor valores ou faixas e dizer quais ficam com o advogado(a).
  8. **Guarda, acesso e segurança mínima** (`dados.md` §1, §4): suficientes? Pseudonimização P01–P08 e regra de anonimização (§3) bastam para a síntese e para as citações?
  9. **Direitos do titular e contato:** termo §9 e §10 e `dados.md` §5 (inclusive a impossibilidade de retirar a contribuição de uma síntese já anonimizada). Precisa nomear encarregado (DPO) ou basta o contato do estudo?
  10. **Incentivo e voluntariedade:** o pagamento mesmo em caso de desistência resolve? Algum cuidado com o valor ou com o dado necessário para pagar?
  11. **Recrutamento em comunidades:** convite público, autorização dos moderadores, nunca abordar quem postou sobre TDAH (protocolo §5). Suficiente?
  12. **Modelos de IA:** a regra de `dados.md` §1, item 2 (nada de participante em modelo antes de anonimizar; Ollama só sobre notas anonimizadas e conferidas) está correta e o termo §5 a descreve sem prometer mais ou menos do que acontece?
  13. **CEP/Conep:** pesquisa de produto com dado de saúde autodeclarado precisa de comitê de ética? Dar a leitura de privacidade e marcar para o advogado(a).
  14. **Forma de aceite remoto** (assinatura, formulário, e-mail) e prova do consentimento: o que é aceitável do ponto de vista de privacidade; a decisão final é do advogado(a).
  15. **Risco e menor de idade:** a frase "não há outros riscos esperados" (termo §9) é adequada? O fluxo de encerramento e apagamento de menor de 18 (triagem §3) está certo?
- **Ollama:** **não** envie ao Ollama o termo, `dados.md`, a triagem nem trechos deles. Pode usar só para revisão ortográfica do seu próprio parecer, depois de pronto, e para extração literal de artigos de lei de fonte pública.
- **Fora do seu escopo:** não altere arquivos de `docs/research/` (dono: `pesquisador-design`); não escolha ferramentas nem incentivo (decisão do usuário); não redija o termo final.
- **Pronto quando:** os 15 itens têm parecer; cada achado tem gravidade, correção e responsável; está explícito o que bloqueia a triagem, o que bloqueia a 1ª sessão e o que vai ao advogado(a); o índice de `docs/seguranca/privacidade/` (se houver) está atualizado.

### 4 – `pesquisador-design`: F2-1b ajuste
- Aplicar o SP-1 ao termo, aos dados e à triagem, e os ajustes A1 a A3 da conferência (§8); registrar no protocolo o que mudou e por quê. Pronto quando nenhum achado bloqueante fica aberto e há uma versão do termo "para revisão jurídica".

### 4b – `ux-writer`: UW-1 linguagem dos materiais para participantes
- **Objetivo:** linguagem simples e tom consistente nos textos que o participante lê: convite (protocolo §5), abertura e mensagens da triagem (triagem §1 e §4) e o termo.
- **Regra:** não mudar conteúdo, prazos, bases legais nem itens de consentimento; propor a mudança de redação e devolver ao `pesquisador-design` para incorporar antes do advogado(a). Sem Ollama no termo.
- **Pronto quando:** cada texto tem a versão revisada ou "sem mudança", e nenhuma frase proibida (parecer PO-001 §5.2) aparece no convite.

### 6 – `pesquisador-design`: F2-2 tarefas finais e piloto
- **Entradas:** protótipo aprovado na revisão final do plano do MVP; UX-A, UX-B e UX-C (seção "o que validar na F2"); links publicados pelo usuário.
- **Entregável:** em `roteiro.md`, para cada tarefa: enunciado final, estado inicial do protótipo, link (MVP ou variante), critério de sucesso (T1, T3 e T5 com a meta O1 de 80%), o que observar e como registrar; checklist do moderador antes de cada sessão (recarregar o protótipo, conferir a dica de primeiro uso, ordem da T2); guia do piloto e o que pode mudar depois dele.
- **Pronto quando:** as tarefas batem com o protótipo publicado e o piloto pode ser feito sem mais preparação.
- **Acréscimos (2026-11-05, `lider-design`):**
  - **Critério da T2 com a UX-C:** incorporar ao roteiro e ao protocolo §8 o critério de sucesso da T2b, a definição de "perda ou desvio" da T2a e o limiar em número absoluto para 6 e 8 participantes (ajuste A2) fechados em `docs/ux/PO-018-variante-caixa-de-entrada.md`, sempre como sinal de direção (D-023, P-04).
  - **Dados iniciais do protótipo:** combinar com o `designer-ui` (UI-1) dentro das restrições do plano PO-007-012 §8.3 (sem "Mercado"; uma lista com pendentes e concluídos para a T6; lista da T2b; sem dado pessoal) e registrar a cor e o ícone que a pré-seleção vai sugerir na T1.
  - **Pergunta rápida sobre o nome (PO-016):** no questionário, logo **depois** do C.3 (posicionamento), nunca antes da pergunta de busca. Mostrar no chat só os dois nomes, em texto, sem logotipo nem complemento: "Lista Leve" e "Nada Escapa", em **ordem alternada** pelo código (ímpares: Lista Leve primeiro; pares: Nada Escapa primeiro). Perguntas: "Qual destes nomes você abriria numa loja de apps? Por quê?" e "Algum deles passa uma ideia que incomoda você? Qual?". Registrar a escolha e as palavras exatas. É sinal qualitativo para o usuário (P-03), não votação. Tempo: até 2 min; entra como **primeiro item** da ordem de corte (A3), antes da T6. Não muda o termo (finalidade "como apresentar o app", §2) nem o tratamento de dados; não incluir no F2-1b, que está sob o SP-1.

### 9 – `pesquisador-design`: F2-3 síntese
- Demanda detalhada quando as sessões terminarem. Já fixado: entrada só de notas anonimizadas trazidas pelo usuário; saída `docs/research/PO-018-f2/sintese.md` com respostas às Q1–Q6, resultado por tarefa, SUS, recomendação sobre D-003 (T2, P-04) e sobre preço (P-05), e o registro que serve de lastro para "pensado com pessoas com TDAH" (D-016).

## 4. Riscos
- **Viés do moderador:** se o próprio dono do produto conduzir, a tendência é ajudar ou defender o app. Mitigação: roteiro com regras de intervenção; se possível, um moderador neutro.
- **Participantes da rede pessoal:** respostas mais gentis. Mitigação: cotas do §3.3 e foco em comportamento observado, não em opinião.
- **Teste no celular × no computador:** o deslize e o teclado só são realistas no celular. O protocolo deve fixar o aparelho.
- **Atraso do advogado(a):** bloqueia a primeira sessão (D-029), não o MVP (D-018).

## 5. Conflitos e decisões
| Data | Conflito | Decisão | Motivo | Quem ajusta |
|---|---|---|---|---|
| 2026-11-05 | Relatório §3.4 aceita UMUX-Lite ou SUS. | SUS. | Meta O1 da visão é SUS ≥ 68. | `pesquisador-design` |
| 2026-11-05 | Tarefas dependem do protótipo novo, mas o termo não pode esperar. | Dividir em F2-1 (agora) e F2-2 (depois da revisão final). | O termo é o caminho mais longo. | `pesquisador-design` |
| 2026-11-05 | Relatório §3.3 pedia equilibrar a amostra por medicação; a demanda F2-1 proíbe perguntar medicação. | Medicação fora da amostra (aceita a decisão do pesquisador). | Minimização do dado de saúde (parecer PO-001 §4); o ganho de diversidade não justifica mais um dado sensível. | — (já aplicado) |
| 2026-11-05 | O pesquisador marcou convite e mensagens da triagem "para o `ux-writer` revisar", mas o plano não tinha etapa do `ux-writer`. | Nova etapa UW-1, depois do F2-1b e antes do advogado(a). | O advogado(a) deve ver o texto final; mexer na redação depois da revisão jurídica a invalidaria. | `ux-writer` |
| 2026-11-05 | O SUS mede o MVP (meta O1), mas a T2b (variante) vinha antes do SUS. | SUS antes da T2b (ajuste A1). | Sem isso, a nota do MVP mistura a experiência da variante. | `pesquisador-design` |
| 2026-11-05 | O `ux-writer` (PO-016) sugeriu levar dois nomes à F2; o SP-1 está em andamento sobre o roteiro. | Pergunta do nome entra no **F2-2**, depois do C.3 e como primeiro item da ordem de corte. | Não mexe no material sob parecer; sem dado novo; não induz a pergunta de busca. | `pesquisador-design` |

## 6. Decisões do usuário
1. Quem modera as sessões (você ou outra pessoa) e se você entra só no piloto (recomendo não entrar na amostra).
2. Incentivo: sim ou não, e valor (vai no termo).
3. Ferramenta de chamada e gravação, e onde guardar as gravações (vai no termo e no parecer).
4. Aparelho do teste: celular do participante pelo link (recomendado) ou outro.
5. Advogado(a) (P-02) e publicação dos dois links do protótipo.

## 7. Registro de etapas
| Data | Etapa | Agente | Resultado |
|---|---|---|---|
| 2026-11-05 | Plano de design da F2 | `lider-design` | Planejado |
| 2026-11-05 | F2-1: protocolo, triagem, roteiro, termo (rascunho) e inventário de dados | `pesquisador-design` | Entregue |
| 2026-11-05 | Conferência do F2-1 | `lider-design` | **Aprovado** para o SP-1, com ajustes A1 a A3 para o F2-1b/F2-2 (§8) |
| 2026-11-05 | Demanda do F2-2 ampliada: critério da T2 (UX-C), dados iniciais (UI-1) e pergunta do nome (PO-016) | `lider-design` | Registrado no §3, item 6; não afeta o SP-1 nem o F2-1b |

## 8. Conferência do F2-1 (2026-11-05, `lider-design`)

**Parecer: aprovado para seguir ao SP-1.** Os 5 arquivos existem; o termo cobre todos os itens do relatório §3.5 (tabela de cobertura no próprio termo); a triagem só pede, como dado de saúde, a autodeclaração opcional, sem laudo, tipo, medicação ou comorbidades, e encerra menor de 18; as lacunas viraram perguntas ao usuário (protocolo §11, U1 a U7); o índice `docs/research/README.md` foi atualizado e o status da P3 corrigido. Nenhum ajuste abaixo muda o tratamento de dados, por isso não seguram o SP-1.

### 8.1 Decisões do pesquisador

| # | Decisão | Parecer | Observação |
|---|---|---|---|
| 1 | T2 dentro do participante, ordem fixa (T2a no MVP logo após a T1; T2b na variante no fim) e limiar de direção "≥ 3 de 8" | **Aprovada**, com ajuste A2 | A ordem fixa preserva a linha de base de D-003; o efeito de ordem (favorece a variante) está registrado como limitação. O limiar é proposta para a UX-C e o F2-2, não decisão: precisa valer também para N = 6 e continua sendo só direção; D-003 só muda por decisão do usuário (D-023). |
| 2 | Medicação fora da amostra | **Aprovada** | Ver §5 (conflito com o relatório §3.3). |
| 3 | Pergunta 6 de gênero, opcional | **Aprovada**, condicionada ao SP-1 (item 4 da demanda) | Sem ela a cota de mulheres (Q1) não é verificável. Opções finais com o `ux-writer` (UW-1). |
| 4 | Ajustes ao §3.4: banco no lugar de dentista; âncoras de preço depois da faixa espontânea (registrando antes e depois); pergunta de busca antes das frases de posicionamento | **Aprovados** | Os três reduzem viés (saúde na tarefa, ancoragem, indução pela frase). O acréscimo "sem abrir nada pessoal" na pergunta A1 também está aprovado. |
| 5 | Tempos: abertura 3 + entrevista 17 + teste 30 + questionário 10 | **Aprovados como ponto de partida**, com ajuste A3 | A soma das tarefas com T6 dá 31 min e o questionário com o encerramento dá 12 min: a sessão real tende a 63 a 65 min, sem folga para compartilhar a tela. |

### 8.2 Ajustes (não bloqueiam o SP-1)

| # | Gravidade | Ajuste | Quem | Quando |
|---|---|---|---|---|
| A1 | Importante | Aplicar o **SUS antes da T2b**: T1 → T2a → T3 → T4 → T5 → (T6) → SUS → T2b → pergunta de comparação → preço → posicionamento. Tirar a frase "Pense no aplicativo como um todo" e dizer "Pense no aplicativo que você usou até agora". | `pesquisador-design` | F2-1b |
| A2 | Importante | Limiar da T2 em número absoluto (ex.: "pelo menos 3 participantes, com 6 ou 8") e explícito que é sinal de direção para a UX-C, não critério de decisão. | `pesquisador-design` (com a UX-C) | F2-2 |
| A3 | Importante | Agendar **75 min** de janela (sessão de 60 + folga) e dizer no termo "cerca de 1 hora" com a janela reservada; definir a **ordem de corte** se o tempo apertar (1º T6, 2º pergunta sobre "neurodivergente", 3º pergunta A6), conferida no piloto. T1, T3, T5 e o SUS nunca são cortados (meta O1). | `pesquisador-design` | F2-1b (termo) e F2-2 (ordem de corte) |
