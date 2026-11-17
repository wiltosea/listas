# Backlog

> **Versão:** 2026-11-05, repriorizada depois da [PO-001](historias/PO-001-refinamento-produto-tdah.md). **Escopo do MVP 1.0 aprovado pelo usuário em 2026-11-05** (D-028; respostas Q1 a Q18 registradas em D-013 a D-030 em [decisoes.md](decisoes.md)). O que ainda depende do usuário está marcado com ⏳.
>
> **Atualização 2026-11-05 (tarde):** histórias completas de PO-007 a PO-012 e PO-018 escritas (status "pronto para análise"); lacunas apontadas pelo `lider-design` registradas como PO-028, PO-029 e PO-030 (ver "Lacunas de escopo"), com a pergunta P-06 ao usuário.
>
> **Atualização 2026-11-16:** o usuário pediu "uma opção de renomear ou apagar uma lista" (D-035). PO-028 e PO-029 já existiam como ideia (lacunas de escopo); viraram histórias completas, Must da 1.0 (D-PO-05), e são as próximas a entrar em design, em paralelo ao teste em aparelho. Perguntas ao usuário: P-07, P-10, P-11 e P-12 ([decisoes.md](decisoes.md)). P-06 continua aberta só para PO-030, PO-004 e PO-013.
>
> **Atualização 2026-11-16 (tarde):** o usuário respondeu P-07, P-10, P-11 e P-12 (D-036 a D-039). Em P-12 ele escolheu uma **lixeira de listas**, que virou a história própria **PO-031** (Must, G; D-PO-06). PO-029 e PO-031 saem juntas na 1.0. L-1 a L-3 respondidas no mesmo dia (D-040 a D-042): 30 dias, apagar de vez com desfazer, acesso pelo Início.
>
> **Atualização 2026-11-05 (noite):** o usuário decidiu o framework visual (D-031: `StyleSheet` + tokens em TypeScript), os ícones (D-032: `lucide-react-native` com versão fixada, hoje 1.69.0; lixeira `trash`), o limite do nome da lista (D-033: 40 caracteres, contador a partir de 30) e o nome da caixa da variante de teste (D-034: "Caixa de entrada"). PO-002 sai do bloqueio.

