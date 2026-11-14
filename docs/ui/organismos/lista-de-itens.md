# Organismo: Lista de itens (com seção "Concluídos")

> **Status:** DO-2 (2026-11-05): dica de primeiro uso, linha "tudo concluído", seção recolhível com contagem e ações em lote, transição de concluir, espaço para o aviso; dica do rodapé removida. **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)). Fontes: [UX-A §4.3 a §4.6](../../ux/PO-007-012-dentro-da-lista.md).

**Objetivo:** mostrar os pendentes em evidência e os concluídos abaixo, numa seção que pode ser recolhida (D-007, D-025).

## Anatomia (de cima para baixo, na área rolável)
1. [Cartão de dica](../moleculas/cartao-de-dica.md) (só até ser dispensado, e só com ≥ 1 item).
2. Pendentes: [itens](../moleculas/item-da-lista.md), em ordem de criação. **Ou**, sem pendentes e com concluídos, a **linha "tudo concluído"**.
3. [Cabeçalho "Concluídos (n)"](../moleculas/cabecalho-de-secao.md) (só com ≥ 1 concluído).
4. [Par de ações em lote](../moleculas/acoes-em-lote.md) (só com a seção aberta).
5. Concluídos, em ordem de criação (só com a seção aberta).
6. Estado vazio (lista sem itens).

Sobreposto, fora da área rolável: [aviso com ação](../moleculas/aviso-com-acao.md), acima da barra inferior.
**Removido:** o texto fixo do rodapé "Deslize um item…" (PO-008).

## Medidas e tokens

| Parte | Valor |
|---|---|
| Fundo | `color.background` |
| Padding | topo `space.md` · laterais `space.screen` · base `space.xl` (+ altura do aviso + `space.xs` enquanto houver aviso) |
| Gap entre elementos | `space.xs` |
| Cabeçalho "Concluídos" | margem superior `space.md` (além do gap) |
| Linha "tudo concluído" | `text.callout`, `color.text-secondary`, centralizada, padding vertical `space.xl`, lateral `space.md`; não tocável |
| Estado vazio | `text.callout`, `color.text-secondary`, centralizado, padding vertical `space.3xl` (era 56; I-07), lateral `space.md` |

Textos (W-1): vazio "Digite o primeiro item no campo abaixo."; tudo concluído "Nada pendente. Novos itens entram aqui." (40 caracteres no máximo, 1 linha a 360 dp).

## Estados

| Estado | O que aparece |
|---|---|
| Vazia | Só o estado vazio (sem dica, sem seção, sem ações) |
| Primeiro item adicionado | Dica no topo (se ainda não dispensada), sem tirar o foco nem fechar o teclado |
| Só pendentes | Dica (se houver) + itens |
| Pendentes e concluídos | + cabeçalho + ações + concluídos |
| Tudo concluído | Linha "tudo concluído" no lugar dos pendentes + cabeçalho + ações + concluídos |
| Seção recolhida | Só o cabeçalho com a contagem (sem ações e sem concluídos) |
| Ao marcar / desmarcar | Marcação na hora; 1 s no lugar; saída em grupo em 250 ms ([padroes §6](../padroes.md#6-concluir-d-007-d-025-ux-a-44)) |
| Com aviso visível | Padding inferior extra; o último item pode subir acima do aviso |
| Item adicionado | Rola até o item novo ficar visível acima da barra (e do aviso) |
| Teclado aberto | Cabeçalho compacto; 2 a 3 linhas visíveis a 360 × 640 ([padroes §9.1](../padroes.md#91-medição-de-dentro-da-lista-a-360--640-dp-sizeframe-min)) |

## Acessibilidade
- Ordem de leitura: dica → pendentes (ou linha "tudo concluído") → cabeçalho "Concluídos" → ações → concluídos → aviso → campo de novo item.
- Itens recolhidos saem da árvore de acessibilidade.
- Anúncios (concluir, desmarcar, apagar, lote): W-1; o aviso usa região viva educada no Android.

## Quando usar / quando não usar
- Só dentro de uma lista.

## Onde aparece
Dentro da lista: `Main.dc.html` l. 206-288 (área rolável) e 290-296 (aviso), versão do UI-1. Dica l. 211-216; linha "tudo concluído" l. 219-221; cabeçalho "Concluídos" l. 223-233; ações em lote l. 235-240.
