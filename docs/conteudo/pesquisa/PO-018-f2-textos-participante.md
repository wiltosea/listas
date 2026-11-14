# PO-018 · F2: revisão de linguagem dos textos para participantes (UW-1)

- **Dono:** `ux-writer` · **Data:** 2026-11-05 · **Etapa:** UW-1 do [plano PO-018](../../design/planos/PO-018-pesquisa-primaria-f2.md) §3, demanda 4b.
- **Fontes revisadas (versão F2-1b):** [protocolo](../../research/PO-018-f2/protocolo.md) §5 (convite) · [triagem](../../research/PO-018-f2/triagem.md) §1, pergunta 5 e §4 · [termo (rascunho)](../../research/PO-018-f2/termo-consentimento-rascunho.md), da seção "Termo de consentimento" até a §11 · [roteiro](../../research/PO-018-f2/roteiro.md) Parte 0.
- **Quem incorpora:** `pesquisador-design`, antes de o termo ir ao(à) advogado(a) (D-029). Este documento não altera `docs/research/`.
- **Regra seguida:** só redação. Nenhuma mudança em conteúdo, prazos, bases legais, itens de consentimento, promessas ou numeração. Os marcadores "[pendente de decisão do usuário]", "[a preencher pelo usuário]" e ⚖️ ficam como estão.
- **Ollama:** usado só na ortografia do convite (já revisado, sem dado de participante). Nada do termo, da triagem nem do roteiro passou pelo modelo.

## 0. Termos únicos nos textos para participantes

Para usar sempre o mesmo nome em todos os materiais (complementa o [glossário](../glossario.md), que é do app):

| Usar | Não usar (no texto lido pelo participante) | Motivo |
|---|---|---|
| **estudo** | pesquisa, pesquisa científica, experimento | Parecer SP-1, M-9: nada de "pesquisa científica" |
| **conversa** | sessão, entrevista (como nome do encontro) | É como o termo e o roteiro já chamam |
| **formulário de inscrição** | triagem, questionário de triagem | "Triagem" soa como triagem de saúde |
| **protótipo (uma versão de teste do app)** na 1ª menção; depois **protótipo** | sistema, beta, MVP | Explica o termo técnico uma vez |
| **app** | aplicativo (exceto na explicação da 1ª menção, se preciso), software | Um nome por coisa; o convite já usa "app" |
| **quem conduz a conversa** | moderador(a) | Palavra técnica; o termo §1 já usa "quem conduz a conversa" |
| **se identifica com o TDAH (com ou sem diagnóstico)** | tem TDAH, é TDAH, portador(a) | Autodeclaração, sem pedir diagnóstico (D-013, D-015) |
| **18 anos ou mais** | maiores de 18, maior de idade, 18+ (no texto) | Mesma forma do termo §11, item 2 |
| **inteligência artificial (IA)** na 1ª menção; depois **IA** | — | Sigla explicada uma vez em cada texto |
| **no máximo** | "nunca mais de" | "Nunca mais" pode ser lido como "nunca de novo" |
| **parou de usar** (um app) | abandonou | Mesma forma da opção da triagem, pergunta 4 |
| **Agradecemos** (texto escrito) | "Obrigado!" (com exclamação) | Neutro quanto a quem escreve; sem exclamação (guia de voz, regra 4) |

---

## 1. Convite (protocolo §5, item 2)

**Atual:** "Estamos criando um app de listas simples para quem se distrai fácil e queremos ouvir adultos que se identificam com o TDAH (com ou sem diagnóstico). **Só para maiores de 18 anos.** É uma conversa de cerca de 1 hora, por chamada de vídeo, em que você testa um protótipo no seu celular. [Incentivo, se houver.] Ninguém vai pedir laudo nem perguntar sobre tratamento. Interessou? Responda **pelo [link ou contato privado da triagem]**, e não nos comentários, para manter a sua participação em sigilo."

**Revisado:**

