# PO-018 · F2: inventário e protocolo de dados

- **Status:** versão F2-1b, ajustada ao [parecer SP-1](../../seguranca/privacidade/PO-018-parecer-termo-f2.md) · **Data:** 2026-11-05 · **Autor:** `pesquisador-design`
- **Base:** relatório PO-001 §3.5 · parecer de privacidade PO-001 §4 (conclusões 3 e 4), R8 · parecer SP-1 PO-018 · D-015 · `docs/processo/delegacao-ollama.md` · [protocolo](protocolo.md) · [triagem](triagem.md) · [termo (rascunho)](termo-consentimento-rascunho.md).
- Este documento **não** contém dados de participantes. É o plano de como eles serão tratados.
- Itens **[pendente de decisão do usuário]** já trazem a opção recomendada pelo SP-1; as alternativas estão no termo, "Notas para a revisão", tabela B.

## 1. Regras gerais

1. **Nada de participante no repositório.** Em `docs/research/PO-018-f2/` só entram materiais em branco e, no fim, a síntese anonimizada (`sintese.md`). Nenhum nome, contato, resposta de triagem, gravação, transcrição, termo aceito ou planilha código ↔ pessoa entra no git, nem em rascunho, nem em commit temporário.
2. **Modelos de IA** [pendente de decisão do usuário; regra da opção (a), recomendada pelo SP-1, item 12]:
   1. **Nunca vão a nenhum modelo** (nem Ollama local, nem serviço em nuvem, nem transcrição automática em nuvem): gravações, transcrições brutas, respostas de triagem, termos aceitos, a planilha código ↔ pessoa e qualquer nota ainda não revisada.
   2. **O `pesquisador-design` é um modelo de IA em nuvem** (Claude, da Anthropic, com processamento fora do Brasil). Ele recebe **só** notas com código (P01–P08) **revisadas pelo guardião** pela regra da §3. Enquanto a planilha código ↔ pessoa existir, essas notas são **dados pseudonimizados, ainda pessoais** (LGPD art. 13, §4º): por isso o termo §5 declara esse uso, e um pedido de exclusão retira as notas daquele código da análise (§5).
   3. **Ollama (local):** só sobre as mesmas notas revisadas, e só para tarefas mecânicas (ex.: agrupar citações por tema).
   4. **Transcrição** [pendente de decisão do usuário]: **manual** ou **local, sem internet** (um programa de reconhecimento de voz no computador do guardião também é modelo de IA; se for usado, roda offline e o texto bruto segue as regras das gravações). Transcrição em nuvem: proibida.
   5. Alternativas, se o usuário não escolher (a): **(b)** o `pesquisador-design` só recebe notas depois de apagadas a planilha, as gravações e as notas brutas (aí são anônimas); **(c)** síntese sem IA, feita pelo dono. Em ambas, o item 2 muda e o termo §5 também.
3. **Minimização.** Coletar só o que está na tabela da §2. A autodeclaração de TDAH é a **única** informação de saúde coletada, é opcional e, no caminho B [pendente de decisão do usuário], só existe **no termo aceito**, nunca na ferramenta de formulário. Diagnóstico, tipo, medicação, comorbidades, sintomas e profissionais de saúde **não** são perguntados nem registrados.
4. **Pseudonimização.** Cada participante recebe um código, **P01 a P08**, na ordem das sessões (o piloto recebe **PP**, fora da amostra). Todos os materiais de trabalho usam só o código. A planilha que liga código a nome e contato fica **separada**, com acesso só do guardião dos dados.
5. **Guardião dos dados:** o dono do produto (relatório §3.5), que também é o responsável e encarregado(a) indicado no termo [pendente de decisão do usuário]. Os agentes **nunca** acessam dados identificados.
6. **Moderador(a) ou observador(a) que não seja o guardião** (protocolo §6) é **operador(a)** dos dados: assina um termo de sigilo (modelo com o(a) advogado(a) ⚖️), entrega gravação e notas ao guardião **no mesmo dia**, por meio seguro (ex.: arquivo criptografado, nunca anexo comum de e-mail nem pasta compartilhada em nuvem), e apaga as próprias cópias, inclusive da lixeira. O termo §5 cita essa pessoa.

## 2. Inventário por etapa

