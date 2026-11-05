# Plano de design – PO-001 Refinamento do produto (viabilidade comercial e TDAH)

- **História:** [PO-001](../../produto/historias/PO-001-refinamento-produto-tdah.md) (épico de descoberta)
- **Escopo deste plano:** só a **etapa de pesquisa** (critérios de aceite 1 a 5 do épico). Sem mudança de UI.
- **Status:** planejado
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

### `analista-ux` (depois da P3): parecer curto
- **Objetivo:** dar visão de UX sobre o que a pesquisa indica mudar, antes de o PO propor mudanças de regra ao usuário.
- **Entradas:** relatório final, P2 (B4–B7), protótipo `prototipo/Main.dc.html`.
- **Entregável:** `docs/ux/PO-001-parecer-regras-tdah.md`: para cada regra "contrariada" ou "sem evidência" e para as 3 a 5 lacunas de maior valor, impacto de UX, heurísticas envolvidas e direção sugerida (sem desenhar telas).
- **Pronto quando:** cada item tem impacto e direção; nada de critério de aceite de UX detalhado (virá nas histórias de UI).

## 4. Riscos e dependências
- **Volume de fontes / dados desatualizados:** notas e preços das lojas mudam; exigir data em cada dado.
- **Duplicação com `seguranca-privacidade`** em E1/E2: mitigada pela divisão "levantamento × parecer final" (1.3).
- **Viés de confirmação** a favor das regras atuais: B4 deve aceitar "contrariada" quando a evidência indicar.
- **Sobreposição P1/P2** nas críticas de usuários a apps: P1 cobre críticas por app (tabela); P2 cobre padrões de abandono do público (B3). A P3 reconcilia.

## 5. Registro de etapas
| Data | Etapa | Agente | Resultado |
|---|---|---|---|
| 2026-11-04 | Plano da etapa de pesquisa | `lider-design` | Planejado |

## 6. Conflitos e decisões
_Nenhum até agora._

## 7. Revisão
_Pendente (conferência de P1, P2 e do relatório final)._
