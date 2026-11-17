# UX-E: Lixeira de listas (PO-031)

- **História:** [PO-031](../produto/historias/PO-031-lixeira-de-listas.md) (lixeira de listas), aceita junto com a [PO-029](../produto/historias/PO-029-apagar-lista.md).
- **Demanda:** [plano MVP-2](../design/planos/PO-028-031-mvp2-editar-apagar-lixeira.md), etapa **2 (UX-E)**, §3.
- **Data:** 2026-11-16 · **Autor:** `analista-ux`
- **Fontes:** `CLAUDE.md` · [decisoes.md](../produto/decisoes.md) (D-003, D-004, D-015, D-020, D-021, D-039, **D-040 a D-042**, D-PO-04, D-PO-06, P-06) · [UX-D](PO-028-029-editar-apagar-lista.md) (aviso no Início 4.6, "Desfazer" 4.7, Início vazio 4.8, ligação 4.11) · [UX-A](PO-007-012-dentro-da-lista.md) (aviso D1 a D3, ações em lote D12 e D13) · [UX-B](PO-009-011-inicio-e-nova-lista.md) (cartão §4.3, foco ao voltar D-4) · **[benchmark B-1](../research/PO-031-benchmark-lixeira.md)** (inclusive os pontos [Não verificado]) · `docs/ui/organismos/inicio-lista-de-listas.md` · `docs/ui/moleculas/cartao-de-lista.md`, `aviso-com-acao.md` · `docs/ui/atomos/botao.md`.
- **Convenções:** Nielsen N1 a N10 e COGA como nas análises anteriores. **[Opinião]** marca julgamento meu sem evidência direta. **[app]** marca critério que o protótipo não simula (voltar do Android, leitor de tela, prazo real, segundo plano, fechamento forçado).
- **Decisões do usuário que esta análise só desenha (não reabre):** D-040 (30 dias, depois apagamento automático sem aviso), D-041 ("Apagar de vez" por lista e "Esvaziar lixeira", sem diálogo, com aviso "Desfazer"), D-042 (acesso discreto no Início, só quando há listas na lixeira, nunca de dentro de uma lista).
- **Fora desta análise:** lixeira de itens soltos, ver itens na lixeira (D-PO-06), aviso antes do apagamento pelo prazo, tela "Sobre" (PO-004; aqui só se reserva espaço), PO-030.

## 1. Resumo

A lixeira é a segunda rede de proteção, depois do aviso "Desfazer". Ela só funciona se a pessoa a **encontrar dias depois** e se ela **não virar uma lista de cobranças**. As decisões principais:
- o acesso fica numa linha do topo do Início, de altura reservada, e aparece junto com o aviso de lista apagada, sem empurrar nada;
- a lixeira é uma tela própria, com cartões que não parecem abríveis;
- o prazo aparece como uma regra geral neutra e, em cada cartão, a **data** até quando a lista fica, nunca "faltam N dias";
- "Restaurar" é a ação mais forte do cartão, com "Apagar de vez" do lado oposto;
- "Esvaziar lixeira" fica no fim da tela e só aparece com 2 listas ou mais.

O ponto mais delicado é a D-041: o B-1 não achou nenhum app que apague de vez **sem** confirmação. A decisão continua defensável, porque um desfazer real basta (WCAG 3.3.4, Apple HIG, NN/g), mas com cuidados extras, que estão abaixo. O principal: enquanto o aviso estiver visível, apagamentos seguidos **se acumulam** num só "Desfazer", e o risco de toque duplo deixa de virar perda.

**Parecer: Aprovado com ajustes.** Os ajustes são os critérios da seção 6. A mitigação basta para seguir com a D-041 sem voltar ao usuário. O risco que sobra fica registrado (5, R-1) e pede validação com pessoas depois da F2 (B-1 §7.3).

### Decisões tomadas (resumo)

| # | Decisão | Valor |
|---|---|---|
| L1 | Acesso no Início | Botão `text` discreto (ícone `trash` + texto "Lixeira", cor de texto secundário, ≥ 44 × 44), à direita de uma **linha de ações de 44 px no topo do Início**, acima de "Minhas listas". A linha **existe sempre**, vazia ou não: o acesso aparece e some sem mexer em nada. Sem contagem visível nem selo. |
| L2 | Quando aparece | **Junto com o aviso de lista apagada** (no toque em "Apagar lista"). Some quando a lixeira fica vazia. Tocar nele com o aviso visível encerra o aviso e abre a lixeira com a lista dentro. |
| L3 | Espaço para o "Sobre" (PO-004) | A mesma linha de ações recebe o futuro acesso ao "Sobre". Regra: um acesso que aparece ou some nunca desloca outro. O plano da PO-004 decide a ordem. |
| L4 | Tela da lixeira | Tela inteira. Saída no canto superior esquerdo (chevron + texto de "voltar ao Início"); voltar do Android = Início. Título "Lixeira", uma linha geral sobre o prazo e os cartões, **a lista apagada mais recentemente primeiro**. |
| L5 | Cartão na lixeira | Ladrilho com a cor e o ícone (sem atenuar), nome (2 linhas), linha secundária com a quantidade de itens e a data até quando fica, e uma linha de ações. **Sem chevron**; o cartão inteiro **não** é tocável. |
| L6 | Prazo | Uma linha geral no topo, falando do que a pessoa pode fazer (W-3), e, em cada cartão, a **data** do último dia em que a lista fica ("até 16 de dez."). No último dia: "até hoje". Nunca "faltam N dias", horas, cor, ícone de alerta ou destaque. |
| L7 | Restaurar | Botão `secondary` à **esquerda** da linha de ações, mais a `accessibilityAction`. A pessoa **fica na lixeira**; a lista volta para a posição original no Início; sem aviso. Anúncio ao leitor de tela. |
| L8 | Apagar de vez | Botão `text` tom `danger` no **lado oposto** (à direita) da mesma linha, mais a `accessibilityAction`. Aviso com "Desfazer". |
| L9 | Esvaziar lixeira | Botão `text` tom `danger` no **fim do conteúdo**, depois do último cartão, com divisória e ≥ 32 px. **Só com 2 listas ou mais.** Nunca no topo nem no canto onde o acesso estava no Início. Aviso com "Desfazer". |
| L10 | Aviso na lixeira | Mesma molécula e mesmas regras (≥ 8 s, pausa, sem tempo com leitor de tela). **Acumula**: enquanto visível, tudo o que foi apagado de vez volta junto com "Desfazer". Sair da lixeira, voltar do Android e segundo plano encerram o aviso, e a exclusão vale. |
| L11 | Toque duplo | Por 300 ms depois de restaurar ou apagar de vez, os toques nos cartões são ignorados (o cartão de baixo não "herda" o toque). |
| L12 | Lixeira vazia | Só se chega a ela pelas ações lá dentro. Texto neutro (W-3), sem voltar sozinho ao Início. Ao sair, o acesso do Início some, sem salto. |
| L13 | Início vazio com lixeira | O mesmo texto neutro da UX-D (4.8) e o acesso à lixeira visível no topo. Sem "0 listas". |

