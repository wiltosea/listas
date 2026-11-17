# UX-D: Editar e apagar lista (PO-028, PO-029)

- **Histórias:** [PO-028](../produto/historias/PO-028-editar-lista.md) (editar nome, cor e ícone) · [PO-029](../produto/historias/PO-029-apagar-lista.md) (apagar lista, com aviso "Desfazer"). Contexto: [PO-031](../produto/historias/PO-031-lixeira-de-listas.md) (lixeira; análise própria, UX-E).
- **Demanda:** [plano MVP-2](../design/planos/PO-028-031-mvp2-editar-apagar-lixeira.md), etapa **1a (UX-D)**, §3.
- **Data:** 2026-11-16 · **Autor:** `analista-ux`
- **Fontes:** `CLAUDE.md` · [decisoes.md](../produto/decisoes.md) (D-003, D-004, D-020, D-021, D-026, D-033, D-035 a D-039, D-PO-04, D-PO-05, D-PO-06, D-040 a D-042 (antes L-1 a L-3), P-06) · [UX-A](PO-007-012-dentro-da-lista.md) (aviso D1 a D3, regras de toque 3.1, "Apagar" D6, voltar do Android D7, cabeçalho compacto §10.2) · [UX-B](PO-009-011-inicio-e-nova-lista.md) (cartão §4.3, estados do Início §4.4, Nova lista §4.5, D-3, D-4) · [UX-C](PO-018-variante-caixa-de-entrada.md) §4.1 (botão na linha de navegação, selo na linha de contagem, V2 e V11) · `docs/ui/organismos/cabecalho-da-lista.md`, `formulario-nova-lista.md`, `inicio-lista-de-listas.md` · `docs/ui/moleculas/aviso-com-acao.md`, `campo-com-rotulo.md` · `docs/ui/atomos/botao.md` · [textos do MVP](../conteudo/PO-007-012-textos-mvp.md) §6 e §7.1 · `prototipo/Main.dc.html` (cabeçalho l. 132 a 189; Início vazio l. 109) · `mobile/App.tsx`, `mobile/src/Home.tsx`, `NewList.tsx`, `ListScreen.tsx`, `logic.ts`.
- **Convenções:** Nielsen N1 a N10 e COGA como nas análises anteriores. **[Opinião]** marca julgamento meu sem evidência direta. **[app]** marca critério que o protótipo não simula (voltar do Android, leitor de tela, teclado real, segundo plano). L-1 a L-3 foram decididas pelo usuário em 2026-11-16 (D-040 a D-042); nada nesta análise depende mais delas.
- **Fora desta análise:** a lixeira (UX-E), editar ou apagar pelo Início (D-036), PO-030, PO-004 e PO-013 (plano §6).

## 1. Resumo

As duas histórias fecham uma lacuna real: hoje um nome errado fica para sempre e as listas só se acumulam. O usuário já decidiu o lugar e o comportamento; esta análise decide o **como**: um botão "Editar lista" com ícone e texto na linha de navegação do cabeçalho, do lado oposto a "Sair da lista"; uma **tela inteira** "Editar lista", que é o formulário da criação preenchido, sem botão de salvar e com uma única saída que volta **sempre para a mesma lista**; "Apagar lista" no fim do formulário, separado, em vermelho, nunca preso à barra de baixo nem acima do teclado; e, depois de apagar, o Início com o mesmo aviso "Desfazer" dos itens. Os pontos mais arriscados são três: o voltar do Android na edição (tem de voltar à lista, não ao Início), o toque acidental em "Apagar lista" sem confirmação, e o aviso no Início com o TalkBack (a troca de tela pode engolir o anúncio).

**Parecer geral: Aprovado com ajustes.** Por história: PO-028 **Aprovado com ajustes** · PO-029 **Aprovado com ajustes**. Os ajustes são os critérios da seção 6. Nenhuma decisão do usuário (D-036 a D-039) precisa ser reaberta. Nenhuma pergunta nova bloqueia a próxima etapa (seção 8).

### Decisões tomadas (resumo)

| # | Decisão | Valor |
|---|---|---|
| E1 | Botão no cabeçalho | Botão `text` com ícone (`pencil`) **e** texto visível ("Editar lista", W-3), à **direita** da linha de navegação; "Sair da lista" fica à esquerda. O selo "Modo foco" desce para a linha de contagem (como a V2 da UX-C). Com fonte ampliada, se os dois botões não couberem com ≥ 24 px entre eles, "Editar lista" desce para uma linha própria, alinhado à direita; nunca vira só ícone. |
| E2 | Cabeçalho compacto (teclado aberto) | **Sem** o botão. Para o leitor de tela, o título da lista tem a `accessibilityAction` "Editar lista" nos dois modos. |
| E3 | Formato da edição | **Tela inteira**, não folha sobreposta. |
| E4 | Saída da edição | Um só botão, no canto superior esquerdo (chevron + texto que diz "voltar à lista", W-3). Não se chama "Pronto", "Salvar", "Cancelar" nem "Sair da lista". Voltar do Android = o mesmo botão. Destino: **sempre a mesma lista**. |
| E5 | Quando a mudança vale | Cor e ícone: no toque. Nome: a cada mudança, sempre que o texto limpo não for vazio. Nome vazio ou só espaços ao sair do campo ou da tela: o campo volta ao nome que a lista tinha **ao abrir a edição**, sem erro. Sem aviso de "salvo". Uma linha fixa abaixo do título diz que as mudanças valem na hora. |
| E6 | Foco inicial | **Nenhum campo com foco**, teclado fechado. A pessoa vê o formulário inteiro e toca no nome se quiser renomear. |
| E7 | Prévia | Mantida, com a contagem **real** da lista (não "Sem itens"). Atualiza a cada mudança. |
| E8 | "Apagar lista" | No **fim do conteúdo rolável**, depois da prévia, separado por divisória e ≥ 32 px. Botão `text` tom `danger`, com `trash` + texto. Nunca na barra fixa de baixo, nunca no canto onde estava "Editar lista" nem no da saída. **Escondido enquanto o teclado está aberto.** |
| E9 | Depois de apagar | Vai ao Início; a lista já não está lá; contagem "{n} listas" atualizada no primeiro quadro; aviso "Desfazer" acima de "Nova lista". **[app]** Com leitor de tela, o foco vai para o aviso (o foco lê a mensagem; sem anúncio separado). |
| E10 | Aviso no Início | Mesma molécula e mesmas regras da UX-A (≥ 8 s, pausa com o dedo, sem tempo com leitor de tela, dispensa por deslize e "Fechar aviso"). Encerram o aviso: o tempo, "Desfazer", dispensar, abrir uma lista, tocar em "Nova lista" e o app ir para o segundo plano. Um aviso por vez. |
| E11 | "Desfazer" | A lista volta na mesma posição; a pessoa **fica no Início**; a rolagem traz o cartão para a vista se ele estiver fora; com leitor de tela, o foco vai para o cartão devolvido. |
| E12 | Aviso de item aberto ao entrar em "Editar lista" | Abrir "Editar lista" encerra o aviso de item da lista (a exclusão vale), como sair da lista. |

## 2. Problema do usuário

Quem usa: adultos que se distraem com facilidade (muitos com TDAH), com listas curtas do dia a dia, usando com uma mão e com pressa.

