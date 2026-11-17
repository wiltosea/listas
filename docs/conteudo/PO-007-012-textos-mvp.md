# Textos do MVP – PO-007 a PO-012 (W-1)

- **Etapa:** W-1 do [plano PO-007-012](../design/planos/PO-007-012-mvp-regras-revisadas.md) (§9.1) · **Autor:** `ux-writer` · **Data:** 2026-11-05
- **Base:** [UX-A](../ux/PO-007-012-dentro-da-lista.md) (§4, §6 e tabela 7.1) · [UX-B](../ux/PO-009-011-inicio-e-nova-lista.md) (§4.1, §4.3, §4.5 e §7) · plano §5 e §8 · `prototipo/Main.dc.html` · [parecer de privacidade PO-001](../seguranca/privacidade/PO-001-parecer-posicionamento-tdah.md) §5.2 · [visão](../produto/visao.md) §9 (princípios 5 e 10) · [glossário](glossario.md)
- **Status:** **aprovado** pelo `lider-design` na conferência da etapa 4 (2026-11-05; plano §10.1). Fora deste documento: textos da variante da caixa de entrada (W-2, em [pesquisa/PO-018-variante-caixa-de-entrada-textos.md](pesquisa/PO-018-variante-caixa-de-entrada-textos.md)).

## 1. Resumo das decisões de texto

| # | Decisão | Motivo |
|---|---|---|
| T1 | **Conjunto único da contagem:** "1 pendente" · "{n} pendentes" · "Tudo concluído" · "Sem itens". O mesmo no cartão, na prévia e no cabeçalho da lista. | Plano §5. Os dois zeros começam por palavras diferentes ("Tudo" × "Sem"). |
| T2 | "Tudo concluído" e não "Nada pendente" para o estado sem pendentes. | "Nada pendente" também é verdade para uma lista sem itens; numa leitura rápida (T6) os dois estados se confundem. "Tudo concluído" só é possível com itens. É um fato, sem exclamação nem elogio, e já está no protótipo. |
| T3 | "Sem itens" substitui "Vazia". | Diz o fato com o termo do glossário ("item") e não soa como abandono. |
| T4 | **"Desmarcar todos" substitui "Recomeçar lista"** no botão. "Recomeçar" fica como nome interno da PO-012. | "Recomeçar lista" sugere lista em branco: a pessoa pode evitar o botão por medo de perder itens. "Desmarcar todos" diz o que acontece e combina com o aviso "3 itens desmarcados". Ver [glossário](glossario.md) §2. **Aprovado** pelo `lider-design` (etapa 4, plano §5): "Desmarcar todos" é o texto da tela (botão, ação de acessibilidade, aviso); "Recomeçar lista" fica só como nome interno. |
| T5 | "Limpar concluídos" fica, mas o aviso diz "apagados" e o rótulo ganha a dica "Apaga os itens concluídos". | "Limpar" é o termo da história e soa neutro; o aviso e a dica deixam claro que os itens são apagados (com desfazer). |
| T6 | Nome do item sempre depois de dois-pontos, sem aspas ("Item apagado: Leite"). | Evita erro de concordância ("Cebola apagado") e deixa o corte com "…" no fim da linha. |
| T7 | "Reabrir" (rótulo do protótipo) passa a "Desmarcar". | Um verbo por ação (glossário). |
| T8 | Contador do nome da lista: **"{n}/40"**, a partir de 30 caracteres; anúncio só ao chegar a 30 e a 40 (§7.1). | Q-A decidida pelo usuário (2026-11-05): limite de 40, contador a partir de 30, à direita do rótulo "Nome". |

## 2. Como ler as tabelas

