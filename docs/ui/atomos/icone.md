# Átomo: Ícone

> **Status:** DO-4 (2026-11-16). Versão **decidida pelo usuário**: Lucide 1.69.0 pelo pacote `lucide-react-native` com versão exata (caminho A, D-032); lixeira `trash`. App, protótipo (UI-0) e `assets/icons/` (UI-0b, 2026-11-16) estão na mesma versão. Regra do tamanho em botões com texto e usos novos do MVP-2 (`pencil` no cabeçalho, `trash` em "Apagar lista", "Lixeira", "Apagar de vez" e "Esvaziar lixeira"). Detalhes em [assets.md](../frontend/assets.md).

**Objetivo:** reforçar uma ação ou identificar uma lista. Sempre Lucide, mesmo traço.

## Anatomia
1. Grade 24 × 24, só traço, pontas e junções arredondadas.
2. Cor do traço herdada do contexto (token de texto ou `color.on-color`).

## Variações

| Variação | Ícones | Tamanho | Traço | Cor |
|---|---|---|---|---|
| Ícone de lista | Os 10 de [assets.md §1](../frontend/assets.md#1-ícones-das-listas) | `lg` (ladrilho 44), `md` (ladrilho 36), `xl` (grade) | `icon.stroke` | `color.on-color` no ladrilho e na opção selecionada; `color.text-secondary` na não selecionada |
| Ícone de interface | ver tabela abaixo | `xs` a `lg` | `icon.stroke` | a do texto ao lado |

**Regra de tamanho em botão com texto (DO-4):** chevron de navegação = `icon.size.lg` (22); ícone de ação ao lado do texto (`pencil`, `trash`) = `icon.size.sm` (18). O mesmo desenho tem sempre o mesmo tamanho no app inteiro.

| Uso | Ícone Lucide | Token | Cor |
|---|---|---|---|
| Chevron do cartão | `chevron-right` | `icon.size.md` | `color.text-secondary` |
| Seção "Concluídos" aberta / recolhida | `chevron-down` / `chevron-right` | `icon.size.md` | `color.text-secondary` |
| Voltar: "Sair da lista", saída de "Editar lista", saída da lixeira | `chevron-left` | `icon.size.lg` | `color.text` |
| Selo "Modo foco" | `lock` | `icon.size.xs` | `color.text-secondary` |
| Check do círculo concluído | `check` | `icon.size.sm` | `color.on-color` |
| Editar (deslize) | `pencil` | `icon.size.sm` | `color.on-color` |
| **"Editar lista" (cabeçalho, DO-4)** | `pencil` | `icon.size.sm` | `color.text` |
| Apagar (deslize) | `trash` | `icon.size.sm` | `color.on-color` |
| Apagar (edição do item), **"Apagar lista", "Apagar de vez", "Esvaziar lixeira" (DO-4)** | `trash` | `icon.size.sm` | `color.danger-text` |
| **Acesso "Lixeira" no Início (DO-4)** | `trash` | `icon.size.sm` | `color.text-secondary` (aqui o ícone quer dizer **lugar**, não ação: nunca em vermelho) |
| "+" (botão principal e adicionar) | `plus` | `md` / `lg` | `color.button-primary-text` / `color.on-color` |

## Estados
Segue o componente que o contém.

## Acessibilidade
- Sempre decorativo (`accessible={false}`); quem tem rótulo é o pai.
- ≥ 3:1 contra o fundo imediato (o `trash` neutro do acesso "Lixeira": 5,70:1 sobre `color.background`).
- Ícone nunca é a única forma de informar algo: todo botão com ícone do MVP-2 tem texto visível.

## Quando usar / quando não usar
- Só Lucide da versão registrada em `assets.md` (1.69.0). Não misturar traços nem desenhar ícones à mão. Não usar `trash-2` (não existe na 1.69.0).
- `trash` em vermelho só em ação de apagar; como indicação de lugar ("Lixeira"), sempre em cor neutra.

## Onde aparece
Todas as telas, inclusive "Editar lista" e "Lixeira" (MVP-2).
