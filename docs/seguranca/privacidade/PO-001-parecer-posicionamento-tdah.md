# PO-001 – Parecer: riscos de posicionar o app "para TDAH"

- **História:** [PO-001](../../produto/historias/PO-001-refinamento-produto-tdah.md) · **Plano:** [PO-001 (design)](../../design/planos/PO-001-refinamento-produto-tdah.md), item 1.3
- **Autor:** `seguranca-privacidade` · **Data:** 2026-11-04 · **Status:** rascunho técnico para revisão jurídica
- **Premissas:** público adulto (18+), Brasil prioritário, app como está hoje (offline, sem conta, dados só no aparelho, sem SDKs de terceiros definidos).

> **Aviso:** este documento é um parecer técnico de conformidade, **não** é parecer jurídico. Os itens marcados com ⚖️ precisam de revisão por advogado(a) antes do lançamento ou da publicação de qualquer material de marketing.
>
> Legenda de fontes: **[Primária]** = texto oficial da norma, da política ou do órgão; **[Secundária]** = escritório de advocacia, consultoria ou imprensa; **[Mercado]** = página de concorrente. Todas acessadas em **2026-11-04**, salvo indicação.

---

## 0. Resumo executivo

1. **Um app de listas que só *menciona* TDAH não vira dispositivo médico nem app de saúde.** O que muda o enquadramento é a **finalidade declarada** (o que se promete) e as **funções** (diagnosticar, tratar, monitorar sintomas). Lembrete/agenda sem finalidade clínica não é SaMD, mesmo ligado a remédio (P&R ANVISA, perguntas 7 e 16).
2. **O risco principal é de texto**, não de código: palavras como "trata", "melhora os sintomas", "terapia", "clinicamente comprovado" ou "descubra se você tem TDAH" podem levar o app ao regime de dispositivo médico (ANVISA), à revisão mais rigorosa nas lojas e a publicidade enganosa (CDC/CONAR).
3. **LGPD:** hoje o desenvolvedor não recebe nenhum dado, então não há tratamento de dado de saúde por ele. O posicionamento "para TDAH" passa a importar **no momento em que qualquer dado identificável sair do aparelho** (analytics, crash report, anúncios, atribuição de instalação, backup em servidor, conta). Aí o simples "esta pessoa usa o app de TDAH" pode **revelar dado de saúde** (LGPD art. 11, §1º), e a única base legal prática passa a ser o **consentimento específico e destacado**. Por isso a recomendação é manter o app sem SDKs de terceiros e sem conta enquanto o posicionamento for TDAH.
4. **Posicionamento recomendado:** rótulo principal "simples, para quem se distrai fácil"; TDAH só como **complemento** na descrição longa ("pensado com pessoas com TDAH"), **se for verdade** (houve participação real de pessoas com TDAH), sempre com aviso de que não é dispositivo médico. **Não** colocar "TDAH" no nome do app nem no ícone.
5. **Bloqueante para o lançamento:** revisão jurídica dos textos de loja e do aviso, decisão sobre SDKs (nenhum identificável sem consentimento) e coerência entre a descrição na loja, o formulário "Health apps" da Google Play e o questionário de classificação etária da Apple.

---

## 1. Lojas: Google Play e App Store

### 1.1 Google Play

