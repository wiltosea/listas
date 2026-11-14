# Plano de design – PO-001 Refinamento do produto (viabilidade comercial e TDAH)

- **História:** [PO-001](../../produto/historias/PO-001-refinamento-produto-tdah.md) (épico de descoberta)
- **Escopo deste plano:** só a **etapa de pesquisa** (critérios de aceite 1 a 5 do épico). Sem mudança de UI.
- **Status:** aprovado (etapa de pesquisa concluída; PO-001 aceita em 2026-11-05). Continuação nos planos [PO-007 a PO-012](PO-007-012-mvp-regras-revisadas.md), [PO-018](PO-018-pesquisa-primaria-f2.md) e [PO-016](PO-016-nome-do-app.md).
- **Criado em:** 2026-11-04

## 1. Decisões de coordenação

### 1.1 Dividir a pesquisa em 3 execuções do `pesquisador-design`
A demanda (blocos A a F) é grande demais para uma execução só: risco de pesquisa rasa, fontes sem verificação e contexto estourado. Divisão:

| Execução | Escopo | Saída (rascunho de trabalho) | Depende de | Paralelo com |
|---|---|---|---|---|
| **P1 – Mercado, concorrentes e monetização** | A1–A5, C1–C5, E1 (levantamento), E4 | `docs/research/PO-001-p1-mercado-monetizacao.md` | — | P2, `seguranca-privacidade` |
| **P2 – TDAH, evidências e comunidade** | B1–B7, E2 (levantamento), E3 | `docs/research/PO-001-p2-tdah-evidencias.md` | — | P1, `seguranca-privacidade` |
| **P3 – Síntese** | D1–D2, F1–F2, consolidação de todos os blocos | `docs/research/PO-001-pesquisa-tdah-mercado.md` (relatório final) | P1 e P2 aprovados | — |

Motivo da divisão: os blocos A/C e B são independentes entre si (fontes e métodos diferentes); D e F dependem dos dois. B4 (parecer por regra) fica na P2 porque depende da literatura e dos relatos; a P3 pode ajustá-lo com base nas críticas de concorrentes da P1.

### 1.2 `analista-ux`: não agora; parecer curto depois da P3
- **Não opinar antes da pesquisa:** a tabela de regras × TDAH é de hipóteses; um parecer de UX agora ancoraria a pesquisa e não há mudança de UI para analisar.
- **Depois da P3, antes do `product-owner` consolidar:** parecer curto (sem análise completa de fluxo) sobre as regras com parecer "contrariada" ou "sem evidência" e as lacunas de maior valor, apontando impacto de UX e heurísticas. Serve de insumo para as propostas de mudança de regra que o PO levará ao usuário. A análise de UX completa só acontece quando houver história de mudança de UI.

### 1.3 `seguranca-privacidade`: pode rodar em paralelo, sem conflito
- Escreve em outra pasta (`docs/seguranca/privacidade/`), não há disputa de arquivo.
- Para evitar retrabalho: o pesquisador só **levanta** os pontos de E1/E2 com fontes; o **parecer final** sobre lojas, ANVISA, CONAR/CDC e LGPD é do `seguranca-privacidade`. Em divergência regulatória/legal, prevalece o parecer dele.
- Se a P1/P2 já estiver pronta quando ele rodar, ele pode lê-la como insumo, mas não é bloqueante.

### 1.4 Perguntas ao usuário (não bloqueiam a pesquisa)
A pesquisa segue com premissas padrão; o usuário pode respondê-las em paralelo:
- Mercado (P1): premissa **Brasil prioritário + referências globais**.
- Público (P2): premissa **adultos (18+)**; adolescentes só como observação de risco.
- Monetização (P1): premissa **avaliar todos os modelos**, sem restrição.
- Pesquisa primária (P3/F2): o plano é proposto; execução só se o usuário aprovar.

## 2. Ordem de acionamento

1. **Em paralelo:** `pesquisador-design` P1 · `pesquisador-design` P2 · `seguranca-privacidade` (demanda já escrita pelo PO na história).
2. `lider-design`: conferir P1 e P2 (devolver se faltar algo).
3. `pesquisador-design` P3 (síntese e relatório final).
4. `lider-design`: conferir o relatório final contra os critérios 1 a 5.
5. `analista-ux`: parecer curto sobre regras e lacunas.
6. `product-owner`: consolidação (critérios 6 e 7).

