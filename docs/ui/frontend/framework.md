# Framework visual e estratégia de estilos

> **Status:** **decidido** pelo usuário em 2026-11-05 (D-031, que encerra a D-019/Q7 em [decisoes.md](../../produto/decisoes.md)): `StyleSheet` do React Native + tokens próprios em TypeScript, sem biblioteca de estilo extra. A análise abaixo fica como registro (era proposta de 2026-11-05). Status corrigido no DO-4 (2026-11-16); o texto da análise não mudou.
> **Autor:** `design-ops`. A análise é do `design-ops`; a decisão é do usuário.
> **Pesquisa feita em:** 2026-11-05 (registro do npm, GitHub e documentação oficial; links na seção 8).

## 1. Resumo

**Recomendação: `StyleSheet` puro do React Native com tokens próprios em TypeScript**, num tema claro e outro escuro, servidos por um `ThemeProvider` pequeno e um utilitário `makeStyles`. Sem biblioteca de UI nem de estilo. Base: **Expo SDK 58** (React Native 0.88), a confirmar pelo `tech-lead`.

Por quê, em uma linha: o app tem 3 telas e cerca de 10 componentes com visual próprio (não Material). Uma biblioteca traria mais dependências, mais atualizações com mudanças incompatíveis e mais coisas para desfazer do que benefícios, enquanto `StyleSheet` com tokens dá fidelidade total ao protótipo, zero dependência de terceiros em tempo de execução e build de iOS sem surpresas.

**Rota de saída:** o formato `makeStyles((tema) => ({...}))` é o mesmo do **Unistyles 3** (`StyleSheet.create((theme) => ({...}))`). Se um dia a troca de tema ou o desempenho virarem problema, a migração para o Unistyles é mecânica. Por isso o Unistyles é a **segunda opção**.

## 2. Contexto que pesa na escolha

| Fator | Fonte | Consequência |
|---|---|---|
| Visual próprio, que **não segue Material**: cartões brancos com borda `#E3E5EA`, raios de 14px, cinzas próprios, botão principal quase preto `#16181D` | CLAUDE.md (Visual), `prototipo/Main.dc.html` | Kits com visual pronto (Paper) precisam ser "desmontados" para chegar ao protótipo |
| App pequeno: 3 telas (Início, Dentro da lista, Nova lista), cerca de 10 componentes | Protótipo | O ganho de um kit de componentes é pequeno |
| **Modo escuro no MVP** | [visao.md](../../produto/visao.md) §8 | Precisa de tema claro/escuro com troca automática pelo sistema |
| **Sem SDK de terceiros que envie dados**; offline; sem conta | visao.md §5, §9 (princípio 7), §11 | Nada no app pode chamar a rede; ferramentas de desenvolvimento com telemetria precisam de opt-out |
| Acessibilidade (44px, leitor de tela com `accessibilityActions`, reduzir movimento, COGA) | visao.md §9 (princípio 9), CLAUDE.md | Precisamos controlar papéis, rótulos e ações de cada componente; nenhum framework faz isso sozinho para gestos de deslize |
| Android primeiro; iOS compilado pelo usuário num Mac | CLAUDE.md | Menos código nativo de terceiros = menos risco no build do Mac |
| Durável e barato de manter (receita de nicho) | visao.md §8 | Menos dependências = menos atualizações forçadas |

## 3. Situação atual de cada opção (2026-11-05)

Base comum: **Expo SDK 58**, lançado em 2026-10-15, com React Native 0.88 (`react-native` 0.88.1, `react-native-reanimated` 4.7.1, `react-native-svg` 15.16.0 no `bundledNativeModules.json` do branch `sdk-58`). A Nova Arquitetura é o padrão (segundo fonte secundária, a arquitetura antiga deixou de existir a partir do SDK 55; não confirmado no changelog oficial). Todas as opções abaixo funcionam nela.