- **Nome, cor ou ícone errados ficam para sempre (PO-028).** Um erro de digitação na criação, ou a cor e o ícone pré-selecionados aceitos sem pensar (D-026), não têm conserto. Hoje a única saída é criar outra lista e redigitar os itens, o atrito que leva ao abandono.
- **As listas só se acumulam (PO-029).** Não há como tirar uma lista do Início. Lista velha à vista vira cobrança (visão §9), e a única forma de apagar os próprios dados é desinstalar o app (D-PO-05).
- **Medo de perder (as duas).** O público apaga e muda por impulso. Apagar sem confirmação só é seguro se a volta for fácil e óbvia (D-020); editar "sem salvar" só é tranquilo se ficar claro que nada se perde ao sair (D-004).

## 3. Fluxo atual x fluxo proposto

| Tarefa | Hoje (app e protótipo) | Proposto | Diferença |
|---|---|---|---|
| Corrigir o nome de uma lista | Impossível. Alternativa: criar outra lista (3 a 5 toques + digitar) e redigitar os n itens; a lista velha fica. | Na lista: "Editar lista" (1) → tocar no nome (1) → corrigir → voltar (1; ou voltar do Android). **3 toques + digitar.** | Nova; −n itens redigitados |
| Trocar cor ou ícone | Impossível. | "Editar lista" (1) → cor (1) e/ou ícone (1) → voltar (1). **3 a 4 toques.** | Nova |
| Apagar uma lista | Impossível. | "Editar lista" (1) → rolar até o fim, se preciso → "Apagar lista" (1). **2 toques** (+ rolagem em telas pequenas). Vai ao Início com o aviso. | Nova |
| Desfazer um apagamento | — | "Desfazer" no aviso do Início. **1 toque.** A lista volta na mesma posição. | Nova |
| Voltar à lista sem mudar nada | — | Voltar (1) ou voltar do Android. Nada muda, nada é perguntado. | — |

Telas: Lista → Editar lista → Lista (editar) ou Lista → Editar lista → Início (apagar). Nenhum caminho leva a outra lista (D-003).

## 4. Análise

### 4.1 Botão no cabeçalho (decisão 1 do plano; E1, E2)

**Forma: ícone e texto.** O texto visível evita duas confusões:
- **"Editar" do quê?** Dentro da lista, editar um item é tocar no texto do item (D-020). Um botão só com lápis, ou só "Editar", no topo, pode ser lido como "modo de edição dos itens" (padrão de outros apps, como o "Editar" do iOS). Quem procura corrigir um item tocaria ali e cairia no formulário da lista. "Editar lista" diz o alvo (N2, COGA 4.2.5). O plano (§1.4) já prevê esse risco na T3 da F2.
- **Ícone sozinho é adivinhação** (UX-C §4.1, mesmo argumento). O ícone `pencil` reforça, mas o rótulo é o texto.

**Posição: direita da linha de navegação**, com "Sair da lista" à esquerda, e o selo "Modo foco" passando para a linha de contagem, à direita (o mesmo arranjo que a UX-C fez na variante, V2, já medido pelo `design-ops` e aceito pelo `lider-design`). Motivos:
- É o lugar padrão de uma ação da tela (topo, lado oposto à navegação) nas duas plataformas; quem procura "mexer na lista" olha ali. **[Opinião]**
- **Altura zero**: a linha de navegação já existe (44 px). Não piora o espaço com o teclado (I1 da UX-A).
- **Distância de "Sair da lista"**: cantos opostos. A 360 dp, "Sair da lista" ocupa ≈ 127 px e "Editar lista" ≈ 130 px (estimativa pelos estilos do botão `text`; o DO-4 mede), sobrando ≈ 60 px entre eles com fonte padrão. Mínimo exigido: **24 px** (`space.lg`) de espaço inerte entre as duas áreas de toque.
- **Mesmo peso visual de "Sair da lista"** (botão `text`, sem fundo de cor, sem ponto de "novo"): é uma ação rara, não deve competir com a lista.

**Alternativas descartadas:**
- *Botão-ícone à direita do nome (linha de identidade):* longe de "Sair da lista", mas só ícone (ambíguo) e tira ≈ 52 px da largura do nome (272 → ≈ 220), o que faz um nome de 40 caracteres precisar de 3 linhas e ser cortado.
- *Tocar no título para editar* (paralelo com "tocar no texto do item"): seria um caminho escondido (o usuário pediu botão **visível**), e um título tocável confunde o leitor de tela (papel de cabeçalho × botão). Não recomendo nem como atalho.
- *Menu "⋯"*: esconde a ação (COGA 4.2.5) e abre a porta para virar menu de tudo (R13).

**Fonte ampliada:** se, na escala da pessoa, "Sair da lista" e "Editar lista" não couberem lado a lado com ≥ 24 px entre eles (estimativa: a partir de ≈ 120%), "Editar lista" desce para uma **linha própria logo abaixo da linha de navegação, alinhado à direita**, e o cabeçalho cresce 44 px. Nunca vira só ícone, nunca é cortado. O cabeçalho mais alto só pesa com o teclado fechado; com ele aberto vale o compacto.

**Cabeçalho compacto (teclado aberto): sem o botão.** Motivos:
- Não cabe: o compacto é uma linha de 44 px com "Sair da lista", ladrilho e nome em ≈ 140 px (UX-A §10.2). Pôr o botão exigiria esconder o nome, e a condição (b) do `lider-design` ("nome sempre visível") só foi relaxada na variante de teste.
- Com o teclado aberto a pessoa está adicionando ou corrigindo itens (D-005). Editar a lista é ação rara; fechar o teclado (um voltar no Android, rolar a lista no iOS) traz o botão de volta.
- Para o leitor de tela, o **título** da lista ganha a `accessibilityAction` "Editar lista" nos dois modos (normal e compacto). Assim a ação nunca some para quem não vê o layout. No modo normal, o botão é o caminho principal e a ação no título é redundante, mas barata.

**Toques (regras da UX-A 3.1, sem mudança):** o botão fica fora da área da lista. Com um item aberto pelo deslize, tocar em "Editar lista" fecha o item e abre a edição. Com um item em edição, salva a edição e então abre "Editar lista". Itens no 1 s de marcação mudam de seção na hora (sem esperar).

**Aviso de item aberto (E12):** abrir "Editar lista" encerra o aviso de item da lista, e a exclusão vale, como ao sair da lista (UX-A §4.1). Motivo: um aviso por tela; mantê-lo "pendurado" enquanto a pessoa está em outra tela e reapresentá-lo na volta seria confuso e quebraria o "nunca reaparece" da molécula. **[Opinião]** A situação (apagar um item e logo editar a lista) é rara.

**Leitor de tela, ordem no cabeçalho normal:** "Sair da lista" → "Editar lista" → título (com a ação "Editar lista") → linha de contagem (selo fora da árvore, como hoje) → itens. Rótulo do botão = texto visível ("Editar lista"), papel botão. Dica opcional dizendo o que a tela tem (nome, cor, ícone e apagar), texto do W-3.

### 4.2 Tela "Editar lista": tela inteira (decisão 2; E3, E4)

