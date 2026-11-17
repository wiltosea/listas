# Assets: ícones, fontes, imagens e licenças

> **Status:** atualizado no **DO-4 (2026-11-16)**. A versão dos ícones está **decidida pelo usuário**: caminho A, `lucide-react-native` com versão exata fixada, hoje **1.69.0** (D-032, 2026-11-05; CLAUDE.md "Plataforma e stack"). A lixeira é `trash`. Os três lugares estão na mesma versão desde 2026-11-16: o app (`mobile/`, pacote), o protótipo (UI-0) e `assets/icons/` com o `LICENSE` (UI-0b).
> Quem adiciona ou troca arquivos no projeto é o responsável pela implementação (`dev-react-native` / `designer-ui`), não o `design-ops`.

## 1. Ícones das listas

Os 10 ícones da D-008 / D-032. Arquivos em `assets/icons/`, SVG 24 × 24, traço 2, cabeçalho `@license lucide-static v1.69.0 - ISC`.

| Id no protótipo | Nome na tela | Arquivo / nome Lucide | Componente em `lucide-react-native` 1.69.0 | Mudou em relação à antiga 0.460.0? |
|---|---|---|---|---|
| `carrinho` | Carrinho | `shopping-cart` | `ShoppingCart` | sim, redesenhado (rodas maiores, cesto em duas partes) |
| `maleta` | Maleta | `briefcase` | `Briefcase` | não |
| `aviao` | Avião | `plane` | `Plane` | não |
| `livro` | Livro | `book-open` | `BookOpen` | sim, redesenhado (lombada mais longa, curvas diferentes) |
| `casa` | Casa | `house` | `House` | só arredondamento (`5.999` → `6`), visualmente igual |
| `coracao` | Coração | `heart` | `Heart` | sim, redesenhado (ponta inferior arredondada) |
| `haltere` | Haltere | `dumbbell` | `Dumbbell` | sim, espelhado |
| `formatura` | Estudos | `graduation-cap` | `GraduationCap` | não |
| `remedio` | Remédio | `pill` | `Pill` | não |
| `presente` | Presente | `gift` | `Gift` | sim, redesenhado (laço menor, caixa mais larga) |

**Estado em 2026-11-16 (DO-4, conferido):**
- **App:** pacote `lucide-react-native` 1.69.0, versão exata.
- **Protótipo:** `Main.dc.html` com os ícones da 1.69.0 (UI-0, 2026-11-16, conferido por script pelo `designer-ui`; comentário na l. 506).
- **`assets/icons/`:** **trocado para a 1.69.0 pela UI-0b em 2026-11-16** (`designer-ui`). Os 10 SVGs vêm do pacote oficial `lucide-static@1.69.0`, com o cabeçalho `@license lucide-static v1.69.0 - ISC`, e foram conferidos por script contra o pacote do app e o protótipo, sem diferença de desenho. Conferido no DO-4: os 10 arquivos têm o cabeçalho da 1.69.0 e o `LICENSE` é idêntico, byte a byte, ao de `mobile/node_modules/lucide-react-native/LICENSE`.
- A pasta tem só os 10 ícones de lista, sem `trash.svg` nem os outros ícones de interface (a UI-0b não pedia). Os ícones de interface vêm do pacote no app e da mesma geometria 1.69.0 no protótipo. Se um dia for preciso ter os SVGs de interface em `assets/icons/` (ex.: para a loja ou para a tela "Sobre"), eles saem do mesmo `lucide-static@1.69.0`.

## 2. Ícones de interface

Todos Lucide 1.69.0, traço 2 (I-10). Mesmo nome no protótipo e no app.

| Uso | Lucide / componente | Onde (MVP e MVP-2) |
|---|---|---|
| Voltar | `chevron-left` / `ChevronLeft` | "Sair da lista"; **novo uso (DO-4):** saída de "Editar lista" e saída da lixeira |
| Abrir (cartão) | `chevron-right` / `ChevronRight` | Cartão do Início, prévia; seção "Concluídos" recolhida |
| Seção aberta | `chevron-down` / `ChevronDown` | Seção "Concluídos" aberta |
| Adicionar | `plus` / `Plus` | "Nova lista", "+" do novo item |
| Concluído | `check` / `Check` | Círculo concluído |
| Modo foco | `lock` / `Lock` | Selo |
| Editar | `pencil` / `Pencil` | Deslize "Editar"; **novo uso (DO-4):** botão "Editar lista" do cabeçalho |
| Apagar / lixeira | `trash` / `Trash` | Deslize "Apagar", "Apagar" da edição; **novos usos (DO-4):** "Apagar lista", acesso "Lixeira" no Início (em cor neutra), "Apagar de vez", "Esvaziar lixeira" |

`trash-2` **não existe** na 1.69.0 (o `trash` atual já tem as duas linhas internas) e não deve ser usado. O `inbox` da variante de teste está fora deste inventário ([prototipo-de-teste](../prototipo-de-teste/caixa-de-entrada.md)).

**Nenhum ícone novo no MVP-2:** `pencil` e `trash` já existiam; só ganharam usos novos.

## 3. Estratégia de ícones: caminho A (decidido)

> **Decidido pelo usuário em 2026-11-05 (D-032).** Até o DO-3 este capítulo apresentava dois caminhos (A: pacote atual com versão fixa; B: manter a 0.460.0). O usuário escolheu o **A**, que era a recomendação do DO-1. O caminho B saiu; o registro da comparação fica no [histórico](../historico.md) (DO-1 e DO-2).