| Opção | Versão estável (data) | Manutenção | Expo SDK 58 / Nova Arquitetura | Licença |
|---|---|---|---|---|
| **React Native Paper** | 5.15.4 (2026-11-02). 6.0.0-alpha.1 (2026-10-29) | Ativa (último commit 2026-11-05; 451 issues abertas) | Sim, só JS. A 5.15.4 corrigiu um crash do TextInput no iOS com a Nova Arquitetura. A v6 (alpha) traz muitas mudanças incompatíveis e diz que as APIs "ainda podem mudar até o beta" | MIT |
| **Tamagui** | 3.2.2 (2026-11-04) | Muito ativa (último commit 2026-11-05; 86 issues) | Exige React 19+, RN 0.81+ com Nova Arquitetura. Compilador opcional (plugin Babel/Metro) | MIT |
| **NativeWind** | 4.2.7 (2026-09-14), com Tailwind 3. v5 só em RC: 5.0.0-rc.1 (2026-11-02), com Tailwind 4 | Ativa (último commit 2026-11-02; 68 issues) | 4.2.7 suporta oficialmente "Expo SDK 57" (com Reanimated 4 + worklets); suporte declarado ao SDK 58 não encontrado. A v5 vai trocar a base (`react-native-css`) | MIT |
| **Unistyles** | 3.8.1 (2026-11-03) | Ativa (último commit 2026-11-03; 1 issue aberta). Mantida principalmente por uma pessoa | Exige RN ≥ 0.85, Expo SDK ≥ 56, Nova Arquitetura obrigatória, `react-native-nitro-modules` com versão fixa (tabela de compatibilidade), Reanimated e `react-native-edge-to-edge` como peers. Tem código nativo: **não roda no Expo Go**, exige *development build*. Xcode ≥ 16.4 | MIT |
| **Restyle** (Shopify) | 2.4.5 (**2025-03-19**, há quase 20 meses) | Lenta: último commit 2026-09-29, sem versão nova desde mar/2025 | Só JS, funciona, mas sem menção à Nova Arquitetura na documentação | MIT |
| **`StyleSheet` puro + tokens** | Parte do React Native 0.88 | Mantido pela Meta e pela comunidade junto com o RN | Nativo da plataforma | MIT |

**Telemetria (verificação feita em 2026-11-05):** baixei os pacotes publicados no npm (`tamagui`, `@tamagui/core`, `@tamagui/web`, `@tamagui/static`, `nativewind`, `react-native-css-interop`, `react-native-unistyles`, `react-native-paper`, `@shopify/restyle`) e procurei por `telemetry`, `posthog`, `segment`, `mixpanel`, `amplitude`, `sentry` e URLs externas no código. **Nenhum envia dados nem chama servidor em tempo de execução.** As únicas URLs encontradas (no Paper) são de exemplos na documentação do código. É uma verificação por busca de texto, não uma auditoria: o `seguranca-privacidade` deve confirmar antes do lançamento.
**Atenção, fora do app:** o **Expo CLI** (ferramenta de desenvolvimento) coleta dados anônimos de uso; desliga com `EXPO_NO_TELEMETRY=1`. Isso não entra no app, mas vale configurar nesta máquina e no Mac. O **EAS Build** (nuvem da Expo) é opcional e exige conta; o build de iOS pode ser feito localmente no Mac (`npx expo prebuild` + Xcode ou `npx expo run:ios`).

## 4. Comparação pelos critérios

Legenda: ✅ atende bem · ⚠️ atende com custo ou risco · ❌ não atende ou atrapalha.

