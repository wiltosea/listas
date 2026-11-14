# Plano de design – MVP: regras revisadas (PO-007 a PO-012) + variante de teste da caixa de entrada

- **Histórias:** PO-007 (desfazer), PO-008 (caminho visível para editar e apagar + dica), PO-009 (pendentes no Início), PO-010 (retorno ao concluir e Concluídos recolhível), PO-011 (cor e ícone padrão variados), PO-012 (limpar concluídos e recomeçar lista). Critérios-chave em [backlog.md](../../produto/backlog.md), seção "Histórias novas". Regras em [decisoes.md](../../produto/decisoes.md), "Regras vigentes revisadas" (D-020 a D-026).
- **Também neste plano:** a **variante de TESTE** da caixa de entrada só de escrita (D-023), usada **só na F2** (tarefa T2). É um artefato de pesquisa, separado da versão do MVP. Plano da F2: [PO-018](PO-018-pesquisa-primaria-f2.md).
- **Status:** **aprovado para engenharia** (revisão final de design, etapa 9, em 2026-11-05; §11). Próximo: `tech-lead`. Pendências do usuário antes do `tech-lead` e antes da F2 na §11.4.
- **Criado em:** 2026-11-05 · **Autor:** `lider-design`

## 1. Decisões de coordenação

### 1.1 As histórias completas vêm antes da análise de UX (etapa 0)
Os critérios-chave do backlog bastam para planejar, mas não para o `analista-ux` escrever critérios de aceite de UX: falta, por exemplo, dizer se itens concluídos podem ser editados, se "Recomeçar lista" fica disponível com zero concluídos, ou o que conta como cor "em uso" quando não há como apagar uma lista. O processo do backlog também diz que o arquivo da história é criado quando o item passa a "pronto para análise". **Pedido ao `product-owner`:** escrever PO-007 a PO-012 em `docs/produto/historias/` (podem ser curtas; os critérios-chave já estão escritos) e marcar no backlog "pronto para análise". A **variante de teste** entra como critério da história PO-018 (ver plano da F2), e não numa história de MVP, porque não é funcionalidade do app.

### 1.2 Três análises de UX, não uma
- **UX-A – Dentro da lista** (PO-007, PO-008, PO-010, PO-012): as quatro mexem na mesma tela e dividem componentes (aviso com desfazer, item em edição, seção Concluídos). Analisar juntas evita decisões contraditórias.
- **UX-B – Início e Nova lista** (PO-009, PO-011): telas diferentes, pequenas, independentes da UX-A. **Roda em paralelo à UX-A** (arquivos diferentes).
- **UX-C – Variante de teste da caixa de entrada** (D-023): depende da UX-A (usa o mesmo campo de novo item e o mesmo aviso). Roda **depois da UX-A** e em paralelo ao texto e aos componentes do MVP. Fica num documento separado para que nada da variante vaze para o MVP.

### 1.3 `docs/ui/`: sim, o `design-ops` cria a base a partir do protótipo antes de o `designer-ui` mexer
Motivo: o MVP traz de 5 a 7 componentes novos (aviso com desfazer, edição no lugar com "Apagar", dica de primeiro uso, cabeçalho de seção recolhível, ações em lote, contagem de pendentes no cartão). Sem a base documentada (tokens, componentes e padrões atuais), cada componente novo seria desenhado sem referência e o protótipo viraria a única fonte. Regras:
- **DO-1 (base)** só começa **depois** que o `design-ops` terminar a análise de framework em `docs/ui/frontend/` (mesmo agente; não repetir nem mexer nessa análise). É independente da UX e **roda em paralelo à UX-A e à UX-B**.
- A base é **independente de framework** (tokens e componentes descritos em termos de valor e comportamento); o mapeamento para o framework entra quando o usuário escolher (D-019).
- **DO-2 (componentes novos)** precisa da UX-A, da UX-B e da DO-1. **DO-3 (registro)** vem depois do `designer-ui`.

### 1.4 Texto e componentes em paralelo, com limite de caracteres
Depois da UX-A/UX-B, o `ux-writer` (W-1) e o `design-ops` (DO-2) rodam **em paralelo**. Para não haver texto que não cabe: o DO-2 declara o limite de caracteres de cada espaço de texto dos componentes novos; o W-1 escreve dentro dos limites que a UX-A já indicar e marca os textos que podem ficar longos. Conflito entre os dois volta para mim (seção 5).

### 1.5 Variante de teste: separada e marcada
- A variante só existe no protótipo, em **um arquivo de entrada próprio** (ex.: `prototipo/VarianteCaixaEntrada.dc.html`, que abre `Main` com uma propriedade que liga a caixa de entrada). Os arquivos do MVP (`Main`, `Lista`, `NovaLista`) **nunca** mostram a caixa de entrada.
- A variante não entra no design system: o DO-3 registra como "protótipo de teste (D-023), fora do MVP".
- D-003 continua valendo sem exceção (D-023). Nada do MVP pode depender da variante.

### 1.6 Necessidades da F2 que o protótipo precisa atender
O protótipo atualizado é o material de teste da F2 (T1–T5). Por isso o `designer-ui` também entrega:
- **Recomeço limpo** para cada participante: recarregar a página volta ao estado inicial (o protótipo não grava nada; manter assim) e a dica de primeiro uso aparece de novo.
- **Dados iniciais** que permitam as tarefas: ao menos uma lista além de "Mercado" com itens pendentes (para a T6, se mantida) e nenhum dado pessoal.
- **Dois links publicados** (MVP e variante). A publicação no claude.ai é feita pelo usuário (seção 6).

## 2. Sequência

| Ordem | Etapa | Agente | Depende de | Paralelo com |
|---|---|---|---|---|
| 0 | Histórias PO-007 a PO-012 (e critério da variante na PO-018) | `product-owner` | — | F2-1, N-1 (outros planos); análise de framework (em andamento) |
| 1a | **UX-A** Dentro da lista | `analista-ux` | 0 | UX-B, DO-1 |
| 1b | **UX-B** Início e Nova lista | `analista-ux` | 0 | UX-A, DO-1 |
| 1c | **DO-1** Base de `docs/ui/` a partir do protótipo | `design-ops` | fim da análise de framework | UX-A, UX-B |
| 2 | Conferência da UX (A e B) | `lider-design` | 1a, 1b | — |
| 3a | **W-1** Textos do MVP | `ux-writer` | 2 | DO-2, UX-C |
| 3b | **DO-2** Componentes e padrões novos | `design-ops` | 2, 1c | W-1, UX-C |
| 3c | **UX-C** Variante de teste da caixa de entrada | `analista-ux` | 2 (UX-A aprovada) | W-1, DO-2 |
| 4 | Conferência de W-1, DO-2 e UX-C | `lider-design` | 3a, 3b, 3c | — |
| 5 | **W-2** Textos da variante (só se a UX-C não coube no W-1) | `ux-writer` | 3c | UI-1 |
| 6 | **UI-1** Protótipo do MVP | `designer-ui` | 4 | W-2 |
| 7 | **UI-2** Variante de teste no protótipo | `designer-ui` | 6, 5 | — |
| 8 | **DO-3** Registro do que mudou | `design-ops` | 7 | — |
| 9 | Revisão final de design | `lider-design` | 8 | — |

Se o `analista-ux` der parecer "Não recomendado" ou deixar pergunta em aberto em qualquer item, a sessão principal leva ao usuário antes de seguir (CLAUDE.md).

## 3. Demandas

### Regras comuns
- Ler `CLAUDE.md` (regras de produto revisadas), [decisoes.md](../../produto/decisoes.md) (D-020 a D-026, "Regras vigentes revisadas"), as histórias PO-007 a PO-012, [parecer de UX da PO-001](../../ux/PO-001-parecer-regras-tdah.md) (itens 1 a 5.5, seção 6 "não fazer", observações finais) e `prototipo/Main.dc.html`.
- Nada que contrarie a seção 9 da [visão](../../produto/visao.md) (sem culpa, sem *streaks*, sem vermelho de atraso, sem configuração obrigatória) nem o parecer de privacidade §5.2.
- Android primeiro, sem quebrar o iOS: indicar onde o comportamento difere (ex.: *snackbar* nativo no Android, componente próprio no iOS, sem "agitar para desfazer").
- **Ollama:** só extração literal curta e revisão ortográfica (classificação e resumo erraram na PO-001; ver plano PO-001, seção 6). Registrar na resposta.

### 0 – `product-owner`: histórias completas
- **Objetivo:** dar base de critérios de produto para a UX.
- **Entregável:** `docs/produto/historias/PO-007` a `PO-012` (curtas) e, na PO-018, um critério sobre a variante de teste (só no protótipo, só para a T2, não é funcionalidade do MVP).
- **Pontos que a história precisa fechar (produto, não UX):** itens concluídos podem ser editados e apagados? · "Limpar concluídos" apaga os itens (com desfazer) e "Recomeçar lista" desmarca todos (confirmar) · a contagem de PO-009 inclui só pendentes (sem "X de Y") · em PO-011, cor e ícone ciclam de forma independente e "em uso" = usado por alguma lista existente.
- **Pronto quando:** as seis histórias existem com critérios de aceite e o backlog marca "pronto para análise".

