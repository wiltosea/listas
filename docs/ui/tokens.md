# Tokens

> **Status:** DO-2 (2026-11-05). Tema **claro**: base do protótipo (DO-1) **com as inconsistências I-01 a I-16 decididas** pelo `lider-design` (plano PO-007-012 §5) e os tokens novos das regras D-020 a D-026. **Aplicados no protótipo pelo UI-1** (conferido no DO-3): as cores e as opacidades viraram variáveis CSS em `:root`; espaços, raios, tipografia e tamanhos ainda estão em px literais, com os valores dos tokens (ver [README](README.md#conferência-do-ui-1-do-3), D3-1). Tema **escuro**: **proposta** (PO-014), não aplicada.
> **DO-4 (2026-11-16, MVP-2):** um token novo, `duration.tap-guard` (300ms); `space.2xl` sai da reserva (distância antes das ações de apagar no fim de uma tela); usos novos de `color.danger-text` e `color.text-secondary`. Nenhuma cor nova. Ver [historico](historico.md).
> **Fonte dos valores:** `prototipo/Main.dc.html` (DO-1), CLAUDE.md "Visual", [UX-A](../ux/PO-007-012-dentro-da-lista.md), [UX-B](../ux/PO-009-011-inicio-e-nova-lista.md). Independente de framework.
> **Medições:** contrastes pela fórmula do WCAG 2.x; larguras de texto medidas com a fonte Roboto (Google Fonts, eixo de peso) em 2026-11-05. Ver [padroes.md §11](padroes.md#11-limites-de-caracteres-e-medições).

## 0. Como ler e como usar

Três camadas (ver [frontend/framework.md §6.2](frontend/framework.md#62-três-camadas-de-token)):

1. **Primitivos** (seção 1): valores crus. **Componentes nunca usam primitivos.**
2. **Semânticos** (seções 2 a 9): o que os componentes usam. No tema escuro, só os semânticos de **cor** mudam de primitivo.
3. **Componentes** (`atomos/`, `moleculas/`, `organismos/`): citam só semânticos.

| Onde | Formato | Exemplo |
|---|---|---|
| Esta documentação | caminho com ponto | `color.text-secondary` |
| Protótipo (CSS) | variável em `:root`, `kebab-case`, prefixo `--` | `var(--color-text-secondary)` |
| App (TypeScript) | objeto aninhado, `camelCase` | `t.color.textSecondary` |

Regra de conversão: troque `.` por `-` e acrescente `--` no CSS; no TS, cada `-` vira maiúscula na palavra seguinte (`text-secondary` → `textSecondary`). Tema escuro no protótipo: `[data-theme="dark"]` redefinindo só as variáveis `--color-*`.

**Valores derivados:** quando um componente diz "derivado" (ex.: `(size.touch-min − 22) / 2`), o valor sai de uma conta entre tokens e não vira token próprio. No CSS, use `calc()`; no TS, a mesma conta.

**Removidos no DO-2** (não usar mais): `color.surface-done`, `color.text-label`, `text.display`, `text.input-lg`, `radius.lg`, `size.control-sm`, `size.control-lg`, `opacity.inactive`, `icon.stroke-bold`, primitivos `gray-25` e `gray-450`. **Fora de uso** (ficam documentados, sem componente que os use): `text.overline`, `text.caption`, `size.progress`.

## 1. Primitivos de cor

| Primitivo | Hex | Origem |
|---|---|---|
| `gray-0` | `#FFFFFF` | CLAUDE.md (cartões) |
| `gray-50` | `#F4F5F7` | CLAUDE.md (fundo) |
| `gray-100` | `#EDEEF2` | protótipo (selo; fundo da dica) |
| `gray-150` | `#E3E5EA` | CLAUDE.md (borda) |
| `gray-200` | `#D5D8DF` | protótipo (só tema escuro, hoje) |
| `gray-400` | `#A3A9B5` | tema escuro |
| `gray-500` | `#6B7180` | protótipo (borda de campo, I-05) |
| `gray-600` | `#5B616E` | CLAUDE.md (texto secundário) |
| `gray-700` | `#3D424D` | protótipo (só fundo da ação "Editar" do deslize, I-02) |
| `gray-750` | `#2C3039` | tema escuro |
| `gray-850` | `#1A1D23` | tema escuro |
| `gray-900` | `#16181D` | CLAUDE.md (texto, botão principal) |
| `gray-950` | `#101216` | tema escuro |
| `red-700` | `#B42318` | CLAUDE.md (apagar) |
| `red-400` | `#CF726B` | **novo (DO-2), tema escuro**: `red-700` + 36% de branco, primeiro valor com ≥ 5:1 sobre a superfície escura (mesma regra das cores de lista) |
| `blue-600` · `green-600` · `orange-600` · `purple-600` · `pink-600` | `#2B59C3` · `#2F7D4F` · `#C2570C` · `#6D4BC2` · `#B83A75` | CLAUDE.md (cores das listas) |
| `blue-400` · `green-400` · `orange-400` · `purple-400` · `pink-400` | `#6B8BD5` · `#5D9A76` · `#CE773A` · `#977FD4` · `#CB6F9A` | tema escuro (cor base + branco até ≥ 5:1 sobre a superfície escura) |

Saíram: `gray-25` `#FAFAFB` (I-12, fundo de concluído) e `gray-450` `#8E95A3` (o texto concluído escuro passa a usar `gray-400`).

## 2. Cores semânticas (claro e escuro)

| Token | Claro | Escuro (proposta) | Uso |
|---|---|---|---|
| `color.background` | `gray-50` | `gray-950` | Fundo do Início e da área de itens da lista |
| `color.surface` | `gray-0` | `gray-850` | Cartão, prévia, item (pendente **e** concluído; I-12), cabeçalho e barra da lista, tela Nova lista, botão `secondary` |
| `color.surface-sunken` | `gray-50` | `gray-950` | Fundo de campo de texto, opção de ícone não selecionada |
| `color.surface-inverse` | `gray-900` | `gray-100` | **Novo.** Fundo do aviso com ação |
| `color.border` | `gray-150` | `gray-750` | Borda de cartão, item, opção de ícone, botão `secondary`; divisórias |
| `color.border-field` | `gray-500` | `gray-500` | Borda de campo de texto em repouso (**I-05 decidido**: era `gray-200`, 1,31:1) |
| `color.fill-subtle` | `gray-100` | `gray-750` | Fundo do selo "Modo foco" e do cartão de dica |
| `color.text` | `gray-900` | `gray-100` | Texto principal, títulos, botões de texto e seus ícones |
| `color.text-secondary` | `gray-600` | `gray-400` | Contagens, rótulos de formulário, selo, título "Concluídos", estados vazios, chevrons, ícone não selecionado, **placeholder** (I-16); **DO-4:** botão `text` tom `muted` (acesso "Lixeira"), linhas de apoio de "Editar lista" e da lixeira, linha secundária do cartão na lixeira |
| `color.text-done` | = `color.text-secondary` | = `color.text-secondary` | Texto do item concluído (riscado). **Alias** (ver §2.2) |
| `color.text-inverse` | `gray-0` | `gray-900` | **Novo.** Texto e botão "Desfazer" sobre `surface-inverse` |
| `color.on-color` | `gray-0` | `gray-0` | Texto e ícone sobre cor da lista, `danger` e `action-edit` |
| `color.button-primary-bg` | = `color.surface-inverse` | = `color.surface-inverse` | Fundo do botão principal (alias) |
| `color.button-primary-text` | = `color.text-inverse` | = `color.text-inverse` | Texto e ícone do botão principal (alias) |
| `color.action-edit` | `gray-700` | `gray-700` | Fundo da ação "Editar" do deslize |
| `color.danger` | `red-700` | `red-700` | **Preenchimento** destrutivo: fundo da ação "Apagar" do deslize (com `on-color` por cima) |
| `color.danger-text` | `red-700` | `red-400` | Texto e ícone destrutivos sobre superfície: botão `text` tom `danger` ("Apagar" da edição do item; **DO-4:** "Apagar lista", "Apagar de vez", "Esvaziar lixeira"). Nunca para erro, prazo ou cobrança |
| `color.ring-gap` | = `color.surface` | = `color.surface` | Folga do anel da amostra de cor (I-13: nunca `#FFFFFF` fixo) |
| `color.focus-ring` | = `color.text` | = `color.text` | **Novo.** Anel de foco (I-14) |

Removidos: `color.surface-done` (I-12: o estado concluído é dado pelo círculo cheio, pelo riscado e pela seção) e `color.text-label` (I-02: unificado com `color.text-secondary`; ficam **3 cores de texto**: `text`, `text-secondary`, `text-inverse`, mais o alias `text-done`).

### 2.1 Cores das listas

| Token | Id no protótipo | Nome na tela | `fill` (claro e escuro) | `accent` claro | `accent` escuro (proposta) |
|---|---|---|---|---|---|
| `color.list.blue` | `azul` | Azul | `blue-600` `#2B59C3` | `#2B59C3` | `blue-400` `#6B8BD5` |
| `color.list.green` | `verde` | Verde | `green-600` `#2F7D4F` | `#2F7D4F` | `green-400` `#5D9A76` |
| `color.list.orange` | `laranja` | Laranja | `orange-600` `#C2570C` | `#C2570C` | `orange-400` `#CE773A` |
| `color.list.purple` | `roxo` | Roxo | `purple-600` `#6D4BC2` | `#6D4BC2` | `purple-400` `#977FD4` |
| `color.list.pink` | `rosa` | Rosa | `pink-600` `#B83A75` | `#B83A75` | `pink-400` `#CB6F9A` |

- **`fill`**: preenchimentos com `color.on-color` por cima (ladrilho, "+", círculo concluído, amostra, opção de ícone selecionada).
- **`accent`**: traço sobre superfície (borda do círculo pendente, borda do campo de edição, anel da amostra). A barra de progresso saiu do MVP.
- Nos componentes, a cor da lista ativa é `color.list.current.fill` / `color.list.current.accent`.
- **Nunca** usar a cor da lista em texto (o Laranja fica em 4,50:1, no limite).

### 2.2 Texto concluído (D14, I-03, I-12)
- **Decisão:** `color.text-done` **reaproveita o valor de `color.text-secondary`** (claro `#5B616E`, escuro `#A3A9B5`). Sobre o fundo do item, que agora é `color.surface`: **6,21:1** no claro e **7,15:1** no escuro, acima do mínimo de 6:1 da UX-A (era 4,68:1).
- O token semântico continua existindo como **alias**, para o item não depender do nome "secundário": se um dia o texto concluído precisar de valor próprio, muda só o alias.
- O `gray-450` escuro (5,61:1 sobre a superfície) não atingia 6:1 e saiu.

## 3. Contraste (WCAG 2.x, medido em 2026-11-05)

Mínimos: **4,5:1** texto normal; **3:1** texto grande (≥ 24, ou ≥ 18,66 em negrito) e componentes gráficos/bordas que identificam um controle (1.4.11). Alvo do texto concluído: **6:1** (UX-A D14).

### 3.1 Tema claro

| Par (frente / fundo) | Frente | Fundo | Contraste | Mínimo | OK |
|---|---|---|---|---|---|
| `text` / `background` | `#16181D` | `#F4F5F7` | 16,28:1 | 4,5 | ✅ |
| `text` / `surface` | `#16181D` | `#FFFFFF` | 17,76:1 | 4,5 | ✅ |
| `text` / `fill-subtle` (dica) | `#16181D` | `#EDEEF2` | 15,32:1 | 4,5 | ✅ |
| `text-secondary` / `surface` | `#5B616E` | `#FFFFFF` | 6,21:1 | 4,5 | ✅ |
| `text-secondary` / `background` e `surface-sunken` | `#5B616E` | `#F4F5F7` | 5,70:1 | 4,5 | ✅ |
| `text-secondary` / `fill-subtle` (selo) | `#5B616E` | `#EDEEF2` | 5,36:1 | 4,5 | ✅ |
| `text-done` / `surface` | `#5B616E` | `#FFFFFF` | **6,21:1** | **6,0** | ✅ |
| `text-inverse` / `surface-inverse` (aviso, botão principal) | `#FFFFFF` | `#16181D` | 17,76:1 | 4,5 | ✅ |
| `surface-inverse` / `background` (aviso sobre a lista) | `#16181D` | `#F4F5F7` | 16,28:1 | 3,0 | ✅ |
| `danger-text` / `surface` ("Apagar" da edição, "Apagar lista", "Apagar de vez", "Esvaziar lixeira") | `#B42318` | `#FFFFFF` | 6,57:1 | 4,5 | ✅ |
| `danger-text` / `background` ("Esvaziar lixeira", sobre o fundo da lixeira; **DO-4**) | `#B42318` | `#F4F5F7` | 6,03:1 | 4,5 | ✅ |
| `text-secondary` / `background` (acesso "Lixeira", tom `muted`; **DO-4**) | `#5B616E` | `#F4F5F7` | 5,70:1 | 4,5 | ✅ |
| `on-color` / `danger` (deslize) | `#FFFFFF` | `#B42318` | 6,57:1 | 4,5 | ✅ |
| `on-color` / `action-edit` | `#FFFFFF` | `#3D424D` | 10,07:1 | 4,5 | ✅ |
| `border-field` / `surface-sunken` (I-05) | `#6B7180` | `#F4F5F7` | 4,48:1 | 3,0 | ✅ (era 1,31) |
| `border-field` / `surface` | `#6B7180` | `#FFFFFF` | 4,88:1 | 3,0 | ✅ |
| `focus-ring` / `background` | `#16181D` | `#F4F5F7` | 16,28:1 | 3,0 | ✅ |
| `border` / `background` (cartão, item, botão `secondary`) | `#E3E5EA` | `#F4F5F7` | 1,16:1 | — | decorativo (o alvo tem texto) |
| Desativado (`opacity.disabled`) | — | — | — | isento (1.4.3) | anunciado como desativado |

**Cores das listas, tema claro** (o círculo concluído agora fica sobre `surface`, I-12)

| Cor | `on-color` / `fill` | `accent` / `surface` |
|---|---|---|
| Azul | 6,33:1 ✅ | 6,33:1 ✅ |
| Verde | 5,04:1 ✅ | 5,04:1 ✅ |
| Laranja | **4,50:1** ✅ (no limite) | 4,50:1 ✅ |
| Roxo | 6,11:1 ✅ | 6,11:1 ✅ |
| Rosa | 5,38:1 ✅ | 5,38:1 ✅ |

### 3.2 Tema escuro (proposta)

| Par | Frente | Fundo | Contraste | Mínimo | OK |
|---|---|---|---|---|---|
| `text` / `background` | `#EDEEF2` | `#101216` | 16,17:1 | 4,5 | ✅ |
| `text` / `surface` | `#EDEEF2` | `#1A1D23` | 14,56:1 | 4,5 | ✅ |
| `text` / `fill-subtle` (dica) | `#EDEEF2` | `#2C3039` | 11,40:1 | 4,5 | ✅ |
| `text-secondary` e `text-done` / `surface` | `#A3A9B5` | `#1A1D23` | 7,15:1 | 6,0 | ✅ |
| `text-secondary` / `background` | `#A3A9B5` | `#101216` | 7,95:1 | 4,5 | ✅ |
| `text-secondary` / `fill-subtle` (selo) | `#A3A9B5` | `#2C3039` | 5,60:1 | 4,5 | ✅ |
| `text-inverse` / `surface-inverse` | `#16181D` | `#EDEEF2` | 15,32:1 | 4,5 | ✅ |
| `surface-inverse` / `background` | `#EDEEF2` | `#101216` | 16,17:1 | 3,0 | ✅ |
| `danger-text` / `surface` | `#CF726B` | `#1A1D23` | 5,04:1 | 4,5 | ✅ (`red-700` daria 2,57:1 ❌) |
| `danger-text` / `background` ("Esvaziar lixeira"; DO-4) | `#CF726B` | `#101216` | 5,60:1 | 4,5 | ✅ |
| `on-color` / `danger` · `action-edit` | `#FFFFFF` | `#B42318` · `#3D424D` | 6,57 · 10,07:1 | 4,5 | ✅ |
| `border-field` / `surface-sunken` · `surface` | `#6B7180` | `#101216` · `#1A1D23` | 3,84 · 3,46:1 | 3,0 | ✅ |

Cores das listas no escuro: sem mudança em relação ao DO-1 (`accent` ≥ 5:1 sobre a superfície; `on-color`/`fill` igual ao claro). Decisões da proposta escura do DO-1 continuam valendo (sem preto e branco puros; `fill` igual nos dois temas; botão principal invertido).

## 4. Tipografia

Fonte do sistema: **não definir `fontFamily`** (Roboto no Android, San Francisco no iOS). Protótipo: `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`. px no protótipo = dp/pt no app. O app respeita o tamanho de fonte do sistema.

### 4.1 Primitivos
| Token | Valor |
|---|---|
| `font.weight.regular` | 400 |
| `font.weight.semibold` | 600 |
| `font.weight.bold` | 700 |
| `font.tracking.tight` | -0,5px |
| `font.tracking.wide` | 0,6px (só `text.overline`, fora de uso) |

### 4.2 Estilos de texto (todas as alturas de linha agora **decididas**)

| Token | Tamanho / linha | Peso | Onde (DO-2) |
|---|---|---|---|
| `text.title` | 28 / 34 | bold, `tracking.tight` | **Único título de tela** (I-01): "Minhas listas", nome da lista no cabeçalho, "Nova lista" |
| `text.headline` | 17 / 22 | semibold | Nome da lista no cartão e na prévia; nome no cabeçalho **compacto** |
| `text.body` | 16 / 22 | regular | Texto do item; todos os campos de texto (novo item, Nome, edição; I-09) |
| `text.button` | 16 / 22 | semibold | Botão principal |
| `text.callout` | 15 / 20 | regular | Contagem de listas do Início, estados vazios, linha "tudo concluído", texto do aviso, texto da dica |
| `text.callout-strong` | 15 / 20 | semibold | Botões de texto, `secondary`, "Apagar", "Desfazer", "Entendi", ações do deslize, título "Concluídos (n)" |
| `text.footnote` | 14 / 20 | regular | Linha de contagem (cartão, prévia, cabeçalho), linha "pode trocar" da Nova lista, contador do nome |
| `text.label` | 14 / 20 | semibold | Rótulos Nome, Cor, Ícone, Prévia |
| `text.caption-strong` | 13 / 18 | semibold | Selo "Modo foco" |
| `text.caption` | 13 / 18 | regular | **Fora de uso** (era a dica do rodapé, removida pela PO-008) |
| `text.overline` | 13 / 18 | semibold, maiúsculas, `tracking.wide` | **Fora de uso**: "Concluídos (n)" virou botão e passa a `text.callout-strong` em caixa normal (mais legível e com área de toque própria) |

Removidos: `text.display` 30/36 (I-01) e `text.input-lg` 17 (I-09).

## 5. Espaçamento

### 5.1 Escala (sem valores fora dela; I-07 decidido)

| Token | Valor | Usos principais |
|---|---|---|
| `space.3xs` | 2 | Gap nome ↔ contagem (cartão, prévia, cabeçalho) |
| `space.2xs` | 4 | Gap ícone ↔ texto em botões; padding vertical do item; gap do selo; padding direito do aviso e do "Apagar" |
| `space.xs` | 8 | Gaps de rótulo ↔ campo, entre itens, campo ↔ "+", grade de ícones, rótulo ↔ prévia; zona inerte da linha; barras com teclado aberto |
| `space.sm` | 12 | **Topo e base das telas** (somado à área segura); gap ladrilho ↔ texto; gap entre cartões e entre amostras; padding direito do item |
| `space.md` | 16 | Padding de cartão, dica, campo e aviso; padding lateral da barra da lista |
| `space.lg` | 20 | Margem lateral das telas (`space.screen`); recuo do texto das ações do deslize |
| `space.xl` | 24 | Gap entre blocos da Nova lista; fim da área rolável; padding vertical da linha "tudo concluído" |
| `space.2xl` | 32 | **DO-4:** distância mínima entre o conteúdo comum e uma ação de apagar no fim da tela (prévia → "Apagar lista"; último cartão → "Esvaziar lixeira") |
| `space.3xl` | 48 | Estado vazio (Início e lista) |

Alias: `space.screen` = `space.lg` (20).

### 5.2 Como os valores fora da escala foram resolvidos (I-07)

| Valor antigo | Onde | Novo |
|---|---|---|
| 6 | Gap do selo; padding vertical do item | `space.2xs` (4) |
| 10 | Gap campo ↔ "+"; grade de ícones; rótulo ↔ prévia | `space.xs` (8) |
| 10 | Padding horizontal do campo de edição | `space.sm` (12) |
| 14 | Gap ladrilho ↔ texto; padding direito do item; gap das amostras; padding direito de "Sair da lista" | `space.sm` (12) |
| 22 | Recuo do texto das ações do deslize | `space.lg` (20) |
| 28 | Gap entre blocos da Nova lista | `space.xl` (24) |
| 28 / 32 | Base das barras inferiores | área segura + `space.sm` (I-08) |
| 44 / 56 | Topo das telas | área segura + `space.sm` (I-08) |
| 56 | Estado vazio da lista | `space.3xl` (48) |

### 5.3 Área segura (I-08)

| Token | App | Protótipo (quadro 390 × 844) |
|---|---|---|
| `safe.top` | `useSafeAreaInsets().top` (barra de status) | 44 (simulação) |
| `safe.bottom` | `useSafeAreaInsets().bottom` | 20 (simulação do indicador de início) |

- **Topo de todas as telas:** `safe.top` + `space.sm` → no protótipo, 56 nas três telas (o Início já usa 56; Lista e Nova lista passam de 44 para 56).
- **Base de todas as barras inferiores:** `safe.bottom` + `space.sm` → no protótipo, 32 nas três (a da lista passa de 28 para 32).
- **Com o teclado aberto:** a área segura de baixo fica sob o teclado; a barra usa `space.xs` em cima e embaixo (ver [barra inferior](organismos/barra-inferior.md)).

## 6. Raios (I-06 decidido)

| Token | Valor | Onde |
|---|---|---|
| `radius.sm` | 10 | Campo de edição; ladrilho `md` (36); botões `text`, `secondary`, `text` tom `danger`, "Desfazer" (fundo do pressionado/foco) |
| `radius.md` | 14 | Item, campos de texto, ladrilho `lg` (44), "+", opção de ícone, **botão principal** (era 16), aviso, cartão de dica |
| `radius.xl` | 18 | Cartão de lista e prévia |
| `radius.full` | metade da altura | Círculo de concluir, selo, amostra de cor |

Removido: `radius.lg` 16. Saíram os valores soltos 11 e 12.

## 7. Bordas, anéis, foco e sombras

| Token | Valor | Onde |
|---|---|---|
| `border.hairline` | 1 | Cartão, item, campo em repouso, opção de ícone, botão `secondary`, divisórias |
| `border.thick` | 2 | Círculo pendente, campo de edição, **campo em foco** |
| `ring.selected.gap` | 3 | Folga da amostra selecionada (`color.ring-gap`) |
| `ring.selected.width` | 2 | Anel da amostra selecionada (`color.list.<cor>.accent`) |
| `focus.ring.width` | 2 | **Novo (I-14 decidido).** Anel de foco de teclado/controle, em `color.focus-ring` |
| `focus.ring.offset` | 2 | Distância do anel ao elemento; o raio do anel = raio do elemento + 2 |

**Sombras:** nenhuma. O aviso se separa da lista pelo fundo invertido (16:1), não por sombra.

## 8. Tamanhos

| Token | Valor | Onde |
|---|---|---|
| `size.touch-min` | 44 | **Área de toque mínima** de tudo que é tocável |
| `size.frame` | 390 × 844 | Quadro do protótipo |
| `size.frame-min` | 360 × 640 | **Novo.** Tela de referência para medir o pior caso com teclado (Android pequeno) |
| `size.control-md` | 48 | Campo de novo item, campo Nome (I-09), botão "+" (48 × 48), altura mínima do aviso |
| `size.control-xl` | 56 | Botão principal; altura da opção de ícone |
| `size.item-min` | 54 | Altura mínima da linha de item (= 44 + 2 × `space.2xs` + 2 × `border.hairline`); era 58 |
| `size.check-target` | 52 | **Novo.** Largura do alvo do círculo (44 + a margem esquerda de `space.xs`, que sem isso seria área morta) |
| `size.tile-lg` | 44 | Ladrilho do cartão e da prévia |
| `size.tile-md` | 36 | Ladrilho do cabeçalho (normal e compacto) |
| `size.check` | 24 | Círculo de concluir |
| `size.swatch` | 44 | Amostra de cor |
| `size.chip` | 30 | Selo "Modo foco" |
| `size.edit-min-width` | 160 | **Novo.** Largura mínima do campo de edição com "Apagar" ao lado; abaixo disso, "Apagar" vai para baixo (UX-A) |
| `size.progress` | 6 | **Fora de uso** (barra de progresso fora do MVP) |
| `icon.size.xs` | 14 | Cadeado do selo |
| `icon.size.sm` | 18 | Ações do deslize, "Apagar" da edição, **check do círculo** (era 14 com traço 3; com traço 2 a 14 ficaria fino demais) |
| `icon.size.md` | 20 | Chevrons (cartão, "Concluídos"), ícone no ladrilho de 36, "+" do botão principal |
| `icon.size.lg` | 22 | Ícone no ladrilho de 44, voltar de "Sair da lista", "+" do adicionar |
| `icon.size.xl` | 24 | Ícones da grade de seleção |
| `icon.stroke` | 2 | **Todos** os ícones (I-10 decidido). Removido `icon.stroke-bold` |

Removidos: `size.control-sm` 40 (o campo de edição agora tem altura derivada, multilinha) e `size.control-lg` 52 (I-09).

## 9. Movimento, gestos, opacidade e tempo

| Token | Valor | Onde |
|---|---|---|
| `duration.instant` | 0 | Troca do cabeçalho normal ↔ compacto; entrada e saída da dica; item chegando a "Concluídos"; recolher/abrir a seção |
| `duration.fast` | 150ms | Aviso entrando e saindo (só opacidade); **DO-4:** cartão saindo da lixeira (restaurar, apagar de vez) e cartão devolvido entrando no Início ("Desfazer"), só opacidade |
| `duration.swipe` | 180ms | Item abrindo/voltando após o deslize; aviso saindo pelo deslize |
| `duration.done-exit` | 250ms | **Novo.** Saída do item que mudou de seção (opacidade 1 → 0 e altura → 0 juntas) |
| `duration.done-hold` | 1000ms | **Novo.** Tempo que o item marcado/desmarcado fica no lugar; recomeça a cada nova marcação (UX-A D10) |
| `duration.tap-guard` | 300ms | **Novo (DO-4).** Depois de "Restaurar" ou "Apagar de vez" na lixeira, os toques nos cartões são ignorados por esse tempo, para o cartão que sobe não "herdar" um toque duplo (UX-E L11) |
| `duration.toast` | 8000ms (mínimo) | **Novo.** Tempo do aviso: o maior entre 8 s e o "Tempo para agir" do Android; pausa enquanto o dedo está no aviso; **sem limite com leitor de tela ativo** (UX-A D1) |
| `easing.standard` | `cubic-bezier(0.25, 0.1, 0.25, 1)` | Todas as transições (= `ease` do CSS; no RN, `Easing.bezier(0.25, 0.1, 0.25, 1)`, **não** `Easing.ease`, que é outra curva) |
| `gesture.swipe.slop` | 8 | Deslocamento mínimo para começar um deslize (item e aviso) |
| `gesture.swipe.threshold` | 56 | Ao soltar, abre o item / dispensa o aviso se passou disso |
| `gesture.swipe.open` | 96 | Posição do item aberto |
| `gesture.swipe.max` | 140 | Limite do arrasto do item |
| `opacity.pressed` | 0,7 | **Decidido (I-14).** Pressionado de **todo** tocável, nos dois sistemas (sem *ripple*, para um só comportamento) |
| `opacity.disabled` | 0,4 | **Decidido (I-04).** Desativado de verdade: não recebe toque e é anunciado ("desativado"/"esmaecido") |

Removido: `opacity.inactive` 0,5 (o "+" com campo vazio passa a desativado de verdade).

### 9.1 Reduzir movimento
Android "Remover animações" / iOS "Reduzir movimento" (`AccessibilityInfo.isReduceMotionEnabled`):

| Token | Com reduzir movimento |
|---|---|
| `duration.fast`, `duration.swipe`, `duration.done-exit` | 0 (vai direto ao estado final) |
| `duration.done-hold` | **Mantém 1000ms** (é o que torna a marcação perceptível; UX-A §4.4) |
| `duration.toast` | Mantém |
| `duration.tap-guard` | **Mantém 300ms** (protege contra toque duplo, não é animação) |

### 9.2 Pressionado e foco (regra para todo tocável)
- **Pressionado:** `opacity.pressed` no elemento inteiro, só enquanto o dedo está nele. Dentro de área rolável, não mostrar pressionado se o gesto virar rolagem ou deslize (no RN, `Pressable` dentro de `ScrollView` já cancela).
- **Foco:** anel `focus.ring.width` em `color.focus-ring`, afastado `focus.ring.offset`, visível só com teclado físico, controle por botão ou D-pad (no protótipo, `:focus-visible`). Leitores de tela desenham o próprio indicador: não desenhar o anel por cima.
- **Desativado:** `opacity.disabled` + `disabled` de verdade + estado anunciado.
- Tabela por componente: [padroes.md §10](padroes.md#10-estados-de-pressionado-foco-e-desativado).
