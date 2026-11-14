# Arquitetura do app

- **Autor:** `tech-lead` · **Data:** 2026-11-05 · **Status:** proposta para a criação do projeto (PO-002). A parte de dados (§5) é **proposta**: a decisão final e o esquema definitivo são do `dev-banco-dados` (`docs/tecnico/banco-de-dados/`).
- **Entradas:** CLAUDE.md, D-031 a D-034 ([decisoes.md](../produto/decisoes.md)), [plano de design PO-007-012](../design/planos/PO-007-012-mvp-regras-revisadas.md) §5 e §11, [UX-A](../ux/PO-007-012-dentro-da-lista.md), [UX-B](../ux/PO-009-011-inicio-e-nova-lista.md), [W-1](../conteudo/PO-007-012-textos-mvp.md), [docs/ui/](../ui/README.md).
- **Decisões registradas:** [ADRs](adr/). **Plano das histórias:** [planos/PO-007-012-mvp.md](planos/PO-007-012-mvp.md). **Critérios [app]:** [planos/PO-007-012-criterios-app.md](planos/PO-007-012-criterios-app.md). **Comandos:** [comandos.md](comandos.md).

## 1. Visão geral

App pequeno (3 telas, ~20 componentes), offline, sem conta, sem rede e sem SDK de terceiros que envie dados. A arquitetura segue três ideias:

1. **O banco local é a única fonte da verdade.** Toda ação grava na hora (D-004/D-020), de forma **síncrona** e dentro de transação. A tela lê do banco; não existe cópia "mestre" em memória que precise ser salva depois.
2. **Regras de produto em funções puras** (`src/domain/`), testadas sem React Native: pré-seleção de cor e ícone (D-PO-04), textos de contagem, ordem dos itens, o que o desfazer devolve.
3. **Estado de tela só para o que é efêmero:** item em edição, item aberto pelo deslize, itens "segurados" 1 s depois de marcar, aviso com desfazer, dica visível. Nada disso precisa sobreviver ao app fechar (exceto o que já está no banco).

| Camada | Pasta | Dono | Depende de |
|---|---|---|---|
| Telas e navegação | `src/screens/`, `src/app/` | `dev-react-native` (esqueleto: `tech-lead`) | componentes, domínio, dados |
| Componentes (átomos, moléculas) | `src/components/` | `dev-react-native` | tema, ícones, a11y |
| Domínio (regras puras) | `src/domain/` | `dev-react-native` (tipos de dados com o `dev-banco-dados`) | nada |
| Dados (SQLite, repositórios, consultas vivas) | `src/data/` | `dev-banco-dados` | domínio (tipos) |
| Tema e tokens | `src/theme/` | `tech-lead` (esqueleto); valores vêm de `docs/ui/tokens.md` | nada |
| Acessibilidade e movimento | `src/a11y/` | `dev-react-native` | nada |
| Textos | `src/i18n/` | `dev-react-native` (textos do `ux-writer`) | nada |

## 2. Stack (resumo; detalhes nos ADRs)

| Item | Escolha | ADR |
|---|---|---|
| Base | **Expo SDK 58** (`expo` 58.0.x), React Native 0.88.1, React 19.3, TypeScript ~6.0 (versão do template), Nova Arquitetura | [0001](adr/0001-stack-expo-sdk-58.md) |
| Pastas nativas | **Não versionadas** (CNG: `npx expo prebuild` gera `android/` e `ios/`). O Mac gera o `ios/` lá | [0001](adr/0001-stack-expo-sdk-58.md) |
| Estilo | `StyleSheet` + tokens próprios (D-031) | [0001](adr/0001-stack-expo-sdk-58.md) |
| Navegação | React Navigation 7 (`native-stack`), sem *deep links* | [0002](adr/0002-navegacao-react-navigation.md) |
| Dados | `expo-sqlite` (API síncrona), SQL puro, migrações por `PRAGMA user_version` (**proposta**) | [0003](adr/0003-estado-e-dados-expo-sqlite.md) |
| Estado | Sem biblioteca: consultas vivas sobre o SQLite + `useReducer` na tela | [0003](adr/0003-estado-e-dados-expo-sqlite.md) |
| Gestos, animação, teclado | `react-native-gesture-handler` 3, `react-native-reanimated` 4, `react-native-keyboard-controller` (versões do SDK 58) | [0004](adr/0004-gestos-animacao-teclado.md) |
| Ícones | `lucide-react-native` **1.62.0** exata (D-032) | [0005](adr/0005-icones-e-politica-de-dependencias.md) |
| Qualidade | ESLint (`expo lint`) + Prettier + `tsc --noEmit`; Jest (`jest-expo`) + Testing Library; E2E com Maestro | [0006](adr/0006-ferramentas-de-qualidade.md) |

