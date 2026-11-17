# Plano de design – MVP-2: editar lista, apagar lista e lixeira de listas (PO-028, PO-029, PO-031)

- **Histórias:** [PO-028](../../produto/historias/PO-028-editar-lista.md) (editar nome, cor e ícone), [PO-029](../../produto/historias/PO-029-apagar-lista.md) (apagar lista, com aviso "Desfazer"), [PO-031](../../produto/historias/PO-031-lixeira-de-listas.md) (lixeira de listas). Todas Must da 1.0 (D-PO-05, D-PO-06). PO-029 e PO-031 são aceitas juntas.
- **Regras:** [decisoes.md](../../produto/decisoes.md) D-003, D-004, D-008, D-010, D-020, D-021, D-026, D-033, **D-035 a D-039**, D-PO-04, D-PO-05, **D-PO-06**; **L-1 a L-3** (decididas pelo usuário em 2026-11-16, §1.3); P-06 continua aberta.
- **Decisões do usuário confirmadas em 2026-11-16 (repassadas pela sessão principal):** editar e apagar ficam dentro da lista, por um botão visível no cabeçalho que abre "Editar lista"; "Apagar lista" fica ali, separado e em vermelho; nada disso pelo Início. Apagar não pede confirmação, volta ao Início e mostra o aviso "Desfazer". Editar inclui nome, cor e ícone, no formulário da criação já preenchido. Listas apagadas vão para uma lixeira (não há exclusão definitiva quando o aviso some); a lixeira não foi detalhada.
- **Status:** em andamento (2026-11-16): etapas 1 e 2 entregues; conferência (etapa 3) feita: UX-D e UX-E **aprovadas**; etapa 4 (W-3, DO-4) e UI-0b liberadas em paralelo (§9).
- **Criado em:** 2026-11-16 · **Autor:** `lider-design`

## 1. Decisões de coordenação

### 1.1 Duas análises de UX, em sequência
- **UX-D – Editar e apagar lista** (PO-028 + PO-029): botão no cabeçalho da lista, tela "Editar lista", "Apagar lista", volta ao Início com o aviso e o "Desfazer" no Início. Não depende de L-1 a L-3 e **começa já**.
- **UX-E – Lixeira de listas** (PO-031): acesso no Início, tela da lixeira, restaurar, apagar de vez, esvaziar, prazo visível, lixeira vazia. Depende da UX-D (o aviso no Início e os "dois níveis de recuperação" nascem lá) e do benchmark B-1. L-1 a L-3 já estão decididas (§1.3).
- Motivo da separação: a UX-D não espera nem a pesquisa nem o usuário; a UX-E é a parte com mais incerteza e se beneficia das duas.
- As duas ficam em documentos próprios, mas a UX-E **não pode** contradizer a UX-D no aviso do Início; se precisar mudar algo da UX-D, registra como ajuste pedido e eu decido (§5).

### 1.2 Benchmark curto da lixeira (B-1): sim
O `product-owner` achou que pesquisa não era necessária para editar e apagar, e concordo: é padrão de mercado e o usuário já decidiu o lugar. **Para a lixeira, peço um benchmark curto**, porque: (a) o usuário escolheu a lixeira sem detalhar; (b) a decisão L-2 ("apagar de vez" e "Esvaziar lixeira" **sem confirmação**, só com desfazer) foge do que a maioria dos apps faz e precisa de base para a UX-E avaliar o risco; (c) o jeito de mostrar o prazo pode virar cobrança (visão §9). É pesquisa de mesa, sem participantes, e roda em paralelo à UX-D, então não atrasa nada.

### 1.3 L-1 a L-3: decididas pelo usuário em 2026-11-16
O usuário respondeu as três **iguais às recomendações do PO** (que este plano usava como suposições). Agora são **decisões**, registradas pelo `product-owner` em `decisoes.md`. Nenhuma etapa fica bloqueada por elas.

| Pergunta | Decisão do usuário (2026-11-16) | Onde pesa |
|---|---|---|
| **L-1** prazo | **30 dias**, contados de quando a lista foi apagada; apagamento automático, sem aviso | UX-E (como mostrar o prazo), W-3 (textos com prazo, já finais), UI-3 (dados de exemplo) |
| **L-2** apagar de vez à mão | **Sim:** "Apagar de vez" por lista e "Esvaziar lixeira", sem confirmação, com aviso "Desfazer" | UX-E (ações), W-3, DO-4 (componentes de ação), UI-3 |
| **L-3** acesso à lixeira | **Do Início**, acesso discreto que só aparece quando há listas na lixeira; nunca de dentro de uma lista | UX-E (acesso), DO-4 (topo do Início), UI-3. A PO-004 **não** é dependência (§6) |

Se a UX-E ou o B-1 mostrarem um problema sério de UX numa dessas decisões (ex.: esvaziar sem confirmação), o caminho é levar ao usuário como pergunta, não mudar por conta própria.

### 1.4 O protótipo da F2 não pode mudar sem combinar
O protótipo é o material de teste da F2 (PO-018, tarefas T1 a T6). O botão novo no cabeçalho da lista e o acesso à lixeira no Início mudam exatamente as telas que as tarefas usam. Regras para o UI-3:
- **Estado inicial padrão sem nada na lixeira** (o acesso do Início não aparece; a T1 não muda).
- Um **arquivo de entrada próprio** (ex.: `prototipo/Lixeira.dc.html`) abre o `Main` com listas de exemplo já na lixeira, com datas de exclusão diferentes, para ver a lixeira sem esperar.
- O link publicado para a F2 **só é republicado** com o MVP-2 se o `pesquisador-design` concordar (o botão "Editar lista" no cabeçalho pode atrair toques nas tarefas T3 a T5). A publicação é do usuário.

### 1.5 Pendências do plano anterior que entram aqui
O plano [PO-007-012](PO-007-012-mvp-regras-revisadas.md) (§11.4) deixou duas tarefas mecânicas do protótipo: trocar os ícones para a versão fixada (caminho A, `lucide-react-native` 1.69.0) e incluir o contador do nome (D-033). As duas **não são escopo novo**: são pendências de design já decididas pelo usuário.
- **Ícones (UI-0):** não dependem de nada deste plano e rodam já, em paralelo.
- **Contador do nome:** a PO-028 (critério 4) exige o contador também na edição. O texto do contador não existe ainda (o W-1 esperava a Q-A); entra no **W-3**, e o `designer-ui` aplica no **UI-3**, na criação e na edição.

### 1.6 Componentes: reaproveitar antes de criar
- "Editar lista" **reaproveita o organismo [formulário da nova lista](../../ui/organismos/formulario-nova-lista.md)** como um modo "editar" (preenchido, sem botão "Criar"), e não uma tela nova desenhada do zero.
- O aviso no Início é a **mesma molécula [aviso com ação](../../ui/moleculas/aviso-com-acao.md)**, com nova posição (acima da barra "Nova lista"); não um segundo componente de aviso.
- O botão `text` com tom `danger` hoje é restrito a "Apagar" da edição do item ([botão](../../ui/atomos/botao.md), "quando usar"). "Apagar lista" precisa de uma regra ampliada e escrita, não de uma exceção silenciosa.
- Novos de verdade: botão de "Editar lista" no cabeçalho, acesso à lixeira no Início, tela da lixeira, cartão de lista na lixeira, lixeira vazia, "Esvaziar lixeira".

## 2. Sequência