## 2. Problema do usuário

Quem usa: adultos que se distraem com facilidade, muitos com TDAH, que apagam por impulso e se arrependem depois, às vezes dias depois (PO-031).

- **O aviso dura segundos.** Quem apaga uma lista e sai do app logo em seguida, ou nem lê o aviso, perde o "Desfazer". Sem a lixeira, a perda seria definitiva.
- **Encontrar dias depois.** O arrependimento chega fora de contexto ("onde estava aquela lista?"). O acesso some quando a lixeira está vazia (D-042), então precisa estar sempre no **mesmo lugar** quando existir (B-1 §6.2, item 6).
- **Lixeira não pode virar cobrança.** Prazo em contagem regressiva, número em selo ou cor de alerta transformam "dá para recuperar" em "vou perder" (visão §9; B-1 §6.1).
- **Apagar de vez sem confirmação (D-041)** é a única ação do app cuja perda é definitiva depois do aviso, e "Esvaziar" atinge várias listas de uma vez (B-1 §5.5a).

## 3. Fluxo atual x fluxo proposto

| Tarefa | Hoje | Proposto | Diferença |
|---|---|---|---|
| Recuperar uma lista logo depois de apagar | — (PO-029: "Desfazer", 1 toque) | Igual: "Desfazer" no aviso do Início. **1 toque.** | — |
| Recuperar uma lista dias depois | Impossível. | Início → "Lixeira" (1) → "Restaurar" no cartão (1) → voltar (1). **3 toques.** A lista fica no Início, na posição original. | Nova |
| Apagar de vez uma lista | Impossível. | Início → "Lixeira" (1) → "Apagar de vez" (1). **2 toques.** Aviso com "Desfazer". | Nova |
| Esvaziar a lixeira | Impossível. | Início → "Lixeira" (1) → rolar até o fim → "Esvaziar lixeira" (1). **2 toques + rolagem.** Aviso com "Desfazer". | Nova |
| Desfazer um "Apagar de vez" ou "Esvaziar" | — | "Desfazer" (1), enquanto o aviso está visível e a pessoa está na lixeira. | Nova |

Telas: Início ↔ Lixeira. Da lixeira só se vai ao Início. Nenhum caminho abre uma lista (D-003).

## 4. Análise

### 4.1 Acesso no Início (decisão 1; L1, L2, L3)

**Lugar: uma linha de ações de 44 px no topo do Início**, acima do título "Minhas listas", com o acesso à direita. Motivos:
- **Sem salto de layout.** A linha existe sempre, inclusive vazia, então o acesso surge e some dentro de um espaço já reservado, sem empurrar título, contagem ou cartões sob o dedo. Esse era o risco R7 do plano.
- **Sempre no mesmo lugar.** Quando existe, está sempre ali. É o cuidado que o B-1 pede para um acesso que aparece e some (§6.2, item 6). O padrão "só aparece quando há algo" tem precedente oficial na Apple Notas (B-1 §5.1).
- **Espelha o cabeçalho da lista** (linha de navegação de 44 px com ações), já conhecido da UX-D.
- **Espaço para o "Sobre" (PO-004):** a mesma linha recebe o futuro acesso. Restrição para o plano dela: um acesso que aparece ou some nunca pode deslocar o outro (cada um tem sua posição fixa na linha). Não desenho o "Sobre".
- **Custo:** o topo do Início fica um pouco mais alto (a linha de 44 ocupa parte do respiro superior atual; o DO-4 mede). **[Opinião]** Vale a pena pela estabilidade.

**Alternativas descartadas:**
- *No fim da lista de cartões*, como a pasta "Apagadas" da Apple: não desloca nada acima, mas com muitas listas fica abaixo da dobra, onde ninguém a encontra dias depois.
- *Ao lado do título*: não cabe a 360 dp com fonte ampliada, e o surgimento mudaria a altura da linha do título.
- *Na barra de baixo, ao lado de "Nova lista"*: disputa com a ação principal e fica na zona do polegar, onde viraria toque acidental.

**Forma: discreto, mas com texto.** Botão `text` com ícone `trash` e o texto "Lixeira" (W-3), na cor de texto secundário (`#5B616E`, 6,21:1 sobre o fundo, AA). Ícone sozinho seria ambíguo e difícil de achar (B-1 §6.2). Mesmo ícone de "apagar", mas em cor neutra: aqui ele quer dizer "lugar", não "ação". **Sem contagem visível e sem selo:** um número pareceria pendência ("tenho 3 coisas para resolver"), e a pessoa vê as listas ao abrir. A quantidade vai só no rótulo acessível ("Lixeira, 2 listas"), para quem não vê o layout.

**Quando aparece (L2): junto com o aviso de lista apagada.** Na hora em que a pessoa chega ao Início depois de apagar, ela vê o aviso ("foi para a lixeira") e, ao mesmo tempo, o acesso "Lixeira" surgindo no topo. A ligação entre os dois ensina onde a lista ficou. Motivos para não esperar o aviso sumir:
- Surgir 8 s depois, ou quando a pessoa já está tocando em outra coisa, é exatamente o "aparecer sob o dedo" que o plano quer evitar. Mesmo sem salto (linha reservada), algo surgindo do nada distrai (COGA 4.5.1).
- Se o acesso só aparecesse quando o aviso some, quem nunca vê o aviso sumir (leitor de tela, que não tem tempo) não veria a ligação.

