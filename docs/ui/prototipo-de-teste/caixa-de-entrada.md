# Variante de teste: caixa de entrada

> ⚠️ **SÓ PROTÓTIPO DE TESTE (D-023), FORA DO MVP E FORA DO DESIGN SYSTEM.**
> Existe só no protótipo, para a tarefa T2b da pesquisa F2 ([plano PO-018](../../design/planos/PO-018-pesquisa-primaria-f2.md)). Nada daqui é padrão, nada vai para o app e nenhum componente do MVP pode depender disto. D-003 (modo foco) continua valendo sem exceção no MVP. Se a F2 levar o usuário a mudar D-003 (P-04), os componentes passam pelo fluxo normal (UX, `design-ops`) antes de entrar em `docs/ui/`.
> **Registro:** DO-3, 2026-11-05, conferido no protótipo do UI-2 com grep/sed. Fontes: [UX-C](../../ux/PO-018-variante-caixa-de-entrada.md) (V1 a V11, §6.2, §7.3); textos do W-2 em [docs/conteudo/pesquisa/PO-018-variante-caixa-de-entrada-textos.md](../../conteudo/pesquisa/PO-018-variante-caixa-de-entrada-textos.md); plano PO-007-012 §5.

## Como a variante é ligada
- Arquivo de entrada próprio: `prototipo/VarianteCaixaEntrada.dc.html`, que abre `Main` com `tela="lista"` e `variante="caixa"`. Ela abre direto dentro de "Viagem" (UX-C I5).
- Propriedade `variante` (`mvp` | `caixa`; padrão `mvp`). Com `mvp`, nada da variante aparece; a lista "Casa" (`variantOnly`) também só existe com `caixa`.
- Quadro próprio no `canvas.json`: "Variante de teste F2 (D-023) — só protótipo de teste, fora do MVP".
- Todo trecho da variante em `Main.dc.html` tem o comentário "SÓ PROTÓTIPO DE TESTE (D-023)".

## Ícone usado
| Nome | Origem | Conferência |
|---|---|---|
| `inbox` | Lucide **0.460.0** (`lucide-static`), traço 2 | Geometria idêntica ao SVG publicado (`polyline` + `path`), conferida em 2026-11-05. **Não** está em `assets/icons/` nem no inventário do MVP ([assets.md](../frontend/assets.md)) |

## Componentes (todos com tokens do MVP; nenhum token novo)

### 1. Cabeçalho da lista, variante (V1, V2)
`Main.dc.html` l. 132-174 (ramos `isVariant`).
- **Linha de navegação:** "Sair da lista" à esquerda; à direita, botão `text` "Caixa de entrada" com o ícone `inbox` (`icon.size.lg`), altura 44, margem direita −`space.xs`. Rótulo acessível: "Caixa de entrada, anotar algo para outra lista".
- **Selo "Modo foco"** sai da linha de navegação e vai para a **linha de contagem**, à direita (V2).
- **Medida:** a linha de contagem passa de 20 para 30 (altura do selo) → cabeçalho **+10** em relação ao MVP (151 com nome em 1 linha, contra 141). O plano previa "até +12".

### 2. Cabeçalho compacto da variante (V11; plano §5)
`Main.dc.html` l. 191-204.
- Uma linha de 44: "Sair da lista" à esquerda + botão "Caixa de entrada" à direita. **Ladrilho e nome ficam ocultos** enquanto o teclado está aberto; o nome continua como `h1` só para leitor de tela (`data-sr`).
- Altura igual à do compacto do MVP (padding `safe.top` + `space.xs` / `space.xs` → 61 no app). O espaço de itens não muda entre T2a e T2b.
- Ativado nas mesmas situações do MVP **e** com a faixa de anotação aberta (`compact = editingId || draftFocused || capOpen`, l. 1075).
- **Diferença deliberada em relação ao MVP:** a condição (b) do compacto do MVP ("nome sempre visível") **não vale aqui**, por decisão do `lider-design` (o botão da caixa precisa estar visível com o teclado aberto). É exceção só da variante de teste.

### 3. Faixa de anotação (V3, V4, V6)
`Main.dc.html` l. 305-319. Substitui a barra do novo item enquanto está aberta.