| Ordem | Etapa | Agente | Depende de | Paralelo com |
|---|---|---|---|---|
| 1a | **UX-D** Editar e apagar lista | `analista-ux` | — | B-1, UI-0 |
| 1b | **B-1** Benchmark da lixeira | `pesquisador-design` | — | UX-D, UI-0 |
| 1c | **UI-0** Ícones na versão fixada | `designer-ui` | — | UX-D, B-1 |
| 2 | **UX-E** Lixeira de listas | `analista-ux` | 1a, 1b | — |
| 3 | Conferência da UX-D e da UX-E (e de B-1 e UI-0) | `lider-design` | 1a, 1b, 1c, 2 | — |
| 4a | **W-3** Textos do MVP-2 | `ux-writer` | 3 | DO-4 |
| 4b | **DO-4** Componentes e padrões do MVP-2 | `design-ops` | 3 | W-3 |
| 5 | Conferência de W-3 e DO-4 | `lider-design` | 4a, 4b | — |
| 6 | **UI-3** Protótipo do MVP-2 | `designer-ui` | 5 | — |
| 7 | **DO-5** Registro do que mudou | `design-ops` | 6 | — |
| 8 | Revisão final de design | `lider-design` | 7 | — |

L-1 a L-3 já estão decididas (§1.3): nenhuma etapa espera resposta do usuário, além da P-06 (§6), que não bloqueia este plano.

Se o `analista-ux` der parecer "Não recomendado" ou deixar pergunta em aberto, a sessão principal leva ao usuário antes de seguir (CLAUDE.md). A UX-D é a única etapa que bloqueia todas as outras: começar por ela.

## 3. Demandas (texto pronto para passar a cada agente)

### Regras comuns (valem para todas as demandas)
- Ler `CLAUDE.md`, [decisoes.md](../../produto/decisoes.md) (D-003, D-004, D-020, D-021, D-026, D-033, D-035 a D-039, D-PO-04, D-PO-06, L-1 a L-3), as histórias PO-028, PO-029 e PO-031, este plano (§1 e §4) e `prototipo/Main.dc.html`.
- Nada que contrarie a [visão](../../produto/visao.md) §9: sem culpa, sem cobrança, sem vermelho de atraso, sem contagem regressiva que pressiona. Vermelho (`#B42318`) só em ação de apagar.
- Nunca há diálogo de confirmação. Toda ação destrutiva tem desfazer. Nada é salvo por botão "salvar".
- Modo foco (D-003): de dentro de uma lista nunca se chega a outra lista, nem à lixeira.
- Android primeiro, sem quebrar o iOS: indicar onde o comportamento difere (voltar do Android, gesto de borda do iOS, leitor de tela).
- L-1 a L-3 foram decididas pelo usuário em 2026-11-16 (§1.3): 30 dias; "Apagar de vez" e "Esvaziar lixeira" sem confirmação e com desfazer; acesso pelo Início, só quando há listas na lixeira. Tratar como regra, não como suposição.
- **Ollama:** só extração literal curta de prosa e revisão ortográfica (classificação e resumo erraram antes; `docs/processo/delegacao-ollama.md`). Registrar na resposta o que foi delegado.

### 1a – `analista-ux`: UX-D Editar e apagar lista (PO-028 + PO-029)
- **Objetivo:** análise de UX e critérios de aceite de UX para o acesso a "Editar lista" no cabeçalho da lista, a tela "Editar lista" (nome, cor e ícone, com "Apagar lista") e o caminho de apagar até o Início com o aviso "Desfazer".
- **Contexto:** o usuário já decidiu o lugar (dentro da lista, botão visível no cabeçalho), o conteúdo (formulário da criação, preenchido) e o comportamento (sem confirmação, volta ao Início, aviso com desfazer). A análise decide o **como**, não reabre essas decisões. Se achar que alguma delas tem problema sério de UX, diga com motivo e marque como pergunta ao usuário.
- **Entradas:** regras comuns + [UX-A](../../ux/PO-007-012-dentro-da-lista.md) (aviso D1 a D3, cabeçalho e compacto I1, "Apagar" na edição D6, voltar do Android), [UX-B](../../ux/PO-009-011-inicio-e-nova-lista.md) (Nova lista, pré-seleção, foco inicial D-3, dependências PO-028/029), `docs/ui/organismos/cabecalho-da-lista.md`, `formulario-nova-lista.md`, `inicio-lista-de-listas.md`, `docs/ui/moleculas/aviso-com-acao.md`, `campo-com-rotulo.md`, `docs/ui/atomos/botao.md`, `docs/conteudo/PO-007-012-textos-mvp.md`.
- **Entregável:** `docs/ux/PO-028-029-editar-apagar-lista.md` (e linha no `docs/ux/README.md`), com fluxos, estados, critérios de aceite de UX **por história** e parecer por história.
- **Decisões que a análise precisa tomar (com motivo):**
  1. **Botão no cabeçalho:** forma (ícone, texto ou os dois), posição na linha de navegação (hoje "Sair da lista" à esquerda e selo "Modo foco" à direita), distância de "Sair da lista" para evitar toque errado, se aparece no cabeçalho **compacto** (teclado aberto) e, se não aparecer, por quê. Rótulo e `accessibilityAction` (onde fica a ação: no cabeçalho, no título, ou nos dois).
  2. **Tela "Editar lista":** tela inteira ou folha sobreposta (*bottom sheet*), com o motivo pensando em modo foco e em contexto ("estou editando esta lista"). Como se sai (botão visível, voltar do Android, gesto do iOS) e para onde (sempre a **mesma lista**). Nome do botão de saída: evitar que pareça "salvar" (se houver "Pronto", sair de outro jeito também salva; deixar isso claro para quem tem medo de perder a mudança).
  3. **Salvar na hora:** quando o nome vale (a cada tecla ou ao sair do campo/da tela); como a cor e o ícone valem (no toque); se há prévia do cartão, como na criação; nome vazio ou só espaços ao sair → volta o nome anterior, sem erro bloqueante; contador a partir de 30 e limite 40 (D-033). Foco inicial (campo de nome ou não; considerar que abrir o teclado à toa cobre cor, ícone e "Apagar lista").
  4. **"Apagar lista":** posição (separada das escolhas de cor e ícone, longe do polegar no uso comum, nunca logo acima do teclado), aparência (tom `danger`), o que acontece com o teclado aberto, e o que impede toque acidental **sem** confirmação. Rótulo e anúncio.
  5. **Depois de apagar:** volta ao Início; onde o foco do leitor de tela vai (cartão vizinho, título?); como o anúncio do aviso convive com o anúncio da troca de tela (no TalkBack, a troca de tela pode engolir a região viva). Lista some do Início e a contagem "{n} listas" muda.
  6. **Aviso no Início:** mesma molécula do aviso de itens; posição acima da barra "Nova lista"; tempo e regras da UX-A (≥ 8 s, pausa com o dedo, sem tempo com leitor de tela); o que encerra o aviso no Início (tocar num cartão, "Nova lista", segundo plano); um aviso por vez (apagar lista com outro aviso ainda visível). O texto precisa dizer que a lista foi para a lixeira (W-3 escreve; a UX diz o que o texto tem de comunicar e o limite).
  7. **"Desfazer":** a lista volta na mesma posição; o que acontece com o foco e com a rolagem (cartão restaurado fora da vista?); anúncio.
  8. **Estados:** apagar a **única** lista (Início vazio, com o aviso; hoje o texto vazio é "Nenhuma lista ainda. Crie a primeira abaixo.", que pode soar errado logo depois de apagar); lista vazia, só pendentes, só concluídos; nome longo (40) no cabeçalho, no formulário e no aviso; fonte ampliada (130%) a 360 × 640 dp; "reduzir movimento".
  9. **Cor e ícone "em uso" (D-PO-04, D-PO-06):** confirmar que a pré-seleção da Nova lista não precisa de nada visível novo (a UX-B já tirou os indicadores de "em uso").
  10. **Ligação com a UX-E:** deixar escrito o que a lixeira herda daqui (aviso no Início, dois níveis de recuperação) e em que momento a lista "entra" na lixeira do ponto de vista da pessoa (quando o aviso some), sem desenhar a lixeira.