| Critério | Paper | Tamagui | NativeWind | Unistyles | Restyle | **StyleSheet + tokens** |
|---|---|---|---|---|---|---|
| **Tokens e temas** | ⚠️ Tema MD3 com nomes fixos (`primary`, `surfaceVariant`…); tokens nossos ficam "por cima" | ✅ Tokens, temas e sub-temas de primeira linha | ✅ Tokens no `tailwind.config` | ✅ Tema é qualquer objeto tipado | ✅ Tema tipado é o foco da lib | ✅ Objeto tipado nosso, com os nomes de `tokens.md` |
| **Modo escuro** | ✅ Temas claro/escuro MD3 prontos | ✅ Temas `light`/`dark` | ✅ Prefixo `dark:` | ✅ `adaptiveThemes` segue o sistema sem re-render | ✅ Troca de tema via provider | ✅ `useColorScheme()` + 2 objetos; re-renderiza ao trocar (raro, aceitável) |
| **Fidelidade ao protótipo** (não-Material) | ❌ Componentes MD3 (ripple, elevação, formas, estados); seria preciso sobrescrever quase tudo ou usar só o tema | ⚠️ Componentes próprios precisam ser re-estilizados; ou usar só o `core` | ✅ Estilo livre | ✅ Estilo livre | ✅ Estilo livre | ✅ Estilo livre, 1:1 com o protótipo |
| **Acessibilidade** | ✅ Componentes com papéis e rótulos prontos (mas a v6 está renomeando props) | ⚠️ Boa nos componentes; precisa conferir no nativo | ⚠️ Neutra: só estilo; a11y fica por nossa conta | ⚠️ Neutra; tem leitura do tamanho de fonte do sistema | ⚠️ Neutra | ⚠️ Neutra: papéis, rótulos e `accessibilityActions` documentados por componente em `docs/ui/`. Os gestos de deslize exigem isso em qualquer opção |
| **Desempenho** | ✅ Bom | ✅ Muito bom com compilador; bom sem ele | ✅ Bom (estilos resolvidos na compilação) | ✅ Excelente (atualiza o Shadow Tree em C++, sem re-render) | ⚠️ Props de estilo resolvidas em tempo de execução | ✅ Bom; o mais simples possível |
| **Tamanho** (pacote npm descompactado, só como referência) | ⚠️ 3,8 MB + dependências | ❌ 5,4 MB no pacote `tamagui` + ~25 subpacotes | ✅ 0,34 MB + `react-native-css-interop` + Tailwind (só no build) | ⚠️ 2,1 MB + Nitro Modules (código nativo) | ✅ 0,09 MB | ✅ Zero |
| **Curva de aprendizado** | ✅ Baixa | ❌ Alta (tokens, temas, variantes, compilador, config própria) | ⚠️ Média (Tailwind + particularidades do RN; migração v4 → v5 à vista) | ⚠️ Média-baixa (API igual à do `StyleSheet`, mais a configuração nativa) | ⚠️ Média (props de estilo, `createBox`/`createText`) | ✅ A mais baixa: é o próprio RN |
| **Android e iOS** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Build de iOS no Mac sem depender desta máquina** | ✅ Só JS | ✅ Só JS (compilador roda no Node do Mac) | ✅ Só JS + etapa de build no Node | ⚠️ Código nativo C++ e Nitro com versão fixa; compila no Mac, mas é mais um ponto que pode quebrar | ✅ Só JS | ✅ Nada a mais |
| **Telemetria / serviço externo** | ✅ Nenhum | ✅ Nenhum encontrado | ✅ Nenhum | ✅ Nenhum | ✅ Nenhum | ✅ Nenhum |
| **Estabilidade (risco de mudança incompatível em breve)** | ❌ v6 com várias quebras já anunciadas | ⚠️ Saltou de v1 para v3 em pouco tempo | ❌ v5 em RC muda a base | ✅ v3 estável há mais de um ano | ⚠️ Parada desde mar/2025 | ✅ Só segue o RN |
| **Expo Go** (testar sem build nativo) | ✅ | ✅ | ✅ | ❌ Exige *development build* | ✅ | ✅ |

## 5. Recomendação: `StyleSheet` puro + tokens próprios

### Prós
- **Fidelidade total** ao protótipo: cada valor de `tokens.md` vira uma constante, sem brigar com o visual de um kit.
- **Zero dependência de terceiros** para estilo: nenhuma atualização forçada, nenhuma mudança incompatível vinda de fora, nada para auditar em privacidade.
- **Build de iOS no Mac** sem nada além do próprio Expo/RN.
- **Funciona no Expo Go**, o que acelera os testes nos aparelhos.
- **Curva mínima** para o `dev-react-native` e para quem vier depois; a documentação é a do próprio React Native.
- **Ponte direta design ↔ código:** os mesmos nomes de token no CSS do protótipo e no TypeScript do app (seção 6).
- **Rota de saída** barata para o Unistyles, se for preciso.

### Contras (e como mitigar)
- **Escrevemos os componentes** (botão, campo, checkbox, item da lista). Mitigação: são poucos, e `docs/ui/` vai documentar cada um com tokens, estados e acessibilidade, prontos para virar código.
- **A acessibilidade não vem pronta.** Mitigação: cada componente em `docs/ui/` traz papel, rótulo, `accessibilityActions` e alvo de 44px; o `qa-mobile` testa com TalkBack/VoiceOver. (Os gestos de deslize precisariam disso em qualquer opção.)
- **A troca claro ↔ escuro re-renderiza a árvore.** Mitigação: acontece raramente (o usuário troca o tema do sistema) e o app é pequeno. Se incomodar, migrar para o Unistyles.
- **Disciplina para não usar valores soltos.** Mitigação: regra de lint (ex.: `react-native/no-inline-styles` e `react-native/no-color-literals` do `eslint-plugin-react-native`) e revisão do `tech-lead`.

