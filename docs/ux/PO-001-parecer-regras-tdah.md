# PO-001: Parecer de UX sobre as regras e as lacunas (TDAH)

- **História:** [PO-001](../produto/historias/PO-001-refinamento-produto-tdah.md) (épico de descoberta) · **Demanda:** [plano de design, seção 3, "`analista-ux` – versão final"](../design/planos/PO-001-refinamento-produto-tdah.md)
- **Data:** 2026-11-05 · **Autor:** `analista-ux`
- **Tipo:** parecer curto, que serve de insumo para as propostas do `product-owner` (critério 7). Não é a análise completa de um fluxo, não decide regras, não desenha telas e não traz critérios de aceite detalhados (esses virão nas histórias de UI).
- **Fontes:** [relatório final](../research/PO-001-pesquisa-tdah-mercado.md) (§0, §3.4, §4.2.4, §4.2.5, §5, §6 decisão 9) · [P2](../research/PO-001-p2-tdah-evidencias.md) §4.4 a §4.7 · `prototipo/Main.dc.html` · `CLAUDE.md` · [decisoes.md](../produto/decisoes.md) · [parecer de privacidade](../seguranca/privacidade/PO-001-parecer-posicionamento-tdah.md) §5.2.
- **Convenções:** Nielsen = as 10 heurísticas (N1 visibilidade do status, N3 controle e liberdade, N5 prevenção de erros, N6 reconhecer em vez de lembrar, N7 flexibilidade e eficiência, N8 estética e minimalismo, N9 recuperar-se de erros, N10 ajuda). COGA = número do padrão do W3C COGA (P2 §4.7). **[Opinião]** marca o que é julgamento meu e não vem da pesquisa.

## Resumo

A pesquisa aponta um problema concreto e de impacto alto no protótipo: apagar é irreversível e editar e apagar só existem por um gesto escondido. Desfazer, um meio visível para as duas ações e uma dica no primeiro uso resolvem isso com esforço baixo. Os demais itens são de impacto médio ou baixo e dependem da pesquisa primária (F2). **Parecer geral: Aprovado com ajustes.** As direções abaixo são recomendadas, e nenhuma regra muda sem a confirmação do usuário.

## 1. D-006 deslize + D-004 salvar na hora → deslize como atalho, desfazer, meio visível e dica

- **Problema de UX hoje:** no protótipo, "Editar" e "Apagar" só aparecem depois de deslizar o item. `remove()` apaga na hora, sem confirmação e sem desfazer. Tocar no texto do item não faz nada (só o círculo de 44px conclui), então o toque mais natural para editar não tem resposta. A dica "Deslize um item para a direita para editar, para a esquerda para apagar." fica fixa no fim da lista, abaixo dos Concluídos, e sai da tela quando a lista é longa. Um deslize de 56px já abre a ação, e um gesto torto durante a rolagem pode abrir "Apagar" sem querer.
- **Heurísticas:** N1, N3, N5, N6, N9, N10 · COGA 4.2.5 (meio visível), 4.5.2 (desfazer), 4.5.9 (não perder dados), 4.8.5 (ajuda, incluindo explicar os gestos). Base: P2 §4.4 (D-006 contrariada, D-004 com condição); relatório §4.2.4.
- **Impacto: alto.** Um único gesto apaga um dado sem volta, e a ação de editar é difícil de descobrir. Com a impulsividade, o risco cresce (P2 §4.4, [Inferência]).
- **Direção sugerida:** manter o deslize como atalho. Depois de apagar, mostrar um aviso não bloqueante com "Desfazer". Esse aviso deve durar o bastante para a pessoa reagir, ser anunciado ao leitor de tela e não depender de um tempo curto para funcionar. O desfazer é preferível a uma confirmação: um diálogo de confirmação vira hábito e quebra a fluidez de D-004. Como meio visível, **[Opinião]** tocar no texto do item para editar no próprio lugar é melhor que o toque longo, que também é escondido. "Apagar" precisa de um caminho visível a partir daí (por exemplo, dentro da edição). A dica aparece no primeiro uso, perto do primeiro item, pode ser dispensada e substitui o texto fixo do rodapé. As `accessibilityActions` continuam.
- **Conflito com regra atual:** D-006. A regra passaria a dizer: "o deslize é um atalho; editar e apagar também têm um meio visível; apagar tem desfazer". O "sem botão X na linha" pode continuar, porque tocar no texto não é um botão. D-004: nenhum conflito, porque o desfazer é justamente a condição. Desfazer também salva na hora.
- **O que validar na F2:** T3 (descobrir como editar) e T4 (apagar e trazer de volta).
- **Dependências:** `ux-writer` (texto do aviso, da dica e dos rótulos); `design-ops` (componente de aviso com ação e estado de edição); `tech-lead`/`dev-banco-dados` (exclusão adiada ou restauração). Plataformas: o Android tem o *snackbar* como padrão; o iOS não tem um equivalente nativo, então será preciso um componente próprio, sem usar o "agitar para desfazer". No Android, o botão voltar durante uma edição deve salvar ou cancelar de forma previsível (a definir na história de UI).

