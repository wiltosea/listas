# Átomo: Campo de texto

> **Status:** DO-2 (2026-11-05): campos de formulário unificados em 48 (I-09), borda visível (I-05), foco definido (I-14), placeholder com cor (I-16), edição multilinha (PO-008). **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)).

**Objetivo:** receber texto.

## Anatomia
1. Contêiner (fundo, borda, raio, altura)
2. Texto digitado (`color.text`)
3. Placeholder opcional (`color.text-secondary`)

## Variações

| Variação | Onde | Altura | Fundo | Borda em repouso | Raio | Padding | Tipografia | Teclado |
|---|---|---|---|---|---|---|---|---|
| `default` | Novo item; **Nome** (Nova lista) | `size.control-md` (48) | `color.surface-sunken` | `border.hairline` `color.border-field` | `radius.md` | horizontal `space.md` | `text.body` | Novo item: Enter adiciona e mantém o foco. Nome: Enter cria a lista; `maxLength` 40 (provisório, Q-A) |
| `inline` | Edição do item | derivada: 1 linha = 2 + 8 + 22 + 8 + 2 = **42**; cresce até **5 linhas** (130) e depois rola | `color.surface` | `border.thick` `color.list.current.accent` | `radius.sm` | vertical `space.xs`, horizontal `space.sm` (era 10) | `text.body` | Multilinha; **Enter salva** sem quebrar linha (RN: `multiline` + `submitBehavior="submit"`) |

A variação `large` (52 / 17px) **saiu** (I-09).

Placeholders atuais: "Digite e aperte Enter…" (novo item), "Ex.: Farmácia, Estudos, Casa" (nome). A `inline` não tem placeholder.

## Estados

| Estado | Regra |
|---|---|
| Normal | Como na tabela |
| Foco (`default`) | Borda `border.thick` em `color.text`; o padding horizontal diminui 1 para o texto não pular |
| Foco (`inline`) | Já nasce em foco (borda na cor da lista) |
| Desativado / erro | Não existem |
| Edição: salvar | Enter, toque fora, fechar o teclado, sair da lista, segundo plano. Vazio mantém o original. **Escape salva** (não cancela mais) |

## Acessibilidade
- Rótulos: "Novo item"; "Nome" pelo rótulo visível; "Editar item" (W-1).
- Altura ≥ 44 em `default`; `inline` tem 42 de campo dentro de uma linha ≥ 54 e já está em foco.
- Contrastes: texto ≥ 16:1; placeholder 5,70:1; **borda 4,48:1** sobre o fundo do campo (era 1,31:1; WCAG 1.4.11 ✅); borda em foco 16:1.

## Quando usar / quando não usar
- `default` para formulário e novo item; `inline` só dentro da linha de item.

## Onde aparece
Dentro da lista: novo item, edição. Nova lista: nome.