## 3. Demandas

### Regras comuns às três execuções (P1, P2, P3)
- Ler: [PO-001](../../produto/historias/PO-001-refinamento-produto-tdah.md) (seção "Demanda para o pesquisador-design", regras de qualidade), [visao.md](../../produto/visao.md), [decisoes.md](../../produto/decisoes.md), `CLAUDE.md`.
- Pesquisa secundária apenas. Data de referência: 2026-11-04; preferir as fontes mais recentes e informar o ano de cada dado.
- Toda afirmação factual com link e data de acesso. Rotular cada achado como **Evidência científica**, **Dado de mercado**, **Relato de comunidade** ou **Inferência do pesquisador**; grau de confiança (alto/médio/baixo) em cada conclusão.
- Pergunta sem resposta: declarar "não respondida" e o motivo. Não inventar números.
- Fora de escopo para o produto: qualquer coisa que configure diagnóstico, tratamento ou acompanhamento clínico.

### P1 – `pesquisador-design`: Mercado, concorrentes e monetização
- **Objetivo:** levantar mercado, concorrência e modelos de receita para decidir se e como o app é comercialmente viável no Brasil.
- **Escopo:** blocos A (A1–A5), C (C1–C5), E1 (só levantamento de políticas Google Play/App Store, ANVISA RDC 657/2022, CONAR/CDC, com fontes) e E4.
- **Entregável:** `docs/research/PO-001-p1-mercado-monetizacao.md` com:
  - Tabela de **≥ 8 concorrentes, ≥ 4 voltados ou populares entre pessoas com TDAH**, confirmando quais existem e estão ativos em 2026: preço (R$ quando houver, e US$), modelo de monetização, plataformas, pt-BR sim/não, funcionalidades principais, nota nas lojas (com data), principais críticas (com fonte).
  - Lacunas de mercado (A5) e espaço para um app simples em pt-BR.
  - Benchmarks de conversão e retenção (C5) com fonte e ano.
  - Lista de riscos de mercado e regulatórios levantados, cada um com mitigação sugerida.
- **Pronto quando:** todas as perguntas de A, C, E1 e E4 respondidas ou declaradas não respondidas; tabela completa; fontes e rótulos em tudo.

### P2 – `pesquisador-design`: TDAH, evidências e comunidade
- **Objetivo:** reunir o que se sabe sobre adultos com TDAH e ferramentas de tarefas, e avaliar as regras atuais do produto com base nisso.
- **Escopo:** bloco B (B1–B7), E2 (só levantamento: quando dado de uso vira dado de saúde na LGPD, cuidados) e E3.
- **Entregável:** `docs/research/PO-001-p2-tdah-evidencias.md` com:
  - B1–B3 separando literatura científica (força da evidência) de relatos de comunidade (Reddit r/ADHD, r/adhdwomen, comunidades brasileiras, avaliações de apps).
  - Não tratar TDAH como grupo homogêneo (apresentações, adultos × adolescentes, com/sem medicação).
  - **B4:** tabela com as 7 regras (D-003 a D-009) e parecer **apoiada / contrariada / sem evidência**, justificativa, fonte e confiança.
  - **B5:** lacunas ordenadas por força de evidência de valor, mais o que estiver faltando na lista.
  - **B6:** práticas a evitar; **B7:** diretrizes de acessibilidade cognitiva aplicáveis (W3C COGA e outras), resumidas em itens acionáveis.
  - Riscos de dados sensíveis e de estigma/ética, cada um com mitigação sugerida.
- **Pronto quando:** todas as perguntas de B, E2 e E3 respondidas ou declaradas não respondidas; as 7 regras com parecer; fontes e rótulos em tudo.