## 2. D-003 modo foco → captura sem abrir outra lista e pendentes no Início

- **Problema de UX hoje:** para anotar algo de outra lista, a pessoa toca em "Sair da lista", abre a outra lista, digita, sai de novo e reabre a primeira. São cerca de 5 toques e 2 trocas de contexto, segurando a ideia na memória de trabalho, que é justamente o déficit apontado (P2 §4.4). No Início, o resumo mostra "X de Y concluídos" e uma barra de progresso: mostra o que já foi feito, não o que falta, e para saber os pendentes é preciso fazer uma subtração de cabeça (T6).
- **Heurísticas:** N6, N7, N8 (a favor do foco) · COGA 4.6.1 e 4.6.3 (a favor do foco), 4.6.2 (caminho curto), 4.7.1/4.7.5 (não depender da memória). Base: relatório §4.2.4 (D-003 "sem evidência", risco de captura mais forte; concorrentes com caixa de entrada).
- **Impacto: médio.** É uma hipótese não testada: o risco é perder a ideia, mas a regra protege contra distração, que é um valor real.
- **Direção sugerida (duas frentes, separadas):** (a) **Pendentes no Início:** mostrar quanto falta em cada lista, em tom neutro, sem vermelho e sem "atrasado" (B6). O esforço é baixo e não toca no modo foco. (b) **Captura sem abrir outra lista:** testar uma caixa de entrada única que, de dentro do modo foco, só **recebe** texto, sem mostrar o conteúdo de outras listas, e cujos itens a pessoa distribui depois, no Início. **[Opinião]** Isso preserva o "só ela fica acessível" para leitura. Fazer (a) logo; (b) só depois do resultado de T2.
- **Conflito com regra atual:** (a) nenhum (o Início está fora do modo foco). (b) D-003 ("sem atalho para outras listas"): a caixa de entrada seria uma exceção só de escrita, e a regra precisaria de um texto novo.
- **O que validar na F2:** T2 (captura no meio de outra lista) e T6 (pendentes de outra lista).
- **Dependências:** `ux-writer` (rótulo da contagem e nome da caixa); `design-ops` (padrão de captura); `dev-banco-dados` (lista especial e mover itens, se (b) for adiante).

## 3. D-007 Concluídos → visibilidade, recolher e retorno ao concluir