### Por que não as outras
- **Paper:** é Material; o visual do protótipo não é. Usaríamos só o tema e desmontaríamos os componentes. E a v6, com quebras já anunciadas, chegaria logo depois do lançamento.
- **Tamagui:** é a mais poderosa, mas o poder sobra para 3 telas: muitos pacotes, configuração própria e compilador. O custo de aprender e manter não se paga aqui.
- **NativeWind:** boa opção, mas a hora é ruim: a v4 está no fim (Tailwind 3) e a v5 ainda é RC, com outra base. Começar agora significa migrar logo.
- **Unistyles:** tecnicamente excelente e a melhor em temas e desempenho, mas traz código nativo, Nitro com versão fixa, não roda no Expo Go e depende de um mantenedor principal. Fica como **segunda opção** e rota de saída.
- **Restyle:** sem versão nova desde março de 2025; não vale começar um projeto novo com ela.

## 6. Plano de adoção dos tokens

### 6.1 Estrutura no app (proposta para o `tech-lead`)

```
src/theme/
  tokens.ts        # primitivos: paleta, espaços, raios, tipografia, durações (espelho de docs/ui/tokens.md)
  themes.ts        # temas semânticos: light e dark (cada chave aponta para um primitivo)
  ThemeProvider.tsx# lê useColorScheme() e AccessibilityInfo (reduzir movimento); expõe o tema
  makeStyles.ts    # makeStyles((t) => ({...})) -> hook useStyles() com StyleSheet.create memoizado por tema
  index.ts
```

### 6.2 Três camadas de token
1. **Primitivos** (`tokens.ts`): valores crus, sem significado de uso. Ex.: `gray900: '#16181D'`, `space4: 16`, `radiusLg: 14`.
2. **Semânticos** (`themes.ts`): o que o componente usa. Ex.: `color.text`, `color.textSecondary`, `color.background`, `color.surface`, `color.border`, `color.buttonPrimary`, `color.danger`, `color.list.blue`. Cada tema (claro/escuro) mapeia os mesmos nomes para primitivos diferentes.
3. **Componentes:** só leem semânticos (`t.color.surface`, `t.radius.card`, `t.space.md`). **Nunca** primitivos nem valores soltos.

### 6.3 Convenção de nomes (a mesma no protótipo e no app)
- No app (TypeScript): `camelCase` em objetos aninhados: `t.color.textSecondary`, `t.space.md`, `t.radius.card`, `t.font.size.body`, `t.duration.swipe`.
- No protótipo (CSS): variáveis em `:root` com o mesmo caminho em `kebab-case`: `--color-text-secondary`, `--space-md`, `--radius-card`, `--font-size-body`, `--duration-swipe`. Tema escuro em `[data-theme="dark"]` (ou `@media (prefers-color-scheme: dark)`) redefinindo só as variáveis de cor.
- Regra: **um nome de token = o mesmo nome nos dois lados.** O `designer-ui` usa `var(--...)` no protótipo, nunca hex solto; o `dev-react-native` usa `t.…`.
- A lista completa e os valores ficam em `docs/ui/tokens.md` (próxima entrega). Os exemplos acima são ilustrativos, tirados da seção "Visual" do CLAUDE.md.

### 6.4 Exemplo de uso (rascunho ilustrativo, não é código final)

```ts
const useStyles = makeStyles((t) => ({
  card: {
    backgroundColor: t.color.surface,
    borderColor: t.color.border,
    borderWidth: t.border.hairline,
    borderRadius: t.radius.card,
    padding: t.space.md,
    minHeight: t.size.touchMin, // 44
  },
}));
```

