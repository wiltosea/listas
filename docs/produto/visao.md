# Visão do produto (v1, refinada)

> **Status:** versão 1.1, de 2026-11-05. Consolida a [PO-001](historias/PO-001-refinamento-produto-tdah.md). **Confirmada pelo usuário em 2026-11-05** (respostas Q1 a Q18; decisões D-013 a D-030).
> **Substitui** a versão 0 (2026-11-04), que descrevia só a ideia inicial.
> **Base:** [relatório final de pesquisa](../research/PO-001-pesquisa-tdah-mercado.md) · [parecer de privacidade](../seguranca/privacidade/PO-001-parecer-posicionamento-tdah.md) (prevalece em lojas, ANVISA, CDC e LGPD) · [parecer de UX](../ux/PO-001-parecer-regras-tdah.md) · [decisões](decisoes.md).
>
> **Legenda:**
> - **[Fato]**: decidido pelo usuário ou já existe no protótipo.
> - **[Evidência]**: vem da pesquisa (com a seção indicada).
> - **[Decidido, D-0xx]**: proposto pelo PO na PO-001 e confirmado pelo usuário em 2026-11-05 (registro em [decisoes.md](decisoes.md)).
> - **[Hipótese]**: ainda precisa ser testada, de preferência na pesquisa primária (F2).

## 1. Visão em uma frase
**[Decidido, D-028]** Um app de listas para quem se distrai fácil: anotar antes de esquecer, ver uma lista de cada vez e nunca perder o que foi escrito, sem conta, sem anúncios e sem culpa.

## 2. O que é
**[Fato]** App móvel (Android primeiro, depois iPhone) de listas no estilo to-do, com várias listas independentes, cada uma com nome, cor e ícone. Ao entrar numa lista, só ela fica acessível (modo foco). Tudo é salvo na hora, no aparelho, e o que se apaga pode ser desfeito (D-020). Textos em pt-BR.

## 3. Público
- **Primário** **[Decidido, D-013 e D-014]**: adultos (18+) no Brasil, usuários de Android, que **se distraem fácil e já desistiram de apps de tarefas**. Inclui pessoas com TDAH, com ou sem diagnóstico. O app nunca pergunta isso a ninguém.
  - Ordem de grandeza **[Evidência, §4.1 A1]**: de 3,9 a 10,3 milhões de adultos no Brasil podem ter TDAH (de 2,8 a 8,2 milhões com Android). Esse número é população, não mercado endereçável.
- **Secundário** **[Hipótese]**: qualquer pessoa que quer listas simples e rápidas (compras, viagem, estudos). O tamanho desse grupo é desconhecido.
- **Fora do público** **[Decidido, D-013]**: menores de 18 anos (reabre o parecer de privacidade e as regras das lojas). Fora do mercado no lançamento: outros países e idiomas (D-014).

## 4. Problema
**[Evidência, §4.2]** (ciência sobre os déficits e relatos de comunidade, a maior parte em inglês; nada foi testado com brasileiros):
1. **A ideia escapa antes de ser anotada** (déficit de memória de trabalho, evidência forte). Capturar precisa ser imediato, sem sintaxe para decorar.
2. **A pessoa abandona o app em 1 a 3 semanas**, por configuração pesada, por notificações que viram ruído e por **culpa** com o acúmulo de tarefas. Na categoria Produtividade, só 4–5% dos usuários continuam ativos depois de 30 dias.
3. **Medo de perder ou apagar algo sem querer**, que fica maior com a impulsividade. No protótipo atual, apagar não tem volta (será corrigido: D-020).
4. **"Fora da vista, fora da mente":** a lista só ajuda se a pessoa lembrar de olhar para ela.
5. **Os apps "para TDAH" que existem** são agendas visuais ou programas caros, em inglês, com Android pior que o iOS e funções básicas cobradas (§4.1.1, avaliações do Google Play BR).

## 5. Proposta de valor
**[Decidido, D-028]** "Anote rápido, uma lista de cada vez, nada se perde."
- **Anote rápido:** Enter adiciona e mantém o teclado aberto; zero configuração para começar.
- **Uma lista de cada vez:** o modo foco tira as outras listas da frente.
- **Nada se perde:** tudo é salvo na hora e quem apaga sem querer pode desfazer **[Decidido, D-020]**.
- **Sem culpa:** sem *streaks*, sem atrasos em vermelho, sem notificação que você não pediu.
- **Seu, e só seu:** funciona offline, sem conta e sem anúncios; nenhum dado sai do celular **[Decidido, D-015]**.