> Estamos criando um app de listas simples para quem se distrai fácil. Queremos ouvir adultos que se identificam com o TDAH, com ou sem diagnóstico.
> **Só para pessoas com 18 anos ou mais.**
> É uma conversa de cerca de 1 hora, por chamada de vídeo. Nela, você experimenta no seu celular uma versão de teste do app. [Incentivo, se houver.]
> Ninguém vai pedir laudo nem perguntar sobre tratamento.
> Tem interesse? Use **[link ou contato privado do formulário de inscrição]**. Por favor, não comente aqui: assim ninguém fica sabendo que você vai participar.

**Motivo:** uma ideia por frase; "18 anos ou mais" igual ao termo; "protótipo" trocado pela explicação (quem lê o convite ainda não viu o termo); "manter em sigilo" dito pelo efeito prático (ninguém fica sabendo), que é o motivo do pedido (SP-1, B-4). Pedido de contato privado e "18+" mantidos.

**Frases proibidas (parecer PO-001 §5.2):** conferido no texto atual e no revisado. **Nenhuma** aparece: sem "trata", "controla", "melhora", "sintomas", "função executiva", "terapia", "tratamento" como promessa (a palavra só aparece em "não vai perguntar sobre tratamento", que é negação de coleta, não alegação), "comprovado", "aprovado", autoteste, números de eficácia ou linguagem estigmatizante. "Listas simples para quem se distrai fácil" está na lista de permitidas. Não usa "pensado com pessoas com TDAH" nem "pesquisa científica".

---

## 2. Triagem

### 2.1 Abertura (triagem §1)

| Trecho | Atual (resumo) | Revisado | Motivo |
|---|---|---|---|
| 1ª frase | "Obrigado pelo interesse! São 5 perguntas rápidas (até 2 minutos) para ver se o estudo combina com você. Ele é **só para pessoas com 18 anos ou mais**." | "Agradecemos o seu interesse. São 5 perguntas rápidas e o seu contato (até 2 minutos), para ver se o estudo combina com você. O estudo é **só para pessoas com 18 anos ou mais**." | Sem exclamação; "Agradecemos" não depende do gênero de quem escreve; o formulário também pede o contato (já está na §2 da triagem, nada novo é coletado); "Ele" trocado por "O estudo" (o antecedente estava ambíguo). |
| Para que usamos | "só para escolher quem vai participar e formar um grupo variado. Não perguntamos nada sobre saúde, laudo, tratamento ou remédios." | Sem mudança. | Já está claro. |
| Quem vê | "só [nome…]" | Sem mudança. | — |
| Onde ficam | "…que guarda os dados em [país]. Os recursos automáticos de IA da ferramenta ficam desligados." | "…que guarda os dados em [país]. Os recursos automáticos de inteligência artificial (IA) da ferramenta ficam desligados." | Sigla explicada na 1ª menção. |
| Até quando | "…apagamos suas respostas e seu contato em até 7 dias depois do fim das inscrições, e nunca mais de 30 dias depois da sua resposta." | "Se você não for selecionado(a), apagamos suas respostas e seu contato até 7 dias depois do fim das inscrições, e **no máximo** 30 dias depois da sua resposta." | "Nunca mais de" pode ser lido como "nunca mais" (nunca de novo). Prazos iguais. |
| Seus direitos | "você pode desistir e pedir para apagar suas respostas a qualquer momento, pelo contato abaixo. Pode pular as perguntas marcadas como opcionais." | "Você pode desistir e pedir para apagar suas respostas a qualquer momento, pelo contato abaixo. Você pode pular as perguntas marcadas como opcionais." | Sujeito repetido na 2ª frase (leitura rápida). |
| Responsável | "**Responsável e encarregado(a) de proteção de dados:** [nome] · **Contato:** [e-mail]" | "**Responsável pelos seus dados e encarregado(a) de proteção de dados** (quem cuida dos seus dados neste estudo): [nome] · **Contato:** [e-mail]" | "Encarregado(a)" é termo da lei; a explicação curta segue a do termo §1. Termos legais mantidos. ⚖️ |
| Caixa de aceite | "☐ Li as informações acima e aceito que minhas respostas sejam usadas para a seleção do estudo." | "☐ Li as informações acima e aceito que minhas respostas sejam usadas para escolher quem vai participar do estudo." | Mesma finalidade, dita com as palavras do item "Para que usamos". Texto de aceite: confirmar com o(a) advogado(a) ⚖️. Caixa continua não pré-marcada e obrigatória para seguir. |

