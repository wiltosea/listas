# PO-028 – Editar a lista: nome, cor e ícone

- **Fase:** 1 (MVP 1.0) · **Prioridade:** Must · **Esforço:** M · **Status:** pronto para análise (2026-11-16)
- **Origem:** pedido do usuário em 2026-11-16 ("eu preciso de uma opção de renomear ou apagar uma lista"), D-035; lacuna já apontada pelo `lider-design` em 2026-11-05 (plano PO-007-012 §6).
- **Regras:** D-003 (modo foco), D-004 (salva na hora, sem "salvar"), D-008 + D-026 (nome, cor e ícone; cor e ícone sempre grátis), D-033 (nome com até 40 caracteres, contador a partir de 30), D-010 (toque ≥ 44px), D-PO-04 (cor e ícone "em uso").
- **Depende de:** PO-003 (núcleo, já implementado em `mobile/`). Anda junto com a [PO-029](PO-029-apagar-lista.md) (o acesso às duas ações deve ser o mesmo).
- **Decisões do usuário (2026-11-16):** D-036 (de dentro da lista, por botão visível no cabeçalho que abre "Editar lista") e D-038 (nome, cor e ícone, no formulário da criação, já preenchido).

## História
Como **pessoa que errou o nome de uma lista ou quer reorganizar as listas**, quero **mudar o nome, a cor e o ícone de uma lista que já existe**, para **não ter de criar outra lista e copiar os itens à mão**.

## Problema que resolve
Hoje o nome, a cor e o ícone ficam fixos depois da criação. Um erro de digitação fica para sempre, e quem aceitou a cor e o ícone pré-selecionados (D-026) não consegue trocar depois. A única saída hoje é criar outra lista e redigitar os itens, o que é exatamente o tipo de atrito que leva ao abandono.

## Respostas de produto
- **O que se edita (D-038):** nome, cor e ícone, no mesmo formulário da criação, já preenchido. Mesmas 5 cores e 10 ícones da criação; nenhuma opção paga.
- **Onde (D-036):** **de dentro da lista**, por um botão visível no cabeçalho que abre "Editar lista". "Apagar lista" (PO-029) fica nessa mesma tela, separado e em vermelho. O desenho exato do botão e da tela é da análise de UX. Em qualquer opção, editar uma lista **nunca** dá acesso a outra lista (D-003).
- **Salvar:** não existe botão "salvar" (D-004). Cada mudança vale na hora; ao sair da edição, a pessoa volta para a **mesma lista**.
- **Nome vazio:** se a pessoa apagar todo o nome e sair da edição, o nome anterior é mantido (mesma regra da edição de item, D-020).
- **Sem desfazer:** editar não é ação destrutiva; o próprio formulário desfaz (D-021: editar não precisa de desfazer).
- **Efeito no "em uso" (D-PO-04):** a cor e o ícone novos passam a contar como "em uso" e os antigos ficam livres; a pré-seleção da próxima lista criada já reflete isso.

## Critérios de aceite
1. No cabeçalho de cada lista há um botão **visível** (não só gesto), com área de toque ≥ 44px e também como `accessibilityAction`, que abre "Editar lista". Não há como editar uma lista a partir do Início.
2. O formulário mostra o nome, a cor e o ícone **atuais** já preenchidos e selecionados.
3. As opções são as mesmas 5 cores e 10 ícones da criação, todas disponíveis sem custo.
4. O nome aceita no máximo 40 caracteres e mostra o contador a partir de 30 (D-033), igual à criação.
5. Não há botão "salvar": a mudança vale sem passo extra. Fechar o app à força logo depois de trocar nome, cor ou ícone e reabrir mostra o valor novo.
6. Se o nome ficar vazio (ou só com espaços) ao sair da edição, o nome anterior é mantido, sem mensagem de erro bloqueante.
7. Ao sair da edição (pelo botão da tela ou pelo voltar do Android), a pessoa volta para **a mesma lista**, nunca para outra lista; o botão voltar do Android tem comportamento definido e testado.
8. Depois da edição, o novo nome, a nova cor e o novo ícone aparecem no cabeçalho da lista e no cartão do Início; os itens, os estados e a ordem não mudam.
9. A próxima "Nova lista" pré-seleciona cor e ícone considerando os valores novos (D-PO-04).
10. Para o leitor de tela: a ação de editar tem rótulo claro; o formulário anuncia o nome do campo, a cor e o ícone selecionados; a mudança é anunciada.
11. Nenhum diálogo de confirmação aparece em nenhum ponto.

## Fora de escopo
- Reordenar listas no Início.
- Duplicar lista, modelos de lista.
- Cores ou ícones extras (só na fase 3, PO-022, e nunca no lugar dos grátis).
- Editar a partir do Início (D-036).

## Encaminhamento
1. `lider-design`: plano de design "MVP-2" com PO-028, PO-029 e PO-031 juntas (mesmo acesso para editar e apagar). Ele decide quais agentes de design agem; a análise de UX é obrigatória. Pesquisa nova não parece necessária (padrão comum de mercado), mas a decisão é dele.
2. `tech-lead`: plano técnico curto (reaproveitar o formulário de `NewList`, nova tela no `App.tsx` sem quebrar o modo foco).
3. `dev-banco-dados`: atualização de nome, cor e ícone da lista na camada de dados.
4. `dev-react-native`: tela e acesso.
5. `tech-lead`: revisão de código. 6. `qa-mobile`: testes, inclusive voltar do Android e TalkBack em aparelho. 7. `product-owner`: aceite.

Não se aplicam: `pesquisador-design` (salvo se o `lider-design` pedir), pentests e `release-mobile` (entram só antes do lançamento, como todo o MVP).

## Documentos gerados
- Plano de design: [PO-028-031](../../design/planos/PO-028-031-mvp2-editar-apagar-lixeira.md)
- Análise de UX: [UX-D](../../ux/PO-028-029-editar-apagar-lista.md)

## Resultado do aceite
- (pendente)