### 1a – `analista-ux`: UX-A Dentro da lista (PO-007, PO-008, PO-010, PO-012)
- **Objetivo:** análise de UX e critérios de aceite de UX para a tela "Dentro da lista" com as regras revisadas.
- **Entradas:** regras comuns + `docs/research/PO-001-pesquisa-tdah-mercado.md` §4.2.4 e §4.2.5; P2 §4.7 (COGA).
- **Entregável:** `docs/ux/PO-007-012-dentro-da-lista.md` (e linha no `docs/ux/README.md`), com fluxos, estados e critérios de aceite de UX **por história**, e parecer por história.
- **Decisões que a análise precisa tomar (com motivo):**
  1. **Aviso com desfazer:** tempo mínimo de exibição (o backlog delega ao `analista-ux`) e se ele espera a interação quando o leitor de tela está ativo (WCAG 2.2.1); o que acontece com vários apagamentos seguidos (substitui ou acumula); posição com o teclado aberto e o campo de novo item visível (adição rápida, D-005); como "Desfazer" é anunciado e alcançado pelo leitor de tela; ao sair da lista, a exclusão vale e o aviso some (critério da PO-007).
  2. **Tocar no texto edita:** convivência com "tocar em qualquer item fecha um item aberto" (D-006): o primeiro toque fecha ou já edita? · separação entre o alvo de concluir (círculo de 44px) e o de editar, para evitar edição ou conclusão sem querer · onde fica "Apagar" dentro da edição · botão voltar do Android durante a edição (salvar ou cancelar; decisão pedida na PO-008) · "Escape cancela" do protótipo não tem equivalente no toque: o que substitui · edição de item concluído (conforme a história).
  3. **Dica de primeiro uso:** quando aparece (ex.: ao existir o primeiro item), onde, como se dispensa, não volta, como o leitor de tela a recebe, e a retirada do texto fixo do rodapé.
  4. **Concluir:** quanto tempo a marcação fica visível antes de o item mudar de lugar; comportamento com "remover animações" (Android) e "Reduzir movimento" (iOS); anúncio ao leitor de tela; para onde volta um item desmarcado; seção recolhível com contagem no título e estado lembrado por lista; contraste do texto concluído com folga acima do AA (hoje cerca de 4,7:1).
  5. **Limpar concluídos e recomeçar lista:** onde ficam (sem menu nem atalho que leve a outra lista, D-003), estado quando não há concluídos ou nenhum item, desfazer em lote, `accessibilityActions`.
  6. **Estados:** lista vazia, tudo concluído, texto longo (2+ linhas), lista longa com rolagem, teclado aberto.
  7. **O que validar na F2:** T3, T4 e T5 (critério de sucesso de cada uma com o protótipo novo), para o `pesquisador-design` usar no F2-2.
- **Pronto quando:** as decisões 1 a 7 estão tomadas ou levadas ao usuário como pergunta; cada história tem critérios de aceite de UX verificáveis; dependências de texto (`ux-writer`) e de componente (`design-ops`) listadas, com o limite de caracteres sugerido para aviso, dica e rótulos.

### 1b – `analista-ux`: UX-B Início e Nova lista (PO-009, PO-011)
- **Objetivo:** análise de UX e critérios de aceite de UX para o cartão do Início e a pré-seleção na criação.
- **Entregável:** `docs/ux/PO-009-011-inicio-e-nova-lista.md` (e linha no índice).
- **Decisões:** formato da contagem de pendentes (singular, plural, zero) e diferença entre "lista sem itens" e "tudo feito" · se a barra de progresso fica, muda ou sai (ela mede o feito, não o que falta; D-024 pede tom neutro) · rótulo do cartão para o leitor de tela · regra visível da pré-seleção de cor e ícone (PO-011) e se a pessoa percebe que pode trocar · texto longo no nome da lista e muitas listas.
- **Pronto quando:** critérios de aceite de UX por história, parecer, e T1 (escolha de cor e ícone) e T6 (pendentes) com o que observar na F2.

### 1c – `design-ops`: DO-1 base de `docs/ui/` a partir do protótipo
- **Objetivo:** documentar o que o protótipo já usa, antes de qualquer mudança.
- **Restrição:** só depois de terminar a análise de framework; **não** alterar `docs/ui/frontend/`.
- **Entradas:** `prototipo/Main.dc.html`, `CLAUDE.md` (seção Visual), `assets/icons/`.
- **Entregável:** `docs/ui/README.md`, tokens (cores, incluindo as 5 cores das listas e o contraste de cada uma; tipografia; espaçamento; raios; áreas de toque), componentes atuais (cartão de lista, linha de item, campo de novo item, botão principal, seletor de cor e de ícone, cabeçalho da lista, seção Concluídos) e padrões atuais (deslize, adição rápida, sair da lista). Independente de framework; estruturar as cores para permitir o modo escuro depois (PO-014), sem desenhá-lo agora.
- **Pronto quando:** tudo o que aparece nas três telas do protótipo está documentado com valores tirados do código; contrastes medidos; inconsistências do protótipo listadas (sem corrigir).

### 3a – `ux-writer`: W-1 textos do MVP
- **Objetivo:** todos os textos novos ou alterados de PO-007 a PO-012, visíveis e lidos pelo leitor de tela.
- **Entradas:** UX-A e UX-B aprovadas; textos atuais do protótipo; parecer de privacidade §5.2 (frases); visão §9, princípio 10 (linguagem adulta e neutra).
- **Entregável:** criar `docs/conteudo/` (README, glossário com os termos atuais e novos) e um documento de textos do MVP com: aviso de apagar e "Desfazer" (item e lote), dica de primeiro uso, rótulos da edição e de "Apagar", título "Concluídos" com contagem, anúncio ao concluir, "Limpar concluídos", "Recomeçar lista" (linguagem neutra, sem culpa), contagem de pendentes no Início (singular, plural, zero, lista vazia), rótulos de acessibilidade e `accessibilityActions`. Indicar o comprimento de cada texto e uma versão curta quando houver risco de não caber.
- **Se a UX-C já estiver aprovada:** incluir os textos da variante numa seção separada, marcada "só protótipo de teste (D-023)", e o W-2 deixa de existir.
- **Pronto quando:** cada texto pedido pela UX-A/UX-B tem versão final, rótulo de acessibilidade e limite respeitado; nenhum termo novo sem entrada no glossário.

### 3b – `design-ops`: DO-2 componentes e padrões novos
- **Objetivo:** especificar o que o `designer-ui` vai aplicar, consistente com a base (DO-1).
- **Entradas:** DO-1, UX-A, UX-B.
- **Entregável:** em `docs/ui/`, especificação de: aviso com ação (desfazer), posição com o teclado aberto, Android × iOS · linha de item em edição com "Apagar" · dica de primeiro uso · cabeçalho de seção recolhível com contagem · ações em lote da lista (onde a UX-A decidir) · contagem de pendentes no cartão (e o destino da barra de progresso) · transição de concluir com a alternativa sem movimento · novo token para o texto concluído com contraste com folga. Para cada espaço de texto, o **limite de caracteres**.
- **Pronto quando:** cada componente tem estados (padrão, pressionado, foco, desabilitado quando houver), medidas, tokens, área de toque ≥ 44px, contraste AA e comportamento de acessibilidade; nada contradiz a UX-A/UX-B.

### 3c – `analista-ux`: UX-C variante de teste da caixa de entrada (D-023)
- **Objetivo:** desenhar o fluxo da variante só para a T2 da F2, sem mexer no MVP.
- **Entradas:** UX-A aprovada; [parecer de UX PO-001](../../ux/PO-001-parecer-regras-tdah.md) item 2(b); relatório §3.4 (T2); plano da F2 (PO-018).
- **Entregável:** `docs/ux/PO-018-variante-caixa-de-entrada.md`. Precisa definir: como a pessoa anota de dentro de uma lista **sem ver o conteúdo de nenhuma outra lista** (só escrita); o retorno de que foi guardado; como a caixa aparece no Início; como distribuir um item para uma lista; o que acontece com o que não foi distribuído; o que observar na T2 e o critério de sucesso.
- **Restrições:** nada de atalho para outra lista (a caixa não é uma lista navegável de dentro do modo foco); não mudar nenhuma decisão da UX-A.
- **Pronto quando:** fluxo, estados e critérios de aceite da variante; diferença em relação ao MVP descrita em uma lista curta; parecer.

### 5 – `ux-writer`: W-2 textos da variante (condicional)
- Só se o W-1 não incluiu a variante. Textos da UX-C (nome da caixa, rótulos, retorno, acessibilidade) em seção separada, marcada "só protótipo de teste (D-023)". Pronto quando cobre tudo o que a UX-C pede.