**Tela inteira.** Motivos:
- **Altura:** o formulário (nome, cor, ícone, prévia e "Apagar lista") já não cabe numa folha a 360 × 640 dp; uma folha que cobre quase tudo é uma tela inteira com mais regras (arrastar, fundo escurecido, toque fora).
- **Saída ambígua numa folha:** arrastar para baixo, tocar fora e voltar teriam de significar a mesma coisa, e "tocar fora" logo depois de mexer num campo é um toque acidental frequente. Na tela inteira há uma saída visível e o voltar do sistema.
- **Teclado:** folha com campo de texto e teclado é o ponto mais frágil do RN sem bibliotecas (o app usa só `KeyboardAvoidingView`, CLAUDE.md). A tela inteira reaproveita o `NewList` como está.
- **Contexto "estou editando esta lista":** a folha deixaria a lista visível atrás, mas escurecida e coberta em telas pequenas. A tela inteira dá o contexto pelo próprio conteúdo: nome no campo, cor e ícone marcados e a prévia do cartão.
- **Modo foco:** a tela é um "filho" da lista; dela só se volta à mesma lista ou, ao apagar, ao Início. No `App.tsx`, um quarto estado (`edit`, com o `id` da lista) mantém a regra "de uma lista só se volta ao Início" para a tela da lista.

**Anatomia (reaproveita o organismo da criação como modo "editar"):**
1. Cabeçalho: saída (chevron-left + texto) à esquerda. Nada à direita.
2. Título "Editar lista" (papel de cabeçalho).
3. Linha fixa curta: as mudanças valem na hora (W-3; ocupa o lugar da linha "pode trocar", que não faz sentido na edição).
4. Campo "Nome" com contador a partir de 30.
5. Grupo "Cor" e grupo "Ícone" (iguais à criação, com a seleção atual).
6. Prévia (cartão como no Início, com a contagem real).
7. Divisória + "Apagar lista".
8. **Sem barra inferior** e sem botão principal: não há o que "confirmar".

**Saída (E4):** uma só, no canto superior esquerdo, onde ficam "Cancelar" (criação) e "Sair da lista" (lista): o canto de "voltar" do app. O texto diz para onde vai (de volta **à lista**), e não o que acontece com os dados.
- **Não "Pronto"/"Salvar":** sugerem que sair de outro jeito (voltar do Android) descarta, o que é falso (D-004) e cria dois caminhos com significados aparentes diferentes (R4). Também não há caminho de cancelar: editar não tem desfazer (D-021); quem quiser desistir troca de volta.
- **Não "Cancelar":** diria que a mudança não vale.
- **Não "Sair da lista":** é outra saída (para o Início); o mesmo rótulo para dois destinos quebra a previsibilidade (N4).
- **O que tranquiliza quem tem medo de perder** é a combinação: linha fixa "as mudanças valem na hora", prévia que muda na hora e, ao voltar, o cabeçalho da lista já com o nome, a cor e o ícone novos. **Sem aviso de "salvo"**: um aviso a cada mudança é ruído e sugere que salvar é um evento que pode falhar.

**Voltar do Android (R1, critério 7 da PO-028):**
- Teclado aberto no nome: o primeiro voltar fecha o teclado (o sistema consome) e **sai do campo**, valendo a regra do nome vazio (4.3). O segundo voltar volta à lista.
- Teclado fechado: volta **à mesma lista**. Nunca ao Início, nunca a outra lista. Vale também para o voltar preditivo e o gesto de voltar do Android.
- Depois disso, na lista, o voltar segue a UX-A (sai para o Início).

**iOS:** não há voltar do sistema; a saída visível é o caminho. O app troca de tela por estado, sem pilha de navegação, então não há gesto de borda. Se um dia o `tech-lead` adotar React Navigation, o gesto de borda na tela "Editar lista" pode voltar à lista (não há deslize de item nessa tela para disputar com ele, diferente da UX-A I4).

**Toque duplo:** a saída fica no mesmo canto de "Sair da lista". Dois toques rápidos podem voltar à lista e logo sair para o Início. Não perde nada (D-004). **[Opinião]** Risco baixo; não peço proteção.

### 4.3 Salvar na hora, nome vazio e contador (decisão 3; E5, E6, E7)

- **Cor e ícone:** valem **no toque**, gravados na hora. A prévia muda junto. O ícone selecionado usa a cor selecionada, como na criação.
- **Nome:** é gravado **a cada mudança**, desde que o texto limpo (sem espaços nas pontas, espaços repetidos reduzidos, como o `cleanText`) não seja vazio. Assim, fechar o app à força logo depois de digitar mostra o nome novo (critério 5 da PO-028), sem depender do segundo plano.
- **Nome vazio ou só espaços:** enquanto o campo está vazio, nada é gravado. Ao **sair do campo** (tocar fora, tocar numa cor ou num ícone, fechar o teclado, voltar do Android) ou ao **sair da tela**, se o campo estiver vazio, ele volta a mostrar o nome que a lista tinha **quando a tela "Editar lista" abriu**, e é esse nome que fica. Sem mensagem de erro, sem cor de erro, sem bloquear a saída (critério 6). Motivo de usar o nome da abertura, e não o último gravado: quem apaga letra por letra ("Mercado" → "M" → "") e sai espera o "Mercado" de volta, não o "M". **[app]** Se o app for morto exatamente no meio dessa sequência, pode ficar um nome parcial, como "M"; o risco é aceito (a pessoa corrige depois, nada se perde).
- **Enter no nome:** fecha o teclado e fica na tela (tecla de ação "concluído"). Diferente da criação, Enter **não** sai da tela: a pessoa pode querer trocar a cor em seguida, e uma saída pelo Enter seria uma surpresa (COGA 4.5.1). **[Opinião]**
- **Contador e limite (D-033):** os mesmos da criação: limite de 40 (o campo para de aceitar, sem cor de erro), contador "{n}/40" visível de 30 a 40 caracteres e os dois anúncios do W-1 (ao **chegar** a 30 e a 40 digitando ou colando). Se o nome já tem 30 ou mais ao abrir a tela, o contador já aparece, **sem** anúncio na abertura (nada mudou).
- **Foco inicial (E6): nenhum.** O teclado aberto à toa cobriria cor, ícone, prévia e "Apagar lista" a 360 × 640 dp, e quem veio trocar a cor ou apagar teria de fechá-lo antes. Renomear custa um toque a mais (tocar no campo), com o cursor no fim do texto. Diferença com a criação, onde o foco no nome faz sentido porque o nome é obrigatório e vazio (UX-B D-3). Com leitor de tela, o foco vai para o título "Editar lista".
- **Prévia (E7):** mantida. Mostra o cartão como ficará no Início, com a **contagem real** da lista ("3 pendentes", "Tudo concluído", "Sem itens"), e não o "Sem itens" fixo da criação. Também serve de espaço sem toque entre a grade de ícones e "Apagar lista" (4.4). Rótulo acessível único com nome, cor, ícone e contagem (como a UX-B §4.5), sem ser região viva.
- **"Em uso" (decisão 9; D-PO-04, D-PO-06):** nada visível de novo. Na edição, como na criação, nenhuma cor ou ícone aparece marcado como "em uso" (UX-B §4.5, item 3); repetir é permitido. A pré-seleção da próxima "Nova lista" é calculada quando ela abre, sobre as listas que existem naquele momento, então já reflete a cor e o ícone novos. A lista apagada sai do cálculo; como abrir "Nova lista" encerra o aviso (4.6), não há momento ambíguo em que a lista "talvez volte".