### 6.5 Regras que acompanham
- **Modo escuro:** padrão "seguir o sistema" (`useColorScheme`). A paleta escura **ainda não existe** no protótipo; o `design-ops` define em `tokens.md` (com contraste conferido, inclusive das 5 cores de lista sobre fundo escuro) antes de o `designer-ui` aplicar.
- **Fonte do sistema:** não definir `fontFamily` (Roboto no Android, San Francisco no iOS). Respeitar o tamanho de fonte do sistema (`allowFontScaling` ligado; limitar com `maxFontSizeMultiplier` só onde o layout quebrar, documentado).
- **Reduzir movimento:** `AccessibilityInfo.isReduceMotionEnabled()` no `ThemeProvider`; com ele ligado, as durações de animação viram 0 (ou trocam deslize por fade).
- **Ícones:** `lucide-react-native` (sobre `react-native-svg`, já incluído no Expo SDK 58), cor herdada do token de texto. Ponto em aberto para `assets.md`: a versão atual do pacote é 1.69.0, e os SVGs locais são da Lucide v0.460.0; conferir se os 10 nomes de ícone continuam iguais antes de escolher entre o pacote e os SVGs locais.
- **Lint:** proibir cores e estilos em linha (`react-native/no-color-literals`, `react-native/no-inline-styles`).
- **Ferramentas:** `EXPO_NO_TELEMETRY=1` nesta máquina e no Mac.

### 6.6 Ordem de adoção
1. Usuário decide (Q7).
2. `design-ops` publica `docs/ui/tokens.md` (claro e escuro) e os componentes em `docs/ui/atomos|moleculas|organismos`.
3. `tech-lead` cria o projeto (Expo SDK 58) com `src/theme/` conforme 6.1 e as regras de lint.
4. `dev-react-native` implementa os átomos primeiro, depois moléculas e organismos, sempre lendo de `t.…`.
5. `designer-ui` passa o protótipo para variáveis CSS (6.3), para os dois lados falarem os mesmos nomes.

## 7. Decisões em aberto para o dono do produto
1. **Aprovar a recomendação** (`StyleSheet` + tokens) ou escolher outra opção da tabela. Se a preferência for por uma biblioteca, a segunda opção é o **Unistyles 3**.
2. **Expo SDK 58** como base (confirmação técnica do `tech-lead`).

## 8. Fontes (consultadas em 2026-11-05)
- Registro do npm (versões, datas, licenças, dependências): [react-native-paper](https://registry.npmjs.org/react-native-paper), [tamagui](https://registry.npmjs.org/tamagui), [nativewind](https://registry.npmjs.org/nativewind), [react-native-unistyles](https://registry.npmjs.org/react-native-unistyles), [@shopify/restyle](https://registry.npmjs.org/@shopify/restyle), [expo](https://registry.npmjs.org/expo), [react-native](https://registry.npmjs.org/react-native), [lucide-react-native](https://registry.npmjs.org/lucide-react-native).
- Expo SDK 58: [changelog](https://expo.dev/changelog/sdk-58) (2026-10-15, RN 0.88); [bundledNativeModules.json do sdk-58](https://raw.githubusercontent.com/expo/expo/sdk-58/packages/expo/bundledNativeModules.json).
- Expo CLI, telemetria: [docs.expo.dev/more/expo-cli](https://docs.expo.dev/more/expo-cli/).
- React Native Paper: [releases no GitHub](https://github.com/callstack/react-native-paper/releases) (5.15.4 e 6.0.0-alpha.1).
- Tamagui: [instalação](https://tamagui.dev/docs/intro/installation) (React 19+, RN 0.81+, Nova Arquitetura, compilador opcional).
- NativeWind: [instalação](https://www.nativewind.dev/docs/getting-started/installation) (v4.2.7 estável, Expo SDK 57, v5 em RC); [plano de lançamento da v5](https://github.com/nativewind/nativewind/discussions/1818).
- Unistyles: [primeiros passos](https://www.unistyl.es/v3/start/getting-started) (requisitos, sem Expo Go); [temas](https://www.unistyl.es/v3/guides/theming) (`adaptiveThemes`); [post no blog da Expo](https://expo.dev/blog/unistyles-3-0-beyond-react-native-stylesheet) (2025-07-08).
- Restyle: [repositório](https://github.com/Shopify/restyle).
- Atividade dos repositórios: API do GitHub (`pushed_at`, último commit, issues abertas) de callstack/react-native-paper, tamagui/tamagui, nativewind/nativewind, jpudysz/react-native-unistyles e Shopify/restyle.
- Verificação de telemetria: busca de texto nos pacotes publicados no npm (versões da seção 3), feita pelo `design-ops`.