### 6 – `designer-ui`: UI-1 protótipo do MVP
- **Objetivo:** aplicar PO-007 a PO-012 em `prototipo/`.
- **Entradas:** UX-A, UX-B, W-1, DO-1, DO-2 (aprovados).
- **Entregável:** `Main.dc.html` (e arquivos de entrada, se precisar) com: aviso com desfazer (item e lote), tocar no texto para editar com "Apagar", deslize mantido como atalho, dica de primeiro uso (rodapé fixo removido), concluir com retorno e alternativa sem movimento (pode ser um interruptor só de demonstração, fora da tela do app), Concluídos recolhível com contagem, limpar concluídos e recomeçar lista, pendentes no Início, cor e ícone padrão variados. Mais as necessidades da F2 (seção 1.6): recarregar = estado inicial, dica volta ao recarregar, dados iniciais sem dado pessoal.
- **Pronto quando:** cada critério de aceite de UX da UX-A e da UX-B pode ser demonstrado no protótipo; textos idênticos ao W-1; nenhum vestígio da caixa de entrada nos arquivos do MVP; lista do que não dá para simular no protótipo (ex.: leitor de tela real, botão voltar do Android) para a revisão.

### 7 – `designer-ui`: UI-2 variante de teste
- **Entregável:** arquivo de entrada próprio (ex.: `prototipo/VarianteCaixaEntrada.dc.html`) e a variante ligada só por propriedade; `canvas.json` com o quadro marcado "Variante de teste F2 (D-023)". Os arquivos do MVP continuam sem caixa de entrada.
- **Pronto quando:** a UX-C pode ser demonstrada só pela variante; o MVP não mudou entre UI-1 e UI-2 (conferir).

### 8 – `design-ops`: DO-3 registro
- Atualizar `docs/ui/` com o que o UI-1 aplicou de fato (diferenças em relação ao DO-2) e registrar a variante como "protótipo de teste, fora do design system". Pronto quando `docs/ui/` e o protótipo batem.

### 9 – `lider-design`: revisão final
- Conforme o papel: aderência às histórias, à UX e aos textos; consistência com `docs/ui/`; 44px, contraste AA, estados, acessibilidade, Android e iOS. Conferir também os itens da seção 1.6 (prontidão para a F2). Parecer: Aprovado para engenharia / Ajustes necessários.

## 4. Riscos e dependências
- **DO-1 atrasa** se a análise de framework demorar: a UX-A e a UX-B não esperam; só o DO-2 espera.
- **Conflito de gestos:** tocar no texto para editar × tocar para fechar um item aberto × tocar no círculo para concluir. É o ponto de UX mais arriscado (toques acidentais); a UX-A decide, a T3 e a T4 da F2 validam.
- **Aviso com desfazer × teclado aberto × campo de novo item:** risco de cobrir o campo ou o próprio aviso ficar escondido pelo teclado.
- **Vazamento da variante para o MVP:** mitigado pela separação de arquivos (1.5) e conferido na revisão.
- **Limites do protótipo:** leitor de tela, botão voltar e "reduzir movimento" não são reproduzidos com fidelidade no canvas; ficam como critérios para a engenharia e o `qa-mobile`.
- **Prazo da F2:** o F2-2 (tarefas finais) depende da revisão final (etapa 9). Ver plano [PO-018](PO-018-pesquisa-primaria-f2.md).