### 4.4 "Apagar lista" (decisão 4; E8)

**Posição:** o último elemento do conteúdo rolável, depois da prévia, separado dela por uma divisória e por **≥ 32 px** (`space.2xl` ou o que o DO-4 definir). Motivos:
- **Separado das escolhas comuns:** entre a grade de ícones e "Apagar lista" há a prévia, que não é tocável. Um toque que erra o último ícone cai na prévia, não no apagar (N5).
- **Não fica na barra fixa de baixo:** lá, com o teclado aberto, o `KeyboardAvoidingView` o levaria para logo acima do teclado, o pior lugar possível (R3). Também não é o "botão principal" da tela.
- **Não fica onde estava o botão "Editar lista" (canto superior direito) nem na saída (canto superior esquerdo):** um toque duplo em "Editar lista" cairia em "Apagar lista" na tela nova. É a armadilha mais provável, e por isso é crítica (C2).
- Em telas pequenas fica abaixo da dobra (exige rolar); em telas altas pode ficar visível embaixo. **[Opinião]** Embaixo é zona do polegar, mas, nesta tela, o uso comum é o nome (topo) e as escolhas (meio); a rolagem não dispara o botão (toque que vira arrasto não ativa o `Pressable`).

**Com o teclado aberto: escondido** (fora da tela e da árvore de acessibilidade); volta quando o teclado fecha. Ele está no fim do conteúdo, então sumir não desloca nada acima dele. Motivo: com o teclado aberto, a área visível encolhe e o fim do formulário pode encostar no teclado, onde um toque errado ao digitar é comum.

**Aparência:** botão `text` tom `danger` (`#B42318`, 6,57:1 sobre branco), com `trash` antes do texto, altura ≥ 44 px e área de toque ≥ 44 × 44. **Não** é botão cheio vermelho: um bloco vermelho chama o olho e vira o elemento mais forte da tela, que é o oposto do que se quer. A regra do átomo botão ("`danger` só para 'Apagar' da edição do item") precisa ser ampliada pelo DO-4 para "ações de apagar com desfazer: item e lista", nunca para cobrança ou erro (plano §1.6).

**O que impede o toque acidental sem confirmação:** (1) são dois passos deliberados (abrir "Editar lista" e então apagar), nenhum deles um gesto; (2) a posição acima; (3) o texto diz exatamente o que acontece; (4) se ainda assim acontecer, o aviso com "Desfazer" e, depois dele, a lixeira (D-PO-06). Nenhum diálogo, nenhum "segure para apagar" (seria um gesto escondido e difícil para quem tem tremor ou usa leitor de tela).

**Rótulo e anúncio:** texto visível "Apagar lista" (W-3). Rótulo acessível com o nome da lista ("Apagar lista {nome}", como o "Apagar item {item}" do W-1), papel botão; dica dizendo que vai para a lixeira e dá para desfazer (W-3). O resultado é comunicado pelo aviso no Início (4.5).

**`accessibilityAction` para apagar:** **não** acrescento uma ação "Apagar lista" no título ou no cabeçalho da lista. As ações de acessibilidade espelham caminhos visuais escondidos (deslize, lote); aqui o caminho visível é um botão comum, alcançável na ordem de leitura. Uma ação "Apagar lista" direto da tela da lista seria um atalho **mais curto** que o dos outros usuários, sem passar pela tela onde o usuário decidiu que apagar fica (D-036), e ficaria a um item de distância de "Editar lista" no menu de ações do TalkBack. O critério 11 da PO-029 ("botão rotulado e também `accessibilityAction`, conforme a UX") fica atendido pelo botão rotulado; a ação de acessibilidade do acesso é a "Editar lista" do título.

### 4.5 Depois de apagar: Início, foco e anúncio (decisão 5; E9)

**O que acontece, nesta ordem:** a lista vai para a lixeira, numa operação só (PO-029, critério 7) → a tela muda para o Início → o Início aparece **já sem a lista** e com "{n} listas" atualizado no primeiro quadro (sem cartão sumindo com animação: a pessoa não o via) → o aviso aparece acima de "Nova lista".

**Leitor de tela [app]:** na troca de tela, o TalkBack costuma anunciar a tela nova ou pôr o foco no primeiro elemento, e o anúncio de uma região viva que aparece ao mesmo tempo pode ser engolido (R5). No iOS, o mesmo vale para `announceForAccessibility` logo depois de uma mudança de tela. Decisão: **o foco do leitor de tela vai para o aviso** (a mensagem), que é lida ao receber o foco; o próximo elemento é "Desfazer". **Sem anúncio separado** além disso, para não ler duas vezes.
- Por que aqui o aviso recebe o foco, se na UX-A ele não recebe: lá o foco estava num lugar útil (o campo de novo item, durante a adição rápida) e não podia ser roubado. Aqui a troca de tela já tirou o foco de onde estava; ele vai para algum lugar de qualquer jeito, e o lugar mais útil é a única coisa que mudou e que dá para desfazer.
- Alternativas descartadas: o cartão vizinho (o anúncio do aviso compete com a leitura do cartão e pode se perder); o título "Minhas listas" (o aviso fica fora do caminho de quem não sabe que ele existe).
- Quando o aviso some (por "Desfazer", "Fechar aviso" ou ao deslizar), o foco vai para o cartão devolvido (desfazer, 4.7) ou para o primeiro cartão; sem listas, para "Nova lista".
- **Implementação, só como orientação ao `tech-lead`:** mover o foco depois de o aviso estar na tela (`AccessibilityInfo.setAccessibilityFocus` com a referência do elemento, depois do layout). Não depender só de `accessibilityLiveRegion` nem de `announceForAccessibility` neste caso.

**Sem leitor de tela:** nada de foco; o aviso aparece como o dos itens.

### 4.6 Aviso no Início (decisão 6; E10)

- **Mesma molécula** ([aviso com ação](../ui/moleculas/aviso-com-acao.md)), mesma aparência, mesma regra de corte. Não é um segundo componente.
- **Posição:** acima da barra "Nova lista", a `space.xs` dela, com a largura dos cartões. Nunca cobre "Nova lista". Enquanto visível, a lista de cartões ganha espaço extra embaixo (altura do aviso + `space.xs`), para o último cartão poder rolar até ficar acima dele.
- **Tempo e acessibilidade (UX-A D1):** ≥ 8 s, ou o "Tempo para agir" do Android se for maior; pausa enquanto o dedo está no aviso; **sem tempo com leitor de tela**; dispensa por deslize para o lado e pela ação "Fechar aviso".
- **O que encerra o aviso** (e a lista fica na lixeira):
  - o tempo;
  - dispensar (deslizar ou "Fechar aviso");
  - **tocar num cartão** (abre a outra lista);
  - **tocar em "Nova lista"**;
  - **tocar no acesso à lixeira** (acrescentado pela [UX-E](PO-031-lixeira-de-listas.md) §4.1: a lixeira abre já com a lista dentro);
  - o app ir para o segundo plano ou ser fechado.

  Rolar o Início ou tocar numa área vazia **não** encerra. Tocar num cartão encerra **e** abre a lista; isso é esperado (R5): o texto do aviso diz "foi para a lixeira", o que ensina onde procurar depois. Coincide com a PO-029 ("ao abrir ou criar outra lista ou ao fechar o app").
