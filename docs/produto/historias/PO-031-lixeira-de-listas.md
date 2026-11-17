# PO-031 – Lixeira de listas

- **Fase:** 1 (MVP 1.0) · **Prioridade:** Must · **Esforço:** G · **Status:** pronto para análise (2026-11-16; L-1 a L-3 decididas pelo usuário: D-040 a D-042)
- **Origem:** escolha do usuário em 2026-11-16 na pergunta P-12 (D-039): "Lixeira de listas: listas apagadas ficam recuperáveis por mais tempo numa área própria". O usuário não detalhou a lixeira além disso; depois ele decidiu prazo, apagar de vez e acesso (D-040 a D-042); os demais detalhes são do PO (D-PO-06).
- **Regras:** D-003 (modo foco), D-004 + D-020 + D-021 (sem confirmação; ação destrutiva tem desfazer), D-015 (dados só no aparelho), D-040 a D-042, D-PO-04 e D-PO-06.
- **Depende de:** [PO-029](PO-029-apagar-lista.md) (é ela que manda listas para cá). As duas são aceitas juntas.

## História
Como **pessoa que apaga por impulso ou se arrepende dias depois**, quero **recuperar uma lista apagada mesmo depois que o aviso sumiu**, para **não perder o que escrevi por um toque errado ou uma decisão apressada**.

## Problema que resolve
O aviso "Desfazer" dura segundos. Uma lista pode ter muito conteúdo, e o arrependimento pode vir depois que o aviso sumiu ("nada se perde", visão).

## Respostas de produto
- **O que fica na lixeira:** listas apagadas pela PO-029, com todos os itens, estados, ordem e estado da seção "Concluídos". Itens apagados um a um **não** vão para a lixeira (continuam só com o aviso, PO-007).
- **De onde se abre (D-042):** do **Início**, por um acesso discreto que só aparece quando há listas na lixeira. Nunca de dentro de uma lista (D-003).
- **O que a lixeira mostra (D-PO-06):** nome, cor, ícone e quantidade de itens de cada lista, e quando ela será apagada de vez. **Não** dá para abrir a lista nem ver os itens na lixeira; para ver, é preciso restaurar.
- **Restaurar:** devolve a lista ao Início, na posição original, com tudo o que tinha. Sem confirmação.
- **Prazo (D-040): 30 dias.** depois do prazo, contado a partir do momento em que a lista foi apagada, ela é apagada de vez, automaticamente, sem aviso.
- **Apagar de vez à mão (D-041):** por lista e "Esvaziar lixeira"; sem confirmação; com aviso "Desfazer" (D-020: toda ação destrutiva tem desfazer). Quando esse aviso some, os dados saem do app.
- **Cor e ícone:** lista na lixeira não conta como "em uso"; restaurada, volta a contar (D-PO-06).
- **Privacidade:** a lixeira guarda dados que a pessoa pediu para apagar. Os dados continuam só no aparelho (D-015), mas o prazo e o "apagar de vez" precisam constar da política de privacidade (PO-015) e passar pela revisão do `seguranca-privacidade`.

## Critérios de aceite
1. Com pelo menos uma lista na lixeira, o Início mostra um acesso visível à lixeira (≥ 44px, rotulado para o leitor de tela); sem nenhuma lista na lixeira, o acesso não aparece. O acesso também aparece junto com o aviso de lista apagada (PO-029); tocar nele encerra o aviso e a lista já está na lixeira (D-PO-07). De dentro de uma lista não há acesso à lixeira.
2. A lixeira mostra cada lista apagada com nome, cor, ícone, quantidade de itens e o prazo até ser apagada de vez; não abre a lista nem mostra os itens.
3. "Restaurar" devolve a lista ao Início, na posição original, com nome, cor, ícone, itens (texto, estado e ordem) e o estado da seção "Concluídos"; ela sai da lixeira. Sem confirmação.
4. Uma lista que ficou na lixeira por 30 dias (D-040) é apagada de vez na próxima vez que o app abrir (ou antes); depois disso não aparece em nenhum lugar do app.
5. "Apagar de vez" numa lista e "Esvaziar lixeira" acontecem sem confirmação e mostram o aviso com "Desfazer", com as regras da PO-007; "Desfazer" devolve tudo para a lixeira como estava. Na lixeira, avisos seguidos de "Apagar de vez" e "Esvaziar" se acumulam e um "Desfazer" devolve todos (plano MVP-2 §9.2 ponto 2); "Restaurar" não entra no acúmulo. Quando o aviso some ou a pessoa sai da lixeira, os dados não aparecem mais no app, nem depois de reabrir.
6. Fechar o app à força no meio de qualquer ação da lixeira e reabrir nunca mostra estado parcial (lista sem parte dos itens, lista ao mesmo tempo no Início e na lixeira).
7. A lixeira vazia tem um texto próprio, neutro (ou não pode ser aberta, conforme a UX).
8. Sair da lixeira (botão da tela ou voltar do Android) leva ao Início.
9. Todas as ações têm rótulo para o leitor de tela (botões e `accessibilityActions`) e o resultado é anunciado.
10. Textos neutros, sem culpa (texto do `ux-writer`).
11. Listas apagadas de vez (à mão ou pelo prazo) não são recuperáveis do arquivo do banco no aparelho (exclusão física, por exemplo `secure_delete`); conferido pelo `seguranca-privacidade` e pelo `pentest-banco-dados` antes do lançamento. Sem isso, os textos não podem dizer "de vez" (UX-E I7).

## Fora de escopo
- Lixeira para itens soltos.
- Ver ou editar os itens de uma lista na lixeira.
- Lixeira na nuvem ou backup (D-015, PO-026).
- Aviso antes de a lista ser apagada pelo prazo.

## Encaminhamento
1. `lider-design`: no plano "MVP-2" (com PO-028 e PO-029). Análise de UX obrigatória (acesso no Início, tela nova, convivência com o aviso, prazo visível); textos novos; componente novo (tela de lixeira) para o `design-ops`; protótipo pelo `designer-ui`. Plano: [PO-028-031](../../design/planos/PO-028-031-mvp2-editar-apagar-lixeira.md).
2. `tech-lead`: plano técnico (exclusão lógica com data, purga pelo prazo, desfazer do "apagar de vez", exclusão física no SQLite, por exemplo `secure_delete`).
3. `dev-banco-dados`: esquema e migração (data de exclusão), consultas, purga e restauração atômica.
4. `dev-react-native` → 5. `tech-lead` (revisão) → 6. `qa-mobile` (inclui prazo simulado, fechar o app no meio, TalkBack) → 7. `product-owner` (aceite, junto com a PO-029).

Antes do lançamento: `seguranca-privacidade` (retenção na lixeira e exclusão definitiva) e `pentest-banco-dados` (dados apagados não recuperáveis no arquivo).

## Documentos gerados
- Plano de design: [PO-028-031](../../design/planos/PO-028-031-mvp2-editar-apagar-lixeira.md)
- Análise de UX: [UX-E](../../ux/PO-031-lixeira-de-listas.md); benchmark: [B-1](../../research/PO-031-benchmark-lixeira.md)

## Resultado do aceite
- (pendente)