## 3. Estrutura de pastas

O app fica numa subpasta **`mobile/`** do repositório. Motivo: `docs/`, `prototipo/` e `assets/icons/` (referência de design) continuam separados do projeto; o Mac só precisa de `mobile/`; `node_modules` não se mistura com a documentação.

```
mobile/
  app.json                 # configuração Expo (nome, ids, plugins). Sem android/ e ios/ no git
  index.ts                 # registerRootComponent(App)
  eslint.config.js  .prettierrc  tsconfig.json  jest.config.js  .npmrc
  src/
    app/
      App.tsx              # providers: GestureHandlerRootView, SafeAreaProvider, KeyboardProvider,
                           #   ThemeProvider (tokens + reduzir movimento), abertura do banco, ErrorBoundary
      navigation.tsx       # RootStack (Inicio, Lista, NovaLista) e tipos das rotas
    screens/
      inicio/              # InicioScreen.tsx, CartaoLista (uso local se não for reutilizado)
      lista/               # ListaScreen.tsx, useListaController.ts (reducer), CabecalhoLista, ListaDeItens
      nova-lista/          # NovaListaScreen.tsx, FormularioNovaLista
    components/            # átomos e moléculas de docs/ui (Botao, Texto, Icone, Ladrilho, Checkbox,
                           #   CampoTexto, Selo, OpcaoSelecionavel, ItemDaLista, CampoNovoItem,
                           #   AvisoComAcao, CartaoDeDica, CabecalhoDeSecao, AcoesEmLote, BarraInferior)
    domain/                # tipos (ListColor, ListIcon, List, Item), preSelecao.ts, contagem.ts,
                           #   ordenacao.ts, desfazer.ts (tipos de ação desfazível) — sem import de RN
    data/                  # dev-banco-dados: db.ts (abrir, PRAGMAs, migrações), migrations/,
                           #   listas.ts, itens.ts, preferencias.ts, consultaViva.ts (useLiveQuery)
    theme/                 # tokens.ts, themes.ts, ThemeProvider.tsx, makeStyles.ts, index.ts
    a11y/                  # useReduceMotion, useScreenReader, anunciar(), focar(), tempoDoAviso()
    i18n/                  # pt-BR.ts (chaves do W-1), t(), plural(), cortarParaAnuncio()
    icons/                 # ÚNICO arquivo que importa lucide-react-native (10 de lista + 8 de interface)
  e2e/                     # fluxos Maestro (dono: qa-mobile)
```

Convenções:
- Testes ao lado do código (`preSelecao.test.ts`, `ItemDaLista.test.tsx`); testes de dados em `src/data/__tests__/`.
- Nomes de arquivos e código em inglês **ou** português, mas **um por pasta** (domínio e componentes seguem os nomes de `docs/ui/` e do glossário, em português; APIs de dados podem ser em inglês). Textos de tela **só** em `src/i18n/`, nunca literais em componentes.
- Componentes leem **só tokens semânticos** (`t.color.text`, `t.space.md`), nunca primitivos nem números soltos de cor (lint, §8).
- Importação de ícones só por `src/icons/` (troca de versão ou estratégia = 1 arquivo).

## 4. Navegação e modo foco ([ADR 0002](adr/0002-navegacao-react-navigation.md))

Pilha nativa com três rotas: `Inicio` (inicial), `Lista { listId: number }`, `NovaLista`. Sem abas, sem *drawer*, **sem `linking`** (nenhum *deep link* leva a uma lista).

**Invariante do modo foco (D-003):** a pilha é sempre `[Inicio]`, `[Inicio, Lista]` ou `[Inicio, NovaLista]`. Nunca existem duas listas na pilha.

