# Glossário

Termos oficiais dos textos do app. **Um nome por coisa:** use sempre o termo oficial e nunca um sinônimo da coluna "Não usar". Um termo novo só entra na tela depois de entrar aqui.

- **Dono:** `ux-writer` · **Criado em:** 2026-11-05 (W-1 do [plano PO-007-012](../design/planos/PO-007-012-mvp-regras-revisadas.md))
- **Textos completos, com chaves e limites:** [PO-007-012-textos-mvp.md](PO-007-012-textos-mvp.md) (MVP) · [PO-028-031-textos-mvp2.md](PO-028-031-textos-mvp2.md) (MVP-2: editar, apagar lista e lixeira)

## 1. Coisas (substantivos)

| Termo oficial | O que é | Onde aparece | Não usar |
|---|---|---|---|
| **lista** | Conjunto de itens com nome, cor e ícone. | "Minhas listas", "Nova lista", "Sair da lista" | tarefa, projeto, quadro, pasta, categoria |
| **item** | Uma linha da lista. Plural: **itens**. | "Novo item", "Adicionar item", "Sem itens", avisos | tarefa, afazer, to-do, entrada, nota, registro |
| **pendente** | Item ainda não concluído. Usado como adjetivo e na contagem ("3 pendentes"). | Cartão do Início, cabeçalho da lista, corpo da lista | "falta(m)", "a fazer", "aberto", "em aberto", "restante(s)", "atrasado" |
| **concluído** / **Concluídos** | Item marcado. "Concluídos" (com maiúscula) é o nome da seção. | Seção "Concluídos (n)", "Tudo concluído", anúncios | feito, completo, finalizado, terminado, riscado, marcado (na tela) |
| **Início** | Tela com todas as listas. Título visível: "Minhas listas". | Título continua "Minhas listas"; a palavra "Início" aparece só como **destino** ("Voltar ao Início", anúncio "De volta ao Início: …") | home, painel, menu, tela inicial, "Minhas listas" como destino de botão |
| **lixeira** | Lugar onde as listas apagadas ficam por 30 dias antes de serem apagadas de vez (D-039, D-040). Só listas, nunca itens soltos. Não é uma lista. | Acesso "Lixeira" no Início, título "Lixeira", aviso "Lista na lixeira: …" | lixo, reciclagem, apagadas recentemente, arquivo, arquivadas, "lista de apagadas" |
| **prazo** (só documentação) | Os 30 dias na lixeira. Na tela, sempre como **data fixa**: "até 16 de dez.", "até hoje"; no leitor de tela, "fica até 16 de dezembro". | Linha geral da lixeira, cartão | expira, vence, restam, faltam N dias, em N dias, última chance, será apagada em, horas |
| **aviso** | Faixa curta embaixo da tela, com "Desfazer". | Documentação; o leitor de tela recebe "Fechar aviso" | notificação, alerta, snackbar, toast (na tela) |
| **dica** | Cartão de primeiro uso com "Entendi". | Documentação e anúncio "Dica: …" | tutorial, ajuda, tour |
| **prévia** | Cartão de exemplo na Nova lista. | "Prévia" | visualização, preview, amostra |
| **cor** / **ícone** | Identidade visual da lista. | Rótulos "Cor" e "Ícone" | tema, símbolo, emblema, avatar |
| **itens** (quantidade total) | Só no cartão da lixeira: todos os itens da lista, pendentes e concluídos ("Sem itens", "1 item", "{n} itens"). No resto do app vale a contagem da §3. | Cartão da lixeira | "0 itens", "{n} pendentes" na lixeira |
| **modo foco** | Nome do selo dentro da lista (D-003). | Selo "Modo foco" | modo concentração, modo TDAH, modo produtivo |

## 2. Ações (verbos)