- **Fora desta análise:** a lixeira (UX-E); editar ou apagar pelo Início; PO-030, PO-004 e PO-013 (§6).
- **Pronto quando:** as 10 decisões estão tomadas com motivo; há critérios de aceite de UX verificáveis por história (inclusive os marcados [app], que o protótipo não simula: voltar do Android, TalkBack, teclado real); parecer por história; perguntas ao usuário separadas das decisões.

### 1b – `pesquisador-design`: B-1 Benchmark da lixeira de listas
- **Objetivo:** dar evidência para a UX-E sobre como apps de listas e notas tratam itens apagados e lixeira.
- **Contexto:** o usuário escolheu ter lixeira de listas (D-039) sem detalhar. O usuário decidiu (L-1 a L-3, 2026-11-16): 30 dias, apagar de vez e esvaziar sem confirmação e com desfazer, acesso discreto no Início. O benchmark não reabre essas decisões: serve para a UX-E desenhar bem dentro delas. Não é pesquisa com pessoas: é pesquisa de mesa, rápida.
- **Entradas:** histórias PO-029 e PO-031, D-PO-06, L-1 a L-3, [visão](../../produto/visao.md) §9.
- **Escopo:** 6 a 8 apps disponíveis no Brasil, com pelo menos: Google Keep, Microsoft To Do, Todoist, TickTick, Apple Notas (Apagados recentemente) e Apple Lembretes, Samsung Notes; mais um de listas simples se houver. Para cada um: (1) o que acontece ao apagar uma lista/nota (confirmação? *snackbar* com desfazer?); (2) se existe lixeira e de onde se abre (tela inicial, menu, ajustes; sempre visível ou só quando tem algo); (3) prazo e se o prazo é mostrado (data, "em N dias", nada); (4) se dá para abrir ou ver o conteúdo na lixeira; (5) restaurar: para onde volta, posição; (6) apagar de vez e esvaziar: existe, pede confirmação, tem desfazer; (7) textos usados em pt-BR (rótulos e avisos), copiados literalmente. Quando possível, uma fonte (página de ajuda oficial, com link e data de acesso) por linha; o que for observado sem fonte, marcar "observado em [data/versão]".
- **Entregável:** `docs/research/PO-031-benchmark-lixeira.md` (e linha no README de `docs/research/`), com uma tabela por app, padrões que se repetem, divergências e **implicações para a UX-E** (evidência, não decisão), com destaque para o que torna seguras as decisões L-1 a L-3 e o que as arrisca. Destaque especial: quantos apps esvaziam a lixeira sem confirmação e como mostram o prazo sem criar pressão.
- **Pronto quando:** tabela completa para os apps listados, cada fato com fonte ou marca de observação, e a seção de implicações. Prazo sugerido: curto (não deve atrasar a UX-E, que espera por ele).

### 1c – `designer-ui`: UI-0 Ícones na versão fixada
- **Objetivo:** fechar a pendência do plano PO-007-012 (§11.4, item 2): trocar os ícones do protótipo para os da Lucide na versão fixada pelo usuário (caminho A, `lucide-react-native` 1.69.0), iguais aos de `assets/icons/`.
- **Entradas:** `CLAUDE.md` (Plataforma e stack), `docs/ui/frontend/assets.md` §2 e §3, `docs/ui/atomos/icone.md`, `assets/icons/`.
- **Entregável:** `prototipo/Main.dc.html` com os 10 ícones de lista e os ícones de interface (lixeira `trash`, check, lápis, voltar etc.) da versão fixada, traço 2. Nenhuma outra mudança visual ou de comportamento.
- **Pronto quando:** cada ícone do protótipo corresponde ao SVG de `assets/icons/` (ou ao ícone de interface de `assets.md`) na versão 1.69.0; lista do que foi trocado na resposta, para o DO-5 registrar.

### 2 – `analista-ux`: UX-E Lixeira de listas (PO-031)
- **Objetivo:** análise de UX e critérios de aceite de UX para o acesso à lixeira no Início, a tela da lixeira e as ações restaurar, apagar de vez e esvaziar.
- **Contexto:** decisões do usuário (§1.3): L-1 = 30 dias; L-2 = "Apagar de vez" por lista e "Esvaziar lixeira", sem confirmação, com aviso "Desfazer"; L-3 = acesso pelo Início, discreto, só quando há listas na lixeira, nunca de dentro de uma lista. Não é preciso desenhar alternativas.
- **Entradas:** regras comuns + a UX-D (aprovada ou entregue) + o benchmark B-1 + `docs/ui/organismos/inicio-lista-de-listas.md`, `docs/ui/moleculas/cartao-de-lista.md`, `aviso-com-acao.md`.
- **Entregável:** `docs/ux/PO-031-lixeira-de-listas.md` (e linha no `docs/ux/README.md`), com fluxos, estados, critérios de aceite de UX e parecer.
- **Decisões que a análise precisa tomar (com motivo):**
  1. **Acesso no Início:** forma, lugar e rótulo; "discreto" mas encontrável e ≥ 44px; **quando aparece** em relação ao aviso (durante o aviso a lista ainda "não está" na lixeira; o acesso surgir quando o aviso some pode mexer no layout sob o dedo); como evitar salto de layout; ordem de leitura. Deixar espaço para um segundo acesso futuro no topo do Início (tela "Sobre", PO-004), sem desenhar o "Sobre".
  2. **Tela da lixeira:** título, saída (botão e voltar do Android → Início), ordem das listas (mais recente primeiro?), o que o cartão mostra (nome, cor, ícone, quantidade de itens, prazo) e como ele se diferencia de um cartão do Início para ninguém tentar abri-lo (sem parecer desativado demais: contraste AA mantido).
  3. **Prazo:** formato (data, "em N dias", "hoje") sem soar como contagem regressiva ou cobrança; onde aparece (cada cartão ou uma linha geral explicando a regra); quando falta menos de 1 dia.
  4. **Restaurar:** botão por cartão e `accessibilityAction`; a pessoa fica na lixeira ou volta ao Início; foco e anúncio; restaurar a última lista da lixeira (a lixeira fica vazia: o que se vê).
  5. **Apagar de vez e Esvaziar lixeira (L-2):** lugar de cada um, separação entre "Restaurar" e "Apagar de vez" no mesmo cartão (risco de toque errado sem confirmação), aviso "Desfazer" dentro da lixeira (mesma molécula), o que acontece com o aviso ao sair da lixeira (a exclusão vale), "Esvaziar" com uma lista só. Usar o B-1 para deixar "sem confirmação" seguro (separação, posição, aviso); se mesmo assim houver risco sério, levar ao usuário como pergunta, nunca pôr diálogo de confirmação (D-020).
  6. **Lixeira vazia:** a tela pode ser aberta vazia? (com L-3 = "só aparece quando há listas", só chega vazia depois de restaurar ou esvaziar tudo lá dentro); texto neutro.
  7. **Início vazio com lixeira:** zero listas no Início e listas na lixeira (por exemplo, depois de apagar a única lista e o aviso sumir): o que o Início mostra e se o texto vazio atual ainda serve.
  8. **Modo foco:** confirmar que a lixeira não abre lista e não leva a nenhuma lista; restaurar não abre a lista.
  9. **Acessibilidade e plataforma:** rótulos e `accessibilityActions` de cada cartão, anúncios de restaurar/apagar de vez/esvaziar, fonte ampliada a 360 × 640 dp, "reduzir movimento", diferenças Android/iOS.