- **Chave:** identificador para o código (`i18n`). `{n}` = número; `{nome}` = nome da lista; `{item}` = texto salvo do item; `{cor}` e `{icone}` = nomes da §8.
- **Compr.:** caracteres do texto fixo (sem as variáveis), com o caso de 4 dígitos quando há número. **Lim.:** limite da UX-A (7.1) ou da UX-B (§7).
- **Acessibilidade:** rótulo (`accessibilityLabel`), dica (`accessibilityHint`), ação (`accessibilityActions`) ou anúncio. O papel e o estado (botão, caixa de seleção, selecionado, expandido, desativado) são falados pelo sistema e **não** entram no texto.
- **Pode ficar longo:** marcado com ⚠️ quando depende do nome do item ou da lista, ou de fonte ampliada.

### Regra de corte de nomes
- **Na tela:** uma linha, corte no fim com "…" (`numberOfLines={1}`, `ellipsizeMode="tail"`); com fonte ampliada, até 2 linhas. A parte fixa e o botão "Desfazer" nunca são cortados.
- **Em anúncios do leitor de tela:** o nome entra inteiro se o anúncio couber em 60 caracteres. Se não couber, cortar o nome na última palavra inteira que caiba, **sem "…"** (o TalkBack pode ler "reticências").

## 3. Contagem de pendentes (conjunto único) – PO-009 e plano §5

Usada em três lugares: **cartão do Início** (linha abaixo do nome), **prévia da Nova lista** e **cabeçalho de "Dentro da lista"** (linha abaixo do título, sem barra e sem "X de Y"). A linha existe sempre e não é região viva.

| Chave | Estado | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `contagem.pendentes.um` | 1 pendente | **1 pendente** | 10 / 20 | Lida como está. |
| `contagem.pendentes.outros` | 2 ou mais pendentes | **{n} pendentes** | 14 com 4 dígitos ("1200 pendentes") / 20 | Lida como está. Número completo, sem "99+". |
| `contagem.tudoConcluido` | Itens existem, todos concluídos | **Tudo concluído** | 14 / 20 | Lida como está. |
| `contagem.semItens` | Lista sem nenhum item | **Sem itens** | 9 / 20 | Lida como está. |

Regras: nunca "0 pendentes"; sem exclamação, emoji ou elogio; mesma cor de texto secundário em todos os estados (UX-B §4.1). Na Nova lista, a prévia mostra sempre `contagem.semItens` (a lista ainda não tem itens).

## 4. Início – cartão de lista (PO-009)

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `inicio.cartao.rotulo` | Rótulo do cartão inteiro (um único elemento, papel botão) | — (não visível) | — | **Rótulo:** `{nome}, {contagem}`. Ex.: "Mercado, 3 pendentes" · "Viagem, tudo concluído" · "Leituras, sem itens". Mesmo texto visível, na mesma ordem (WCAG 2.5.3). Não começa por "Abrir lista". Ícone, cor e seta não são anunciados. ⚠️ Nome longo entra inteiro no rótulo. |
| `inicio.cartao.dica` | Dica do cartão (opcional) | — (não visível) | 12 | **Dica:** "Abre a lista". |

Sem mudança no Início: "Minhas listas" (papel cabeçalho), "1 lista" / "{n} listas", "Nova lista". O estado sem listas ("Nenhuma lista ainda. Crie a primeira abaixo.") fica como está até a PO-030. **Substituído em 2026-11-16 pelo W-3** (`inicio.vazio`, "Sem listas. Toque em Nova lista para criar uma.", sem "0 listas"; [PO-028-031-textos-mvp2.md](PO-028-031-textos-mvp2.md) §5.2).

## 5. Dentro da lista

### 5.1 Cabeçalho (plano §5)

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `lista.cabecalho.contagem` | Linha abaixo do título | Mesmo conjunto da §3 | ver §3 | Texto comum, depois do título (papel cabeçalho). **Não** é região viva: os anúncios de concluir e apagar já informam. |

Sem mudança: "Sair da lista", selo "Modo foco", título = `{nome}`. Sai: "X de Y concluídos" e a barra.

### 5.2 Corpo da lista (não repete a linha do cabeçalho)