**Coerência com os "dois níveis" (UX-D 4.11):** tocar em "Lixeira" com o aviso visível **encerra o aviso** (a pessoa saiu do Início) e a lixeira abre **com a lista dentro**, a mais recente, no topo. Isso foi acrescentado à UX-D (4.6, critério 10 da PO-029). "Desfazer" com o acesso visível: a lista volta; se a lixeira ficou vazia, o acesso some (sem salto).

**Some quando** a lixeira fica vazia: depois de restaurar ou apagar de vez tudo lá dentro, ou depois do apagamento automático da última lista. Nunca aparece dentro de uma lista (D-042, D-003).

**Ordem de leitura:** linha de ações ("Lixeira") → "Minhas listas" (cabeçalho) → contagem → cartões → texto vazio (se houver) → aviso → "Nova lista". Rótulo: "Lixeira, {n} listas" (W-3); papel botão; dica opcional ("Listas apagadas", W-3).

### 4.2 Tela da lixeira (decisão 2; L4, L5)

**Tela inteira**, como "Editar lista" (UX-D 4.2): a lista de cartões pode ser longa e precisa de rolagem e de uma saída clara.

**Anatomia, de cima para baixo:**
1. Saída no canto superior esquerdo: chevron + texto que diz "voltar ao Início" (W-3). Nada à direita: o canto superior direito é onde estava o acesso "Lixeira" no Início, e um toque duplo cairia ali (4.5).
2. Título "Lixeira" (papel de cabeçalho).
3. Linha geral do prazo (4.3).
4. Cartões, **a lista apagada mais recentemente primeiro**.
5. Divisória + "Esvaziar lixeira" (só com 2 ou mais listas).
6. Aviso, quando houver, preso embaixo, acima da área segura (não há barra inferior nesta tela).

**Ordem dos cartões: mais recente primeiro.** Quem abre a lixeira quase sempre procura o que apagou por último (o arrependimento recente). Também casa com a passagem do Início: a lista que acabou de ir para a lixeira está no topo. Diferente da ordem do Início (criação), mas esta é outra tela, com outra pergunta ("o que eu apaguei?"). A ordem dos cartões também é a ordem dos prazos.

**Cartão na lixeira (L5): reconhecível, mas não abrível.** Ele reaproveita a identidade do cartão do Início, porque a pessoa precisa reconhecer a lista sem abri-la (D-PO-06; B-1 §6.3, item 10), e muda o que indica toque:
- **Mantém:** ladrilho com a cor e o ícone **sem atenuar** (são o reconhecimento; atenuar faria parecer desativado e baixaria o contraste); nome em `text.headline`, até 2 linhas com "…"; fundo e borda de cartão.
- **Muda:** **sem chevron** (o chevron é o sinal de "abre"); o cartão inteiro **não** é tocável (sem pressionado, sem foco de cartão); a linha secundária mostra a **quantidade total de itens** ("Sem itens", "1 item", "{n} itens"), e não os pendentes, porque aqui interessa o tamanho do que se perde ou se recupera, mais a data (4.3); embaixo, uma **linha de ações** com botões explícitos (4.4).
- **Contraste:** nada atenuado. Nome 17,76:1 e linha secundária 6,21:1, como no Início.
- **Se a pessoa tocar no corpo do cartão mesmo assim:** nada acontece. Nada de abrir a lista nem de restaurar no toque: restaurar sem querer não perde dado, mas é uma surpresa (COGA 4.5.1).

**Saída e voltar:**
- Botão de saída e voltar do Android (botão, gesto e voltar preditivo) → **Início**. No iOS, só o botão (o app não tem pilha de navegação nem gesto de borda; UX-D 4.2).
- Sair encerra o aviso da lixeira, se houver, e a exclusão vale (como sair da lista, UX-A).
- No Início, com leitor de tela, o foco vai para o acesso "Lixeira" (de onde a pessoa veio; UX-B D-4). Se ele sumiu (lixeira vazia), vai para o título "Minhas listas".

### 4.3 Prazo sem cobrança (decisão 3; L6)

**Dois níveis** (B-1 §6.1, item 2):
1. **Linha geral, no topo da lixeira:** a regra, uma vez só, no tom dos textos de ajuda da Apple e do Google: fala do que a pessoa **pode** fazer, não do que vai perder. Por exemplo, a intenção "as listas ficam aqui por 30 dias; dá para restaurar até lá" (texto final do W-3). Sem "expira", "restam apenas" ou "última chance" (B-1 §6.1, item 3).
2. **Em cada cartão, a data** do último dia em que a lista fica: "até 16 de dez." (formato do W-3).

**Por que data, e não "em N dias":**
- "Em 12 dias", "em 11 dias"… muda todo dia e é uma contagem regressiva por definição (R9). A data é fixa: a pessoa lê uma vez e ela não "anda".
- A conta ("quanto falta?") é desnecessária: quem decide restaurar não precisa saber o número de dias, só que ainda dá tempo.
- O B-1 não tem evidência para escolher (§6.1, item 4; confiança baixa). Fica como **[Opinião]**, a observar na validação depois da F2.

**Regras da data:**
- **Qual data:** o último dia em que a lista ainda está na lixeira, contando 30 dias a partir do dia em que foi apagada (D-040). O app **nunca** apaga antes do fim desse dia (a promessa do texto tem de ser verdadeira). Quando exatamente a purga roda (ao abrir o app ou ao voltar do segundo plano, depois desse dia) é do `tech-lead`; a PO-031 permite "na próxima vez que o app abrir (ou antes)".
- **Sem horas** (B-1 §6.1, item 3). No último dia, o texto é "até hoje" (W-3), **no mesmo estilo** dos outros dias: sem cor, sem negrito, sem ícone. Não existe "menos de 1 dia".
- **Ano:** só se a data cair em outro ano (W-3).
- **Mudança do relógio do aparelho:** fora do controle do app; a regra usa a data do aparelho. **[app]** Mudar o relógio não pode apagar uma lista "no futuro" sem a pessoa abrir o app.
- **Sem aviso antes do apagamento automático** (D-040; fora de escopo da PO-031). O texto geral é o único aviso, e ele basta porque está sempre lá.

