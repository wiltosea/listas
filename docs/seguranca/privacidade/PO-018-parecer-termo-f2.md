# PO-018 · SP-1: parecer de privacidade sobre o termo, a triagem e os dados da F2

- **Etapa:** SP-1 do [plano PO-018](../../design/planos/PO-018-pesquisa-primaria-f2.md) (§3, demanda 3) · **Data:** 2026-11-05 · **Autor:** `seguranca-privacidade`
- **Analisados:** [termo (rascunho)](../../research/PO-018-f2/termo-consentimento-rascunho.md), [dados.md](../../research/PO-018-f2/dados.md), [triagem.md](../../research/PO-018-f2/triagem.md), [protocolo.md](../../research/PO-018-f2/protocolo.md) §4 a §7, §11 e §12, [roteiro.md](../../research/PO-018-f2/roteiro.md) (Parte 0, pergunta A1, linha "notificação na tela" de B.2, Parte D) · [parecer PO-001](PO-001-parecer-posicionamento-tdah.md) §4 e §7 · [história PO-018](../../produto/historias/PO-018-pesquisa-primaria-f2.md) CA 2, 3 e 4 · plano §8.
- **Natureza:** parecer técnico de privacidade, **não é parecer jurídico**. Itens marcados ⚖️ precisam do(a) advogado(a) (D-029). Não escolho ferramentas nem incentivo (decisão do usuário) e não redijo o termo final (é do `pesquisador-design`, com o `ux-writer`).

---

## 0. Resumo

O pacote F2-1 está **bem desenhado do ponto de vista de minimização**: só uma informação de saúde (autodeclaração, opcional), sem laudo, tipo ou remédio; gravação opcional e separada; pseudonimização; regra de nada de participante no repositório. **Nenhum achado Crítico.**

Os problemas que restam estão em **ordem e coerência**, não em excesso de coleta:

1. **A triagem coleta o dado de saúde antes de qualquer consentimento válido** e numa ferramenta ainda não escolhida (possivelmente fora do Brasil). **Alto. Bloqueia a triagem.**
2. **O termo promete que nada vai a serviços de IA**, mas a síntese será feita pelo `pesquisador-design`, que é um modelo de IA em nuvem (Claude, da Anthropic). Enquanto a planilha código ↔ pessoa existir, as notas com código são **dados pseudonimizados, ainda pessoais**. **Alto. Bloqueia a 1ª sessão** (decisão do usuário).
3. **"Sem o seu rosto" na gravação** depende de como se grava: um gravador de tela no computador do moderador capta a janela da chamada, com a câmera do participante. **Alto. Bloqueia a 1ª sessão.**
4. Responsável, contato e ferramentas ainda indefinidos (U3, U5, U6): sem eles não há aviso válido (LGPD art. 9º). **Alto.**
5. Ajustes médios: aceite separado para o uso público, frase "não há outros riscos", prazos desalinhados (a planilha some antes das gravações), dados no computador de um moderador terceiro, pergunta A1 com "mostrar".

| Gravidade | Quantidade |
|---|---|
| Crítico | 0 |
| Alto | 5 (A-1 a A-5) |
| Médio | 10 (M-1 a M-10) |
| Baixo | 7 (B-1 a B-7) |

---

## 1. Base legal do dado sensível (autodeclaração de TDAH)

**Leitura.** A autodeclaração "me identifico como pessoa com TDAH", ligada a nome e contato, é dado referente à saúde (LGPD art. 5º, II). Para um estudo de produto de um app comercial, a base prática é o **consentimento "de forma específica e destacada, para finalidades específicas"** (art. 11, I). As outras bases do art. 11, II não se aplicam: a alínea "c" (estudos por órgão de pesquisa) exige que o responsável seja **órgão de pesquisa**, que pela definição do art. 5º, XVIII é entidade pública ou pessoa jurídica **sem fins lucrativos** com pesquisa na missão. Não é o caso.

**O item 1 da seção 11 do termo está específico e destacado?** Quase. Está separado, em negrito, opcional e diz que é dado de saúde. Falta:
- dizer **as finalidades no próprio item** (hoje remete à "seção 2", que lista três finalidades, inclusive preço e apresentação, que não precisam do dado de saúde);
- dizer **o que acontece se não marcar** (pode participar; a resposta da triagem, se houver, é apagada) e **como revogar**;
- resolver a **ordem**: o item 1 pede o aceite para "informar, se eu quiser", mas a informação já foi dada na triagem, antes do termo (ver item 2).

**Demais dados:**

| Dado | Base sugerida | Observação |
|---|---|---|
| Contato, nome, perfil da triagem (idade, UF, sistema, app, gênero) | Consentimento (art. 7º, I), no aceite da triagem e depois no item 2 do termo | Alternativa: legítimo interesse (art. 7º, IX) para o contato de agendamento. Recomendo **consentimento para tudo**, por coerência com um estudo voluntário. ⚖️ |
| Anotações e respostas da sessão (SUS, preço, posicionamento) | Consentimento (item 2) | — |
| Gravação (voz e tela) | Consentimento separado (item 3) | Voz identifica a pessoa. Não é dado biométrico enquanto não for usada para reconhecimento |
| Termo aceito e registro de revogação, guardados **depois** de eventual revogação | Não pode ser o próprio consentimento. Candidatas: exercício regular de direitos (art. 7º, VI) ou cumprimento do ônus da prova (art. 8º, §2º) | ⚖️ |
| Dados para pagar o incentivo | Consentimento ou execução de contrato (art. 7º, V) | ⚖️ |

**Achados:** A-1 (ordem, ver item 2) · M-1 (item 1 do termo incompleto).

## 2. Aceite da triagem antes da pergunta 4

**Leitura.** O aviso de abertura **não basta** como consentimento para dado sensível. Ele informa, mas não colhe uma manifestação **específica e destacada** para a autodeclaração. "Ao responder, você concorda" é consentimento genérico e não atende ao art. 11, I. Além disso, o aviso ainda não diz **onde** as respostas ficam (ferramenta, país) nem **quem** é o responsável (campo em aberto), o que o art. 9º exige.

