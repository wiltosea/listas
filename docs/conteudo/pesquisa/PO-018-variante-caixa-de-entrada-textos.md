# Textos da variante da caixa de entrada (W-2) · só protótipo de teste (D-023)

> ⚠️ **Só protótipo de teste (D-023).** Estes textos existem **apenas** no arquivo de entrada da variante (T2b da F2). Nenhum deles entra em `Main` sem a propriedade da variante, em `Lista`, em `NovaLista` nem no app. D-003 continua valendo sem exceção no MVP.

- **Etapa:** W-2 do [plano PO-007-012](../../design/planos/PO-007-012-mvp-regras-revisadas.md) (§3, demanda 5; liberado na §10.4 e §10.6) · **Autor:** `ux-writer` · **Data:** 2026-11-05
- **Base:** [UX-C](../../ux/PO-018-variante-caixa-de-entrada.md) §4 e §7.1 · plano §5 (cabeçalho compacto da variante) · [W-1](../PO-007-012-textos-mvp.md) (formato, aviso, regra de corte) · [glossário](../glossario.md) §6 (termos só da variante) · [guia de voz](../guia-de-voz.md).
- **Formato:** igual ao W-1 (§2 de lá): chave, onde aparece, texto, comprimento / limite, acessibilidade. `{caixa}` = nome da caixa; `{anotacao}` = texto da anotação; `{nome}` = nome da lista; `{n}` = número. Papel e estado (botão, desativado, cabeçalho) são falados pelo sistema e não entram no texto.
- **Status:** entregue. Nome da caixa **final: "Caixa de entrada"** (decisão do usuário, 2026-11-05).

## 1. Nome da caixa (pergunta 2 da UX-C)

✅ **Final: "Caixa de entrada"** (decisão do usuário, 2026-11-05). As opções B e C ficam abaixo só como registro; a T2b observa se o nome ajudou a achar (B1) e a síntese registra as palavras exatas. Motivo da recomendação: é o termo de toda a documentação (UX-C, plano, PO-018) e a UX-C recomenda que a T2b observe se o nome ajudou a achar (B1) em vez de mudar o desenho agora. Todos os textos abaixo usam `{caixa}` e trazem as formas para cada opção (§1.1), para a troca ser mecânica.

| Opção | Compr. (lim. 16) | A favor | Contra |
|---|---|---|---|
| **A. Caixa de entrada** (✅ final) | 16 | Termo conhecido de e-mail e de apps de tarefas (GTD); coerente com os documentos e com a análise da T2b. Diz "lugar onde as coisas chegam", não "mais uma lista". | Jargão para quem não usa apps de produtividade (UX-C, pergunta 2). No limite exato de 16: com fonte ampliada, o botão desce para uma linha própria (UX-C §4.4). |
| **B. Para depois** | 11 | Linguagem do dia a dia; diz a função (guardar agora, decidir depois). O mais curto: folga no cabeçalho compacto. | Soa como adiamento; pode ser lido como "lembrar depois" (lembretes estão fora do MVP). Como título do bloco no Início, é menos claro que um nome de lugar. |
| **C. Bloco de notas** | 14 | Objeto familiar; ninguém precisa aprender o termo. | Sugere um app de notas à parte, onde o texto fica, e não algo a distribuir; pode competir com "item" e "lista" na cabeça da pessoa. |

**Recomendação (antes da decisão):** manter **A** na T2b e registrar na síntese se o nome atrapalhou (B1 e as palavras exatas). Se o usuário preferir testar linguagem simples, **B** é a alternativa com menos risco de espaço. Testar dois nomes na mesma T2b não é recomendado (N pequeno; mistura nome e conceito).

### 1.1 Formas que mudam com o nome

| Chave | A. Caixa de entrada | B. Para depois | C. Bloco de notas | Limite |
|---|---|---|---|---|
| `variante.caixa.nome` | Caixa de entrada (16) | Para depois (11) | Bloco de notas (14) | 16 |
| `variante.caixa.botao.rotulo` | Caixa de entrada, anotar algo para outra lista (46) | Para depois, anotar algo para outra lista (41) | Bloco de notas, anotar algo para outra lista (44) | 50 |
| `variante.faixa.rotulo` | Anotar na caixa de entrada (26) | Anotar para depois (18) | Anotar no bloco de notas (24) | 30 |
| `variante.aviso.guardada` (fixo) | Na caixa de entrada: (21) | Para depois: (13) | No bloco de notas: (19) | 40 no total |
| `variante.anuncio.guardada` | Anotação guardada na caixa de entrada. Dá para desfazer. (56) | Anotação guardada para depois. Dá para desfazer. (48) | Anotação guardada no bloco de notas. Dá para desfazer. (54) | 60 |

As demais chaves não mudam com o nome (só `{caixa}` no título e no rótulo do bloco do Início, §3).