### P3 – `pesquisador-design`: Síntese e relatório final
- **Objetivo:** transformar P1 e P2 no relatório que o PO usará para refinar visão, backlog e roadmap.
- **Entradas:** P1, P2 aprovados; se já existir, o parecer do `seguranca-privacidade` em `docs/seguranca/privacidade/` (para alinhar E1/E2).
- **Escopo:** D1–D2, F1–F2 e consolidação.
- **Entregável:** `docs/research/PO-001-pesquisa-tdah-mercado.md` com:
  - Resumo executivo (até 1 página): principais achados, recomendações e confiança.
  - Respostas de todos os blocos A–F (pode resumir e remeter a P1/P2 para detalhes), mantendo rótulos e fontes.
  - B4 revisado à luz das críticas de concorrentes da P1.
  - D1: 3 a 5 diferenciais defensáveis, com justificativa. D2: comparação dos 3 posicionamentos (alcance, estigma, lojas, confiança) e recomendação.
  - Lista consolidada de **riscos** (alegações de saúde, lojas, LGPD/dados sensíveis, estigma, dependência de terceiros, mercado), cada um com mitigação; indicar que o parecer legal final é do `seguranca-privacidade`.
  - F1: métricas de sucesso com metas de referência e a fonte do benchmark. F2: plano enxuto de pesquisa primária (objetivo, perfil e recrutamento, roteiro resumido, esforço), para o usuário decidir.
  - Atualizar o índice de `docs/research/`, se existir.
- **Pronto quando:** critérios de aceite 1 a 5 do épico atendidos (checklist no fim do relatório).

### P3 – versão final (2026-11-05; substitui a demanda acima onde divergir)
- **Objetivo:** consolidar P1, P2 e o parecer de privacidade no relatório final que o PO usará para refinar visão, backlog e roadmap.
- **Entradas (ler nesta ordem):** [parecer do `seguranca-privacidade`](../../seguranca/privacidade/PO-001-parecer-posicionamento-tdah.md) · [P1](../../research/PO-001-p1-mercado-monetizacao.md) · [P2](../../research/PO-001-p2-tdah-evidencias.md) · seção 7.1 e seção 6 deste plano · [PO-001](../../produto/historias/PO-001-refinamento-produto-tdah.md) · [decisoes.md](../../produto/decisoes.md).
- **Entregável:** `docs/research/PO-001-pesquisa-tdah-mercado.md` com tudo o que pede a demanda P3 original (resumo executivo de até 1 página; A–F resumidos com remissão a P1/P2; B4 revisado; D1; D2; riscos consolidados; F1; F2; checklist dos critérios 1 a 5), mais:
  1. **Parecer prevalece em E1/E2:** onde P1/P2 divergirem do parecer, adotar o parecer e citar a seção dele (ex.: formulário *Health apps* = "sem funções de saúde"; LGPD por cenário A–E). Não reescrever o parecer; resumir e remeter.
  2. **D2:** usar a tabela 5.1 do parecer como coluna de risco regulatório/privacidade; avaliar só alcance, estigma e confiança; recomendar. Divergência com o parecer vira item para o PO, não sobrescreve.
  3. **Riscos consolidados:** unir E4 (P1, R1–R9 e RR1–RR4), E3 (P2) e os riscos R1–R9 do parecer, sem duplicar; manter a gravidade do parecer nos riscos legais; marcar "parecer final: `seguranca-privacidade`".
  4. **F1:** separar métricas (a) medíveis sem SDK (Play Console / App Store Connect agregados, avaliações, pesquisa primária), (b) que exigem analytics opt-in sem ID, marcadas como **condicionadas à decisão 2 do parecer**. Meta e fonte do benchmark (C5) em cada uma.
  5. **F2:** incluir os cuidados do parecer (termo de consentimento, minimização, descarte, revisão jurídica do termo) e as perguntas abertas da P2 (seção 8) e da P1 (disposição a pagar, âncoras de preço). Registrar que a frase "pensado com pessoas com TDAH" só é permitida se F2 acontecer.
  6. **B4 revisado:** cruzar com P1 (rec. 6: caixa de entrada nos concorrentes reforça a crítica a D-003; críticas de paywall/configuração). Manter "contrariada"/"sem evidência" quando for o caso.
  7. **Lacunas da conferência (seção 7.1):** tentativa curta de notas/críticas do Google Play (≥ 5 apps) e de relatos brasileiros em pt-BR (avaliações App Store BR, Reclame Aqui); C3 (anúncios × distração) reconciliado ou declarado não respondido. Tempo limitado: se não houver fonte verificável, declarar "não respondida" com motivo e levar ao F2.
  8. **Decisões para o usuário:** lista única consolidando as de P1 (seção 7), P2 (seção 8) e parecer (seção 8), sem duplicar.
  9. **Índice `docs/research/README.md`:** não houve sobrescrita; atualizar o status de P1 e P2 para "Aprovada pelo `lider-design` (2026-11-05)" e acrescentar a linha do relatório final.