| Ação | Implementação | Resultado |
|---|---|---|
| Tocar num cartão | `navigate('Lista', { listId })` | `[Inicio, Lista]` |
| "Nova lista" | `navigate('NovaLista')` | `[Inicio, NovaLista]` |
| Criar (botão ou Enter) | `replace('Lista', { listId })` | `[Inicio, Lista]`: voltar leva ao Início, não à Nova lista (D-009) |
| "Sair da lista" | `popTo('Inicio')` | `[Inicio]` |
| "Cancelar" / voltar na Nova lista | `goBack()` | `[Inicio]`, sem confirmação |

**Botão voltar do Android na tela da lista (ordem de prioridade):**
1. **Teclado aberto** → o sistema fecha o teclado e o app não recebe o voltar. O app escuta `keyboardDidHide`: se havia edição, **salva e fecha a edição** (UX-A C2/D7). Nunca existe edição aberta sem teclado.
2. **Item aberto pelo deslize** → `BackHandler` consome o evento e fecha o item (UX-A Dt3).
3. **Caso contrário** → sai para o Início (comportamento padrão da pilha). Antes de sair (`beforeRemove`): salva a edição (se houver) e descarta o aviso (a ação já está gravada; só o "Desfazer" deixa de existir).

**iOS:** na rota `Lista`, `gestureEnabled: false` (gesto de borda desligado; UX-A I4). Na `NovaLista`, gesto de voltar ligado (= Cancelar).
**Início ao abrir o app:** sempre o Início (não restaura a última lista aberta). Voltar do segundo plano mantém a tela onde estava.
**Transições:** padrão da plataforma; com "reduzir movimento", `animation: 'none'`.
**Voltar preditivo (Android 14+):** o `qa-mobile` testa os três casos acima com o gesto de voltar (ver critérios [app]).

## 5. Dados e estado ([ADR 0003](adr/0003-estado-e-dados-expo-sqlite.md); **proposta para o `dev-banco-dados`**)

### 5.1 Armazenamento
`expo-sqlite`, arquivo único no diretório privado do app, aberto com `openDatabaseSync` **antes do primeiro render**. PRAGMAs: `journal_mode = WAL`, `foreign_keys = ON`, `synchronous = FULL` (escritas são raras e pequenas; durabilidade máxima contra "fechar à força"). Migrações numeradas, aplicadas em ordem, controladas por `PRAGMA user_version`.

**Escritas síncronas** (`runSync`, `withTransactionSync`): quando a tela atualiza, o dado já está no disco. Isso atende "fechar o app à força logo depois e reabrir mostra o estado mais recente" (PO-007 crit. 4, PO-012 crit. 7) sem filas nem estados intermediários. Custo: < 1 ms por escrita num banco deste tamanho, no JS *thread*; aceitável.

### 5.2 Esquema inicial (proposta)

```sql
-- migração 1
CREATE TABLE lists (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,   -- nunca reaproveita id (ordem de criação = id)
  name            TEXT    NOT NULL CHECK (length(name) BETWEEN 1 AND 40),          -- D-033
  color           TEXT    NOT NULL CHECK (color IN ('blue','green','orange','purple','pink')),
  icon            TEXT    NOT NULL CHECK (icon IN ('shopping-cart','briefcase','plane','book-open',
                          'house','heart','dumbbell','graduation-cap','pill','gift')),
  done_collapsed  INTEGER NOT NULL DEFAULT 0 CHECK (done_collapsed IN (0,1)),      -- PO-010
  created_at      INTEGER NOT NULL                                                 -- epoch ms
);

CREATE TABLE items (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,   -- ordem de criação; o desfazer reinsere com o MESMO id
  list_id     INTEGER NOT NULL REFERENCES lists(id) ON DELETE CASCADE,
  text        TEXT    NOT NULL CHECK (length(trim(text)) > 0),
  done        INTEGER NOT NULL DEFAULT 0 CHECK (done IN (0,1)),
  created_at  INTEGER NOT NULL
);
CREATE INDEX items_by_list ON items(list_id, done, id);

CREATE TABLE preferences (            -- chave/valor: 'hint_dismissed' = '1' (PO-008)
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
```

