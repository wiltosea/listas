# Átomo: Botão

> **Status:** DO-2 (2026-11-05), aplicado no protótipo pelo UI-1 (conferido no DO-3). **DO-4 (2026-11-16, MVP-2), especificação para o UI-3:** regra **ampliada** do tom `danger` (ações de apagar com desfazer: item, lista, apagar de vez, esvaziar); tom novo **`muted`** da variação `text` (acesso "Lixeira"); regra de tamanho do ícone; usos novos ("Editar lista", saídas de "Editar lista" e da lixeira, "Restaurar"). Nenhuma variação nova.

**Objetivo:** disparar uma ação. Um só componente com variações.

## Anatomia
1. Contêiner (fundo, borda, raio, altura)
2. Ícone opcional ([icone.md](icone.md)), antes do rótulo
3. Rótulo ([texto.md](texto.md)); a variação `icon` não tem rótulo visível

## Variações

| Variação | Exemplo | Fundo | Texto/ícone | Altura | Raio | Tipografia | Ícone |
|---|---|---|---|---|---|---|---|
| `primary` | "Nova lista", "Criar e abrir lista" | `color.button-primary-bg` | `color.button-primary-text` | `size.control-xl` (56), largura total | `radius.md` | `text.button` | Opcional, `icon.size.md`, gap `space.xs` |
| `text` | "Sair da lista", "Cancelar", "Entendi", **"Editar lista"**, **saída de "Editar lista"**, **saída da lixeira** | transparente | `color.text` | `size.touch-min` | `radius.sm` | `text.callout-strong` | Opcional; tamanho pela regra abaixo; gap `space.2xs` |
| `text` tom `danger` | "Apagar" da edição do item; **"Apagar lista", "Apagar de vez", "Esvaziar lixeira"** | transparente | `color.danger-text` | `size.touch-min` | `radius.sm` | `text.callout-strong` | **Sempre** `trash`, `icon.size.sm`, antes do texto, gap `space.2xs`; padding horizontal `space.2xs` |
| `text` tom `muted` **(novo, DO-4)** | Acesso "Lixeira" no Início | transparente | `color.text-secondary` | `size.touch-min` | `radius.sm` | `text.callout-strong` | Opcional; `trash` `icon.size.sm`; padding horizontal `space.xs` |
| `secondary` | "Desmarcar todos", "Limpar concluídos", **"Restaurar"** | `color.surface` + `border.hairline` `color.border` | `color.text` | `size.touch-min` (mínimo) | `radius.sm` | `text.callout-strong`, centralizado | Nenhum; padding horizontal `space.sm` |
| `inverse` | "Desfazer" (no aviso) | transparente sobre `color.surface-inverse` | `color.text-inverse` | `size.touch-min` | `radius.sm` | `text.callout-strong` | Nenhum; padding horizontal `space.sm` |
| `icon` | "+" do novo item | `color.list.current.fill` | `color.on-color` | `size.control-md` (48 × 48) | `radius.md` | — | `plus`, `icon.size.lg`, `icon.stroke` |
| `swipe-action` | "Editar" / "Apagar" atrás do item | `color.action-edit` / `color.danger` | `color.on-color` | altura do item | herda do item | `text.callout-strong` | `pencil` / `trash`, `icon.size.sm`, gap `space.xs`; recuo `space.lg` |

**Regra do ícone (DO-4):** chevron de navegação (`chevron-left`) = `icon.size.lg` (22); ícone de ação ao lado do texto (`pencil`, `trash`) = `icon.size.sm` (18). Gap ícone ↔ texto `space.2xs` nos dois casos.

### Posição e alinhamento (o ícone ou o texto encosta na margem da tela)

| Botão | Padding | Margem | Por quê |
|---|---|---|---|
| Saídas com chevron, à esquerda: "Sair da lista", saída de "Editar lista", saída da lixeira | `0 space.sm 0 space.xs` | esquerda −`space.xs` | O chevron alinha com a margem `space.screen`. As três saídas ficam no **mesmo lugar** (canto superior esquerdo), com o mesmo desenho; só o texto muda (W-3: o texto diz o destino) |
| "Cancelar", "Entendi" | `0 space.xs` | −`space.xs` do lado alinhado | Inalterado |
| **"Editar lista"** (direita da linha de navegação) | `0 space.xs` | direita −`space.xs` | O texto termina na margem `space.screen`, espelhando "Sair da lista" |
| **Acesso "Lixeira"** (direita da linha de ações do Início) | `0 space.xs` | direita −`space.xs` | Idem |
| "Apagar" da edição do item | `0 space.2xs` | — | Inalterado |
| **"Apagar lista"**, **"Esvaziar lixeira"** (início da linha, no fim do conteúdo) | `0 space.2xs` | esquerda −`space.2xs` | O ícone alinha com a margem do conteúdo |
| **"Apagar de vez"** (direita da linha de ações do cartão na lixeira) | `0 space.2xs` | direita −`space.2xs` | O texto termina no padding interno do cartão |