- **Um aviso por vez:** chegar ao Início com o aviso de lista apagada nunca convive com um aviso de item, porque abrir "Editar lista" já encerrou o de item (E12). Apagar outra lista enquanto o aviso está visível exige abrir uma lista, o que encerra o aviso. Se, por qualquer caminho futuro, surgir uma ação nova com desfazer no Início, ela **substitui** o aviso (UX-A D2).
- **O que o texto precisa comunicar (para o W-3):** (1) qual lista (o nome); (2) que ela **foi para a lixeira** (critério 4 da PO-029; ensina onde ela fica, R7); (3) nada de culpa nem de prazo no aviso (o prazo é assunto da lixeira, L-1). Limites: **1 linha com fonte padrão, 40 caracteres no total** a 360 dp (mesmo espaço do aviso de item); até 2 linhas com fonte ≥ 130%. A molécula corta **no fim**, então a parte fixa ("lixeira") tem de vir **antes** do nome, ou o W-3 e o DO-4 combinam outro corte que nunca esconda a parte fixa. Com um nome de 40 caracteres, o nome é cortado com "…" e "Desfazer" nunca é cortado. Anúncio (lido ao receber o foco): até 60 caracteres, com o nome (cortado se preciso) e que dá para desfazer.
- **D-042 (antes L-3, decidida):** a lixeira abre pelo Início, e o acesso aparece junto com este aviso ([UX-E](PO-031-lixeira-de-listas.md) §4.1). O texto "foi para a lixeira" e o acesso visível ao mesmo tempo ensinam onde ela fica.

### 4.7 "Desfazer" (decisão 7; E11)

- A lista volta **na mesma posição** do Início (ordem de criação), com nome, cor, ícone, itens (texto, estado e ordem) e estado da seção "Concluídos" (PO-029, critério 5). Ela não aparece na lixeira.
- **A pessoa fica no Início.** Não reabre a lista: uma mudança de tela no "Desfazer" seria uma surpresa, e o restaurar da lixeira também não abre a lista (plano, UX-E 8). Reabrir custa um toque no cartão.
- **Rolagem:** se o cartão devolvido ficar fora da área visível (lista longa), o Início rola o mínimo para mostrá-lo inteiro, acima do lugar onde o aviso estava. Sem isso, com a lista no fim, o "Desfazer" só mudaria a contagem do topo, e a pessoa não veria que deu certo (N1). Rolagem animada curta; **com "reduzir movimento", sem animação**.
- **O cartão entra** com transição de opacidade curta (`duration.fast`); com "reduzir movimento", aparece direto. Sem deslocamento dos outros cartões animado.
- **Leitor de tela [app]:** o foco vai para o cartão devolvido, que é lido (nome e contagem, UX-B §4.3). Sem anúncio extra (mesma regra do W-1 para itens).
- "Desfazer" só funciona uma vez (o aviso some no primeiro toque).

### 4.8 Estados (decisão 8)

| Estado | Comportamento |
|---|---|
| **Apagar a única lista** | Início sem cartões, com "0 listas" (ver Dt1), o estado vazio e o aviso acima de "Nova lista". "Desfazer" traz a lista de volta e o estado vazio some. O aviso não cobre o texto do estado vazio (o texto fica no meio da área; o aviso, embaixo). |
| **Texto do Início vazio depois de apagar** | Hoje: "Nenhuma lista ainda. Crie a primeira abaixo." Logo depois de apagar, "ainda" e "a primeira" soam como app recém-instalado e negam o que a pessoa acabou de fazer (R6). O texto nesse caso precisa: ser neutro, não falar de "primeira", não comemorar ("tudo limpo!") nem lamentar, e apontar "Nova lista". **Recomendação:** um único texto neutro que sirva também para o primeiro uso (o app não sabe com certeza se a pessoa "já teve listas" depois que a lixeira for esvaziada), escrito pelo W-3. O primeiro uso de verdade é da PO-030 (P-06), que pode trocá-lo depois. O Início vazio **com listas na lixeira** é da UX-E (decisão 7 dela). |
| Lista vazia, só pendentes, só concluídos, os dois | Mesmo fluxo de editar e de apagar. A prévia mostra a contagem real. O aviso não muda (não diz quantos itens). "Desfazer" devolve o estado da seção "Concluídos" (aberta ou recolhida). |
| Nome com 40 caracteres | Cabeçalho normal: 2 linhas com "…" (inalterado: o selo saiu da linha de navegação, não da de identidade); compacto: 1 linha com "…". Campo: rola na horizontal dentro do campo, com o contador "40/40". Prévia: 2 linhas com "…". Aviso: nome cortado com "…", parte fixa e "Desfazer" inteiros. |
| Fonte ampliada (130%) a 360 × 640 dp | Cabeçalho da lista: "Editar lista" desce para uma linha própria se não couber (4.1). "Editar lista": a saída fica fixa no topo e visível; o formulário rola; "Apagar lista" fica no fim, inteiro. Aviso no Início: até 2 linhas. O DO-4 mede tudo nessa condição. |
| Fonte ampliada (200%) | Nada cortado, tudo alcançável por rolagem; os botões crescem em altura. |
| Teclado aberto em "Editar lista" | Título, campo e contador visíveis acima do teclado; "Apagar lista" escondido (4.4); cor, ícone e prévia rolam. |
| Teclado aberto na lista | Cabeçalho compacto sem "Editar lista"; ação no título para o leitor de tela (4.1). |
| Reduzir movimento | Sem animação na troca de tela (o app já troca sem animação), no aviso (entra e sai sem opacidade animada), no cartão devolvido e na rolagem até ele. |
| App fechado com o aviso visível | Ao reabrir: Início sem a lista, sem aviso; a lista está na lixeira (PO-029, critério 7). |
| Leitor de tela | Aviso sem tempo; foco no aviso depois de apagar e no cartão depois de desfazer; ação "Editar lista" no título da lista. |

### 4.9 Plataformas

| Ponto | Android | iOS |
|---|---|---|
| Sair de "Editar lista" | Botão visível ou voltar do sistema (inclusive gesto e voltar preditivo) → **mesma lista**. Com teclado aberto, o primeiro voltar fecha o teclado e encerra o campo. | Só o botão visível (sem pilha de navegação, não há gesto de borda). |
| Fechar o teclado na lista para ver "Editar lista" | Voltar fecha o teclado (UX-A D7). | Não há voltar. **[app]** Garantir um jeito de fechar o teclado sem enviar nada, por exemplo rolar a lista (`keyboardDismissMode="on-drag"` ou `"interactive"`), senão o botão some de vez enquanto a pessoa digita (Dt5). |
| Anúncio do aviso no Início | Foco movido para o aviso (não só região viva). | Foco movido para o aviso (não só `announceForAccessibility`). |
| Tempo do aviso | Maior entre 8 s e "Tempo para agir". | 8 s. |
| Seletores de cor e ícone | `radio` dentro de `radiogroup` (como a criação). | Idem; o VoiceOver lê "selecionado". |