### 4.4 Restaurar e Apagar de vez no cartão (decisões 4 e 5; L7, L8, L11)

**Linha de ações do cartão:** "Restaurar" à **esquerda**, "Apagar de vez" à **direita**, nos dois extremos da largura do cartão. Com fonte padrão a 360 dp, sobram ≈ 50 px entre eles (estimativa; o DO-4 mede). Mínimo: **24 px** de espaço sem toque.
- **Hierarquia (B-1 §6.3, item 8):** "Restaurar" é botão `secondary` (borda, texto forte), a ação principal do cartão. "Apagar de vez" é botão `text` tom `danger` (`#B42318`, 6,57:1), com ícone `trash` e sem fundo vermelho.
- **Separação contra toque errado:** lados opostos e pesos diferentes. Com fonte ampliada, se não couberem numa linha, "Restaurar" fica na primeira linha (esquerda) e "Apagar de vez" numa segunda linha **alinhado à direita**, com ≥ 16 px entre as linhas. Assim os dois nunca ficam na mesma coluna.
- **Por que não "Apagar de vez" em menu ou deslize:** esconderia a única forma de apagar os próprios dados na hora (motivo da D-041) e criaria um gesto escondido (D-020).

**Restaurar (L7):**
- Sem confirmação e sem aviso (não é destrutivo; D-021 só exige desfazer para ações destrutivas). A lista volta ao Início **na posição original**, com tudo o que tinha (PO-031, critério 3), e volta a contar como cor e ícone "em uso" (D-PO-06).
- **A pessoa fica na lixeira.** Pode querer restaurar mais de uma, e voltar sozinha ao Início seria uma mudança de tela que ela não pediu. Restaurar **não abre** a lista (modo foco; restaurar ≠ entrar).
- **Retorno visual:** o cartão sai (opacidade, `duration.fast`; com "reduzir movimento", na hora), e os de baixo sobem. **[Opinião]** Sem aviso de "restaurado": a molécula de aviso não é para sucesso (aviso com ação, "quando não usar"); a pessoa tocou em "Restaurar" de propósito e vê a lista no Início ao sair.
- **Leitor de tela [app]:** anúncio "{nome} voltou para o Início" (W-3), via região viva educada no Android e anúncio no iOS (aqui não há troca de tela). O foco vai para o cartão que ocupou o lugar; se não houver, para o anterior; se a lixeira ficou vazia, para o texto de lixeira vazia.
- **Restaurar a última lista:** a lixeira mostra o estado vazio (4.6); a pessoa sai pelo botão.

**Apagar de vez (L8):**
- Sem confirmação (D-041). O cartão sai como no restaurar, e aparece o aviso com "Desfazer" (4.5).
- **Leitor de tela [app]:** o aviso é anunciado sem mover o foco (como na UX-A); o foco vai para o cartão vizinho. Se a lixeira ficou vazia, o foco vai para o aviso (como na UX-D 4.5, porque o elemento focado sumiu sem vizinho).

**Toque duplo (L11):** depois de restaurar ou apagar de vez, o cartão de baixo sobe para o lugar do que saiu. Um segundo toque rápido no mesmo ponto acionaria o botão da lista seguinte. Pela regra de lados opostos, um toque duplo em "Restaurar" nunca cai em "Apagar de vez", mas pode restaurar ou apagar a lista seguinte. **Regra:** por **300 ms** depois de restaurar ou apagar de vez, toques nos cartões são ignorados (com e sem "reduzir movimento"). Para "Apagar de vez", há a segunda rede do acúmulo (4.5).

**`accessibilityActions` e leitor de tela:** cada cartão tem três elementos focáveis.
1. **O corpo do cartão:** um elemento sem papel de botão, com rótulo "{nome}, {n itens}, fica até {data}" (W-3) e as `accessibilityActions` "Restaurar" e "Apagar de vez". Tocar duas vezes nele não faz nada.
2. **"Restaurar":** botão, com rótulo que inclui o nome ("Restaurar {nome}").
3. **"Apagar de vez":** botão, com rótulo que inclui o nome ("Apagar de vez {nome}").

Por que os botões continuam focáveis, diferente do item da lista (UX-A, um elemento só): ali os botões ficam escondidos atrás de um gesto, e aqui estão visíveis. Muita gente que usa TalkBack não usa o menu de ações, e os botões são o caminho visível. O custo é ler três paradas por cartão; a lixeira costuma ter poucas listas.

### 4.5 Esvaziar lixeira e aviso na lixeira (decisão 5; L9, L10)

**"Esvaziar lixeira" (L9):**
- **No fim do conteúdo**, depois do último cartão, com divisória e ≥ 32 px, como "Apagar lista" na UX-D. Para chegar a ele, a pessoa passa por todas as listas que vai perder. Botão `text` tom `danger`, com `trash` + texto.
- **Não no topo** (onde o Gmail o põe, B-1 §5.1): no topo ele ficaria perto da saída e do primeiro "Restaurar". O canto superior direito também é onde estava o acesso "Lixeira" no Início, e um toque duplo nele esvaziaria tudo. **Não na barra fixa de baixo:** é a zona do polegar e passaria a ser a "ação principal" da tela.
- **Só com 2 listas ou mais** (B-1 §6.3, item 8, hipótese). Com 1 lista, "Apagar de vez" faz o mesmo; dois botões para a mesma coisa só aumentam a decisão. Como na UX-A D13, ele **some**, em vez de ficar desativado. Está no fim, então sumir não desloca nada acima.
- **Rótulo acessível** com a quantidade ("Esvaziar lixeira, {n} listas", W-3) e dica dizendo que dá para desfazer.

**Aviso na lixeira (L10):** a mesma molécula ([aviso com ação](../ui/moleculas/aviso-com-acao.md)), preso embaixo da tela, acima da área segura, com a largura dos cartões. A lista de cartões ganha o espaço extra embaixo, como no Início. As regras da UX-A valem: ≥ 8 s (ou o "Tempo para agir" do Android), pausa com o dedo, **sem tempo com leitor de tela**, dispensa por deslize e por "Fechar aviso".

