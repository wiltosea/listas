# Textos do MVP-2 – PO-028, PO-029 e PO-031 (W-3)

- **Etapa:** W-3 do [plano MVP-2](../design/planos/PO-028-031-mvp2-editar-apagar-lixeira.md), demanda final da **§9.5** · **Autor:** `ux-writer` · **Data:** 2026-11-16
- **Base:** [UX-D](../ux/PO-028-029-editar-apagar-lista.md) (§4 e tabela §7.1) · [UX-E](../ux/PO-031-lixeira-de-listas.md) (§4 e tabela §7.1) · [B-1](../research/PO-031-benchmark-lixeira.md) §6.4 · plano §9.2 · D-035 a D-042, D-PO-06 · [guia de voz](guia-de-voz.md) · [glossário](glossario.md) · [textos do MVP (W-1)](PO-007-012-textos-mvp.md)
- **Status:** entregue; aguarda a conferência do `lider-design` (etapa 5). O DO-4 roda em paralelo: conflito de limite volta para o `lider-design`.

## 1. Resumo das decisões de texto

| # | Decisão | Motivo |
|---|---|---|
| X1 | **Família de saídas com o destino no texto:** "Sair da lista" (lista → Início, sem mudança), **"Voltar à lista"** (Editar lista → a mesma lista) e **"Voltar ao Início"** (Lixeira → Início). | Plano §9.5 ponto 1. "Sair" fica reservado à saída do modo foco; "Voltar" é sempre de uma tela-filha, e o destino evita confundir os dois (UX-D 4.2, R1). Nenhuma das saídas fala de salvar. |
| X2 | **"Lista na lixeira: {nome}"** é o aviso de lista apagada. | Diz para onde a lista foi (critério 4 da PO-029; ensina onde procurar, R7), parte fixa antes do nome (corte no fim) e o mesmo padrão "fato: nome" do W-1 (T6). Sem "apagada", que sozinho soaria definitivo. |
| X3 | **Prazo como data fixa:** linha geral "Listas apagadas ficam aqui por 30 dias. Dá para restaurar até lá." e, no cartão, "até 16 de dez." / "até hoje". | Fala do que a pessoa pode fazer (UX-E L6, B-1 §6.4 item 12). Nunca "faltam", "restam", "expira", "vence", "última chance", horas ou destaque. |
| X4 | **"Apagar de vez"** e **"Esvaziar lixeira"**; nunca "excluir" nem "permanentemente". | B-1 §6.4 item 11: "Apagar" já é o verbo do app; "de vez" é mais simples que "permanentemente". **Dependem da exclusão física real** (§9). |
| X5 | **Início vazio:** "Sem listas. Toque em Nova lista para criar uma." e **nenhuma** linha de contagem com zero listas. | Plano §9.2 ponto 4: texto único para primeiro uso, depois de apagar a última lista, com ou sem lixeira. Mesmo padrão de "Sem itens" (W-1 T3). Sem "ainda", "primeira", "0 listas", comemoração ou lamento. |
| X6 | **"As mudanças valem na hora."** na tela "Editar lista". | Tranquiliza quem tem medo de perder, sem prometer "salvo" a cada toque e sem citar "salvar" (UX-D I2, D-004). |
| X7 | **Contador do nome:** as mesmas chaves do W-1 (`novaLista.nome.*`) valem na criação e na edição, sem mudança de texto. | Plano §9.1 (correção) e §9.5 ponto 6. O rótulo do campo continua "Nome" nos dois modos, então a dica não muda. |
| X8 | **Data no leitor de tela sempre por extenso** ("16 de dezembro"), nunca abreviada. | O TalkBack e o VoiceOver leem "dez." como o número "dez". |

## 2. Como ler as tabelas

Iguais ao W-1 (§2): **Chave** para o código; `{nome}` = nome da lista; `{n}` = número; `{data}` = data curta da §5.3; `{dataExtenso}` = data por extenso da §5.3; `{itens}` = quantidade total de itens (§5.3); `{contagem}` = conjunto único do W-1 §3 em minúsculas. **Compr.** = caracteres do texto fixo (sem variáveis; com 4 dígitos quando há número), contados com `wc -m`. **Lim.** = limite da UX-D §7.1 ou da UX-E §7.1. O papel e o estado (botão, cabeçalho, selecionado) são falados pelo sistema e **não** entram nos rótulos. ⚠️ = depende do nome ou de fonte ampliada. ⚑ = depende da exclusão física (§9).

