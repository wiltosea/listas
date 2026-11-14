# ADR 0002 – Navegação: React Navigation 7 (native-stack), sem deep links

- **Status:** proposto (2026-11-05) · **Autor:** `tech-lead`

## Contexto
Três telas (Início, Dentro da lista, Nova lista). Regras: modo foco (D-003: dentro de uma lista, nenhum caminho leva a outra lista), voltar do Android sai para o Início, criar lista entra direto nela (D-009), gesto de borda do iOS desligado na lista (UX-A I4), voltar com teclado aberto salva a edição (UX-A C2).

## Opções
1. **`expo-router`** (template padrão do Expo): rotas por arquivo; cria *deep links* para toda rota (`app/lista/[id].tsx` vira uma URL).
2. **React Navigation 7, `native-stack`**, configurado à mão, sem `linking`.
3. Sem biblioteca: um `useState` com a tela atual + `BackHandler`.

## Decisão
**Opção 2**: `@react-navigation/native` 7.5.1 + `@react-navigation/native-stack` 7.21.0 (estáveis; a v8 está em alfa), sobre `react-native-screens` e `react-native-safe-area-context` nas versões do SDK 58.

Motivos:
- **Modo foco verificável:** a pilha só pode ser `[Inicio]`, `[Inicio, Lista]` ou `[Inicio, NovaLista]` (ver [arquitetura §4](../arquitetura.md#4-navegação-e-modo-foco-adr-0002)). Com três rotas declaradas à mão, isso cabe num teste.
- **Sem *deep links*:** o `expo-router` exporia uma URL por lista. Não é falha grave (continua sendo uma lista só), mas é superfície que ninguém pediu e que o `pentest-mobile` teria de testar. Sem `linking`, nenhuma URL abre o app numa lista.
- **Menos dependências** que o `expo-router` (que traz `expo-linking`, `expo-constants` e o próprio React Navigation por baixo).
- **Opção 3 descartada:** perderia as transições nativas, o gerenciamento de foco do leitor de tela entre telas e o voltar preditivo do Android, que o `react-native-screens` já trata.

## Consequências
- Transições: padrão da plataforma; `animation: 'none'` com "reduzir movimento".
- `Lista`: `headerShown: false` (cabeçalho próprio), `gestureEnabled: false`. Voltar do Android tratado por `keyboardDidHide` (edição), `BackHandler` (item aberto pelo deslize) e `beforeRemove` (salvar edição, descartar aviso).
- Criar lista usa `replace`, nunca `navigate`, para não deixar a Nova lista na pilha.
- Teste unitário da invariante da pilha (`navigation.test.tsx`).

## Fontes (2026-11-05)
Registro npm: [@react-navigation/native](https://registry.npmjs.org/@react-navigation/native) (7.5.1, 2026-10-13; `next` = 8.0.0-alpha), [@react-navigation/native-stack](https://registry.npmjs.org/@react-navigation/native-stack) (7.21.0; peers `react-native-screens >= 4`, `react-native-safe-area-context >= 4`).