- **O texto precisa dizer o alcance** (B-1 §6.3, item 9): qual lista ou quantas, e que foi **de vez**. Exemplos de intenção: "{nome} apagada de vez", "{n} listas apagadas de vez" (W-3). 40 caracteres, 1 linha com fonte padrão, parte fixa antes do nome (a molécula corta no fim, UX-D 4.6).
- **Acúmulo (mudança em relação à UX-A D2):** enquanto o aviso estiver visível, cada "Apagar de vez" ou "Esvaziar" **soma** ao que o "Desfazer" devolve. O texto passa a mostrar o total ("{n} listas apagadas de vez"), e o tempo recomeça.
  - Na UX-A, o aviso novo substitui o anterior porque desfazer devolveria ao Início algo apagado de propósito. Aqui, desfazer só devolve **à lixeira**: o custo de devolver demais é quase nada (basta apagar de novo), e o custo de devolver de menos é a perda definitiva.
  - É a principal defesa contra o toque duplo e contra o "apaguei a errada e depois a certa".
  - O DO-4 registra como variação da molécula ("acumula", só na lixeira).
- **Restaurar com o aviso visível:** não mexe no aviso (restaurar não tem desfazer e não entra no acúmulo).
- **"Desfazer"** devolve todas as listas acumuladas **à lixeira**, com os mesmos prazos (datas originais) e nas posições pela data de exclusão (PO-031, critério 5). **[app]** Com leitor de tela, o foco vai para o primeiro cartão devolvido.
- **O que encerra o aviso** (e a exclusão vale): o tempo, dispensar, **sair da lixeira** (botão ou voltar do Android), o app ir para o segundo plano ou ser fechado. **Rolar e restaurar não encerram.** Depois de "Esvaziar", a pessoa **fica** na lixeira vazia com o aviso, e a tela não volta sozinha ao Início, o que encerraria o aviso.
- **Leitor de tela [app]:** depois de "Esvaziar", o foco vai para o aviso, porque todos os cartões sumiram. Depois de "Apagar de vez", segue o 4.4.

### 4.6 Lixeira vazia e Início vazio (decisões 6 e 7; L12, L13)

- **Lixeira vazia:** com a D-042, a tela só fica vazia **depois** de restaurar ou apagar tudo lá dentro. Ela mostra o título, a linha geral do prazo (continua verdadeira) e um texto neutro no lugar dos cartões ("A lixeira está vazia", W-3), sem comemoração ("tudo limpo!") e sem "Esvaziar". Não volta sozinha ao Início: o aviso pode estar visível (4.5) e uma mudança de tela seria uma surpresa. Ao sair, o acesso no Início não aparece mais, sem salto (linha reservada).
- **Início vazio com listas na lixeira** (por exemplo, depois de apagar a única lista): o Início mostra a linha de ações com "Lixeira", o título, o texto neutro de Início vazio da UX-D (4.8, sem "ainda" nem "primeira") e "Nova lista". **Sem "0 listas"** (UX-D Dt1). Não acrescento uma frase como "suas listas apagadas estão na lixeira": o acesso visível logo acima já diz isso, e o texto vazio continua o mesmo nos dois casos (com e sem lixeira), o que é mais simples (N4).

### 4.7 Modo foco e regras de produto (decisão 8)

| Regra | Situação |
|---|---|
| D-003 modo foco | **Respeitada.** A lixeira não abre lista, não mostra itens e não leva a nenhuma lista; da lixeira só se vai ao Início; restaurar não abre a lista; de dentro de uma lista não há acesso à lixeira. |
| D-004 / D-020 / D-021 | **Respeitadas.** Nenhum diálogo; "Apagar de vez" e "Esvaziar" têm desfazer; restaurar não é destrutivo e não precisa de desfazer. Tudo gravado na hora. |
| D-040 prazo | **Desenhada:** linha geral + data por cartão; purga nunca antes do fim do último dia; sem aviso antes. |
| D-041 sem confirmação | **Desenhada, com mitigação** (seção 5, R-1): lados opostos, "Esvaziar" no fim e só com 2+, acúmulo no "Desfazer", 300 ms de bloqueio, aviso sem tempo com leitor de tela. |
| D-042 acesso | **Desenhada:** linha de ações reservada no topo do Início; aparece com o aviso; some com a lixeira vazia; nunca dentro de uma lista. |
| D-PO-06 | Sem ver itens; restaurar na posição original; cor e ícone voltam a contar ao restaurar. |
| Visão §9 | Sem contagem regressiva, sem número no acesso, sem vermelho no prazo; vermelho só em "Apagar de vez" e "Esvaziar". |

### 4.8 Acessibilidade e plataformas (decisão 9)

| Ponto | Android | iOS |
|---|---|---|
| Sair da lixeira | Botão, voltar do sistema, gesto e voltar preditivo → Início. | Só o botão. |
| Anúncios na lixeira | Região viva educada (não há troca de tela). | `announceForAccessibility`. |
| Foco quando o elemento focado some sem vizinho | Para o aviso (se houver) ou para o texto de lixeira vazia, movido por código. | Idem. |
| Tempo do aviso | Maior entre 8 s e "Tempo para agir"; sem tempo com TalkBack. | 8 s; sem tempo com VoiceOver. |
| Ações do cartão | Menu de ações do TalkBack ("Restaurar", "Apagar de vez") + botões focáveis. | Rotor de ações do VoiceOver + botões. |

**Fonte ampliada (130%) a 360 × 640 dp:** a linha de ações do Início mantém o acesso inteiro (texto curto); o cartão cresce, o nome continua em 2 linhas, a linha secundária pode quebrar (nunca cortada) e as ações quebram como no 4.4; "Esvaziar" no fim, inteiro; aviso em até 2 linhas. **200%:** nada cortado, tudo alcançável por rolagem.

**Reduzir movimento:** cartões saem e entram sem animação; o aviso entra e sai sem opacidade animada; os 300 ms de bloqueio continuam.