Há dois caminhos. Recomendo o **B**.

**Caminho A: aceite próprio antes da pergunta 4.** Uma caixa de marcar, **não pré-marcada**, logo antes da pergunta 4; se a pessoa não marcar, a pergunta 4 não aparece e ela segue (como "Prefiro não responder"). Conteúdo mínimo (texto final com o `pesquisador-design` e o `ux-writer`):
1. que a resposta à próxima pergunta é **informação de saúde** (dado sensível);
2. **para que** serve: só para escolher participantes e para contar, sem identificar ninguém, quantas pessoas do estudo se identificam com o TDAH;
3. que é **opcional** e que não responder **não** elimina ninguém;
4. **quem** vê (o responsável) e **onde** fica (nome da ferramenta e, se for o caso, o país);
5. **até quando** fica (prazo de descarte);
6. que pode **desistir** e pedir para apagar a qualquer momento, pelo contato;
7. nome do **responsável** e **contato**.

**Caminho B (recomendado): tirar a pergunta de saúde da triagem.**
- A triagem pergunta só dados comuns (idade, UF, sistema, app, gênero, contato). O convite já se dirige a quem se identifica com o TDAH (autosseleção).
- A autodeclaração passa para o **termo**, que a pessoa lê com 48 h de antecedência, como um campo opcional ao lado do item 1 ("☐ Me identifico como pessoa com TDAH, com ou sem diagnóstico"). Ela fica guardada **localmente** com o termo, nunca na ferramenta de formulário.
- **Por que é melhor:** (a) o dado de saúde só existe depois do termo completo, com consentimento destacado; (b) a ferramenta de formulário, que pode estar fora do Brasil, nunca guarda dado de saúde, o que simplifica o item 6; (c) a triagem pode começar **antes** da revisão jurídica do termo, porque deixa de colher dado sensível; (d) o ganho de seleção da pergunta 4 é pequeno: hoje "Sim" e "Prefiro não responder" são elegíveis, e só "Não" é descartado.
- **Custo:** alguém que não se identifica com o TDAH pode chegar à sessão. Mitigação: o convite e a abertura da triagem dizem com clareza para quem é o estudo; se, no termo, a pessoa não marcar a autodeclaração, ela participa normalmente, só não entra na contagem do lastro (ver M-2).

**Achado:** **A-1 (Alto)**: dado de saúde colhido antes de consentimento específico, em ferramenta indefinida. Correção: caminho B (recomendado) ou A. Responsável: `pesquisador-design` (F2-1b), decisão do caminho com o usuário.

## 3. Aceite separado para o uso público agregado

**Leitura.** O que vai a público ("pensado com pessoas com TDAH", data e número de participantes) é **dado agregado e anonimizado**, que a LGPD não considera dado pessoal (art. 12). A rigor, não precisaria de consentimento. Mas o item 2 hoje **amarra** o uso público ao aceite obrigatório de participar. Para quem não quer ser contado como "pessoa com TDAH" num argumento de marketing, isso tira a liberdade do aceite. E, com 6 a 8 pessoas vindas em parte da rede pessoal do dono, saber que "8 pessoas participaram em novembro" pode bastar para conhecidos deduzirem quem foi.

**Recomendação:**
- **Separar** em um item próprio e **opcional**: "Aceito ser contado(a) no número de participantes que a empresa pode divulgar, sem meu nome, para dizer que o app foi 'pensado com pessoas com TDAH'."
- **Se não aceitar, pode participar** e os resultados dela entram na síntese (anonimizados). Ela só **não entra no número divulgado**. O registro de participação da síntese passa a ter duas contagens: total de participantes e "pessoas que se identificam com o TDAH e aceitaram ser contadas". Só a segunda serve de lastro (D-016).
- Na divulgação, usar **mês e ano**, não datas exatas.

**Achados:** **M-2 (Médio)**: uso público amarrado ao aceite obrigatório; lastro contaria quem não se declarou. Correção acima. Responsável: `pesquisador-design` (termo, protocolo §10, dados.md §2 "Síntese").

## 4. Gênero (pergunta 6, opcional)

**Leitura.** É **proporcional**: serve só à cota de mulheres (Q1), é opcional, tem "Prefiro não responder" e não é dado sensível pela lista do art. 5º, II. A destinação também está certa: vira atributo agregado ligado ao código.

**Cuidados:**
- Opções: manter curtas e sem campo de texto livre. Sugestão para o `ux-writer` avaliar: "Mulher · Homem · Outra identidade · Prefiro não responder" (o `ux-writer` decide a redação).
- Na síntese, com 8 pessoas, uma única pessoa em "Outra identidade" fica reconhecível. Divulgar só "mulheres: n de N"; o restante agregado.

**Achado:** **B-1 (Baixo)**. Responsável: `ux-writer` (opções, UW-1) e `pesquisador-design` (regra na síntese).

## 5. Gravação e transcrição

**Consentimento separado e confirmação verbal:** **bastam**, com o item 3 não pré-marcado e a confirmação **gravada** no início (roteiro Parte 0, item 7). Bom: se a pessoa disser "não" ali, nada é gravado. Falta dizer no termo que ela pode **pedir para parar a gravação** no meio da sessão, e que a gravação pode ser interrompida sem prejuízo.