**Regra de corte de nomes:** a mesma do W-1 §2. Na tela: 1 linha, corte no fim com "…"; a parte fixa e "Desfazer" nunca são cortados. Em anúncios (até 60): nome inteiro se couber; se não, cortado na última palavra inteira, sem "…". Em **rótulos** de elementos (cartão, botões), o nome entra **inteiro**, como no `inicio.cartao.rotulo` do W-1 (ver §10, ponto 2).

## 3. Dentro da lista – cabeçalho (PO-028)

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `lista.cabecalho.editar` | Botão à direita da linha de navegação (ícone `pencil` + texto); com fonte ampliada, numa linha própria (UX-D E1) | **Editar lista** | 12 / 12 | **Rótulo:** "Editar lista" (= texto visível). **Dica:** "Muda nome, cor e ícone ou apaga a lista" (39 / 40). |
| `lista.titulo.acaoEditar` | `accessibilityAction` do título da lista, no cabeçalho normal e no compacto (UX-D E2) | — (não visível) | 12 / 20 | **Ação:** "Editar lista". Mesmo nome do botão. |

Sem mudança: "Sair da lista", selo "Modo foco" (só muda de linha, UX-D E1), título = `{nome}`, contagem do W-1 §3.

## 4. Editar lista (PO-028 e PO-029)

### 4.1 Tela

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `editarLista.voltar` | Saída no canto superior esquerdo (chevron + texto) | **Voltar à lista** | 14 / 16 | **Rótulo:** "Voltar à lista". Sem dica. O voltar do Android faz o mesmo. |
| `editarLista.titulo` | Título da tela (papel cabeçalho); recebe o foco do leitor de tela ao abrir | **Editar lista** | 12 / 20 | Lido como está. |
| `editarLista.valemNaHora` | Linha fixa abaixo do título (no lugar da linha "pode trocar" da criação) | **As mudanças valem na hora.** | 26 / 40; 1 linha a 360 dp | Texto comum, lido depois do título. Não é região viva. |
| `novaLista.nome.*` (rótulo "Nome", exemplo, contador, dica, anúncios) | Campo "Nome" | Iguais ao W-1 §7 e §7.1 | ver W-1 | Mesmas chaves e textos. Ao abrir com nome de 30 ou mais, o contador já aparece e **não** há anúncio (UX-D Dt3). O campo vazio mostra o mesmo exemplo "Ex.: Farmácia, Estudos, Casa"; ao sair do campo vazio, volta o nome da abertura, **sem** mensagem. |
| `novaLista.grupoCor`, `novaLista.grupoIcone`, `novaLista.opcao` | Grupos de cor e ícone | "Cor", "Ícone"; nomes do W-1 §8 | ver W-1 | Iguais à criação, sem "em uso". |
| `editarLista.previa.rotulo` | Prévia (um elemento, sem toque); título visível "Prévia" | — (visível: nome, ícone e a contagem real) | — | **Rótulo:** "Prévia: {nome}, cor {cor}, ícone {icone}, {contagem}". Ex.: "Prévia: Mercado, cor Verde, ícone Carrinho, 3 pendentes". Atualiza a cada troca; não é região viva. ⚠️ Nome inteiro. |
| `editarLista.previa.status` | Linha de status da prévia | Conjunto único do W-1 §3 (contagem real) | 14 / 20 | Parte do rótulo da prévia. |

**Não existem nesta tela:** "Salvar", "Pronto", "Cancelar", "Criar e abrir lista", "Sair da lista", a linha "Cor e ícone já escolhidos. Pode trocar." e qualquer aviso de "salvo".

### 4.2 Apagar lista

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `editarLista.apagar` | Botão `text` tom `danger` (`trash` + texto), no fim do conteúdo, depois da divisória | **Apagar lista** | 12 / 14 | **Rótulo:** "Apagar lista {nome}" ⚠️ (nome inteiro). **Dica:** "Vai para a lixeira. Dá para desfazer." (37 / 40). Fora da árvore enquanto o teclado está aberto (UX-D E8). |