- **Pronto quando:** as 9 decisões estão tomadas com motivo, há critérios verificáveis (inclusive [app]) e parecer.

### 3 – `lider-design`: conferência da UX-D e da UX-E
Confiro a aderência às histórias e às decisões do usuário, conflitos entre UX-D e UX-E. Escrevo aqui as **demandas finais** do W-3 e do DO-4 (podem substituir as abaixo, como no plano anterior).

### 4a – `ux-writer`: W-3 Textos do MVP-2
> **Substituída pela demanda final da §9.5** (conferência da etapa 3). O texto abaixo fica como registro.

- **Objetivo:** todos os textos visíveis e lidos pelo leitor de tela das três histórias, mais o contador do nome (D-033).
- **Entradas:** regras comuns + UX-D, UX-E, B-1 (textos do mercado em pt-BR), [guia de voz](../../conteudo/guia-de-voz.md), [glossário](../../conteudo/glossario.md), [textos do MVP](../../conteudo/PO-007-012-textos-mvp.md) e os limites de caracteres que a UX-D e a UX-E indicarem (o DO-4 roda em paralelo e pode ajustar limites; conflito volta para mim).
- **Entregável:** `docs/conteudo/PO-028-031-textos-mvp2.md` (com chaves, lugar, limite e acessibilidade, no formato do W-1), glossário atualizado (termos novos como "lixeira", "restaurar", "apagar de vez", "esvaziar"; um nome por coisa) e linha no README de `docs/conteudo/`.
- **Inclui no mínimo:** botão do cabeçalho e sua `accessibilityAction`; título e saída de "Editar lista"; "Apagar lista" (rótulo e anúncio); contador do nome (criação e edição; até 8 caracteres, como pede o `campo-com-rotulo`); aviso e anúncio de lista apagada (com o nome; dizer que foi para a lixeira; nome de 40 caracteres cabendo nas regras de corte do aviso); anúncio de "Desfazer"; Início vazio depois de apagar, se a UX-D pedir; acesso à lixeira; título, cartão (quantidade de itens, prazo), "Restaurar", "Apagar de vez", "Esvaziar lixeira", avisos e anúncios de cada um; lixeira vazia.
- **Prazo:** 30 dias (L-1, decidido); os textos com prazo já são finais.
- **Pronto quando:** todos os textos pedidos pela UX-D e pela UX-E existem com chave, limite e rótulo acessível; nada culpa a pessoa nem cria pressão de prazo; glossário sem termos duplicados.

### 4b – `design-ops`: DO-4 Componentes e padrões do MVP-2
> **Substituída pela demanda final da §9.6** (conferência da etapa 3). O texto abaixo fica como registro.

- **Objetivo:** especificar em `docs/ui/` o que o UI-3 vai aplicar, reaproveitando o que existe (§1.6).
- **Entradas:** regras comuns + UX-D, UX-E, `docs/ui/` inteiro (tokens, padrões, átomos, moléculas, organismos).
- **Entregável (em `docs/ui/`):**
  - Cabeçalho da lista: botão de "Editar lista" (normal e, se a UX-D pedir, compacto), com medição a 360 × 640 dp e fonte 130% (nome longo + "Sair da lista" + selo + botão).
  - Formulário da lista com modo "criar" e "editar" (ou organismo novo que herda do atual, com motivo); contador do nome deixa de ser "provisório" (D-033).
  - Botão "Apagar lista": regra ampliada do tom `danger` no átomo botão (quando usar e quando não usar).
  - Aviso com ação: posição no Início (acima da barra "Nova lista") e na lixeira; variações de mensagem novas.
  - Início: acesso à lixeira, estados com e sem lixeira, Início vazio com lixeira; espaço reservado para um futuro acesso ("Sobre", PO-004), só como restrição.
  - Organismo "Lixeira", molécula "Cartão de lista na lixeira" (com ações) e estado vazio; contraste AA de tudo, inclusive se as cores da lista forem atenuadas.
  - Limites de caracteres de cada espaço de texto novo (para o W-3).
- **Pronto quando:** cada componente tem anatomia, medidas por token, estados, acessibilidade e "quando usar"; as medições a 360 × 640 dp mostram que nada é cortado nem fica sob o teclado.

### 5 – `lider-design`: conferência de W-3 e DO-4
Confiro texto × limite, consistência com `docs/ui/` e com a UX. Se as duas estiverem aprovadas, o UI-3 é liberado (L-1 a L-3 já decididas).

### 6 – `designer-ui`: UI-3 Protótipo do MVP-2
- **Objetivo:** aplicar no protótipo editar lista, apagar lista com aviso no Início, a lixeira e o contador do nome.
- **Entradas:** UX-D, UX-E (critérios), W-3 (textos exatos, pelas chaves), DO-4 (`docs/ui/`), este plano §1.4 e §5.
- **Entregável:** `prototipo/Main.dc.html` atualizado; arquivo de entrada `prototipo/Lixeira.dc.html` (ou nome equivalente) com listas de exemplo na lixeira e datas de exclusão variadas (inclusive uma perto do prazo); quadro no `canvas.json`. Estado padrão **sem** lista na lixeira (§1.4). Sem `confirm()` em lugar nenhum.
- **Pronto quando:** todos os critérios de UX verificáveis no protótipo atendidos; textos idênticos ao W-3; valores de `docs/ui/`; recarregar volta ao estado inicial; lista do que não dá para simular (voltar do Android, leitor de tela, teclado real, prazo real) para os critérios [app].

### 7 – `design-ops`: DO-5 Registro
- Conferir o UI-0 e o UI-3 contra `docs/ui/`, registrar divergências (como a "Conferência do UI-1") e atualizar "Onde aparece" e os status. Fechar também o R-3 do plano anterior (índice de `tokens.md`).

### 8 – `lider-design`: revisão final
- Conforme o papel: aderência às três histórias, à UX-D, à UX-E e ao W-3; consistência com `docs/ui/`; 44px, contraste AA, estados (vazio, nome longo, fonte ampliada, única lista, lixeira vazia), acessibilidade, Android e iOS; modo foco intacto; protótipo da F2 sem mudança não combinada (§1.4). Parecer: Aprovado para engenharia / Ajustes necessários.

## 4. Riscos e dependências