| Etapa | Dado | Sensível? | Onde fica | Quem acessa | Quando é descartado |
|---|---|---|---|---|---|
| **Recrutamento (convite)** | Nenhum dado de membros dos grupos. Só o registro de **que** o moderador de cada grupo autorizou (nome do grupo e data) | — | Planilha de controle | Guardião | Junto com a planilha de controle |
| **Triagem** | Aceite da abertura, faixa de idade, UF, sistema do celular, último app de tarefas e se ainda usa, gênero (opcional), contato | Não (dado pessoal comum) | Ferramenta de formulário **[pendente de decisão do usuário]** ou planilha local | Guardião | **Não selecionados:** até 7 dias depois do fim do recrutamento, com teto de 30 dias depois da resposta. **Selecionados:** formulário original apagado ao fim do recrutamento; ficam só os atributos agregados ligados ao código |
| **Triagem** | Mensagens de chamado(a) e de não selecionado(a), enviadas depois da seleção pelo e-mail do estudo (triagem §3 e §4) | Não | Caixa do e-mail do estudo | Guardião | Junto com o contato: não selecionados, no prazo acima; selecionados, junto com a planilha de controle |
| **Triagem** | Menor de 18 identificado | — | Não guardar (formulário pula para o fim sem enviar) | — | **Na hora** (se a ferramenta registrou, no mesmo dia) |
| **Agendamento** | Nome, contato, data e horário | Não | Planilha de controle **local**, separada (código ↔ pessoa) | Guardião | **No mesmo dia que as gravações**, nunca antes (§2, linha "Sessão") |
| **Incentivo** [pendente de decisão do usuário] | Só o contato que já existe (vale-presente digital). Sem CPF, conta bancária ou chave PIX que exponha CPF; se for PIX, chave aleatória ou e-mail | Não | Planilha de controle | Guardião | Junto com a planilha de controle. Se houver recibo com CPF por exigência fiscal: ⚖️ |
| **Consentimento** | Registro do aceite: versão e data do termo, itens marcados, nome. Inclui a **autodeclaração de TDAH** (item 3, opcional; caminho B) | **Sim (saúde)**, se o item 3 for marcado | Contêiner criptografado próprio (conjunto b, §4) | Guardião | [Prazo do(a) advogado(a) ⚖️]. Guardado mesmo depois de revogação, só para provar o consentimento. Se a pessoa desmarcar o item 3, registrar a revogação |
| **Sessão** | Gravação de áudio + tela do celular (só com aceite), **sem câmera** (só a área compartilhada ou câmera desligada) | **Pode conter dado de saúde** dito espontaneamente e dados de terceiros na tela | Contêiner criptografado das gravações (conjunto c), fora de nuvem e do repositório | Guardião (e moderador/observador até a entrega no mesmo dia) | 90 dias depois da síntese, no máximo 6 meses depois da última sessão [data a preencher pelo usuário ⚖️] |
| **Sessão** | Trechos marcados (notificação, dado pessoal na tela) | Pode conter | Dentro da gravação | Guardião | Não transcritos nem citados; **cortados do arquivo em até 7 dias**. Se cortar for inviável, o arquivo segue o prazo normal e o trecho fica marcado "não usar" |
| **Sessão** | Folha de observação (anotações) | Pode conter, se não anonimizada | Conjunto c, só com o código P0x | Moderador, observador, guardião | Versão bruta: junto com as gravações. Versão revisada: ver "Análise" |
| **Sessão** | Respostas do SUS, preço e posicionamento | Não | Na folha de observação, com o código | Idem | Ficam na versão revisada |
| **Transcrição** (se houver) [pendente de decisão do usuário] | Texto da conversa | Pode conter | Conjunto c; **manual ou local sem internet**, nunca em nuvem | Guardião | Bruta: junto com as gravações |
| **Análise** | Notas revisadas pela §3, com código (P01–P08). **Pseudonimizadas** enquanto a planilha existir; anônimas depois | Não, depois da revisão | Entregues pelo guardião ao `pesquisador-design` (IA em nuvem, opção a) | `pesquisador-design`; Ollama só para tarefas mecânicas | Mantidas; se houver pedido de exclusão antes da síntese, as daquele código saem (§5) |
| **Síntese** | `sintese.md` com resultados agregados, citações curtas anonimizadas e o registro de participação (**mês e ano**, número total, número de quem marcou os itens 3 **e** 4 do termo, perfil agregado) | Não | `docs/research/PO-018-f2/` | Time do projeto | Mantida: é o lastro de D-016 |

## 3. Regra de anonimização (antes de qualquer nota sair das mãos do guardião)

Retirar ou generalizar das notas e das citações:
- nome, apelido, contato, usuário de rede social;
- cidade, bairro, empregador, escola, nomes de terceiros (familiares, colegas);
- **qualquer menção a diagnóstico, tipo, remédio, dose, terapia, médico ou serviço de saúde**: substituir por "[saúde, omitido]";
- detalhes de vida que, juntos, identifiquem a pessoa (profissão rara + estado + idade exata, por exemplo): generalizar;
- prints de tela do participante: não usar;
- conteúdo dos trechos marcados na sessão (notificações, dados de terceiros): não registrar.