Pontos de desenho:
- **Ordem = `id` com `AUTOINCREMENT`.** As duas seções seguem a ordem de criação (UX-A D11). Como o id nunca é reaproveitado, **reinserir um item apagado com o mesmo id** devolve-o "entre os mesmos vizinhos" (PO-007 crit. 3) sem coluna de posição nem renumeração. Se um dia houver reordenar (fora do MVP), entra uma coluna `position` por migração.
- **Cor e ícone guardados pelo nome do token e pelo nome Lucide** (não os ids em português do protótipo; `assets.md` §3).
- **Apagar é `DELETE` de verdade.** O "Desfazer" guarda o retrato (*snapshot*) dos itens afetados **em memória**, no aviso, e reinsere ao desfazer. Se o app morrer com o aviso aberto, a exclusão vale (PO-007 crit. 5): exatamente o comportamento pedido. Não há lixeira (fora de escopo).
- **Nome da lista:** `trim` antes de gravar; limite 40 contado como no campo (`TextInput maxLength={40}`, unidades UTF-16: um emoji pode contar 2). O `CHECK` do SQLite conta caracteres, que nunca passam disso.
- **Texto do item:** sem limite (não há decisão de produto); `trim` só para decidir "vazio" (texto vazio mantém o original, D-006).

### 5.3 Operações do repositório (contrato para as telas)

| Operação | Transação | Devolve | História |
|---|---|---|---|
| `listSummaries()` | leitura | listas com `pending` e `total`, em ordem de criação | PO-009 |
| `usage()` | leitura | quantas listas usam cada cor e cada ícone | PO-011 |
| `createList(name, color, icon)` | sim | `listId` | PO-003/011 |
| `setDoneCollapsed(listId, bool)` | sim | — | PO-010 |
| `itemsOf(listId)` | leitura | itens em ordem de id | PO-003 |
| `addItem(listId, text)` | sim | item | D-005 |
| `setDone(itemId, bool)` | sim | — | PO-010 |
| `editText(itemId, text)` | sim | — (não grava se vazio ou igual) | PO-008 |
| `deleteItem(itemId)` | sim | *snapshot* do item | PO-007 |
| `restoreItems(snapshots)` | sim (tudo ou nada) | — | PO-007, PO-012 |
| `clearDone(listId)` | sim (tudo ou nada) | *snapshots* apagados | PO-012 |
| `uncheckAll(listId)` | sim (tudo ou nada) | ids desmarcados | PO-012 |
| `recheck(ids)` | sim | — (só os que ainda existem) | PO-012 |
| `hintDismissed()` / `dismissHint()` | leitura / sim | bool | PO-008 |

O desfazer devolve **só os itens afetados** (plano §8.4 Q-D): `restoreItems` reinsere os *snapshots*; `recheck` marca de novo só os ids desmarcados pelo lote. O que a pessoa fez depois (item novo, edição) fica.

### 5.4 Consultas vivas e estado de tela
- `src/data/consultaViva.ts`: um contador de versão do banco, incrementado a cada escrita, e o hook `useLiveQuery(fn, deps)` sobre `useSyncExternalStore`. Toda tela montada relê **na mesma renderização** em que a escrita acontece. Efeito: o Início, montado por baixo da lista, já está atualizado quando a pessoa sai (UX-B: "contagem atualizada já no primeiro quadro, sem número antigo piscando").
- **Tela da lista:** `useListaController(listId)` = `useLiveQuery(itemsOf)` + `useReducer` com o estado efêmero:

| Estado efêmero | Para quê | Some quando |
|---|---|---|
| `editingId` (+ rascunho no campo) | Edição no lugar | salvar (Enter, toque fora, teclado fecha, segundo plano, sair) ou "Apagar" |
| `openSwipeId` | Item aberto pelo deslize | qualquer toque, voltar, ação revelada |
| `holding: Map<itemId, secaoAnterior>` + 1 temporizador | Item marcado/desmarcado fica 1 s no lugar (D10); o temporizador recomeça a cada marcação e todos saem juntos | fim do 1 s; tocar de novo desmarca e tira do mapa |
| `toast: { tipo, snapshot, texto } \| null` | Aviso com desfazer (um por vez, D2) | Desfazer, fechar, substituição, sair, segundo plano, tempo |
| dica visível | Lida de `preferences` | "Entendi" |

