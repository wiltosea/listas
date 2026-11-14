# ADR 0004 – Gestos, animação e teclado

- **Status:** proposto (2026-11-05) · **Autor:** `tech-lead`

## Contexto
- **Deslize do item** como atalho (D-020): limiar 56, aberto em 96, máximo 140, início só após 8 na horizontal, convivendo com a rolagem vertical e com o toque ("um toque faz uma coisa só", UX-A §3.1). Deslize do aviso para dispensar.
- **Concluir:** item fica 1 s no lugar e sai com opacidade + altura em 250 ms, em grupo; sem animação com "reduzir movimento" (UX-A D10).
- **Teclado:** a barra do novo item e o aviso sobem com o teclado; cabeçalho compacto enquanto o teclado está aberto; *edge-to-edge* obrigatório no Android recente (UX-A I1, `padroes.md` §9).

## Opções
| Tema | Opção A | Opção B |
|---|---|---|
| Gestos | **`react-native-gesture-handler`** (SDK 58: ~3.3.0) | `PanResponder` do RN |
| Animação | **`react-native-reanimated`** 4.7.1 (+ `react-native-worklets` 0.13.0) | `Animated` / `LayoutAnimation` do RN |
| Teclado | **`react-native-keyboard-controller`** (SDK 58: 1.22.7) | `KeyboardAvoidingView` do RN |

## Decisão
**Opção A nos três**, sempre nas versões que o `npx expo install` escolhe para o SDK 58.

- **Gesture Handler:** o `PanResponder` dentro de `ScrollView` disputa o gesto com a rolagem e é a fonte clássica de "deslize que rola" e "rolagem que abre item". O RNGH resolve a disputa no nativo (com `activeOffsetX`/`failOffsetY` equivalentes ao *slop* de 8). **Atenção:** a versão 3 do RNGH mudou a API (ganchos no lugar do `Gesture.Pan()` da v2); seguir a documentação da v3, não exemplos antigos. Não usar o `Swipeable` pronto se ele não permitir as regras de toque da UX-A; um `Pan` próprio com Reanimated é pequeno.
- **Reanimated:** animações de layout (`exiting`, `layout`) fazem a saída de 250 ms e o "os de baixo sobem" com pouca linha de código, e aceitam `reduceMotion: ReduceMotion.System`. O `LayoutAnimation` do RN é global e imprevisível com várias mudanças seguidas (marcações em sequência).
- **Keyboard Controller:** dá a altura e o estado do teclado de forma consistente no Android *edge-to-edge* e no iOS (`KeyboardStickyView`, `useKeyboardState`), que é exatamente o caso do cabeçalho compacto e do aviso acima da barra. O `KeyboardAvoidingView` do RN tem comportamento diferente por plataforma e é frágil com *edge-to-edge*. Faz parte do Expo Go do SDK 58.
- **Lista renderizada com `Animated.ScrollView` + `map`**, não `FlatList`: listas do público são curtas; animações de layout e o "segurar" de 1 s ficam simples. O `qa-mobile` mede com 300 itens; se travar, trocar por `Animated.FlatList` (mudança local à `ListaDeItens`).

## Consequências
- (+) As três bibliotecas são da Software Mansion / mantidas com o Expo, estão no Expo Go e não enviam dados.
- (−) Três dependências nativas a mais (todas curadas pelo SDK 58). Atualizam junto com o SDK.
- (−) Curva da API nova do RNGH 3. Risco anotado no plano.

## Fontes (2026-11-05)
[bundledNativeModules.json do sdk-58](https://raw.githubusercontent.com/expo/expo/sdk-58/packages/expo/bundledNativeModules.json) (versões); [Keyboard Controller no SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/keyboard-controller/) ("Included in Expo Go"); registro npm de [react-native-gesture-handler](https://registry.npmjs.org/react-native-gesture-handler) (3.5.0 é a mais nova; o SDK 58 fixa ~3.3.0) e [react-native-reanimated](https://registry.npmjs.org/react-native-reanimated).