**Toque:** todo botão ≥ 44 × 44; ≥ 24 px entre "Restaurar" e "Apagar de vez"; ≥ 32 px antes de "Esvaziar".

### 4.9 Estados

| Estado | Comportamento |
|---|---|
| 1 lista na lixeira | Um cartão; sem "Esvaziar". |
| Muitas listas | Rola; mais recente primeiro; "Esvaziar" no fim. |
| Nome de 40 caracteres | 2 linhas + "…" no cartão; rótulo acessível com o nome completo; no aviso, nome cortado e "Desfazer" inteiro. |
| Lista sem itens | Linha secundária "Sem itens · até {data}". |
| Último dia | "até hoje", mesmo estilo. |
| Lista apagada hoje | Data = hoje + 30 dias; está no topo. |
| Lixeira vazia | 4.6. |
| Início vazio com lixeira | 4.6. |
| Aviso visível e a pessoa sai | Exclusão vale; o aviso não reaparece no Início. |
| **[app]** App fechado no meio de qualquer ação | Nunca estado parcial (PO-031, critério 6). Com o aviso de "apagar de vez" visível e o app fechado à força: ao reabrir, as listas não existem mais (o aviso encerrou). |
| **[app]** Prazo vencido com o app fechado | Ao abrir, a lista já não aparece na lixeira; se era a única, o acesso do Início não aparece. Sem aviso. |
| Leitor de tela | Aviso sem tempo; três paradas por cartão; anúncios de restaurar, apagar de vez e esvaziar. |

### 4.10 O que a UX-E pediu de ajuste na UX-D

Registrado também na UX-D (§10), para conferência do `lider-design` (plano §1.1):
1. O acesso à lixeira aparece **junto com o aviso** de lista apagada, e tocar nele **encerra o aviso** (acrescentado à UX-D 4.6 e ao critério 10 da PO-029).
2. Nenhuma outra regra do aviso no Início muda.

## 5. Problemas, riscos e recomendações

### Riscos das decisões do usuário (com mitigação dentro delas)

- **R-1. Apagar de vez e esvaziar sem confirmação (D-041) fogem do mercado.** O B-1 não achou nenhum app que faça isso, e o próprio exemplo da Apple trata "Esvaziar lixeira" como a ação rara que merece alerta (B-1 §5.2 e §5.5a). As diretrizes aceitam um desfazer real no lugar da confirmação (WCAG 3.3.4 "Reversible"; NN/g: confirmação vira hábito).
  - **Mitigação (toda dentro da decisão):** "Restaurar" forte e "Apagar de vez" fraco, em lados opostos; "Esvaziar" só no fim, depois de todas as listas, e só com 2 ou mais; nunca nos cantos superiores; acúmulo no "Desfazer"; 300 ms de bloqueio; aviso de ≥ 8 s que pausa com o dedo e não expira com leitor de tela; texto com o alcance ("de vez", quantidade).
  - **O que sobra:** quem toca em "Esvaziar" e sai da lixeira em seguida (voltar do Android) perde o "Desfazer" em menos de 1 s. É o mesmo comportamento do aviso de itens ao sair da lista (UX-A), e só acontece depois de rolar até o fim e tocar num botão vermelho com "Esvaziar" escrito.
  - **Avaliação:** a mitigação basta para seguir sem nova pergunta ao usuário. **Recomendação:** validar com pessoas numa rodada depois da F2 (B-1 §7.3: "o que você esperava que acontecesse ao tocar em Esvaziar?").
- **R-2. Acesso que aparece e some não ser encontrado dias depois (D-042).** **Mitigação:** sempre no mesmo lugar, com texto, aparecendo junto com o aviso que diz "foi para a lixeira". **Validação:** mesma rodada ("a pessoa encontra a lixeira e restaura sem ajuda").

### Crítico
- **C1. Toque duplo vindo do Início esvaziando a lixeira.** Se "Esvaziar" (ou "Apagar de vez" do primeiro cartão) ficar no canto superior direito da lixeira, um toque duplo no acesso "Lixeira" o aciona. **Recomendação:** nada tocável no canto superior direito da lixeira; "Esvaziar" no fim do conteúdo (L9).
- **C2. Toque duplo apagando de vez a lista seguinte.** **Recomendação:** acúmulo no "Desfazer" (L10) e 300 ms de bloqueio (L11).
- **C3. Leitor de tela perdido quando a lixeira esvazia.** **Recomendação:** foco no aviso quando o elemento focado some sem vizinho; aviso sem tempo (4.5).

### Importante
- **I1. Salto de layout quando o acesso surge.** **Recomendação:** linha de ações de 44 px sempre presente no topo do Início (L1).
- **I2. Prazo como contagem regressiva.** **Recomendação:** data fixa por cartão, linha geral no tom do "pode", "até hoje" sem destaque (L6).
- **I3. Cartão da lixeira parecendo abrível ou desativado.** **Recomendação:** sem chevron, sem toque no corpo, ações explícitas, cores sem atenuar (L5).
- **I4. "Restaurar" e "Apagar de vez" colados.** **Recomendação:** lados opostos, ≥ 24 px, pesos diferentes, nunca na mesma coluna ao quebrar (4.4).
- **I5. Esvaziar com uma lista só, redundante.** **Recomendação:** só com 2 ou mais (L9).
- **I6. Apagamento automático antes do que a data promete.** **Recomendação:** a data mostrada é o último dia inteiro; a purga só depois dele (4.3).
- **I7. Texto que promete "de vez" sem que o dado saia do arquivo.** O B-1 §6.5 lembra que a Apple fala em "até 40 dias". **Recomendação:** só dizer "de vez" se a exclusão física for real (`secure_delete`, PO-031); conferido pelo `seguranca-privacidade` e pelo `pentest-banco-dados` antes do lançamento.

### Detalhe
- **Dt1.** Sem contagem visível no acesso; a quantidade só no rótulo acessível.
- **Dt2.** Restaurar sem aviso; anúncio ao leitor de tela.
- **Dt3.** Lixeira vazia não volta sozinha ao Início.
- **Dt4.** Ano na data só quando for outro ano.
- **Dt5.** Ícone `trash` em cor neutra no acesso; vermelho só nas ações.

## 6. Critérios de aceite de UX