## 2. Dentro da lista (cabeçalho e faixa de anotação)

| Chave | Onde aparece | Texto (opção A) | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `variante.caixa.botao` | Botão à direita na linha de navegação (ícone `inbox` + texto); no cabeçalho compacto, ao lado de "Sair da lista" (plano §5) | **{caixa}** → "Caixa de entrada" | 16 / 16 | **Rótulo:** "{caixa}, anotar algo para outra lista" (46 / 50). Começa pelo texto visível (WCAG 2.5.3). Segundo na ordem de leitura, depois de "Sair da lista". |
| `variante.faixa.rotulo` | Rótulo visível acima do campo da faixa, ao lado do ícone `inbox` | **Anotar na caixa de entrada** | 26 / 30 | Também é o **rótulo do campo** (o leitor de tela fala o destino ao focar). |
| `variante.faixa.exemplo` | Texto de exemplo do campo da faixa | **Anote e aperte Enter…** | 21 / 30 | Lido pelo sistema como texto de exemplo. Diferente do campo de novo item ("Digite e aperte Enter…"). Sem exemplo de conteúdo, para não dar a resposta da T2b. |
| `variante.faixa.guardar` | Botão de guardar (ícone `check`, cor neutra), no lugar do "+" | — (só ícone) | — | **Rótulo:** "Guardar anotação" (16 / 20). **Dica só quando desativado** (campo vazio): "Digite uma anotação primeiro" (28), no padrão do W-1 §9. |
| `variante.aviso.guardada` | Aviso com ação, depois de guardar (mesmo componente do W-1 §6) | **Na caixa de entrada: {anotacao}** | 21 fixo / 40 no total ⚠️ (texto cortado com "…"; até 19) | **Anúncio:** "Anotação guardada na caixa de entrada. Dá para desfazer." (56 / 60). Sem o texto da anotação: a pessoa acabou de digitá-lo, e com ele o anúncio passaria de 60. Botão "Desfazer" e ação "Fechar aviso": chaves `aviso.desfazer` e `aviso.fechar` do W-1, sem mudança. |

**Nada muda no resto:** "Sair da lista", título, linha de contagem, selo "Modo foco" (agora na linha de contagem, V2, mesmo texto), campo de novo item, dica e Concluídos usam os textos do W-1. Não há "Cancelar" nem "X" na faixa (UX-C V6). Depois do "Desfazer", a faixa reabre com o texto e o foco vai para o campo, que é lido (sem anúncio extra).

## 3. Início (bloco da caixa)

| Chave | Onde aparece | Texto | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `variante.bloco.titulo` | Título do bloco no topo do Início | **{caixa} ({n})** → "Caixa de entrada (2)" | 23 com 4 dígitos / 30 | **Papel:** cabeçalho. **Rótulo:** "{caixa}, 1 anotação" / "{caixa}, {n} anotações" (28 e 32 com 4 dígitos; rótulo não tem limite de tela). Mesmo padrão de "Concluídos ({n})" (W-1 §5.6). Nunca "(0)": o bloco some vazio. |
| `variante.bloco.anotacao` | Cada anotação (uma por linha, até 2 linhas com "…") | **{anotacao}** | — ⚠️ corte em 2 linhas | **Rótulo:** texto completo da anotação. **Dica:** "Abre as opções para mover ou apagar" (35 / 40). **Ações:** `variante.acao.mover` e `variante.acao.apagar`. |
| `variante.acao.mover` | Ação de acessibilidade da anotação (abre a folha) | **Mover** | 5 / 12 | No menu de ações (TalkBack) e no rotor (VoiceOver). |
| `variante.acao.apagar` | Ação de acessibilidade da anotação | **Apagar** | 6 / 12 | Apaga direto, com o aviso `variante.aviso.apagada`. |
| `variante.bloco.mostrarTodas` | Botão com 4 ou mais anotações | **Mostrar todas ({n})** | 20 com 4 dígitos / 20 | **Rótulo:** "Mostrar as {n} anotações" (25 com 4 dígitos), para o leitor não falar o parêntese. |

**Contagem:** só número; sem "pendente" (termo das listas), sem vermelho, sem selo numérico no botão de dentro da lista (UX-C §4.3).

## 4. Folha "Mover para…"