- **Delegação ao Ollama (obrigatória):** seguir `docs/processo/delegacao-ollama.md` com `scripts/ollama.sh`. Uma seção por chamada (até ~2 páginas), formato fixo. Exemplos: extrair a tabela de riscos de cada documento em linhas `ID | risco | mitigação`; listar perguntas não respondidas de cada seção; rascunhar o resumo de cada bloco; revisão ortográfica final por seção. **Não** delegar o B4 revisado, D1, D2, a recomendação, nem a conclusão de risco. Atenção: numa extração de status em lote o modelo local inventou códigos; dar entrada pequena e conferir tudo contra o texto. Informar no fim o que foi delegado.
- **Pronto quando:** critérios de aceite 1 a 5 do épico atendidos (checklist no fim); itens 1 a 9 acima cumpridos ou declarados não respondidos com motivo; nenhuma afirmação regulatória contrária ao parecer; fontes, rótulos e confiança em tudo.

### `analista-ux` (depois da P3): parecer curto (demanda original; ver versão final abaixo)
- **Objetivo:** dar visão de UX sobre o que a pesquisa indica mudar, antes de o PO propor mudanças de regra ao usuário.
- **Entradas:** relatório final, P2 (B4–B7), protótipo `prototipo/Main.dc.html`.
- **Entregável:** `docs/ux/PO-001-parecer-regras-tdah.md`: para cada regra "contrariada" ou "sem evidência" e para as 3 a 5 lacunas de maior valor, impacto de UX, heurísticas envolvidas e direção sugerida (sem desenhar telas).
- **Pronto quando:** cada item tem impacto e direção; nada de critério de aceite de UX detalhado (virá nas histórias de UI).

### `analista-ux` – versão final (2026-11-05; substitui a demanda acima onde divergir)
- **Objetivo:** dar a visão de UX sobre o que a pesquisa indica mudar nas regras, como insumo para as propostas que o PO levará ao usuário (critério 7). **Não** é análise completa de fluxo nem decide regra.
- **Entradas (nesta ordem):** [relatório final](../../research/PO-001-pesquisa-tdah-mercado.md) seções 0, 4.2.4 (B4 revisado), 4.2.5, 5 (itens 1 a 5) e 6 (decisão 9) · [P2](../../research/PO-001-p2-tdah-evidencias.md) §4.4 a §4.7 (B4 a B7) · `prototipo/Main.dc.html` (comportamento atual de deslize, apagar, concluídos, Início e criação de lista) · `CLAUDE.md` (regras de produto) · [decisoes.md](../../produto/decisoes.md) · [parecer de privacidade](../../seguranca/privacidade/PO-001-parecer-posicionamento-tdah.md) §5.2 (só para não sugerir nada que vire função de saúde).
- **Escopo (itens a analisar):**
  1. **D-006** deslize (contrariada no formato atual) junto com **D-004** (apoiada só com desfazer): deslize como atalho + desfazer + meio visível + dica no primeiro uso.
  2. **D-003** modo foco (sem evidência): captura rápida sem abrir outra lista e contagem de pendentes no Início, sem quebrar o "sem distração".
  3. **D-007** Concluídos (sem evidência): visibilidade, recolher ou não, retorno ao concluir.
  4. **D-008** cor e ícone (apoiada em parte): pré-seleção na criação.
  5. **Lacunas de maior valor** (até 5, na ordem do relatório): desfazer; lembretes opcionais com pista saliente e controle do usuário; visibilidade e captura fora do app (widget, compartilhar para o app); quebrar tarefa em passos; recomeçar sem culpa.
  6. **Restrições "não fazer"** (P2 B6): registrar como restrições de design, em lista curta, sem análise.