Larguras medidas (Roboto, com 5% de folga para o iOS; [padroes §9.3](../padroes.md#93-cabeçalho-da-lista-com-editar-lista-a-360-dp)): "Sair da lista" 46 + texto 78 = **124**; "Editar lista" 38 + texto 71 = **109**; "Lixeira" 38 + texto 43 = **81**; "Restaurar" 26 + 67 = **93**; "Apagar de vez" 30 + 96 = **126**. Só o texto cresce com a fonte do sistema; ícones e paddings não.

## Estados

| Estado | Regra |
|---|---|
| Normal | Como na tabela |
| Pressionado | `opacity.pressed` (todas as variações e tons) |
| Foco | Anel `focus.ring` em `color.focus-ring`; na `inverse`, em `color.text-inverse` |
| Desativado | `opacity.disabled` + `disabled` de verdade + estado anunciado. Hoje: `primary` "Criar" com nome vazio e `icon` "+" com campo vazio. **Nenhum botão do MVP-2 fica desativado:** o que não se aplica some ("Esvaziar lixeira" com menos de 2 listas, "Apagar lista" com teclado aberto, acesso "Lixeira" sem listas na lixeira) |
| Bloqueio de toque duplo (DO-4) | "Restaurar" e "Apagar de vez" da lixeira: por `duration.tap-guard` (300ms) depois do toque, os toques nos cartões são ignorados. **Sem mudança visual** (não é "desativado") e sem anúncio |
| Erro | Não se aplica |

## Acessibilidade
- Papel botão; rótulo = texto visível (ou contém o texto visível; WCAG 2.5.3). `icon`: rótulo "Adicionar item". Rótulos com o nome do alvo, textos do W-1 e do W-3 ([textos do MVP-2](../../conteudo/PO-028-031-textos-mvp2.md)): "Apagar item {item}", "Apagar lista {nome}", "Restaurar {nome}", "Apagar de vez {nome}", "Esvaziar lixeira, {n} listas", "Lixeira, {n} listas".
- Ícone sempre decorativo.
- Área de toque ≥ 44 × 44 em todas as variações. Entre dois botões de efeito oposto na mesma linha ("Sair da lista" × "Editar lista"; "Restaurar" × "Apagar de vez"): **≥ `space.xl` (24) de espaço sem toque** entre as áreas de toque; se não couber, o da direita desce para uma linha própria, alinhado à direita (nunca na mesma coluna).
- Contrastes (claro): `primary`/`inverse` 17,76:1; `text` 16,28 a 17,76:1; `danger` 6,57:1 (escuro 5,04:1); **`muted` 5,70:1 sobre `color.background`** (6,21:1 sobre `surface`); `secondary` 17,76:1; `swipe-action` 10,07 e 6,57:1.
- `secondary` sobre um cartão branco (**"Restaurar"**): a borda `color.border` tem só 1,26:1 contra o cartão. Não fere o 1.4.11, porque o texto identifica o controle (o critério não exige contorno em botão com texto), mas é o mesmo arranjo das ações em lote. Conferir no UI-3 se "Restaurar" ainda parece botão; se não parecer, voltar ao `design-ops` (não trocar a cor da borda no protótipo).
- `swipe-action` só recebe foco quando revelado; no app, "Editar"/"Apagar" também como `accessibilityActions` do item.

## Quando usar / quando não usar
- `primary`: **uma** por tela, na barra inferior. "Editar lista" e "Lixeira" **não** têm `primary` (não há o que confirmar).
- `text`: navegação, cancelamento, dispensa e ações raras da tela ("Editar lista").
- **Tom `danger` (regra ampliada, DO-4):** só para **ações de apagar que têm desfazer**: apagar item (edição), apagar lista, apagar de vez, esvaziar lixeira. Sempre com `trash` e texto que diz o que some. **Nunca** para erro, aviso, cobrança, prazo, atraso, data ou contagem; nunca como fundo cheio (o único fundo vermelho é o `swipe-action` "Apagar", atrás do item). Ação de apagar sem desfazer não existe no app (D-021); se um dia existir, volta ao `design-ops`.
- **Tom `muted` (novo, DO-4):** acessos discretos de navegação que não são a tarefa principal da tela: hoje, só "Lixeira" no Início (o futuro "Sobre", PO-004, deve usar o mesmo). Não usar para ação destrutiva nem para ação principal.
- `secondary`: ações de mesmo peso lado a lado (ações em lote) e a ação principal **dentro de um cartão** que não é tocável ("Restaurar"). Não usar como ação principal da tela nem em vermelho.
- `inverse`: só sobre `color.surface-inverse` (aviso).
- `icon`: ação repetida junto a um campo, sempre com rótulo.
- `swipe-action`: só atrás do item.

## Onde aparece
Início (barra; **linha de ações**), Dentro da lista (cabeçalho **com "Editar lista"**, barra, item, edição, aviso, dica, seção Concluídos), Nova lista e **Editar lista** (cabeçalho, barra só na criação, "Apagar lista" só na edição), **Lixeira** (saída, cartões, "Esvaziar lixeira", aviso).
