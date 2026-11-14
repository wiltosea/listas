# Assets: ícones, fontes, imagens e licenças

> **Status:** inventário do estado atual + estratégia de ícones em **dois caminhos** (§3, DO-2), com a recomendação do DO-1 como proposta (aguarda o usuário junto com a escolha do framework, Q7). Verificação feita em 2026-11-05.
> Quem adiciona ou troca arquivos no projeto é o responsável pela implementação (`dev-react-native` / `designer-ui`), não o `design-ops`.

## 1. Ícones das listas

Os 10 ícones da D-008. Arquivos em `assets/icons/`, SVG 24 × 24, traço 2, cabeçalho `@license lucide-static v0.460.0 - ISC`.

| Id no protótipo | Nome na tela | Arquivo / nome Lucide | Componente em `lucide-react-native` 1.69.0 | Nome existe em 1.69.0? | Desenho igual ao v0.460.0? |
|---|---|---|---|---|---|
| `carrinho` | Carrinho | `shopping-cart` | `ShoppingCart` | ✅ | ❌ **redesenhado** (rodas maiores, cesto em duas partes) |
| `maleta` | Maleta | `briefcase` | `Briefcase` | ✅ | ✅ idêntico |
| `aviao` | Avião | `plane` | `Plane` | ✅ | ✅ idêntico |
| `livro` | Livro | `book-open` | `BookOpen` | ✅ | ❌ **redesenhado** (lombada mais longa, curvas diferentes) |
| `casa` | Casa | `house` | `House` | ✅ | ≈ diferença só de arredondamento (`5.999` → `6`), visualmente igual |
| `coracao` | Coração | `heart` | `Heart` | ✅ | ❌ **redesenhado** (ponta inferior arredondada) |
| `haltere` | Haltere | `dumbbell` | `Dumbbell` | ✅ | ❌ **espelhado** (agora inclinado para o outro lado) |
| `formatura` | Estudos | `graduation-cap` | `GraduationCap` | ✅ | ✅ idêntico |
| `remedio` | Remédio | `pill` | `Pill` | ✅ | ✅ idêntico |
| `presente` | Presente | `gift` | `Gift` | ✅ | ❌ **redesenhado** (laço menor, tampa 1px mais alta, caixa mais larga) |