| Chave | Estado | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `lista.corpo.vazia` | Lista sem itens (cabeçalho diz "Sem itens") | **Digite o primeiro item no campo abaixo.** | 39 / 40 | Lido como está. O campo vem logo depois na ordem de leitura. |
| `lista.corpo.tudoConcluido` | Sem pendentes, com concluídos (cabeçalho diz "Tudo concluído"); no lugar dos pendentes, com a seção aberta ou recolhida | **Nada pendente. Novos itens entram aqui.** | 39 / 40 | Lido como está. |

Substitui "Lista vazia. Adicione o primeiro item abaixo." O cabeçalho diz o estado; o corpo diz onde agir ou o que acontece depois. Sem comemoração e sem cobrança.

### 5.3 Item (PO-008, leitor de tela)

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `item.rotulo` | Item inteiro (um elemento, papel caixa de seleção) | — | — | **Rótulo:** `{item}`. O sistema fala "marcado" / "não marcado"; não acrescentar "pendente" ou "concluído" ao rótulo (repetiria o estado). A seção fica clara pelo cabeçalho "Concluídos" na ordem de leitura. |
| `item.acao.editar` | Ação de acessibilidade do item | **Editar** | 6 / 30 | Ação no menu de ações (TalkBack) e no rotor (VoiceOver). |
| `item.acao.apagar` | Ação de acessibilidade do item | **Apagar** | 6 / 30 | Idem. Apaga direto, com o aviso (§6). |
| `item.deslize.editar` | Botão revelado pelo deslize para a direita | **Editar** | 6 | **Rótulo:** "Editar item {item}" (fora da leitura enquanto fechado). |
| `item.deslize.apagar` | Botão revelado pelo deslize para a esquerda | **Apagar** | 6 | **Rótulo:** "Apagar item {item}". |
| `prototipo.circulo.concluir` / `prototipo.circulo.desmarcar` | **Só no protótipo:** botão do círculo | — | — | **Rótulo:** "Concluir {item}" / "Desmarcar {item}" (troca "Reabrir"). No app, o círculo faz parte do elemento do item. |

### 5.4 Edição no lugar (PO-008)

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `edicao.campo.rotulo` | Campo de edição (multilinha) | — (não visível; o valor é o texto do item) | 11 / 30 | **Rótulo:** "Editar item" (como hoje). O sistema lê o rótulo, o papel e o texto atual. |
| `edicao.apagar` | Botão no fim da linha em edição (ícone `trash` + texto) | **Apagar** | 6 / 10 | **Rótulo:** "Apagar item {item}", com o **texto salvo antes da edição** (é ele que o desfazer devolve; C1). ⚠️ Nome longo só no rótulo, nunca no botão. |

Sem "Cancelar" e sem "Salvar" (UX-A D8 e D-004).

### 5.5 Dica de primeiro uso (PO-008)

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `dica.texto` | Cartão no topo da área de itens | **Toque no texto de um item para editar ou apagar. Atalho: deslize o item para o lado.** | 84 / 120 (cerca de 2 a 3 linhas a 360 dp com fonte padrão) | **Rótulo do texto:** "Dica: cada item tem as ações Editar e Apagar. Toque duas vezes no item para concluir." (85). Para quem usa leitor de tela, deslizar não se aplica. Não anunciada ao aparecer (UX-A §4.3). |
| `dica.entendi` | Botão do cartão | **Entendi** | 7 / 12 | **Dica:** "Fecha a dica". |

Caminho visível primeiro, deslize como atalho. "Para o lado" basta: os botões revelados mostram "Editar" e "Apagar". Substitui o rodapé fixo "Deslize um item para a direita para editar, para a esquerda para apagar.", que **sai** (critério 18 da PO-008).