### 2.2 Pergunta 5 (gênero, opcional)

| Trecho | Atual | Revisado | Motivo |
|---|---|---|---|
| Enunciado | "Como você se identifica?" | "Qual é o seu gênero? (opcional)" | **Ambíguo neste estudo:** o convite fala em quem "se identifica com o TDAH", e a pessoa pode achar que a pergunta é sobre isso (dado de saúde que o caminho B tirou da triagem). "(opcional)" visível no enunciado. |
| Opções | Mulher · Homem · Outra identidade · Prefiro não responder | **Mulher · Homem · Outro gênero · Prefiro não responder** (sem campo de texto livre) | "Outra identidade" herdava a mesma ambiguidade; "Outro gênero" fecha o sentido. Mesmas 4 opções, mesma ordem e sem texto livre (SP-1, item 4 e B-1). |

### 2.3 Mensagens de encerramento (triagem §4)

| Mensagem | Atual | Revisado | Motivo |
|---|---|---|---|
| Menos de 18 | "Obrigado pelo interesse! Este estudo é só para pessoas com 18 anos ou mais, então não podemos seguir. Não guardamos suas respostas." | "Agradecemos o seu interesse. Este estudo é só para pessoas com 18 anos ou mais, por isso não podemos continuar. Suas respostas não foram guardadas." | Sem exclamação; "não foram guardadas" diz o estado do que a pessoa acabou de responder. A ressalva da triagem continua: só usar se o formulário de fato não guardar. |
| Não selecionado(a) | "Obrigado por responder! Desta vez, as vagas foram preenchidas por outros perfis. Suas respostas serão apagadas até [data…]." | "Agradecemos as suas respostas. Desta vez, não vamos poder chamar você para o estudo. Suas respostas e seu contato serão apagados até [data: 7 dias depois do fim das inscrições, no máximo 30 dias depois da resposta]." | "Outros perfis" é jargão e só é verdade para quem ficou fora pela cota; quem ficou fora por critério (mais de 50, fora do Brasil, não tentou app) recebe a mesma frase, que vale para todos e não culpa ninguém. "e seu contato": repete o que a abertura já promete (nada novo). |
| Selecionado(a) | "Obrigado! Vamos falar com você por [e-mail/telefone] para combinar um horário e enviar o termo de consentimento para você ler com calma, pelo menos 2 dias antes da conversa. A conversa dura cerca de 1 hora; vamos pedir que você reserve 75 minutos." | "Agradecemos as suas respostas. Vamos falar com você por [e-mail/telefone] para combinar um horário. Pelo menos 2 dias antes da conversa, enviamos o termo de consentimento, para você ler com calma. A conversa dura cerca de 1 hora, mas pedimos que você reserve 75 minutos." | Frase longa dividida em três; prazos iguais. |

---

## 3. Termo de consentimento (rascunho)

Seções sem linha na tabela ficam **sem mudança**. O título, a §10 e os itens 1 a 6 da §11 ficam sem mudança (texto de consentimento: qualquer ajuste aqui seria do(a) advogado(a)).