### 4.10 Regras de produto

| Regra | Situação |
|---|---|
| D-003 modo foco | **Respeitada.** "Editar lista" só mexe na lista aberta e só volta para ela; apagar leva ao Início, nunca a outra lista; nada na edição leva à lixeira. O cabeçalho continua sem navegação para outras listas (o botão novo é uma ação da própria lista). |
| D-004 / D-020 salvar na hora, sem confirmação | **Respeitada.** Sem "salvar", sem "Pronto", sem diálogo. Cor e ícone no toque; nome a cada mudança. |
| D-021 / D-037 desfazer | **Respeitada.** Apagar lista tem desfazer; editar não precisa (o próprio formulário desfaz). |
| D-036 lugar | **Respeitada.** Botão visível no cabeçalho da lista; nada no Início. |
| D-038 conteúdo | **Respeitada.** Mesmo formulário da criação, preenchido; mesmas 5 cores e 10 ícones, grátis. |
| D-039 / D-PO-06 lixeira | **Respeitada.** Apagar manda para a lixeira; "Desfazer" devolve sem passar por ela. |
| D-005 adição rápida | Não afetada. O cabeçalho compacto não ganha nada; o botão novo não fica perto da barra do novo item. |
| D-006 / D-020 deslize | Não afetada. Nenhum gesto novo; a tela da edição não tem deslize. |
| D-033 nome | **Respeitada.** 40 caracteres, contador a partir de 30, na edição como na criação. |
| Visão §9 | Vermelho só em "Apagar lista"; aviso neutro; Início vazio sem culpa nem comemoração. |

### 4.11 Ligação com a UX-E (decisão 10)

O que a lixeira **herda** daqui (a UX-E não deve contradizer; se precisar, registra como ajuste pedido ao `lider-design`, plano §1.1):
1. **O aviso no Início** (4.6): posição, regras, o que o encerra, foco do leitor de tela. Os avisos de "apagar de vez" e "esvaziar" dentro da lixeira usam a mesma molécula e as mesmas regras.
2. **Os dois níveis de recuperação** (D-PO-06): "Desfazer" devolve a lista sem passar pela lixeira; depois do aviso, a lixeira.
3. **Do ponto de vista da pessoa, a lista "entra" na lixeira quando o aviso some** (tempo, dispensa, abrir ou criar lista, segundo plano). Enquanto o aviso está visível, ela "ainda não está" lá. **Por baixo, o dado pode ir para a lixeira já no toque** (é o que torna o fechamento forçado seguro, PO-029 critério 7); a diferença é só de apresentação. A [UX-E](PO-031-lixeira-de-listas.md) §4.1 decidiu: o acesso à lixeira aparece **junto com o aviso**, numa linha do topo do Início que já tem a altura reservada (sem salto de layout), e tocar nele encerra o aviso.
4. **Restaurar** pode seguir o 4.7: mesma posição de origem, sem abrir a lista, cartão entrando sem deslocamento, foco no cartão.
5. **Início vazio**: a UX-D define o texto neutro para "zero listas" (4.8); a UX-E decide o que muda quando há listas na lixeira.

## 5. Problemas e recomendações

### Crítico
- **C1. Voltar do Android na edição indo para o Início.** Se "Editar lista" for tratada como "mais uma tela" que o voltar fecha até o Início, ou se o `BackHandler` da lista (que hoje sai para o Início) continuar ativo por baixo, a pessoa perde o lugar (R1). **Recomendação:** voltar do Android em "Editar lista" = a saída visível = **a mesma lista**; com teclado aberto, o primeiro voltar só fecha o teclado (E4). Critério [app] para o `qa-mobile`.
- **C2. "Apagar lista" num lugar de toque acidental.** Na barra fixa de baixo, ele subiria para cima do teclado; no canto superior direito, um toque duplo em "Editar lista" o acionaria; perto da grade de ícones, um toque errado o acionaria. Sem confirmação, qualquer um desses leva a pessoa ao Início com um susto (R3). **Recomendação:** fim do conteúdo rolável, depois da prévia, com divisória e ≥ 32 px; escondido com o teclado aberto; nunca na barra fixa nem nos cantos superiores (E8).
- **C3. Anúncio do aviso engolido pela troca de tela.** Com TalkBack, quem apaga sem querer pode nunca saber que dá para desfazer (e o aviso, sem tempo, ficaria esquecido até abrir outra lista). **Recomendação:** mover o foco do leitor de tela para o aviso depois de apagar; não depender só de região viva ou `announceForAccessibility` (E9).

### Importante
- **I1. Nome vazio gravado ou nome parcial devolvido.** Gravar a cada tecla sem regra grava "" ou devolve o último pedaço digitado. **Recomendação:** gravar só texto limpo não vazio; ao sair do campo ou da tela com o campo vazio, voltar ao nome **da abertura da tela** (E5).
- **I2. "Pronto"/"Salvar" sugerindo que outras saídas descartam.** **Recomendação:** uma saída só, com texto de "voltar à lista"; linha fixa "as mudanças valem na hora"; prévia ao vivo; sem aviso de "salvo" (E4, E5).
- **I3. Terceiro elemento na linha de navegação.** "Sair da lista", selo e botão não cabem a 360 dp. **Recomendação:** selo para a linha de contagem (arranjo da V2 da UX-C), botão à direita com ≥ 24 px de "Sair da lista"; com fonte ampliada, o botão desce para uma linha própria (E1). O DO-4 mede.
- **I4. Botão "Editar" lido como "editar itens".** **Recomendação:** texto visível "Editar lista" (ou o que o W-3 escrever, desde que diga "lista"), nunca só ícone nem só "Editar" (4.1). A F2 pode observar (seção 7.4).
- **I5. Início vazio dizendo "ainda" e "a primeira" logo depois de apagar.** **Recomendação:** texto neutro único (4.8), escrito pelo W-3; a PO-030 pode revê-lo.
- **I6. Teclado aberto à toa ao entrar na edição.** **Recomendação:** sem foco inicial (E6).
- **I7. "Desfazer" sem retorno visível com a lista fora da tela.** **Recomendação:** rolar até o cartão devolvido; foco nele com leitor de tela (E11).
- **I8. Ação sumindo para o leitor de tela no cabeçalho compacto.** **Recomendação:** `accessibilityAction` "Editar lista" no título, nos dois modos (E2).

### Detalhe
- **Dt1. "0 listas" no topo do Início vazio.** O app mostra "0 listas" (`plural(0, …)`), acima de um texto que já diz que não há listas. **Recomendação:** com zero listas, esconder a linha de contagem ou o W-3 dá um texto próprio; não mostrar "0 …" (mesmo princípio da UX-B I-2).
- **Dt2. Enter no nome fecha o teclado e fica na tela** (4.3).
- **Dt3. Contador já visível ao abrir com nome ≥ 30**, sem anúncio na abertura (4.3).
- **Dt4. Abrir "Editar lista" encerra o aviso de item** (E12).
- **Dt5. iOS sem jeito de fechar o teclado na lista.** Sem voltar do sistema, quem está digitando só vê "Editar lista" de novo se o teclado fechar. **Recomendação:** fechar o teclado ao rolar a lista. Vale também para o MVP atual; passar ao `tech-lead`.
- **Dt6. Toque duplo na saída da edição** pode levar ao Início; sem perda, sem proteção (4.2).
- **Dt7. A linha "pode trocar" da criação não aparece na edição**; no lugar dela, a linha "as mudanças valem na hora" (4.2).

