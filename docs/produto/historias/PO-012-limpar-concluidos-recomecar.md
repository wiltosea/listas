# PO-012 – Limpar concluídos e recomeçar lista

- **Fase:** 1 (MVP 1.0) · **Prioridade:** Should · **Esforço:** M · **Status:** pronto para análise (2026-11-05)
- **Regras:** D-004 + D-020 + D-021 ("Regras vigentes revisadas" em [decisoes.md](../decisoes.md)); D-003 (modo foco).
- **Depende de:** PO-007 (aviso com desfazer), PO-010 (seção Concluídos).
- **Plano de design:** [PO-007-012](../../design/planos/PO-007-012-mvp-regras-revisadas.md) (UX-A).

## História
Como **pessoa com listas recorrentes (mercado, mala de viagem)**, quero **limpar os concluídos ou desmarcar tudo de uma vez**, para **recomeçar sem culpa e sem mexer item por item**.

## Problema que resolve
Listas acumuladas viram cobrança e levam ao ciclo culpa → evitação (pesquisa PO-001 §4.2). Hoje só dá para apagar ou desmarcar um item por vez.

## Respostas de produto (o que exatamente cada ação faz)
- **"Limpar concluídos":** **apaga** todos os itens concluídos **da lista aberta**. Os pendentes não mudam. Tem desfazer (D-021), que devolve todos os itens apagados, com o mesmo texto, concluídos e na mesma ordem.
- **"Recomeçar lista"** (nome interno; na tela, o botão se chama **"Desmarcar todos"**, decisão do `lider-design` em 2026-11-05): **desmarca** todos os itens concluídos da lista aberta, que voltam a ser pendentes. **Nada é apagado** e os itens que já estavam pendentes não mudam. A posição para onde cada item volta segue a mesma regra de desmarcar um item (UX-A, PO-010). Tem desfazer, que devolve exatamente o estado anterior (os mesmos itens concluídos, na mesma ordem).
- **Com zero concluídos:** as duas ações **não ficam disponíveis** para acionar (não fazem nada, não mostram aviso). Se aparecem desabilitadas ou escondidas é decisão da UX-A. Isso vale também para lista vazia.
- **Escopo:** só a lista aberta. Não existe ação que afete outras listas (D-003).

## Critérios de aceite
1. As duas ações ficam dentro da lista aberta, sem menu, gesto ou atalho que leve a outra lista (D-003); o lugar é o definido na UX-A.
2. "Limpar concluídos" apaga todos os concluídos da lista aberta e nenhum pendente; a seção "Concluídos" deixa de existir; a contagem no Início (PO-009) não muda, porque só conta pendentes.
3. O botão "Desmarcar todos" (funcionalidade "Recomeçar lista") deixa todos os itens da lista aberta como pendentes, sem apagar nenhum; a quantidade total de itens é a mesma de antes.
4. Depois de cada ação aparece o aviso com "Desfazer" da PO-007 (mesmas regras de tempo, acessibilidade e saída da lista). "Desfazer" devolve exatamente o estado anterior da lista (itens, textos, estados e ordem).
5. Nenhuma das duas ações pede confirmação (D-004/D-020).
6. Com zero itens concluídos, nenhuma das duas pode ser acionada.
7. A ação e o desfazer são gravados na hora; fechar o app à força logo depois e reabrir mostra o estado mais recente, nunca um estado parcial (metade dos itens apagados ou desmarcados).
8. Os rótulos usam linguagem neutra, sem culpa (texto do `ux-writer`, visão §9).
9. As duas ações existem para o leitor de tela (botão rotulado ou `accessibilityAction`, conforme a UX-A) e o resultado é anunciado.

## Fora de escopo
- Apagar todos os itens da lista (pendentes inclusive) e apagar a lista (PO-029).
- Recomeçar automaticamente (agendado, diário, semanal).
- Modelos de lista ou duplicar lista.
- Ações em lote sobre itens escolhidos (seleção múltipla).

## Encaminhamento
1. `lider-design`: plano PO-007-012 (UX-A decide onde ficam e o estado sem concluídos; textos; componente das ações em lote; protótipo; revisão).
2. `tech-lead` → `dev-banco-dados` (operação em lote atômica e o desfazer) → `dev-react-native` → `tech-lead` (revisão) → `qa-mobile` (inclui fechar o app no meio) → `product-owner` (aceite).

## Documentos gerados
- (a preencher)

## Resultado do aceite
- (pendente)