> Complementam os critérios da PO-031. **[app]** = não simulado no protótipo; vai para `tech-lead` e `qa-mobile`.

### PO-031 – Lixeira de listas (parecer: Aprovado com ajustes)

**Acesso no Início**
1. O topo do Início tem uma linha de ações de 44 px **sempre presente**, acima de "Minhas listas", com ou sem listas na lixeira.
2. Com ao menos uma lista na lixeira, a linha mostra à direita um botão com ícone `trash` e o texto "Lixeira" (W-3), na cor de texto secundário (≥ 4,5:1), área de toque ≥ 44 × 44, sem número nem selo visível. **[app]** Rótulo acessível com a quantidade de listas.
3. O acesso aparece **no mesmo momento** em que o aviso de lista apagada aparece no Início. Aparecer ou sumir não desloca nenhum outro elemento da tela (título, contagem, cartões, aviso, "Nova lista").
4. Tocar no acesso com o aviso de lista apagada visível encerra o aviso e abre a lixeira com essa lista no topo.
5. Sem nenhuma lista na lixeira, o acesso não aparece. Dentro de uma lista e em "Editar lista" não há acesso à lixeira.
6. **[app]** Ordem de leitura do Início: "Lixeira" → "Minhas listas" → contagem → cartões → texto vazio → aviso → "Nova lista".

**Tela da lixeira**
7. A lixeira é uma tela inteira com, de cima para baixo: saída (canto superior esquerdo, texto de "voltar ao Início", W-3), título "Lixeira", linha geral do prazo, cartões (o apagado mais recentemente primeiro), divisória e "Esvaziar lixeira" (se houver 2 ou mais listas). Nada tocável no canto superior direito.
8. A saída e **[app]** o voltar do Android (botão, gesto e voltar preditivo) levam ao Início. **[app]** No Início, o foco do leitor de tela vai para "Lixeira" ou, se ele sumiu, para "Minhas listas".
9. Cada cartão mostra o ladrilho com a cor e o ícone da lista (sem atenuar), o nome em até 2 linhas com "…", uma linha secundária com a quantidade total de itens e a data até quando fica, e a linha de ações. Não tem chevron.
10. Tocar no corpo do cartão não faz nada (não abre, não restaura, sem estado pressionado).
11. Nome, linha secundária e botões têm contraste AA (nome ≥ 4,5:1; linha secundária ≥ 4,5:1).

**Prazo**
12. A linha geral fala do prazo de 30 dias em tom do que a pessoa pode fazer (W-3), sem "expira", "restam" ou "última chance".
13. Cada cartão mostra a data do último dia em que a lista fica (apagada no dia D → até D + 30), sem "faltam N dias" e sem horas. No último dia, mostra "até hoje" com o mesmo estilo. Nenhum cartão tem cor, negrito ou ícone diferente por causa do prazo.
14. **[app]** Uma lista nunca é apagada pelo prazo antes do fim do dia mostrado; depois dele, some na próxima abertura do app ou volta do segundo plano (ou antes), sem aviso. Se era a última, o acesso do Início não aparece mais.

**Restaurar**
15. "Restaurar" é um botão `secondary` à esquerda da linha de ações, ≥ 44 × 44. **[app]** Também existe como `accessibilityAction` do cartão; o botão tem rótulo com o nome da lista.
16. Restaurar, sem confirmação e sem aviso: o cartão sai da lixeira; a pessoa continua na lixeira; a lista aparece no Início na posição original, com nome, cor, ícone, itens (texto, estado e ordem) e o estado de "Concluídos"; a lista não é aberta.
17. **[app]** O leitor de tela anuncia que a lista voltou para o Início; o foco vai para o cartão que ocupou o lugar, ou o anterior, ou o texto de lixeira vazia.
18. Depois de restaurar, a próxima "Nova lista" conta a cor e o ícone dessa lista como "em uso".

**Apagar de vez e Esvaziar**
19. "Apagar de vez" é um botão de texto vermelho (`#B42318`) com `trash`, à direita da linha de ações, sem fundo cheio, com ≥ 24 px até "Restaurar". **[app]** Também existe como `accessibilityAction`; o botão tem rótulo com o nome.
20. Com fonte ampliada, se as duas ações não couberem numa linha, "Restaurar" fica em cima à esquerda e "Apagar de vez" embaixo à direita, com ≥ 16 px entre as linhas; nada é cortado.
21. "Esvaziar lixeira" é um botão de texto vermelho com `trash`, depois do último cartão, com divisória e ≥ 32 px; só existe com 2 ou mais listas na lixeira (também como elemento de acessibilidade). **[app]** Rótulo com a quantidade.
22. "Apagar de vez" e "Esvaziar" acontecem sem diálogo e mostram o aviso embaixo da tela, com o alcance (nome ou quantidade, e "de vez") e "Desfazer"; nome longo cortado com "…", parte fixa e "Desfazer" inteiros.
23. Por 300 ms depois de restaurar ou apagar de vez, toques nos cartões não têm efeito.
24. Com o aviso visível, um novo "Apagar de vez" ou "Esvaziar" **soma** ao aviso: o texto mostra o total, o tempo recomeça e "Desfazer" devolve **todas** as listas apagadas desde que o aviso apareceu.
25. "Desfazer" devolve as listas à lixeira com os mesmos prazos (mesmas datas) e na ordem pela data de exclusão. **[app]** Foco no primeiro cartão devolvido.
26. O aviso fica ≥ 8 s e pausa com o dedo. **[app]** No Android, o maior entre 8 s e "Tempo para agir"; com leitor de tela, não some por tempo e tem "Fechar aviso". Restaurar e rolar não encerram o aviso.
27. Sair da lixeira (botão, **[app]** voltar do Android) ou **[app]** o app ir para o segundo plano encerra o aviso: as listas não voltam, nem depois de reabrir o app.
28. Depois de "Esvaziar", a pessoa continua na lixeira, que mostra o estado vazio e o aviso; "Desfazer" traz todas as listas de volta. **[app]** Com leitor de tela, o foco vai para o aviso.