### 5.6 Seção "Concluídos" (PO-010)

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `concluidos.titulo` | Cabeçalho da seção (botão de linha inteira) | **Concluídos ({n})** | 17 com 4 dígitos / 20 | **Rótulo:** "Concluídos, 1 item" / "Concluídos, {n} itens". O estado aberto/recolhido vem de `accessibilityState.expanded` (o sistema fala "expandido" / "recolhido"). Se a plataforma não falar, usar `accessibilityValue` "aberta" / "recolhida". **Ações:** `concluidos.acao.desmarcarTodos` e `concluidos.acao.limpar` (abertas ou recolhidas). |

### 5.7 Ações em lote (PO-012)

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `concluidos.acao.desmarcarTodos` | 1º botão abaixo de "Concluídos (n)"; ação do cabeçalho | **Desmarcar todos** | 15 / 18 | **Rótulo:** o texto. **Dica:** "Os itens voltam para os pendentes" (33). |
| `concluidos.acao.limpar` | 2º botão; ação do cabeçalho | **Limpar concluídos** | 17 / 18 | **Rótulo:** o texto. **Dica:** "Apaga os itens concluídos" (25). |

Os dois cabem lado a lado a 360 dp (15 e 17 caracteres). Com fonte ampliada, um embaixo do outro (UX-A). Sem pedido de confirmação.

### 5.8 Anúncios de concluir e desmarcar (PO-010)

| Chave | Quando | Anúncio | Compr. / Lim. |
|---|---|---|---|
| `anuncio.concluido` | Concluir, com a seção "Concluídos" aberta | **Item concluído: {item}** | 16 fixo / 60 (nome até 44) |
| `anuncio.concluidoRecolhida` | Concluir, com a seção recolhida | **Item concluído: {item}. Vai para Concluídos.** | 38 fixo / 60 (nome até 22) ⚠️ |
| `anuncio.desmarcado` | Desmarcar | **Item desmarcado: {item}** | 17 fixo / 60 (nome até 43) |

Nomes longos seguem a regra de corte da §2.

## 6. Aviso com "Desfazer" (PO-007 e PO-012)

| Chave | Quando | Texto na tela | Compr. / Lim. | Anúncio do leitor de tela (Lim. 60) |
|---|---|---|---|---|
| `aviso.itemApagado` | Apagar um item (edição, deslize ou ação) | **Item apagado: {item}** | 14 fixo / 40 no total ⚠️ (nome cortado com "…") | "Item apagado: {item}. Dá para desfazer." (33 fixo; nome até 27) |
| `aviso.loteApagado.um` | "Limpar concluídos" com 1 item | **1 item apagado** | 14 / 30 | "1 item apagado. Dá para desfazer." (33) |
| `aviso.loteApagado.outros` | "Limpar concluídos" com 2 ou mais | **{n} itens apagados** | 19 com 4 dígitos / 30 | "{n} itens apagados. Dá para desfazer." (38 com 4 dígitos) |
| `aviso.loteDesmarcado.um` | "Desmarcar todos" com 1 item | **1 item desmarcado** | 17 / 30 | "1 item desmarcado. Dá para desfazer." (36) |
| `aviso.loteDesmarcado.outros` | "Desmarcar todos" com 2 ou mais | **{n} itens desmarcados** | 22 com 4 dígitos / 30 | "{n} itens desmarcados. Dá para desfazer." (41 com 4 dígitos) |
| `aviso.desfazer` | Botão do aviso | **Desfazer** | 8 / 10 | **Rótulo:** "Desfazer". Nunca cortado. |
| `aviso.fechar` | Ação de acessibilidade do aviso (também dispensa por deslize) | — (não visível) | 12 / 20 | **Ação:** "Fechar aviso". |

O anúncio sai sem mover o foco (região viva educada no Android; anúncio no iOS). Depois de "Desfazer", sem anúncio extra: o foco vai para o item devolvido, que é lido.

## 7. Nova lista (PO-011)

