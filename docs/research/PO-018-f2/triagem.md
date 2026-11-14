# PO-018 · F2: questionário de triagem

- **Status:** versão F2-1b, ajustada ao [parecer SP-1](../../seguranca/privacidade/PO-018-parecer-termo-f2.md) · **Data:** 2026-11-05 · **Autor:** `pesquisador-design`
- **Base:** relatório PO-001 §3.3 · parecer de privacidade PO-001 §4 (conclusão 4) · parecer SP-1 PO-018 (A-1, A-4, A-5, B-1, B-4, B-6, item 7) · [protocolo](protocolo.md) §4 e §5 · [dados](dados.md) · [termo (rascunho)](termo-consentimento-rascunho.md).
- 📝 **Linguagem:** revisão do `ux-writer` ([UW-1](../../conteudo/pesquisa/PO-018-f2-textos-participante.md)) incorporada na abertura (§1), na pergunta 5 e nas mensagens (§4). A mensagem de fim do formulário e o ajuste da mensagem de quem é chamado(a), escritos depois do UW-1 (dúvida D2), também foram revisados (Apêndice A do UW-1).

> **Regras desta triagem**
> - **[pendente de decisão do usuário] Caminho B (recomendado pelo SP-1):** a triagem **não pergunta nada sobre saúde**, nem a autodeclaração de TDAH. A autodeclaração é um item opcional do **termo** (§11, item 3), guardado só localmente. Quem se inscreve já respondeu a um convite dirigido a quem se identifica com o TDAH (autosseleção). Se o usuário escolher o **caminho A**, ver §7.
> - Nenhuma pergunta pede laudo, tipo de TDAH, medicação, comorbidades, sintomas, nome de profissional ou de serviço de saúde.
> - As respostas ficam **fora deste repositório** e **fora de qualquer modelo de IA** (inclusive o Ollama). Ver [dados.md](dados.md).
> - Aqui fica só o formulário em branco.
> - **Bloqueios antes de abrir a triagem** (parecer SP-1 §18): caminho decidido; responsável, encarregado(a) e e-mail do estudo definidos; ferramenta escolhida pelos requisitos do §6 e escrita na abertura; formulário configurado para encerrar "Menos de 18" sem guardar e conferido; convite com "18+" e pedido de contato privado; prazo de descarte na abertura.

## 1. Texto de abertura (antes das perguntas)

> Agradecemos o seu interesse. São 5 perguntas rápidas e o seu contato (até 2 minutos), para ver se o estudo combina com você. O estudo é **só para pessoas com 18 anos ou mais**.
> **Para que usamos as respostas:** só para escolher quem vai participar e formar um grupo variado. Não perguntamos nada sobre saúde, laudo, tratamento ou remédios.
> **Quem vê:** só [nome do(a) responsável e encarregado(a), a preencher pelo usuário].
> **Onde ficam:** no formulário [nome da ferramenta, a preencher pelo usuário], que guarda os dados em [país, a preencher]. Os recursos automáticos de inteligência artificial (IA) da ferramenta ficam desligados.
> **Até quando:** se você não for selecionado(a), apagamos suas respostas e seu contato até 7 dias depois do fim das inscrições, e **no máximo** 30 dias depois da sua resposta.
> **Seus direitos:** você pode desistir e pedir para apagar suas respostas a qualquer momento, pelo contato abaixo. Você pode pular as perguntas marcadas como opcionais.
> **Responsável pelos seus dados e encarregado(a) de proteção de dados** (quem cuida dos seus dados neste estudo): [nome, a preencher pelo usuário] · **Contato:** [e-mail criado só para o estudo, a preencher pelo usuário].
>
> ☐ Li as informações acima e aceito que minhas respostas sejam usadas para escolher quem vai participar do estudo. *(caixa não pré-marcada; sem ela, o formulário não segue)* ⚖️

**Nota:** a caixa de aceite segue a recomendação do SP-1 (item 1) de usar **consentimento para tudo** num estudo voluntário; a base legal do contato e do perfil (consentimento × legítimo interesse) fica com o(a) advogado(a). Como no caminho B a triagem não colhe dado sensível, ela pode abrir **antes** da revisão jurídica do termo, se os demais bloqueios estiverem resolvidos.

## 2. Perguntas