**Vazios**
29. A lixeira vazia mostra o título, a linha geral e um texto neutro (W-3), sem "Esvaziar" e sem comemoração; não volta sozinha ao Início.
30. Com zero listas no Início e listas na lixeira, o Início mostra o acesso "Lixeira", o texto vazio neutro da UX-D e "Nova lista", sem "0 listas".

**Geral**
31. Nenhum caminho da lixeira abre uma lista ou leva a uma lista.
32. **[app]** Fechar o app à força no meio de restaurar, apagar de vez, esvaziar ou desfazer e reabrir nunca mostra estado parcial.
33. **[app]** Com "reduzir movimento", cartões e aviso entram e saem sem animação.
34. Com fonte de 130% a 360 × 640 dp, nada é cortado, o acesso do Início cabe inteiro na linha de ações e toda a lixeira é alcançável por rolagem; com 200%, idem.
35. Todos os botões têm área de toque ≥ 44 × 44; nenhum texto ou ícone da lixeira usa vermelho, laranja ou ícone de alerta, exceto "Apagar de vez" e "Esvaziar lixeira".

## 7. Dependências e limites

### 7.1 Para o `ux-writer` (W-3)
| Texto | Limite | Observação |
|---|---|---|
| Acesso no Início | 10 | "Lixeira" (termo do B-1 §6.4); rótulo acessível com a quantidade (30) |
| Saída da lixeira | 16 | Diz "voltar ao Início" |
| Título | 12 | "Lixeira" |
| Linha geral do prazo | 80; até 2 linhas a 360 dp | Fala do que a pessoa pode fazer; 30 dias; sem "expira" |
| Data no cartão | 16 | "até {dia} de {mês abrev.}"; "até hoje"; ano só se for outro ano |
| Linha secundária do cartão | 30 | Itens totais + data; pode quebrar |
| Rótulo acessível do cartão | 60 | Nome, itens, data |
| "Restaurar" / "Apagar de vez" | 10 / 14 | Rótulos acessíveis com o nome |
| "Esvaziar lixeira" | 16 | Rótulo acessível com a quantidade; dica: dá para desfazer |
| Anúncio de restaurar | 60 | "{nome} voltou para o Início" (intenção) |
| Aviso de apagar de vez (1 / n) e de esvaziar | 40; 1 linha | Alcance + "de vez"; parte fixa antes do nome |
| Anúncio desses avisos | 60 | Inclui que dá para desfazer |
| Lixeira vazia | 40 | Neutro |
| Família de verbos | — | "Lixeira", "Restaurar", "Apagar de vez", "Esvaziar lixeira"; não usar "excluir" nem "permanentemente" (B-1 §6.4) |

### 7.2 Para o `design-ops` (DO-4)
Linha de ações do topo do Início (44 px, sempre presente; posição do acesso e espaço do futuro "Sobre"; medida a 360 × 640 dp, 100% e 130%) · organismo "Lixeira" · molécula "cartão de lista na lixeira" (sem chevron, linha secundária, linha de ações com quebra) · aviso com ação: posição sem barra inferior e variação **"acumula"** só na lixeira · regra do tom `danger` para "Apagar de vez" e "Esvaziar" · estado vazio da lixeira · Início vazio com o acesso.

### 7.3 Para o `designer-ui` (UI-3)
Estado inicial sem lixeira (plano §1.4) · entrada `Lixeira.dc.html` com datas variadas, inclusive uma em "até hoje" e uma apagada hoje · sem `confirm()` · simular o bloqueio de 300 ms e o acúmulo · lista do que não dá para simular: voltar do Android, leitor de tela, prazo real, segundo plano, fechamento forçado.

### 7.4 Para o `tech-lead`
Data de exclusão por lista; purga só depois do último dia, ao abrir e ao voltar do segundo plano · "apagar de vez" em duas fases (some da tela e fica pendente enquanto o aviso existe; exclusão física quando ele some), atômico · acúmulo do desfazer · foco do leitor de tela movido por código quando o elemento focado some sem vizinho · `BackHandler` da lixeira → Início · exclusão física real (I7).

### 7.5 Validação (para o `pesquisador-design`, depois da F2)
Tarefa curta de lixeira (B-1 §7.3): encontrar a lixeira dias depois e restaurar sem ajuda (R-2); o que a pessoa espera de "Esvaziar" (R-1); se a data no cartão é lida como pressão. A conferência opcional em aparelho do B-1 §7.2 (V3, V4, V6) fecharia o ponto "nenhum app esvazia sem confirmação".

## 8. Perguntas em aberto

Nenhuma bloqueia a próxima etapa; todas têm uma recomendação aplicada acima. **Não há pergunta nova para o usuário**: a mitigação da D-041 fica dentro da decisão dele, e a D-040 e a D-042 foram desenhadas sem ressalva.

**Para o usuário (opcional, sem bloquear):**
1. **Conferência em aparelho do B-1 (§7.2).** Se você tiver um Android à mão, 15 a 20 minutos no Google Keep e no Gmail, com contas ou notas de teste, mostram se algum app esvazia a lixeira sem confirmação. **Recomendação:** fazer se for fácil, mas não é necessário para seguir; a validação com pessoas depois da F2 (7.5) vale mais.

**Para o `lider-design` (conferência, etapa 3):**
2. **Acúmulo no "Desfazer" da lixeira** é uma variação da regra D2 da UX-A (que substitui). Confirmar a variação só para a lixeira (4.5).
3. **Ajuste na UX-D:** o acesso à lixeira aparece com o aviso e encerra o aviso (4.10).

**Para o `product-owner` (registro):**
4. **Texto do Início vazio:** o mesmo texto neutro com e sem lixeira (4.6), ligado à P-06/PO-030, como na UX-D.

## 9. Registro da delegação ao Ollama (`qwen3:8b`)

| Tarefa | Entrada | Conferência |
|---|---|---|
| Revisão ortográfica | Seção 4.3 (prazo), 1 chamada | **Inútil:** listou trechos idênticos como "correção" e terminou com "Nenhum erro". Descartado; reli o documento inteiro eu mesmo. |

Não delegados: leitura do benchmark (os pontos [Não verificado] precisavam de leitura direta), decisões, riscos, critérios, parecer e perguntas.