**Requisitos mínimos da gravação** (servem para escolher a ferramenta, U3):
1. **Gravação local**, nunca na nuvem da ferramenta de chamada. Se a ferramenta só gravar na nuvem, ela não serve, ou o termo e o item 6 mudam.
2. **Só áudio + tela compartilhada do celular.** O termo promete "sem o seu rosto". Um gravador de tela que capta a janela inteira da chamada grava também a câmera do participante (e a do moderador). Exigir: **gravar só a área da tela compartilhada**, ou pedir ao participante que **desligue a câmera** durante a gravação. Conferir no piloto, abrindo o arquivo gravado.
3. Arquivo salvo direto na pasta criptografada (item 8), não em "Vídeos" ou em pasta sincronizada.
4. Sem recursos de IA, legenda, resumo ou transcrição automática na nuvem (item 6).
5. A gravação acontece na máquina do **guardião** ou é transferida a ele de forma segura no mesmo dia, com a cópia do moderador apagada (ver M-5).

**Transcrição:** **manual** ou **local e offline**. Atenção: uma ferramenta local de transcrição automática (ex.: um modelo de reconhecimento de voz rodando no computador) **é um modelo de IA**, e `dados.md` §1, item 2 proíbe "qualquer modelo" sobre a gravação. Decidir uma das duas e alinhar o termo (ver item 12, M-6).

**Terceiros e saúde na tela e na fala:**
- "Não perturbe" antes da sessão: **adequado**. Acrescentar ao checklist do F2-2: fechar apps abertos e o histórico do navegador antes de compartilhar a tela.
- Linha "notificação na tela" de B.2 (anotar o minuto, sem o conteúdo): **adequada**. Falta dizer **o que se faz com o minuto**: recomendo que o trecho **não seja transcrito nem citado** e que, se contiver dado de saúde ou de terceiros, seja **cortado do arquivo** em até 7 dias (ou, se cortar for inviável, que o arquivo inteiro siga o prazo normal e o trecho seja marcado como "não usar").
- Voz de terceiros no ambiente (familiares): pedir, na Parte 0, um lugar reservado, se possível.
- **Pergunta A1:** "pode me descrever **ou mostrar** onde anota, sem abrir nada pessoal". Mesmo com o acréscimo, "mostrar" convida a pessoa a abrir as próprias notas (que podem ter "remédio", "consulta", nomes) na câmera ou na tela, e a entrevista acontece **antes** do compartilhamento de tela, possivelmente com a câmera ligada. Recomendo **só descrever**: "Pode me descrever onde e como você anota?". Se o pesquisador considerar indispensável ver, que seja **com a gravação pausada** e sem anotar o conteúdo.

**Achados:** **A-3 (Alto)**: promessa "sem o seu rosto" sem requisito técnico que a garanta. **M-3 (Médio)**: pergunta A1 com "mostrar". **B-2 (Baixo)**: falta dizer no termo que a gravação pode ser interrompida e o que acontece com o trecho marcado. Responsáveis: `pesquisador-design` (termo, roteiro, F2-2) e usuário (ferramenta).

## 6. Transferência internacional (art. 33) e recursos de IA das ferramentas

**Leitura.** As ferramentas mais comuns de formulário, chamada e e-mail processam ou guardam dados fora do Brasil. Isso é **transferência internacional** e só pode ocorrer nas hipóteses do art. 33. As duas relevantes aqui:
- **art. 33, II:** garantias contratuais, entre elas as **cláusulas-padrão contratuais da ANPD** (Resolução CD/ANPD nº 19/2024; o prazo para incorporá-las aos contratos acabou em 23/08/2025, segundo fontes secundárias). Na prática: só serve se o **contrato** com a ferramenta trouxer essas cláusulas. Contas gratuitas ou pessoais em geral não têm contrato de tratamento de dados negociável.
- **art. 33, VIII:** consentimento **"específico e em destaque para a transferência"**, com informação prévia sobre o caráter internacional.

**O que muda no termo** se alguma ferramenta guardar ou processar dados fora do Brasil:
1. Dizer **qual ferramenta**, **que dados** passam por ela (contato, triagem, chamada, gravação), **em que país** (ou "fora do Brasil, principalmente nos EUA") e **por quanto tempo** ela guarda.
2. Se a base for o art. 33, VIII: um **item de consentimento próprio** para a transferência, não pré-marcado. ⚖️ (qual base usar é do advogado(a)).
3. Se houver dado de saúde (caminho A do item 2): evitar ao máximo ferramenta estrangeira para a triagem. É mais um motivo para o caminho B.

**Requisitos para escolher as ferramentas** (o usuário escolhe; o parecer só fixa o mínimo):

| Requisito | Formulário | Chamada | Gravação | E-mail do estudo |
|---|---|---|---|---|
| Não exige conta nem login do participante | Obrigatório | Desejável (entrar como convidado) | — | — |
| Não coleta e-mail ou IP do participante automaticamente (ou permite desligar) | Obrigatório | — | — | — |
| Permite apagar uma resposta individual, e o apagamento sai também da lixeira | Obrigatório | — | — | Obrigatório (mensagens) |
| Sem gravação em nuvem (ou gravação em nuvem desligável pelo anfitrião) | — | Obrigatório | Obrigatório (local) | — |
| Recursos de IA (anotações automáticas, resumo, transcrição, legendas geradas no servidor, "assistente") **desligados** pelo anfitrião e conferidos no piloto | Obrigatório | Obrigatório | Obrigatório | Obrigatório (resumos e respostas automáticas de IA desligados) |
| Criptografia em trânsito; de preferência ponta a ponta na chamada | Obrigatório | Obrigatório | — | Obrigatório |
| País de guarda conhecido e política de retenção publicada | Obrigatório | Obrigatório | — | Obrigatório |
| Contrato com cláusulas-padrão da ANPD, **ou** aceitar a base do art. 33, VIII no termo ⚖️ | Se estrangeira | Se estrangeira | — | Se estrangeiro |

**Recursos de IA:** o termo §5 diz que os dados "não são enviados a serviços de inteligência artificial". Isso só é verdade se **todos** os recursos de IA das ferramentas (inclusive os ligados por padrão em contas novas) estiverem desligados, **e** se a síntese não usar IA em nuvem sobre dados pseudonimizados (item 12). Conferir no piloto, com uma lista: anotações automáticas, resumo da reunião, transcrição, legendas, sugestões de resposta no e-mail.