| # | Pergunta | Opções | Obrigatória? | Uso |
|---|---|---|---|---|
| 1 | Qual é a sua idade? | Menos de 18 · 18 a 29 · 30 a 39 · 40 a 50 · Mais de 50 | Sim | Critério 18+ e cota de idade. Faixa, não idade exata nem data de nascimento. "Menos de 18" **pula para o fim sem enviar** (§3) |
| 2 | Em que estado você mora? | Lista das 27 UFs · Não moro no Brasil | Sim | Critério "mora no Brasil" e variedade regional. Só a UF, nunca a cidade |
| 3 | Qual é o sistema do celular que você usa no dia a dia? | Android · iPhone (iOS) · Outro · Não sei | Sim | Cota de Android |
| 4 | Nos últimos 12 meses, você tentou usar algum app de tarefas ou de listas? Se sim, qual foi o último e você ainda usa? | Não tentei · Sim, ainda uso: [qual] · Sim, mas parei de usar: [qual] | Sim (o nome do app é opcional) | Critério "tentou usar" e cota "abandonou um app" |
| 5 | Qual é o seu gênero? (opcional) | Mulher · Homem · Outro gênero · Prefiro não responder. Sem campo de texto livre (redação do UW-1: "Como você se identifica?" podia ser lido como pergunta sobre o TDAH) | **Não (opcional)** | Só para a cota de mulheres (Q1). Aprovada pelo SP-1 (item 4) |
| — | Como prefere ser contatado(a) para agendar? | E-mail ou telefone (um só) | Sim, para quem quer participar | Agendamento. Fica só na planilha de controle (dados.md) |

**Renumeração em relação ao F2-1:** a antiga pergunta 4 (autodeclaração) saiu (caminho B); a antiga 5 (app) virou 4; a antiga 6 (gênero) virou 5.

## 3. Regras de seleção

| Situação | O que fazer |
|---|---|
| Pergunta 1 = "Menos de 18" | **Encerrar na hora** com a mensagem da §4. Não pedir contato. O formulário deve **pular para o fim sem enviar**; se a ferramenta registrar o envio mesmo assim, **apagar a resposta no mesmo dia**. Conferir esse comportamento ao montar o formulário (B-6). Ninguém abaixo de 18 participa (D-013) |
| Pergunta 1 = "Mais de 50" | Não selecionar (fora da faixa do §3.3). Enviar a mensagem de não selecionado(a) e apagar com os não selecionados |
| Pergunta 2 = "Não moro no Brasil" | Idem |
| Pergunta 4 = "Não tentei" | Idem |
| Demais casos | Elegível. Selecionar por ordem de chegada até preencher as cotas (protocolo §4), com 2 reservas. Enviar a mensagem de chamado(a) aos selecionados; reservas recebem a de não selecionado(a) ao fim do recrutamento, se não forem chamadas |

**Fluxo das mensagens (ajustado depois do UW-1, dúvida D2):** o formulário **não sabe** se a pessoa será escolhida (a seleção é por cota e ordem de chegada, feita pelo guardião). Por isso, ao enviar, **todos com 18 anos ou mais** veem a mesma mensagem de fim do formulário (§4), sem dizer se foram escolhidos. As mensagens de chamado(a) e de não selecionado(a) são **enviadas depois** pelo e-mail do estudo (ou telefone), ao contato informado: a de chamado(a) assim que a cota permitir; a de não selecionado(a) até o fim do recrutamento, **antes** de apagar o contato. Os critérios de exclusão (mais de 50, fora do Brasil, não tentou app) **não** encerram o formulário na hora, para não ensinar a resposta que dá acesso; só "Menos de 18" encerra na hora (D-013).

**Se a idade aparecer antes da triagem** (por mensagem ou e-mail direto): responder com a mensagem de encerramento de menor de 18 e apagar a conversa.

**Se a idade for revelada menor de 18 depois da triagem** (por exemplo, na sessão): encerrar a sessão com educação, não usar nada do que foi dito, apagar a gravação e as notas e registrar só "sessão encerrada: critério de idade" na planilha de controle.

**Se, no termo, a pessoa não marcar a autodeclaração (item 3):** ela participa normalmente e recebe o incentivo; só não entra na contagem de "pessoas que se identificam com o TDAH" nem no número divulgado (protocolo §10).

## 4. Mensagens (📝 revisadas no UW-1; fim do formulário e ajuste da de chamado(a): `pesquisador-design`, D2)