| Termo oficial | O que faz | Forma na tela | Não usar |
|---|---|---|---|
| **adicionar** | Cria um item. | "Adicionar item" (botão "+") | criar item, inserir, incluir |
| **criar** | Cria uma lista. | "Criar e abrir lista" | adicionar lista, gerar |
| **concluir** | Marca um item como concluído. | Anúncio "Item concluído: …"; rótulo "Concluir {item}" no protótipo | finalizar, completar, riscar, fechar |
| **desmarcar** | Volta um item concluído para pendente. | "Item desmarcado: …"; "Desmarcar todos"; rótulo "Desmarcar {item}" no protótipo | reabrir, reativar, restaurar, desconcluir |
| **editar** | Item: muda o texto no próprio lugar. Lista: muda nome, cor e ícone na tela "Editar lista". | "Editar" (item); campo "Editar item"; "Editar lista" (botão, ação e título) | alterar, modificar, renomear, configurar, ajustes, "Editar" sozinho no cabeçalho da lista |
| **apagar** | Item: tira da lista (com desfazer; não vai para a lixeira). Lista: manda para a **lixeira** (com desfazer). | "Apagar", "Item apagado: …", "itens apagados"; "Apagar lista" | excluir, deletar, remover, descartar, jogar fora, mover para a lixeira (no botão) |
| **apagar de vez** | Tira uma lista da lixeira sem volta depois do aviso (D-041). **Só se a exclusão for física** (W-3 §9). | "Apagar de vez", "Lista apagada de vez: …", "{n} listas apagadas de vez" | excluir, apagar permanentemente, excluir definitivamente, destruir, "apagar para sempre" |
| **esvaziar** | Só em **"Esvaziar lixeira"**: apaga de vez todas as listas da lixeira (com desfazer). | "Esvaziar lixeira" | limpar lixeira, apagar tudo, esvaziar (sozinho) |
| **restaurar** | Devolve uma lista da lixeira ao Início, na posição original. Não abre a lista. | "Restaurar", anúncio "De volta ao Início: …" | recuperar, desfazer (é do aviso), devolver, reabrir, "tirar da lixeira" |
| **desfazer** | Volta a última ação destrutiva enquanto o aviso estiver visível. Na lixeira, devolve **tudo** o que foi apagado de vez desde que o aviso apareceu (acúmulo). | "Desfazer" | cancelar, voltar, reverter, restaurar (é da lixeira) |
| **limpar** | Só no rótulo **"Limpar concluídos"**: apaga todos os concluídos da lista aberta. O aviso usa "apagados", para deixar o efeito explícito. | "Limpar concluídos" | "Limpar lista", "Limpar tudo" (sugerem apagar os pendentes) |
| **desmarcar todos** | Volta todos os concluídos da lista aberta para pendentes. **Nada é apagado.** | "Desmarcar todos" | "Recomeçar lista" na tela (ver abaixo), "Resetar", "Zerar", "Reiniciar" |
| **recomeçar** | **Só nome interno** da funcionalidade da PO-012 ("recomeçar lista"). **Não aparece na tela.** | — | Na tela, usar "Desmarcar todos" |
| **sair da lista** | Volta ao Início (única saída do modo foco). | "Sair da lista" | voltar, fechar lista, sair (sozinho) |
| **voltar** | Só nas saídas de telas-filhas, **sempre com o destino**: "Voltar à lista" (Editar lista → a mesma lista) e "Voltar ao Início" (Lixeira → Início). | "Voltar à lista", "Voltar ao Início" | "Voltar" sozinho, "Pronto", "Concluir", "Salvar", "Cancelar", "Sair da lista" fora da lista |
| **entendi** | Dispensa a dica. | "Entendi" | OK, fechar, pular |

**Por que "Desmarcar todos" e não "Recomeçar lista" (W-1, 2026-11-05):** "recomeçar" lido rápido sugere "começar do zero", ou seja, lista em branco. Quem tem medo de perder os itens evita o botão, e quem quer apagar toca nele e se surpreende. "Desmarcar todos" diz exatamente o que acontece, usa o mesmo verbo de desmarcar um item, combina com o aviso ("3 itens desmarcados") e fica dentro da seção "Concluídos", onde "todos" se refere aos concluídos. Mesmo comprimento (15 caracteres). A ideia de "recomeçar sem culpa" continua na história e no tom; só sai do rótulo.

## 3. Estados da contagem (conjunto único)

Os mesmos textos no **cartão do Início**, na **prévia da Nova lista** e no **cabeçalho da lista**.

| Estado | Texto | Não usar |
|---|---|---|
| 1 pendente | **1 pendente** | "1 item pendente", "falta 1", "só 1" |
| 2 ou mais | **{n} pendentes** (número completo, sem "99+") | "0 pendentes", "X de Y", porcentagem, "ainda faltam" |
| Itens existem, todos concluídos | **Tudo concluído** | "0 pendentes", "Nada pendente" na linha de contagem (também descreve a lista sem itens; só no corpo da lista, abaixo de "Tudo concluído"), "Parabéns", "Tudo feito!", emoji |
| Lista sem itens | **Sem itens** | "Vazia", "Lista vazia" (no cartão), "0 itens", "Adicione algo" |

## 4. Termos proibidos em qualquer texto

