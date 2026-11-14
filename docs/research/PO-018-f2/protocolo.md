# PO-018 · F2: protocolo da pesquisa primária com adultos com TDAH

- **História:** PO-018 (backlog, "Épicos e descoberta"). **Plano:** [PO-018 (lider-design)](../../design/planos/PO-018-pesquisa-primaria-f2.md), demanda 1 (F2-1).
- **Decisões:** D-013 (só 18+), D-015 (nenhum dado sai do aparelho; aqui: nenhum dado de participante no repositório), D-016 (lastro de "pensado com pessoas com TDAH"), D-017 (6 a 8 sessões de 60 min), D-023 (T2 com a variante da caixa de entrada), D-029 (termo revisado por advogado(a) antes da primeira sessão).
- **Base:** [relatório final PO-001](../PO-001-pesquisa-tdah-mercado.md) §3 · [parecer de privacidade PO-001](../../seguranca/privacidade/PO-001-parecer-posicionamento-tdah.md) §4 (conclusão 4), §5.2, §7 (item 5) · [visão](../../produto/visao.md) §11 (meta O1).
- **Tipo:** qualitativa (entrevista + teste de usabilidade moderado remoto + questionário curto).
- **Status:** **planejada.** Versão **F2-1b** (2026-11-05): materiais ajustados ao [parecer SP-1](../../seguranca/privacidade/PO-018-parecer-termo-f2.md) e aos ajustes A1 e A3 da conferência do `lider-design` (o que mudou: §13), com a revisão de linguagem do `ux-writer` (UW-1) incorporada (§13.1). Próximo: decisões do usuário (§11), depois advogado(a). **Nenhuma sessão pode acontecer antes da revisão jurídica do termo (D-029).** A triagem pode abrir antes, no caminho B, se os bloqueios da §12 estiverem resolvidos.
- **Data:** 2026-11-05 · **Autor:** `pesquisador-design`

**Arquivos desta pasta**

| Arquivo | Conteúdo | Status |
|---|---|---|
| `protocolo.md` (este) | Objetivos, método, perfil, recrutamento, papéis, logística, desenho da T2, piloto, síntese, decisões pendentes e mudanças do F2-1b | Versão F2-1b |
| [triagem.md](triagem.md) | Questionário de triagem (sem pergunta de saúde, caminho B) e regras de seleção e descarte | Versão F2-1b + UW-1 |
| [roteiro.md](roteiro.md) | Entrevista, regras do moderador, tarefas T1 a T6 (objetivos neutros), SUS, T2b, preço, posicionamento e ordem de corte | Versão F2-1b (tarefas finais no F2-2) |
| [termo-consentimento-rascunho.md](termo-consentimento-rascunho.md) | Rascunho do termo de consentimento, versão para revisão de linguagem e depois jurídica | **RASCUNHO – não usar antes da revisão jurídica (D-029)**; F2-1b + UW-1 |
| [dados.md](dados.md) | Inventário de dados: o que, onde, quem acessa, quando é descartado; IA, segurança, pedidos do titular | Versão F2-1b |

---

## 1. Resumo

Seis a oito sessões remotas de cerca de 60 minutos (janela de 75 min reservada) com adultos brasileiros que se identificam como pessoas com TDAH: entrevista, teste moderado do protótipo no próprio celular, SUS, teste da variante (T2b) e perguntas de preço e posicionamento. O estudo responde às perguntas Q1 a Q6, mede a meta O1 da visão (SUS ≥ 68; sucesso ≥ 80% em T1, T3 e T5) e serve de lastro para a frase "pensado com pessoas com TDAH" (D-016). Este pacote (F2-1, ajustado no F2-1b) prepara tudo o que não depende do protótipo novo, para que o termo comece já o caminho de revisão (privacidade e jurídica), que é o mais longo.

## 2. Pergunta de pesquisa

| # | Pergunta | Onde é respondida | Decisão que apoia |
|---|---|---|---|
| Q1 | Por que adultos brasileiros com TDAH abandonam apps de tarefas? É igual ao que dizem os relatos em inglês? | Entrevista 2, 3 e 6; cota de mulheres | Diferenciais (D1), backlog (PO-020, PO-024) |
| Q2 | O modo foco atrapalha a captura de algo que pertence a outra lista? | Entrevista 3; T2a, T2b e T6 | D-003 × caixa de entrada (D-023, P-04, PO-019) |
| Q3 | As pessoas descobrem o deslize e o caminho visível? Com que frequência apagam algo sem querer? | T3, T4 e observação geral | D-020 (validação), D-006 |
| Q4 | Que tipo de lembrete as pessoas não ignoram? | Entrevista 4 | PO-021 (lembretes) |
| Q5 | Disposição a pagar, preferência de modelo e faixas de preço em R$ | Questionário, bloco de preço; entrevista 5 | P-05, PO-022 (preço dos extras) |
| Q6 | Como o público reage às 3 frases de posicionamento (alcance, estigma, confiança)? Procura "TDAH" na loja? | Questionário, bloco de posicionamento | D-016 (reabrir ou não) |
| O1 | O app é fácil de usar para o público? | SUS; sucesso em T1, T3 e T5 | Meta O1 da visão (antes do lançamento) |

**O que este estudo não responde:** proporções na população (amostra pequena e de conveniência), retenção real (só o app publicado mede) e eficácia para TDAH (nenhuma alegação de efeito pode sair daqui; parecer §5.2).