**Achado:** **A-4 (Alto)**: ferramentas indefinidas, sem requisitos e sem texto de transferência no termo. Correção: usuário escolhe com a tabela acima; `pesquisador-design` preenche termo §6 e a abertura da triagem; advogado(a) define a base do art. 33. ⚖️

## 7. Prazos

| Prazo | Rascunho | Proposta de privacidade | Quem fecha |
|---|---|---|---|
| Não selecionados (triagem) | até 7 dias após o fim do recrutamento | **Manter 7 dias**, com teto: no máximo **30 dias depois da resposta**, mesmo que o recrutamento se arraste | `pesquisador-design` |
| Formulário original dos selecionados | fim do recrutamento | Manter | — |
| Menor de 18 | na hora | Manter (ver item 15) | — |
| Gravações | 90 dias depois da síntese, até [data-limite] | **90 dias depois da síntese**, com data-limite absoluta de **6 meses depois da última sessão** | Usuário (data) + advogado(a) confere ⚖️ |
| Planilha código ↔ pessoa | fim do estudo, depois do incentivo | **Junto com as gravações (mesmo dia), nunca antes.** Hoje ela pode sumir antes das gravações, e aí não há como achar a gravação de quem pedir exclusão | `pesquisador-design` (M-4) |
| Transcrição e folha de observação brutas | junto com as gravações | Manter | — |
| Termo aceito | [advogado(a)] | Guardar só o necessário para provar o consentimento (versão, data, itens marcados, nome), separado e criptografado. O prazo depende de prescrição e de risco de litígio | **Advogado(a)** ⚖️ |
| Resposta ao titular | [x] dias | **Até 15 dias** (art. 19, II, para a declaração completa; o regulamento da ANPD sobre direitos dos titulares ainda não fixou prazos, segundo as fontes consultadas). Não contar com o "prazo em dobro" de agente de pequeno porte (ver item 9) | `pesquisador-design` no termo; advogado(a) confirma ⚖️ |
| Notas anonimizadas e síntese | mantidas | Manter: depois de anonimizadas de fato, saem da LGPD (art. 12) | — |

**Achado:** **M-4 (Médio)**: planilha código ↔ pessoa apagada antes das gravações; prazos em branco. Responsável: `pesquisador-design` (dados.md §2, termo §7), usuário (datas).

## 8. Guarda, acesso e segurança mínima

**Leitura de `dados.md` §1 e §4:** **suficiente para a escala** (6 a 8 pessoas), com quatro complementos:

1. **Criptografia em repouso de verdade:** disco inteiro criptografado (no Fedora, LUKS na instalação) **ou** um contêiner criptografado só para o estudo. Em SSD, "apagar da lixeira" não garante que o dado sumiu; a criptografia é a proteção real, e o descarte do contêiner inteiro no fim é o apagamento mais confiável.
2. **Três conjuntos separados**, cada um no seu contêiner ou pasta criptografada: (a) planilha código ↔ pessoa; (b) termos aceitos; (c) gravações e notas brutas. Assim, um vazamento de gravações não leva junto o nome.
3. **Sem cópia de segurança** em nuvem. Aceitar o risco de perda (o estudo pode ser refeito; vazar não tem volta).
4. **Moderador ou observador que não seja o guardião** (protocolo §6 recomenda moderador neutro): o protocolo §7 diz "gravação local no computador do moderador", mas `dados.md` diz que o guardião guarda. Se o moderador for outra pessoa, ele vira **operador** dos dados: precisa de um **termo de confidencialidade**, entregar gravação e notas ao guardião **no mesmo dia** por meio seguro, e apagar as cópias dele. O termo deve citá-lo em "quem tem acesso" (§5 já tem o campo). ⚖️ para o modelo do termo de confidencialidade.
5. **Incidente:** se o computador for perdido ou houver acesso indevido, o guardião avalia o risco e, se for relevante, comunica a ANPD e os participantes (art. 48). Basta uma linha no `dados.md` com o contato do estudo e esse passo.

**Pseudonimização e anonimização (`dados.md` §3):** a regra está **boa e bem detalhada** (identificadores, saúde substituída por "[saúde, omitido]", combinação de atributos, perfil em faixas). Dois pontos:
- **Enquanto a planilha código ↔ pessoa existir, as notas com "P03" são dados pseudonimizados, ainda pessoais** (a LGPD descreve a pseudonimização no art. 13, §4, como dado que só perde a associação com a pessoa graças a uma informação guardada à parte). Só viram anônimas quando a planilha, as gravações e as notas brutas forem apagadas. Isso é o que importa para o item 12.
- **Citações:** além de curtas, **parafrasear** quando a frase for muito característica (gíria própria, história única). Considerar que a síntese no repositório pode se tornar pública (se o repositório for aberto um dia).

**Achados:** **M-5 (Médio)**: dados no computador de um moderador terceiro sem regra de confidencialidade e entrega. **B-3 (Baixo)**: complementos de segurança (1 a 3 e 5). Responsáveis: `pesquisador-design` (dados.md, protocolo §6 e §7), usuário (configurar a criptografia; escolher o moderador).

## 9. Direitos do titular, contato e encarregado

**Termo §9 e §10 e `dados.md` §5:** a estrutura está certa e o fluxo de exclusão é bom. Ajustes:
- **Completar a lista do art. 18** em linguagem simples: além de confirmação, acesso, correção, eliminação e informação sobre compartilhamento, incluir **revogar o consentimento**, **saber o que acontece se não consentir** e **reclamar à ANPD** (art. 18, §1º).
- **Impossibilidade de retirar a contribuição de uma síntese já anonimizada:** é **correto** e é bom que esteja escrito; dado anonimizado não é dado pessoal (art. 12). Acrescentar que o **número de participantes já divulgado** também não muda.
- **Revogação × prova do consentimento:** o termo §9 diz "se pedir, apagamos os seus dados", mas o termo aceito (com nome) fica guardado para provar o consentimento. Dizer isso com honestidade: "guardamos só o registro de que você aceitou e depois desistiu, para comprovar que respeitamos a sua escolha". ⚖️ (base e prazo).

