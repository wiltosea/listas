# PO-009 – Pendentes de cada lista no Início

- **Fase:** 1 (MVP 1.0) · **Prioridade:** Should · **Esforço:** P · **Status:** pronto para análise (2026-11-05)
- **Regras:** D-024 ([decisoes.md](../decisoes.md)).
- **Depende de:** PO-003.
- **Plano de design:** [PO-007-012](../../design/planos/PO-007-012-mvp-regras-revisadas.md) (UX-B, junto com PO-011).

## História
Como **pessoa que esquece o que deixou fora da vista**, quero **ver quanto falta em cada lista sem entrar nela**, para **lembrar das outras listas sem quebrar o modo foco**.

## Problema que resolve
Hoje o cartão mostra "X de Y concluídos" e uma barra: é preciso fazer conta de cabeça para saber o que falta, e numa lista acumulada o número pode soar como cobrança (parecer de UX §4; D-024).

## Respostas de produto (fechadas nesta história)
- **A contagem inclui só os pendentes.** Não mostra "X de Y", total de itens, porcentagem nem concluídos.
- **Três estados distintos no cartão:** lista com pendentes (número), lista sem nenhum item, lista com itens e todos concluídos. Os dois últimos têm textos diferentes entre si, sem cobrança e sem comemoração exagerada (texto do `ux-writer`).
- **Barra de progresso:** fica, muda ou sai conforme a UX-B. Restrição de produto: não pode reintroduzir "X de Y" nem porcentagem em texto.

## Critérios de aceite
1. Cada cartão do Início mostra o número de itens **pendentes** daquela lista, com singular e plural corretos ("1 …", "2 …").
2. Nenhum cartão mostra "X de Y", total de itens nem porcentagem.
3. Uma lista sem itens e uma lista com todos os itens concluídos mostram textos diferentes, ambos do documento de textos do `ux-writer`.
4. Nenhum elemento do cartão usa vermelho, "atrasado", "faltam só…" ou outra linguagem de cobrança (visão §9).
5. Ao sair de uma lista, o cartão dela no Início já mostra a contagem atualizada (inclusive depois de desfazer, limpar concluídos ou recomeçar).
6. O leitor de tela lê, em cada cartão, o nome da lista e a contagem de pendentes (rótulo definido na UX-B e no texto).
7. Nome longo (até 40 caracteres, D-033) e contagem não se sobrepõem nem cortam o número (casos da UX-B: nome longo, muitas listas).

## Fora de escopo
- Mostrar quais itens faltam (prévia dos itens) no Início.
- Ordenar listas por pendentes, destacar a lista "mais atrasada", selos ou notificações.
- Contagem no ícone do app (badge).

## Encaminhamento
1. `lider-design`: plano PO-007-012 (UX-B, textos, componente do cartão, protótipo, revisão). A T6 da F2 valida, se mantida.
2. `tech-lead` → `dev-banco-dados` (consulta da contagem de pendentes por lista) → `dev-react-native` → `tech-lead` (revisão) → `qa-mobile` → `product-owner` (aceite).

## Documentos gerados
- (a preencher)

## Resultado do aceite
- (pendente)