- **Marcar com o "segurar" de 1 s:** o banco é gravado **na hora** do toque; só a **exibição** espera. A seção mostrada de cada item = `holding.get(id) ?? (item.done ? 'concluidos' : 'pendentes')`. Assim, matar o app durante o 1 s não perde nada.
- **Nada de biblioteca de estado global** (Redux, Zustand): o único dado compartilhado entre telas é o banco.

### 5.5 Tratamento de erros
- Entradas inválidas são evitadas na interface (nome vazio, texto vazio, limite de 40), e o banco tem `CHECK` como segunda barreira.
- Falha de escrita (raríssima: disco cheio, banco corrompido): a operação lança, a tela **não** muda (ela deriva do banco) e o erro vai para o `ErrorBoundary`. **Sem** relatório de erro para servidor (sem SDK de terceiros).
- `ErrorBoundary` na raiz com uma tela neutra de "algo deu errado". **Pendência:** o texto não existe no W-1; pedir ao `ux-writer` (pequeno, sem bloquear o início).
- Abertura do banco ou migração falhando: mesma tela neutra; nunca apagar o banco automaticamente.

## 6. Tema e tokens ([framework.md §6](../ui/frontend/framework.md), D-031)

- `src/theme/tokens.ts`: **primitivos** transcritos de `docs/ui/tokens.md` (§1, §4 a §9), com os mesmos nomes em `camelCase` (`gray600`, `space.md`, `duration.doneHold`).
- `src/theme/themes.ts`: **semânticos** `light` e `dark` (§2 e §2.1), com as cores de lista em `t.color.list.<cor>.{fill,accent}` e a cor da lista aberta em `t.color.list.current`.
- **Sincronia com a documentação:** um teste (`tokens.sync.test.ts`) lê as tabelas de `../docs/ui/tokens.md` (hex dos primitivos, escala de espaço, raios, durações, tamanhos) e compara com `tokens.ts`. Se o `design-ops` mudar um valor, o teste quebra até alguém atualizar o código. Mais simples e mais robusto que um gerador de código para tabelas com aliases ("= `color.text-secondary`").
- `ThemeProvider`: expõe `t` (tema) e `motion` (durações já ajustadas a "reduzir movimento", §7). `makeStyles((t) => ({...}))` devolve um hook com `StyleSheet.create` memorizado por tema.
- **Tema escuro:** os semânticos escuros existem em `themes.ts`, mas o app **fica só no claro** (`"userInterfaceStyle": "light"` no `app.json`) até a PO-014 (Could) e a paleta escura sair de "proposta". Ligar depois = mudar 1 linha + QA de contraste.
- Fonte do sistema: nenhum `fontFamily`. `allowFontScaling` ligado em tudo; layout testado a 200% (§7).
- Pressionado: `opacity.pressed` (0,7) via `Pressable` `style={({pressed}) => …}`, **sem *ripple*** (decisão §5 do plano de design). Desativado: `opacity.disabled` + `disabled` + `accessibilityState.disabled`.

## 7. Acessibilidade, reduzir movimento e teclado

### 7.1 Infra (`src/a11y/`)
| Utilitário | Implementação |
|---|---|
| `useReduceMotion()` | `AccessibilityInfo.isReduceMotionEnabled()` + evento `reduceMotionChanged` |
| `useScreenReader()` | `isScreenReaderEnabled()` + evento `screenReaderChanged` |
| `tempoDoAviso()` | Android: `getRecommendedTimeoutMillis(8000)` (maior entre 8 s e "Tempo para agir"); iOS: 8000. **Com leitor de tela: sem tempo** |
| `anunciar(texto)` | iOS: `AccessibilityInfo.announceForAccessibility`. Android: região viva educada (`accessibilityLiveRegion="polite"`) de um `<Anunciador>` por tela, porque `announceForAccessibility` está obsoleto no Android recente (UX-A §4.1) |
| `focar(ref)` | `AccessibilityInfo.sendAccessibilityEvent(ref, 'focus')` (alvos de foco da UX-A §4.1, §4.4, §4.5) |
| corte de nome em anúncio | `cortarParaAnuncio(prefixo, nome, 60)`: corta na última palavra inteira, sem "…" (W-1 §2) |