## 5. Conflitos e decisões
| Data | Conflito | Decisão | Motivo | Quem ajusta |
|---|---|---|---|---|
| 2026-11-05 | Criar `docs/ui/` agora ou deixar para depois do protótipo? | Criar a base (DO-1) **antes** do UI-1, depois da análise de framework, em paralelo à UX. | O MVP traz de 5 a 7 componentes novos; sem base, o protótipo vira a única fonte. | `design-ops` |
| 2026-11-05 | Variante de teste numa história do MVP ou da F2? | Critério na **PO-018** (F2), análise e protótipo separados. | D-023: D-003 vale sem exceção; a variante é material de pesquisa. | `product-owner`, `analista-ux`, `designer-ui` |
| 2026-11-05 | Cabeçalho de "Dentro da lista" ainda tem "X de Y concluídos" e barra; a UX-B tirou os dois do cartão do Início (UX-B P-3; UX-A pergunta 3). | **Consistência de design, decidida aqui:** o cabeçalho usa **a mesma linha de contagem do cartão** (mesmos textos do W-1 para ≥ 1 pendente, "tudo concluído" e "sem itens"), **sem barra**. A linha existe sempre (não aparece e some), não é região viva (os anúncios de concluir e apagar já informam) e o W-1 reescreve as mensagens do corpo da lista (lista vazia e "tudo concluído") para não repetirem a linha do cabeçalho ao pé da letra. O átomo "Barra de progresso" sai do MVP. | Duas telas não podem falar línguas diferentes sobre o mesmo dado; D-024 e visão §9 (sem medir o feito como cobrança); a barra anda para trás a cada item adicionado; cabeçalho mais baixo ajuda no I1 da UX-A. Não cria regra de produto nova: aplica D-024 à outra tela onde o mesmo dado aparece. O PO só registra (§8.4). | `ux-writer` (W-1), `design-ops` (DO-2), `designer-ui` (UI-1) |
| 2026-11-05 | UX-B D-3 (foco inicial no campo de nome da Nova lista) pedia decisão do `lider-design`. | **Aceito, com condição:** a linha "cor e ícone já vêm escolhidos" tem de continuar visível com o teclado aberto a 360 × 640 dp (ex.: logo abaixo do campo de nome). Se o DO-2 mostrar que não cabe, o foco inicial sai e fica como está hoje. | Tira um toque do caminho principal da T1, mas não pode esconder justamente o que a T1 observa (se a pessoa lê a linha e troca cor e ícone). | `design-ops` (DO-2) mede; `designer-ui` aplica |
| 2026-11-05 | Inconsistências I-01 a I-16 do DO-1 aguardavam decisão. | **Aceitas as sugestões do `design-ops`** para I-01 (um só título 28/34), I-02 (3 níveis de texto), I-04 ("+" desativado de verdade e anunciado com campo vazio, `opacity.disabled` 0,4), I-05 (borda do campo `#6B7180`), I-06, I-07, I-08, I-09, I-10 (Lucide, traço 2, `trash`), I-11 (prévia = cartão sem toque), I-12 (sai `surface-done`; o estado é dado por círculo, riscado e seção), I-13, I-14 e I-16. I-03 e I-15 já estão cobertas pela UX-A (D14) e pela UX-B (C-1). **Não decidido aqui:** estratégia de ícones (versão do pacote e troca dos SVGs de `assets/icons/`), que mexe no CLAUDE.md ("Lucide v0.460.0") e vai ao usuário. | Consistência do design system, sem efeito em regra de produto; I-01 e I-08 também baixam o cabeçalho (I1). | `design-ops` (DO-2 especifica); `designer-ui` (UI-1 aplica) |
| 2026-11-05 | Dados iniciais da F2 × T1 (UX-B I-6): o protótipo já traz "Mercado". | Dados iniciais **sem "Mercado"**, combinados entre `designer-ui` (UI-1) e `pesquisador-design` (F2-2), com as restrições da §8.3. | A T1 pede para criar "Mercado"; dois "Mercado" confundem e mudam a pré-seleção. | `designer-ui`, `pesquisador-design` |
| 2026-11-05 | W-1 (T4) troca o rótulo "Recomeçar lista" por **"Desmarcar todos"**; o DO-2 já usou o nome novo; UX-A, histórias e CLAUDE.md citam o antigo. | **Aprovado "Desmarcar todos"** como texto da tela (botão, `accessibilityAction`, aviso). "Recomeçar lista" continua como **nome interno** da funcionalidade (título da PO-012, D-021). Regra: onde o documento cita o **rótulo da tela** (entre aspas, como botão), passa a "Desmarcar todos"; onde nomeia a funcionalidade, pode ficar. Lista de onde atualizar na §10.2. | O rótulo diz o efeito (nada é apagado), combina com "Desmarcar {item}" e com o aviso "3 itens desmarcados", e responde à dúvida que a própria UX-A levantou (7.1, [Opinião]). Não muda regra de produto: D-021 e PO-012 seguem iguais. | `analista-ux` (UX-A), `product-owner` (PO-012 e backlog, opcional), sessão principal (CLAUDE.md, opcional) |
| 2026-11-05 | DO-2 criou o **cabeçalho compacto** com teclado aberto, que esconde a linha de contagem e o selo "Modo foco"; o §5 dizia "a linha existe sempre". | **Aceito o cabeçalho compacto.** Esclarecimento do §5: "existe sempre" quer dizer **independente do estado dos dados** (a linha não aparece e some conforme há ou não pendentes). Esconder a linha **enquanto o teclado está aberto** é um modo de layout, não um estado de dado, e não contradiz o §5. Condições: (a) o item em edição e o item recém-adicionado continuam visíveis acima do teclado depois da troca normal → compacto (sem pular para fora da vista); (b) o nome da lista fica sempre visível (1 linha + "…"); (c) a troca segue a abertura do teclado, sem animação própria. | Medição do DO-2 (padroes §9.1): com o cabeçalho normal sobram 0 a 1 linha com o aviso; com o compacto, 2 a 3. A UX-A (I1) já sugeria isso. Contagem e selo não são ação; os anúncios de concluir/apagar cobrem o leitor de tela; a linha volta ao fechar o teclado. | `designer-ui` (UI-1 aplica e simula com o foco em campo); `design-ops` (DO-3 registra a condição a) |
| 2026-11-05 | Linha "pode trocar" da Nova lista: o W-1 deu texto longo (48) e curto (39); o DO-2 recomendou o curto. | **Versão curta é a final:** "Cor e ícone já escolhidos. Pode trocar." | O longo vai para 2 linhas a partir de ≈ 106% de fonte e, em 2 linhas, some atrás do teclado na navegação de três botões, que é a condição do foco inicial (§5). O curto fica em 1 linha até ≈ 130%. É texto do próprio W-1; não precisa nova rodada. | `ux-writer` (marca a curta como final), `designer-ui` (aplica) |
| 2026-11-05 | Quatro decisões visuais tomadas pelo DO-2 sem pedido explícito. | **Aceitas as quatro:** (1) número da contagem com o mesmo peso da linha; (2) "Concluídos (n)" em caixa normal; (3) check Lucide 18 com traço 2; (4) pressionado só com opacidade 0,7, sem *ripple*, nos dois sistemas. | (1) D-024 e UX-B (peso era opcional): tom neutro, número já vem primeiro. (2) Convenção do glossário §5; caixa alta pesa a leitura e o `text.overline` saiu de uso. (3) Consequência da I-10 (traço 2 decidido); a 14 o traço 2 fica fino; cabe no círculo de 24 e o contraste do check segue o da cor da lista (≥ 3:1). (4) Consequência da I-14 (decidida); a linguagem visual não é Material e o framework recomendado é `StyleSheet` puro. **Ressalva:** se o usuário escolher um framework Material (P-01), rever o *ripple* no Android; o `qa-mobile` confere se o retorno ao toque é perceptível. | `design-ops` (já feito); `designer-ui` aplica |
| 2026-11-05 | W-1 §12.2: rótulo do item sem "pendente"/"concluído"; a UX-A falava em "texto do item e seção". | **Aceita a proposta do W-1:** rótulo = texto do item; o estado vem do papel `checkbox` ("marcado"/"não marcado"). | Repetir o estado no rótulo faz o leitor de tela falar duas vezes; o cabeçalho "Concluídos" na ordem de leitura já dá a seção. Atende ao objetivo da UX-A. | `analista-ux` registra na UX-A (junto da troca do rótulo) |
| 2026-11-05 | UX-C × cabeçalho compacto do DO-2: a UX-C pôs o botão da caixa na linha de navegação do cabeçalho **normal**, mas com o teclado aberto (o momento da T2b: a pessoa está digitando itens quando lembra de outra coisa) vale o cabeçalho **compacto**, onde não cabem "Sair da lista" + botão da caixa + ladrilho + nome (≈ 127 + ≈ 130 de 320). | **Na variante, o cabeçalho compacto é "Sair da lista" à esquerda + botão da caixa (ícone + texto) à direita, em 1 linha de 44**; ladrilho e nome ficam ocultos enquanto o teclado está aberto (só na variante). Altura igual à do compacto do MVP (61), sem efeito no I1. Entra na lista de diferenças da UX-C §6.2 (item 8). | O botão da caixa precisa estar visível justo com o teclado aberto, senão a T2b mede um defeito de desenho e não o conceito (UX-C I1). O nome é contexto e volta ao fechar o teclado; os itens visíveis mostram a lista. Manter a altura igual evita mudar o espaço de itens entre T2a e T2b. | `analista-ux` (ajuste na UX-C), `designer-ui` (UI-2), `design-ops` (DO-3, como protótipo de teste) |
| 2026-11-05 | UX-C pergunta 5: selo "Modo foco" na linha de contagem **só na variante** (V2). | **Aceito.** | O selo continua visível nas duas condições; muda só a posição, numa linha que já existe, com até +12 px medidos. Tirá-lo seria a diferença maior. No modo compacto ele some nas duas condições. | `designer-ui` (UI-2 mede os +12 px) |
| 2026-11-05 | Textos da variante: cabem no W-1 ou é preciso o W-2? | **W-2 é necessário.** | O W-1 rodou em paralelo à UX-C e não tem os textos da variante (como previsto na §9); a UX-C §7.1 pede 16 textos novos. | `ux-writer` (W-2) |
| 2026-11-05 | DO-3 D3-1: no UI-1, só cores e opacidades viraram variáveis CSS; espaço, raio, tipografia e tamanhos seguem em px literal (com os valores certos). | **Aceito como está para a F2.** I-13 fica "aplicada em parte, aceita". Completar as variáveis só se o protótipo continuar como referência depois da F2 (ex.: junto do tema escuro, PO-014). | Os valores já batem com os tokens (conferido pelo DO-3); a fonte da verdade para o app é `docs/ui/`, não o protótipo. As cores, que são o que o tema escuro precisa, já são variáveis. Mexer em todo o arquivo antes da F2 traz risco de regressão sem nenhuma mudança visível. | Ninguém agora; `design-ops` registra |
| 2026-11-05 | DO-3 D3-2: o centro do círculo fica 1 px acima da primeira linha do texto (25 × 26). | **Aceito no protótipo**; o app segue o documento (26). Corrigir (padding 14) só se o `designer-ui` mexer na linha do item de novo. | 1 px não é perceptível e não afeta o toque nem a leitura. Não vale outra rodada antes da F2. | `designer-ui` (oportunista); `dev-react-native` segue `docs/ui/` |
| 2026-11-05 | DO-3 D3-3 a D3-6: limites do protótipo (teclado não simulado na barra inferior, ações em lote empilhando por largura, condição (a) do compacto sem teclado real, leitor de tela com dois alvos por item e região viva única). | **Confirmados como critérios [app].** Também entram como [app]: a ação "Fechar aviso" (no web não há `accessibilityActions`), o voltar do Android e o tempo do aviso sem limite com leitor de tela. | São limites do canvas web, não desvios de desenho; o documento de `docs/ui/` e a UX-A já descrevem o comportamento do app. | `tech-lead` (plano técnico), `qa-mobile` (testes) |
| 2026-11-05 | W-2 §7.3: o anúncio de "guardado" não repete o texto da anotação, ao contrário do aviso de item apagado. | **Aceito o W-2 (sem o texto).** Fica "Anotação guardada na caixa de entrada. Dá para desfazer." | O risco da variante é o destino (UX-C C1), e o anúncio nomeia o destino. A pessoa acabou de digitar o texto, e o foco continua com ela. No aviso de apagar, o nome é necessário porque a pessoa pode ter apagado pelo deslize ou por ação, sem ver qual item foi. Com o texto, o anúncio passaria de 60 ou cortaria a anotação. Não muda nenhum critério da UX-C, então não precisa de nova rodada do `analista-ux`. | Ninguém (o UI-2 já usa esse texto) |

## 6. Para o `product-owner` e o usuário
- **Pré-requisito (PO):** histórias PO-007 a PO-012 (etapa 0).
- **Fora do escopo, registrar (PO):** (a) o protótipo e o backlog não têm **renomear, mudar cor e ícone ou apagar uma lista**; isso afeta PO-011 ("cor em uso") e o desfazer (D-021 não cobre apagar lista). (b) PO-004 (Sobre) e PO-013 (Exportar) têm UI e não estão neste plano; sugiro um plano próprio depois deste. (c) Primeiro uso com zero listas (tela vazia do Início) não tem história.
- **Usuário:** publicar no claude.ai os dois links do protótipo (MVP e variante) depois da revisão final, para a F2.