| Chave | Onde aparece | Texto final | Versão curta | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|---|
| `novaLista.preSelecao` | Linha logo abaixo do campo de nome (plano §5) | **Cor e ícone já escolhidos. Pode trocar.** (final, etapa 4) | — (a versão longa "Cor e ícone já vêm escolhidos. Você pode trocar.", 48, foi descartada) | 39 / 50; 1 linha a 360 dp até ≈ 130% de fonte (DO-2) | Texto comum, lido depois do campo de nome. Sem "obrigatório", sem explicar a regra. |
| `novaLista.grupoCor` | Título do grupo de cores | **Cor** (como hoje) | — | 3 | **Rótulo do grupo** (opção única): "Cor". |
| `novaLista.grupoIcone` | Título do grupo de ícones | **Ícone** (como hoje) | — | 5 | **Rótulo do grupo** (opção única): "Ícone". |
| `novaLista.opcao` | Cada amostra de cor e cada ícone | — (não visível) | — | — | **Rótulo:** `{cor}` ou `{icone}` (§8). O sistema fala "selecionado" e a posição. Se a plataforma não falar a posição, rótulo `{cor}, {i} de 5` / `{icone}, {i} de 10`. |
| `novaLista.previa.rotulo` | Prévia (um único elemento, sem toque) | — (visível: nome, ícone e "Sem itens") | — | — | **Rótulo:** "Prévia: {nome}, cor {cor}, ícone {icone}, sem itens". Sem nome: "Prévia: sem nome, cor {cor}, ícone {icone}, sem itens". Atualiza a cada troca. ⚠️ Nome longo entra inteiro. |
| `novaLista.previa.status` | Linha de status da prévia | **Sem itens** (= `contagem.semItens`) | — | 9 / 20 | Parte do rótulo da prévia. |
| `novaLista.criar` | Botão principal | **Criar e abrir lista** (como hoje) | — | 19 | Desativado: o sistema fala "desativado" (TalkBack) / "esmaecido" (VoiceOver). **Dica só quando desativado:** "Digite um nome primeiro" (23). |

Sem mudança: título "Nova lista", "Cancelar", "Nome", exemplo do campo "Ex.: Farmácia, Estudos, Casa", título "Prévia". Na prévia, o nome provisório visível continua "Nova lista".

### 7.1 Contador do nome (Q-A, decidida pelo usuário em 2026-11-05)

Limite do nome: **40 caracteres** (`maxLength={40}`). O contador aparece **a partir de 30**, à direita do rótulo "Nome", na mesma linha ([campo-com-rotulo](../ui/moleculas/campo-com-rotulo.md); `text.footnote`, `color.text-secondary`).

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `novaLista.nome.contador` | À direita do rótulo "Nome", só com 30 a 40 caracteres | **{n}/40** → "32/40" | 5 / 8 | **Fora da leitura** como texto solto (o leitor falaria "32 barra 40"). A informação vai para a dica do campo e para os anúncios abaixo. |
| `novaLista.nome.dica` | Dica do campo "Nome" (`accessibilityHint`) | — (não visível) | — | Com **0 a 29** caracteres: "Até 40 caracteres" (17). Com **30 a 40**: "{n} de 40 caracteres" (20). Lida pelo sistema quando o campo recebe o foco; não é região viva. |
| `novaLista.nome.anuncio30` | Ao **chegar** a 30 caracteres, digitando ou colando | — | — | **Anúncio:** "30 de 40 caracteres" (19). |
| `novaLista.nome.anuncio40` | Ao **chegar** a 40 caracteres (inclusive quando o texto colado é cortado) | — | — | **Anúncio:** "Limite de 40 caracteres" (23). |

