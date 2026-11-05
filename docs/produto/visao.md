# Visão do produto (estado atual, pré-refinamento)

> **Status:** versão 0, de 2026-11-04. Descreve a ideia **como ela está hoje** (CLAUDE.md + protótipo).
> A visão refinada (viabilidade comercial e foco em TDAH) virá **depois** da pesquisa da [PO-001](historias/PO-001-refinamento-produto-tdah.md).
> Legenda: **[Fato]** = decidido pelo usuário ou existente no protótipo; **[Hipótese]** = suposição ainda não validada; **[Em aberto]** = sem resposta.

## O que é hoje
**[Fato]** App móvel (Android primeiro, depois iPhone) de listas no estilo to-do, com **várias listas independentes**, cada uma com nome, cor e ícone. Ao entrar numa lista, só ela fica acessível (modo foco). Tudo é salvo na hora, no aparelho. Textos em pt-BR.

**[Fato]** Protótipo com três telas: Início ("Minhas listas"), Dentro da lista (itens pendentes + seção "Concluídos", campo "Digite e aperte Enter…") e Nova lista (nome, 5 cores, 10 ícones, prévia, "Criar e abrir lista").

## Público
- **[Fato]** O usuário (dono do produto) pediu que o app **funcione melhor para quem tem TDAH**.
- **[Hipótese]** Público primário: adultos brasileiros com TDAH (diagnosticado ou autoidentificado) que abandonam apps de tarefas complexos.
- **[Hipótese]** Público secundário: qualquer pessoa que quer listas simples, rápidas e sem distração (compras, viagem, estudos).
- **[Em aberto]** Faixa etária, se inclui adolescentes, se o mercado é só Brasil ou também outros países.

## Problema
- **[Hipótese]** Apps de tarefas comuns têm configuração demais, telas cheias e muitas formas de se distrair; pessoas com TDAH começam a usar e abandonam.
- **[Hipótese]** Registrar uma ideia precisa ser instantâneo, senão ela se perde (memória de trabalho).
- **[Hipótese]** Ver tudo de uma vez gera sobrecarga e paralisia; ver uma coisa só ajuda a começar.

## Proposta de valor (atual, a validar)
**[Hipótese]** "Uma lista de cada vez, sem distração, sem perder nada": entrar numa lista, anotar rápido, marcar como feito, sair.

## Objetivos e métricas de sucesso
**[Em aberto]** Ainda não definidos. Serão propostos com o `pesquisador-design` após a PO-001. Candidatos (hipóteses):
- Retenção D1 / D7 / D30 (o abandono é o problema central de apps de tarefa para TDAH).
- Tempo entre abrir o app e adicionar o primeiro item.
- Itens concluídos por usuário ativo por semana.
- Conversão para pago (se houver modelo pago).

## Modelo de negócio
**[Em aberto]** Não definido. Opções a pesquisar: gratuito, pago único, freemium, assinatura. Ver PO-001.

## O que o produto **não** é (hoje)
- **[Fato]** Não é um app com navegação entre listas sem passar pelo Início (sem abas, menu lateral ou atalhos).
- **[Fato]** Não tem botão "salvar" nem confirmação para sair.
- **[Hipótese]** Não é um gerenciador de projetos, calendário nem app colaborativo.
- **[Hipótese]** Não é um produto de saúde: não diagnostica nem trata TDAH (a confirmar com `seguranca-privacidade` e pesquisa de riscos).
