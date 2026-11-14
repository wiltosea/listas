# PO-007 – Desfazer depois de apagar

- **Fase:** 1 (MVP 1.0) · **Prioridade:** Must · **Esforço:** M · **Status:** pronto para análise (2026-11-05)
- **Regras:** D-004 + D-020 + D-021 ("Regras vigentes revisadas" em [decisoes.md](../decisoes.md)); decisão do PO D-PO-03.
- **Depende de:** PO-003 (núcleo). **É base de:** PO-008 (Apagar a partir da edição), PO-012 (desfazer em lote).
- **Plano de design:** [PO-007-012](../../design/planos/PO-007-012-mvp-regras-revisadas.md) (análise UX-A, junto com PO-008, PO-010 e PO-012).

## História
Como **pessoa que apaga por impulso ou sem querer**, quero **desfazer a exclusão logo depois**, para **não perder o que escrevi**.

## Problema que resolve
Hoje um deslize apaga o item sem volta. É a única forma de perder dados no app (pesquisa PO-001 §4.2.4; parecer de UX §1 e §5.1) e contraria o princípio "nada se perde" da visão.

## Respostas de produto (fechadas nesta história)
- **Itens concluídos podem ser apagados?** **Sim**, pelos mesmos caminhos dos pendentes (PO-008), e a exclusão de um item concluído também tem desfazer (D-PO-03).
- **O que o desfazer devolve:** o item com o mesmo texto, o mesmo estado (pendente ou concluído) e na mesma posição em que estava na sua seção.
- **Ações cobertas por esta história:** apagar **um item** (por deslize, pela edição ou pela `accessibilityAction`). O desfazer em lote é da PO-012. Concluir e editar **não** têm desfazer (D-021).

## Critérios de aceite
1. Depois de apagar um item (por qualquer caminho), aparece um aviso com a ação "Desfazer" que **não bloqueia a tela**: é possível continuar adicionando, marcando e editando itens com o aviso visível.
2. O aviso fica visível por, no mínimo, o tempo definido pelo `analista-ux` na UX-A, e o tempo está escrito na análise (valor em segundos e regra com leitor de tela ativo).
3. Tocar em "Desfazer" devolve o item com o mesmo texto, o mesmo estado e na mesma posição dentro da sua seção (Pendentes ou Concluídos). O aviso some.
4. A exclusão é gravada no aparelho na hora; o desfazer também é gravado na hora. Fechar o app à força logo depois de qualquer um dos dois e reabrir mostra o estado mais recente.
5. Se a pessoa sair da lista ("Sair da lista" ou botão voltar do Android) ou fechar o app com o aviso aberto, a exclusão vale e o aviso não aparece em nenhuma outra tela. Ao reabrir a lista, o item não está lá e não há aviso.
6. Nunca aparece diálogo de confirmação ao apagar.
7. O aviso e a ação "Desfazer" são anunciados pelo leitor de tela (TalkBack e VoiceOver) e "Desfazer" pode ser alcançado e acionado por ele.
8. O comportamento com vários apagamentos seguidos (o aviso substitui ou acumula, e o que "Desfazer" devolve) segue a regra da UX-A e é igual em toda a lista.
9. Funciona da mesma forma no Android e no iOS. Não existe "agitar para desfazer".
10. Apagar o item que está em edição (pela ação "Apagar" da PO-008) tem o mesmo desfazer, e o desfazer devolve o texto salvo antes da edição.

## Fora de escopo
- Desfazer de concluir, desmarcar ou editar (D-021).
- Lixeira ou histórico de itens apagados; desfazer depois de sair da lista.
- Desfazer de apagar **lista** (não existe apagar lista no MVP; ver PO-029, pergunta ao usuário P-07).
- Desfazer em lote (PO-012).

## Encaminhamento
1. `lider-design`: segue o plano PO-007-012 (UX-A, textos, componente do aviso, protótipo, revisão).
2. `tech-lead`: plano técnico (onde fica o estado do aviso; gravação imediata da exclusão e do desfazer).
3. `dev-banco-dados`: apagar e reinserir o item preservando a posição. `dev-react-native`: aviso, acessibilidade, Android e iOS.
4. `tech-lead` (revisão) → `qa-mobile` (inclui: fechar o app à força com o aviso aberto) → `product-owner` (aceite).

## Documentos gerados
- (a preencher: UX-A, textos, componentes, plano técnico, testes)

## Resultado do aceite
- (pendente)