- **Entregável:** `docs/ux/PO-001-parecer-regras-tdah.md` (criar `docs/ux/` e, se não existir, `docs/ux/README.md` com o índice). Para cada item de 1 a 5, uma linha/bloco com: **problema de UX hoje** (no protótipo, quando se aplica) · **heurísticas** (Nielsen e/ou itens W3C COGA citados pelo número) · **impacto** (alto/médio/baixo, com o motivo em uma frase) · **direção sugerida** (sem desenhar telas, sem critério de aceite detalhado) · **conflito com regra atual** (qual regra e o que mudaria nela; ou "nenhum") · **o que validar na F2** (remeter às tarefas T1 a T6 do relatório, seção 3.4) · **dependências** (ex.: texto para o `ux-writer`, componente novo para o `design-ops`, plataforma Android/iOS). No fim: **ordem sugerida** dos itens por impacto × esforço, **parecer por item** (Recomendado / Recomendado com condições / Não recomendado) e **perguntas para o usuário**, se houver. Tamanho-alvo: 2 a 4 páginas.
- **Regras:** basear-se na pesquisa (citar a seção) e nas heurísticas; o que for opinião própria, marcar como tal. Nada de função que pergunte diagnóstico, monitore sintomas ou prometa efeito (parecer §5.2). Itens fora do escopo da PO-001 vão como observação para o PO, não como proposta.
- **Delegação ao Ollama (obrigatória, restrita):** seguir `docs/processo/delegacao-ollama.md` com `scripts/ollama.sh` (`qwen3:8b`). Na P3, a **classificação** errou ~60% e um resumo trocou números e rótulos; por isso, delegar **só**: (a) **extração literal curta**, uma seção por chamada, formato fixo, ex.: listar os itens do B7 (P2 §4.7) como `nº COGA | item`; listar as práticas do B6 (P2 §4.6) uma por linha; extrair do `Main.dc.html`, um trecho de até ~150 linhas por chamada, os textos visíveis e handlers ligados a deslize, apagar e concluídos como `elemento | comportamento`; (b) **revisão ortográfica** do parecer, uma seção por chamada. **Não** delegar: atribuição de heurística, impacto, direção, parecer por item, ordem de prioridade. Conferir toda extração contra o original (atenção a itens inventados ou numerados por conta própria). Registrar no fim do documento o que foi delegado e o resultado da conferência, e informar em uma linha na resposta final.
- **Pronto quando:** itens 1 a 5 com todos os campos preenchidos e parecer; restrições do item 6 listadas; ordem sugerida e perguntas presentes; fontes (seções do relatório/P2) citadas; nenhuma tela desenhada nem critério de aceite detalhado; registro da delegação ao Ollama.

## 4. Riscos e dependências
- **Volume de fontes / dados desatualizados:** notas e preços das lojas mudam; exigir data em cada dado.
- **Duplicação com `seguranca-privacidade`** em E1/E2: mitigada pela divisão "levantamento × parecer final" (1.3).
- **Viés de confirmação** a favor das regras atuais: B4 deve aceitar "contrariada" quando a evidência indicar.
- **Sobreposição P1/P2** nas críticas de usuários a apps: P1 cobre críticas por app (tabela); P2 cobre padrões de abandono do público (B3). A P3 reconcilia.