**Citações na síntese:** curtas, só com o código, sem a combinação de atributos de perfil que permita reconhecer alguém (por exemplo, não escrever "P03, mulher, 45 anos, do Acre"). **Parafrasear** quando a frase for muito característica (gíria própria, história única). Considerar que a síntese no repositório pode se tornar pública um dia.

**Perfil agregado:** em faixas. Gênero: divulgar só "mulheres: n de N"; as demais respostas ficam agregadas (com 8 pessoas, uma única resposta "Outro gênero" seria reconhecível).

**Pseudonimizado × anônimo:** enquanto a planilha código ↔ pessoa, as gravações e as notas brutas existirem, as notas com código ainda são dados pessoais (pseudonimizados). Só viram anônimas quando esses três conjuntos forem apagados.

**Conferência:** o guardião confere a anonimização antes de entregar as notas. O `pesquisador-design`, ao receber, devolve qualquer nota com dado identificável ou de saúde e não a usa.

## 4. Segurança mínima

1. **Criptografia em repouso de verdade:** disco inteiro criptografado (no Fedora, LUKS na instalação) **ou** um contêiner criptografado só para o estudo. Em SSD, apagar da lixeira não garante que o dado sumiu; a criptografia é a proteção real, e descartar o contêiner inteiro no fim é o apagamento mais confiável. **Configurar antes da primeira gravação, inclusive a do piloto** (bloqueia a 1ª sessão).
2. **Três conjuntos separados**, cada um no seu contêiner ou pasta criptografada: (a) planilha código ↔ pessoa (e controle de incentivo e de descartes); (b) termos aceitos; (c) gravações, transcrições e notas brutas. Um vazamento de gravações não leva junto o nome.
3. **Sem cópia de segurança em nuvem** e fora de qualquer pasta sincronizada. Aceita-se o risco de perda (o estudo pode ser refeito; vazar não tem volta).
4. **Fora do diretório do repositório** (evita `git add` acidental).
5. **Gravação salva direto no conjunto c**, nunca em "Vídeos" ou "Downloads".
6. Nada de dados de participante por e-mail ou mensagem além do necessário para agendar e receber o aceite. Termo aceito recebido por e-mail: baixar para o conjunto b e **apagar da caixa de e-mail** (e da lixeira).
7. **Ferramentas de terceiros** (formulário, chamada, e-mail): recursos de IA desligados e conferidos no piloto (anotações automáticas, resumo, transcrição, legendas, sugestões de resposta). Requisitos completos no parecer SP-1, item 6.
8. **Ao descartar:** apagar também da lixeira, de cópias e de downloads da ferramenta de chamada. Registrar a data de cada descarte numa linha da planilha de controle (sem os dados apagados).
9. **Incidente** (computador perdido, roubado ou acesso indevido): o guardião avalia o risco e, se for relevante, comunica a ANPD e os participantes afetados (LGPD art. 48), pelo contato do estudo.

## 5. Pedido do titular (desistência, revogação ou eliminação)

1. Pedido chega pelo contato do estudo.
2. Guardião localiza o código na planilha de controle e apaga gravação, transcrição, folha de observação, triagem e contato daquela pessoa.
3. Guarda **só o registro do aceite e da revogação** (versão, data, itens, data do pedido), para provar que respeitou a escolha ⚖️.
4. Se a síntese ainda não existir: avisa o `pesquisador-design` para retirar da análise as notas daquele código (sem dizer quem é).
5. Se a síntese já existir sem identificação: informar à pessoa que não há como separar a contribuição dela nem mudar um número já divulgado (termo §9).
6. Se a pessoa só desmarcar a autodeclaração (item 3) ou o uso público (item 4): atualizar o registro do aceite e tirá-la das contagens ainda não divulgadas.
7. Responder à pessoa em até **15 dias** (termo §10) ⚖️.

## 6. Situação dos achados do SP-1 neste documento

| Achado | Situação |
|---|---|
| A-1 | Aplicado (caminho B) **[pendente de decisão do usuário]** |
| A-2 | Aplicado (opção a, §1 item 2) **[pendente de decisão do usuário]** |
| M-4 | Aplicado: planilha apagada no mesmo dia que as gravações; prazos preenchidos (data-limite absoluta a preencher) |
| M-5 | Aplicado (§1 item 6) |
| M-6 | Aplicado: manual ou local sem internet **[pendente de decisão do usuário]** |
| B-1 | Aplicado (§3, perfil agregado) |
| B-3 | Aplicado (§4); configuração é do usuário |
| B-7 | Aplicado (síntese com mês e ano) |