## 7. Registro de etapas
| Data | Etapa | Agente | Resultado |
|---|---|---|---|
| 2026-11-05 | Plano de design | `lider-design` | Planejado |
| 2026-11-05 | 0 – Histórias PO-007 a PO-012 e critério 6 da PO-018 | `product-owner` | Entregue (pronto para análise; lacunas viraram PO-028 a PO-030, P-06 e P-07) |
| 2026-11-05 | 1c – DO-1 base de `docs/ui/` | `design-ops` | Entregue (tokens, padrões, 9 átomos, 5 moléculas, 5 organismos, inconsistências I-01 a I-16) |
| 2026-11-05 | 1a – UX-A Dentro da lista | `analista-ux` | Entregue: Aprovado com ajustes (C1, C2, I1 a I7; 3 perguntas) |
| 2026-11-05 | 1b – UX-B Início e Nova lista | `analista-ux` | Entregue: Aprovado com ajustes (C-1, I-1 a I-6; P-1 a P-3) |
| 2026-11-05 | 2 – Conferência da UX (A e B) | `lider-design` | **Aprovadas** as duas para a etapa 3 (§8); demandas finais na §9 |
| 2026-11-05 | 3a – W-1 Textos do MVP | `ux-writer` | Entregue (`docs/conteudo/`: README, glossário, textos do MVP; troca para "Desmarcar todos") |
| 2026-11-05 | 3b – DO-2 Componentes e padrões novos | `design-ops` | Entregue (4 moléculas novas, cabeçalho compacto, medições a 360 × 640, limites de caracteres, I-01 a I-16 marcadas) |
| 2026-11-05 | 3c – UX-C Variante da caixa de entrada | `analista-ux` | Entregue: Aprovado com ajustes (C1, I1 a I3; limiares 3 e 4; 5 perguntas) |
| 2026-11-05 | 4 – Conferência de W-1, DO-2 e UX-C | `lider-design` | W-1 **Aprovado** · DO-2 **Aprovado** · UX-C **Ajustes necessários** (1 item, não bloqueia o UI-1). **UI-1 liberado.** W-2 necessário. Detalhes na §10 |
| 2026-11-05 | 6 – UI-1 Protótipo do MVP | `designer-ui` | Entregue (`prototipo/Main.dc.html`; publicado no canvas do usuário) |
| 2026-11-05 | 5 – W-2 Textos da variante | `ux-writer` | Entregue (`docs/conteudo/pesquisa/PO-018-variante-caixa-de-entrada-textos.md`; 3 opções de nome da caixa, sem decisão) |
| 2026-11-05 | Ajustes da UX-A e da UX-C (§10.6) | `analista-ux` | Entregue ("Desmarcar todos" e rótulo do item na UX-A; compacto da variante V11 e pergunta 5 na UX-C) |
| 2026-11-05 | 7 – UI-2 Variante de teste | `designer-ui` | Entregue (`VarianteCaixaEntrada.dc.html`, propriedade `variante`, quadro no `canvas.json`; "Caixa de entrada" coube no compacto) |
| 2026-11-05 | 8 – DO-3 Registro | `design-ops` | Entregue ("Conferência do UI-1" no README de `docs/ui/`, D3-1 a D3-7; `prototipo-de-teste/caixa-de-entrada.md`) |
| 2026-11-05 | 9 – Revisão final de design | `lider-design` | **Aprovado para engenharia** (só Detalhes, nenhum bloqueante; §11) |

## 8. Conferência da UX-A e da UX-B (etapa 2, 2026-11-05, `lider-design`)

**Parecer: as duas análises atendem à demanda e seguem para a etapa 3.** A UX-A tomou as 7 decisões pedidas (aviso, toque, dica, concluir, lote, estados, F2), com critérios verificáveis por história, limites de texto e dependências. A UX-B decidiu formato da contagem, barra, rótulo do cartão, pré-seleção e estados, com T1 e T6 para a F2. Nenhum parecer "Não recomendado"; nenhuma pergunta aberta bloqueia W-1, DO-2 ou UX-C.

### 8.1 Pontos conferidos
| Ponto | Situação |
|---|---|
| UX-A C1 (salvar no `onBlur` antes de "Apagar") | Aceito como está: "Apagar" na edição descarta o texto digitado e o desfazer devolve o texto salvo (critério 7 da PO-007). Vale para o protótipo (UI-1) e para o app (`tech-lead`). |
| UX-A C2 (voltar do Android fecha o teclado e deixa a edição aberta) | Aceito: fechar o teclado durante a edição salva e fecha a edição. Não simulável no protótipo; fica como critério **[app]** para engenharia e `qa-mobile`. |
| UX-A I1 (espaço com teclado a 360 × 640 dp) | Fica com o DO-2: medir com o cabeçalho novo (sem barra, título 28/34, topo unificado) e só especificar o cabeçalho compacto se ainda sobrarem menos de 2 linhas de item visíveis. |
| UX-B C-1 (rótulo do cartão esconde a contagem) | Aceito: nome + contagem, mesmo texto visível (WCAG 2.5.3). |
| UX-A × UX-B: mesmos textos | "Tudo concluído" e "sem itens" aparecem no cartão, na prévia, no cabeçalho da lista (§5) e no corpo da lista. O W-1 define um conjunto único no glossário. |
| UX-A × UX-B: barra e "X de Y" | Resolvido na §5 (P-3 / pergunta 3): sai das duas telas. |

### 8.2 O que **não** é pergunta para o PO
- P-3 da UX-B e pergunta 3 da UX-A: decididas aqui (§5), por consistência de design.
- D-3 da UX-B (foco inicial na Nova lista): decidida aqui (§5), com condição.
- P-08 (voltar do Android na edição): fechada pela UX-A (salvar), como o PO recomendou.

### 8.3 Restrições dos dados iniciais da F2 (para UI-1 e F2-2)
Sem "Mercado" · pelo menos uma lista com pendentes **e** concluídos ao mesmo tempo (ex.: 3 + 2) para a T6 · uma lista pré-carregada para a T2b (roteiro) · nenhum dado pessoal nem de saúde · registrar qual cor e ícone a pré-seleção vai sugerir na T1 com esses dados (a UX-B prefere que o ícone sugerido **não** seja o carrinho; a escolha final é do `pesquisador-design` no F2-2) · recarregar = estado inicial e a dica volta.

### 8.4 Para o `product-owner` (não bloqueiam a etapa 3)
| # | Pergunta | Recomendação do design | Onde pesa |
|---|---|---|---|
| Q-A | **Limite de caracteres no nome da lista** (UX-B P-1). | 40 caracteres, contador visível só a partir de 30. Regra de exibição (2 linhas com "…" no cartão, na prévia e no cabeçalho) vale com ou sem limite. | O DO-2 usa 40 como valor provisório; o W-1 só escreve o texto do contador se o PO aprovar. |
| Q-B | **Nomes de lista repetidos** (UX-B P-2). | Permitir, sem aviso (bloquear exigiria mensagem de erro; a pré-seleção já diferencia cor e ícone). | Nenhum texto novo se permitido. |
| Q-C | **Rascunho do campo de novo item ao sair da lista** (UX-A pergunta 1; COGA 4.5.9). Hoje o texto digitado e não enviado se perde ao sair. | Fora destas histórias. Abrir história própria (sugestão: junto do MVP-2, P-06). Até lá, o protótipo mantém o comportamento atual. | Nada muda na etapa 3. |
| Q-D | **"Desfazer devolve exatamente o estado anterior"** (PO-012, regra e critério 4). Lido ao pé da letra, desfazer um lote também apagaria um item criado **depois** da ação, o que seria perda de dados. | Confirmar a leitura da UX-A: desfazer devolve só **os itens afetados pela ação** ao estado anterior; o que a pessoa fez depois fica. Ajustar a redação do critério 4. | UX-A §4.5 e critério 6 da PO-012 (UX) já seguem a recomendação. |
| — | **Registrar** (sem decidir): cabeçalho de "Dentro da lista" sem "X de Y" e sem barra (§5), como critério adicional da PO-009 ou nota em D-024. | — | — |

### 8.5 Para o usuário
- **Estratégia de ícones** (DO-1, `frontend/assets.md`): fixar a versão do `lucide-react-native` e atualizar `assets/icons/` e o protótipo para os mesmos desenhos (5 ícones mudaram visivelmente). Mexe no CLAUDE.md ("Lucide v0.460.0"), por isso a decisão é do usuário e a alteração é da sessão principal. Não bloqueia a etapa 3 (o DO-2 usa só os nomes).
- Continuam abertas: P-06 e P-07 (plano MVP-2) e P-01 (framework).

## 9. Demandas finais da etapa 3 (substituem 3a, 3b e 3c da §3)

**Paralelismo:** W-1, DO-2 e UX-C rodam **em paralelo** (agentes e pastas diferentes; nenhuma depende da outra). Como a UX-C roda junto com o W-1, os textos da variante ficam com o **W-2** (etapa 5), e o W-1 não espera a UX-C. Conflitos de texto × espaço voltam ao `lider-design` na etapa 4.