### 4.1 Riscos de design
| # | Risco | Onde se trata |
|---|---|---|
| R1 | **Modo foco com "Editar lista":** passa a haver dois "voltar" diferentes (da edição → a mesma lista; da lista → o Início). Se o botão de saída da edição se parecer com "Sair da lista", ou se o voltar do Android pular a lista e ir ao Início, a pessoa se perde. No iOS não há voltar do sistema: a saída precisa ser visível. | UX-D 2; critério [app] para `qa-mobile` |
| R2 | **Toque errado no cabeçalho:** o botão novo fica na mesma linha de "Sair da lista", que é a saída mais usada. Os dois juntos, sem distância, geram saídas e aberturas acidentais. No cabeçalho compacto não há espaço (medido no DO-2: ≈ 140 de largura para o nome). | UX-D 1; DO-4 mede |
| R3 | **Apagar sem confirmação numa tela de formulário:** "Apagar lista" perto da grade de cor e ícone ou logo acima do teclado vira toque acidental. O desfazer cobre, mas a pessoa é levada para outra tela (Início), o que assusta mais do que um item que some. | UX-D 4 |
| R4 | **"Salvar na hora" num formulário:** formulários têm cara de "precisa salvar"; um botão "Pronto" pode fazer a pessoa achar que voltar descarta a mudança (contra D-004), e a falta dele pode fazer achar que nada foi salvo. | UX-D 2 e 3; W-3 |
| R5 | **Aviso no Início:** hoje o aviso só existe dentro da lista (o do Início é só da variante de teste). No TalkBack, o anúncio da troca de tela pode engolir o anúncio do aviso; o foco pode cair num lugar sem sentido; o aviso pode cobrir o último cartão. Tocar num cartão encerra o aviso e manda a lista para a lixeira, talvez sem a pessoa perceber. | UX-D 5 a 7; DO-4 |
| R6 | **Início vazio logo depois de apagar a única lista:** o texto "Nenhuma lista ainda. Crie a primeira abaixo." soa como app novo; e há sobreposição com a PO-030 (fora deste plano, §6). | UX-D 8; UX-E 7 |
| R7 | **Acesso à lixeira que aparece e some:** "só quando há listas" é discreto, mas um elemento que surge quando o aviso some pode empurrar o layout sob o dedo e não ser encontrado depois. O texto do aviso ("foi para a lixeira") ajuda a ensinar onde ela fica. | UX-E 1; W-3 |
| R8 | **Lixeira parecendo outra lista de listas:** se os cartões da lixeira se parecerem com os do Início, a pessoa tenta abrir; se forem atenuados demais, perdem contraste AA. | UX-E 2; DO-4 |
| R9 | **Prazo como cobrança:** "Apagada em 3 dias" pode virar contagem regressiva ansiosa (visão §9). | UX-E 3; W-3; B-1 |
| R10 | **Apagar de vez e esvaziar sem confirmação (L-2, decidido):** é a única ação do app sem volta depois do aviso. "Restaurar" e "Apagar de vez" no mesmo cartão, sem confirmação, pedem separação física clara. | B-1; UX-E 5 |
| R11 | **Acessibilidade:** cada ação nova precisa de botão visível e `accessibilityAction` (cabeçalho, apagar, restaurar, apagar de vez, esvaziar); anúncios sem mover o foco; aviso sem tempo com leitor de tela; fonte 130% a 360 × 640 dp (o formulário de edição fica mais alto que o da criação por causa de "Apagar lista"). | UX-D, UX-E, DO-4; leitor de tela real é [app] |
| R12 | **Contaminar a F2:** o protótipo é material de teste; mudar o cabeçalho e o Início no link publicado altera as tarefas T1 a T5. | §1.4; `pesquisador-design` concorda antes de republicar |
| R13 | **"Editar lista" virar menu:** no futuro, "Exportar esta lista" (PO-013) ou outras ações da lista podem querer morar nessa tela. Não desenhar para isso agora, mas não fechar a porta. | Registro para o PO (§6) |

### 4.2 Dependências
- **Usuário:** L-1 a L-3 decididas em 2026-11-16 (§1.3); nada mais bloqueia o plano.
- **Limites do protótipo:** voltar do Android, leitor de tela, teclado real, segundo plano e prazo real não são simulados; viram critérios [app] para `tech-lead` e `qa-mobile`.
- **Implementação:** pelo D-PO-05, a engenharia do MVP-2 vem depois das correções do teste em aparelho do MVP; este plano pode terminar antes sem problema.

## 5. Conflitos e decisões
| Data | Conflito | Decisão | Motivo | Quem ajusta |
|---|---|---|---|---|
| 2026-11-16 | O PO não via necessidade de pesquisa. | **Benchmark curto só da lixeira (B-1)**, em paralelo à UX-D. Editar e apagar sem pesquisa. | Lixeira sem detalhes do usuário e L-2 (sem confirmação) fora do padrão de mercado; pesquisa de mesa, sem atrasar o caminho crítico. | `pesquisador-design` |
| 2026-11-16 | Uma ou duas análises de UX? | **Duas, em sequência** (UX-D já; UX-E depois da UX-D e do B-1). | A UX-D não depende de L-1 a L-3 nem da pesquisa; a UX-E herda o aviso no Início da UX-D. | `analista-ux` |
| 2026-11-16 | Pendências do plano PO-007-012 (ícones na versão fixada, contador do nome). | **Entram aqui:** ícones no UI-0 (paralelo, mecânico); contador no W-3 e no UI-3. | Decididos pelo usuário (caminho A, D-033) e a PO-028 exige o contador na edição. Não é escopo novo. | `designer-ui`, `ux-writer`, `design-ops` |
| 2026-11-16 | Selo "Modo foco" na linha de contagem (UX-D E1), também no MVP. | **Aceito no MVP.** A F2 não testa isso: roda num retrato do protótipo no estado UI-0 (§9.3). | §9.2, ponto 1. | `design-ops` (DO-4), `designer-ui` (UI-3), `pesquisador-design` (rodada depois da F2) |
| 2026-11-16 | "Desfazer" que acumula só na lixeira (UX-E L10) × aviso que substitui (UX-A D2). | **Aceito, só na lixeira.** | §9.2, ponto 2. | `design-ops` (variação da molécula) |
| 2026-11-16 | Acesso à lixeira aparece com o aviso de lista apagada e tocar nele encerra o aviso (UX-E → UX-D). | **Aceito**, com condição de medição para o DO-4. | §9.2, ponto 3. | Já registrado na UX-D §10; `design-ops` mede |
| 2026-11-16 | Texto do Início vazio (UX-D I5, UX-E L13) encosta na PO-030. | **Ajuste de texto dentro deste plano (W-3)**; o PO só registra. | §9.2, ponto 4. | `ux-writer`; `product-owner` (registro) |
| 2026-11-16 | Risco R-1 da UX-E (apagar de vez e esvaziar sem confirmação). | **Mitigação suficiente; sem nova pergunta ao usuário.** O usuário é informado do achado do B-1. | §9.2, ponto 5. | — |
| 2026-11-16 | `assets/icons/` e `LICENSE` ainda na Lucide 0.460.0. | **`designer-ui` troca (UI-0b)**; `design-ops` corrige a documentação no DO-4. | §9.4. | `designer-ui`, `design-ops` |
| 2026-11-16 | Mudanças do MVP-2 no protótipo da F2. | Estado padrão sem lixeira; entrada separada para a lixeira; republicar o link da F2 só com o acordo do `pesquisador-design`. | Não mudar as tarefas T1 a T5 sem o pesquisador. | `designer-ui`, `pesquisador-design`, usuário (publicação) |

## 6. PO-004, PO-013 e PO-030 (P-06): fora deste plano

