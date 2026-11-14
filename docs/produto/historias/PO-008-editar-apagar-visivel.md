# PO-008 – Caminho visível para editar e apagar + dica no primeiro uso

- **Fase:** 1 (MVP 1.0) · **Prioridade:** Must · **Esforço:** M · **Status:** pronto para análise (2026-11-05)
- **Regras:** D-006 revista por D-020 ("Regras vigentes revisadas" em [decisoes.md](../decisoes.md)); decisão do PO D-PO-03.
- **Depende de:** PO-003, PO-007 (desfazer).
- **Plano de design:** [PO-007-012](../../design/planos/PO-007-012-mvp-regras-revisadas.md) (UX-A).

## História
Como **pessoa que não descobre gestos escondidos**, quero **editar e apagar um item por um caminho que eu veja**, para **não depender de adivinhar o deslize**.

## Problema que resolve
Hoje editar e apagar só existem por deslize, um gesto escondido (pesquisa PO-001 §4.2.4: D-006 contrariada no formato atual). O texto fixo do rodapé ocupa espaço para sempre e não resolve a descoberta.

## Respostas de produto (fechadas nesta história)
- **Itens concluídos podem ser editados e apagados?** **Sim, os dois**, pelos mesmos caminhos dos pendentes (tocar no texto, deslize e `accessibilityActions`). Editar um item concluído **não** muda o estado dele (continua concluído e na seção Concluídos). Motivo: em listas recorrentes (mercado), corrigir o texto de um item já feito evita ter de desmarcar, corrigir e marcar de novo; o protótipo já permite (D-PO-03).
- **Dica de primeiro uso:** aparece **uma vez por instalação** (não uma por lista), na primeira vez em que existir um item na lista aberta. Dispensada, não volta nunca mais, nem em outra lista. A dispensa fica gravada no aparelho.
- **Botão voltar do Android durante a edição:** a decisão é da UX-A. **Recomendação do PO:** salvar (como "tocar fora"), porque tudo no app é salvo na hora e nenhum caminho deve descartar o que a pessoa digitou. Texto vazio continua mantendo o original.

## Critérios de aceite
1. Tocar no texto de um item (pendente ou concluído) abre a edição no próprio lugar, com o texto atual e o teclado aberto.
2. Durante a edição, "Apagar" está visível e acionável sem gesto; ao acionar, o item é apagado com o desfazer da PO-007.
3. Enter ou tocar fora salva; texto vazio (ou só espaços) mantém o texto original. A alteração é gravada na hora.
4. O botão voltar do Android durante a edição tem o comportamento escrito na UX-A, e esse comportamento é o mesmo em qualquer item; nunca sai da lista sem antes salvar ou cancelar a edição conforme a regra.
5. Os deslizes continuam funcionando como atalho: direita revela "Editar", esquerda revela "Apagar". Tocar em qualquer item fecha um item aberto pelo deslize (a convivência com "tocar no texto edita" segue a UX-A).
6. Tocar no círculo de concluir nunca abre a edição, e tocar no texto nunca conclui o item (alvos separados, cada um com no mínimo 44px).
7. Editar um item concluído mantém o item concluído e na seção Concluídos.
8. As ações "Editar" e "Apagar" existem como `accessibilityActions` em todos os itens, pendentes e concluídos.
9. Não existe botão X na linha do item.
10. A dica de primeiro uso aparece perto do primeiro item na primeira vez em que existir um item, pode ser dispensada, não volta depois de dispensada (nem ao reabrir o app nem em outra lista) e é lida pelo leitor de tela.
11. O texto fixo "Deslize um item para a direita para editar, para a esquerda para apagar." não existe mais no rodapé.

## Fora de escopo
- Editar ou apagar vários itens de uma vez (só as ações em lote da PO-012).
- Reordenar itens, mover item para outra lista (contraria D-003).
- Botão para reabrir a dica (pode ser avaliado depois da F2, T3).
- Editar o nome, a cor ou o ícone da **lista** (PO-028).

## Encaminhamento
1. `lider-design`: plano PO-007-012 (UX-A decide o primeiro toque, os alvos, o voltar do Android e a dica; textos; componentes; protótipo; revisão). A T3 da F2 valida.
2. `tech-lead` → `dev-react-native` (edição no lugar, alvos, `accessibilityActions`, gravação da dica dispensada; `dev-banco-dados` só para guardar a preferência da dica) → `tech-lead` (revisão) → `qa-mobile` → `product-owner` (aceite).

## Documentos gerados
- (a preencher)

## Resultado do aceite
- (pendente)