## 3. Método

### 3.1 Formato

Sessão individual, remota, de **cerca de 60 minutos**, com **75 minutos reservados** na agenda do participante e do moderador (ajuste A3: a soma dos blocos dá 63 min, sem contar o tempo de compartilhar a tela). O termo diz "cerca de 1 hora" e pede para reservar 75 minutos.

| Bloco | Tempo | O que é | Por quê |
|---|---|---|---|
| Abertura | 3 min | Boas-vindas, lembrar os pontos do termo, confirmar a gravação (só se a pessoa marcou "sim") | Consentimento informado e verificável |
| Entrevista semiestruturada | 17 min | 6 perguntas (roteiro, parte A); se autorizada, só o áudio é gravado (sem câmera) | Q1, Q2, Q4, Q5: história real de uso e abandono, sem influência do protótipo |
| Teste moderado no MVP | 25 min | T1 → T2a → T3 → T4 → T5 → (T6), pensando em voz alta | Q2 e Q3 pedem **comportamento observado**, não opinião |
| SUS | 4 min | 10 itens, sobre "o aplicativo que você usou até agora" | Meta O1. **Antes da T2b** (ajuste A1), para medir só o MVP |
| T2b na variante e comparação | 6 min | Segundo link; pergunta de comparação | Q2, D-023 (§8) |
| Preço e posicionamento | 6 min | Q5 e Q6 | — |
| Encerramento | 2 min | — | — |

**Ordem de corte** se o tempo apertar (ajuste A3; conferida no piloto e confirmada no F2-2): 1º T6 → 2º pergunta sobre "neurodivergente" → 3º pergunta A6. **T1, T3, T5 e o SUS nunca são cortados** (meta O1). Detalhes no [roteiro](roteiro.md).

**Por que este método:** com 5 a 8 participantes já aparecem os principais problemas de usabilidade e os padrões de abandono mais repetidos [Inferência]. A entrevista vem **antes** do teste para que as respostas sobre hábitos e abandono não sejam contaminadas pelo protótipo.

### 3.2 Limitações já conhecidas