| História | Decisão | Motivo | Condição para entrar |
|---|---|---|---|
| **PO-030** Primeiro uso sem listas | **Fora** como história. A UX-D (estado 8) e a UX-E (decisão 7) cobrem só o **Início vazio que nasce de apagar a última lista**, usando o texto atual e dizendo o que ele precisa comunicar nesse caso. | P-06 continua aberta para ela (D-035 respondeu só PO-028 e PO-029) e ela ainda é "ideia", sem história completa. Não absorvo escopo sem o PO. Mas a tela é a mesma, e um Início vazio que contradiz o PO-030 depois seria retrabalho. | Se o usuário disser sim na P-06 **e** o PO escrever a história antes da etapa 3, ela entra como extensão da UX-E (mesma tela, esforço P). Depois disso, vai para um plano próprio. |
| **PO-004** Tela "Sobre" | **Fora.** A UX-E e o DO-4 só **reservam espaço** no topo do Início para um futuro acesso ao "Sobre", ao lado do acesso à lixeira. | Tem conteúdo legal (licença Lucide, "não é dispositivo médico", privacidade) e precisa de plano próprio; não depende destas histórias. | Não é dependência: L-3 foi decidida como acesso pelo Início (2026-11-16). |
| **PO-013** Exportar | **Fora.** | É Should, outro fluxo (compartilhar do sistema), sem ligação com editar, apagar ou lixeira. | Plano próprio. Registro (R13): "Exportar esta lista" pode querer morar em "Editar lista"; decidir no plano dela. |

## 7. Para o `product-owner` e o usuário
- **Usuário:** L-1 a L-3 respondidas em 2026-11-16 (iguais às recomendações do PO).
- **Usuário:** P-06 para PO-030, PO-004 e PO-013 (§6). Se PO-030 = sim, pedir ao PO a história antes da etapa 3.
- **Usuário:** não republicar o link da F2 com o MVP-2 sem o acordo do `pesquisador-design` (§1.4).
- **PO (registro, não bloqueia):** R13 (ações futuras da lista em "Editar lista"); a decisão do texto do Início vazio depois de apagar a única lista pode tocar a PO-030.
- **`seguranca-privacidade` (antes do lançamento, já previsto na PO-031):** retenção na lixeira e exclusão definitiva; os textos do W-3 sobre prazo e "apagar de vez" devem bater com a política de privacidade (PO-015).

## 8. Registro de etapas
| Data | Etapa | Agente | Resultado |
|---|---|---|---|
| 2026-11-16 | Plano de design | `lider-design` | Planejado. Próximos: UX-D, B-1 e UI-0 em paralelo |
| 2026-11-16 | Respostas L-1 a L-3 | usuário | Iguais às suposições: viraram decisões (§1.3, D-040 a D-042); bloqueios do UI-3 retirados. Etapa 1 iniciada |
| 2026-11-16 | 1a – UX-D | `analista-ux` | Entregue: Aprovado com ajustes (C1 a C3, I1 a I8, Dt1 a Dt7); §10 depois da UX-E |
| 2026-11-16 | 1b – B-1 Benchmark | `pesquisador-design` | Entregue (8 apps; nenhum esvazia sem confirmação; pontos [Não verificado] na §7.2 dele) |
| 2026-11-16 | 1c – UI-0 Ícones | `designer-ui` | Entregue (Lucide 1.69.0 no `Main.dc.html`, conferido por script; não visto no navegador; link publicado intocado). Pendência: `assets/icons/` |
| 2026-11-16 | 2 – UX-E | `analista-ux` | Entregue: Aprovado com ajustes (L1 a L13, 35 critérios, R-1 e R-2) |
| 2026-11-16 | 3 – Conferência | `lider-design` | UX-D, UX-E e B-1 **aprovados**; UI-0 aprovado com condição (conferência visual); 5 pontos decididos; W-3, DO-4 e UI-0b liberados em paralelo (§9) |

## 9. Conferência da UX-D e da UX-E (etapa 3, 2026-11-16, `lider-design`)

### 9.1 Parecer por entrega
| Entrega | Parecer | Observação |
|---|---|---|
| UX-D ([PO-028-029](../../ux/PO-028-029-editar-apagar-lista.md)) | **Aprovada** para a etapa 4 | As 10 decisões pedidas foram tomadas com motivo; critérios verificáveis por história, com os [app] separados; R1 a R5 do plano tratados (C1 voltar do Android, C2 posição de "Apagar lista", C3 foco no aviso). Nenhuma decisão do usuário reaberta. |
| UX-E ([PO-031](../../ux/PO-031-lixeira-de-listas.md)) | **Aprovada** para a etapa 4 | As 9 decisões tomadas (L1 a L13), 35 critérios; R7 a R10 do plano tratados (linha reservada no topo do Início, cartão sem chevron e sem atenuar, data fixa em vez de contagem, lados opostos e acúmulo). Não contradiz a UX-D; o único ajuste pedido (acesso junto com o aviso) está decidido no 9.2. |
| B-1 ([benchmark](../../research/PO-031-benchmark-lixeira.md)) | **Aprovado** | Fontes com data; limites declarados ([Não verificado]); implicações separadas de decisões. |
| UI-0 (ícones 1.69.0) | **Aprovado com condição** | Conferido por script, mas não visto no navegador. A condição é a conferência visual antes de qualquer republicação (9.3). Falta `assets/icons/` (9.4). |

Conferido também: D-003 (nenhum caminho novo leva a outra lista; lixeira e "Editar lista" só voltam ao Início ou à mesma lista), D-004/D-020 (nenhum diálogo, nenhum "salvar"), D-021/D-037/D-041 (toda ação destrutiva com desfazer), visão §9 (vermelho só em apagar; prazo sem contagem regressiva; acesso sem número) e as regras de acessibilidade (44 px, ≥ 24 px entre ações opostas, sem tempo com leitor de tela, `accessibilityActions`).

**Correção deste plano:** a §1.5 e a demanda 4a diziam que o texto do contador do nome não existia. Ele existe no W-1 (`novaLista.nome.contador`, "{n}/40", §7.1, T8). O que falta é só aplicá-lo no protótipo (UI-3) e confirmar que vale na edição (W-3).

### 9.2 Decisões nos pontos deixados para o `lider-design`