| Ponto | Regra |
|---|---|
| Pacote no app | `lucide-react-native`, **versão exata** no `package.json` (sem `^` nem `~`); hoje 1.69.0. Dependência *peer*: `react-native-svg` |
| Protótipo | Mesma versão do app (geometria do `lucide-static` igual) |
| `assets/icons/` | Mesma versão do app: SVGs do `lucide-static` e o `LICENSE` do pacote. Na 1.69.0 desde a UI-0b (2026-11-16) |
| Lixeira | `trash` |
| Atualizar a versão | Mudança de design, não de dependência: o `design-ops` compara os desenhos (como no DO-1, §1), registra no histórico e só então o app, o protótipo e `assets/icons/` sobem juntos. Atualização automática (Dependabot/Renovate) não pode subir a Lucide sozinha |
| Licença | ISC + trecho MIT do Feather (§6) |

### Regras de uso

| Regra | Valor |
|---|---|
| Grade | 24 × 24 |
| Tamanhos | `icon.size.xs` 14 · `sm` 18 · `md` 20 · `lg` 22 · `xl` 24 ([tokens §8](../tokens.md#8-tamanhos)) |
| Tamanho em botões com texto (**DO-4**) | Chevrons de navegação (`chevron-left`): `lg` 22. Ícones de ação ao lado do texto (`pencil`, `trash`): `sm` 18. Ver [botão](../atomos/botao.md) |
| Traço | `icon.stroke` = 2; no app, `absoluteStrokeWidth` **desligado** (o traço escala com o tamanho, como no protótipo) |
| Cor | Herdada do token de texto do contexto (`color` = `t.color.…`); nunca hex solto |
| Acessibilidade | Sempre decorativo (`accessible={false}`); o rótulo fica no componente pai |
| Nome no código | Nome Lucide em `kebab-case` nos dados (ex.: `shopping-cart`); componente `PascalCase` só na camada de UI. O id em português do protótipo (`carrinho`) **não** vai para o banco: guardar o nome Lucide (decisão final do `dev-banco-dados`) |

## 4. Fontes
- **Nenhum arquivo de fonte.** Fonte do sistema: Roboto (Android) e San Francisco (iOS). Não definir `fontFamily`.
- Licença: não se aplica (fontes do sistema operacional).
- Medições de largura de texto (DO-2 e DO-4) usam a Roboto variável do repositório oficial do Google Fonts (`ofl/roboto`), baixada só para medir, fora do projeto.

## 5. Imagens
- O protótipo **não usa** imagens raster nem ilustrações. O MVP-2 também não (lixeira vazia e Início vazio são só texto).
- Futuras (não especificadas ainda): ícone do app e *splash* (dependem do nome do app, P-03) e capturas para a loja (`release-mobile`). Especificação quando houver demanda.

## 6. Licenças e aviso obrigatório

| Asset | Versão | Licença | Obrigação |
|---|---|---|---|
| `lucide-react-native` (app) | 1.69.0 | ISC + MIT (ícones derivados do Feather) | Manter o aviso de copyright e a licença junto ao app (tela "Sobre", PO-004), **com o trecho MIT do Feather**: o `LICENSE` da 1.69.0 lista os ícones derivados do Feather, e entre eles estão `check`, `chevron-left`, `chevron-right`, `lock`, `plus` e `trash`, que usamos na interface (D-032) |
| SVGs em `assets/icons/` | `lucide-static` 1.69.0 (desde 2026-11-16, UI-0b) | ISC + MIT (mesmo `LICENSE`) | Mesmo aviso. O `assets/icons/LICENSE` é idêntico ao do pacote do app (conferido no DO-4) |

Texto do aviso para a tela "Sobre" (rascunho para o `ux-writer`/PO-004; copiar o `LICENSE` do pacote na versão fixada):
- "Ícones: Lucide (lucide.dev), licença ISC. Copyright (c) Lucide Icons and Contributors. Parte dos ícones deriva do Feather, licença MIT, Copyright (c) 2013-present Cole Bemis."

Até 2026-11-16 o `assets/icons/LICENSE` era o da 0.460.0 ("Cole Bemis 2013-2022 … Lucide Contributors 2022", sem o MIT separado); foi trocado na UI-0b.

## 7. Onde ficam (app)

| Tipo | Onde |
|---|---|
| Ícones | Pacote `lucide-react-native` (sem arquivos locais no app); `assets/icons/` fica como referência de design |
| Licenças de terceiros | Texto na tela "Sobre"; cópia dos `LICENSE` em `assets/licenses/` (nome sugerido: `lucide.txt`), quando a PO-004 for feita |
| Ícone do app / *splash* | `assets/app/` (a especificar) |

## 8. Fontes consultadas
- 2026-11-05: registro do npm, [lucide-react-native](https://registry.npmjs.org/lucide-react-native) (1.69.0, ISC; *peer* `react-native-svg` ^12–^15); pacote publicado em [unpkg.com/lucide-react-native@1.69.0](https://unpkg.com/lucide-react-native@1.69.0/) (`dist/cjs/icons/*.js` e `LICENSE`).
- 2026-11-16 (DO-4): `assets/icons/*.svg` (cabeçalho), `cmp` entre `assets/icons/LICENSE` e `mobile/node_modules/lucide-react-native/LICENSE` (idênticos), comentário de versão em `prototipo/Main.dc.html` l. 506.