- **Cobrança e culpa (visão §9, princípios 5 e 10):** "atrasado", "ainda" ligado a pendência ("ainda faltam 3"), "só faltam", "você esqueceu", "você não abriu hoje", sequências ou "streak", vermelho para pendentes.
- **Comemoração:** "Parabéns", "Mandou bem", "Você arrasou", "Incrível", ponto de exclamação, emoji.
- **Saúde e tratamento ([parecer de privacidade PO-001 §5.2](../seguranca/privacidade/PO-001-parecer-posicionamento-tdah.md)):** "TDAH" dentro do app, "trata", "controla", "melhora", "sintomas", "função executiva", "terapia", "tratamento", "foco" no sentido de atenção ou desempenho (o selo "Modo foco" é nome de regra do app e não promete nada).
- **Infantil ou estigmatizante:** "superpoder", "cérebro", "bagunçado", "preguiça".
- **Inexistentes no produto:** "Salvar" (tudo salva na hora), "salvo" ou "alterações salvas", "Pronto" e "Cancelar" em "Editar lista", "Cancelar" na edição de item (não existe), "Tem certeza?" (sem confirmação).
- **Lixeira e prazo:** "excluir", "permanentemente", "definitivamente", "expira", "vence", "restam", "faltam", "última chance", "não perca", contagem de dias ou horas, "com sucesso".

## 5. Convenções de escrita

- **Números em algarismos** ("3 pendentes", "1 item"), sem teto.
- **Nome do item no texto:** depois de dois-pontos, sem aspas ("Item apagado: Leite"). Evita erro de concordância com o nome do item ("Cebola apagado") e deixa a parte cortada com "…" no fim.
- **Maiúscula** só na primeira palavra e em nomes de seção ou de botão citados ("Concluídos", "Desfazer", "Editar").
- **Botões:** verbo no infinitivo ou imperativo curto, sem ponto final.
- **Mensagens:** frase curta com ponto final; uma ideia por frase.

## 6. Termos só da variante de teste (D-023)

⚠️ **Só protótipo de teste (T2b da F2).** Estes termos **não** aparecem no MVP nem no app. Textos completos em [pesquisa/PO-018-variante-caixa-de-entrada-textos.md](pesquisa/PO-018-variante-caixa-de-entrada-textos.md).

| Termo | O que é | Onde aparece | Não usar |
|---|---|---|---|
| **caixa de entrada** (final, decisão do usuário em 2026-11-05) | Lugar onde fica o que foi anotado de dentro de uma lista, para distribuir depois no Início. Não é uma lista. | Botão no cabeçalho da lista, título do bloco no Início, aviso | "lista" (para a caixa), inbox, caixa (sozinho na tela), pasta |
| **anotação** / **anotações** | O que vai para a caixa. Ao ser movida, vira um **item** da lista de destino. | Faixa, aviso, título do bloco, folha | item, nota, tarefa, ideia, pendente (para a anotação) |
| **guardar** | Mandar a anotação para a caixa. | "Guardar anotação" (rótulo do botão), "Anotação guardada" (anúncio) | salvar (proibido: tudo salva na hora), enviar, adicionar (é do item) |
| **mover** | Tirar a anotação da caixa e pôr no fim dos pendentes de uma lista. | "Mover para…", ação "Mover", "Anotação movida para {nome}" | enviar, transferir, distribuir (na tela; "distribuir" só na documentação) |
| **faixa de anotação** | Barra que substitui a do novo item enquanto se anota. | Só documentação | — |

## 7. Registro
| Data | Mudança | Origem |
|---|---|---|
| 2026-11-05 | Criação: termos atuais do protótipo + pendente, concluído, apagar, desfazer, desmarcar todos, recomeçar (interno), limpar, lista, item; conjunto único da contagem. "Reabrir" (rótulo do protótipo) passa a "Desmarcar"; "Vazia" passa a "Sem itens". | W-1, plano PO-007-012 §9.1 |
| 2026-11-05 | §6: termos só da variante de teste (caixa de entrada provisório, anotação, guardar, mover, faixa de anotação). "Desmarcar todos" e o rótulo do item só com o texto aprovados na etapa 4 (sem mudança no glossário). | W-2 e registro do W-1, plano PO-007-012 §10.6 |
| 2026-11-05 | §6: "caixa de entrada" passa de provisório a final (decisão do usuário). Q-A: nenhum termo novo (o contador usa "caracteres" só no leitor de tela). | Decisões do usuário |
| 2026-11-16 | Novos: lixeira, prazo (data fixa), itens (quantidade total), apagar de vez, esvaziar, restaurar, voltar (com destino). Ampliados: editar (lista), apagar (lista vai para a lixeira), desfazer (acúmulo na lixeira), Início (aparece como destino). Proibidos novos da lixeira e do prazo (§4). | W-3, plano MVP-2 §9.5 |