| Seção | Atual (resumo ou citação) | Revisado | Motivo |
|---|---|---|---|
| Título | "Termo de consentimento: estudo sobre um app de listas" | Sem mudança. | — |
| Abertura | "Versão […]. Leia com calma: enviamos este termo pelo menos 2 dias antes da conversa. Se tiver dúvidas, fale com a gente…" | Sem mudança. | — |
| §1, 1º parágrafo | "…que está criando um aplicativo de listas simples para quem se distrai fácil." | "…que está criando um app de listas simples para quem se distrai fácil." | Um nome por coisa: o resto do termo diz "app". |
| §1, responsável, quem conduz, aviso "não é atendimento de saúde" | — | Sem mudança. | Já estão claros. |
| §2, 1ª frase | "Queremos entender como adultos que se identificam com o TDAH organizam o que precisam fazer e testar um protótipo (uma versão de teste) do app." | "Queremos fazer duas coisas: entender como adultos que se identificam com o TDAH organizam o que precisam fazer, e testar um protótipo (uma versão de teste) do app." | Na frase atual, "e testar" pode ser lido como parte do que os adultos organizam. |
| §2, 3º item da lista | "**só se você aceitar no item 4 da seção 11:** contar você no número de participantes que podemos divulgar, **sem o seu nome**, para dizer que o app foi **"pensado com pessoas com TDAH"**. Divulgamos só o número de pessoas e o mês e o ano do estudo, nunca datas exatas nem nada que identifique alguém. ⚖️" | "**só se você marcar os itens 3 e 4 da seção 11:** incluir você, **sem o seu nome**, no número de participantes que podemos divulgar para dizer que o app foi **"pensado com pessoas com TDAH"**. Divulgamos só quantas pessoas participaram e o mês e o ano do estudo. Nunca divulgamos datas exatas nem nada que identifique alguém. ⚖️" | O item 4 da §11 já diz que só entra no número quem marcar os itens 3 **e** 4; aqui só citava o 4. A revisão alinha as duas seções (nenhuma regra nova). Frase final dividida. **Conferir com o `pesquisador-design`.** |
| §3, 1º item | "…Pedimos que você **reserve 75 minutos** na sua agenda, para não ter pressa (por exemplo, se demorar para compartilhar a tela). Se acabar antes, ótimo." | "…Pedimos que você **reserve 75 minutos** na sua agenda, para não ter pressa (por exemplo, se compartilhar a tela demorar). Se a conversa terminar antes, você fica livre." | "Ótimo" soa como comemoração e pode sugerir que terminar cedo é o esperado; a revisão só informa. |
| §3, lugar reservado, Parte 1, Parte 3, último item | — | Sem mudança. | — |
| §3, Parte 2 | "…e fala em voz alta o que está pensando. Vamos pedir que você **compartilhe a tela do celular** na chamada, **ative o "Não perturbe"** e **feche os apps abertos** antes, para que nenhuma mensagem ou informação sua apareça." | "…e fala em voz alta o que está pensando. Antes, vamos pedir que você **ative o "Não perturbe"**, **feche os apps abertos** e **compartilhe a tela do celular** na chamada. Assim, nenhuma mensagem ou informação sua aparece." | Ordem em que a pessoa faz (primeiro protege, depois compartilha), igual ao roteiro B.1, item 5; frase dividida. |
| §4, tabela | — | Sem mudança. | Já está em linguagem simples. |
| §4, "Atenção", 2º item | "**nunca** pediremos laudo, tipo de TDAH, remédios…" | "**nunca** vamos pedir laudo, tipo de TDAH, remédios…" | Mesmo tempo verbal do resto do termo ("vamos pedir"). |
| §4, "Sem o seu rosto, na prática" | "…a gravação capta **só a área da tela do celular** compartilhada; se a ferramenta não permitir isso, vamos pedir que você **desligue a câmera** enquanto gravamos. Conferimos isso num teste antes do estudo." | "…a gravação capta **só a área da tela do celular** compartilhada. Se a ferramenta não permitir isso, vamos pedir que você **desligue a câmera** enquanto gravamos. Conferimos isso num teste antes do estudo." | Ponto no lugar do ponto e vírgula. Marcador mantido. |
| §5, 1º item | "…entrega as anotações e a gravação ao responsável **no mesmo dia** e apaga as cópias dela. ⚖️" | "…entrega as anotações e a gravação ao responsável **no mesmo dia** e apaga as cópias que tiver. ⚖️" | "Cópias dela" é ambíguo (dela = da pessoa ou da gravação). |
| §5, 2º item | "Ninguém mais tem acesso… não são vendidos nem compartilhados com outras empresas." | Sem mudança. | Ver dúvida D3. |
| §5, IA, 1º subitem | "suas **anotações**, depois de **tirarmos o seu nome e qualquer informação de saúde ou que identifique você**, e marcadas só com um código (por exemplo, "P03"), podem ser analisadas com a ajuda de **ferramentas de IA, inclusive serviços na internet com servidores fora do Brasil**;" | "as **anotações sobre a sua conversa** podem ser analisadas com a ajuda de **ferramentas de IA, inclusive serviços na internet com servidores fora do Brasil**. Antes disso, **tiramos o seu nome e qualquer informação de saúde ou que identifique você**, e as anotações passam a ter só um código (por exemplo, "P03");" | "Suas anotações" sugere anotações feitas pela pessoa; são as de quem conduz. Frase com intercalação longa dividida em duas, na ordem do que acontece. Mesmo conteúdo. ⚖️ (texto da opção a, D-7 da lista do advogado). |
| §5, IA, 2º subitem | "enquanto o estudo não termina, guardamos à parte uma lista que liga esse código ao seu nome…" | "até a data de descarte da seção 7, guardamos à parte uma lista que liga esse código ao seu nome…" (resto sem mudança) | "Enquanto o estudo não termina" não bate com a §7, em que a lista é apagada junto com as gravações (90 dias depois do relatório). A revisão remete ao prazo que já existe. **Conferir com o `pesquisador-design`.** |
| §5, IA, 3º subitem | — | Sem mudança. | — |
| §5, Transcrição | "…se for feita, é feita **à mão** ou…" | "…se houver transcrição, ela é feita **à mão** ou…" | Evita "feita, é feita". Marcador mantido. |
| §6, 1º item | "…em **pastas criptografadas e separadas** entre si, **sem cópia em nuvem**…" | "…em **pastas criptografadas e separadas** entre si, **sem cópia na internet (nuvem)**…" | "Nuvem" explicado para quem não conhece o termo. |
| §6, tabela, IA das ferramentas, transferência | — | Sem mudança. | Placeholders e texto do(a) advogado(a). |
| §7, 1ª linha | "Apagadas em até **7 dias** depois do fim das inscrições, e **nunca mais de 30 dias** depois da sua resposta" | "Apagadas em até **7 dias** depois do fim das inscrições, e **no máximo 30 dias** depois da sua resposta" | Mesmo motivo da triagem ("nunca mais"). |
| §7, 2ª linha | "…a faixa de idade, o estado, o sistema, se abandonou algum app e o gênero…" | "…a faixa de idade, o estado, o sistema do celular, se parou de usar algum app e o gênero…" | "Parou de usar" é a palavra da própria triagem (pergunta 4); "sistema do celular" igual à §4. |
| §7, demais linhas | — | Sem mudança. | — |
| §8 | — | Sem mudança. | Já está claro; marcadores mantidos. |
| §9, riscos, 2º item | "**Ser reconhecido(a)** por conhecidos que saibam do estudo: ninguém da equipe comenta quem participou…" | "**Alguém que você conhece descobrir que você participou:** ninguém da equipe comenta quem participou…" | Diz o risco como acontece na prática; a forma atual é ambígua ("reconhecido" como?). |
| §9, benefício | "**Benefício para você:** nenhum benefício direto além do [incentivo, se houver]. O que você contar…" | "**Benefício para você:** você não tem benefício direto [além do incentivo, se houver]. O que você contar…" | Com o colchete dentro da frase, a versão sem incentivo fica correta ("você não tem benefício direto."). |
| §9, direitos, item art. 18 | Uma frase longa com sete direitos separados por ponto e vírgula. | "Pela LGPD (art. 18), você pode pedir: ⚖️" seguido de lista: **confirmação** de que temos dados seus · **acesso** a eles · **correção** · **eliminação** · **informação sobre com quem foram compartilhados** · **informação sobre o que acontece se você não der um consentimento** (neste estudo: os itens opcionais não mudam nada na sua participação) · **revogar** (retirar) o consentimento. | Lista é mais fácil de ler; mesmos sete direitos, na mesma ordem. "Revogar" explicado. |
| §9, demais itens | — | Sem mudança. | — |
| §10 | — | Sem mudança. | — |
| §11, introdução e itens 1 a 6 | — | Sem mudança. | Já em linguagem simples; texto de consentimento fica com o(a) advogado(a). |
| §11, linha final | "No início da conversa, o(a) moderador(a) vai confirmar com você, em voz alta, se a gravação está autorizada." | "No início da conversa, quem conduz a conversa vai perguntar, em voz alta, se você ainda autoriza a gravação." | "Moderador(a)" não é explicado no termo; a §1 diz "quem conduz a conversa". A pergunta fica igual à do roteiro (Parte 0, item 7). |

