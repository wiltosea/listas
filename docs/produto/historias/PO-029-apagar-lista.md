# PO-029 – Apagar uma lista (vai para a lixeira), com desfazer

- **Fase:** 1 (MVP 1.0) · **Prioridade:** Must · **Esforço:** M · **Status:** pronto para análise (revista em 2026-11-16, depois das respostas do usuário)
- **Origem:** pedido do usuário em 2026-11-16 ("eu preciso de uma opção de renomear ou apagar uma lista"), D-035; lacuna já apontada pelo `lider-design` em 2026-11-05.
- **Regras:** D-003 (modo foco), D-004 + D-020 + D-021 (salva na hora; nunca há confirmação; ação destrutiva tem desfazer), D-015 (dados no aparelho), D-036 (lugar: dentro da lista), D-037 (apagar lista tem desfazer), D-039 (lixeira de listas), D-PO-04 e D-PO-06 (cor e ícone "em uso").
- **Depende de:** PO-007 (aviso com desfazer, já implementado para itens). Anda junto com a [PO-028](PO-028-editar-lista.md) (mesmo acesso) e a [PO-031](PO-031-lixeira-de-listas.md) (para onde vai a lista apagada). **A 1.0 não sai com a PO-029 sem a PO-031.**

## História
Como **pessoa que terminou uma viagem, um projeto ou uma compra pontual**, quero **apagar a lista inteira**, para **manter no Início só o que ainda importa**.

## Problema que resolve
Hoje as listas só se acumulam: não há como tirar uma lista do Início. Lista velha à vista vira cobrança (visão §9).

## Respostas de produto
- **Onde (D-036, usuário):** dentro da lista. Um botão visível no cabeçalho abre "Editar lista" (PO-028); "Apagar lista" fica ali, separado das outras ações e em vermelho (`#B42318`).
- **Sem confirmação, com desfazer (D-037, usuário):** apagar acontece na hora, leva a pessoa ao Início e mostra o aviso com "Desfazer" da PO-007, que não bloqueia a tela, pelo mesmo tempo do aviso de itens (hoje no mínimo 8 s, UX-A D1).
- **Para onde vai a lista (D-039, usuário):** apagar **move a lista para a lixeira de listas** (PO-031), com todos os itens e o estado da seção "Concluídos". Ela sai do Início, mas continua recuperável pela lixeira. A exclusão definitiva é assunto da PO-031.
- **Dois níveis de recuperação** (D-PO-06):
  1. **Aviso "Desfazer"** (segundos): devolve a lista na hora, na mesma posição do Início, como se nada tivesse acontecido; ela não fica registrada na lixeira.
  2. **Lixeira** (PO-031): quando o aviso some (pelo tempo, ao abrir ou criar outra lista ou ao fechar o app), a lista continua na lixeira, recuperável por lá.
- **Cor e ícone (D-PO-06):** lista na lixeira não conta como "em uso"; se for restaurada, volta a contar.

## Critérios de aceite
1. Na tela "Editar lista" (aberta de dentro da lista, PO-028), há a ação "Apagar lista", visível, separada das demais, na cor de apagar, com área de toque ≥ 44px. Não há como apagar uma lista a partir do Início.
2. Apagar não abre diálogo de confirmação.
3. Depois de apagar, a pessoa está no Início, a lista não aparece mais nele e a contagem de listas no topo diminui.
4. Aparece um aviso que não bloqueia a tela, com "Desfazer", pelo mesmo tempo e com as mesmas regras de acessibilidade do aviso de itens (PO-007); ele é anunciado pelo leitor de tela. O texto deixa claro que a lista foi para a lixeira (texto do `ux-writer`).
5. "Desfazer" devolve a lista na **mesma posição** do Início, com o mesmo nome, cor, ícone, os mesmos itens (texto, estado e ordem) e o mesmo estado da seção "Concluídos"; depois disso ela **não** aparece na lixeira.
6. Quando o aviso some sem "Desfazer" (pelo tempo, ao abrir ou criar outra lista, ao tocar no acesso à lixeira ou ao fechar o app), a lista aparece na lixeira (PO-031) com tudo o que tinha.
7. Fechar o app à força logo depois de apagar e reabrir mostra a lista fora do Início e dentro da lixeira; fechar logo depois de desfazer e reabrir mostra a lista inteira no Início. Nunca aparece uma lista sem parte dos itens nem um item sem lista.
8. Funciona do mesmo jeito para lista vazia, só com pendentes, só com concluídos e com os dois.
9. Apagar a única lista leva ao Início vazio, com o texto neutro único do Início vazio (sem "0 listas", D-PO-07), e o aviso e o "Desfazer" funcionando.
10. Enquanto a lista está na lixeira, a próxima "Nova lista" pode pré-selecionar a cor e o ícone que ela usava (D-PO-06).
11. A ação de apagar existe para o leitor de tela (botão rotulado e também `accessibilityAction`, conforme a UX) e o resultado é anunciado.
12. O rótulo e o aviso usam linguagem neutra, sem culpa.

## Fora de escopo
- A tela da lixeira, restaurar de lá, apagar de vez e o prazo: PO-031.
- Apagar pelo Início ou várias listas de uma vez.
- Apagar todos os dados do app de uma vez (pode ser avaliado com a tela "Sobre", PO-004).

## Encaminhamento
1. `lider-design`: plano de design "MVP-2" com PO-028, PO-029 e PO-031 juntas. Análise de UX obrigatória; há textos novos (rótulo, aviso).
2. `tech-lead`: plano técnico. Pontos: o aviso hoje vive só na `ListScreen` e precisa aparecer no Início; apagar vira "mover para a lixeira" (modelo de dados definido junto com a PO-031).
3. `dev-banco-dados`: mover para a lixeira e desfazer numa operação atômica, preservando os `id` (posição no Início e ordem dos itens dependem deles).
4. `dev-react-native` → 5. `tech-lead` (revisão) → 6. `qa-mobile` (inclui fechar o app com o aviso aberto, voltar do Android e TalkBack em aparelho) → 7. `product-owner` (aceite, junto com a PO-031).

Não se aplica agora: `pesquisador-design` (salvo pedido do `lider-design`). Antes do lançamento, `seguranca-privacidade` confere a lixeira e a exclusão definitiva (PO-031).

## Documentos gerados
- Plano de design: [PO-028-031](../../design/planos/PO-028-031-mvp2-editar-apagar-lixeira.md)
- Análise de UX: [UX-D](../../ux/PO-028-029-editar-apagar-lista.md)

## Resultado do aceite
- (pendente)
