# Átomo: Texto

> **Status:** DO-2 (2026-11-05): um título só (I-01), 3 cores de texto (I-02), combinações novas das regras D-020 a D-026. **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)).

**Objetivo:** todo texto do app usa um estilo de [tokens §4.2](../tokens.md#42-estilos-de-texto-todas-as-alturas-de-linha-agora-decididas) e uma cor semântica. Nada fora dessa tabela.

## Anatomia
Estilo (`text.*`) + cor (`color.text*`) + papel de acessibilidade quando for título.

## Variações (combinações em uso)

| Uso | Estilo | Cor | Papel |
|---|---|---|---|
| Título de tela ("Minhas listas", nome da lista, "Nova lista") | `text.title` | `color.text` | título nível 1 |
| Nome da lista no cabeçalho compacto | `text.headline` | `color.text` | título nível 1 |
| Nome da lista no cartão / prévia | `text.headline` | `color.text` | — |
| Contagem de listas ("4 listas") | `text.callout` | `color.text-secondary` | — |
| Linha de contagem ("3 pendentes", "Tudo concluído", "Sem itens") | `text.footnote` | `color.text-secondary` | — |
| Texto do item pendente | `text.body` | `color.text` | — |
| Texto do item concluído | `text.body`, riscado | `color.text-done` | — |
| Título "Concluídos (n)" | `text.callout-strong` | `color.text-secondary` | botão (não título) |
| Rótulo de formulário (Nome, Cor, Ícone, Prévia) | `text.label` | `color.text-secondary` (era `text-label`) | rótulo |
| Linha "pode trocar" da Nova lista; contador do nome | `text.footnote` | `color.text-secondary` | — |
| Estado vazio; linha "tudo concluído" | `text.callout`, centralizado | `color.text-secondary` | — |
| Texto da dica | `text.callout` | `color.text` | — |
| Mensagem do aviso | `text.callout` | `color.text-inverse` | — |
| Selo | `text.caption-strong` | `color.text-secondary` | — |
| **DO-4:** título "Editar lista" e "Lixeira" | `text.title` | `color.text` | título nível 1 |
| **DO-4:** linha de apoio ("As mudanças valem na hora.", linha do prazo da lixeira) | `text.footnote` | `color.text-secondary` | — |
| **DO-4:** linha secundária do cartão na lixeira ("3 itens · até 16 de dez.", "até hoje" no mesmo estilo) | `text.footnote` | `color.text-secondary` | — |
| **DO-4:** estado vazio do Início e da lixeira | `text.callout`, centralizado | `color.text-secondary` | — |

Saíram: título `text.display`, "Concluídos" em `text.overline` e dica do rodapé em `text.caption`.

## Estados
Sem estados próprios. Item concluído em edição volta a `color.text`, sem riscado.

## Acessibilidade
- Títulos com papel de título (`accessibilityRole="header"`).
- Respeitar o tamanho de fonte do sistema; nomes de lista com corte em 2 linhas (cartão, cabeçalho) ou 1 (compacto), sempre com o nome completo no rótulo acessível. Textos de item nunca são cortados.
- Contraste mínimo em uso: 5,36:1 (selo). Texto concluído 6,21:1.
- O riscado não é a única pista de concluído.

## Quando usar / quando não usar
- Não criar estilo novo para um caso só. Maiúsculas não são usadas em nenhum texto.

## Onde aparece
Todas as telas.