**Encarregado (DPO):** a LGPD exige indicar encarregado (art. 41). A Resolução CD/ANPD nº 2/2022 **dispensa** agentes de pequeno porte, inclusive **pessoas naturais**, de indicar encarregado, desde que mantenham um **canal de comunicação** (art. 11). **Mas** a dispensa não vale para quem faz tratamento de **alto risco** (art. 3º, I), definido como um critério geral **mais** um específico (art. 4º). O critério específico "dados pessoais sensíveis" está presente; o geral "larga escala" não; o geral "afetar significativamente interesses e direitos" (discriminação, reputação) é discutível, porque expor que alguém tem TDAH pode causar exatamente esse dano.

**Recomendação de privacidade:** não depender da dispensa. **Nomear o próprio responsável pelo estudo como encarregado** (nome e o e-mail do estudo) no termo e na abertura da triagem. Custa nada e resolve a dúvida. Pelo mesmo motivo, não usar o "prazo em dobro" (art. 14 da mesma resolução) e responder em até 15 dias. ⚖️ O advogado(a) confirma o enquadramento e confere a definição de encarregado alterada em 2026 (art. 5º, VIII, redação da Lei nº 15.352/2026, conforme o texto compilado do Planalto).

**Achado:** **M-7 (Médio)**: direitos incompletos, encarregado e prazo indefinidos, revogação × guarda do termo. Responsável: `pesquisador-design` (termo §9 e §10), usuário (nome e e-mail, U5 e U6), advogado(a) ⚖️.

## 10. Incentivo e voluntariedade

**Pagar mesmo em caso de desistência:** **resolve** o principal risco à liberdade do consentimento. Complementos:
- Dizer também que o incentivo **não depende** de aceitar a gravação, de informar a autodeclaração nem de aceitar ser contado no uso público. Hoje isso está implícito.
- **Valor:** modesto, proporcional a 1 h do tempo da pessoa. Um valor alto pode pressionar quem precisa do dinheiro a aceitar itens opcionais.
- **Dado para pagar:** o mínimo. Preferir **vale-presente digital enviado ao contato que já existe** (sem dado novo). Evitar pedir CPF, conta bancária ou chave PIX que exponha CPF; se for PIX, aceitar chave aleatória ou e-mail. Se a forma de pagamento exigir recibo com CPF (questão fiscal, se o responsável for empresa): ⚖️ com o advogado(a) ou o contador, e o CPF fica na planilha de controle com o mesmo prazo.

**Achado:** **M-8 (Médio)**: independência do incentivo em relação aos itens opcionais não está escrita; dado de pagamento não definido. Responsável: usuário (U2), `pesquisador-design` (termo §8 e §9).

## 11. Recrutamento em comunidades

**Protocolo §5:** convite público, autorização dos moderadores e nunca abordar quem postou sobre TDAH. **Suficiente na essência.** Acrescentar:
- No convite: pedir que interessados **não comentem publicamente** ("tenho interesse!") e usem o **link ou contato privado**. Um comentário público num grupo de TDAH revela a condição. E o responsável **não responde** em público a quem comentou.
- Dizer no convite que é **só para 18+**.
- Não postar em grupos voltados a adolescentes, nem a pais de crianças com TDAH.
- Não copiar listas de membros nem usar a participação no grupo como dado.
- Guardar só o registro de **que** o moderador do grupo autorizou (nome do grupo e data), sem dados pessoais de membros.
- **Rede pessoal:** o dono não comenta com ninguém quem participou. Para conhecidos, saber que alguém participou já revela a autodeclaração.

**Achado:** **B-4 (Baixo)**. Responsável: `pesquisador-design` (protocolo §5; convite com o `ux-writer` no UW-1).

## 12. Modelos de IA

**A regra de `dados.md` §1, item 2 está correta para o Ollama** (local, só sobre notas anonimizadas e conferidas). **Mas o termo §5 promete mais do que acontece**, por dois motivos:

1. **A síntese é feita pelo `pesquisador-design`, que é um modelo de IA em nuvem** (Claude, da Anthropic, com processamento fora do Brasil). As notas que ele recebe (com P01 a P08) são **pseudonimizadas, ainda pessoais**, enquanto a planilha código ↔ pessoa existir (item 8). O termo diz que os dados "não são enviados a serviços de inteligência artificial" e a CA 4 da PO-018 só fala em "antes de anonimizado". Na prática, as notas vão a um serviço de IA em nuvem **antes** da anonimização completa.
2. **Transcrição local automática** também é modelo de IA (item 5).

**Correção (decisão do usuário, uma das três):**
- **(a) Transparência (recomendada):** o termo diz que **anotações sem nome, identificadas só por código e revisadas para tirar qualquer informação de saúde ou que identifique a pessoa**, podem ser analisadas com ajuda de ferramentas de IA, **inclusive serviços em nuvem fora do Brasil**, e que gravações, transcrições brutas, contato e o termo **nunca** vão a nenhuma IA. Isso entra na informação sobre transferência (item 6). ⚖️
- **(b) Esperar a anonimização completa:** só entregar as notas ao `pesquisador-design` depois de apagar a planilha, as gravações e as notas brutas. Atrasa a síntese em pelo menos 90 dias e impede atender pedidos de exclusão depois disso.
- **(c) Síntese sem IA:** o dono faz a síntese à mão. Mantém a promessa atual, mas contraria o processo do time.

E alinhar `dados.md` §1, item 2 e protocolo §10, item 5: dizer **explicitamente** que o `pesquisador-design` é IA em nuvem, e decidir se transcrição automática **local** é permitida (se for, dizer no termo "transcrição feita no próprio computador, sem envio a nenhum serviço").

