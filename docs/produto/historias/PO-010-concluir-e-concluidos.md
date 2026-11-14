# PO-010 – Retorno ao concluir e seção "Concluídos" recolhível

- **Fase:** 1 (MVP 1.0) · **Prioridade:** Should · **Esforço:** P · **Status:** pronto para análise (2026-11-05)
- **Regras:** D-007 + D-025 ("Regras vigentes revisadas" em [decisoes.md](../decisoes.md)).
- **Depende de:** PO-003.
- **Plano de design:** [PO-007-012](../../design/planos/PO-007-012-mvp-regras-revisadas.md) (UX-A).

## História
Como **pessoa que precisa de retorno imediato**, quero **perceber que concluí e poder esconder os concluídos**, para **ter sensação de progresso sem poluir a tela**.

## Problema que resolve
Hoje o item some da lista de pendentes no instante do toque, sem retorno (recompensa adiada, pesquisa PO-001 B1), e em listas longas os concluídos ocupam espaço.

## Respostas de produto (fechadas nesta história)
- **Estado inicial da seção:** aberta. Motivo: quem acabou de concluir o primeiro item precisa ver para onde ele foi (T5 da F2).
- **"Lembrar o estado por lista":** o estado aberto/recolhido de cada lista fica gravado no aparelho e vale depois de sair da lista e de fechar o app.
- **A contagem do título** é o número de itens concluídos daquela lista.
- **Desmarcar** um item concluído o devolve aos pendentes; a posição para onde volta é decisão da UX-A, e é a mesma regra usada por "Recomeçar lista" (PO-012).

## Critérios de aceite
1. Ao tocar no círculo de um item pendente, a marcação de concluído aparece **antes** de o item mudar de seção; o tempo da transição está escrito na UX-A.
2. Com "remover animações" (Android) ou "Reduzir movimento" (iOS) ligado, o item muda de seção sem animação de movimento, e a marcação continua perceptível.
3. O leitor de tela anuncia que o item foi concluído (e desmarcado, no caminho inverso).
4. A seção "Concluídos" mostra a quantidade de itens no título e só existe quando há ao menos um item concluído.
5. A seção pode ser recolhida e aberta com um toque num alvo de no mínimo 44px; recolhida, os itens dela não aparecem e não são lidos pelo leitor de tela, mas a contagem continua visível.
6. O estado aberto/recolhido é lembrado por lista: recolher em "Mercado" não recolhe em "Trabalho"; o estado continua igual depois de sair da lista e de fechar e reabrir o app.
7. Concluir um item com a seção recolhida atualiza a contagem do título, e a pessoa recebe o retorno do critério 1.
8. O texto dos itens concluídos tem contraste com folga acima do AA (valor medido registrado pelo `design-ops`), sem depender só do riscado ou da cor.
9. Concluir e desmarcar são gravados na hora e não têm desfazer (D-021): tocar de novo desfaz.

## Fora de escopo
- Som, vibração, confete, pontos ou qualquer recompensa gamificada (visão §9).
- Apagar concluídos automaticamente.
- Data/hora em que o item foi concluído; histórico.

## Encaminhamento
1. `lider-design`: plano PO-007-012 (UX-A, textos do anúncio e do título, componente do cabeçalho recolhível e token de contraste, protótipo, revisão). A T5 da F2 valida.
2. `tech-lead` → `dev-banco-dados` (gravar estado recolhido por lista) → `dev-react-native` → `tech-lead` (revisão) → `qa-mobile` (inclui "reduzir movimento" e leitor de tela) → `product-owner` (aceite).

## Documentos gerados
- (a preencher)

## Resultado do aceite
- (pendente)