## 5. Registro de etapas
| Data | Etapa | Agente | Resultado |
|---|---|---|---|
| 2026-11-04 | Plano da etapa de pesquisa | `lider-design` | Planejado |
| 2026-11-04 | P1 – Mercado, concorrentes e monetização | `pesquisador-design` | Entregue: [P1](../../research/PO-001-p1-mercado-monetizacao.md) |
| 2026-11-04 | P2 – TDAH, evidências e comunidade | `pesquisador-design` | Entregue: [P2](../../research/PO-001-p2-tdah-evidencias.md) |
| 2026-11-04 | Parecer de posicionamento (E1/E2) | `seguranca-privacidade` | Entregue: [parecer](../../seguranca/privacidade/PO-001-parecer-posicionamento-tdah.md) |
| 2026-11-05 | Conferência de P1 e P2 | `lider-design` | **P1 aprovada · P2 aprovada**, com lacunas não bloqueantes repassadas à P3 (seção 7.1) |
| 2026-11-05 | P3 – Síntese | `pesquisador-design` | Liberada (demanda final na seção 3, "P3 – versão final") |
| 2026-11-05 | P3 – Síntese | `pesquisador-design` | Entregue: [relatório final](../../research/PO-001-pesquisa-tdah-mercado.md) |
| 2026-11-05 | Conferência da P3 (critérios 1 a 5) | `lider-design` | **Aprovada** (seção 7.2) |
| 2026-11-05 | Parecer curto de UX | `analista-ux` | Liberado (demanda final na seção 3, "`analista-ux` – versão final") |
| 2026-11-05 | Parecer curto de UX | `analista-ux` | Entregue: [parecer](../../ux/PO-001-parecer-regras-tdah.md) (Aprovado com ajustes); usado pelo `product-owner` nas propostas PR-01 a PR-05 |
| 2026-11-05 | Consolidação e decisões do usuário (D-013 a D-030) | `product-owner` / usuário | PO-001 aceita; plano encerrado |

## 6. Conflitos e decisões
| Data | Conflito | Decisão | Motivo | Quem ajusta |
|---|---|---|---|---|
| 2026-11-05 | P1 (E1) diz que citar TDAH "provavelmente exige" a declaração de saúde no Google Play; o parecer diz que o formulário *Health apps* deve marcar "sem funções de saúde" e que o que muda o enquadramento é a finalidade declarada e as funções. | Prevalece o **parecer**. | Regra 1.3: em divergência regulatória/legal, prevalece o `seguranca-privacidade`. | `pesquisador-design` na P3 |
| 2026-11-05 | P1 (R3, rec. 5) e P2 (seção 8) propõem métricas que pressupõem analytics no app (retenção por usuário, uso de desfazer, apagar seguido de desfazer); o parecer recomenda que **nenhum dado identificável saia do aparelho** enquanto houver menção a TDAH, com métricas só por dados agregados das lojas. | F1 deve separar métricas **medíveis sem SDK** (consoles das lojas, avaliações, pesquisa primária) das que **dependem de analytics opt-in sem ID**, marcando estas como condicionadas à decisão 2 do parecer. | Parecer prevalece em E2; a decisão final do princípio é do usuário. | `pesquisador-design` na P3 |
| 2026-11-05 | D2: o parecer já classifica os 3 posicionamentos por risco regulatório e de privacidade (recomenda "simples, para quem se distrai fácil", TDAH só como complemento). | A P3 **adota** a coluna de risco do parecer sem reavaliá-la e avalia só alcance, estigma e confiança. Se a recomendação comercial divergir, registrar a divergência para o PO e o usuário, sem sobrescrever o parecer. | Evitar duplicação e conflito de autoridade. | `pesquisador-design` na P3 |
| 2026-11-05 | P2 não delegou ao Ollama (sem shell na execução). | Aceito para P1/P2; a P3 deve delegar. | Terminal disponível agora. | `pesquisador-design` na P3 |
| 2026-11-05 | Na P3, o Ollama (`qwen3:8b`) errou ~60% na classificação temática de avaliações e errou rótulos/números em um resumo (C1–C3); extrações curtas e ortografia funcionaram. | Nas próximas etapas, delegar só **extração literal curta** e **ortografia**; **não** delegar classificação, atribuição de heurística, impacto ou direção. | Evidência da própria P3 (relatório, seção 11). | `analista-ux` e demais etapas |

## 7. Revisão

### 7.1 Conferência de P1 e P2 (2026-11-05)