- **Amostra pequena (6 a 8):** os números (SUS médio, taxa de sucesso) são **indicativos**. Com 8 pessoas, 80% de sucesso é 7 de 8 (6 de 8 dá 75%; com 6 participantes, 80% exige 5 de 6). Leitura qualitativa sempre acompanha o número.
- **Amostra de conveniência** (rede do dono do produto e comunidades): viés de gentileza e de autosseleção. Mitigação: foco no comportamento observado e cotas.
- **Protótipo web no navegador do celular**, não o app nativo: o teclado (Enter), o deslize e o desempenho podem ser diferentes do app em React Native. O piloto confere o que dá para simular (seção 9).
- **T2 com variante:** a comparação MVP × variante é **qualitativa** (seção 8).
- **SUS:** a referência de 68 é a média geral de 500 estudos ([MeasuringU](https://measuringu.com/sus/), acesso em 2026-11-04), não uma referência para apps de listas nem para público com TDAH.

## 4. Perfil e cotas

**Critérios de inclusão** (relatório §3.3):
- 18 anos ou mais (D-013);
- mora no Brasil;
- usa celular no dia a dia: pelo menos 6 dos 8 com Android; 1 ou 2 com iPhone, para comparar;
- **se identifica** como pessoa com TDAH, com ou sem diagnóstico. **[pendente de decisão do usuário] Caminho B (recomendado pelo SP-1, A-1):** isso **não é perguntado na triagem**; o convite se dirige a esse público (autosseleção) e a autodeclaração é um item **opcional do termo** (§11, item 3). Quem não marcar participa normalmente, mas não entra na contagem do lastro (§10). Caminho A: [triagem.md](triagem.md) §7;
- tentou usar algum app de tarefas ou lista nos últimos 12 meses.

**Cotas (para 8 participantes; proporcional se forem 6):**

| Cota | Meta | Pergunta da triagem |
|---|---|---|
| Mulheres | pelo menos metade (Q1 pede mulheres; relatos em inglês tendem a ser de outro perfil) | 5 (opcional) |
| Idade | de 18 a 50, com pelo menos 1 pessoa em cada faixa (18–29, 30–39, 40–50) | 1 |
| Android | pelo menos 6 | 3 |
| Abandonou um app de tarefas | pelo menos 2 | 4 |
| Região | sem cota fixa; evitar todos do mesmo estado | 2 |

**Fora (por decisão):** menores de 18 (encerrar e descartar, ver triagem); o dono do produto e pessoas que trabalham no projeto (o dono pode fazer o piloto, nunca entrar na amostra).

**Divergência registrada com o relatório §3.3:** o relatório previa equilibrar a amostra "com e sem uso atual de medicação", com resposta opcional. **Retirado**: o plano F2-1 proíbe perguntar medicação na triagem e o parecer (§4, conclusão 4) pede minimização do dado de saúde. O ganho de diversidade não justifica coletar mais um dado sensível.

**Gênero:** a triagem tem uma pergunta **opcional** sobre gênero (agora a 5ª), porque sem ela a cota de mulheres (Q1) não pode ser verificada. Aprovada pelo `lider-design` e pelo SP-1 (item 4); opções finais com o `ux-writer`. Das 5 perguntas do §3.3, a autodeclaração saiu da triagem (caminho B) e foi para o termo.

## 5. Recrutamento

1. **Onde:** rede do dono do produto (com o cuidado de não convidar amigos próximos: respostas mais gentis); comunidades e grupos brasileiros sobre TDAH **só com autorização dos moderadores**; associações de pacientes (a confirmar). Nas comunidades, o convite é público e a pessoa interessada é que entra em contato: **nunca** abordar alguém individualmente por ter postado sobre TDAH.
   - **Cuidados (parecer SP-1, B-4):** não postar em grupos voltados a adolescentes nem a pais de crianças com TDAH; não copiar listas de membros nem usar a participação no grupo como dado; guardar só o registro de **que** o moderador autorizou (nome do grupo e data); o responsável **não responde em público** a quem comentar no grupo.
   - **Rede pessoal:** ninguém da equipe comenta com ninguém quem participou; para conhecidos, saber que alguém participou já revela a autodeclaração.
   - Não chamar a F2 de "pesquisa científica" em lugar nenhum nem publicar os resultados como estudo (parecer SP-1, M-9), até o(a) advogado(a) responder sobre CEP/Conep.
2. **Convite (📝 revisado no [UW-1](../../conteudo/pesquisa/PO-018-f2-textos-participante.md); a frase dos 75 minutos foi acrescentada depois, dúvida D1):**
   > Estamos criando um app de listas simples para quem se distrai fácil. Queremos ouvir adultos que se identificam com o TDAH, com ou sem diagnóstico.
   > **Só para pessoas com 18 anos ou mais.**
   > É uma conversa de cerca de 1 hora, por chamada de vídeo. Nela, você experimenta no seu celular uma versão de teste do app. Pedimos que você reserve 75 minutos, para fazer com calma. [Incentivo, se houver.]
   > Ninguém vai pedir laudo nem perguntar sobre tratamento.
   > Tem interesse? Use **[link ou contato privado do formulário de inscrição]**. Por favor, não comente aqui: assim ninguém fica sabendo que você vai participar.

   **Por que os 75 minutos entram no convite (D1):** a pessoa decide se participa ao ler o convite; saber só depois que precisa reservar mais tempo pode levar a faltas ou a uma sessão apressada, que cortaria tarefas (ajuste A3). A informação já está no termo §3 e na mensagem de chamado(a); o convite só a antecipa. O convite não promete benefício de saúde nem usa frases proibidas (parecer PO-001 §5.2).
3. **Triagem:** [triagem.md](triagem.md).
4. **Seleção:** preencher as cotas na ordem de chegada; guardar 2 reservas.
5. **Agendamento:** marcar uma **janela de 75 min**; enviar o termo **pelo menos 48 h antes** da sessão, para a pessoa ler com calma; o termo aceito chega antes da sessão, com caixas não pré-marcadas, cada item marcado separadamente e a versão e a data do termo registradas (forma final do aceite: advogado(a), B-5). Termo recebido por e-mail: baixar para a pasta criptografada e apagar da caixa (dados.md §4).
6. **Descarte dos não selecionados:** até 7 dias depois do fim do recrutamento, com teto de 30 dias depois da resposta (ver [dados.md](dados.md)).

## 6. Papéis

| Papel | O que faz | Quem |
|---|---|---|
| **Moderador(a)** | Conduz a sessão, segue o roteiro e as regras de intervenção, mantém o tempo | **[pendente de decisão do usuário, U1]** Recomendação: uma pessoa **neutra**, sem ligação emocional com o app (o dono tende a ajudar ou defender; risco do plano §4). Se for o próprio dono, seguir à risca as regras de intervenção do roteiro e ter um(a) observador(a) |
| **Observador(a)** (opcional) | Câmera e microfone desligados; anota o que vê na folha de observação com os códigos P01–P08; não fala durante as tarefas | **[pendente de decisão do usuário, U1]** Recomendação: se o moderador for neutro, o dono pode ser o observador. Se não houver observador, gravar (com consentimento) para anotar depois |
| **Guardião(ã) dos dados** | Mantém a planilha código ↔ contato, as gravações e o termo; executa o descarte e responde aos pedidos dos participantes | O dono do produto (relatório §3.5); também é o responsável e encarregado(a) citado no termo **[pendente de decisão do usuário]** |
| **`pesquisador-design`** | Prepara os materiais; analisa **só as notas revisadas** pelo guardião (dados.md §3) | Este agente, que é um **modelo de IA em nuvem** (Claude, da Anthropic, fora do Brasil); por isso o termo §5 declara esse uso (opção a do SP-1, **[pendente de decisão do usuário]**). Nunca acessa gravação, transcrição bruta, contato ou termo aceito |

**Moderador(a) ou observador(a) que não seja o guardião** (parecer SP-1, M-5): é operador(a) dos dados. Assina termo de sigilo (modelo com o(a) advogado(a)), entrega gravação e folha ao guardião **no mesmo dia**, por meio seguro, e apaga as próprias cópias. É citado(a) no termo §5.

## 7. Logística remota

| Item | Definição | Recomendação |
|---|---|---|
| **Aparelho do teste** | **[pendente de decisão do usuário, U4]** | **O celular do próprio participante**, abrindo o link do protótipo no navegador. Motivo: deslize e teclado só são realistas no celular (plano §4), e é o aparelho que a pessoa conhece. Alternativa (computador com o protótipo em tela de celular) só se o piloto mostrar que o link não funciona no navegador do celular |
| **Ferramenta de chamada** | **[pendente de decisão do usuário]** | Uma ferramenta que permita **compartilhar a tela do celular** pelo próprio app de chamada (a pessoa entra na chamada pelo computador para ver e ouvir o moderador e pelo celular para compartilhar a tela, ou só pelo celular). Requisitos do SP-1 (item 6): entrar como convidado sem conta (desejável); **gravação em nuvem desligada**; **recursos de IA desligados** (anotações, resumo, transcrição, legendas); criptografia em trânsito, de preferência ponta a ponta; país de guarda e retenção conhecidos; se estrangeira, cláusulas-padrão da ANPD ou consentimento do art. 33, VIII (⚖️). Ferramenta, dados, país e prazo vão para a tabela do termo §6 |
| **Ferramenta de gravação e onde guardar** | **[pendente de decisão do usuário]** | Requisitos do SP-1 (A-3, item 5): **gravação local**, nunca na nuvem da ferramenta de chamada; **só áudio + área da tela compartilhada do celular** (se a ferramenta captar a janela inteira da chamada, pedir para o participante desligar a câmera durante a gravação); arquivo salvo direto na pasta criptografada das gravações; sem IA, legenda ou transcrição na nuvem; gravação na máquina do guardião ou entregue a ele no mesmo dia. **Conferir no piloto abrindo o arquivo gravado** |
| **Transcrição** | **[pendente de decisão do usuário]** (M-6) | **Manual** ou **programa local sem internet** (também é um modelo de IA, por isso o termo §5 o cita). Transcrição em nuvem: proibida. Revisar pela regra de anonimização antes de qualquer análise |
| **E-mail do estudo** | **[pendente de decisão do usuário]** (A-5) | E-mail criado só para o estudo; resumos e respostas automáticas de IA desligados; entra na tabela do termo §6 |
| **Incentivo** | **[pendente de decisão do usuário]**: sim ou não, tipo e valor | Recomendação do SP-1 (M-8): vale-presente **digital** de valor modesto, proporcional a 1 h [Inferência, sem fonte de mercado], enviado ao **contato que já existe** (sem CPF nem conta bancária; se PIX, chave aleatória ou e-mail), **pago mesmo se a pessoa desistir** e **independente** dos itens opcionais do termo. O valor vai no termo §8 |
| **Antes da sessão** | Pedir que a pessoa ative o "Não perturbe", feche os apps abertos e, se puder, fique num lugar reservado | Evita que notificações, dados de terceiros e vozes de outras pessoas apareçam na tela compartilhada e na gravação. Trecho com dado pessoal na tela: não transcrito nem citado, cortado em até 7 dias (dados.md §2). Checklist completo no F2-2 (inclui fechar o histórico do navegador) |
| **Protótipo** | Dois links publicados pelo usuário: MVP e variante (plano PO-007 a PO-012) | Recarregar antes de cada sessão (checklist no F2-2) |

## 8. Desenho da T2 com a variante (caixa de entrada só de escrita, D-023)

**Pergunta:** quando uma ideia de outra lista surge no meio de uma lista (Q2), a pessoa perde ou desvia a ideia no MVP (modo foco sem exceção)? E a caixa de entrada só de escrita resolve sem atrapalhar o foco?

**Desenho escolhido: dentro do participante, com ordem fixa (MVP primeiro, variante por último).**

| Passo | Link | O que acontece | Por quê |
|---|---|---|---|
| **T2a** (logo depois da T1) | MVP | Dentro da lista criada na T1, a pessoa recebe uma ideia que pertence a outro lugar e anota "onde faria sentido" | Observa o **comportamento natural** no MVP, sem que a pessoa saiba que existe outra solução. É a linha de base de D-003 |
| T3, T4, T5 (T6) | MVP | Demais tarefas | — |
| **SUS** | — | Questionário sobre "o aplicativo que você usou até agora" | Ajuste A1: o SUS mede só o MVP (meta O1); se viesse depois da T2b, misturaria a experiência da variante |
| **T2b** (logo depois do SUS) | **Variante** | O moderador troca o link. Dentro de uma lista, nova ideia de outro lugar (texto diferente da T2a); depois, pedir para a pessoa "deixar a anotação no lugar certo" | Observa se a caixa é **descoberta sem dica**, se a pessoa entende que foi guardado e se consegue distribuir o item no Início |
| Pergunta de comparação | — | "Das duas vezes em que apareceu uma coisa de outro lugar, qual jeito foi mais parecido com o que você faria na vida real? Por quê?" | Percepção, sempre secundária ao comportamento |

**Por que não dividir os participantes (metade MVP, metade variante):** com 6 a 8 pessoas, cada grupo teria 3 ou 4, sem linha de base comum, e a diferença entre grupos se confundiria com a diferença entre pessoas.

**Por que a ordem é fixa e não alternada:** quem vê a caixa de entrada primeiro passa a procurá-la no MVP, e a linha de base (T2a) se perde. O custo é o **efeito de ordem**: na T2b a pessoa já passou pela situação e conhece melhor o protótipo. Isso favorece a variante e é registrado como limitação.

**Leitura dos resultados: qualitativa.** Com 6 a 8 pessoas, não há teste estatístico entre as versões. O que se registra por participante, em categorias fechadas:
- T2a: anotou na lista atual · saiu da lista e anotou na lista certa · desistiu ou disse que "anotaria depois" · usou outro recurso fora do app (ex.: disse que anotaria no WhatsApp) · outro.
- T2b: achou a caixa sem ajuda (sim/não) · entendeu que foi guardado (sim/não) · distribuiu no Início (sim/não) · comentou sobre "ver outras listas" (sim/não).

**Critério de sucesso e o que conta como "perda ou desvio" (PO-019, P-04):** definidos no F2-2, junto com a UX-C (`docs/ux/PO-018-variante-caixa-de-entrada.md`), que ainda não existe. **Proposta para a UX-C avaliar:** considerar sinal a favor da exceção a D-003 se, na T2a, **pelo menos 3 de 8** pessoas desistirem, anotarem na lista errada sem intenção de mover ou disserem que usariam outro app; e se, na T2b, a maioria achar a caixa sem ajuda. É um limiar de direção, não estatístico. A decisão de mudar D-003 continua sendo do usuário (D-023).

## 9. Piloto

- **Quem:** 1 pessoa **fora da amostra**, de preferência com o mesmo perfil. O dono do produto pode ser o piloto só se não houver outra pessoa (aí ele testa a logística, não o roteiro).
- **Quando:** depois da revisão jurídica do termo (D-029) e do F2-2 (tarefas finais contra o protótipo publicado). O piloto também usa o termo revisado.
- **O que testar:** tempo de cada bloco (cabe em 60 min? a janela de 75 basta? a ordem de corte funciona?); se o link abre e funciona no navegador do celular (deslize, teclado, Enter); compartilhamento de tela e gravação; clareza dos enunciados das tarefas (alguma dá dica?); clareza do SUS e das perguntas de preço.
- **Fluxo de dados completo** (parecer SP-1, §18): aceite do termo na forma definida pelo(a) advogado(a); gravação **sem rosto**, conferida abrindo o arquivo gravado; arquivo salvo direto na pasta criptografada; recursos de IA das ferramentas desligados (lista: anotações automáticas, resumo, transcrição, legendas, sugestões de resposta no e-mail); um **pedido de exclusão simulado** (dados.md §5); e o descarte dos dados do piloto.
- **O que pode mudar depois do piloto:** enunciados, ordem das perguntas de entrevista, tempo de cada bloco, ferramenta. **Não muda:** os critérios de sucesso de T1, T3 e T5 (meta O1) e os itens do SUS.
- **Dados do piloto:** não entram na síntese nem nas métricas; são descartados como os de qualquer participante. O guia completo do piloto é entregue no F2-2.

## 10. Como será a síntese (F2-3)

1. **Entrada:** só **notas anonimizadas** trazidas pelo dono do produto (códigos P01 a P08; sem nome, contato, cidade, empregador, nome de médico ou remédio, nem relato de saúde identificável). Ver [dados.md](dados.md), regra de anonimização.
2. **Folha por participante** (modelo no F2-2): resultado de cada tarefa em categorias fechadas, citações curtas anonimizadas, SUS (10 respostas), preço, posicionamento.
3. **Análise:**
   - Entrevista: análise temática (códigos por pergunta Q1, Q2, Q4, Q5; comparação com os padrões de abandono da P2, B3).
   - Tarefas: taxa de sucesso por tarefa (n/N), tempo, erros, apagamentos acidentais, descoberta do deslize e do caminho visível.
   - SUS: pontuação individual (0 a 100) e média, com a amplitude; comparação com 68 como referência, **sem** inferência estatística.
   - Preço: distribuição das preferências e das quatro faixas (sem curva de Van Westendorp: amostra pequena demais).
   - Posicionamento: contagem de escolhas e temas dos comentários (estigma, alcance, confiança).
4. **Saída:** `docs/research/PO-018-f2/sintese.md`, com respostas a Q1 a Q6, resultado por tarefa, SUS, recomendação sobre D-003 (P-04) e preço (P-05), nível de confiança e limitações, e o **registro de participação** que serve de lastro para "pensado com pessoas com TDAH" (D-016): mês e ano, as duas contagens do item 6 e o perfil agregado, **sem** nenhum dado que identifique alguém.
5. **IA na síntese** [pendente de decisão do usuário; opção (a) do SP-1]: o `pesquisador-design` (IA em nuvem) e o Ollama (local, só tarefas mecânicas) recebem só notas com código, revisadas pelo guardião. Enquanto a planilha código ↔ pessoa existir, elas são pseudonimizadas, não anônimas; por isso o termo §5 declara esse uso. Nunca vão a nenhum modelo: gravação, transcrição bruta, termo ou planilha de contato. Alternativas (b) e (c): termo, "Notas para a revisão", tabela B.
6. **Registro de participação** (lastro de D-016; parecer SP-1, M-2, B-1, B-7): **mês e ano** (nunca datas exatas); **duas contagens**: total de participantes e número de quem marcou os itens 3 (autodeclaração) **e** 4 (uso público) do termo; só a segunda serve de lastro. Gênero divulgado só como "mulheres: n de N".

## 11. Decisões pendentes do usuário

Onde o parecer SP-1 oferece opções, os materiais já trazem a **opção recomendada**, marcada **[pendente de decisão do usuário]**. Nenhuma ferramenta foi escolhida.

| # | Decisão | Opção já aplicada nos materiais (recomendada) | Alternativas | Onde impacta | Bloqueia |
|---|---|---|---|---|---|
| U1 | Quem modera; você entra só no piloto? | Moderador(a) neutro(a); você como observador(a) e, no máximo, no piloto; nunca na amostra. Se o moderador não for o guardião: termo de sigilo e entrega no mesmo dia | Você modera, com observador(a) e as regras de intervenção à risca | §6; termo §1 e §5; dados.md §1 | 1ª sessão |
| U2 | Incentivo: sim ou não, tipo e valor | Vale-presente digital modesto, ao contato existente, pago mesmo em desistência e independente dos itens opcionais | Sem incentivo; outra forma (se exigir CPF ou recibo: advogado(a) e contador) | Termo §8; convite | 1ª sessão |
| U3 | Ferramentas de formulário, chamada, gravação e e-mail; onde guardar | Nenhuma escolhida; requisitos em §7, triagem §6 e parecer SP-1 item 6 | Qualquer uma que cumpra os requisitos | Termo §4 e §6; triagem §1; dados.md | Formulário e e-mail: triagem; chamada e gravação: 1ª sessão |
| U4 | Aparelho do teste | Celular do participante, pelo link | Computador com o protótipo em tela de celular, só se o piloto mostrar que o link falha | §7; F2-2 | F2-2 |
| U5 | Contato do estudo | E-mail criado só para o estudo, com IA desligada | Outro canal dedicado | Termo §10; triagem §1 | Triagem |
| U6 | Responsável e encarregado(a) | O responsável pelo estudo é também o(a) encarregado(a) (nome no termo e na triagem) | Pessoa física ou empresa: levar ao(à) advogado(a) | Termo §1; triagem §1 | Triagem |
| U7 | Advogado(a) (P-02) e publicação dos dois links do protótipo | — | — | D-029; F2-2 | 1ª sessão e F2-2 |
| U8 | **Autodeclaração: caminho A ou B** (A-1) | **B:** sai da triagem; vira item opcional do termo, guardado só localmente | **A:** fica na triagem com aceite próprio antes da pergunta (triagem §7); aí o aceite passa pelo(a) advogado(a) antes de abrir a triagem | Triagem; termo §4 e §11; dados.md | Triagem |
| U9 | **IA na síntese** (A-2) | **(a):** declarar no termo que notas revisadas e com código podem ir a IA, inclusive em nuvem fora do Brasil | **(b)** esperar a anonimização completa (atrasa 90 dias ou mais); **(c)** síntese sem IA | Termo §5; dados.md §1; §6 e §10 deste protocolo | 1ª sessão |
| U10 | **Transcrição** (M-6) | Manual ou local sem internet (o termo aceita as duas) | Fixar só uma; em nuvem: não | Termo §5; dados.md §1 | 1ª sessão |
| U11 | Data-limite das gravações | 6 meses depois da última sessão | Outra, conferida pelo(a) advogado(a) | Termo §7; dados.md §2 | 1ª sessão |
| U12 | Criptografia | Disco inteiro (LUKS) ou contêiner só para o estudo; três conjuntos separados; sem backup em nuvem | — | dados.md §4 | 1ª sessão (antes do piloto) |

## 12. Bloqueios e próximos passos

**Bloqueia a triagem** (parecer SP-1 §18): U8 decidido · U5 e U6 definidos e escritos na abertura · ferramenta de formulário escolhida pelos requisitos (triagem §6), com nome e país na abertura e IA desligada · "Menos de 18" encerrando sem guardar, conferido · convite com "18+" e pedido de contato privado (já no texto, §5) · prazo de descarte na abertura (já no texto). No caminho B, a triagem pode abrir antes da revisão jurídica do termo.

**Bloqueia a 1ª sessão** (além dos acima): termo revisado pelo(a) advogado(a) (D-029), com as perguntas do termo, notas D, respondidas (inclusive CEP/Conep) · U9, U10, U11, U12 · ferramentas de chamada e gravação escolhidas pelos requisitos e tabela do termo §6 preenchida · se o moderador não for o guardião, sigilo e entrega definidos · piloto com o fluxo de dados completo (§9).

**Próximos passos:**
1. ~~`ux-writer` (UW-1 e Apêndice A)~~: feito e incorporado (§13.1).
2. Usuário: decisões U1 a U12 e preenchimento dos campos [a preencher] do termo e da triagem.
3. Usuário + advogado(a): revisão do termo (PO-017, D-029), com a lista de perguntas do termo (notas D).
4. Depois da revisão final do protótipo e da UX-C: F2-2 (tarefas finais, critérios, checklist do moderador, guia do piloto, ordem de corte confirmada).

## 13. O que mudou no F2-1b e por quê

Aplicação do [parecer SP-1](../../seguranca/privacidade/PO-018-parecer-termo-f2.md) (0 Crítico, 5 Alto, 10 Médio, 7 Baixo) e dos ajustes A1 e A3 da conferência do `lider-design` (plano PO-018 §8). O A2 (limiar da T2) fica para o F2-2, como o plano determina.

| Achado / ajuste | Gravidade | O que mudou | Onde | Situação |
|---|---|---|---|---|
| A-1 | Alto | Caminho B: autodeclaração fora da triagem; item opcional no termo; caminho A documentado | triagem §2, §7; termo §4, §11; dados.md; §4 | Aplicado, **pendente de decisão do usuário (U8)** |
| A-2 | Alto | Opção (a): termo declara IA na síntese (inclusive nuvem fora do Brasil) sobre notas revisadas; diz o que nunca vai a IA; `pesquisador-design` descrito como IA em nuvem | termo §5; dados.md §1; §6, §10 | Aplicado, **pendente (U9)**; advogado(a) confere o texto |
| A-3 | Alto | Requisitos de gravação sem rosto (só áudio na entrevista; só a área compartilhada ou câmera desligada no teste), conferência no piloto | termo §4; roteiro Parte 0 e B.1; §7, §9 | Aplicado; depende da ferramenta (U3) |
| A-4 | Alto | Requisitos das ferramentas; tabela de ferramentas, país e prazo no termo; IA das ferramentas desligada; item de transferência condicional | termo §6, §11 item 6; triagem §1, §6; §7 | Estrutura aplicada; preenchimento depende de U3 e do(a) advogado(a) |
| A-5 | Alto | Responsável, encarregado(a) e contato explícitos na triagem e no termo | termo §1, §10; triagem §1 | Campos prontos; depende de U5 e U6 |
| M-1 | Médio | Item da autodeclaração com finalidades, consequência de não marcar e revogação | termo §11 item 3 | Aplicado |
| M-2 | Médio | Uso público em item separado e opcional; duas contagens na síntese | termo §2, §11 item 4; §10; dados.md §2 | Aplicado |
| M-3 | Médio | Pergunta A1 só pede descrição | roteiro A1 | Aplicado |
| M-4 | Médio | Prazos preenchidos (7/30 dias, 90 dias/6 meses, 15 dias); planilha apagada no mesmo dia que as gravações | termo §7; dados.md §2; triagem §5 | Aplicado; data-limite absoluta é U11 |
| M-5 | Médio | Moderador(a) terceiro(a) como operador(a): sigilo, entrega no mesmo dia, apagar cópias | §6; termo §5; dados.md §1; roteiro Parte D | Aplicado; modelo de sigilo com o(a) advogado(a) |
| M-6 | Médio | Transcrição manual ou local sem internet, declarada no termo | termo §5; dados.md §1; §7 | Aplicado, **pendente (U10)** |
| M-7 | Médio | Art. 18 completo, ANPD, encarregado(a), 15 dias, revogação × registro do aceite | termo §9, §10; dados.md §5 | Aplicado; advogado(a) confirma |
| M-8 | Médio | Incentivo independente dos itens opcionais; sem dado novo para pagar | termo §8; §7 | Aplicado, **pendente (U2)** |
| M-9 | Médio | "Estudo para melhorar um produto"; nunca "pesquisa científica"; CEP/Conep na lista do(a) advogado(a) | termo §1; §5 | Aplicado; resposta do(a) advogado(a) bloqueia a 1ª sessão |
| M-10 | Médio | Lista de riscos e proteções no lugar de "não há outros riscos" | termo §9 | Aplicado |
| B-1 | Baixo | Opções de gênero, sem texto livre ("Outro gênero" depois do UW-1); só "mulheres: n de N" na síntese | triagem pergunta 5; dados.md §3; §10 | Aplicado |
| B-2 | Baixo | Pode parar a gravação; trecho marcado não transcrito e cortado em 7 dias | termo §7, §9, §11 item 5; roteiro B.2 | Aplicado |
| B-3 | Baixo | Criptografia de disco ou contêiner, três conjuntos, sem backup em nuvem, incidente | dados.md §4 | Aplicado; configuração é do usuário (U12) |
| B-4 | Baixo | Convite com 18+, contato privado e demais cuidados de comunidade | §5 | Aplicado; redação no UW-1 |
| B-5 | Baixo | Requisitos do aceite (não pré-marcado, versão e data); preferência PDF ou e-mail | termo §11; §5 | Aplicado; forma final do(a) advogado(a) |
| B-6 | Baixo | "Menos de 18" pula para o fim sem enviar; idade revelada antes da triagem | triagem §3, §6 | Aplicado; conferir ao montar o formulário |
| B-7 | Baixo | Síntese com mês e ano | §10; dados.md §2 | Aplicado |
| A1 (conferência) | Importante | SUS antes da T2b; "o aplicativo que você usou até agora" | roteiro (sequência, C.1, C.1b); §3.1, §8 | Aplicado |
| A3 (conferência) | Importante | Janela de 75 min; "cerca de 1 hora" no termo; ordem de corte T6 → "neurodivergente" → A6; nunca T1, T3, T5 e SUS | termo §3; roteiro; §3.1, §5; triagem §4 | Aplicado; ordem conferida no piloto e confirmada no F2-2 |

**Renumerações:** triagem (pergunta de saúde saiu; app = 4, gênero = 5); termo §11 (1 participar, 2 18+, 3 autodeclaração, 4 uso público, 5 gravação, 6 transferência condicional). Roteiro: T2b passou para a nova seção C.1b; C.2 (preço) e C.3 (posicionamento) mantêm os números.

### 13.1 Incorporação da revisão de linguagem (UW-1)

Fonte: [`docs/conteudo/pesquisa/PO-018-f2-textos-participante.md`](../../conteudo/pesquisa/PO-018-f2-textos-participante.md) (`ux-writer`, 2026-11-05): 54 trechos, 33 alterados, 21 sem mudança.

**Aplicados: os 33 trechos alterados**, em protocolo §5 (convite), triagem (abertura, pergunta 5, mensagens), termo (§1, §2, §3, §4, §5, §6, §7, §9 e linha final da §11) e roteiro Parte 0 (itens 1, 6 e 7). **Recusados: nenhum.** Conferi cada um contra a regra do UW-1: nenhum muda conteúdo, prazo, base legal, item de consentimento ou numeração. Os itens 1 a 6 da §11 do termo não foram tocados.

**Duas propostas que alinham o termo a outra seção (conferidas e aceitas):**
- **Termo §2, "itens 3 e 4":** o item 4 da §11 já diz que só entra no número divulgado quem marcar os itens 3 **e** 4; a §2 citava só o 4. A mudança corrige a incoerência, sem regra nova.
- **Termo §5, "até a data de descarte da seção 7":** a §7 (e `dados.md` §2) apaga a lista código ↔ pessoa no mesmo dia que as gravações (90 dias depois do relatório, no máximo 6 meses depois da última conversa). "Enquanto o estudo não termina" sugeria um prazo mais curto que o real; a nova redação remete ao prazo que já existe, sem prometer mais.

**Dúvidas de conteúdo do `ux-writer` (decididas pelo `pesquisador-design`):**

| # | Dúvida | Decisão | Onde |
|---|---|---|---|
| D1 | O convite deve dizer "reserve 75 minutos"? | **Sim.** A pessoa decide ao ler o convite; saber depois aumenta faltas e sessões apressadas (ajuste A3). Só antecipa o que o termo §3 e a mensagem de chamado(a) já dizem | §5, convite |
| D2 | A mensagem de "selecionado" aparece no fim do formulário ou é enviada depois? | **Enviada depois.** O formulário não sabe quem será escolhido (cota + ordem de chegada). **Fluxo mudou:** nova mensagem neutra de fim do formulário para todos com 18 anos ou mais; "chamado(a)" e "não selecionado(a)" vão pelo e-mail do estudo; critérios de exclusão (mais de 50, fora do Brasil, não tentou app) não encerram mais o formulário na hora (só "Menos de 18" encerra), para não ensinar a resposta que dá acesso. Texto de chamado(a) ajustado ("Queremos chamar você… Responda a esta mensagem") | triagem §3, §4; dados.md §2 |
| D3 | Termo §5: "não são compartilhados com outras empresas" convive com ferramentas de terceiros e IA em nuvem | **Redação corrigida:** "Não vendemos nem repassamos os seus dados a outras empresas para que elas os usem. Alguns dados passam por serviços que usamos para fazer o estudo, e só para isso: as ferramentas da seção 6 … e, no caso das anotações sem o seu nome, as ferramentas de IA descritas abaixo." Ponto acrescentado às perguntas ao(à) advogado(a) (termo, notas D, item 12) | termo §5 |
| D4 | O termo cita "observador(a)" sem explicar | **Explicado**, conforme §6 deste protocolo: pessoa da equipe que só assiste e anota, com câmera e microfone desligados, sem falar; nome avisado antes. A regra de sigilo do §5 do termo passa a valer também para quem observa | termo §1, §5 |
| D5 | Propostas "conferir" | Ver acima: as duas foram aceitas | termo §2, §5 |

**Apêndice A do UW-1 (leitura dos 4 textos escritos depois do UW-1):** aplicadas as 3 mudanças (A1 mensagem de fim do formulário; A3 termo §1 "Quem só observa"; A4 termo §5, frase sobre os serviços), todas só de redação, com os mesmos prazos, marcadores e promessas; A2 (mensagem de chamado(a)) sem mudança. Nenhuma recusada. A4 continua sujeita à pergunta 12 ao(à) advogado(a).

**Também:** pergunta ao(à) advogado(a) sobre o texto do aceite da triagem e a explicação de "encarregado(a)" (termo, notas D, item 13); "Outra identidade" → "Outro gênero" também em `dados.md` §3.

## 14. Registro

| Data | Etapa | Agente | Resultado |
|---|---|---|---|
| 2026-11-05 | F2-1: protocolo, triagem, roteiro, rascunho do termo e inventário de dados | `pesquisador-design` | Rascunho entregue; conferido e aprovado pelo `lider-design` para o SP-1 |
| 2026-11-05 | F2-1b: ajuste ao parecer SP-1 e aos ajustes A1 e A3 | `pesquisador-design` | Todos os achados atribuídos ao pesquisador aplicados (§13); opções do parecer aplicadas na forma recomendada e marcadas como pendentes de decisão do usuário (§11). Segue para o UW-1 |
| 2026-11-05 | Incorporação do UW-1 (`ux-writer`) e decisão das dúvidas D1 a D5 | `pesquisador-design` | 33 trechos aplicados, nenhum recusado; fluxo das mensagens da triagem ajustado (D2); termo §5 sem promessa indevida (D3); observador(a) explicado(a) (D4). Termo continua RASCUNHO; segue para as decisões do usuário e o(a) advogado(a) |
