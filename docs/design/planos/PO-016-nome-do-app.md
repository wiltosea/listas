# Plano de design – PO-016 Nome e marca do app

- **História:** PO-016 (backlog; critério: de 3 a 5 opções, cada uma com busca no INPI e nas lojas; a escolha é do usuário). Decisões: D-030, D-016 (sem "TDAH" no nome, no ícone, no título e na descrição curta), D-014 (Brasil, pt-BR).
- **Urgência:** baixa (antes do lançamento; P-03). Não bloqueia nada do design do MVP nem da F2.
- **Status:** em andamento (N-1 aprovada em 2026-11-05; aguarda a escolha do usuário, P-03; pergunta rápida incluída no F2-2 do plano PO-018)
- **Criado em:** 2026-11-05 · **Autor:** `lider-design`

## 1. Sequência
| Ordem | Etapa | Agente | Depende de | Paralelo com |
|---|---|---|---|---|
| 1 | **N-1** Proposta de nomes com buscas | `ux-writer` | — | qualquer etapa dos planos do MVP e da F2 |
| 2 | Conferência | `lider-design` | 1 | — |
| 3 | Escolha | usuário (via `product-owner`) | 2 | — |

## 2. Demanda N-1 – `ux-writer`
- **Objetivo:** propor de 3 a 5 nomes para o usuário escolher.
- **Entradas:** [visão](../../produto/visao.md) §1, §5, §7, §9 (princípio 10) e §10; parecer de privacidade §5.2 (frases proibidas, que valem também para o nome) e §5.4; D-016, D-030.
- **Restrições:** sem "TDAH", "déficit", "foco médico", "terapia" ou qualquer alusão a saúde ou tratamento; nada infantil nem de "superpoder"; fácil de ler e falar em pt-BR; curto o bastante para aparecer sob o ícone no Android (indicar quantos caracteres cabem sem cortar); não depende do ícone das listas.
- **Para cada nome:** significado e ligação com a proposta de valor ("anote rápido, uma lista de cada vez, nada se perde"); busca no **INPI** (marcas, classe 9 e, se fizer sentido, 42; com data, link e o resultado: sem registro parecido / parecido / igual); busca no **Google Play** e na **App Store** (apps com nome igual ou parecido); observação sobre domínio `.com.br`, se for fácil checar. Se a busca do INPI não puder ser feita (login, captcha), declarar e deixar o roteiro para o usuário fazer.
- **Entregável:** `docs/conteudo/nome/PO-016-opcoes-de-nome.md`, com uma tabela comparativa e a recomendação do `ux-writer` (a escolha é do usuário). Aviso de que a busca não substitui a análise de registrabilidade pelo advogado(a) (PO-017).
- **Ollama:** pode gerar variações em lote como rascunho (o `ux-writer` filtra); a busca e a recomendação não são delegadas.
- **Pronto quando:** de 3 a 5 nomes, todos com as três buscas datadas e as restrições conferidas.

## 3. Registro de etapas
| Data | Etapa | Agente | Resultado |
|---|---|---|---|
| 2026-11-05 | Plano | `lider-design` | Planejado |
| 2026-11-05 | N-1 Proposta de nomes com buscas | `ux-writer` | Entregue ([opções](../../conteudo/nome/PO-016-opcoes-de-nome.md)) |
| 2026-11-05 | Conferência da N-1 | `lider-design` | **Aprovada** (§4) |

## 4. Conferência da N-1 (2026-11-05, `lider-design`)

**Parecer: aprovada, segue para a escolha do usuário.** Atende a todos os critérios de pronto: 5 nomes; INPI (classes 9 e 42, exata, radical e por elemento, com busca de controle), Google Play, App Store e `.com.br`, todos datados; restrições conferidas uma a uma (sem saúde, sem infantil, sem frases do §5.2, até 12 caracteres sob o ícone); tabela comparativa; recomendação justificada; aviso de que não substitui o advogado(a) (PO-017); roteiro do INPI para o usuário.

| Ponto | Observação | Gravidade |
|---|---|---|
| Recomendação | "Lista Leve" (1ª) e "Nada Escapa" (alternativa) são coerentes com a visão: a primeira é achável e no tom "sem culpa"; a segunda é a mais distintiva. O risco de distintividade de "Lista Leve" e o tom de "vigilância" de "Nada Escapa" estão declarados. | — |
| Registro do Ollama | O documento não diz se houve delegação (a demanda permitia variações em lote). | Detalhe: registrar na próxima edição |
| Índice | `docs/conteudo/` não tem README; entra no W-1 do plano PO-007-012 (§9.1). | Detalhe |
| Status no cabeçalho do documento | Continua "proposta para conferência"; pode passar a "conferida, aguarda o usuário". | Detalhe |

### 4.1 Pergunta rápida na F2: **sim**, com cuidados
- **Por quê:** custo de 1 a 2 minutos, sem dado pessoal novo (é opinião sobre o app, coberta pela finalidade "como apresentar o app" do termo §2, por isso não muda o termo nem o SP-1) e dá a única evidência barata sobre o tom de "Nada Escapa", que é o ponto fraco declarado. Com 6 a 8 pessoas é **sinal qualitativo**, não votação: a escolha continua do usuário (P-03).
- **Onde:** no F2-2 (não no F2-1b), para não mexer no roteiro enquanto o SP-1 o lê. Depois do posicionamento (C.3), nunca antes: a pergunta de busca do C.3 tem de ser espontânea.
- **Como:** demanda no plano [PO-018](PO-018-pesquisa-primaria-f2.md), §3, item 6.
- **Não precisa esperar a F2:** se o usuário quiser escolher antes, a pergunta sai do roteiro sem prejuízo.