Status possíveis: ideia, pronto para análise, em análise, em design, em implementação, aceito, descartado.
Prioridade: MoSCoW (Must / Should / Could / Won't agora), **dentro de cada fase**. Esforço relativo: P, M, G.
O arquivo de cada história em `historias/` é criado quando o item passa para "pronto para análise", já com os critérios de aceite completos. Os critérios-chave abaixo são o mínimo que ela terá.

## Épicos e descoberta

| ID | Título | Prioridade | Esforço | Status | História |
|---|---|---|---|---|---|
| PO-001 | Refinamento do produto: viabilidade comercial e foco em pessoas com TDAH | Must | G | aceito (2026-11-05) | [PO-001](historias/PO-001-refinamento-produto-tdah.md) |
| PO-018 | Pesquisa primária (F2): 6 a 8 sessões com adultos brasileiros com TDAH (D-017); primeira sessão só com o termo revisado (D-029); inclui a variante de teste "Caixa de entrada" (D-034), só no protótipo e só na T2 ⏳ advogado(a) e decisões do protocolo §11 (P-09) | Must | M | pronto para análise (plano do `lider-design` pronto; F2-1 pode começar) | [PO-018](historias/PO-018-pesquisa-primaria-f2.md) |

## Fase 1: MVP 1.0 (Android, grátis, offline e sem conta)

| ID | Título | Prioridade | Esforço | Status | Depende de |
|---|---|---|---|---|---|
| PO-002 | Criação do projeto React Native (Android) com `StyleSheet` + tokens em TypeScript (D-031) e `lucide-react-native` em versão exata (D-032) | Must | M | pronto para análise (framework escolhido em 2026-11-05) | plano técnico do `tech-lead` |
| PO-003 | Núcleo: Início, Dentro da lista e Nova lista, conforme o protótipo e as regras vigentes | Must | G | ideia | PO-002; regras revisadas D-020 a D-026 (protótipo atualizado) |
| PO-007 | Desfazer depois de apagar (D-020, D-021) — [história](historias/PO-007-desfazer-apagar.md) | Must | M | pronto para análise | PO-003 |
| PO-008 | Caminho visível para editar e apagar + dica no primeiro uso (o deslize vira atalho) (D-020) — [história](historias/PO-008-editar-apagar-visivel.md) | Must | M | pronto para análise | PO-003, PO-007 |
| PO-030 | Primeiro uso: Início sem nenhuma lista ⏳ P-06 (entra no MVP?). Parte do texto neutro do Início vazio do MVP-2 e pode revê-lo (D-PO-07) | Must (recomendado) | P | ideia | PO-003; plano de design próprio (MVP-2) |
| PO-028 | Editar a lista: nome, cor e ícone, de dentro da lista (D-035, D-036, D-038) — [história](historias/PO-028-editar-lista.md) | Must | M | pronto para análise (2026-11-16) | PO-003 (feito); plano de design MVP-2 |
| PO-029 | Apagar uma lista: vai para a lixeira, com aviso "Desfazer" (D-035, D-036, D-037, D-039) — [história](historias/PO-029-apagar-lista.md) | Must | M | pronto para análise (revista em 2026-11-16) | PO-007 (feito), PO-031 (sai junto); plano de design MVP-2 |
| PO-031 | Lixeira de listas: restaurar, apagar de vez, prazo (D-039 a D-042, D-PO-06) — [história](historias/PO-031-lixeira-de-listas.md) | Must | G | pronto para análise (2026-11-16) | PO-029; plano de design MVP-2 |
| PO-004 | Tela "Sobre": aviso da licença Lucide (ISC + trecho MIT do Feather, D-032), aviso "não é dispositivo médico" e link da política de privacidade | Must | P | ideia (precisa de plano de design próprio: MVP-2) | PO-003 |
| PO-015 | Política de privacidade e ficha das lojas conforme o checklist do parecer §5.4 | Must | M | ideia | D-015, D-016; PO-016 |
| PO-016 | Nome e marca do app (D-030) ⏳ escolha do nome | Must | P | ideia | D-016 |
| PO-017 | Revisão jurídica (externa, D-029): termo da F2 antes da F2; textos de lançamento antes do lançamento ⏳ contratação | Must | P | ideia | termo: plano da F2; textos: PO-015 |
| PO-005 | Build e publicação na Google Play (teste interno → produção) | Must | M | ideia | todos os Must acima + segurança e pentest |
| PO-009 | Pendentes de cada lista no Início, no lugar de "X de Y" (D-024) — [história](historias/PO-009-pendentes-no-inicio.md) | Should | P | pronto para análise | PO-003 |
| PO-010 | Retorno ao concluir e seção "Concluídos" recolhível, com contagem (D-025) — [história](historias/PO-010-concluir-e-concluidos.md) | Should | P | pronto para análise | PO-003 |
| PO-012 | Limpar concluídos e recomeçar lista, com desfazer (D-021) — [história](historias/PO-012-limpar-concluidos-recomecar.md) | Should | M | pronto para análise | PO-007, PO-010 |
| PO-013 | Exportar minhas listas (texto, pelo "compartilhar" do sistema). "Exportar esta lista" fica em "Editar lista", acima da divisória de "Apagar lista" (D-PO-07) | Should | M | ideia (precisa de plano de design próprio: MVP-2) | PO-003 |
| PO-011 | Cor e ícone padrão variados na criação (D-026) — [história](historias/PO-011-cor-icone-padrao-variados.md) | Could | P | pronto para análise | PO-003 |
| PO-014 | Modo escuro (acompanha o tema do sistema) | Could | M | ideia | PO-003; tokens do `design-ops` |

## Fase 2: depois da F2 (só com o resultado da pesquisa primária)

| ID | Título | Prioridade | Esforço | Status | Condição |
|---|---|---|---|---|---|
| PO-020 | Compartilhar texto de outro app para uma lista | Should | M | ideia | Logo depois da F2 (D-027); entrevista da F2, perguntas 1 e 3 |
| PO-019 | Caixa de entrada só de escrita dentro do modo foco (exceção a D-003) | Could | M | ideia | Hipótese testada no protótipo e na T2 da F2 (D-023); só entra se a T2 mostrar perda ou desvio da ideia **e** o usuário confirmar a mudança de D-003 |
| PO-021 | Lembretes opcionais por item (desligados por padrão) | Could | G | ideia | Depois do compartilhar (D-027); F2 (pergunta Q4 da pesquisa, §3.1). Parecer do `seguranca-privacidade` se tocar em medicação |

## Fase 3: depois do lançamento

| ID | Título | Prioridade | Esforço | Status | Condição |
|---|---|---|---|---|---|
| PO-006 | Versão iOS (build pelo usuário no Mac) | Should | M | ideia | Android estável (taxa de falhas < 1,09%) |
| PO-022 | Extras pagos por compra única (temas e ícones extras, widgets ou lembretes avançados) (D-022) | Could | G | ideia | **Portão:** retenção D30 ≥ 4,5% (mediana); preço definido pela F2 |
| PO-023 | Widget de lista na tela inicial | Could | G | ideia | Depois do lançamento (D-027); no iOS, depende do Mac (WidgetKit) |
| PO-024 | Subitens: quebrar uma tarefa em passos (manual, opcional, um nível) | Could | G | ideia | Depois de PO-007, PO-008 e PO-010 |

## Won't agora (fora até nova decisão)

| ID | Título | Por que não agora |
|---|---|---|
| PO-025 | Analytics opt-in sem ID | Fora pelo princípio de dados (D-015); só volta com nova decisão do usuário e novo parecer do `seguranca-privacidade`. |
| PO-026 | Conta, sincronização e backup em nuvem | Fere o princípio de dados (D-015), reabre o parecer (cenário E) e exige servidor. |
| PO-027 | Versão em inglês | Avaliada depois do lançamento (D-014); reabre o parecer fora do Brasil. |
| — | IA, anúncios, *streaks*, gamificação, conteúdo ou autoteste sobre TDAH, registro de medicação ou sintomas | Contrariam os princípios da [visão](visao.md) (seções 9 e 10) e o parecer de privacidade. |

## Lacunas de escopo (apontadas pelo `lider-design` em 2026-11-05)

O plano de design [PO-007-012](../design/planos/PO-007-012-mvp-regras-revisadas.md), §6, mostrou três buracos: o protótipo e o backlog **não têm** como renomear, mudar cor e ícone ou apagar uma lista, e o **primeiro uso com zero listas** não tem história. Além disso, PO-004 e PO-013 têm interface e ficaram fora daquele plano.

**Efeito nas histórias atuais (já resolvido nelas, sem esperar a decisão):**
- PO-011: "em uso" = cor ou ícone de alguma lista que existe no aparelho no momento da criação. Se PO-029 entrar, a cor e o ícone de uma lista apagada voltam a ficar livres.
- PO-007: o desfazer cobre só itens. Apagar lista não existe hoje; se entrar, o desfazer dela precisa de decisão do usuário (P-07), porque D-021 lista as ações cobertas.

**PO-030 – Primeiro uso: Início sem nenhuma lista.** Como pessoa que acabou de instalar, quero entender em segundos o que fazer, para criar a primeira lista sem tutorial.
- O app instalado começa com **zero listas** e **nenhum dado de exemplo** (o protótipo tem listas de demonstração só para testes).
- O Início vazio diz, em uma frase neutra, o que fazer, e "Nova lista" está visível sem rolagem; sem tutorial, carrossel nem cadastro.
- Lido pelo leitor de tela; criar a primeira lista leva direto a ela (D-009).

**PO-028 – Editar a lista (nome, cor e ícone).** Como pessoa que errou o nome ou quer reorganizar, quero mudar o nome, a cor e o ícone de uma lista, para não ter de recriá-la.
- Mesmo conjunto de 5 cores e 10 ícones da criação; nome vazio mantém o nome atual; salva na hora (D-004).
- O caminho fica dentro da lista ou no Início, conforme a UX, **sem** levar a outra lista (D-003).

**PO-029 – Apagar uma lista, com desfazer.** Como pessoa que terminou uma viagem ou um projeto, quero apagar a lista inteira, para manter o Início com o que importa.
- Apaga a lista e todos os itens dela; sem diálogo de confirmação; aviso com "Desfazer" (regra da PO-007) que devolve a lista com nome, cor, ícone, itens, estados e ordem. ⏳ P-07: estender D-021 a "apagar lista".
- Depois do desfazer expirar, os dados saem do aparelho (é também o jeito de a pessoa apagar os próprios dados sem desinstalar).

**PO-004 (Sobre) e PO-013 (Exportar):** continuam no MVP como estão (Must e Should), mas **precisam de plano de design próprio**. Onde ficam o acesso ao "Sobre" e ao "Exportar todas" no Início e o "Exportar esta lista" dentro da lista (sem quebrar D-003) é decisão de UX.

**Priorização (mesmo método MoSCoW e critérios do raciocínio abaixo):**

| Item | Valor | Esforço | Risco que reduz | Classe proposta |
|---|---|---|---|---|
| PO-030 Primeiro uso | Alto: é a primeira tela de **todo** usuário; hoje o app real abriria vazio e sem orientação | P | abandono no primeiro minuto | **Must** |
| PO-029 Apagar lista | Alto: sem ela as listas só se acumulam (cobrança, visão §9) e não há como apagar os próprios dados sem desinstalar | M | abandono; avaliação ruim na loja | **Must** |
| PO-028 Editar lista | Médio a alto: erro de digitação no nome fica para sempre; com PO-011, a pessoa aceita o padrão e não consegue mudar depois | M | frustração; recriar lista | **Must** (pode cair para Should se o prazo apertar; ficaria para a 1.1) |

**Atualização 2026-11-16:** PO-028 e PO-029 saíram desta pendência: o usuário pediu as duas (D-035) e elas viraram Must da 1.0 (D-PO-05). Ordem dentro da fase 1: (1) teste do MVP em aparelho e correções, que valida o núcleo sobre o qual as duas são construídas; (2) PO-029 e PO-028, com design já em paralelo ao item 1; (3) os demais itens de lançamento. PO-029 vem antes de PO-028 se for preciso escolher, porque sem ela não há como tirar uma lista nem apagar os próprios dados; PO-028 tem alternativa ruim, mas existente (recriar a lista). **Revisão 2026-11-16 (D-039, D-PO-06):** a lixeira (PO-031, G) entrou junto com a PO-029; o par PO-029 + PO-031 é o maior item da fase. Na implementação, a PO-028 (menor e sem pendências) pode vir primeiro; o par vem em seguida, e a 1.0 não sai com a PO-029 sem a PO-031.

**Recomendação (⏳ P-06, decisão do usuário):** os três **entram no MVP 1.0**, junto com PO-004 e PO-013, num **segundo plano de design ("MVP-2")** que começa depois da conferência da UX-A/UX-B do plano atual, para não atrasá-lo. Motivo: são pequenos, não mudam regras (exceto P-07) e um app de listas que não deixa apagar nem renomear uma lista recebe avaliação ruim logo no lançamento.

## Histórias novas (resumo e critérios-chave)

> PO-007 a PO-012 e PO-018 já têm história completa em `historias/` (links na tabela). Os resumos abaixo ficam como referência rápida.

**PO-007 – Desfazer depois de apagar.** Como pessoa que apaga por impulso, quero desfazer a exclusão logo depois, para não perder o que escrevi.
- Depois de apagar, aparece um aviso que não bloqueia a tela, com "Desfazer". Ele dura o bastante para a pessoa reagir (o tempo é definido pelo `analista-ux`) e é anunciado pelo leitor de tela.
- "Desfazer" devolve o item ao mesmo lugar, com o mesmo texto e o mesmo estado, e isso fica salvo na hora.
- Se a pessoa sair da lista (ou fechar o app) com o aviso aberto, a exclusão vale e o aviso some; nada fica em estado intermediário depois de reabrir o app.
- Nunca aparece diálogo de confirmação ao apagar.
- Funciona igual no Android e no iOS, sem "agitar para desfazer".

**PO-008 – Caminho visível para editar e apagar.** Como pessoa que não descobre gestos escondidos, quero editar e apagar por um caminho que eu veja, para não depender de adivinhar o deslize.
- Tocar no texto de um item abre a edição no próprio lugar; "Apagar" fica acessível a partir dela.
- Os deslizes continuam funcionando como atalho (D-006).
- No primeiro uso, uma dica perto do primeiro item explica o deslize; pode ser dispensada e não volta. O texto fixo do rodapé sai.
- O botão voltar do Android durante a edição tem um comportamento definido e testado (salvar ou cancelar; decisão do `analista-ux`).

**PO-009 – Pendentes no Início.** Como pessoa que esquece o que deixou de fora, quero ver quanto falta em cada lista sem entrar nela, para lembrar das outras listas sem quebrar o modo foco.
- Cada cartão do Início mostra quantos itens estão pendentes, em tom neutro: sem vermelho e sem "atrasado".
- Uma lista sem pendentes tem um texto próprio, sem cobrança (definido pelo `ux-writer`).

**PO-010 – Retorno ao concluir e Concluídos recolhível.** Como pessoa que precisa de retorno imediato, quero perceber que concluí e poder esconder os concluídos, para ter sensação de progresso sem poluir a tela.
- Ao concluir, a marcação aparece antes de o item mudar de lugar; a transição é curta, respeita "reduzir movimento" e é anunciada ao leitor de tela.
- A seção mostra a contagem no título, pode ser recolhida, e o app lembra o estado por lista.
- O contraste do texto concluído fica acima do AA, com folga (observação do `analista-ux`).

**PO-011 – Cor e ícone padrão variados.** Como pessoa que não quer decidir na hora de criar, quero que cada lista nova já venha com uma cor e um ícone diferentes, para reconhecer as listas sem ter de escolher.
- Na criação, a cor e o ícone pré-selecionados são os próximos ainda não usados; quando todos já estiverem em uso, o ciclo recomeça.
- Só o nome é obrigatório.

**PO-012 – Limpar concluídos e recomeçar lista.** Como pessoa com listas recorrentes (mercado), quero limpar os concluídos ou desmarcar tudo de uma vez, para recomeçar sem culpa e sem apagar item por item.
- "Limpar concluídos" e "Desmarcar todos" (funcionalidade "Recomeçar lista") ficam dentro da lista, têm desfazer (PO-007) e usam linguagem neutra.

**PO-013 – Exportar minhas listas.** Como pessoa que guarda tudo só no celular, quero exportar minhas listas em texto, para ter uma cópia e não depender do app.
- Exporta uma lista ou todas, em texto simples, pelo "compartilhar" do sistema. Nenhum dado é enviado a servidor do app.

**PO-014 – Modo escuro.** Como pessoa sensível a estímulos visuais, quero que o app siga o tema escuro do sistema, para reduzir o brilho e o cansaço.
- Segue o tema do sistema; todas as cores das listas mantêm contraste AA nos dois temas.

**PO-015 – Política de privacidade e ficha das lojas.** Como dono do produto, quero publicar com textos coerentes com o parecer, para não ser barrado nas lojas nem fazer alegação de saúde.
- Todos os itens do checklist do parecer §5.4 marcados; frases somente da lista de permitidas (parecer §5.2); aviso do parecer §5.3 na descrição longa.

**PO-016 – Nome e marca.** Como dono do produto, quero um nome distintivo e sem "TDAH", para ser encontrado sem expor quem usa.
- De 3 a 5 opções, cada uma com busca no INPI e nas lojas; a escolha é do usuário.

**PO-017 – Revisão jurídica.** Como dono do produto, quero que um(a) advogado(a) revise os textos de lançamento, para reduzir o risco legal.
- Revisão registrada do termo de consentimento da F2 (antes da primeira sessão) e dos textos da loja, do aviso e da política de privacidade (antes do lançamento).

**PO-018 – Pesquisa primária (F2).** Como dono do produto, quero ouvir de 6 a 8 adultos brasileiros com TDAH usando o protótipo, para validar as regras, o preço e o posicionamento com dados reais.
- Plano conforme a pesquisa §3, com os cuidados do §3.5; termo revisado (PO-017) antes da primeira sessão; síntese anonimizada em `docs/research/`.

PO-019 a PO-027: o resumo está nas tabelas acima. As histórias completas serão escritas quando chegar a fase de cada item.

## Raciocínio de priorização

**Método:** MoSCoW, com quatro critérios explícitos: **valor** (força da evidência + impacto de UX, segundo a pesquisa §4.2 e a UX §7), **esforço**, **risco** (legal, de perda de dados, de abandono) e **alinhamento** com a visão (princípios da seção 9).

| Item | Valor | Esforço | Risco que reduz | Classe |
|---|---|---|---|---|
| PO-007 Desfazer | Alto: única via de perda de dados; B5 nº 1 | M | perda de dados (princípio 3) | Must |
| PO-008 Caminho visível | Alto: D-006 contrariada; impacto de UX alto | M | gesto escondido (princípio 4) | Must |
| PO-004 / PO-015 / PO-016 / PO-017 | Obrigatório para publicar | P a M | legal e de loja (RC-01 a RC-03, RC-07) | Must |
| PO-009 Pendentes | Médio: "fora da vista" (B3); custo baixo | P | abandono | Should |
| PO-010 Concluídos | Médio: retorno imediato (recompensa adiada, B1) | P | toque acidental | Should |
| PO-012 Limpar/recomeçar | Médio: ciclo culpa → evitação | M | abandono | Should (depois de PO-007) |
| PO-013 Exportar | Médio: dá substância ao diferencial 1; perda do aparelho | M | perda de dados | Should |
| PO-011 Padrão variado | Baixo | P | — | Could |
| PO-014 Modo escuro | Baixo a médio: sem evidência para TDAH, mas é expectativa de mercado | M | — | Could |
| PO-019 a PO-021 | Médio, mas formato sem evidência | M a G | perda da ideia, ruído | Fase 2: dependem da F2 |
| PO-022 | Receita | G | teto de receita | Fase 3: atrás do portão de retenção |

**Por que esta ordem:**
- **O núcleo antes de qualquer extra.** A retenção é o gargalo do mercado (D30 de 4–5%); um núcleo que "nunca perde nada" e "não cobra" é a base dos diferenciais.
- **Desfazer e caminho visível são Must,** e não Should, porque corrigem a única regra contrariada pela pesquisa e o único risco de perda de dados.
- **Lembretes, widget e caixa de entrada esperam a F2:** têm valor plausível, mas o formato não tem evidência e o custo é médio a alto. Fazer antes seria apostar.
- **A monetização vem por último:** sem retenção, uma conversão de cerca de 2% não sustenta nada (pesquisa §4.3.1).
- **PO-005 subiu de Should para Must:** o lançamento no Android é o objetivo da fase 1.