## 6. Critérios de aceite de UX (por história)

> Complementam os critérios de produto das histórias. **[app]** = não simulado no protótipo; vai para `tech-lead` e `qa-mobile`.

### PO-028 – Editar lista (parecer: Aprovado com ajustes)
1. Com o teclado fechado, o cabeçalho da lista mostra, à direita da linha de navegação, um botão com ícone e texto visível que diz "lista" (W-3), área de toque ≥ 44 × 44 px, com ≥ 24 px de espaço sem toque até "Sair da lista". O selo "Modo foco" fica na linha de contagem.
2. Com fonte ampliada em que os dois botões não cabem lado a lado com 24 px entre eles, o botão de editar vai para uma linha própria abaixo, alinhado à direita, sem corte e sem virar só ícone.
3. Com o teclado aberto, o cabeçalho compacto continua como na UX-A §10.2, sem o botão. **[app]** O título da lista tem a `accessibilityAction` "Editar lista" com o teclado aberto e com ele fechado.
4. **[app]** Ordem de leitura do cabeçalho normal: "Sair da lista" → botão de editar → título → contagem. O botão tem papel botão e rótulo que contém o texto visível.
5. Tocar no botão com um item aberto pelo deslize fecha o item e abre "Editar lista"; com um item em edição, salva a edição e abre "Editar lista". O aviso de item que estiver visível some e a exclusão vale.
6. "Editar lista" é uma tela inteira com, de cima para baixo: saída, título "Editar lista", linha "as mudanças valem na hora" (W-3), Nome, Cor, Ícone, Prévia, divisória e "Apagar lista". Não há barra inferior, botão "Salvar", "Pronto", "Cancelar" nem diálogo.
7. Ao abrir, o nome, a cor e o ícone atuais estão preenchidos e selecionados, nenhum campo tem foco e o teclado está fechado. **[app]** Com leitor de tela, o foco vai para o título "Editar lista".
8. Tocar numa cor ou num ícone muda a seleção, a prévia e o valor gravado na hora. **[app]** Fechar o app à força logo depois e reabrir mostra o valor novo.
9. Digitar no nome grava o texto limpo a cada mudança, se não for vazio. **[app]** Fechar o app à força logo depois de digitar e reabrir mostra o nome novo.
10. Apagar todo o nome (ou deixar só espaços) e sair do campo (tocar fora, tocar numa cor ou num ícone, fechar o teclado, **[app]** voltar do Android) ou sair da tela faz o campo voltar ao nome que a lista tinha quando a tela abriu; esse é o nome que fica. Sem mensagem nem cor de erro, e a saída não é bloqueada.
11. Enter no nome fecha o teclado e mantém a pessoa em "Editar lista".
12. O nome aceita no máximo 40 caracteres; o contador "{n}/40" aparece de 30 a 40 caracteres, inclusive ao abrir com um nome que já tem 30 ou mais (nesse caso, sem anúncio); **[app]** os anúncios ao chegar a 30 e a 40 são os do W-1.
13. As 5 cores e os 10 ícones são os mesmos da criação, sem indicação de "em uso", todos selecionáveis, com área de toque ≥ 44 × 44 px; **[app]** anunciados como opções de grupo com estado selecionado e posição.
14. A prévia mostra o cartão como no Início, com a contagem real da lista, e muda junto com nome, cor e ícone; **[app]** é um único elemento com nome, cor, ícone e contagem no rótulo.
15. A saída fica no canto superior esquerdo, com chevron e texto de "voltar à lista" (W-3), e leva **à mesma lista**, com o nome, a cor e o ícone novos já no cabeçalho e no botão "+". **[app]** Com leitor de tela, o foco volta ao título da lista, que lê o nome atual.
16. **[app]** Voltar do Android (botão, gesto e voltar preditivo) em "Editar lista": com o teclado aberto, o primeiro fecha o teclado (e encerra o campo, critério 10); com o teclado fechado, volta à mesma lista. Nunca vai ao Início nem a outra lista.
17. Itens, estados, ordem e estado da seção "Concluídos" não mudam depois de editar.
18. Depois de editar, o cartão da lista no Início mostra o nome, a cor e o ícone novos; a próxima "Nova lista" pré-seleciona cor e ícone considerando os valores novos (D-PO-04).
19. Com fonte de 130% a 360 × 640 dp, a saída continua visível no topo, nada é cortado e todo o formulário é alcançável por rolagem.

### PO-029 – Apagar lista (parecer: Aprovado com ajustes)
1. "Apagar lista" é o último elemento do conteúdo de "Editar lista", depois da prévia, separado por divisória e ≥ 32 px; botão de texto em `#B42318` com ícone `trash`, área de toque ≥ 44 × 44 px, sem fundo vermelho cheio.
2. "Apagar lista" nunca está na barra fixa de baixo, nunca no canto superior direito nem no esquerdo da tela.
3. Com o teclado aberto, "Apagar lista" não aparece (nem para o leitor de tela); volta quando o teclado fecha, sem deslocar nada acima dele.
4. **[app]** O rótulo acessível do botão inclui o nome da lista; a dica diz que vai para a lixeira e dá para desfazer (W-3). Não existe ação de acessibilidade "Apagar lista" fora da tela "Editar lista".
5. Tocar em "Apagar lista" leva direto ao Início, sem diálogo. O Início já aparece sem a lista e com "{n} listas" atualizado (sem cartão saindo com animação).
6. O aviso aparece acima da barra "Nova lista", sem cobri-la, com o nome da lista, a informação de que ela foi para a lixeira e "Desfazer" (≥ 44 × 44 px). Com um nome de 40 caracteres, só o nome é cortado ("…"); a parte fixa e "Desfazer" ficam inteiros. Até 2 linhas com fonte ≥ 130%.
7. Enquanto o aviso está visível, o último cartão consegue rolar até ficar acima dele.
8. O aviso fica ≥ 8 s, pausa com o dedo sobre ele e some ao deslizar para o lado. **[app]** No Android, o tempo é o maior entre 8 s e o "Tempo para agir"; com TalkBack ou VoiceOver, o aviso não some por tempo e tem a ação "Fechar aviso".
9. **[app]** Com leitor de tela, depois de apagar o foco vai para o aviso, que é lido uma vez (sem anúncio duplicado); o próximo elemento é "Desfazer".
10. Tocar num cartão, em "Nova lista", no acesso à lixeira (UX-E), ou **[app]** mandar o app para o segundo plano encerra o aviso; a lista não volta ao Início e **[app]** está na lixeira. Rolar o Início não encerra.
11. "Desfazer" devolve a lista na mesma posição, com nome, cor, ícone, itens (texto, estado e ordem) e estado da seção "Concluídos"; a pessoa continua no Início; a contagem do topo volta; a lista não aparece na lixeira.
12. Se o cartão devolvido estiver fora da vista, o Início rola até mostrá-lo inteiro; **[app]** com "reduzir movimento", sem animação; o cartão entra sem animação de deslocamento.
13. **[app]** Com leitor de tela, depois de "Desfazer" o foco vai para o cartão devolvido (nome e contagem).
14. Apagar a única lista mostra o Início vazio com o texto neutro do W-3 (sem "ainda" nem "primeira"), sem "0 listas" (Dt1), e o aviso funcionando; "Desfazer" traz a lista de volta e o texto vazio some.
15. Funciona igual para lista vazia, só com pendentes, só com concluídos e com os dois.
16. **[app]** Fechar o app à força com o aviso visível e reabrir: Início sem a lista, sem aviso, lista na lixeira. Fechar logo depois de "Desfazer" e reabrir: lista inteira no Início.
17. A lista apagada não conta como cor e ícone "em uso" na próxima "Nova lista" (abrir "Nova lista" encerra o aviso antes do cálculo).
18. **[app]** Com "reduzir movimento", o aviso entra e sai sem animação.