---

## 4. Roteiro, Parte 0 (falas lidas ao participante)

| Item | Atual | Revisado | Motivo |
|---|---|---|---|
| 1 | "Obrigado por participar. Eu sou [nome] e vou conduzir a conversa. [Observador…]" | "Obrigado(a) por participar. Eu sou [nome] e vou conduzir a conversa." [Observador: sem mudança.] Nota ao moderador: diga "obrigado" ou "obrigada" conforme o seu gênero. | Na fala, a concordância é com quem fala, e o moderador ainda não foi definido (U1). |
| 2 e subitem | — | Sem mudança. | — |
| 3, 4, 5 | — | Sem mudança. | Já estão claros e no tom certo. |
| 6 | "Não vou perguntar sobre diagnóstico, tratamento ou remédios. Se você quiser comentar algo assim, tudo bem, mas não é necessário, e isso não vai para nenhum relatório de forma que identifique você." | "Não vou perguntar sobre diagnóstico, tratamento ou remédios. Se você quiser comentar algo assim, tudo bem, mas não precisa. O que você contar sobre isso não vai para nenhum relatório de forma que identifique você." | Frase longa dividida; "isso" ambíguo trocado pelo que se refere. |
| 7 (fala de confirmação) | "No termo você aceitou que a gravação fosse feita. Ainda está de acordo? Vou gravar só o áudio e a tela do celular, não o seu rosto. Você pode me pedir para parar a gravação a qualquer momento." | "No termo, você autorizou a gravação. Vou gravar só o áudio e a tela do celular, não o seu rosto. Você pode me pedir para parar a gravação a qualquer momento. Você ainda autoriza a gravação?" | A pergunta vai para o fim: a pessoa responde depois de saber o que será gravado, e a mesma pergunta é repetida com a gravação ligada (instrução do item 7). Mesmas informações. |
| 8, 9 | — | Sem mudança. | — |