### 7.2 Reduzir movimento (tokens §9.1)
`motion` do `ThemeProvider`: com reduzir movimento, `fast`, `swipe` e `doneExit` viram **0**; `doneHold` (1 s) e `toast` (8 s) **se mantêm**. Animações do Reanimated recebem também `reduceMotion: ReduceMotion.System`. Transições de tela: `animation: 'none'`.

### 7.3 Papéis e ações (resumo; detalhe em cada componente de `docs/ui/`)
| Elemento | Papel / estado | Rótulo (W-1) | Ações |
|---|---|---|---|
| Item | **Um** elemento: `checkbox`, `checked` | `{item}` (sem estado) | `activate` (concluir/desmarcar), "Editar", "Apagar" |
| Cartão de lista | `button` | `{nome}, {contagem}`; dica "Abre a lista" | — |
| "Concluídos (n)" | `button`, `expanded` | "Concluídos, {n} itens" | "Desmarcar todos", "Limpar concluídos" (aberta ou recolhida) |
| Aviso | região viva educada (Android) / anúncio (iOS); não recebe foco | texto do aviso | "Fechar aviso"; "Desfazer" é botão |
| Opções de cor/ícone | `radio` em grupo rotulado | `{cor}` / `{icone}` | — |
| Prévia | um elemento, sem toque | "Prévia: {nome}, cor {cor}, ícone {icone}, sem itens" | — |
| Botões revelados pelo deslize | fora da árvore enquanto fechados | "Editar item {item}" / "Apagar item {item}" | — |
| Ícones | sempre decorativos (`accessible={false}`) | — | — |
| "Minhas listas" | `header` | — | — |

### 7.4 Teclado (UX-A I1, `padroes.md` §9)
- `KeyboardProvider` (`react-native-keyboard-controller`) na raiz; a barra inferior e o aviso sobem com o teclado (`KeyboardStickyView` ou equivalente), com o *edge-to-edge* obrigatório do Android recente.
- **Cabeçalho compacto** enquanto o teclado está visível (`useKeyboardState`), sem animação própria. **Condição (a):** depois da troca, rolar até o item em edição ou o item recém-adicionado (mapa de posições por `onLayout` + `scrollTo`).
- `keyboardShouldPersistTaps="handled"` na área rolável: concluir, deslizar e "Desfazer" não fecham o teclado do campo de novo item (UX-A §4.2).
- Campo de novo item: `onSubmitEditing` + `submitBehavior="submit"` (equivale a `blurOnSubmit={false}` do CLAUDE.md, que está obsoleto no RN recente). Campo de edição: `multiline` + `submitBehavior="submit"` (Enter salva, não quebra linha).

## 8. Convenções de código
- TypeScript `strict`; sem `any` implícito; tipos de rota declarados uma vez em `navigation.tsx`.
- ESLint: `eslint-config-expo` + regra local `no-restricted-syntax` proibindo literais de cor (`#…`, `rgb(`) fora de `src/theme/` e textos literais em JSX fora de `src/i18n/` (regra de texto: aviso, não erro, para não travar testes). Prettier para formatação.
- Componentes funcionais; `React.memo` só onde a medição mostrar necessidade (linha de item).
- **Nada de rede:** nenhum `fetch`, nenhuma permissão `INTERNET` usada pelo código do app (o `release-mobile` avalia remover a permissão do *manifest* no build de produção).
- Telemetria das ferramentas desligada: `EXPO_NO_TELEMETRY=1` (Expo CLI) e `MAESTRO_CLI_NO_ANALYTICS=1` (Maestro), nesta máquina e no Mac.

## 9. O que fica fora desta arquitetura (por enquanto)
- **Variante da caixa de entrada** (D-023, UX-C, W-2, `docs/ui/prototipo-de-teste/`): **nada** entra no app.
- PO-004 (Sobre), PO-013 (Exportar), PO-028/029/030 (editar, apagar lista, Início vazio): aguardam P-06 e planos de design próprios. A arquitetura já comporta: apagar lista = `DELETE` com `CASCADE` + *snapshot* em memória, como o item.
- Backup do sistema (Android Auto Backup / iCloud): decisão pendente com `seguranca-privacidade` e usuário ([plano §6](planos/PO-007-012-mvp.md#6-decisões-que-dependem-do-usuário)).