## 7. Dependências e limites

### 7.1 Para o `ux-writer` (W-3), com limite sugerido
| Texto | Limite | Observação |
|---|---|---|
| Botão do cabeçalho (visível) | 12 | Tem de dizer "lista"; rótulo acessível contém o texto visível |
| Dica do botão (acessibilidade) | 40 | O que a tela tem (nome, cor, ícone, apagar) |
| Ação de acessibilidade do título | 20 | Mesmo nome do botão |
| Título da tela | 20 | "Editar lista" |
| Saída da tela | 16 | Diz "voltar à lista"; nunca "Pronto", "Salvar", "Cancelar", "Sair da lista" |
| Linha "as mudanças valem na hora" | 40; 1 linha a 360 dp | Neutra; tranquiliza sem prometer "salvo" a cada toque |
| "Apagar lista" | 14 | Rótulo acessível com o nome; dica: vai para a lixeira, dá para desfazer (40) |
| Aviso de lista apagada | 40 no total; 1 linha | Nome + "lixeira"; parte fixa **antes** do nome (corte no fim) |
| Anúncio do aviso (lido ao receber o foco) | 60 | Nome (cortado se preciso) + dá para desfazer |
| Início vazio | 50 | Neutro, sem "ainda" nem "primeira", aponta "Nova lista"; serve também para o primeiro uso |
| Contador do nome | 8 | Já existe no W-1 §7.1 ("{n}/40"); vale também na edição |
| Prévia (rótulo acessível) | — | Como a da criação, com a contagem real |

### 7.2 Para o `design-ops` (DO-4)
Linha de navegação com "Sair da lista" e o botão de editar (medição a 360 dp com 100%, 115% e 130%; ponto em que o botão desce) · selo "Modo foco" na linha de contagem (reaproveitar a medição da V2) · formulário em modo "editar" (sem barra inferior, linha "valem na hora", prévia com contagem real, divisória e "Apagar lista") · regra ampliada do tom `danger` (apagar com desfazer: item e lista) · aviso com ação no Início (posição, espaço extra na rolagem, variação "lista apagada") · Início vazio sem "0 listas" · tudo medido a 360 × 640 dp com teclado aberto e fonte 130%.

### 7.3 Para o `designer-ui` (UI-3)
Estado `edit` sem mudar o estado inicial da F2 (plano §1.4) · sem `confirm()` · toque duplo em "Editar lista" não pode cair em "Apagar lista" (conferir) · "Apagar lista" escondido com o campo de nome em foco · lista do que não dá para simular: voltar do Android, foco do leitor de tela, teclado real, segundo plano, fechamento forçado.

### 7.4 Para a F2 (`pesquisador-design`), se o link for republicado
O botão novo no cabeçalho pode atrair toques na **T3** (corrigir um item). Observar se alguém toca no botão de editar a lista tentando editar um item, e se o selo "Modo foco" na linha de contagem é notado como antes. Se o link não for republicado, nada muda na F2.

### 7.5 Para o `tech-lead`
Quarto estado de tela (`edit` com o `id`), com `BackHandler` próprio e o da lista inativo enquanto ela está aberta (C1) · gravar o nome a cada mudança não vazia e guardar o nome da abertura (I1) · mover para a lixeira e desfazer atômicos, preservando os `id` (posição no Início) · aviso no Início com foco do leitor de tela movido por código (C3) · `keyboardDismissMode` na lista no iOS (Dt5).

## 8. Perguntas em aberto

Nenhuma bloqueia a próxima etapa; todas têm recomendação aplicada acima. **Não há pergunta nova para o usuário**: as decisões dele (D-036 a D-039) foram seguidas sem ressalva séria.

**Já aberta com o usuário, que toca a UX-D só de leve** (a antiga pergunta 1, L-3, foi respondida em 2026-11-16: D-042, lixeira pelo Início):
2. **P-06 (PO-030, primeiro uso sem listas).** O texto neutro do Início vazio (4.8) vale também para o primeiro uso até a PO-030 existir. **Recomendação:** aceitar o texto neutro agora e deixar a PO-030 revê-lo, se entrar.

**Para o `product-owner` (registro, não bloqueia):**
3. **Texto do Início vazio.** Confirmar que trocar "Nenhuma lista ainda. Crie a primeira abaixo." por um texto neutro único não invade a PO-030. **Recomendação:** sim, é ajuste de texto, não de fluxo.
4. **R13 (ações futuras em "Editar lista").** A tela não foi desenhada como menu; se "Exportar esta lista" (PO-013) vier, entra como linha própria acima da divisória de "Apagar lista", nunca perto dele. Registro para o plano da PO-013.

**Para o `lider-design` (conferência, etapa 3):**
5. **Selo "Modo foco" na linha de contagem também no MVP** (até aqui, só na variante). Confirmar e repassar ao `pesquisador-design` por causa do material da F2 (plano §1.4).

## 9. Registro da delegação ao Ollama (`qwen3:8b`)

| Tarefa | Entrada | Conferência |
|---|---|---|
| Revisão ortográfica | Seção 1 (resumo e tabela de decisões) | **Inútil:** repetiu frases idênticas como "correção", sugeriu trocar aspas e apontou um erro inexistente ("Abir"; o texto tem "Abrir"). Descartado; reli eu mesmo. |
| Revisão ortográfica | Seção 2 e critérios da PO-029 (duas chamadas) | Saída vazia ou tempo esgotado. Reli eu mesmo. |

Não delegados: leitura das fontes (extração de código e de arquivos estruturados vai por `grep`/`sed`, conforme `docs/processo/delegacao-ollama.md`), decisões, medições estimadas, critérios de aceite, pareceres e perguntas.

## 10. Ajustes depois da UX-E (2026-11-16)

- L-1 a L-3 viraram decisões do usuário (D-040 a D-042). A antiga pergunta 1 (L-3) saiu da seção 8; as marcas "(L-n)" foram retiradas.
- A [UX-E](PO-031-lixeira-de-listas.md) §4.1 acrescentou ao aviso do Início: o acesso à lixeira aparece junto com o aviso, sem salto de layout, e tocar nele encerra o aviso (4.6, 4.11 e critério 10 da PO-029). Nenhuma outra decisão desta análise mudou. **Parecer mantido: Aprovado com ajustes.**