**Achado:** **A-2 (Alto)**: promessa do termo incoerente com o fluxo real da síntese. Responsável: usuário (escolher a, b ou c), `pesquisador-design` (termo §5, dados.md §1, protocolo §10), advogado(a) confere o texto ⚖️. Também **M-6 (Médio)**: transcrição local automática indefinida.

## 13. CEP/Conep

**Leitura de privacidade (não jurídica):**
- A **Lei nº 14.874/2024** trata da pesquisa com seres humanos feita por instituições públicas ou privadas e diz, no art. 63, que se aplica às pesquisas "em todas as áreas do conhecimento, no que couber", remetendo as particularidades das ciências humanas e sociais a regulamento. A definição de "pesquisa com seres humanos" (art. 2º, XXXIV) é ampla e inclui o manejo de "dados, informações".
- A **Resolução CNS nº 510/2016** (ciências humanas e sociais) exclui do sistema CEP/Conep, entre outras, a **pesquisa de opinião pública com participantes não identificados** (art. 1º, parágrafo único, I). **A F2 não se encaixa**: os participantes são identificados (contato, voz, gravação).
- Na prática do mercado, testes de usabilidade de produto feitos por empresa, sem objetivo de produzir conhecimento científico generalizável nem de publicar, costumam não passar por comitê. **Não encontrei regra que diga isso expressamente** para o caso da F2, e a lei de 2024 aumentou a incerteza.
- **O que pesa a favor de precisar de comitê:** dado de saúde, público que pode ser vulnerável, chamar de "pesquisa" ou "estudo" em público e usar o resultado como argumento de venda ("pensado com pessoas com TDAH").
- **Independentemente da resposta, a LGPD vale por inteiro.** O comitê não substitui nada deste parecer.

**Recomendação:** levar ao advogado(a) como **pergunta bloqueante da 1ª sessão**. Enquanto isso, não chamar a F2 de "pesquisa científica" em lugar nenhum, nem publicar os resultados como estudo.

**Achado:** **M-9 (Médio)**: enquadramento ético incerto. Responsável: advogado(a) ⚖️.

## 14. Forma de aceite remoto e prova do consentimento

**Leitura.** A LGPD aceita o consentimento "por escrito ou por outro meio que demonstre a manifestação de vontade" (art. 8º, caput); se escrito, em cláusula destacada (§1º); **o ônus da prova é do responsável** (§2º); consentimento genérico é nulo (§4º).

| Forma | Privacidade | Prova |
|---|---|---|
| **PDF do termo assinado eletronicamente** (ex.: assinatura gov.br) e devolvido por e-mail | Boa, se o PDF for baixado para a pasta criptografada e **apagado da caixa de e-mail** | Forte |
| **Resposta por e-mail** com o texto do termo (versão e data) e os itens marcados escritos ("1: sim; 2: sim; 3: não…") | Boa, com o mesmo cuidado de apagar da caixa | Média |
| **Formulário on-line** com as caixas | Pior: as escolhas (inclusive a autodeclaração, no caminho B) ficam na ferramenta, que pode estar fora do Brasil | Média |
| Só verbal na chamada | Insuficiente sozinha se não houver gravação | Fraca |

**Requisitos mínimos, qualquer que seja a forma:** caixas **não pré-marcadas**; cada item marcado separadamente; **versão e data do termo** registradas; aceite **antes** da sessão (protocolo §5 já prevê 48 h); confirmação verbal no início (já prevista) anotada na folha mesmo sem gravação; guarda separada e criptografada (item 8). **Preferência de privacidade:** PDF assinado ou e-mail, guardado localmente. **A forma final é do advogado(a).** ⚖️

**Achado:** **B-5 (Baixo)**, decisão jurídica. Responsável: advogado(a) ⚖️, `pesquisador-design` (registrar no protocolo).

## 15. Riscos ao participante e menor de idade

**"Não há outros riscos esperados" (termo §9):** **não é adequada.** Há riscos reais, mesmo que pequenos, e o titular tem direito a saber (art. 9º). Substituir por uma lista curta e honesta, com a proteção de cada um:
- **vazamento** dos dados (inclusive da informação de que a pessoa se identifica com o TDAH) → guarda criptografada, poucas pessoas com acesso, descarte nos prazos;
- **ser reconhecido(a)** por conhecidos (rede pessoal, comunidade) → ninguém comenta quem participou; números divulgados sem datas exatas;
- **dados que passam por ferramentas de terceiros**, inclusive fora do Brasil → o que o item 6 definir;
- **desconforto** ao falar de dificuldades (já está no termo) → pular, pausar, parar.

**Menor de 18 (triagem §3):** o fluxo está **certo**: idade como primeira pergunta, encerramento antes de pedir contato, apagamento imediato, e regra para quando a idade aparece só na sessão. Dois cuidados práticos:
- Configurar o formulário para que "Menos de 18" **pule para o fim sem enviar** (ou, se a ferramenta registrar o envio, apagar a resposta no mesmo dia). Conferir isso ao montar o formulário.
- Se a idade aparecer **antes** da triagem (por mensagem ou e-mail direto), aplicar a mesma regra: responder com a mensagem de encerramento e apagar a conversa.
- A mensagem "Não guardamos suas respostas" só é verdadeira se a configuração acima funcionar.

**Achados:** **M-10 (Médio)**: frase de riscos. **B-6 (Baixo)**: configuração do formulário para menor de 18. Responsável: `pesquisador-design` (termo §9; triagem §3 e §6) e usuário (montar o formulário).

---

## 16. Outros achados (fora dos 15 itens)