| Parte | Valor |
|---|---|
| Contêiner | Mesmo da barra `input`: `color.surface`, divisória superior, padding `space.sm` `space.md` 32 |
| Rótulo | `label` ligado ao campo: ícone `inbox` `icon.size.sm` + "Anotar na caixa de entrada", `text.label`, `color.text-secondary`, gap `space.2xs` |
| Campo | `default` (48), placeholder "Anote e aperte Enter…" |
| Botão | 48 × 48, `color.button-primary-bg`, ícone `check` em `color.button-primary-text`, rótulo "Guardar anotação"; desativado com campo vazio |
| Gaps | rótulo ↔ linha `space.2xs`; campo ↔ botão `space.xs` |
| Altura | 116 no protótipo (12 + 20 + 4 + 48 + 32); com teclado no app ≈ 88, **23 a mais que a barra do MVP** (65). A 360 × 640 com o compacto: 3 linhas de item (gestos) ou 2 (três botões) enquanto a faixa está aberta |

Enter, Escape, botão ou tocar fora guardam (texto vazio só fecha). Uma anotação por abertura; depois volta a barra do novo item, com o foco no campo se ele estava focado.

### 4. Aviso com ação, reaproveitado (V5)
Mesmo componente do MVP ([aviso com ação](../moleculas/aviso-com-acao.md)), com textos da variante: "Na caixa de entrada: {texto}", "Anotação movida para {lista}", "Anotação apagada: {texto}". No **Início** da variante, o aviso fica a 108 da base (acima do botão "Nova lista": 12 + 56 + 32 + 8), l. 113-119. **No MVP, o Início não tem aviso.**

### 5. Bloco da caixa no Início (V7, V9)
`Main.dc.html` l. 79-95. Fica no topo, acima dos cartões; **some quando está vazio**.

| Parte | Valor |
|---|---|
| Contêiner | `color.fill-subtle` (diferente do cartão branco: não é uma lista), `radius.xl`, padding `space.md` `space.md` `space.xs`, gap `space.xs` |
| Título | ícone `inbox` `icon.size.md` em `color.text-secondary` + título (`text.callout-strong`, `color.text`, `h2`) com rótulo acessível próprio |
| Anotação | Botão de linha: `color.surface`, borda `color.border`, `radius.md`, mínimo 54, padding 15 `space.md`, `text.body`, até 2 linhas com "…"; rótulo = texto; dica "Abre as opções para mover ou apagar" |
| "Ver todas" | botão `text`, aparece quando há mais anotações do que o bloco mostra |

### 6. Folha "Mover para…" (V8)
`Main.dc.html` l. 382-408.

| Parte | Valor |
|---|---|
| Fundo escurecido | `color.surface-inverse` com opacidade `opacity.disabled` (0,4), **sem token próprio**; toque fecha a folha |
| Folha | `color.surface`, raio `radius.xl` só em cima, padding `space.sm` `space.screen` 32, gap `space.xs`, altura máxima 80% da tela, rola |
| Título | "Mover para…", `text.headline`, recebe o foco ao abrir; ao lado, botão `text` "Fechar" |
| Texto da anotação | `text.body`, até 110 de altura com rolagem |
| Destino | Botão de linha: mínimo 56, `color.surface`, borda, `radius.md`, padding 9 `space.sm`, ladrilho `md` + nome (`text.headline`, 2 linhas + "…"); rótulo = nome da lista |
| Apagar | Separado por divisória; botão `text` tom `danger` com `trash-2`: "Apagar anotação" |
| Teclado | Escape fecha; `role="dialog"`, `aria-modal` |

Mover **não abre** a lista de destino; o aviso confirma.

## Fora do padrão do MVP (registro, sem correção)
| Ponto | Por que não vale para o MVP |
|---|---|
| Fundo escurecido com `surface-inverse` + `opacity.disabled` | Uso de um token de opacidade de "desativado" para outra função. Se uma folha modal entrar no MVP, criar `color.scrim` (decisão do `design-ops` nessa hora) |
| Paddings 15, 9 e 110 fixos na anotação e na folha | Valores derivados ou soltos, aceitáveis num protótipo de teste |
| Compacto sem o nome | Exceção à condição (b), decidida só para a variante |

## Diferenças em relação ao MVP (para conferir que nada vazou)
Conferido no DO-3: com `variante="mvp"` (padrão de `Main`, `Lista` e `NovaLista`), nenhum dos componentes 1 a 6 aparece; a lista "Casa" não existe; o compacto é o do MVP. Lista completa das diferenças: UX-C §6.2.