## 5. Início (PO-029 e PO-031)

### 5.1 Aviso de lista apagada

Mesma molécula do aviso de itens; acima da barra "Nova lista". Com leitor de tela, **o foco vai para a mensagem** (UX-D E9): o rótulo da mensagem já inclui "Dá para desfazer", e não há anúncio separado.

| Chave | Quando | Texto na tela | Compr. / Lim. | Leitor de tela (Lim. 60) |
|---|---|---|---|---|
| `aviso.listaNaLixeira` | Depois de "Apagar lista", ao chegar ao Início | **Lista na lixeira: {nome}** | 18 fixo / 40 no total ⚠️ (nome até 22 com o "…") | **Rótulo da mensagem (lido ao receber o foco):** "Lista na lixeira: {nome}. Dá para desfazer." (37 fixo; nome até 23, cortado pela regra da §2). |
| `aviso.desfazer`, `aviso.fechar` | Botão e ação do aviso | **Desfazer** / ação "Fechar aviso" | iguais ao W-1 §6 | Sem mudança. |

Depois de "Desfazer": **sem anúncio**; o foco vai para o cartão devolvido, que lê `inicio.cartao.rotulo` (UX-D E11). Exemplo com nome de 40 caracteres ("Compras do mês para a casa da praia 2026"): "Lista na lixeira: Compras do mês para a…"; "Desfazer" inteiro.

### 5.2 Contagem e Início vazio

| Chave | Estado | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `inicio.contagem.um` | 1 lista no Início | **1 lista** | 7 | Lida como está (sem mudança). |
| `inicio.contagem.outros` | 2 ou mais | **{n} listas** | 11 com 4 dígitos | Sem mudança. Conta só as listas do Início, nunca as da lixeira. |
| `inicio.contagem.zero` | Nenhuma lista no Início | — **(a linha não aparece)** | — | Nada é lido. Nunca "0 listas" (UX-D Dt1). Proposta para o DO-4: esconder a linha; se o layout pedir um texto, voltar para mim antes de inventar um. |
| `inicio.vazio` | Nenhuma lista no Início: primeiro uso, depois de apagar a última lista, com ou sem lixeira | **Sem listas. Toque em Nova lista para criar uma.** | 47 / 50 | Lido como está, depois de "Minhas listas" e antes do aviso e de "Nova lista". **Substitui** "Nenhuma lista ainda. Crie a primeira abaixo." (W-1 §4). |

Por que este texto: "Sem listas" é o fato, no mesmo molde de "Sem itens"; "Toque em Nova lista" aponta o botão pelo nome que a pessoa vê; "uma" no lugar de "a primeira" vale para quem nunca criou e para quem acabou de apagar. Não cita a lixeira: o acesso no topo já mostra (UX-E 4.6). Se a PO-030 entrar, ela parte deste texto.

### 5.3 Acesso à lixeira

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `inicio.lixeira` | Botão `text` (`trash` + texto, cor secundária) à direita da linha de ações do topo; só com listas na lixeira | **Lixeira** | 7 / 10 | **Rótulo:** "Lixeira, 1 lista" / "Lixeira, {n} listas" (20 com 4 dígitos / 30). **Dica:** "Abre as listas apagadas" (23). Sem número visível. |

## 6. Lixeira (PO-031)

### 6.1 Tela

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `lixeira.voltar` | Saída no canto superior esquerdo (chevron + texto) | **Voltar ao Início** | 16 / 16 | **Rótulo:** "Voltar ao Início". O voltar do Android faz o mesmo. ⚠️ No limite: com fonte ampliada pode ir a 2 linhas; nunca cortar (o DO-4 mede). |
| `lixeira.titulo` | Título (papel cabeçalho) | **Lixeira** | 7 / 12 | Lido como está. |
| `lixeira.prazo` | Linha geral abaixo do título; continua com a lixeira vazia | **Listas apagadas ficam aqui por 30 dias. Dá para restaurar até lá.** | 65 / 80; até 2 linhas a 360 dp | Texto comum. Não é região viva. |
| `lixeira.vazia` | No lugar dos cartões, depois de restaurar ou apagar tudo | **A lixeira está vazia.** | 21 / 40 | Lido como está; recebe o foco quando o último cartão sai sem aviso (UX-E 4.4). |