**Fora do escopo:** as instruções e os enunciados da Parte B ficam para quando o `pesquisador-design` fechar o F2-2 (enunciados finais das tarefas); revisar junto.

---

## 5. Resumo

| Arquivo | Trechos revisados | Alterados | Sem mudança |
|---|---|---|---|
| protocolo §5 (convite) | 1 | 1 | 0 |
| triagem (abertura, pergunta 5, mensagens) | 13 | 11 | 2 |
| termo (linhas da tabela da seção 3) | 31 | 18 | 13 |
| roteiro Parte 0 (falas 1 a 9) | 9 | 3 | 6 |
| **Total** | **54** | **33** | **21** |

## 6. Dúvidas para o `pesquisador-design` e o usuário

- **D1 (convite):** o convite diz "cerca de 1 hora", mas a pessoa precisa reservar 75 minutos (termo §3, mensagem de selecionado). Incluir no convite "reserve 75 minutos"? É mudança de conteúdo, por isso não entrou.
- **D2 (triagem, mensagem de selecionado):** a mensagem não diz "você foi selecionado(a)". Se ela aparece no fim do formulário (antes da seleção por ordem de chegada), o texto atual está certo; se é enviada depois, vale acrescentar. Como o formulário mostra cada mensagem?
- **D3 (termo §5):** "não são vendidos nem compartilhados com outras empresas" convive com as ferramentas de terceiros (§6) e com a IA em nuvem (§5). Não mudei, porque é promessa; conferir com o(a) advogado(a) se a frase precisa de "fora as ferramentas da seção 6".
- **D4 (termo):** o termo cita "observador(a)" na §5 sem explicar o papel (a explicação só aparece na fala do roteiro). Acrescentar uma linha na §1 é mudança de conteúdo; fica para o `pesquisador-design`.
- **D5 (termo §2 e §5, IA 2º subitem):** as duas revisões marcadas "Conferir" alinham o texto a regras que já estão em outra seção. Se o `pesquisador-design` entender que mudam o que é prometido, manter o texto atual e levar ao(à) advogado(a).