1. **Selo "Modo foco" na linha de contagem (UX-D E1), também no MVP: aceito.** Motivos: é o arranjo já medido e aceito na variante (V2, plano PO-007-012 §5, +12 px no máximo); a linha de navegação não comporta "Sair da lista", selo e "Editar lista" a 360 dp; o selo não é ação e continua visível. **F2:** a F2 **não** testa o MVP-2. Ela roda num retrato do protótipo no estado do UI-0 (MVP aprovado + ícones finais), com o selo onde está hoje (9.3). O `pesquisador-design` não precisa mudar roteiro nem tarefas. Na rodada de validação depois da F2 (UX-D §7.4, UX-E §7.5, B-1 §7.3), ele inclui: se o botão "Editar lista" atrai toques na tarefa de corrigir um item, se o selo na nova posição é notado, e as tarefas de lixeira.
2. **"Desfazer" que acumula só na lixeira (UX-E L10): aceito, como variação da molécula restrita à lixeira.** Motivo: na UX-A o aviso novo substitui o anterior porque desfazer devolveria à lista algo apagado de propósito; na lixeira, desfazer só devolve **à lixeira** (custo de devolver demais: apagar de novo; custo de devolver de menos: perda definitiva). É a principal defesa contra o toque duplo da D-041. Limites: só "Apagar de vez" e "Esvaziar" acumulam; "Restaurar" não entra no acúmulo; sair da lixeira encerra o aviso. Em todos os outros lugares continua valendo "o aviso novo substitui" (UX-A D2). O DO-4 registra a variação "acumula" com essa restrição escrita em "quando usar".
3. **Acesso à lixeira junto com o aviso de lista apagada, e tocar nele encerra o aviso: aceito.** Motivos: a linha de 44 px reservada elimina o salto de layout (R7); o acesso surgindo ao lado do aviso "foi para a lixeira" ensina onde a lista ficou; quem usa leitor de tela, para quem o aviso não expira, também vê a ligação. Coerência com os dois níveis (D-PO-06): do ponto de vista da pessoa, a lista entra na lixeira quando o aviso termina, e tocar no acesso termina o aviso. Não há contradição com a UX-D 4.11. **Condição para o DO-4:** a linha de ações sempre presente não pode virar uma faixa vazia estranha no topo do Início sem lixeira; ela substitui parte do respiro superior atual, e a medição a 360 × 640 dp (100% e 130%) precisa mostrar que o Início não perde cartão visível em relação a hoje, ou dizer quantos perde.
4. **Texto do Início vazio: ajuste de texto dentro deste plano (W-3), sem esperar a P-06.** Motivo: depois da PO-029, o texto atual ("Nenhuma lista ainda. Crie a primeira abaixo.") fica falso no caso de apagar a última lista, e o critério 14 da PO-029 na UX-D exige um texto neutro. Um texto único (com e sem lixeira, primeiro uso ou não), sem "0 listas", não muda fluxo, não cria dado de exemplo e não toma nenhuma decisão da PO-030. Se a PO-030 entrar, ela parte desse texto e pode revê-lo. **Pergunta ao `product-owner` (registro, não bloqueia):** "No plano MVP-2, o `lider-design` vai trocar o texto do Início vazio ('Nenhuma lista ainda. Crie a primeira abaixo.') por um texto neutro único, que vale para o primeiro uso e para depois de apagar a última lista, e esconder a contagem '0 listas'. É só ajuste de texto: não muda fluxo, não cria dados de exemplo e não decide nada da PO-030. Você confirma que isso não conflita com a PO-030 e registra que, se a P-06 trouxer a PO-030 para o MVP, ela parte desse texto e pode revê-lo?"
5. **Risco R-1 da UX-E (apagar de vez e esvaziar sem confirmação): confirmo, a mitigação é suficiente e não há nova pergunta ao usuário.** Motivos: a decisão é do usuário (D-041) e tem base nas diretrizes (WCAG 3.3.4, Apple HIG, NN/g) desde que o desfazer seja real; a UX-E pôs cinco camadas dentro da decisão (lados opostos e pesos diferentes, "Esvaziar" no fim e só com 2 ou mais, nada tocável no canto superior direito, 300 ms de bloqueio, acúmulo) e o aviso não expira com leitor de tela. O risco residual (tocar em "Esvaziar" e sair da lixeira em menos de 1 s) é o mesmo já aceito para itens na UX-A. **Mas o usuário deve saber do achado**, como informação e não como pergunta: o B-1 não achou nenhum app que apague de vez ou esvazie sem confirmação; o design compensa com as camadas acima; a validação com pessoas fica para a rodada depois da F2. Ele pode rever a D-041 se quiser. **Condição para a engenharia (I7 da UX-E):** os textos só dizem "de vez" se a exclusão física for real (`secure_delete` ou equivalente), conferido pelo `seguranca-privacidade` e pelo `pentest-banco-dados` antes do lançamento.

### 9.3 F2: retrato do protótipo antes do UI-3 (substitui a regra da §1.4 sobre o link)
O UI-0 deixou o `Main.dc.html` no estado ideal para a F2: MVP aprovado, com os ícones finais (que o plano PO-007-012 §11.4 pedia que os participantes vissem na T1). O UI-3 vai mudar o Início (linha de ações) e o cabeçalho da lista (selo, botão novo), o que não pode entrar na F2. Por isso:
- **Antes de o UI-3 começar** (etapa 6), o usuário precisa: (a) abrir o protótipo no navegador e conferir os ícones (o UI-0 não foi visto); (b) republicar os dois links da F2 (MVP e variante) a partir desse estado, **ou** dizer que a F2 segue com os links atuais (ícones antigos). Recomendo também guardar esse estado com um commit, **só se ele autorizar**, para ter como refazer os links depois.
- Depois do UI-3, os links da F2 não são republicados até a F2 terminar.
- O UI-3 **não precisa** levar o MVP-2 para a variante de teste (`variante="caixa"`), mas não pode quebrá-la.
- A etapa 4 não depende disso; só o UI-3.

### 9.4 Pendência dos ícones em `assets/icons/`
`assets/icons/` e o `LICENSE` continuam na Lucide 0.460.0, diferente do protótipo e do app (1.69.0). **Quem troca: o `designer-ui`**, como já previa o plano PO-007-012 §11.4 (troca mecânica de arquivos de design). É uma tarefa separada, **UI-0b**, que roda em paralelo à etapa 4, porque mexe em arquivos que nem o W-3 nem o DO-4 tocam. O `design-ops` (que não altera o projeto) só corrige a documentação, dentro do DO-4. Se a sessão principal entender que `assets/` é configuração compartilhada do `tech-lead`, a mesma demanda vai para ele, sem mudar nada no resto.

### 9.5 Demanda final: `ux-writer` – W-3 Textos do MVP-2 (substitui a 4a)
- **Objetivo:** todos os textos visíveis e lidos pelo leitor de tela de PO-028, PO-029 e PO-031, mais o texto neutro do Início vazio.
- **Entradas:** regras comuns da §3; UX-D §4 e **§7.1** (lista de textos e limites); UX-E §4 e **§7.1**; B-1 §6.4 (termos do mercado em pt-BR); [guia de voz](../../conteudo/guia-de-voz.md), [glossário](../../conteudo/glossario.md), [textos do MVP](../../conteudo/PO-007-012-textos-mvp.md); este plano §9.2.
- **Entregável:** `docs/conteudo/PO-028-031-textos-mvp2.md` (chaves, lugar, limite e acessibilidade, no formato do W-1), glossário atualizado e linha no README de `docs/conteudo/`.
- **Inclui, no mínimo:** todos os textos das tabelas UX-D §7.1 e UX-E §7.1, com os limites de lá. Pontos de atenção:
  1. **Família de saídas coerente:** "Sair da lista" (lista → Início) continua; a saída de "Editar lista" diz "voltar à lista" e a da lixeira diz "voltar ao Início", no mesmo padrão (destino no texto), sem repetir "Sair da lista" para outro destino.
  2. **Avisos com corte no fim:** parte fixa antes do nome ("lixeira", "de vez"), 40 caracteres em 1 linha; anúncios até 60. Inclui as mensagens do acúmulo ("{n} listas apagadas de vez", singular e plural).
  3. **Prazo (D-040):** linha geral no tom do "pode" (sem "expira", "restam", "última chance"); data "até {dia} de {mês abrev.}", "até hoje", ano só se for outro ano. Textos finais (não são mais provisórios).
  4. **"De vez":** usar só se a exclusão for definitiva no aparelho (UX-E I7); registrar essa dependência para o `seguranca-privacidade`. Não usar "excluir" nem "permanentemente".
  5. **Início vazio (§9.2, ponto 4):** um texto neutro único, até 50 caracteres, sem "ainda", "primeira", comemoração ou lamento, apontando "Nova lista"; e o que substitui "0 listas" (esconder a linha ou texto próprio, de acordo com o DO-4).
  6. **Contador do nome:** já existe (W-1 `novaLista.nome.contador`, "{n}/40", anúncios em 30 e 40). Só confirmar que vale igual em "Editar lista" (chave própria ou a mesma) e, se o rótulo do campo mudar na edição, conferir a dica.
  7. **Linha "as mudanças valem na hora"** da edição: tranquiliza sem prometer "salvo" a cada toque (UX-D I2).