### 6.2 Cartão de lista na lixeira

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `lixeira.cartao.linha` | Linha secundária, abaixo do nome | **{itens} · {data}** → "3 itens · até 16 de dez." | pior caso "1200 itens · até 31 dez. 2027" = 29 / 30; pode quebrar | O ponto do meio fica fora da leitura (o cartão tem rótulo próprio). |
| `lixeira.cartao.rotulo` | Corpo do cartão (elemento sem papel de botão) | — | 45 fixo no pior caso / 60 ⚠️ | **Rótulo:** "{nome}, {itens}, fica até {dataExtenso}". Ex.: "Mercado, 3 itens, fica até 16 de dezembro" · "Viagem, sem itens, fica até hoje". Nome inteiro (§10, ponto 2). **Ações:** `lixeira.acao.restaurar` e `lixeira.acao.apagarDeVez`. |
| `lixeira.restaurar` | Botão `secondary`, à esquerda da linha de ações | **Restaurar** | 9 / 10 | **Rótulo:** "Restaurar {nome}" ⚠️. Sem dica. |
| `lixeira.apagarDeVez` ⚑ | Botão `text` tom `danger` (`trash` + texto), à direita | **Apagar de vez** | 13 / 14 | **Rótulo:** "Apagar de vez {nome}" ⚠️. **Dica:** "Dá para desfazer" (16). |
| `lixeira.acao.restaurar` | `accessibilityAction` do corpo do cartão | — | 9 / 20 | **Ação:** "Restaurar". |
| `lixeira.acao.apagarDeVez` ⚑ | `accessibilityAction` do corpo do cartão | — | 13 / 20 | **Ação:** "Apagar de vez". |

**`{itens}` (quantidade total, não pendentes):** "Sem itens" (= `contagem.semItens`) · "1 item" · "{n} itens". No rótulo, em minúsculas ("sem itens").

**`{data}` (tela) e `{dataExtenso}` (leitor de tela):** último dia em que a lista fica = dia em que foi apagada + 30 (D-040).

| Caso | `{data}` (tela) | `{dataExtenso}` (rótulo) | Compr. / Lim. (tela) |
|---|---|---|---|
| Mesmo ano | **até {dia} de {mês abrev.}** → "até 16 de dez.", "até 3 de maio" | "16 de dezembro" | 14 / 16 |
| Outro ano | **até {dia} {mês abrev.} {ano}** → "até 5 jan. 2027" | "5 de janeiro de 2027" | 16 / 16 |
| Último dia | **até hoje** | "hoje" (rótulo: "fica até hoje") | 8 / 16 |

Meses abreviados: jan., fev., mar., abr., maio, jun., jul., ago., set., out., nov., dez. ("maio" sem ponto). Dia sem zero à esquerda. **Sempre no mesmo estilo** (sem cor, negrito ou ícone, inclusive "até hoje"). Nunca "amanhã", "em N dias", "faltam", horas. Com outro ano, sai o "de" para caber em 16 (ver §10, ponto 1).

### 6.3 Esvaziar lixeira

| Chave | Onde aparece | Texto final | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `lixeira.esvaziar` ⚑ | Botão `text` tom `danger` (`trash` + texto), no fim, depois da divisória; só com 2 ou mais listas | **Esvaziar lixeira** | 16 / 16 | **Rótulo:** "Esvaziar lixeira, {n} listas" (29 com 4 dígitos). **Dica:** "Apaga todas de vez. Dá para desfazer." (37). |

### 6.4 Avisos e anúncios na lixeira

O aviso fica embaixo da tela e **acumula** (plano §9.2 ponto 2): o primeiro "Apagar de vez" mostra o nome; a partir do segundo, ou com "Esvaziar", mostra o total desde que o aviso apareceu.