## 6. Diferenciais
**[Evidência, §4.4.1 D1; confiança média a baixa, nada validado com usuários]**. "Simplicidade" sozinha **não** é diferencial: Google Keep e Google Tarefas já são simples e grátis.

| # | Diferencial | Status |
|---|---|---|
| 1 | **Privacidade verificável:** offline, sem conta, sem anúncios, "nenhum dado coletado" nos rótulos das lojas, exportação dos próprios dados | [Decidido, D-015] |
| 2 | **Preço honesto em real:** o núcleo completo é grátis; os extras são vendidos por compra única, sem renovação surpresa | [Decidido, D-022] |
| 3 | **Captura sem atrito e "sem culpa"** como princípios de produto (seção 9) | [Decidido, D-028] |
| 4 | **Android de primeira linha, em pt-BR nativo** (de 72% a 79% dos aparelhos no Brasil) | [Fato] Android primeiro (D-002) + [Evidência] |
| 5 | *(condicional)* **"Pensado com pessoas com TDAH no Brasil"**, com participação real registrada | A F2 foi aprovada (D-017); o diferencial só pode ser usado depois de ela acontecer e ficar registrada |

## 7. Posicionamento
**[Decidido, D-016]** Recomendado pela pesquisa e pelo parecer de privacidade:
- **Rótulo principal:** "Listas simples para quem se distrai fácil." Categoria **Produtividade**.
- **TDAH:** só na descrição longa da loja, com linguagem de possibilidade e o aviso "não é dispositivo médico" (parecer §5.3). Nunca no nome, no ícone, no título nem na descrição curta.
- **"Pensado com pessoas com TDAH":** proibido até a F2 acontecer e ficar registrada (CDC art. 36).
- **Custo conhecido:** o app aparece menos na busca direta por "TDAH". A F2 (pergunta Q6 da pesquisa, §3.1) mede isso antes de a questão ser reaberta.
- **Frases permitidas, com cuidado e proibidas:** parecer §5.2. O `ux-writer` segue essa lista e o jurídico revisa os textos finais.

## 8. Modelo de receita
**[Decidido, D-022]**
- **Sem anúncios**, nunca. Anúncios distraem o público (§4.3.2) e exigem SDK de terceiros, o que tornaria os dados de uso um provável dado de saúde (parecer, cenário B).
- **Núcleo sempre grátis:** listas e itens sem limite prático, captura rápida, marcar, editar, apagar, desfazer, cor e ícone, acessibilidade, modo escuro e exportação de dados. Tudo o que as regras D-003 a D-009 (com as revisões D-020 a D-026) descrevem também fica grátis.
- **Extras pagos por compra única (ou "vitalício"):** temas e ícones extras, widgets avançados e lembretes avançados são os candidatos. O preço sai da F2 (referência de mercado: vitalício de até cerca de R$ 149,90).
- **Assinatura só se um dia houver nuvem** (sincronização). Mesmo assim, com aviso antes de renovar e cancelamento explicado no app.
- **Sequência:** a versão 1.0 sai **grátis, sem compras**. A cobrança só entra depois de a retenção chegar à mediana da categoria (seção 11). **[Evidência, §4.3.1]** Retenção vem antes de monetização: com conversão de cerca de 2%, sem retenção não há receita.
- **Expectativa realista [Evidência, §4.3.1 C5]:** é um nicho com teto de receita baixo. O modelo funciona porque o custo é baixo: sem servidor e local-first.

## 9. Princípios de produto
**[Decidido, D-028]**, com as regras indicadas em cada um. Servem de critério para dizer "não" a pedidos.
1. **Captura em primeiro lugar:** anotar nunca exige mais de um toque e um Enter **[Fato, D-005]**.
2. **Uma lista de cada vez** **[Fato, D-003]**. Qualquer exceção precisa ser só de escrita, passar por teste e ter nova confirmação do usuário (D-023).
3. **Nada se perde:** salva na hora **[Fato, D-004]**; toda ação destrutiva tem desfazer **[Fato, D-020, D-021]**.
4. **Toda ação tem um caminho visível.** O gesto é atalho, nunca a única via **[Fato, D-020]**.
5. **Sem culpa:** sem *streaks* que zeram, sem atraso em vermelho, sem "você não abriu hoje", sem gamificação obrigatória.
6. **Sem configuração obrigatória:** o app já vem pronto para usar, com valores padrão sensatos.
7. **Privacidade por padrão:** nenhum dado identificável sai do aparelho sem consentimento específico **[Fato, D-015]**.
8. **Nada de saúde:** nada de diagnóstico, autoteste, monitoramento de sintomas, conteúdo educativo sobre TDAH nem promessa de efeito.
9. **Acessível:** áreas de toque de 44px ou mais **[Fato, D-010]**; leitor de tela com as mesmas ações dos gestos **[Fato, D-006]**; respeito a "reduzir movimento"; diretrizes W3C COGA.
10. **Linguagem adulta e neutra:** nada infantil, nada de "superpoder", nada que cobre.

