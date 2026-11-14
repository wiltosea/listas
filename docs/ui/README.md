# Documentação de UI

Fonte da verdade visual do projeto. Dono: `design-ops`. Quem consome: `designer-ui` (protótipo) e `dev-react-native` (app).

> **Status:** DO-3 (2026-11-05). A documentação descreve o MVP revisado (D-020 a D-026; [UX-A](../ux/PO-007-012-dentro-da-lista.md), [UX-B](../ux/PO-009-011-inicio-e-nova-lista.md)) com as inconsistências I-01 a I-16 decididas, e **bate com o protótipo do UI-1**, salvo as divergências listadas em [Conferência do UI-1](#conferência-do-ui-1-do-3). As referências `l. N` apontam para `prototipo/Main.dc.html` na versão do UI-1/UI-2. A variante de teste da caixa de entrada (UI-2) está registrada à parte, **fora do design system** ([Protótipo de teste](#protótipo-de-teste-fora-do-design-system)). Independente de framework. Textos: [docs/conteudo/PO-007-012-textos-mvp.md](../conteudo/PO-007-012-textos-mvp.md).

## Índice

| Arquivo | Conteúdo | Status |
|---|---|---|
| [tokens.md](tokens.md) | Cores (claro e escuro), contrastes, tipografia, espaços, área segura, raios, bordas, foco, tamanhos, movimento e tempos | Claro: aplicado no UI-1 (cores e opacidades como variáveis; ver D3-1) · Escuro: **proposta** |
| [padroes.md](padroes.md) | Toque na linha, deslize, edição, desfazer, adição rápida, concluir, Concluídos e lote, dica, **teclado aberto (medições a 360 × 640)**, estados de pressionado/foco/desativado, **limites de caracteres**, composição | DO-2 |
| [frontend/framework.md](frontend/framework.md) | Análise de frameworks e recomendação | **Proposta** (aguarda o usuário, Q7) |
| [frontend/assets.md](frontend/assets.md) | Ícones (dois caminhos de versão da Lucide), fontes, imagens, licenças | Inventário: atual · Versão dos ícones: **aguarda o usuário** |
| [historico.md](historico.md) | Registro datado das mudanças | Ativo |

### Átomos (`atomos/`)
| Componente | Resumo |
|---|---|
| [Botão](atomos/botao.md) | Variações `primary`, `text` (e tom `danger`), `secondary`, `inverse`, `icon`, `swipe-action` |
| [Ícone](atomos/icone.md) | Ícones de lista e de interface, tamanhos e traço |
| [Ladrilho da lista](atomos/ladrilho-da-lista.md) | Quadrado colorido com o ícone da lista (44 e 36) |
| [Checkbox](atomos/checkbox.md) | Círculo de concluir, alvo de 44 |
| [Campo de texto](atomos/campo-de-texto.md) | Variações `default` (48) e `inline` (multilinha) |
| [Texto](atomos/texto.md) | Combinações de estilo e cor em uso |
| [Selo](atomos/selo.md) | "Modo foco" |
| [Barra de progresso](atomos/barra-de-progresso.md) | **Fora do MVP** (documentação mantida) |
| [Opção selecionável](atomos/opcao-selecionavel.md) | Amostra de cor e opção de ícone |

### Moléculas (`moleculas/`)
| Componente | Resumo |
|---|---|
| [Cartão de lista](moleculas/cartao-de-lista.md) | Cartão do Início sem barra, com pendentes; prévia igual |
| [Item da lista](moleculas/item-da-lista.md) | Alvos da linha, edição no lugar com "Apagar", deslize como atalho, transição de concluir |
| [Campo de novo item](moleculas/campo-novo-item.md) | Campo + "+", adição rápida |
| [Campo com rótulo](moleculas/campo-com-rotulo.md) | Rótulo + campo (Nome) |
| [Grupo de seleção](moleculas/grupo-de-selecao.md) | Cor e Ícone (opção única) |
| [Aviso com ação](moleculas/aviso-com-acao.md) | **Novo.** "Desfazer" (item e lote) |
| [Cartão de dica](moleculas/cartao-de-dica.md) | **Novo.** Dica de primeiro uso com "Entendi" |
| [Cabeçalho de seção](moleculas/cabecalho-de-secao.md) | **Novo.** "Concluídos (n)" recolhível |
| [Ações em lote](moleculas/acoes-em-lote.md) | **Novo.** "Desmarcar todos" e "Limpar concluídos" |

### Organismos (`organismos/`)
| Componente | Tela |
|---|---|
| [Início (lista de listas)](organismos/inicio-lista-de-listas.md) | Início |
| [Cabeçalho da lista](organismos/cabecalho-da-lista.md) | Dentro da lista (normal e compacto) |
| [Lista de itens](organismos/lista-de-itens.md) | Dentro da lista |
| [Formulário de nova lista](organismos/formulario-nova-lista.md) | Nova lista |
| [Barra inferior](organismos/barra-inferior.md) | As três |

## Como usar
- **`designer-ui`:** antes de mexer no protótipo, procure o componente aqui e use os tokens dele. Se precisar de um valor que não existe, peça ao `design-ops` (não crie hex ou medida nova). Ao passar o protótipo para variáveis CSS, use os nomes de [tokens.md §0](tokens.md#0-como-ler-e-como-usar).
- **`dev-react-native`:** implemente átomos → moléculas → organismos; leia só tokens semânticos (`t.color.…`, `t.space.…`). As seções "Acessibilidade" trazem papel, rótulo, estado e `accessibilityActions` de cada componente.
- **Todos:** "Proposta" quer dizer que ainda não foi aplicado nem decidido; "fora da escala" quer dizer valor real do protótipo que ainda não tem token (ver Inconsistências).
- Referências `l. N` apontam para linhas de `prototipo/Main.dc.html` na versão de 2026-11-05.

## Princípios
- Um token por decisão; componentes usam tokens, nunca valores soltos.
- O mesmo nome de token no protótipo (variável CSS) e no app (TypeScript). Ver [framework.md §6.3](frontend/framework.md#63-convenção-de-nomes-a-mesma-no-protótipo-e-no-app).
- Menos componentes, mais consistência: prefira variações a componentes novos.
- Tudo claro o bastante para o `designer-ui` aplicar sem adivinhar.
- Contraste AA conferido para cada par de cor em uso, nos dois temas; alvo de toque ≥ 44.
- Sem cor de alerta para atraso, sem culpa (visão §9).

## Decisões e pendências do DO-2
- **I1 (espaço com teclado):** medido a 360 × 640 dp; o cabeçalho novo deixa < 2 linhas com o aviso, então existe o **cabeçalho compacto** ([padroes §9.1](padroes.md#91-medição-de-dentro-da-lista-a-360--640-dp-sizeframe-min)).
- **Foco inicial na Nova lista:** condição atendida; a linha "pode trocar" fica visível com teclado ([padroes §9.2](padroes.md#92-medição-da-nova-lista-a-360--640-dp-condição-do-foco-inicial-plano-5)).
- **Limites de caracteres** de cada espaço, conferidos com o W-1: [padroes §11](padroes.md#11-limites-de-caracteres-e-medições).
- **Em aberto (não é do `design-ops`):** versão da Lucide (usuário; [assets §3](frontend/assets.md#3-estratégia-de-ícones-dois-caminhos-aguarda-o-usuário)); limite de 40 no nome e texto do contador (Q-A, PO); framework (P-01, usuário).

## Conferência do UI-1 (DO-3)
Conferido em 2026-11-05 com grep/sed no `prototipo/Main.dc.html`. **Bate com o DO-2:**
- Valores de cor e opacidade (variáveis CSS em `:root`).
- Tempos: 1000 / 250 / 8000 / 150 / 180 ms, com `ease` = `easing.standard`.
- Medidas do cabeçalho normal e compacto, do item (54, alvo de 52, 8 inertes), da edição (42 a 130, "Apagar" abaixo quando o campo ficaria com menos de 160), do aviso, da dica, da seção, do cartão sem barra e da prévia.
- Pressionado e foco em todos os tocáveis; "+" e "Criar" desativados de verdade; grupos com `radio`; foco inicial no nome.
- Textos do W-1 (com "Desmarcar todos" e a versão curta da linha "pode trocar"); "Escape salva"; C1.
- Ícones de interface Lucide 0.460.0 (caminho B, conforme o plano §10.3).

| # | Divergência ou limite | Onde | Tipo | Encaminhamento |
|---|---|---|---|---|
| D3-1 | **I-13 aplicada em parte:** cores e opacidades viraram variáveis CSS, mas espaços, raios, tipografia e tamanhos continuam em px literais (com os valores certos dos tokens). | `Main.dc.html` l. 14-41 e estilos inline | **Divergência sem motivo registrado** | `lider-design` decide se pede ao `designer-ui` completar as variáveis (`--space-*`, `--radius-*`, `--size-*`) ou aceita como está para a F2. A documentação **não** foi mudada |
| D3-2 | Centro do círculo a 25 do topo; a primeira linha do texto, a 26 (1 px). | l. 259 (padding 13) × l. 280 (padding 15) | Divergência pequena, sem motivo | Corrigir no protótipo (padding 14) ou aceitar; o app segue o documento (26) |
| D3-3 | Barra inferior sempre 12/32: o protótipo não simula o teclado, então o padding `space.xs`/`space.xs` com teclado e a área útil a 360 × 640 não são reproduzidos. | l. 298 | Limite do protótipo | Critério **[app]** |
| D3-4 | Ações em lote empilham por largura (`minmax(148px, 1fr)`), não pela escala de fonte. | l. 236 | Aproximação aceitável no navegador | O app segue a regra do documento ([ações em lote](moleculas/acoes-em-lote.md)) |
| D3-5 | Condição (a) do compacto: atendida com `ensureVisible` ao editar e ao adicionar, mas sem teclado simulado. | l. 677, 698-710, 724 | Limite do protótipo | Critério **[app]** ([cabeçalho da lista](organismos/cabecalho-da-lista.md)) |
| D3-6 | Leitor de tela: no navegador o item tem dois alvos (círculo e área "Editar item"), e os anúncios usam uma região viva única (`role="status"`, l. 69). | l. 69, 259, 280 | Limite do protótipo (web não tem `accessibilityActions`) | O app segue o documento: um elemento por item, com ações |
| D3-7 | "Reduzir movimento" simulado pela propriedade `movimento` (painel do canvas) e por `prefers-reduced-motion`. | l. 416, 536 | Além do DO-2 (pedido da UX-A §7.3) | Nada a fazer |

## Protótipo de teste (fora do design system)
| Arquivo | Conteúdo | Status |
|---|---|---|
| [prototipo-de-teste/caixa-de-entrada.md](prototipo-de-teste/caixa-de-entrada.md) | Variante da caixa de entrada (D-023, T2b da F2): cabeçalhos normal e compacto da variante, faixa de anotação, bloco da caixa no Início, folha "Mover para…", ícone `inbox` | **Só protótipo de teste (D-023), fora do MVP.** Não usar como padrão |

## Inconsistências

Encontradas no protótipo em 2026-11-05 (DO-1). **Todas decididas** pelo `lider-design` em 2026-11-05 (plano PO-007-012 §5), salvo a estratégia de ícones (versão), que está com o usuário. A coluna "Decisão" diz o que vale; o `designer-ui` aplica no UI-1. A coluna "Sugestão" fica como registro.

| # | Inconsistência | Onde | Sugestão de unificação | Decisão (DO-2) |
|---|---|---|---|---|
| I-01 | Dois tamanhos de título de tela: 30/36 (Início) e 28/34 (Lista, Nova lista) | l. 20, 73, 149 | Um só `text.title` 28/34 nas três telas, ou manter `display` só se o Início for intencionalmente maior (decisão visual) | **Decidido:** um só `text.title` 28/34 nas três telas; `text.display` sai |
| I-02 | Cinzas fora do CLAUDE.md: `#3D424D`, `#6B7180`, `#EDEEF2`, `#D5D8DF`, `#FAFAFB`. Todos receberam nome semântico em [tokens §2](tokens.md#2-cores-semânticas-claro-e-escuro). Sobram **4 níveis de texto** (`text`, `text-label`, `text-secondary`, `text-done`), e `#3D424D` faz 3 papéis de texto/ícone + o fundo de "Editar" | vários | Unificar `color.text-label` com `color.text-secondary` (6,21:1 no branco, 5,36:1 no selo): 3 níveis de texto, e `gray-700` fica só para `color.action-edit` | **Decidido:** `text-label` → `text-secondary`; texto concluído também usa esse valor (alias `text-done`); `gray-700` só em `action-edit` |
| I-03 | Texto concluído `#6B7180` com 4,68:1, sem folga sobre o AA | l. 393 | Já previsto no DO-2 (novo token com folga) | **Decidido** (UX-A D14): `text-done` 6,21:1 sobre `surface` |
| I-04 | Dois jeitos de "não dá para usar agora": "Criar e abrir lista" é desativado (opacidade 0,4); "+" fica a 0,5 mas continua ativo e sem efeito | l. 447, 477 | Um token `opacity.disabled` (0,4) e o mesmo comportamento nos dois (desativado de verdade, anunciado), ou o "+" sempre opaco; decisão da UX-A | **Decidido:** "+" e "Criar" desativados de verdade e anunciados, `opacity.disabled` 0,4; `opacity.inactive` sai |
| I-05 | Campo de texto pouco visível: borda `#D5D8DF` com 1,31:1 sobre o fundo do campo, e fundo do campo com 1,09:1 sobre a barra branca (WCAG 1.4.11 pede 3:1 para identificar o controle) | l. 134, 153 | `color.border-field` → `gray-500` `#6B7180` (4,48:1; sem primitivo novo), ou ao menos borda forte no foco. No escuro proposto já passa (3,84:1) | **Decidido:** `color.border-field` = `gray-500` (4,48:1); foco com borda grossa em `color.text` |
| I-06 | Raios demais: 10, 11, 12, 14, 16, 18 (+ círculos) | vários | Três níveis + círculo: `sm` 10, `md` 14, `xl` 18, `full`. "Sair da lista" 12 → `sm`; botão principal 16 → `md`; ladrilho 36 com 11 → `sm` | **Decidido:** `sm` 10, `md` 14, `xl` 18, `full`; botão principal 14; "Sair" e ladrilho 36 em `sm` |
| I-07 | Espaços fora da escala de 4/8: 6, 10, 14, 22, 28, 56 | [tokens §5.2](tokens.md#52-valores-fora-da-escala-usados-hoje-documentados-ver-i-07) | Arredondar para a escala conforme a tabela de tokens §5.2 | **Decidido:** tudo na escala ([tokens §5.2](tokens.md#52-como-os-valores-fora-da-escala-foram-resolvidos-i-07)) |
| I-08 | Topo das telas 56 (Início) e 44 (Lista, Nova lista); base 32 e 28 | l. 19, 58, 145, 47, 133, 189 | No app, área segura + `space.sm`; no protótipo, um valor só para topo e um para base | **Decidido:** topo `safe.top` + `space.sm`, base `safe.bottom` + `space.sm` (protótipo 56 / 32) |
| I-09 | Dois campos de texto de formulário com medidas diferentes: 48/16px (novo item) e 52/17px (Nome) | l. 134, 153 | Um só tamanho (48, `text.body`), salvo motivo de UX | **Decidido:** campo Nome = `default` 48 / `text.body` |
| I-10 | Ícones de interface desenhados à mão (check, cadeado, lápis, lixeira não são Lucide) e com traços variados (2; 2,2; 2,4; 3) | l. 49, 65, 97, 102, 110, 136 | Usar os Lucide de [assets.md §2](frontend/assets.md#2-ícones-de-interface) com `icon.stroke` 2 em todos | **Decidido:** Lucide, traço 2, `trash`/`trash-2` conforme o caminho. **Versão: aguarda o usuário** |
| I-11 | A prévia em Nova lista não é igual ao cartão real: fundo `#F4F5F7` (cartão: branco) e sem barra | l. 178 | Prévia = cartão `default` sem toque (fundo `color.surface`), para mostrar exatamente o que vai aparecer no Início | **Decidido:** prévia = cartão `default` sem toque |
| I-12 | Item concluído com fundo `#FAFAFB` sobre branco: 1,04:1, diferença praticamente invisível | l. 392 | Remover `color.surface-done` (usar `color.surface`) ou torná-lo perceptível; o estado já é dado pelo círculo, pelo riscado e pela seção | **Decidido:** `surface-done` sai |
| I-13 | Cores em hex soltos em todo o protótipo; o anel da amostra usa `#FFFFFF` fixo (quebra no tema escuro) | todo o arquivo; l. 458 | Passar para variáveis CSS (framework.md §6.6, passo 5); anel com `color.ring-gap` | **Decidido:** variáveis CSS com os nomes dos tokens; anel com `color.ring-gap`. **UI-1: aplicado em parte** (só cores e opacidades; ver D3-1) |
| I-14 | Sem estilo de pressionado e de foco (fica o padrão do navegador) | todos os tocáveis | Propostas `opacity.pressed` e `focus.ring` em [tokens §9](tokens.md#9-movimento-gestos-e-opacidade), a confirmar no DO-2 | **Decidido:** `opacity.pressed` 0,7 e `focus.ring` 2/2 para todo tocável ([padroes §10](padroes.md#10-estados-de-pressionado-foco-e-desativado)) |
| I-15 | Acessibilidade: o rótulo do cartão ("Abrir lista X") esconde o resumo do leitor de tela; Editar/Apagar não existem como ações acessíveis (só botões focáveis quando aberto) | l. 26, 96-103 | Rótulo com nome + resumo (UX-B/`ux-writer`); `accessibilityActions` no app (CLAUDE.md) | **Coberto** pela UX-B (C-1) e UX-A: rótulo nome + contagem; `accessibilityActions` no item |
| I-16 | Placeholder sem cor definida (padrão do navegador) | l. 134, 153 | `color.text-secondary` | **Decidido:** placeholder em `color.text-secondary` |