**O que as políticas dizem [Primária]:**
- **Health Content and Services** ([support.google.com/…/16679511](https://support.google.com/googleplay/android-developer/answer/16679511?hl=en)):
  - Cobre apps com funções ou informações de saúde, **inclusive os que não são primariamente de saúde** mas têm funções de saúde.
  - Apps de saúde precisam preencher o formulário *Health apps*, ter política de privacidade pública (link no Play Console e dentro do app; não pode ser PDF nem editável) e não pedir permissões de saúde desnecessárias.
  - Apps regulados como dispositivo médico devem se declarar como tal e apresentar prova de aprovação quando pedido.
  - **Os demais apps de saúde** devem ter na descrição um aviso de que o app *"is not a medical device and does not diagnose, treat, cure, or prevent any medical condition"* e lembrar o usuário de procurar um profissional de saúde.
  - Proíbe alegações de saúde enganosas que contrariem o consenso médico.
- **Health apps declaration** ([support.google.com/…/14738291](https://support.google.com/googleplay/android-developer/answer/14738291?hl=en)):
  - **Todos** os apps publicados (inclusive em teste fechado ou aberto) preenchem o formulário. Apps sem função de saúde declaram que não têm.
  - Categorias relevantes: *Stress Management, Relaxation, Mental Acuity* (em Saúde e fitness) e *Mental and Behavioral Health* e *Diseases and Conditions Management* (em Médico). A página não menciona produtividade nem TDAH.
  - As respostas são revisadas pelo Google no processo de revisão do app.
- **Segurança dos dados** ([support.google.com/…/10787469](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en)): "coletar" = transmitir para fora do aparelho. Dado processado só no aparelho **não** precisa ser declarado. "Health info" = informação de saúde, como registros médicos ou sintomas.

**Análise (minha):**
- O app de listas, sem nenhuma função de saúde, pode declarar **"não oferece funções de saúde"** e ficar na categoria **Produtividade**. É o caminho de menor atrito.
- **Risco de incoerência:** se o título ou a descrição curta disser "para TDAH" e o formulário disser "sem funções de saúde", o revisor pode entender que a declaração está errada ou que os metadados são enganosos. Mitigação: (a) TDAH fora do título e da descrição curta; (b) **incluir o aviso "não é dispositivo médico…" na descrição longa mesmo assim** (custa pouco e cobre o caso de o revisor classificar o app como "de saúde"); (c) não oferecer conteúdo educativo ou dicas sobre TDAH dentro do app.
- Se no futuro o produto tiver funções como registro de humor, sintomas, medicação ou "programa para TDAH", ele passa a ter funções de saúde: muda a declaração (provável *Mental and Behavioral Health*), o aviso vira obrigatório e a Segurança dos dados pode passar a incluir "Health info".
- Segurança dos dados hoje: se não houver SDK nem servidor, a resposta é **"nenhum dado coletado"** (detalhar em `play-seguranca-dos-dados.md` quando a stack existir).

### 1.2 App Store (Apple)

**O que as diretrizes dizem [Primária]** ([App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)):
- **1.4.1 Medical Apps:** apps médicos que possam dar informação imprecisa ou ser usados para diagnosticar ou tratar pacientes "may be reviewed with greater scrutiny"; devem lembrar o usuário de consultar um médico; se houver aprovação regulatória, enviar o link.
- **2.3 / 2.3.1:** metadados (descrição, capturas, privacidade) devem refletir com exatidão a experiência principal; marketing enganoso, dentro ou fora da App Store, é motivo de remoção e até de encerramento da conta de desenvolvedor.
- **5.1.1:** todo app precisa de link para política de privacidade nos metadados e dentro do app; minimização de dados.
- **5.1.3:** dados de saúde, fitness e médicos são "especialmente sensíveis"; não podem ser usados para publicidade ou marketing; **não guardar informação pessoal de saúde no iCloud**.
- **2.5.18:** proíbe anúncio direcionado com base em dado sensível, como saúde.
- **Classificação etária** ([Age ratings values and definitions](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/)): "Medical or Treatment Information" (diagnósticos ou orientação sobre manejo de condições; no Brasil, A12 se infrequente, A16 se frequente) e "Health or Wellness Topics" (recomendações de autocuidado ou estilo de vida; no Brasil, A10).
- **Rótulos de privacidade** ([App privacy details](https://developer.apple.com/app-store/app-privacy-details/)): dado processado só no aparelho não é "coletado". Tipo "Health" inclui "any other user provided health or medical data".

**Análise (minha):**
- Como app de **Produtividade**, sem conteúdo de saúde, as respostas sobre "Medical or Treatment Information" e "Health or Wellness Topics" são **"nenhum"**. Isso só se mantém se o app **não** tiver dicas, artigos ou mensagens sobre TDAH. Uma tela "Dicas para TDAH" muda a classificação etária e chama atenção da 1.4.1.
- A 1.4.1 fala em *medical apps*. Um app de listas não é, mas uma descrição como "ajuda a controlar o TDAH" pode levar o revisor a tratá-lo como tal e a pedir aviso ou documentação regulatória (há relatos de apps de bem-estar barrados por esse motivo, ex.: [fórum Apple, thread 807508](https://developer.apple.com/forums/thread/807508) [Secundária, relato]).
- A 5.1.3(ii) (não guardar informação pessoal de saúde no iCloud) **não deveria** se aplicar a uma lista de tarefas genérica, mas passa a ser um ponto de atenção se o app incentivar registrar medicação ou sintomas. Decisão sobre backup do sistema (iCloud / Auto Backup do Android) fica para o `tech-lead`, com este parecer como insumo.
- Rótulo de privacidade hoje: **"Data Not Collected"**, se não houver SDK nem servidor.

### 1.3 Referência de mercado
- Tiimo ("iPhone App of the Year 2025") se apresenta como planejador visual, popular entre pessoas com TDAH, e não como app médico ([App Store](https://apps.apple.com/app/tiimo/id1480220328)) [Mercado].
- Inflow, que oferece programa "baseado em TCC" para TDAH, declara que "is not a medical device and does not diagnose or treat any medical condition" e afirma não se enquadrar como SaMD segundo MHRA/FDA ([site para clínicos](https://lets.getinflow.io/clinicians-1)) [Mercado]. É uma **autodeclaração**, não decisão de órgão regulador; mostra que até concorrentes mais próximos da saúde usam o aviso.

---

## 2. ANVISA: quando um software vira dispositivo médico

**O que dizem as normas e orientações:**
- **RDC 657/2022** (em vigor desde 01/07/2022): define SaMD como software que atende à definição de dispositivo médico, destinado a uma ou mais **indicações médicas**, incluindo apps móveis. **Não se aplica** a: (i) software para **bem-estar**; (ii) produtos da lista de não regulados da ANVISA; (iii) gestão administrativa e financeira em serviço de saúde; (iv) processamento de dados demográficos e epidemiológicos sem finalidade clínica; (v) software embarcado em dispositivo já regulado. Fontes: [BMA Advogados, 03/05/2022](https://www.bmalaw.com.br/conteudo/direito-digital-protecao-de-dados-e-cybersecurity/artigos-e-noticias/regulamentacao-de-softwares-como-dispositivos-medicos-samd/pdf) [Secundária]; [Freyr](https://www.freyrsolutions.com/blog/resolution-for-regulation-of-software-as-medical-device-samd-in-brazil) [Secundária]. Texto oficial no [DOU](https://www.in.gov.br/en/web/dou/-/resolucao-de-diretoria-colegiada-rdc-n-657-de-24-de-marco-de-2022-389603457) (não abriu no acesso; conferir ⚖️).
- **P&R da ANVISA sobre a RDC 657/2022**, versão 1, 01/09/2022 ([PDF gov.br](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2022/software-como-dispositivo-medico-perguntas-e-respostas/perguntas-respostas-rdc-657-de-2022-v1-01-09-2022.pdf/@@download/file)) [Primária, **não vinculante**]. Casos úteis:
  - **Pergunta 7:** app que lembra a usuária de tomar anticoncepcional e registra sintomas **não é software de bem-estar**, mas também **não é SaMD**, porque funciona como "agenda, alarme e … prontuário rudimentar" e não é destinado a "prevenção, diagnóstico, tratamento, reabilitação ou anticoncepção".
  - **Pergunta 16:** app de lembretes e informações para cuidados de idosos, incluindo agenda de medicação, **não é dispositivo médico**.
  - **Pergunta 10:** software que indica exercícios para tratar dor **é SaMD** (classe II); o mesmo tipo de software voltado a desempenho ou fitness, sem relação com problema de saúde, é bem-estar.
  - **Pergunta 11:** software que faz **avaliação periódica** de dores e sintomas é SaMD (avaliação = "diagnóstico básico", classe I); se só registra para avaliação futura por profissional, não é.
- A definição geral de dispositivo médico está hoje na **RDC 751/2022** (finalidade médica definida pelo fabricante) ([Mattos Filho](https://www.mattosfilho.com.br/unico/regras-regularizacao-dispositivos-medicos/) [Secundária]).
- **Revisão em andamento:** a revisão da RDC 657/2022 está na agenda regulatória da ANVISA 2026–2027, com foco em IA ([Emergo by UL](https://www.emergobyul.com/news/brazil-anvisa-announces-priorities-2026-2027-year) [Secundária]; [apresentação da ANVISA na Câmara, 2025](https://www2.camara.leg.br/atividade-legislativa/comissoes/comissoes-permanentes/cssf/apresentacoes-em-eventos/eventos-2025/05-08-2025-audiencia-publica-regulacao-da-inteligencia-artificial-no-setor-saude-beneficios-e-riscos-1/apresentacao-anvisa/view) [Primária]). Não encontrei texto final publicado; reavaliar antes do lançamento.

**Análise (minha):**
- **Hoje o app não é SaMD:** listas, lembretes e marcar como feito são funções de organização, sem indicação médica. A menção a TDAH no marketing, sozinha, não cria indicação médica, **desde que** o texto não prometa prevenção, diagnóstico, tratamento, mitigação ou monitoramento do TDAH.
- **O que empurra para SaMD** (evitar sem análise regulatória ⚖️):
  - Alegar que o app **trata, reduz sintomas, melhora a função executiva ou é "terapia digital"** para TDAH.
  - **Triagem ou autoteste** ("Descubra se você tem TDAH", questionário ASRS com resultado).
  - **Monitorar sintomas** com avaliação ou pontuação (pergunta 11), relatórios "para levar ao médico" com interpretação.
  - "Programa" estruturado com finalidade terapêutica (ex.: protocolo de TCC para TDAH).
  - Ajustar lembretes de medicação com orientação clínica (dose, horário recomendado). Um lembrete genérico definido pelo usuário, como o da pergunta 7, não é problema.
- **Consequência se virar SaMD:** regularização na ANVISA (notificação ou registro conforme a classe), exigências de fabricante (AFE, boas práticas), rotulagem e instruções de uso, validação. Incompatível com o porte atual do projeto.
- O ícone "remédio" (`pill`) entre os ícones de lista **não** muda nada: é escolha visual do usuário, sem função clínica.
- Em caso de dúvida sobre uma funcionalidade futura, a ANVISA aceita **solicitação de enquadramento** (pergunta 7 menciona o formulário). ⚖️

---

## 3. CONAR e CDC: publicidade e alegações

**O que dizem as normas:**
- **CDC – Lei 8.078/1990** ([Planalto](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm)) [Primária]:
  - Art. 6º, III e IV: informação adequada e clara; proteção contra publicidade enganosa e abusiva.
  - Art. 31: a oferta deve ter informação correta, clara e precisa, inclusive sobre riscos à saúde.
  - **Art. 36, parágrafo único:** o fornecedor deve manter "os dados fáticos, técnicos e científicos que dão sustentação à mensagem".
  - **Art. 37, §§ 1º e 3º:** é enganosa a publicidade capaz de induzir em erro, **inclusive por omissão** de dado essencial.
  - **Art. 38:** "O ônus da prova da veracidade … cabe a quem as patrocina."
  - Art. 39, IV: prática abusiva "prevalecer-se da fraqueza ou ignorância do consumidor, tendo em vista sua idade, **saúde**…". Relevante para a monetização (ex.: renovação de assinatura difícil de cancelar para um público que tende a esquecer).
  - Art. 67: crime fazer publicidade que sabe ou deveria saber ser enganosa.
- **Código Brasileiro de Autorregulamentação Publicitária (CONAR)** (consultado na [íntegra publicada pelo Conjur, 2023](https://www.conjur.com.br/wp-content/uploads/2023/09/integra-codigo-autorregulamentacao.pdf) [Secundária, cópia]; versão oficial em conar.org.br bloqueou o acesso; houve reforma do art. 36 e do Anexo U em out./2025, que não afeta os pontos abaixo):
  - Art. 19 e 20: respeito à dignidade; nenhuma ofensa ou discriminação.
  - Art. 23 (Honestidade): não abusar da confiança, não explorar falta de conhecimento nem a credulidade.
  - **Art. 27, §1º:** alegações sobre fatos ou dados objetivos "devem ser comprobatórias", e o anunciante deve fornecer as comprovações quando solicitado.
  - **Art. 27, §2º, "d":** não induzir a engano quanto à **finalidade** do produto.
  - **Art. 27, §§ 7º e 8º:** só pesquisas com fonte identificável; só "informação científica pertinente e defensável".
  - **Art. 27, §9º:** depoimentos "personalizados e genuínos" e sempre comprováveis.
  - Pelo art. 18, "anúncio" no CONAR é a publicidade em espaço pago. A página da loja e o site próprio podem ficar fora do CONAR em sentido estrito, mas **o CDC vale para qualquer oferta**.

**Análise (minha):**
- "**Feito para TDAH**" ou "**pensado com pessoas com TDAH**" é uma alegação sobre a **finalidade e o processo de design**. Para ser defensável, é preciso ter **registro** de que o design se apoiou em evidência (relatório da PO-001) e, no caso de "com pessoas com TDAH", de que **pessoas com TDAH participaram** (pesquisa ou teste). Sem isso, é alegação sem lastro (CDC art. 36 p.ú. e 38; CONAR art. 27 §1º).
- Alegações de **eficácia** ("você vai terminar suas tarefas", "aumenta o foco em 40%") exigem estudo próprio. Não fazer sem estudo.
- **Depoimentos** de usuários com TDAH só reais, com autorização, sem prometer resultado de saúde.
- **Influenciadores ou profissionais de saúde** recomendando o app: identificar como publicidade. Médico ou psicólogo endossando produto tem regras éticas próprias dos conselhos (CFM, CFP). ⚖️
- **Estigma:** evitar "cérebro quebrado", "preguiça", "bagunçado", infantilização (CONAR arts. 19, 20).

---

## 4. LGPD: o uso ou o posicionamento torna os dados "dado de saúde"?

**O que diz a lei** ([Lei 13.709/2018, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)) [Primária]:
- Art. 5º, II: dado sensível inclui "dado referente à saúde … quando vinculado a uma pessoa natural".
- Art. 4º, I: a LGPD não se aplica ao tratamento "realizado por pessoa natural para fins exclusivamente particulares e não econômicos" (o próprio usuário anotando a lista dele).
- **Art. 11, §1º:** o regime de dado sensível se aplica a "qualquer tratamento de dados pessoais que **revele** dados pessoais sensíveis e que possa causar dano ao titular" (inferência).
- Art. 11, I e II: bases para dado sensível. **Não há legítimo interesse.** Para um app comercial, a única base prática é o **consentimento específico e destacado, para finalidades específicas** (inciso I).
- Art. 11, §4º: proibido compartilhar dado de saúde entre controladores para obter vantagem econômica (com exceções de serviços de saúde que não se aplicam aqui).
- Art. 6º, III (necessidade) e VII (segurança); art. 46 (medidas de segurança).
- **ANPD:** não há guia publicado específico sobre dado de saúde. O tema aparece no planejamento regulatório ([apresentação ANPD na Câmara, 03/12/2025](https://www2.camara.leg.br/atividade-legislativa/comissoes/comissoes-permanentes/cctci/apresentacoes-em-eventos/apresentacoes-de-convidados-em-eventos-de-2025/03-12-2025-reuniao-tecnica-com-a-anpd/apresentacao_anpd_camara_ccti) [Primária]). O guia sobre tratamento de alto risco **não foi aprovado** pelo Conselho Diretor (Voto 11/2025) ([Mattos Filho](https://www.mattosfilho.com.br/unico/anpd-guia-dados-risco/) [Secundária]).

**Análise (minha), por cenário:**

| Cenário | Há tratamento pelo desenvolvedor? | Dado de saúde? | O que exige |
|---|---|---|---|
| **A. Hoje:** offline, sem conta, sem SDK, dados só no aparelho | **Não:** o desenvolvedor não coleta nem acessa nada. O usuário anotando a própria lista é uso particular (art. 4º, I). | Não para o desenvolvedor, mesmo que a lista contenha "tomar remédio X". | Política de privacidade dizendo isso com clareza (as lojas exigem). "Nenhum dado coletado" nas lojas. |
| **B. Posicionado "para TDAH" + SDK identificável** (analytics, crash report com ID, anúncios, atribuição de instalação) | Sim, pelo desenvolvedor e pelos terceiros. | **Provável, por inferência (art. 11, §1º):** "o aparelho X usa o app para TDAH" revela possível condição de saúde. Quanto mais explícito o posicionamento, mais forte a inferência. | Consentimento específico e destacado **antes** de enviar; sem legítimo interesse; contratos com terceiros; vedação de uso para publicidade (art. 11, §4º; Apple 2.5.18 e 5.1.3); declarar nas lojas; avaliar RIPD. **Anúncios ficam praticamente inviáveis.** |
| **C. Posicionamento neutro** ("para quem se distrai fácil") + analytics | Sim. | A inferência fica fraca; tende a ser dado pessoal comum. | Base legal comum (ex.: consentimento ou legítimo interesse com teste de balanceamento), minimização, declaração nas lojas. Menos peso que em B, mas o marketing externo (anúncios segmentados para "pessoas com TDAH") pode recriar a inferência. |
| **D. Funções que perguntam a condição** ("Você tem TDAH?", tipo, medicação, humor, sintomas) | Se o dado sair do aparelho, sim. | **Sim, dado de saúde direto.** | Consentimento destacado; segurança reforçada; muda as declarações nas lojas; aproxima de SaMD (seção 2). **Não recomendado.** |
| **E. Futuro: conta, sincronização ou backup em servidor próprio** | Sim (controlador). | O **conteúdo** das listas pode ter dado de saúde ("Ritalina 8h", "consulta psiquiatra"), e o vínculo conta + app "TDAH" reforça a inferência. | Tratar o conteúdo como potencialmente sensível: criptografia em trânsito e em repouso (idealmente ponta a ponta), consentimento, RIPD, encarregado, plano de incidentes. Reabrir este parecer. |

**Conclusões LGPD:**
1. **No app atual, o posicionamento não muda a base legal**, porque não há tratamento pelo desenvolvedor. O risco é **latente** e aparece no primeiro SDK ou servidor.
2. **Regra recomendada enquanto o posicionamento mencionar TDAH:** nenhum dado identificável sai do aparelho sem consentimento específico. Na prática: sem SDK de anúncios; sem analytics de terceiros; crash report só opt-in e sem identificadores; métricas de sucesso (retenção etc.) só por dados agregados das próprias lojas (Play Console / App Store Connect) ou analytics próprio anônimo e opt-in. Avisar o `pesquisador-design` e o `product-owner` (F1, métricas).
3. **Não perguntar diagnóstico** no onboarding nem em nenhum lugar, nem para "personalizar".
4. **Pesquisa primária (F2)** com pessoas com TDAH coleta dado de saúde dos participantes: termo de consentimento, minimização (não registrar diagnóstico além do necessário), guarda segura e prazo de descarte. Revisar o roteiro quando existir.
5. **Discrição como requisito de privacidade:** nome e ícone do app aparecem na tela inicial, em notificações e na lista de apps. "TDAH" no nome revela a condição a quem olha o celular. Mais um motivo para manter TDAH fora do nome.
6. **Menores:** a premissa é 18+. Se o público incluir adolescentes, entram LGPD art. 14 (melhor interesse; consentimento dos pais para crianças), regras de família das lojas e o CONAR art. 37. Reabrir o parecer.

---

## 5. Recomendações práticas

### 5.1 Comparação dos três posicionamentos

| Posicionamento | Lojas | ANVISA | CDC/CONAR | LGPD | Risco geral |
|---|---|---|---|---|---|
| **"App para TDAH"** (rótulo principal, no nome ou título) | Alto: incoerência com "sem funções de saúde", revisão mais rigorosa (Apple 1.4.1), aviso quase certo | Médio: aproxima a "indicação" do produto de uma condição | Alto: exige lastro forte de que funciona para TDAH | Alto: inferência forte (cenário B), nome revela a condição | **Alto** |
| **"Pensado com/para mentes neurodivergentes"** | Médio | Baixo | Médio: precisa de participação real de pessoas neurodivergentes; termo amplo e vago | Médio | **Médio** |
| **"Simples, para quem se distrai fácil"** (+ TDAH como complemento na descrição longa) | Baixo | Baixo | Baixo: alegação comportamental e verificável pelo uso | Baixo | **Baixo** (recomendado) |

O alcance comercial e o estigma de cada opção são avaliados pelo `pesquisador-design` (D2). Este quadro cobre só o risco regulatório e de privacidade.

### 5.2 Frases: permitidas, com cuidado e proibidas

**✅ Permitidas (baixo risco), desde que verdadeiras:**
- "Listas simples para quem se distrai fácil."
- "Uma lista de cada vez, sem distrações."
- "Anote rápido, antes de esquecer."
- "Sem conta, sem anúncios. Suas listas ficam só no seu celular." (só enquanto for verdade; muda se entrar SDK ou nuvem)
- "Tudo salvo na hora."

**⚠️ Com cuidado** (exigem lastro documentado e o aviso da seção 5.3; só na descrição longa, nunca no nome ou título):
- "Pensado com pessoas com TDAH": só se pessoas com TDAH participaram de fato (pesquisa ou teste registrados).
- "Desenhado a partir do que pessoas com TDAH relatam que atrapalha em apps de tarefas": lastro = relatório da PO-001.
- "Pode ser útil para quem tem TDAH e se perde em apps complicados": linguagem de possibilidade, sem promessa.
- "Para mentes neurodivergentes": vago; preferir descrever o comportamento ("para quem se distrai fácil").

**❌ Proibidas** (risco de SaMD, de revisão rigorosa nas lojas ou de publicidade enganosa):
- "Trata", "controla", "melhora", "reduz os sintomas do TDAH", "melhora a função executiva".
- "Terapia digital", "tratamento", "programa terapêutico", "baseado em TCC" (sem regularização).
- "Substitui medicação ou terapia" ou qualquer comparação com medicamento ("seu Ritalina digital").
- "Clinicamente comprovado", "cientificamente comprovado", "aprovado por psiquiatras", "recomendado por médicos" (sem estudo próprio ou endosso real e regular).
- "Aprovado pela ANVISA" / "certificado".
- "Descubra se você tem TDAH" / autoteste / pontuação de sintomas.
- Números de eficácia sem estudo ("aumenta seu foco em 40%", "9 em 10 pessoas com TDAH terminam mais tarefas").
- Linguagem estigmatizante ou infantilizante ("cérebro quebrado", "pare de ser preguiçoso", "para pessoas bagunçadas").

### 5.3 Avisos necessários

**Descrição longa nas duas lojas** e **tela "Sobre"** (junto do aviso de licença ISC da Lucide), quando o texto mencionar TDAH. Rascunho para o `ux-writer` revisar a linguagem e o jurídico validar ⚖️:

> "[Nome do app] é uma ferramenta de organização pessoal. Não é um dispositivo médico e não diagnostica, trata, cura nem previne nenhuma condição de saúde, incluindo o TDAH. Para orientação sobre saúde, procure um profissional."

- Equivale ao aviso exigido pela Google Play para apps de saúde e cobre o lembrete de "consulte um médico" da Apple 1.4.1.
- Não usar o aviso como "licença" para alegações proibidas: aviso não cura alegação enganosa (CDC art. 37).
- **Política de privacidade** (as duas lojas exigem link na loja e dentro do app): dizer que o app não coleta nem envia dados, que tudo fica no aparelho, o que acontece com backup do sistema (Google/iCloud) e um canal de contato. Rascunho em `politica-de-privacidade.md` quando a stack estiver definida.

### 5.4 Checklist de publicação (coerência entre lojas e texto)
- [ ] Categoria: **Produtividade** nas duas lojas.
- [ ] Google Play, formulário *Health apps*: "sem funções de saúde" (enquanto não houver nenhuma).
- [ ] Apple, questionário de classificação etária: "Medical or Treatment Information" = nenhum; "Health or Wellness Topics" = nenhum (sem conteúdo de dicas sobre TDAH no app).
- [ ] Segurança dos dados / rótulo de privacidade: "nenhum dado coletado" **somente** se não houver SDK nem servidor.
- [ ] Público-alvo: 18+ (Play Console "Público-alvo e conteúdo").
- [ ] Nome e ícone sem "TDAH".
- [ ] Aviso da seção 5.3 na descrição longa e na tela "Sobre".
- [ ] Pasta de lastro (art. 36 CDC): relatório da PO-001 e registros de participação de pessoas com TDAH, se a frase "pensado com" for usada.
- [ ] Revisão jurídica dos textos finais ⚖️.

### 5.5 Gatilhos para reabrir este parecer
Qualquer um destes: SDK de analytics, crash report, anúncios ou atribuição; conta, sincronização ou backup em servidor; lembretes de medicação com orientação; registro de humor ou sintomas; conteúdo educativo sobre TDAH; autoteste; parceria com profissional de saúde ou influenciador; público menor de 18; lançamento fora do Brasil (EUA: FTC/FDA; UE: MDR e GDPR art. 9); publicação da revisão da RDC 657/2022 ou de guia da ANPD sobre dados de saúde.

---

## 6. Riscos por gravidade

| # | Risco | Gravidade | Mitigação |
|---|---|---|---|
| R1 | Alegação terapêutica ("melhora/trata TDAH") enquadra o app como SaMD sem regularização | **Alta** | Lista de frases proibidas (5.2); revisão jurídica do texto; sem funções de triagem ou monitoramento |
| R2 | SDK identificável + posicionamento TDAH = dado de saúde por inferência sem consentimento válido | **Alta** (latente: hoje não existe) | Sem SDKs de terceiros; opt-in sem ID; gatilho de reabertura |
| R3 | Publicidade enganosa (CDC 37/38; CONAR 27) por "feito para TDAH" sem lastro ou por números de eficácia | **Média** | Pasta de lastro; linguagem de possibilidade; sem números |
| R4 | Rejeição ou remoção na loja por incoerência entre descrição, formulário de saúde e classificação etária | **Média** | Checklist 5.4; aviso na descrição; TDAH fora do título |
| R5 | Nome ou ícone com "TDAH" expõe a condição do usuário a terceiros | **Média** | TDAH fora do nome e do ícone |
| R6 | Monetização que explora o esquecimento (renovação silenciosa, cancelamento difícil): prática abusiva (CDC 39, IV) | **Média** | Aviso antes da renovação; cancelamento fácil; o PO considera isso no modelo de negócio ⚖️ |
| R7 | Linguagem estigmatizante (CONAR 19/20) e dano de reputação na comunidade | **Média** | Revisão do `ux-writer` + validação com pessoas com TDAH |
| R8 | Pesquisa primária coleta diagnóstico dos participantes sem cuidado | **Média** | Termo de consentimento, minimização, descarte |
| R9 | Mudança regulatória (revisão da RDC 657; guia ANPD de saúde) | **Baixa** (por ora) | Rever antes do lançamento |

---

## 7. O que exige revisão jurídica profissional ⚖️
1. Texto final da loja (título, descrições, capturas) e o aviso "não é dispositivo médico".
2. Conferência do texto oficial da RDC 657/2022 no DOU e do status da revisão; se surgir funcionalidade perto da saúde, avaliar **solicitação de enquadramento** à ANVISA.
3. Política de privacidade e termos de uso (inclusive assinatura, renovação e cancelamento, CDC).
4. Qualquer parceria com profissionais de saúde ou influenciadores (CONAR, conselhos profissionais).
5. Termo de consentimento da pesquisa primária com pessoas com TDAH.
6. Se houver SDK ou nuvem: base legal, contratos com operadores, RIPD.

## 8. Decisões do usuário (via `product-owner`)
1. Posicionamento: aceitar "simples, para quem se distrai fácil" como rótulo principal, com TDAH só como complemento? (recomendado)
2. Princípio "nenhum dado sai do aparelho sem consentimento" enquanto houver menção a TDAH. Impacta as métricas (F1) e descarta anúncios como receita.
3. Fazer pesquisa ou teste com pessoas com TDAH, que é o que permite usar "pensado com pessoas com TDAH".
4. Confirmar público 18+ e Brasil (fora disso, reabrir).

---

## 9. Fontes (acessadas em 2026-11-04)
**Lojas [Primária]**
- Google Play – Health Content and Services: https://support.google.com/googleplay/android-developer/answer/16679511?hl=en
- Google Play – Health apps declaration: https://support.google.com/googleplay/android-developer/answer/14738291?hl=en
- Google Play – Data safety: https://support.google.com/googleplay/android-developer/answer/10787469?hl=en
- Apple – App Review Guidelines (1.4.1, 2.3, 2.3.1, 2.5.18, 5.1.1, 5.1.3): https://developer.apple.com/app-store/review/guidelines/
- Apple – Age ratings values and definitions: https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/
- Apple – App privacy details: https://developer.apple.com/app-store/app-privacy-details/
- Apple Developer Forums, thread 807508 (relato de app de bem-estar marcado como médico) [Secundária]: https://developer.apple.com/forums/thread/807508

**ANVISA**
- P&R RDC 657/2022, v1, 01/09/2022 [Primária, não vinculante]: https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2022/software-como-dispositivo-medico-perguntas-e-respostas/perguntas-respostas-rdc-657-de-2022-v1-01-09-2022.pdf/@@download/file
- RDC 657/2022 no DOU [Primária; não abriu no acesso]: https://www.in.gov.br/en/web/dou/-/resolucao-de-diretoria-colegiada-rdc-n-657-de-24-de-marco-de-2022-389603457
- BMA Advogados, 03/05/2022 [Secundária]: https://www.bmalaw.com.br/conteudo/direito-digital-protecao-de-dados-e-cybersecurity/artigos-e-noticias/regulamentacao-de-softwares-como-dispositivos-medicos-samd/pdf
- Freyr [Secundária]: https://www.freyrsolutions.com/blog/resolution-for-regulation-of-software-as-medical-device-samd-in-brazil
- Mattos Filho – RDC 751/2022 [Secundária]: https://www.mattosfilho.com.br/unico/regras-regularizacao-dispositivos-medicos/
- Emergo by UL – agenda ANVISA 2026–2027 [Secundária]: https://www.emergobyul.com/news/brazil-anvisa-announces-priorities-2026-2027-year
- Apresentação ANVISA na Câmara (2025) [Primária]: https://www2.camara.leg.br/atividade-legislativa/comissoes/comissoes-permanentes/cssf/apresentacoes-em-eventos/eventos-2025/05-08-2025-audiencia-publica-regulacao-da-inteligencia-artificial-no-setor-saude-beneficios-e-riscos-1/apresentacao-anvisa/view

**Consumidor e publicidade**
- CDC, Lei 8.078/1990 [Primária]: https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm
- Código CONAR, íntegra via Conjur (2023) [Secundária, cópia]: https://www.conjur.com.br/wp-content/uploads/2023/09/integra-codigo-autorregulamentacao.pdf
- Reforma CONAR art. 36 / Anexo U (out./2025) [Secundária]: https://www.dannemann.com.br/en/noticias/conar-atualiza-as-regras-para-publicidade-sustentavel-no-brasil

**LGPD / ANPD**
- LGPD, Lei 13.709/2018 [Primária]: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
- ANPD na Câmara, 03/12/2025 [Primária]: https://www2.camara.leg.br/atividade-legislativa/comissoes/comissoes-permanentes/cctci/apresentacoes-em-eventos/apresentacoes-de-convidados-em-eventos-de-2025/03-12-2025-reuniao-tecnica-com-a-anpd/apresentacao_anpd_camara_ccti
- Mattos Filho – guia de alto risco não aprovado (Voto 11/2025) [Secundária]: https://www.mattosfilho.com.br/unico/anpd-guia-dados-risco/

**Mercado**
- Tiimo na App Store: https://apps.apple.com/app/tiimo/id1480220328
- Inflow, página para clínicos: https://lets.getinflow.io/clinicians-1

## 10. Registro
- **Ollama:** não utilizado. Esta execução não tinha ferramenta de shell para chamar `scripts/ollama.sh`. Leitura e resumo das fontes feitos diretamente, com transcrição dos trechos citados a partir das páginas e PDFs oficiais.
- **Limitações:** texto da RDC 657/2022 no DOU e site do CONAR inacessíveis no momento da consulta (usadas cópia e fontes secundárias, sinalizadas); o P&R da ANVISA é de 2022 e não vinculante; não foi encontrado guia da ANPD sobre dados de saúde.