### 9.1 `ux-writer` – W-1 textos do MVP
- **Objetivo:** escrever todos os textos novos ou alterados de PO-007 a PO-012, visíveis e lidos pelo leitor de tela, e criar a base de `docs/conteudo/`.
- **Contexto:** UX-A e UX-B aprovadas com ajustes. Decisões do `lider-design` que mexem em texto (plano §5): o cabeçalho de "Dentro da lista" passa a mostrar **a mesma linha de contagem do cartão do Início**, sem "X de Y" e sem barra.
- **Entradas:** `docs/ux/PO-007-012-dentro-da-lista.md` (§4, §6 e a tabela 7.1 de limites); `docs/ux/PO-009-011-inicio-e-nova-lista.md` (§4.1, §4.3, §4.5 e §7); este plano §5 e §8; textos atuais de `prototipo/Main.dc.html`; parecer de privacidade PO-001 §5.2; visão §9 (princípios 5 e 10).
- **Entregável:** `docs/conteudo/README.md` (índice, incluindo o `nome/PO-016-opcoes-de-nome.md` já existente), `docs/conteudo/glossario.md` (termos atuais e novos: pendente, concluído, apagar, desfazer, recomeçar, limpar, lista, item) e `docs/conteudo/PO-007-012-textos-mvp.md`, com, para cada texto: onde aparece, texto final, versão curta se houver risco de não caber, rótulo/anúncio de acessibilidade, comprimento e limite. Itens:
  1. Contagem de pendentes (singular, plural), "tudo concluído" e "sem itens": **um conjunto só**, usado no cartão, na prévia da Nova lista e no cabeçalho da lista; os dois "zeros" não começam pela mesma palavra; nunca "0 pendentes". Até 20 caracteres.
  2. Mensagens do corpo da lista (lista vazia e "tudo concluído") reescritas para **não repetirem ao pé da letra** a linha do cabeçalho (ex.: o corpo diz o que fazer, o cabeçalho diz o estado). Até 40.
  3. Aviso de item apagado com o nome (40 no total, nome cortado com "…") e de lote (30, singular e plural); "Desfazer" (10); "Fechar aviso" (20); anúncio do aviso (60).
  4. Dica de primeiro uso (120, até 3 linhas a 360 dp; caminho visível primeiro, deslize como atalho), botão "Entendi" (12) e versão para leitor de tela que cite as ações "Editar" e "Apagar".
  5. Edição: "Apagar" (10, rótulo acessível com o nome do item), rótulo do campo de edição (30).
  6. "Concluídos (n)" (20) com estado aberto/recolhido; anúncios de concluir e desmarcar (60, com variante para seção recolhida).
  7. "Recomeçar lista" e "Limpar concluídos" (18 cada, lado a lado a 360 dp). Avaliar se "Recomeçar lista" deixa claro que nada é apagado; se trocar o termo, justificar e atualizar o glossário.
  8. Cartão do Início: rótulo acessível (nome + contagem, mesmo texto visível; não começar por "Abrir lista") e dica opcional ("abre a lista").
  9. Nova lista: linha "cor e ícone já vêm escolhidos e podem ser trocados" (até 50, sem explicar a regra e sem "obrigatório"); rótulos dos grupos "Cor" e "Ícone"; nomes das 5 cores e dos 10 ícones para o leitor de tela; rótulo da prévia (nome, cor, ícone); estado "indisponível" do botão "Criar".
  10. **Condicional:** texto do contador do nome, só se o PO aprovar a Q-A (§8.4).
- **Restrições:** linguagem adulta e neutra; sem comemoração, sem cobrança, sem exclamação, sem emoji; nada das frases proibidas do §5.2. Não escrever textos da variante da caixa de entrada (ficam para o W-2).
- **Ollama:** só revisão ortográfica de trechos curtos; se demorar, revisar você mesmo. Registrar na resposta.
- **Pronto quando:** cada texto pedido nas tabelas 7.1 (UX-A) e 7 (UX-B) e nos itens 1 a 9 acima tem versão final, rótulo de acessibilidade e comprimento dentro do limite; nenhum termo novo fora do glossário; o mesmo estado usa o mesmo texto em todas as telas.

### 9.2 `design-ops` – DO-2 componentes e padrões novos
- **Objetivo:** especificar, sobre a base do DO-1, o que o `designer-ui` vai aplicar no UI-1.
- **Contexto:** UX-A e UX-B aprovadas com ajustes; decisões do `lider-design` no plano §5 (cabeçalho sem barra com a linha de contagem; foco inicial na Nova lista com condição; inconsistências I-01 a I-16 aceitas, exceto a estratégia de ícones, que fica com o usuário).
- **Entradas:** `docs/ui/` (DO-1); UX-A §4 e §7.2; UX-B §4 e §7; este plano §5 e §8.
- **Entregável:** em `docs/ui/` (componentes novos ou variações, `tokens.md`, `padroes.md`, `historico.md`, `README.md`):
  1. **Aviso com ação** ("Desfazer"): posição acima da barra do novo item, subindo com o teclado; espaço extra na rolagem; dispensa por deslize; mesmo componente no Android e no iOS; tempos (8 s, pausa ao tocar) como token de movimento.
  2. **Item em edição** com "Apagar" (ícone `trash` + texto, `#B42318` com contraste medido), campo multilinha (até 5 linhas) e a variante com fonte ampliada ("Apagar" abaixo do campo quando o campo ficar < 160 px).
  3. **Alvos da linha:** círculo de 44 px na altura toda + 8 px inertes + área de edição até a borda.
  4. **Cartão de dica** com botão "Entendi", dentro da área rolável.
  5. **Cabeçalho de seção recolhível** "Concluídos (n)" (linha inteira, ≥ 44 px, seta de estado) e **par de ações em lote** (mesmo peso, sem vermelho, nem botão principal; empilhar com fonte ampliada).
  6. **Linha "tudo concluído"** no lugar dos pendentes.
  7. **Transição de concluir** (marcação imediata, 1 s, saída de 250 ms, saída em grupo) e a alternativa sem movimento.
  8. **Token de texto concluído** ≥ 6:1 sobre o fundo do item (com I-12 aplicada, o fundo é `color.surface`; dizer se reaproveita `text-secondary`).
  9. **Cartão de lista sem barra:** nome em até 2 linhas com "…", linha de contagem sempre inteira, peso opcional do número, nova altura, fonte 200%; **prévia** = cartão sem toque (I-11) com a mesma regra.
  10. **Cabeçalho da lista novo:** sem barra, com a mesma linha de contagem do cartão, título 28/34 (I-01), topo unificado (I-08), nome em até 2 linhas (40 caracteres como valor provisório, Q-A). **Medir o I1 a 360 × 640 dp** com teclado aberto e aviso visível; só especificar um cabeçalho compacto se sobrarem menos de 2 linhas de item.
  11. **Nova lista:** seletores como grupo de opção única (papel `radio`, posição "1 de 5"); posição da linha "pode trocar" **visível com o teclado aberto a 360 × 640 dp** (condição do foco inicial, §5); se não couber, dizer isso e o foco inicial sai; botão "Criar" acima do teclado e desativado anunciado.
  12. **Estados de pressionado, foco e desativado** (I-04, I-14) para todos os tocáveis novos e atuais.
  13. Marcar o átomo "Barra de progresso" como **fora do MVP** (não apagar a documentação; registrar o motivo).
  14. **Limite de caracteres** de cada espaço de texto dos componentes novos (para conferir com o W-1).
- **Restrições:** independente de framework; não alterar `docs/ui/frontend/framework.md`; nada da variante da caixa de entrada (fica para o DO-3, como "protótipo de teste, fora do design system").
- **Ollama:** só revisão ortográfica curta; se demorar, revisar você mesmo. Registrar na resposta.
- **Pronto quando:** cada componente tem estados, medidas, tokens, área de toque ≥ 44 px, contraste AA medido e acessibilidade (papel, rótulo, estado, `accessibilityActions`); o I1 tem medição e decisão; nada contradiz a UX-A, a UX-B ou o §5; as inconsistências aceitas estão marcadas como "decidido" no README.

### 9.3 `analista-ux` – UX-C variante de teste da caixa de entrada (D-023)
- **Objetivo:** desenhar o fluxo da variante só para a T2b da F2, sem mexer no MVP, e fechar com o `pesquisador-design` o critério de sucesso e o limiar da T2.
- **Contexto:** D-023 e critério 6 da PO-018: a variante só existe no protótipo, num arquivo e num link próprios, só na T2b; de dentro de uma lista a pessoa **não vê o conteúdo de nenhuma outra lista** e não há atalho para outra lista; D-003 continua valendo sem exceção no MVP. A decisão de mudar D-003 é do usuário (P-04), depois da F2.
- **Entradas:** UX-A (aprovada; reutilizar o campo de novo item, o aviso com ação e as regras de toque, sem mudá-los) e este plano §5 (cabeçalho novo, sem barra); UX-B §4 (cartão do Início); parecer de UX PO-001 item 2(b); relatório PO-001 §3.4 (T2); `docs/research/PO-018-f2/protocolo.md` §8 (desenho T2a/T2b, categorias de comportamento e o **limiar proposto**: sinal a favor se, na T2a, pelo menos 3 de 8 desistirem, anotarem na lista errada sem intenção de mover ou disserem que usariam outro app, e se, na T2b, a maioria achar a caixa sem ajuda); `roteiro.md` T2a e T2b; plano PO-018 §8.1 (item 1) e ajuste **A2**.
- **Entregável:** `docs/ux/PO-018-variante-caixa-de-entrada.md` (e linha no `docs/ux/README.md`), com:
  1. **Ponto de entrada** dentro da lista: onde fica e por quê, sem estar escondido (a T2b mede descoberta sem dica) e sem destaque artificial que a pessoa não teria no app; impacto no cabeçalho e no I1.
  2. **Fluxo de escrita**: só escrita; retorno de que foi guardado (reusar o aviso da UX-A; dizer se tem "Desfazer"); a pessoa continua na mesma lista; teclado e foco.
  3. **Caixa no Início**: como aparece (diferente de um cartão de lista), contagem, como **distribuir** um item para uma lista, o que acontece com o que não foi distribuído; se distribuir abre ou não a lista de destino.
  4. Estados (caixa vazia, vários itens, texto longo) e acessibilidade (rótulos, ordem de leitura, ações).
  5. **Diferenças em relação ao MVP** numa lista curta (para o `designer-ui` conferir que nada vaza para `Main`).
  6. **Critério de sucesso da T2b e definição de "perda ou desvio" na T2a**, com o **limiar em número absoluto válido para 6 e para 8 participantes** (ajuste A2), declarado como **sinal de direção, não critério de decisão**; o que observar e como registrar.
  7. Dependências para o W-2 (textos da variante, com limites) e para o UI-2.