**Frequência dos anúncios (para não ser verboso):** só **dois** anúncios, ao cruzar 30 e ao chegar a 40, nunca a cada tecla. Cada um é dito **uma vez**; volta a valer só depois de o nome cair abaixo de 30 (para o de 30) ou abaixo de 40 (para o de 40). Anúncio educado, sem roubar o foco (`AccessibilityInfo.announceForAccessibility`). Quem quiser o número exato a qualquer momento ouve a dica ao voltar ao campo. *Para o `design-ops` / `analista-ux`:* o DO-2 previa só a dica, sem região viva; estes dois anúncios pontuais são uma proposta mínima para quem digita sem olhar; se preferirem só a dica, basta remover as duas chaves de anúncio.

**No limite:** o campo **para de aceitar** caracteres (o teclado continua aberto; apagar e editar funcionam). Texto colado maior que 40 é cortado em 40. **Sem mensagem de erro, sem vermelho, sem tremer o campo**: o contador continua em `color.text-secondary` e mostra "40/40". O botão "Criar e abrir lista" segue ativo (o nome é válido). *Para o `dev-react-native`:* contar como a pessoa vê (um emoji = 1), se a técnica permitir; se `maxLength` contar unidades de código, o `tech-lead` decide.

**Textos existentes conferidos com o limite (sem mudança):** exemplo do campo "Ex.: Farmácia, Estudos, Casa" (cabe com folga); rótulo "Nome"; dica "Digite um nome primeiro"; rótulo da prévia "Prévia: {nome}, …" (o nome de até 40 entra inteiro); cartão do Início e título da lista (2 linhas com "…", vale com qualquer limite); avisos e anúncios com `{nome}` seguem a regra de corte da §2; aviso "Anotação movida para {nome}" do W-2 corta o nome em 19, como já previsto. Nenhum texto do app fala em limite fora do contador e da dica.

## 8. Nomes das cores e dos ícones (leitor de tela)

| Cores (ordem fixa) | Azul · Verde · Laranja · Roxo · Rosa |
|---|---|
| **Ícones (ordem fixa)** | Carrinho · Maleta · Avião · Livro · Casa · Coração · Haltere · Estudos · Remédio · Presente |

Iguais ao protótipo e ao CLAUDE.md. "Estudos" (e não "capelo", nome do desenho) porque a pessoa reconhece o uso, não o objeto.

## 9. Fora da §9.1, mas ligado (I-04 do DO-1)

| Chave | Onde aparece | Texto | Acessibilidade |
|---|---|---|---|
| `novoItem.adicionar` | Botão "+" | — | **Rótulo:** "Adicionar item" (como hoje). **Dica só quando desativado** (campo vazio): "Digite um item primeiro" (23). |

Sem mudança: campo "Novo item" (rótulo) e o exemplo "Digite e aperte Enter…".

## 10. Textos que saem

| Texto atual | Onde | Motivo |
|---|---|---|
| "{x} de {y} concluídos" | Cartão do Início e cabeçalho da lista | D-024 e plano §5 |
| "Vazia" | Cartão e prévia | Troca por "Sem itens" (T3) |
| "Lista vazia. Adicione o primeiro item abaixo." | Corpo da lista | Troca por `lista.corpo.vazia` |
| "Deslize um item para a direita para editar, para a esquerda para apagar." | Rodapé da lista | Critério 18 da PO-008; a dica substitui |
| "Abrir lista {nome}" | Rótulo do cartão | UX-B C-1 |
| "Reabrir {item}" | Rótulo do círculo (protótipo) | Troca por "Desmarcar {item}" (T7) |

## 11. Conferência com os limites