- **A-5 (Alto): responsável, contato e encarregado indefinidos (U5, U6).** Sem o nome do responsável e um contato, nem a abertura da triagem nem o termo informam o que o art. 9º exige. Correção: usuário define (e-mail criado só para o estudo, com recursos de IA desligados). Bloqueia a triagem.
- **B-7 (Baixo): datas exatas na síntese.** O registro de participação traz "datas das sessões". Usar mês e ano. Responsável: `pesquisador-design` (protocolo §10).
- **Observação positiva:** a troca "dentista" → "banco" na T2a, a exclusão da medicação da amostra e as tarefas sem itens de saúde reduzem bem a chance de dado de saúde aparecer. Manter no F2-2.

## 17. Tabela de achados

| ID | Gravidade | Achado | Correção | Quem corrige |
|---|---|---|---|---|
| A-1 | **Alto** | Dado de saúde (pergunta 4) colhido antes de consentimento específico e destacado, em ferramenta indefinida | Caminho B (tirar da triagem, levar ao termo) ou A (aceite próprio antes da pergunta 4) | `pesquisador-design` (F2-1b); usuário escolhe o caminho |
| A-2 | **Alto** | Termo §5 promete "nada vai a serviços de IA", mas a síntese usa IA em nuvem sobre notas pseudonimizadas | Opção (a), (b) ou (c) do item 12; alinhar termo, dados.md e protocolo | Usuário decide; `pesquisador-design`; advogado(a) ⚖️ |
| A-3 | **Alto** | "Sem o seu rosto" sem requisito técnico; gravador de tela pega a câmera | Gravar só a área compartilhada ou câmera desligada; conferir no piloto | Usuário (ferramenta); `pesquisador-design` (F2-2, checklist) |
| A-4 | **Alto** | Ferramentas indefinidas; transferência internacional e IA das ferramentas não tratadas no termo | Escolher com a tabela do item 6; preencher termo §6 e abertura da triagem; base do art. 33 | Usuário; `pesquisador-design`; advogado(a) ⚖️ |
| A-5 | **Alto** | Responsável, contato e encarregado indefinidos | Definir nome, e-mail do estudo e encarregado | Usuário |
| M-1 | Médio | Item 1 do termo sem finalidades próprias, consequência de não marcar e revogação | Completar o item | `pesquisador-design` |
| M-2 | Médio | Uso público amarrado ao aceite obrigatório; lastro contaria quem não se declarou | Item separado e opcional; duas contagens na síntese | `pesquisador-design` |
| M-3 | Médio | Pergunta A1 convida a "mostrar" as notas | Só "descrever" (ou mostrar com gravação pausada) | `pesquisador-design` |
| M-4 | Médio | Planilha código ↔ pessoa pode sumir antes das gravações; prazos em branco | Apagar junto com as gravações; prazos do item 7 | `pesquisador-design`; usuário (datas) |
| M-5 | Médio | Gravação no computador de moderador terceiro, sem confidencialidade nem entrega | Termo de confidencialidade; entrega no mesmo dia; apagar cópias | `pesquisador-design`; usuário; advogado(a) (modelo) ⚖️ |
| M-6 | Médio | Transcrição automática local é modelo de IA, e a regra não a trata | Decidir manual × local offline e dizer no termo | Usuário; `pesquisador-design` |
| M-7 | Médio | Direitos incompletos; encarregado e prazo de resposta indefinidos; revogação × guarda do termo | Completar o art. 18; encarregado = responsável; 15 dias | `pesquisador-design`; advogado(a) ⚖️ |
| M-8 | Médio | Independência do incentivo em relação aos itens opcionais não escrita; dado de pagamento indefinido | Escrever; vale-presente ao contato existente | Usuário (U2); `pesquisador-design` |
| M-9 | Médio | Enquadramento CEP/Conep incerto (Lei 14.874/2024) | Pergunta ao advogado(a); não chamar de "pesquisa científica" | Advogado(a) ⚖️ |
| M-10 | Médio | "Não há outros riscos esperados" | Lista curta de riscos e proteções | `pesquisador-design` |
| B-1 | Baixo | Opções de gênero e risco de identificar "Outro" na síntese | Opções com o `ux-writer`; só "mulheres: n de N" | `ux-writer`; `pesquisador-design` |
| B-2 | Baixo | Termo não diz que a gravação pode ser interrompida; destino do trecho marcado | Escrever; não transcrever, cortar em 7 dias | `pesquisador-design` |
| B-3 | Baixo | Complementos de segurança (criptografia de disco, três conjuntos, sem backup em nuvem, incidente) | Acrescentar ao dados.md §4 e configurar | `pesquisador-design`; usuário |
| B-4 | Baixo | Convite: comentário público revela TDAH; 18+ | Pedir contato privado; dizer 18+; demais cuidados do item 11 | `pesquisador-design`; `ux-writer` |
| B-5 | Baixo | Forma de aceite remoto indefinida | Requisitos do item 14; forma final do advogado(a) | Advogado(a) ⚖️ |
| B-6 | Baixo | Formulário deve encerrar "Menos de 18" sem guardar | Configurar e conferir | Usuário; `pesquisador-design` (triagem §6) |
| B-7 | Baixo | Datas exatas das sessões na síntese | Mês e ano | `pesquisador-design` |

## 18. Listas finais

### 🚫 Bloqueia a triagem
1. **A-1:** decidir o caminho (B recomendado) e ajustar triagem e termo. No caminho A, o aceite próprio antes da pergunta 4 também deveria passar pelo advogado(a) antes de a triagem abrir, porque colhe dado sensível.
2. **A-5:** responsável, e-mail do estudo e encarregado definidos e escritos na abertura da triagem.
3. **A-4 (parte da triagem):** ferramenta de formulário escolhida pelos requisitos do item 6, com a abertura dizendo qual é e onde guarda; recursos de IA desligados.
4. **B-6:** formulário configurado para encerrar "Menos de 18" sem guardar, conferido.
5. **B-4:** convite com "18+" e pedido de contato privado.
6. Prazo de descarte dos não selecionados fixado (7 dias, teto de 30 dias) na abertura da triagem.