| Chave | Quando | Texto na tela | Compr. / Lim. | Leitor de tela (Lim. 60) |
|---|---|---|---|---|
| `aviso.apagadaDeVez` ⚑ | "Apagar de vez" numa lista, sem aviso visível | **Lista apagada de vez: {nome}** | 22 fixo / 40 no total ⚠️ (nome até 18 com o "…") | **Anúncio** (sem mover o foco): "Lista apagada de vez: {nome}. Dá para desfazer." (41 fixo; nome até 19). Se a lixeira ficou vazia, o foco vai para a mensagem, com o mesmo texto como rótulo. |
| `aviso.apagadasDeVez.outros` ⚑ | Acúmulo (2 ou mais) ou "Esvaziar lixeira" | **{n} listas apagadas de vez** | 27 com 4 dígitos / 40 | "{n} listas apagadas de vez. Dá para desfazer." (46 com 4 dígitos). Depois de "Esvaziar", o foco vai para a mensagem, com o mesmo texto como rótulo. |
| `aviso.apagadasDeVez.um` ⚑ | Só se o código pluralizar pelo número com 1 (não deveria ocorrer: com 1 lista, vale `aviso.apagadaDeVez`; "Esvaziar" exige 2) | **1 lista apagada de vez** | 22 / 40 | "1 lista apagada de vez. Dá para desfazer." (41). |
| `anuncio.restaurada` | Depois de "Restaurar" (não há aviso) | — | — | **Anúncio:** "De volta ao Início: {nome}" (20 fixo; nome de 40 cabe inteiro). Região viva educada (Android) / anúncio (iOS). |
| `aviso.desfazer`, `aviso.fechar` | Botão e ação do aviso | **Desfazer** / "Fechar aviso" | iguais ao W-1 §6 | Sem mudança. Depois de "Desfazer": sem anúncio; o foco vai para o primeiro cartão devolvido. |

Restaurar **não** mostra aviso nem entra no acúmulo (UX-E L7). Nenhum texto de sucesso ("restaurada com sucesso").

## 7. Textos que mudam ou saem

| Texto atual | Onde | O que acontece | Motivo |
|---|---|---|---|
| "Nenhuma lista ainda. Crie a primeira abaixo." | Início vazio | Troca por `inicio.vazio` | Falso depois de apagar a última lista (UX-D I5, plano §9.2 ponto 4) |
| "0 listas" | Linha de contagem do Início vazio | Sai (a linha some) | UX-D Dt1 |
| Selo "Modo foco" na linha de navegação | Cabeçalho da lista | Mesmo texto, desce para a linha de contagem | Plano §9.2 ponto 1 (só posição) |

## 8. Conferência com os limites

| Espaço (UX-D 7.1 / UX-E 7.1) | Limite | Texto mais longo | OK |
|---|---|---|---|
| Botão do cabeçalho | 12 | "Editar lista" (12) | ✅ no limite |
| Dica do botão | 40 | 39 | ✅ |
| Ação do título | 20 | 12 | ✅ |
| Título "Editar lista" | 20 | 12 | ✅ |
| Saída da edição | 16 | "Voltar à lista" (14) | ✅ |
| Linha "valem na hora" | 40, 1 linha | 26 | ✅ |
| "Apagar lista" / dica | 14 / 40 | 12 / 37 | ✅ |
| Aviso de lista apagada | 40, 1 linha | 18 fixo + nome cortado | ✅ |
| Anúncio do aviso | 60 | 37 fixo + nome até 23 | ✅ |
| Início vazio | 50 | 47 | ✅ |
| Contador do nome | 8 | "40/40" (5) | ✅ |
| Acesso no Início / rótulo | 10 / 30 | 7 / 20 | ✅ |
| Saída da lixeira | 16 | "Voltar ao Início" (16) | ✅ no limite |
| Título "Lixeira" | 12 | 7 | ✅ |
| Linha geral do prazo | 80, 2 linhas | 65 | ✅ |
| Data no cartão | 16 | "até 5 jan. 2027" / "até 31 dez. 2027" (16) | ✅ só com o formato curto de outro ano (§10, ponto 1) |
| Linha secundária | 30 | 29 | ✅ |
| Rótulo do cartão | 60 | 45 fixo + nome de até 40 = 85 | ⚠️ passa (§10, ponto 2) |
| "Restaurar" / "Apagar de vez" | 10 / 14 | 9 / 13 | ✅ |
| "Esvaziar lixeira" | 16 | 16 | ✅ no limite |
| Anúncio de restaurar | 60 | 20 fixo + nome 40 = 60 | ✅ |
| Avisos de apagar de vez | 40, 1 linha | 22 fixo + nome cortado; "1200 listas apagadas de vez" (27) | ✅ |
| Anúncios desses avisos | 60 | 46 com 4 dígitos; nome até 19 | ✅ |
| Lixeira vazia | 40 | 21 | ✅ |