**P1: aprovada.** Tabela com 17 apps (10 voltados ou populares no público TDAH), preços em R$ e US$, notas datadas, críticas com fonte; A5, C1–C5, E1 (levantamento) e E4 (9 riscos de mercado + 4 regulatórios, com mitigação) completos; rótulos e confiança presentes. Lacunas declaradas com motivo (aceitas): mercado BR em R$ e base ativa por app (relatórios pagos), conversão/retenção específicas do Brasil, funções pelas quais brasileiros pagariam.
- **Importante (não bloqueante):** faltam **notas e críticas do Google Play**, e o produto é **Android primeiro**. A P3 deve tentar fontes alternativas (ex.: AppBrain, páginas públicas de agregadores) para ao menos 5 apps; se não der, manter como lacuna e incluir o roteiro de coleta manual que a P1 ofereceu.
- **Detalhe:** C3 deixou a evidência científica sobre anúncios e distração para a P2, que não a tratou de forma explícita (só B6 "sem anúncios intrusivos"). A P3 reconcilia ou declara não respondida.

**P2: aprovada.** B1–B7 completos, heterogeneidade tratada (4.0), B4 com as 7 regras (D-006 contrariada; D-003 e D-007 sem evidência; D-004 e D-008 apoiadas com condição; D-005 e D-009 apoiadas), B5 com 8 lacunas ordenadas + 6 itens novos, E2 e E3 com mitigação, checklist no fim. Lacunas declaradas com motivo (aceitas): r/adhdwomen e comunidade brasileira, timers isolados, modo escuro, guia ANPD sobre inferência (o parecer confirmou que não existe guia publicado).
- **Importante (não bloqueante):** a falta de **relatos brasileiros** fragiliza D1/D2 (pt-BR e marca local são diferenciais propostos). A P3 deve fazer uma tentativa curta de proxy (ex.: avaliações em pt-BR da App Store BR de Tiimo, Structured, Routinery, Todoist; Reclame Aqui) ou declarar a lacuna e levá-la ao F2 como prioridade.
- **Detalhe:** delegação ao Ollama não realizada (ver seção 6).

**Índice `docs/research/README.md`:** conferido em 2026-11-05. As duas linhas (P1 e P2) estão presentes; **não houve sobrescrita**. A P3 só precisa atualizar o status de P1/P2 para "Aprovada pelo `lider-design` (2026-11-05)" e acrescentar a linha do relatório final.

### 7.2 Conferência do relatório final (P3, 2026-11-05)

**P3: aprovada.** Critérios 1 a 5 do épico atendidos, conferidos no texto (não só no checklist da seção 8):
- **1:** A–F respondidos (seções 4.1 a 4.6) ou declarados não respondidos com motivo e destino (seção 7); fontes novas na seção 10.
- **2:** rótulos [Ciência]/[Mercado]/[Comunidade]/[Diretriz]/[Inferência] e confiança em tabelas e conclusões.
- **3:** P1 A4 (17 apps, 10 de TDAH) + Google Play BR para 10 apps (4.1.1).
- **4:** as 7 regras com parecer revisado e justificativa (4.2.4); D-006 segue "contrariada", D-003 e D-007 "sem evidência", sem viés a favor das regras atuais.
- **5:** riscos RC/RM/RD (4.5.4) com mitigação; gravidade do parecer nos riscos legais; "parecer final: `seguranca-privacidade`" registrado.

Itens 1 a 9 da demanda P3: cumpridos. Item 7 parcial e aceito: Reclame Aqui (HTTP 403) e App Store BR (feed vazio) sem acesso, declarados com motivo e levados à F2 (Q1, opcional C); C3 "parcialmente respondida" com evidência indireta e recomendação coerente com o parecer. D2 sem divergência com o parecer; o custo comercial (menos busca por "TDAH") foi levado ao PO. Correções sobre P1/P2 registradas (seção 9). Delegação ao Ollama feita e conferida (seção 11).

Detalhes (não bloqueantes, sem devolução):
- **Detalhe:** o índice `docs/research/README.md` ainda mostra a P3 como "aguarda conferência do `lider-design`". Atualizar para "Aprovada pelo `lider-design` (2026-11-05)" na próxima passagem do `pesquisador-design` (ex.: quando a F2 for decidida).
- **Detalhe:** a nota e a contagem do Google Play com `gl=BR` podem ser globais (limitação 2, declarada). Considerar na leitura da meta "nota ≥ 4,7" da F1.

**Próximo passo:** `analista-ux` (demanda final na seção 3). Depois, `product-owner` (critérios 6 e 7), levando as 9 decisões da seção 6 do relatório ao usuário.