| Mensagem | Onde aparece | Texto |
|---|---|---|
| **Menos de 18** | Na tela, ao escolher "Menos de 18" (o formulário encerra sem enviar) | "Agradecemos o seu interesse. Este estudo é só para pessoas com 18 anos ou mais, por isso não podemos continuar. Suas respostas não foram guardadas." (Só usar se a configuração da §3 funcionar; conferir antes de abrir.) |
| **Fim do formulário** (nova, D2) | Na tela, depois de enviar, para todos com 18 anos ou mais | "Agradecemos as suas respostas. Até [data: fim das inscrições], você recebe uma mensagem no contato que deixou, dizendo se vamos chamar você para o estudo. Se você não for chamado(a), suas respostas e seu contato serão apagados até 7 dias depois do fim das inscrições, e no máximo 30 dias depois da sua resposta." |
| **Chamado(a)** | Enviada depois, pelo e-mail do estudo (ou telefone) | "Agradecemos as suas respostas ao formulário de inscrição. Queremos chamar você para o estudo. Responda a esta mensagem para combinarmos um horário. Pelo menos 2 dias antes da conversa, enviamos o termo de consentimento, para você ler com calma. A conversa dura cerca de 1 hora, mas pedimos que você reserve 75 minutos." |
| **Não selecionado(a)** | Enviada depois, pelo mesmo canal, antes de apagar o contato | "Agradecemos as suas respostas. Desta vez, não vamos poder chamar você para o estudo. Suas respostas e seu contato serão apagados até [data: 7 dias depois do fim das inscrições, no máximo 30 dias depois da resposta]." |

**O que mudou em relação ao UW-1:** a mensagem "Selecionado(a)" dizia "Vamos falar com você por [e-mail/telefone]", que só faz sentido na tela do formulário; como agora é enviada pelo próprio contato, passou a dizer "Queremos chamar você… Responda a esta mensagem". O restante do texto do UW-1 foi mantido. A mensagem de fim do formulário é nova.

## 5. Descarte

- **Não selecionados (inclusive reservas não chamadas):** respostas e contato apagados em até **7 dias depois do fim do recrutamento** (quando a última sessão for marcada), com teto de **30 dias depois da resposta**, mesmo que o recrutamento se arraste. Apagar também da lixeira da ferramenta.
- **Selecionados:** as respostas da triagem viram atributos agregados do perfil (faixa de idade, UF, sistema, "abandonou app": sim/não, gênero se informado) **ligados só ao código P01–P08**. O formulário original é apagado ao fim do recrutamento.
- Detalhes, responsáveis e prazos: [dados.md](dados.md).

## 6. Ferramenta do formulário

**[pendente de decisão do usuário]** Nenhuma ferramenta escolhida aqui. Requisitos mínimos (parecer SP-1, item 6, coluna "Formulário"):

| Requisito | Situação |
|---|---|
| Não exige conta nem login do participante | Obrigatório |
| Não coleta e-mail ou IP do participante automaticamente (ou permite desligar) | Obrigatório |
| Permite apagar uma resposta individual, e o apagamento sai também da lixeira | Obrigatório |
| Recursos de IA (resumo, sugestões, análise automática) desligados e conferidos | Obrigatório |
| Criptografia em trânsito | Obrigatório |
| País de guarda conhecido e política de retenção publicada | Obrigatório |
| Permite que "Menos de 18" pule para o fim **sem enviar** | Obrigatório (B-6) |
| Se for estrangeira: contrato com cláusulas-padrão da ANPD **ou** base do art. 33, VIII ⚖️ | Condicional |

**Alternativa de menor exposição:** triagem por mensagem ou ligação curta, com as respostas anotadas direto na planilha de controle local (sem ferramenta de formulário de terceiros). O e-mail ou o aplicativo de mensagens usado também entra na tabela de ferramentas do termo (§6).

## 7. Caminho A (só se o usuário escolher; não recomendado pelo SP-1)

Se o usuário preferir manter a autodeclaração na triagem:

1. Volta a pergunta "Este estudo é para pessoas que **se identificam** como pessoa com TDAH, com ou sem diagnóstico. Você se identifica assim?" (Sim · Não · Prefiro não responder; opcional), logo depois da pergunta 3.
2. **Antes dela**, uma caixa de aceite **não pré-marcada**. Se a pessoa não marcar, a pergunta não aparece e ela segue como "Prefiro não responder". Conteúdo mínimo (parecer SP-1, §2; redação com o `ux-writer`):
   1. a resposta à próxima pergunta é **informação de saúde** (dado sensível);
   2. serve **só** para escolher participantes e para contar, sem identificar ninguém, quantas pessoas do estudo se identificam com o TDAH;
   3. é **opcional** e não responder **não** elimina ninguém;
   4. **quem** vê (o responsável) e **onde** fica (nome da ferramenta e país);
   5. **até quando** fica (prazos da §5);
   6. pode **desistir** e pedir para apagar a qualquer momento, pelo contato;
   7. nome do **responsável** e **contato**.
3. "Não" fica fora do núcleo da amostra; "Prefiro não responder" é elegível.
4. **Consequências:** a ferramenta de formulário passa a guardar dado de saúde (evitar ferramenta estrangeira); o aceite da triagem também passa pelo(a) advogado(a) **antes** de a triagem abrir; o termo §4 e o item 3 da §11 precisam ser reescritos (o dado já terá sido informado antes do termo).