- **Pronto quando:** todos os textos das duas tabelas existem com chave, limite e rótulo acessível; nada culpa nem pressiona; o glossário tem um nome por coisa (lixeira, restaurar, apagar de vez, esvaziar); os textos que dependem de exclusão física estão marcados.

### 9.6 Demanda final: `design-ops` – DO-4 Componentes e padrões do MVP-2 (substitui a 4b)
- **Objetivo:** especificar em `docs/ui/` o que o UI-3 vai aplicar, reaproveitando o que existe (§1.6).
- **Entradas:** regras comuns da §3; UX-D §4 e **§7.2**; UX-E §4 e **§7.2**; `docs/ui/` inteiro; este plano §9.2.
- **Entregável (em `docs/ui/`):**
  1. **Cabeçalho da lista:** "Editar lista" à direita da linha de navegação, selo "Modo foco" na linha de contagem (reaproveitar a medição da V2), ≥ 24 px até "Sair da lista"; medição a 360 dp com 100%, 115% e 130% e o ponto em que o botão desce para uma linha própria; compacto sem o botão.
  2. **Formulário da lista** com modos "criar" e "editar" (sem barra inferior, linha "valem na hora", prévia com contagem real, divisória ≥ 32 px e "Apagar lista" escondido com teclado aberto); contador deixa de ser "provisório" (D-033).
  3. **Botão, tom `danger`:** regra ampliada para "ações de apagar com desfazer: item, lista, apagar de vez, esvaziar"; nunca para erro, cobrança ou prazo.
  4. **Aviso com ação:** posição no Início (acima de "Nova lista") e na lixeira (sem barra inferior, acima da área segura); variação **"foco ao aparecer"** só depois de troca de tela ou quando o elemento focado some sem vizinho (UX-D E9, UX-E C3); variação **"acumula"** só na lixeira, com a restrição do §9.2 ponto 2 escrita em "quando usar"; mensagens novas.
  5. **Início:** linha de ações de 44 px sempre presente, com o acesso "Lixeira" à direita e posição fixa reservada para o futuro "Sobre" (sem desenhá-lo); **condição do §9.2 ponto 3** (medição de quantos cartões cabem a 360 × 640 dp, 100% e 130%, antes e depois); estados com e sem lixeira; Início vazio sem "0 listas".
  6. **Lixeira:** organismo (saída, título, linha do prazo, cartões, divisória e "Esvaziar" só com 2+, estado vazio) e molécula "cartão de lista na lixeira" (sem chevron, corpo não tocável, linha secundária, linha de ações "Restaurar" `secondary` / "Apagar de vez" `text danger` em lados opostos, quebra com fonte ampliada sem ficar na mesma coluna, 300 ms de bloqueio); contraste AA medido.
  7. **Ícones:** atualizar `docs/ui/frontend/assets.md` §1 e §3 e `docs/ui/atomos/icone.md`: versão **decidida pelo usuário** (caminho A, `lucide-react-native` 1.69.0, CLAUDE.md), não mais "aguarda o usuário"; lixeira `trash`. Não mexer em `assets/icons/` (UI-0b).
  8. **Limites de caracteres** de cada espaço novo, conferidos com os da UX-D §7.1 e UX-E §7.1; divergência volta para mim (o W-3 roda em paralelo).
- **Pronto quando:** cada componente tem anatomia, medidas por token, estados, acessibilidade e "quando usar"; as medições a 360 × 640 dp (100% e 130%, com e sem teclado) mostram que nada é cortado nem fica sob o teclado; os documentos de ícones dizem a versão decidida.

### 9.7 Demanda: `designer-ui` – UI-0b `assets/icons/` na versão fixada (paralelo à etapa 4)
- **Objetivo:** deixar `assets/icons/` igual ao app e ao protótipo: os 10 SVGs de lista (`shopping-cart`, `briefcase`, `plane`, `book-open`, `house`, `heart`, `dumbbell`, `graduation-cap`, `pill`, `gift`) e o `LICENSE` da **Lucide 1.69.0**.
- **Entradas:** `CLAUDE.md` (Plataforma e stack; Arquivos), `docs/ui/frontend/assets.md` §2 e §3, D-032 (licença ISC + trecho MIT do Feather).
- **Como:** pegar os SVGs e o `LICENSE` da mesma versão (pacote `lucide-static@1.69.0` ou a *tag* 1.69.0 do repositório oficial) e conferir por script contra os desenhos de `lucide-react-native` 1.69.0 do app, como no UI-0. Mesmos nomes de arquivo de hoje; não mexer no protótipo nem no app.
- **Pronto quando:** os 10 SVGs e o `LICENSE` são os da 1.69.0, conferidos por script; o `LICENSE` tem o aviso ISC e o trecho MIT do Feather; lista do que mudou na resposta (para o DO-5).

### 9.8 O que está liberado e o que fica
- **Liberado agora, em paralelo:** W-3 (`ux-writer`), DO-4 (`design-ops`) e UI-0b (`designer-ui`). Os três mexem em pastas diferentes. Conflito de limite entre W-3 e DO-4 volta para mim (etapa 5).
- **Nada volta ao `analista-ux`.** Os pontos 1 a 3 do 9.2 confirmam o que as análises já dizem.
- **Para o usuário (via sessão principal):** (a) **informação, não pergunta:** o achado do B-1 sobre a D-041 e a mitigação (9.2, ponto 5); (b) antes do UI-3: conferir os ícones no navegador e republicar (ou não) os links da F2 a partir do estado UI-0, e autorizar ou não um commit desse estado (9.3); (c) opcional: a conferência em aparelho do B-1 §7.2 (UX-E pergunta 1); (d) a P-06 continua aberta e não bloqueia.
- **Para o `product-owner`:** a pergunta do 9.2, ponto 4 (registro); R13 (UX-D pergunta 4: "Exportar esta lista", se vier, entra acima da divisória de "Apagar lista").
- **Para o `pesquisador-design`:** a F2 segue sem o MVP-2 (9.3); incluir na rodada depois da F2 os pontos do 9.2, ponto 1, e a validação da UX-E §7.5.
- **Para o `tech-lead` (quando chegar a vez dele):** UX-D §7.5 e UX-E §7.4, mais a condição de exclusão física (9.2, ponto 5) e o Dt5 da UX-D (fechar o teclado ao rolar no iOS, que vale também para o MVP atual).

### 9.9 Delegação ao Ollama nesta etapa
Revisão ortográfica da §9.2 (uma chamada): **inútil**, devolveu os trechos idênticos como "correção" (mesmo padrão relatado pelo `analista-ux`). Descartada; reli eu mesmo. Decisões, pareceres e demandas não foram delegados.