- **Problema de UX hoje:** ao tocar no círculo, o item vai na hora para a seção "Concluídos", no fim da lista, sem outro retorno. Ele some de onde o olhar estava, e quem tocou sem querer pode não perceber (COGA 4.5.1). A seção está sempre aberta e não pode ser recolhida, então em listas longas os concluídos ocupam espaço e empurram a dica para baixo. O texto concluído (#6B7180 sobre #FAFAFB, riscado) tem contraste de cerca de 4,7:1: passa no AA, mas com pouca folga. Ponto positivo: reabrir é só tocar de novo no círculo.
- **Heurísticas:** N1, N3, N8 · COGA 4.5.10 (retorno), 4.5.1 (nada se move de surpresa), 4.6.3 (recolher seções). Base: P2 §4.4; relatório §4.2.4 (os relatos pedem concluídos fáceis de achar).
- **Impacto: médio.** Afeta toda conclusão de item, mas não há perda de dados.
- **Direção sugerida:** dar um retorno imediato ao concluir: marcação visível antes de o item mudar de lugar e uma transição curta, que respeite "remover animações" (Android) e "Reduzir movimento" (iOS), com anúncio ao leitor de tela. Opcionalmente, oferecer desfazer, usando o mesmo componente do item 1. Manter os concluídos visíveis e permitir recolher a seção, lembrando o estado escolhido. Mostrar a quantidade no título da seção. Nada de comemoração obrigatória (B6, gamificação).
- **Conflito com regra atual:** D-007, nenhum no essencial. Só acrescentaria "a seção pode ser recolhida".
- **O que validar na F2:** T5 (encontrar os concluídos e a percepção de retorno).
- **Dependências:** `ux-writer` (anúncio e título da seção); `design-ops` (seção recolhível, transição).

## 4. D-008 cor e ícone → pré-seleção na criação

- **Problema de UX hoje:** o protótipo **já pré-seleciona** Azul e Carrinho e só exige o nome para criar a lista, então escolher cor e ícone não é obrigatório. O problema real é outro: o padrão é sempre o mesmo. Quem não escolhe acaba com todas as listas azuis e com carrinho, o que anula o reconhecimento visual que justifica a regra, e o carrinho sugere "compras" para qualquer lista. O ícone sempre aparece junto com o nome, como pede COGA 4.2.7.
- **Heurísticas:** N6, N7 · COGA 4.2.7, 4.6.2. Base: P2 §4.4 (D-008 apoiada em parte; custo de decidir sem evidência); relatório §4.2.4 (cor e ícone grátis).
- **Impacto: baixo.** Não bloqueia nada; só reduz a diferença visual entre as listas.
- **Direção sugerida:** manter a pré-seleção e variar o padrão. **[Opinião]** Usar a próxima cor ainda não usada. Sugerir o ícone a partir do nome é opcional, custa mais e pode errar. Cor e ícone continuam grátis (relatório §4.2.4).
- **Conflito com regra atual:** nenhum. Só haveria conflito se se criasse um ícone neutro, o que mudaria a lista de 10 ícones de D-008.
- **O que validar na F2:** T1 (hesitação na escolha de cor e ícone).
- **Dependências:** `design-ops` (regra do padrão).

## 5. Lacunas de maior valor (ordem do relatório §4.2.5 e §5, item 4)

| Lacuna | Problema hoje | Heurísticas | Impacto | Direção sugerida | Conflito com regra | F2 | Dependências |
|---|---|---|---|---|---|---|---|
| **5.1 Desfazer** | Não existe; apagar é definitivo. | N3, N9 · COGA 4.5.2, 4.5.9 | **Alto**: único caminho de perda de dados no app. | Ver item 1. Começar por "apagar"; avaliar "concluir" e as ações em lote do 5.5. | Nenhum (é a condição de D-004). | T4 | Ver item 1 |
| **5.2 Lembretes opcionais** | Não existem; tudo depende de lembrar de abrir o app. | N3, N7 · COGA 4.8.7, 4.6.1, 4.9 | **Médio**: necessidade com evidência moderada, formato com evidência fraca, e risco de virar ruído (P2 §4.5). | Desligados por padrão, criados pela pessoa em cada item. O texto do próprio item é a pista saliente. Controle de horário e repetição. Nenhuma notificação do próprio app ("você não abriu hoje"). Pedir a permissão só no primeiro lembrete. Tocar no lembrete abre só aquela lista. Nada de orientação de medicação (parecer §2 e §5.2). | Nenhum direto; pede uma regra nova. Abrir pela notificação precisa respeitar D-003. | Entrevista, pergunta 4 (não há tarefa T) | `ux-writer`, `design-ops`, `tech-lead`. Permissões diferentes no Android 13+ (notificações) e 12+ (alarme exato) e no iOS. |
| **5.3 Visibilidade e captura fora do app** | Só dentro do app; "fora da vista, fora da mente" (P2 B3). | N6, N7 · COGA 4.6.2, 4.7 | **Médio**: o relato é consistente, mas a evidência é fraca. | "Compartilhar para o app" (adiciona a uma lista escolhida ou à caixa de entrada do item 2) e um widget com os pendentes de uma lista e um botão de adicionar. Começar pelo compartilhar, que custa menos. | D-003: compatível se cada toque abrir só uma lista. | T2, T6; entrevista, perguntas 1 e 3 | `tech-lead`: o widget exige código nativo (no iOS, WidgetKit no Mac). `design-ops`. |
| **5.4 Quebrar tarefa em passos** | Item é só um texto, sem subitens. | N8 · COGA 4.4, 4.6.3 (risco de complexidade) | **Médio**: tem evidência como componente de terapia, mas não isolada. | Subitens manuais, opcionais e de um nível só. **[Opinião]** IA fica fora enquanto valer a decisão 2 (dados não saem do aparelho). Nunca chamar de "baseado em TCC" (parecer §5.2). | Interage com D-006 (gestos nos subitens) e D-007 (concluir subitens). | Nenhuma T cobre; sugerir uma pergunta na entrevista | `design-ops`, `dev-banco-dados` |
| **5.5 Recomeçar sem culpa** | Não há atrasos (bom), mas também não há como limpar os concluídos ou recomeçar uma lista. **[Opinião]** "X de Y concluídos" numa lista acumulada pode soar como cobrança. | N3, N8 · COGA 4.6.3, 4.5.2 | **Médio**: ciclo de culpa e evitação (P2 §4.5, item novo). | Ações "limpar concluídos" e "recomeçar lista" (desmarcar tudo, útil para listas recorrentes como mercado), sempre com desfazer e em linguagem neutra. | Nenhum; depende do desfazer (D-004). | T5 (parcial); entrevista, pergunta 2 | `ux-writer`, `design-ops` |

## 6. Restrições de design ("não fazer", P2 §4.6 e parecer §5.2)

- Sequências (*streaks*) que zeram e mensagens do tipo "você perdeu X dias".
- Contadores de atraso em vermelho e listas de "falhas".
- Excesso de notificações e notificações não pedidas.
- Configuração obrigatória antes de usar; muitas opções e telas.
- Ações destrutivas sem desfazer; gestos escondidos como única via.
- Conteúdo que se move ou muda sozinho (reordenar sem aviso, animações longas).
- Anúncios e elementos de distração.
- Cobranças e renovações pouco claras.
- Gamificação obrigatória ou punitiva.
- Linguagem infantilizante, culpabilizante ou de "superpoder".
- Nenhuma função que pergunte sobre diagnóstico, monitore sintomas ou prometa efeito; nenhum conteúdo educativo sobre TDAH dentro do app (parecer §1.1 e §5.2).

## 7. Ordem sugerida (impacto × esforço) e parecer por item

| Ordem | Item | Impacto | Esforço **[Opinião]** | Parecer |
|---|---|---|---|---|
| 1 | Desfazer + meio visível + dica (1 / 5.1) | Alto | Baixo a médio | **Recomendado** |
| 2 | Pendentes no Início (2a) | Médio | Baixo | **Recomendado** |
| 3 | Retorno ao concluir + Concluídos recolhível (3) | Médio | Baixo | **Recomendado** |
| 4 | Padrão variado de cor e ícone (4) | Baixo | Baixo | **Recomendado** |
| 5 | Recomeçar sem culpa (5.5) | Médio | Baixo a médio | **Recomendado com condições** (depois do desfazer) |
| 6 | Captura sem sair da lista (2b) | Médio | Médio | **Recomendado com condições** (só se T2 mostrar perda ou desvio) |
| 7 | Compartilhar para o app; depois, widget (5.3) | Médio | Médio (compartilhar) a alto (widget) | **Recomendado com condições** (depois da F2; widget no iOS exige o Mac) |
| 8 | Lembretes opcionais (5.2) | Médio | Alto | **Recomendado com condições** (desligados por padrão, controle total, sem notificações do próprio app) |
| 9 | Quebrar em passos (5.4) | Médio | Médio a alto | **Recomendado com condições** (manual, opcional, um nível; depois dos itens 1 a 3) |

## 8. Perguntas para o usuário (via `product-owner`)

1. Aceita que D-006 passe a ser "o deslize é um atalho; editar e apagar também têm um meio visível (por exemplo, tocar no texto para editar); apagar tem desfazer"?
2. O desfazer vale só para apagar ou também para concluir e editar?
3. Aceita **testar** uma caixa de entrada só de escrita dentro do modo foco (exceção a D-003)?
4. O Início deve mostrar os **pendentes** no lugar de "X de Y concluídos" (ou junto com eles)?
5. Lembretes, compartilhar para o app e widget entram no MVP ou ficam para depois da F2?

**Observações para o PO (fora do escopo deste parecer, para as futuras histórias de UI):** o contraste do texto concluído está no limite do AA; não está definido o que o botão voltar do Android faz durante uma edição; no app, o "Escape cancela a edição" do protótipo não tem equivalente no toque; a dica fixa no rodapé some em listas longas.

## 9. Registro da delegação ao Ollama (`qwen3:8b`, via `scripts/ollama.sh`)

| Tarefa | Entrada | Resultado da conferência |
|---|---|---|
| Extrair o B7 como `nº \| item \| COGA` | P2 §4.7 | 18 itens, texto e números conferem com o original. Usado como referência nas heurísticas. |
| Listar as práticas do B6, uma por linha | P2 §4.6 | 10 práticas, todas conferem. Usadas na seção 6, com pequenas reescritas minhas. |
| Extrair `elemento \| comportamento` (deslize, apagar, editar, concluídos) | `Main.dc.html`, linhas 84 a 132 | **Fraco:** repetiu os mesmos elementos 3 vezes (duplicatas inventadas) e deu comportamentos vagos ("deslize", "editar"). Descartado; li o trecho eu mesmo. |
| Extrair `função \| comportamento` | `Main.dc.html`, linhas 278 a 343 | Correto, mas raso: não mencionou que tocar com um item aberto só o fecha, que texto vazio mantém o original nem que apagar é imediato. Completado com a minha leitura. |
| Revisão ortográfica | Uma seção por chamada (9 chamadas: Resumo e seções 1 a 8) | "Nenhum erro" em todas. Não conta como garantia: reli o texto eu mesmo. |

Não delegados: atribuição de heurísticas, impacto, direção, parecer por item e ordem de prioridade.