### 🚫 Bloqueia a 1ª sessão (além da lista acima)
1. **D-029:** termo revisado pelo(a) advogado(a), com as perguntas da lista seguinte respondidas.
2. **A-2:** decisão (a), (b) ou (c) sobre IA na síntese e texto do termo §5 alinhado.
3. **A-3:** gravação sem rosto garantida e conferida no piloto (abrir o arquivo).
4. **A-4:** ferramentas de chamada e gravação escolhidas pelos requisitos; gravação local; IA desligada (conferido no piloto); texto de transferência no termo §6.
5. **M-1, M-2, M-7, M-8, M-10:** itens do termo (item 1 completo, uso público separado, direitos e encarregado, incentivo independente, riscos).
6. **M-3:** pergunta A1 ajustada.
7. **M-4:** prazos preenchidos e planilha apagada junto com as gravações.
8. **M-5:** se o moderador não for o guardião, confidencialidade e entrega definidas.
9. **M-6:** regra de transcrição decidida.
10. **M-9:** resposta do advogado(a) sobre CEP/Conep.
11. **B-3:** pasta ou disco criptografado configurado antes da primeira gravação (incluindo o piloto).
12. **Piloto** feito com o fluxo de dados completo: aceite, gravação, guarda, um pedido de exclusão simulado e o descarte dos dados do piloto.

### ⚖️ Só para o advogado(a)
1. **CEP/Conep:** a F2 está sujeita à Lei nº 14.874/2024 e ao sistema CEP/Conep, ou fica fora? (M-9)
2. **Responsável:** pessoa física ou empresa; efeitos em encarregado e pequeno porte. Enquadramento como agente de pequeno porte e se o tratamento é de "alto risco" (Res. CD/ANPD nº 2/2022, arts. 3º e 4º). Conferir a definição de encarregado alterada pela Lei nº 15.352/2026. (M-7)
3. **Base legal** para contato e perfil (consentimento × legítimo interesse) e para guardar o termo depois da revogação. (item 1)
4. **Transferência internacional:** cláusulas-padrão (Res. CD/ANPD nº 19/2024) × consentimento específico (art. 33, VIII), conforme as ferramentas escolhidas. (A-4)
5. **Prazo de guarda do termo aceito** e do registro de revogação. (item 7)
6. **Forma válida do aceite remoto** e da assinatura. (B-5)
7. **Texto sobre IA na síntese** (se opção a). (A-2)
8. **Modelo de termo de confidencialidade** para moderador ou observador terceiro. (M-5)
9. **Incentivo:** exigências fiscais ou de recibo (com contador, se for empresa). (M-8)
10. **Texto final do termo** e, no caminho A, do aceite da triagem.

## 19. O que este parecer não cobre
- Escolha de ferramentas e do incentivo (usuário).
- Redação final do termo (`pesquisador-design` e `ux-writer`) e validade jurídica (advogado(a)).
- Teste técnico das ferramentas (o piloto confere os requisitos; não há pentest aplicável a esta etapa).

## 20. Fontes (acessadas em 2026-11-05)
- Lei nº 13.709/2018 (LGPD), texto compilado: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm [Primária]. Arts. 5º (II, VIII, XVIII), 7º, 8º, 9º, 11, 12, 13 §4º, 16, 18, 19, 33, 41, 48. A página registra alterações de 2025 e 2026 (MPV 1.317/2025 e Lei nº 15.352/2026) em arts. 5º e 55-A a 55-C.
- Resolução CD/ANPD nº 2/2022 (agentes de tratamento de pequeno porte), texto da publicação original: https://www.gov.br/palmares/pt-br/midias/arquivos-menu-acesso-a-informacao/legislacao/resolucao-cd-anpd-n2-2022.pdf [Primária, cópia em site oficial; conferir alterações posteriores]. Arts. 2º, I; 3º, I; 4º; 11; 14.
- Resolução CD/ANPD nº 19/2024 (transferência internacional): [Mattos Filho](https://www.mattosfilho.com.br/unico/regulamentacao-transferencia-internacional-dados/) e [Lefosse](https://lefosse.com/noticias/alerta/transferencia-internacional-de-dados-prazo-para-adocao-das-clausulas-padrao-da-anpd-se-encerra-em-23-de-agosto/) [Secundárias].
- Regulamento de direitos dos titulares ainda em elaboração (agenda regulatória 2025–2026): [Migalhas](https://www.migalhas.com.br/coluna/migalhas-de-protecao-de-dados/423103/destaques-da-agenda-regulatoria-2025-2026-da-anpd) e [Parecer PGF/ANPD 56/2025](https://www.gov.br/agu/pt-br/composicao/procuradoria-geral-federal-1/subprocuradoria-federal-de-consultoria-juridica/parecer-no-00056-2025-gab-pfe-anpd-pgf-agu.pdf) [Secundária / Primária]. Não localizei resolução publicada com os prazos finais.
- Lei nº 14.874/2024 (pesquisa com seres humanos), norma atualizada: https://www2.camara.leg.br/legin/fed/lei/2024/lei-14874-28-maio-2024-795693-normaatualizada-pl.html [Primária]. Arts. 1º, 2º (XXXII, XXXIV), 63.
- Resolução CNS nº 510/2016, art. 1º, parágrafo único, I, e Ofício Circular Conep nº 17/2022: https://www.ufrgs.br/cep/wp-content/uploads/2022/07/Oficio_Circular_0027884544.html [cópia institucional; conferir no portal do CNS].
- Parecer anterior: [PO-001](PO-001-parecer-posicionamento-tdah.md) §4 (conclusão 4) e §7 (item 5).

## 21. Registro
| Data | Etapa | Agente | Resultado |
|---|---|---|---|
| 2026-11-05 | SP-1: parecer sobre termo, triagem e dados da F2 | `seguranca-privacidade` | 0 Crítico, 5 Alto, 10 Médio, 7 Baixo. Segue para o F2-1b (`pesquisador-design`) |