- **Restrições:** não mudar nenhuma decisão da UX-A nem da UX-B; a caixa não é uma lista navegável de dentro do modo foco; nada da variante entra nos critérios do MVP. Não alterar `docs/research/` (o `pesquisador-design` incorpora o critério no F2-2).
- **Ollama:** só revisão ortográfica curta; se demorar, revisar você mesmo. Registrar na resposta.
- **Pronto quando:** fluxo, estados, acessibilidade e critérios de aceite da variante; lista de diferenças; critério da T2 e limiar fechados; parecer.

### 9.4 Depois da etapa 3
Etapa 4: conferência de W-1, DO-2 e UX-C pelo `lider-design` (texto × limite de cada espaço; DO-2 × UX-A/UX-B; UX-C × MVP). Depois: W-2 (`ux-writer`, textos da variante) em paralelo ao UI-1 (`designer-ui`); a demanda do UI-1 ganha as restrições de dados da §8.3 e o "Escape salva" e o C1 da UX-A §7.3.

## 10. Conferência de W-1, DO-2 e UX-C (etapa 4, 2026-11-05, `lider-design`)

### 10.1 Parecer por entrega
| Entrega | Parecer | Conferido | Ajustes (quem) |
|---|---|---|---|
| **W-1** textos do MVP ([textos](../../conteudo/PO-007-012-textos-mvp.md), [glossário](../../conteudo/glossario.md)) | **Aprovado** | Itens 1 a 9 da §9.1 cobertos; conjunto único da contagem nas três telas; corpo da lista não repete o cabeçalho; todos os textos dentro dos limites da UX-A 7.1 e da UX-B §7 e conferidos com as medidas do DO-2 (padroes §11); nenhum termo proibido; glossário cobre os termos novos. Item 10 (contador) não escrito, corretamente (Q-A sem decisão). | Só registro, sem bloquear o UI-1 (`ux-writer`): marcar a versão curta de `novaLista.preSelecao` como final (§5) e registrar no §13 as decisões desta conferência. |
| **DO-2** componentes e padrões (`docs/ui/`) | **Aprovado** | Os 14 itens da §9.2: estados, medidas, tokens, alvos ≥ 44, contrastes medidos (texto concluído 6,21:1; "Apagar" 6,57:1), acessibilidade por componente; I1 medido e decidido; condição do foco inicial atendida; I-01 a I-16 marcadas; barra de progresso fora do MVP; limites conferidos com o W-1. Nada contradiz a UX-A, a UX-B ou o §5 (o cabeçalho compacto foi esclarecido no §5). | Nenhum agora. No DO-3 (`design-ops`): registrar a condição (a) do cabeçalho compacto (item em edição e item novo continuam visíveis na troca) e o compacto da variante como "protótipo de teste". |
| **UX-C** variante da caixa de entrada ([UX-C](../../ux/PO-018-variante-caixa-de-entrada.md)) | **Ajustes necessários** (1 item, Importante; não bloqueia o UI-1 nem o W-2) | Fluxo, estados, acessibilidade, critérios (6.1), lista de diferenças (6.2), critério da T2 com limiares absolutos (3 e 4) válidos para N = 6 e 8, marcados como sinal de direção (A2); dependências para W-2, UI-2, DO-3 e F2-2. Nenhuma decisão da UX-A ou da UX-B mudou; D-003 intacta no MVP. | `analista-ux`: incluir o **cabeçalho compacto da variante** (§5): §4.1, §4.4 (estado "teclado aberto"), critério em 6.1 e item 8 em 6.2. Registrar a resposta à pergunta 5 (aceita). |

### 10.2 Onde o rótulo antigo "Recomeçar lista" ainda aparece como texto da tela
Pela regra do §5, só muda onde o documento cita o **botão** ou o **rótulo**. Ninguém edita fora da própria pasta.

| Documento | Onde | Muda? | Quem |
|---|---|---|---|
| `docs/ux/PO-007-012-dentro-da-lista.md` (UX-A) | §3 (tabela de fluxos, l. 53), §4.5 (l. 119 e 125), critérios da PO-012 (l. 226, 230), tabela 7.1 (l. 250) | **Sim**: é a fonte dos critérios que o UI-1 e o `qa-mobile` conferem | `analista-ux` (junto do ajuste da UX-C; o UI-1 já segue o W-1 e este plano, não espera) |
| `docs/produto/historias/PO-012-limpar-concluidos-recomecar.md` | Regras (l. 16) e critério 3 (l. 23) citam "Recomeçar lista" entre aspas | **Recomendado**: trocar pelo rótulo ou dizer "a ação de recomeçar (botão "Desmarcar todos")". Título e nome do arquivo podem ficar | `product-owner` |
| `docs/produto/backlog.md` | l. 131 ("Limpar concluídos" e "Recomeçar lista" ficam dentro da lista) | Recomendado, mesma forma | `product-owner` |
| `CLAUDE.md` | Regra "Desfazer" (l. 27): "recomeçar lista" em minúscula, como nome da ação | **Opcional**: está correto como nome interno; se quiser, acrescentar "(botão "Desmarcar todos")" | sessão principal (com o usuário) |
| `docs/produto/decisoes.md` (D-021, PR-02, Q9, Q16), PO-009 (crit. 5), PO-010 (l. 18), UX-B (l. 75, 182), parecer UX PO-001, pesquisas | Nome da funcionalidade, não rótulo | **Não** | — |
| `docs/ui/` (DO-2) e `docs/conteudo/` (W-1) | Já usam "Desmarcar todos" | — | — |

### 10.3 Pendentes do usuário (sem decisão aqui)
- **Versão dos ícones Lucide, caminho A ou B** ([assets.md §3](../../ui/frontend/assets.md)). Não bloqueia o UI-1: se o usuário não decidir antes, o UI-1 usa o caminho B (os SVGs atuais 0.460.0, `trash-2`, ícones de interface do `lucide-static` 0.460.0) e, se vier o A, a troca dos SVGs é mecânica. **Precisa estar decidido antes da publicação para a F2**, para os participantes verem os desenhos finais dos ícones de lista (T1).
- **Limite provisório de 40 caracteres no nome da lista e texto do contador** (Q-A, §8.4): decisão do `product-owner`/usuário. Só depois dela o `ux-writer` escreve o texto do contador (W-1 item 10; limite de 8 caracteres no DO-2). O UI-1 aplica o corte em 2 linhas com "…" (vale com ou sem limite) e **não** mostra contador até lá.
- Seguem abertas: framework (P-01), P-06/P-07, e as perguntas 1 e 2 da UX-C (criar lista a partir da anotação fica fora do teste; termo "caixa de entrada" observado na T2b), que não bloqueiam o UI-2.

### 10.4 O que está liberado
- **UI-1 (protótipo do MVP): liberado.** Entradas aprovadas: UX-A, UX-B, W-1, DO-1, DO-2 e este plano (§5, §8.3, §10).
- **W-2 (textos da variante): liberado**, a partir da UX-C §7.1.
- **UI-2 (variante): ainda não.** Depende do UI-1, do W-2 e do ajuste da UX-C.

### 10.5 Paralelismo
- **Em paralelo:** UI-1 (`designer-ui`, `prototipo/`) · W-2 + registro do W-1 (`ux-writer`, `docs/conteudo/`) · ajuste da UX-C + troca do rótulo na UX-A (`analista-ux`, `docs/ux/`). Pastas e agentes diferentes; nenhum depende do outro. O `ux-writer` e o `analista-ux` combinam só o texto do botão da caixa (até 16 caracteres, cabendo ao lado de "Sair da lista" no compacto da variante), que é limite já dado pela UX-C.
- **Em sequência, depois:** UI-2 (depois de UI-1, W-2 e UX-C ajustada) → DO-3 → revisão final (etapa 9).
- **Fora do design, em paralelo e opcional:** `product-owner` atualiza PO-012 e backlog (§10.2) e responde à Q-A.