**Resposta à pendência do [framework.md §6.5](framework.md#65-regras-que-acompanham):** os **10 nomes continuam iguais** no `lucide-react-native` 1.69.0 (última versão, publicada em 2026-11-05). Mas **6 dos 10 desenhos mudaram** desde a v0.460.0 (5 de forma visível: carrinho, livro, coração, haltere, presente; casa só no arredondamento). Ou seja: usar o pacote atual dá ícones um pouco diferentes do protótipo.

Como foi verificado: existência de `dist/cjs/icons/<nome>.js` no pacote publicado (índice do unpkg) e comparação elemento a elemento (`path`, `circle`, `rect` e atributos) entre os SVGs de `assets/icons/` e o `__iconData` de cada ícone no pacote.

## 2. Ícones de interface

Hoje desenhados à mão no protótipo (I-10). Equivalentes Lucide para o app e para o protótipo:

| Uso | Lucide (1.69.0) | Geometria do protótipo igual à Lucide? |
|---|---|---|
| Voltar ("Sair da lista") | `chevron-left` / `ChevronLeft` | ✅ |
| Abrir (cartão) | `chevron-right` / `ChevronRight` | ✅ |
| Adicionar | `plus` / `Plus` | ✅ |
| Concluído | `check` / `Check` | ❌ (protótipo: traço próprio) |
| Modo foco | `lock` / `Lock` | ❌ (protótipo: cadeado menor) |
| Editar | `pencil` / `Pencil` | ❌ |
| Apagar | `trash` / `Trash` (caminho A) · `trash-2` (caminho B) | ❌ (o protótipo imita o antigo `trash-2`; **`trash-2` não existe mais** em 1.69.0: o `trash` atual já tem as duas linhas internas) |
| Seção "Concluídos" aberta (**novo, DO-2**) | `chevron-down` / `ChevronDown` | — (não existe no protótipo) |

## 3. Estratégia de ícones: dois caminhos (aguarda o usuário)

> **Status (DO-2, 2026-11-05):** a escolha da versão **não é do `design-ops`**: mexe no CLAUDE.md ("Lucide v0.460.0") e foi levada ao usuário pelo `lider-design` (plano PO-007-012 §8.5). A I-10 (todos os ícones de interface Lucide, traço 2) **está decidida** e vale nos dois caminhos. O DO-2 especifica os ícones **pelo nome**; só `trash`/`trash-2` muda de nome entre os caminhos.

| | **Caminho A** – pacote atual com versão fixa | **Caminho B** – manter a v0.460.0 |
|---|---|---|
| O quê | `lucide-react-native` com versão **exata** (hoje 1.69.0); protótipo e `assets/icons/` atualizados para a mesma versão (`lucide-static`) | Os 10 SVGs locais v0.460.0 continuam; ícones de interface também tirados do `lucide-static` 0.460.0; no app, componentes gerados a partir desses SVGs (`react-native-svg`) |
| Ícones de lista | 5 mudam de desenho (carrinho, livro, coração, haltere, presente) | Iguais aos de hoje |
| Lixeira | `trash` (já tem as duas linhas internas) | `trash-2` (existe na 0.460.0; equivale ao desenho do protótipo) |
| `chevron-down` (novo) | ✅ existe | ✅ existe |
| CLAUDE.md | Muda a versão registrada (sessão principal) | Sem mudança |
| Licença no "Sobre" | ISC + trecho MIT do Feather (§6) | ISC (aviso da 0.460.0) |
| Custo | Atualizar 17 SVGs e o protótipo uma vez | Gerar e manter componentes à mão; atualizar fica mais difícil |
| Recomendação do DO-1 (mantida como **proposta**) | ✅ recomendado | alternativa |

**Protótipo (UI-1/UI-2, conferido no DO-3):** sem decisão do usuário, o protótipo seguiu o **caminho B**, como manda o plano PO-007-012 §10.3. Os ícones de interface (`chevron-left`, `chevron-right`, `chevron-down`, `plus`, `check`, `lock`, `pencil`, `trash-2`) têm geometria idêntica à do `lucide-static` 0.460.0. O `inbox` da variante de teste também é 0.460.0, mas fica fora deste inventário ([prototipo-de-teste](../prototipo-de-teste/caixa-de-entrada.md)). A decisão A ou B continua com o usuário e precisa sair **antes da publicação para a F2**.

Conferido em 2026-11-05 (unpkg): `chevron-down`, `check`, `lock`, `pencil`, `plus`, `chevron-left`, `chevron-right`, `trash` e `trash-2` existem no `lucide-static` 0.460.0; `chevron-down` existe no `lucide-react-native` 1.69.0.

### Especificação do ícone novo (para quem implementa)
| Nome | Origem | Formato | Tamanho de uso | Onde |
|---|---|---|---|---|
| `chevron-down` | Lucide, mesma versão dos demais (A ou B) | SVG 24 × 24, traço 2 | `icon.size.md` (20) | Cabeçalho "Concluídos (n)" aberto |

### Regras de uso (valem nas duas opções)

| Regra | Valor |
|---|---|
| Grade | 24 × 24 |
| Tamanhos | `icon.size.xs` 14 · `sm` 18 · `md` 20 · `lg` 22 · `xl` 24 ([tokens §8](../tokens.md#8-tamanhos)) |
| Traço | `icon.stroke` = 2; no app, `absoluteStrokeWidth` **desligado** (o traço escala com o tamanho, como no protótipo) |
| Cor | Herdada do token de texto do contexto (`color` = `t.color.…`); nunca hex solto |
| Acessibilidade | Sempre decorativo (`accessible={false}`); o rótulo fica no componente pai |
| Nome no código | Nome Lucide em `kebab-case` nos dados (ex.: `shopping-cart`); componente `PascalCase` só na camada de UI. O id em português do protótipo (`carrinho`) **não** vai para o banco: guardar o nome Lucide (decisão final do `dev-banco-dados`) |

## 4. Fontes
- **Nenhum arquivo de fonte.** Fonte do sistema: Roboto (Android) e San Francisco (iOS). Não definir `fontFamily`.
- Licença: não se aplica (fontes do sistema operacional).

## 5. Imagens
- O protótipo **não usa** imagens raster nem ilustrações.
- Futuras (não especificadas ainda): ícone do app e *splash* (dependem do nome do app, PO-016) e capturas para a loja (`release-mobile`). Especificação quando houver demanda.

## 6. Licenças e aviso obrigatório

| Asset | Versão | Licença | Obrigação |
|---|---|---|---|
| Lucide (SVGs em `assets/icons/`) | `lucide-static` 0.460.0 | ISC | Manter o aviso de copyright e a licença junto ao app (tela "Sobre", PO-004) |
| `lucide-react-native` (proposta) | 1.69.0 | ISC + MIT (ícones derivados do Feather) | Mesmo aviso, **com o trecho MIT do Feather**: o `LICENSE` do pacote 1.69.0 lista os ícones derivados do Feather, e entre eles estão `check`, `chevron-left`, `chevron-right`, `lock`, `plus` e `trash`, que usamos na interface |

Texto do aviso para a tela "Sobre" (rascunho para o `ux-writer`/PO-004; copiar o `LICENSE` do pacote na versão fixada):
- "Ícones: Lucide (lucide.dev), licença ISC. Copyright (c) Lucide Icons and Contributors. Parte dos ícones deriva do Feather, licença MIT, Copyright (c) 2013-present Cole Bemis."

Observação: o `LICENSE` local (v0.460.0) diz "Cole Bemis 2013-2022 … Lucide Contributors 2022"; o de 1.69.0 diz "Lucide Icons and Contributors 2026" e separa o MIT. Se a proposta for aceita, trocar o `assets/icons/LICENSE` pelo da versão fixada.

## 7. Onde ficam (proposta para o app)

| Tipo | Onde |
|---|---|
| Ícones | Pacote `lucide-react-native` (sem arquivos locais no app); `assets/icons/` fica como referência de design e para o protótipo |
| Licenças de terceiros | Texto na tela "Sobre"; cópia dos `LICENSE` em `assets/licenses/` (nome sugerido: `lucide.txt`) |
| Ícone do app / *splash* | `assets/app/` (a especificar) |

## 8. Fontes consultadas (2026-11-05)
- Registro do npm: [lucide-react-native](https://registry.npmjs.org/lucide-react-native) (versão 1.69.0, ISC, publicada em 2026-11-05; *peer* `react-native-svg` ^12–^15).
- Pacote publicado: [unpkg.com/lucide-react-native@1.69.0](https://unpkg.com/lucide-react-native@1.69.0/) (`dist/cjs/icons/*.js` e `LICENSE`).
- SVGs locais: `assets/icons/*.svg` e `assets/icons/LICENSE` (`lucide-static` v0.460.0).