## Apêndice A · Textos escritos depois do UW-1 (leitura rápida, 2026-11-05)

Mesmas regras do UW-1: só redação, sem mudar conteúdo, prazos ou promessas. Sem Ollama (termo e triagem).

| # | Identificador | Atual (citado) | Revisado | Motivo |
|---|---|---|---|---|
| A1 | triagem §4, "Fim do formulário" | "Agradecemos as suas respostas. Até [data: fim das inscrições], vamos avisar você pelo contato que deixou se vamos chamar você para o estudo. Se não formos chamar, suas respostas e seu contato serão apagados até 7 dias depois do fim das inscrições, e no máximo 30 dias depois da sua resposta." | "Agradecemos as suas respostas. Até [data: fim das inscrições], você recebe uma mensagem no contato que deixou, dizendo se vamos chamar você para o estudo. Se você não for chamado(a), suas respostas e seu contato serão apagados até 7 dias depois do fim das inscrições, e no máximo 30 dias depois da sua resposta." | "Vamos avisar você… se vamos chamar você" repete "vamos" e "você" e se lê com esforço. "Se não formos chamar" fica sem objeto. Prazos iguais. |
| A2 | triagem §4, "Chamado(a)" | "Agradecemos as suas respostas ao formulário de inscrição. Queremos chamar você para o estudo. Responda a esta mensagem para combinarmos um horário. …" | Sem mudança. | Frases curtas, uma ideia por frase. "Formulário de inscrição" e "chamar" seguem os termos da §0. |
| A3 | termo §1, "Quem só observa" | "pode haver também um(a) **observador(a)**, [nome, a preencher pelo usuário], uma pessoa da equipe que só assiste e faz anotações, com câmera e microfone desligados, e não fala durante a conversa. Se houver, avisamos o nome antes da conversa." | "também pode haver um(a) **observador(a)**: [nome, a preencher pelo usuário], uma pessoa da equipe que só assiste e faz anotações. Essa pessoa fica com a câmera e o microfone desligados e não fala durante a conversa. Se houver observador(a), avisamos o nome antes da conversa." | Frase com três intercalações dividida em duas. "Se houver" ganha o sujeito. Marcadores mantidos. |
| A4 | termo §5, 2º item | "**Não vendemos nem repassamos** os seus dados a outras empresas para que elas os usem. Alguns dados passam por serviços que usamos para fazer o estudo, e só para isso: as ferramentas da seção 6 (…) e, no caso das anotações sem o seu nome, as ferramentas de IA descritas abaixo. ⚖️" | "**Não vendemos** os seus dados **nem os repassamos** a outras empresas para uso delas. Alguns dados passam pelos serviços que usamos no estudo, só para fazer o estudo: as ferramentas da seção 6 (…) e, para as anotações sem o seu nome, as ferramentas de IA descritas abaixo. ⚖️" | "Para que elas os usem" fica mais curto como "para uso delas". "E só para isso", que vinha depois dos dois-pontos, vira uma restrição dita direto. **O sentido jurídico continua com o(a) advogado(a)** (termo, pergunta D-12): se a pergunta 12 levar a "compartilhamos com", a frase muda por inteiro. |

**Resumo do apêndice:** 3 alterados (A1, A3, A4) e 1 sem mudança (A2).

## 7. Registro
| Data | Mudança | Autor |
|---|---|---|
| 2026-11-05 | Criação (UW-1): propostas para convite, triagem, termo e roteiro Parte 0; termos únicos para materiais de participante | `ux-writer` |
| 2026-11-05 | Apêndice A: leitura de 4 textos escritos pelo `pesquisador-design` depois do UW-1 (3 alterados, 1 sem mudança) | `ux-writer` |