### 10.6 Demandas da próxima rodada
**`designer-ui` – UI-1** (demanda da §3, etapa 6, com estes acréscimos):
- Textos exatamente como o W-1, com a linha "pode trocar" na **versão curta**; rótulo "Desmarcar todos"; rótulos dos círculos "Concluir/Desmarcar {item}".
- Componentes e medidas do DO-2; **cabeçalho compacto** simulado quando o campo de novo item ou o campo de edição estiver em foco, com o item em edição e o item novo continuando visíveis.
- Dados iniciais pela §8.3 (sem "Mercado"; uma lista com pendentes e concluídos; uma lista para a T2b; nada pessoal ou de saúde; registrar a cor e o ícone que a T1 vai sugerir); recarregar = estado inicial e a dica volta.
- UX-A §7.3: "Escape salva" (troca o "Escape cancela") e C1 ("Apagar" na edição descarta o texto digitado e o desfazer devolve o texto salvo).
- Ícones pelo caminho B, salvo decisão do usuário antes (§10.3). Sem contador no nome.
- Nenhum vestígio da caixa de entrada nos arquivos do MVP. Entregar a lista do que não dá para simular.

**`ux-writer` – W-2 + registro do W-1:** textos da UX-C §7.1, numa seção ou documento marcado "só protótipo de teste (D-023)", com os mesmos campos do W-1 (chave, texto, comprimento/limite, acessibilidade); nome da caixa ≤ 16 caracteres, cabendo ao lado de "Sair da lista" a 360 dp; termos da variante no glossário marcados como "só variante". Junto: marcar a versão curta de `novaLista.preSelecao` como final e registrar as decisões do §5 no §13 do W-1.

**`analista-ux` – ajuste da UX-C + UX-A:** na UX-C, cabeçalho compacto da variante (§5) em §4.1, §4.4, 6.1 e 6.2 (item 8), e a resposta à pergunta 5. Na UX-A, trocar o **rótulo** "Recomeçar lista" por "Desmarcar todos" (§10.2) e registrar o rótulo do item sem estado (§5). Sem mudar nenhuma outra decisão.

### 10.7 Delegação ao Ollama nesta etapa
Uma revisão ortográfica curta desta §10.1 (`qwen3:8b`), conferida por mim. Contagens e buscas de "Recomeçar lista" feitas com `grep` (ferramenta exata), não com o modelo.

## 11. Revisão final de design (etapa 9, 2026-11-05, `lider-design`)

**Parecer: Aprovado para engenharia.** O protótipo do MVP (UI-1), a variante de teste (UI-2) e a documentação (UX-A, UX-B, UX-C, W-1, W-2, `docs/ui/` com DO-3) estão coerentes entre si. Não há problema Crítico nem Importante; os Detalhes abaixo não bloqueiam o `tech-lead` nem a F2.

### 11.1 O que foi conferido
| Ponto | Resultado |
|---|---|
| Histórias PO-007 a PO-012 | Desfazer (item e lote; 8 s; um aviso por vez; não cobre o campo), tocar no texto para editar com "Apagar", deslize como atalho, dica de primeiro uso (o rodapé fixo saiu), concluir com 1 s de marcação e alternativa sem movimento (propriedade `movimento` + `prefers-reduced-motion`), "Concluídos (n)" recolhível, "Desmarcar todos" e "Limpar concluídos", pendentes no Início sem barra, cor e ícone pré-selecionados. ✅ |
| Textos (W-1) | Todos os textos conferidos no `Main.dc.html` (incluindo a versão curta da linha "pode trocar", "Desmarcar todos", "Concluir/Desmarcar {item}"). Nenhum vestígio de "Recomeçar", "Reabrir", "Vazia", "X de Y", "Abrir lista" ou do rodapé "Deslize um item". Nenhum `confirm()`. ✅ |
| `docs/ui/` (DO-2/DO-3) | Cores e opacidades por variável; tempos, medidas, pressionado/foco/desativado e cabeçalho compacto conferidos pelo DO-3; divergências D3-1 a D3-7 decididas no §5. ✅ |
| Acessibilidade e toque | Alvos ≥ 44 (botões do cabeçalho, da caixa, círculo de 52 de largura); "+" e "Criar" desativados de verdade; grupos `radio`; rótulos do W-1; região viva para anúncios; contraste AA medido no DO-2 (texto concluído 6,21:1; apagar 6,57:1). Vermelho só em "Apagar". ✅ (leitor de tela real: [app]) |
| Android e iOS | Voltar do Android, gesto de borda do iOS desligado, "Fechar aviso" como ação e tempo do aviso com leitor de tela: critérios [app] (§5). ✅ |
| Variante (D-023) | Ligada só por `variante="caixa"` (padrão `mvp`); arquivo, quadro e comentários marcados "SÓ PROTÓTIPO DE TESTE"; a lista "Casa" e a caixa só existem na variante (`variantOnly`, `showInbox`, `homeToast`); compacto da variante como no §5. Os arquivos do MVP não mostram nada dela. ✅ |
| Prontidão para a F2 (§1.6, §8.3) | Dados sem "Mercado" e sem dado pessoal ou de saúde; "Trabalho" com 3 pendentes + 2 concluídos (T6); "Viagem" pré-carregada e aberta direto na variante (T2b); a T1 vai sugerir **Rosa + Casa** (não o carrinho); recarregar volta ao estado inicial e a dica volta. ✅ Falta só o que está com o usuário (§11.4). |

### 11.2 Problemas encontrados
| # | Severidade | Problema | Solução | Quem |
|---|---|---|---|---|
| R-1 | Detalhe | Variáveis CSS só de cor e opacidade (D3-1). | Aceito para a F2 (§5). | — |
| R-2 | Detalhe | Círculo 1 px acima da primeira linha (D3-2). | Aceito no protótipo; o app segue `docs/ui/` (§5). | `designer-ui`, se mexer na linha de novo |
| R-3 | Detalhe | O índice de `docs/ui/README.md` ainda diz "Claro: DO-2 (a aplicar no UI-1)" em `tokens.md`. | Trocar para "aplicado no UI-1 (cores e opacidades como variáveis; ver D3-1)". | `design-ops` |
| R-4 | Detalhe | "Fechar aviso", voltar do Android, leitor de tela real e teclado real não existem no canvas (D3-3 a D3-6). | Critérios [app] (§5). | `tech-lead`, `qa-mobile` |

### 11.3 Para o `tech-lead`
- Entradas: UX-A e UX-B (critérios por história, incluindo os [app]), W-1 (chaves `i18n`), `docs/ui/` (tokens, componentes, padrões e a "Conferência do UI-1"), este plano §5 e §11. O protótipo é referência de comportamento; **valores vêm de `docs/ui/`**, não dos px do protótipo.
- **Nada da variante** (UX-C, W-2, `docs/ui/prototipo-de-teste/`, `variante="caixa"`) entra no app (D-023; PO-019 depende da F2 e do usuário).
- Ícones: nomes Lucide no dado (não os ids em português do protótipo); versão conforme a decisão do usuário (§11.4).

### 11.4 Com o usuário (e o `product-owner`)
**Antes do `tech-lead` (bloqueiam a criação do projeto ou mudam o que se implementa):**
1. **Framework visual (P-01)** – recomendação do `design-ops` em `docs/ui/frontend/framework.md`. Se for Material, rever o pressionado sem *ripple* (§5).
2. **Ícones Lucide, caminho A ou B** (`docs/ui/frontend/assets.md` §3). O protótipo está no B. Se for o A: CLAUDE.md muda a versão (sessão principal), o `designer-ui` troca os SVGs (mecânico) e o `design-ops` registra.
3. **Q-A: limite de 40 caracteres no nome da lista** (`product-owner`). Se aprovado, o `ux-writer` escreve o texto do contador e o `designer-ui` o aplica.
4. Se ainda não respondidas: **Q-B** (nomes repetidos), **Q-D** (desfazer devolve só os itens afetados; redação da PO-012) e a troca opcional do rótulo na PO-012, no backlog e no CLAUDE.md (§10.2).

**Antes da F2:**
1. **Ícones** (item 2 acima), se ainda não decidido: os participantes precisam ver os desenhos finais na T1.
2. **Nome da caixa da variante** (W-2 §1: A "Caixa de entrada", recomendado; B "Para depois"; C "Bloco de notas").
3. **UX-C, pergunta 1:** aceitar que "criar lista a partir da anotação" fica fora do teste (recomendado).
4. **Termo de consentimento revisado por advogado(a)** (CLAUDE.md, próximos passos) e o F2-2 do `pesquisador-design` (critério da T2 da UX-C §6.3, pergunta 3 da UX-C, dados iniciais: T1 sugere Rosa + Casa).
5. **Publicar o link da variante** (`VarianteCaixaEntrada.dc.html`) no claude.ai; o do MVP já está no canvas. Republicar o MVP se houver troca de ícones.