| Espaço (UX-A 7.1 / UX-B §7) | Limite | Texto mais longo | OK |
|---|---|---|---|
| Contagem e estados | 20 | "1200 pendentes" (14) | ✅ |
| Aviso de item apagado | 40 | 14 fixo + nome cortado | ✅ |
| Aviso de lote | 30 | "1200 itens desmarcados" (22) | ✅ |
| "Desfazer" | 10 | 8 | ✅ |
| "Fechar aviso" | 20 | 12 | ✅ |
| Anúncio do aviso | 60 | "1200 itens desmarcados. Dá para desfazer." (41); item: nome até 27 | ✅ |
| Dica | 120, 3 linhas | 84 | ✅ |
| "Entendi" | 12 | 7 | ✅ |
| "Apagar" (edição) | 10 | 6 | ✅ |
| Rótulo do campo de edição | 30 | 11 | ✅ |
| "Concluídos (n)" | 20 | 17 | ✅ |
| Ações em lote | 18 cada | 15 e 17 | ✅ |
| Anúncio de concluir / desmarcar | 60 | 38 fixo + nome até 22 | ✅ |
| Estado "tudo concluído" (corpo) | 40 | 39 | ✅ |
| Lista vazia (corpo) | 40 | 39 | ✅ |
| Ações "Editar" / "Apagar" | 30 | 6 | ✅ |
| Linha "pode trocar" | 50 | 39 (final) | ✅ 1 linha a 360 dp até ≈ 130% de fonte (DO-2) |
| Contador do nome | 8 | "40/40" (5) | ✅ |

## 12. Pendências e pontos para a conferência (etapa 4)
1. ✅ **Resolvido (etapa 4): "Desmarcar todos" aprovado.** Texto original da pendência: o DO-2 e o UI-1 devem usar o rótulo novo. As histórias e as decisões continuam chamando a funcionalidade de "recomeçar lista"; não precisa mudar nada nelas.
2. ✅ **Resolvido (etapa 4): rótulo do item só com o texto, sem estado.** Texto original da pendência: a UX-A fala em "texto do item e seção". Proponho só o texto, porque o estado da caixa de seleção já diz se está concluído. Se o `lider-design` quiser a seção, a forma é "{item}, em Concluídos" só para os concluídos.
3. ✅ **Resolvido (usuário, 2026-11-05):** limite de 40, contador a partir de 30. Textos na §7.1.
4. ✅ **Resolvido (etapa 4): versão curta é a final.** Texto original da pendência: se o DO-2 medir 2 linhas e isso esconder a linha com o teclado aberto, usar a versão curta (39).

## 13. Registro
| Data | Ação | Autor |
|---|---|---|
| 2026-11-05 | Criação (W-1): textos de PO-007 a PO-012, conjunto único da contagem, troca de "Recomeçar lista" por "Desmarcar todos". | `ux-writer` |
| 2026-11-05 | Conferência da etapa 4 (`lider-design`, plano §5 e §10.1): W-1 **aprovado**. Decisões registradas: (1) **"Desmarcar todos"** aprovado como texto da tela (botão, `accessibilityAction`, aviso); "Recomeçar lista" fica como nome interno da funcionalidade (PO-012, D-021). (2) **Rótulo do item = só o texto do item**, sem "pendente"/"concluído"; o estado vem do papel `checkbox`. (3) **`novaLista.preSelecao` final = versão curta** "Cor e ícone já escolhidos. Pode trocar." (39). Pendências 1, 2 e 4 da §12 resolvidas; a 3 (Q-A) continua aberta. | `ux-writer` |
| 2026-11-05 | Q-A decidida pelo usuário: contador do nome `novaLista.nome.contador` ("{n}/40", a partir de 30), dica do campo, dois anúncios (30 e 40) e comportamento no limite (§7.1). Textos existentes conferidos: nenhum muda. | `ux-writer` |
| 2026-11-16 | §4: texto do Início vazio substituído pelo W-3 (plano MVP-2 §9.2 ponto 4). O contador (§7.1) vale igual em "Editar lista", com as mesmas chaves. | `ux-writer` |

**Delegação ao Ollama:** uma chamada para rascunhar variações do rótulo "Recomeçar lista" passou do tempo (75 s, sem resposta) e foi abandonada; comprimentos contados com `wc -m` (ferramenta exata). Revisão ortográfica de 7 frases novas pelo `qwen3:8b`: sem erros apontados (conferido por mim).
