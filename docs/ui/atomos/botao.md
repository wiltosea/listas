# Átomo: Botão

> **Status:** DO-2 (2026-11-05): variações novas `secondary` e `inverse`, tom `danger` da variação `text`, estados decididos (I-04, I-14), raios e traços unificados (I-06, I-10). **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)).

**Objetivo:** disparar uma ação. Um só componente com variações.

## Anatomia
1. Contêiner (fundo, borda, raio, altura)
2. Ícone opcional ([icone.md](icone.md)), antes ou depois do rótulo
3. Rótulo ([texto.md](texto.md)); a variação `icon` não tem rótulo visível

## Variações

| Variação | Exemplo | Fundo | Texto/ícone | Altura | Raio | Tipografia | Ícone |
|---|---|---|---|---|---|---|---|
| `primary` | "Nova lista", "Criar e abrir lista" | `color.button-primary-bg` | `color.button-primary-text` | `size.control-xl` (56), largura total | `radius.md` (era 16) | `text.button` | Opcional, `icon.size.md`, gap `space.xs` |
| `text` | "Sair da lista", "Cancelar", "Entendi" | transparente | `color.text` | `size.touch-min` | `radius.sm` (era 12) | `text.callout-strong` | Opcional, `icon.size.lg`, gap `space.2xs` |
| `text` tom `danger` | "Apagar" da edição | transparente | `color.danger-text` | `size.touch-min` | `radius.sm` | `text.callout-strong` | `trash`, `icon.size.sm`, antes do texto, gap `space.2xs`; padding horizontal `space.2xs` |
| `secondary` **(novo)** | "Desmarcar todos", "Limpar concluídos" | `color.surface` + `border.hairline` `color.border` | `color.text` | `size.touch-min` (mínimo) | `radius.sm` | `text.callout-strong`, centralizado | Nenhum |
| `inverse` **(novo)** | "Desfazer" (no aviso) | transparente sobre `color.surface-inverse` | `color.text-inverse` | `size.touch-min` | `radius.sm` | `text.callout-strong` | Nenhum; padding horizontal `space.sm` |
| `icon` | "+" do novo item | `color.list.current.fill` | `color.on-color` | `size.control-md` (48 × 48) | `radius.md` | — | `plus`, `icon.size.lg`, `icon.stroke` (era 2,4) |
| `swipe-action` | "Editar" / "Apagar" atrás do item | `color.action-edit` / `color.danger` | `color.on-color` | altura do item | herda do item | `text.callout-strong` | `pencil` / `trash`, `icon.size.sm`, gap `space.xs`; recuo `space.lg` (era 22) |

Detalhes de posição:
- `text` "Sair da lista": padding `0 space.sm 0 space.xs` e margem esquerda −`space.xs` (ícone alinhado com a margem). "Cancelar" e "Entendi": padding `0 space.xs`, margem −`space.xs` do lado alinhado.
- `primary` "Nova lista": o "+" usa `icon.stroke` (era 2,2).

## Estados

| Estado | Regra |
|---|---|
| Normal | Como na tabela |
| Pressionado | `opacity.pressed` (todas as variações) |
| Foco | Anel `focus.ring` em `color.focus-ring`; na `inverse`, em `color.text-inverse` |
| Desativado | `opacity.disabled` + `disabled` de verdade + estado anunciado. Hoje: `primary` "Criar" com nome vazio e `icon` "+" com campo vazio (**I-04 decidido**: o "+" deixa de ser "inativo" a 0,5) |
| Erro | Não se aplica |

## Acessibilidade
- Papel botão; rótulo = texto visível. `icon`: rótulo "Adicionar item". "Apagar" da edição: rótulo "Apagar item {item}" (W-1).
- Ícone sempre decorativo.
- Área de toque ≥ 44 em todas as variações.
- Contrastes: `primary`/`inverse` 17,76:1; `text` 16,28 a 17,76:1; `danger` 6,57:1 (claro) / 5,04:1 (escuro); `secondary` 17,76:1; `swipe-action` 10,07 e 6,57:1.
- `swipe-action` só recebe foco quando revelado; no app, "Editar"/"Apagar" também como `accessibilityActions` do item.

## Quando usar / quando não usar
- `primary`: **uma** por tela, na barra inferior.
- `text`: navegação, cancelamento e dispensa. Tom `danger` **só** para "Apagar" dentro da edição do item.
- `secondary`: ações de mesmo peso lado a lado (ações em lote). Não usar como ação principal nem em vermelho.
- `inverse`: só sobre `color.surface-inverse` (aviso).
- `icon`: ação repetida junto a um campo, sempre com rótulo.
- `swipe-action`: só atrás do item.

## Onde aparece
Início (barra), Dentro da lista (cabeçalho, barra, item, edição, aviso, dica, seção Concluídos), Nova lista (cabeçalho, barra).