| Chave | Onde aparece | Texto | Compr. / Lim. | Acessibilidade |
|---|---|---|---|---|
| `variante.folha.titulo` | Título da folha | **Mover para…** | 11 / 20 | **Papel:** cabeçalho; recebe o foco ao abrir. |
| `variante.folha.anotacao` | Texto completo da anotação, no topo (até 5 linhas; depois rola) | **{anotacao}** | — | Texto comum, lido depois do título. |
| `variante.folha.lista` | Cada lista de destino (ladrilho + nome) | **{nome}** (até 2 linhas, "…") | — ⚠️ | **Rótulo:** `{nome}`. Cor e ícone não são anunciados (como o cartão, UX-B §4.3). O título "Mover para…" já dá o contexto. |
| `variante.folha.apagar` | Botão no fim, separado das listas (`#B42318`, ícone `trash`) | **Apagar anotação** | 15 / 18 | **Rótulo:** "Apagar anotação {anotacao}" (padrão "Apagar item {item}" do W-1 §5.3). |
| `variante.folha.fechar` | Botão visível de fechar | **Fechar** | 6 / 10 | **Rótulo:** "Fechar". Não muda nada (UX-C Dt4). |

## 5. Avisos no Início

| Chave | Quando | Texto na tela | Compr. / Lim. | Anúncio (Lim. 60) |
|---|---|---|---|---|
| `variante.aviso.movida` | Escolher uma lista na folha | **Anotação movida para {nome}** | 21 fixo / 40 no total ⚠️ (nome cortado com "…"; até 19) | "Anotação movida para {nome}. Dá para desfazer." (40 fixo; nome até 20, regra de corte do W-1 §2) |
| `variante.aviso.apagada` | "Apagar anotação" na folha ou ação "Apagar" | **Anotação apagada: {anotacao}** | 18 fixo / 40 no total ⚠️ (texto cortado com "…"; até 22) | "Anotação apagada: {anotacao}. Dá para desfazer." (37 fixo; texto até 23) |

"Desfazer" e "Fechar aviso": chaves do W-1, sem mudança. "Movida" concorda com "anotação" (sujeito fixo), e o nome da lista fica depois de "para" sem aspas, então não há problema de concordância com o nome (W-1 T6).

## 6. Conferência com os limites (UX-C §7.1)

| Espaço | Limite | Texto mais longo (opção A) | OK |
|---|---|---|---|
| Nome da caixa (botão e título) | 16 | 16 | ✅ ⚠️ no limite; medir no UI-2 ao lado de "Sair da lista" a 360 dp no compacto (≈ 127 + ≈ 130 de 320, plano §5) |
| Rótulo acessível do botão | 50 | 46 | ✅ |
| Rótulo visível da faixa | 30 | 26 | ✅ |
| Exemplo do campo da faixa | 30 | 21 | ✅ |
| Rótulo do botão de guardar | 20 | 16 | ✅ |
| Aviso "guardado" | 40 no total | 21 fixo + texto cortado | ✅ |
| Anúncio do aviso "guardado" | 60 | 56 | ✅ |
| Título + contagem | 30 | 23 com 4 dígitos | ✅ |
| "Mostrar todas (n)" | 20 | 20 com 4 dígitos | ✅ |
| Dica acessível da anotação | 40 | 35 | ✅ |
| Ações "Mover" / "Apagar" | 12 cada | 5 e 6 | ✅ |
| Título da folha | 20 | 11 | ✅ |
| "Apagar anotação" | 18 | 15 | ✅ |
| "Fechar" | 10 | 6 | ✅ |
| Aviso de anotação movida | 40 | 21 fixo + nome cortado | ✅ |
| Aviso de anotação apagada | 40 | 18 fixo + texto cortado | ✅ |

Comprimentos contados com script (ferramenta exata). Nenhum texto com exclamação, emoji, comemoração ou cobrança; nenhum termo do parecer PO-001 §5.2.

## 7. Pontos para o `lider-design`, o `analista-ux` e o usuário

1. ✅ **Nome da caixa:** "Caixa de entrada", decidido pelo usuário (2026-11-05).
2. **"Caixa de entrada" com 16 de 16:** se o UI-2 medir que não cabe no compacto a 360 dp com fonte padrão, a opção B (11) resolve sem mexer no desenho.
3. **Anúncio de "guardado" sem o texto da anotação:** diferente do aviso de item apagado do W-1, que traz o nome. Motivo na §2. Se o `analista-ux` quiser o texto, o anúncio passa a "Na caixa de entrada: {anotacao}. Dá para desfazer." (39 fixo; texto até 21).

## 8. Registro
| Data | Ação | Autor |
|---|---|---|
| 2026-11-05 | Criação (W-2): 16 textos da UX-C §7.1, com chaves, limites e acessibilidade; 3 opções de nome da caixa, sem decisão; termos da variante no glossário (§6, "só variante"). | `ux-writer` |
| 2026-11-05 | Nome da caixa final: "Caixa de entrada" (decisão do usuário). | `ux-writer` |

**Delegação ao Ollama:** uma revisão ortográfica (`qwen3:8b`, < 1 min) de 12 frases novas: devolveu as frases sem mudança (nenhum erro; conferido por mim). Comprimentos com script, não com o modelo.