## 9. Dependência da exclusão física (⚑, para o `seguranca-privacidade`)

Os textos marcados com ⚑ dizem "de vez": `lixeira.apagarDeVez`, `lixeira.acao.apagarDeVez`, `lixeira.esvaziar` (e a dica "Apaga todas de vez"), `aviso.apagadaDeVez`, `aviso.apagadasDeVez.*`. Eles **só valem** se, quando o aviso some, os dados saírem do arquivo do aparelho (`secure_delete` ou equivalente; UX-E I7, plano §9.2 ponto 5). Conferência do `seguranca-privacidade` e do `pentest-banco-dados` antes do lançamento. Se a exclusão não for física, os textos **não** podem ir para o app como estão: voltam para mim (não existe hoje uma versão "segura" pronta, porque trocar por "apagar" sozinho apagaria a diferença com "Apagar lista", que manda para a lixeira).

A linha `lixeira.prazo` ("ficam aqui por 30 dias") também é uma promessa: a política de privacidade (PO-015) deve dizer o mesmo prazo, e a lista nunca pode sumir antes do fim do dia mostrado no cartão (UX-E I6).

## 10. Pontos para a conferência (etapa 5)

1. **Data com outro ano (limite 16).** O formato pedido "até {dia} de {mês abrev.}" com o ano no mesmo molde ("até 31 de dez. de 2027") tem 22 caracteres. Para caber em 16, **com outro ano o "de" sai**: "até 5 jan. 2027". Fica um pouco diferente do formato do ano corrente, mas é legível e acontece só em dezembro. Alternativa, se o `lider-design` e o DO-4 aceitarem limite 22 na data (a linha secundária pode quebrar): "até 5 de jan. de 2027", com a linha secundária indo a 35 no pior caso. **Decisão do `lider-design`.**
2. **Rótulo do cartão da lixeira (limite 60).** "{nome}, {itens}, fica até {dataExtenso}" passa de 60 com nome longo (até 85 no pior caso). Proposta: **o nome entra inteiro**, como já é no rótulo do cartão do Início (W-1 §4), porque é um rótulo lido ao focar, não um anúncio que interrompe, e cortar o nome atrapalha reconhecer a lista sem abri-la (D-PO-06). Os 60 valem para a parte fixa (45 no pior caso). **Decisão do `lider-design`** (não muda nada no layout).
3. **"Início" passa a aparecer na tela** ("Voltar ao Início", "De volta ao Início: …"); até aqui era só nome de documentação, e o título visível continua "Minhas listas". Escolhi "Início" porque o plano pede o destino no texto e "Voltar a Minhas listas" não cabe em 16. Registrado no glossário. Se o `lider-design` preferir não expor o termo, a alternativa é "Voltar às listas" (16).
4. **`inicio.contagem.zero`:** proponho esconder a linha; o DO-4 confirma se o layout aceita.
5. **Para o `product-owner` (registro):** `inicio.vazio` substitui o texto do W-1 e vale também para o primeiro uso; a PO-030, se entrar, parte dele.

## 11. Registro

| Data | Ação | Autor |
|---|---|---|
| 2026-11-16 | Criação (W-3): textos de PO-028, PO-029 e PO-031, Início vazio neutro, família de saídas, formato da data, marcação ⚑ dos textos "de vez". | `ux-writer` |

**Delegação ao Ollama:** 1 chamada de revisão ortográfica (13 frases novas, `qwen3:8b`): **inútil**, devolveu as frases idênticas como "correção" e sugeriu trocar "Voltar à lista" por "Voltar para a lista" (a crase está certa). Descartada; reli eu mesmo. Comprimentos contados com `wc -m`. Nenhuma escolha de texto foi delegada.