## 10. O que o produto NÃO é
- **[Fato]** Não tem navegação entre listas sem passar pelo Início (sem abas, menu lateral nem atalhos).
- **[Fato]** Não tem botão "salvar" nem confirmação para sair.
- **[Decidido, D-016]** Não é app de saúde nem dispositivo médico: não diagnostica, não trata e não acompanha TDAH (parecer §2).
- **[Decidido, D-028]** Não é agenda, calendário, gerenciador de projetos nem app colaborativo.
- **[Decidido, D-015]** Não tem conta, login nem nuvem no MVP.
- **[Decidido, D-028]** Não usa IA no MVP: o texto das listas não sai do aparelho, e a IA dos concorrentes é criticada por "não entregar" (§4.4.1).
- **[Decidido, D-022]** Não tem anúncios, *streaks* nem gamificação.
- **[Decidido, D-016]** Não é um app "para TDAH" no nome nem no rótulo principal.

## 11. Objetivos e métricas de sucesso
**[Decidido, D-028]** Baseadas no §4.6.1 (F1) da pesquisa. Pelo princípio de dados (D-015), usamos só métricas que **não exigem SDK**.

| Objetivo | Métrica | Meta | Como medir | Quando |
|---|---|---|---|---|
| **O1. O app é fácil de usar para o público** | SUS na pesquisa primária | ≥ 68 | F2 | Antes do lançamento (F2 aprovada, D-017) |
| | Sucesso sem ajuda nas tarefas T1 (criar e adicionar), T3 (editar) e T5 (achar concluídos) | ≥ 80% dos participantes | F2 | Antes do lançamento |
| **O2. Ninguém perde dados** | Avaliações que falam em "perdi meus dados" ou "apaguei sem querer" | Nenhuma crítica recorrente | Leitura mensal das avaliações | Mensal, depois do lançamento |
| | Taxa de falhas (Android vitals) | < 1,09% dos usuários ativos por dia (limite do Google) | Play Console | Contínuo |
| **O3. As pessoas voltam (gargalo do mercado)** | Retenção D1 / D7 / D30 | ≥ mediana de Produtividade: 23% / 8,9% / 4,5% | App Store Connect (iOS; só quem aceita compartilhar dados). No Android: usuários que voltam e DAU/MAU no Play Console, como tendência (as definições serão confirmadas no Console) | 30, 60 e 90 dias depois do lançamento |
| **O4. Reputação** | Nota média nas lojas | ≥ 4,7 (piso dos concorrentes no Google Play BR) | Fichas das lojas | Mensal |
| **O5. Receita sustentável** (só depois de O3) | Conversão download → pago | De 1,5% a 2,1% (benchmark de assinatura; não há referência pública para compra única) | Relatórios de vendas dos consoles | Depois de lançar os extras pagos |

**Portão de monetização** **[Decidido, D-022]**: só desenvolver os extras pagos (PO-022) se a retenção D30 ficar na mediana da categoria ou acima dela.

**Sem SDK, ficam sem medição:** a ativação (tempo até o primeiro item), o uso de desfazer e a volta depois de dias sem uso. Essas perguntas vão para a F2. Analytics opt-in sem ID ficou fora (D-015); só volta com nova decisão do usuário, com as condições do §4.6.1(b) e um novo parecer do `seguranca-privacidade`.

## 12. Riscos principais
**[Evidência, §4.5.4]**. A lista completa e as mitigações estão no relatório.
- **RM-01/RM-02:** os apps grátis dos grandes (Keep, Tarefas, To Do) e um diferencial que fique só em "simplicidade". Mitigação: os diferenciais 1 a 4 juntos.
- **RM-03:** o público abandonar este app como abandona os outros. Mitigação: princípio "sem culpa", métricas de retenção e F2.
- **RC-01/RC-06:** alegação de saúde ou um SDK que transforme os dados de uso em dado de saúde. Mitigação: princípios 7 e 8, revisão jurídica e checklist do parecer §5.4.
- **RM-04:** teto de receita baixo. Mitigação: custo baixo e expectativa realista; outros idiomas, avaliados depois do lançamento (D-014), aumentam o teto.
