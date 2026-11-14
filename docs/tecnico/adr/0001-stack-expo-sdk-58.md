# ADR 0001 – Base do projeto: Expo SDK 58, CNG e subpasta `mobile/`

- **Status:** proposto (2026-11-05) · **Autor:** `tech-lead` · **Confirmação do usuário:** necessária antes de criar o projeto (custo e ferramentas na máquina).
- **Relacionados:** D-031 (StyleSheet + tokens), [framework.md](../../ui/frontend/framework.md) §3 e §6.

## Contexto
O framework visual está decidido (D-031: `StyleSheet` + tokens). Falta fixar a base: versão do Expo/RN, como lidar com as pastas nativas (o build de iOS é no Mac do usuário e nada pode depender de ferramentas de iOS nesta máquina Linux) e onde o projeto fica no repositório.

Versões conferidas no registro do npm e no `bundledNativeModules.json` do branch `sdk-58` em 2026-11-05:

| Pacote | Versão |
|---|---|
| `expo` (latest) | 58.0.23 (2026-11-03) · SDK 58 lançado em 2026-10-15 |
| `react-native` | 0.88.1 (0.89 só em RC) |
| `react` | 19.3.0 |
| `typescript` (do template `blank-typescript` SDK 58) | ~6.0.3 (o TS 7 existe, mas o Expo ainda não o usa no template) |
| `create-expo` | 5.1.7 (o `create-expo-app` 5.0.0 virou só um atalho para ele) |
| Node exigido pelo SDK 58 | 22.13+ ou 24.3+ (máquina: 24.21 ✅) |

## Opções
1. **Expo SDK 58 com CNG** (*Continuous Native Generation*: `android/` e `ios/` gerados por `npx expo prebuild`, fora do git).
2. Expo SDK 58 com pastas nativas versionadas (*bare*).
3. React Native CLI sem Expo.
4. Expo SDK 57 (um SDK atrás, mais "maduro").

## Decisão
**Opção 1**, no template `blank-typescript` do SDK 58, numa subpasta `mobile/`.

- **CNG:** a configuração nativa vive no `app.json` e em *config plugins*. Nesta máquina só se gera `android/`; no Mac, `npx expo prebuild -p ios` (ou `npx expo run:ios`) gera o `ios/`. Nada no repositório depende de Xcode ou CocoaPods.
- **`blank-typescript`** e não o `default`: o `default` traz `expo-router`, `expo-web-browser`, `expo-linking`, `@expo/ui`, `react-native-web` e outros que não usamos ([ADR 0002](0002-navegacao-react-navigation.md)); preferimos começar mínimo e adicionar só o necessário.
- **`--no-agents-md`** ao criar: o `create-expo` 5.1 gera `AGENTS.md` e `.claude/settings.json` por padrão, o que conflitaria com a configuração de agentes deste repositório.
- **Subpasta `mobile/`:** separa o app de `docs/`, `prototipo/` e `assets/icons/`; o Mac só precisa dela.
- **SDK 57 descartado:** o Expo Go da loja vai suportar só o SDK 58 em breve, e o 57 deixaria uma atualização de SDK logo antes do lançamento.

## Como rodar no Android (ponto em aberto)
- **Expo Go:** funciona com tudo o que escolhemos (SQLite, Reanimated, Gesture Handler, Keyboard Controller e SVG fazem parte do Expo Go do SDK 58). Risco: em 2026-10-15 o Expo dizia que o Expo Go das lojas seria atualizado para o SDK 58 "em algumas semanas"; **não confirmei** que a versão da Play Store já suporta o SDK 58. Sem Android SDK, o `expo start` não consegue instalar o Expo Go certo (ele usa `adb`); a saída seria instalar à mão o APK do Expo Go publicado pela Expo (a confirmar que existe para o SDK 58).
- ***Development build*** (`expo-dev-client`): necessário de qualquer forma para os testes ponta a ponta (Maestro) e para o build de loja. Exige **Android SDK (command-line tools ou Android Studio) e JDK 17** nesta máquina (hoje: só JDK 25 instalado, sem Android SDK). EAS Build na nuvem evitaria isso, mas exige conta na Expo (dados saem da máquina): **não recomendo** sem decisão do usuário.
- **Recomendação:** instalar o Android SDK (na pasta do usuário, `~/Android/Sdk`) e o JDK 17 quando o usuário autorizar; até lá, tentar o Expo Go da Play Store num aparelho físico.

## Consequências
- (+) Nenhuma dependência de ferramentas iOS nesta máquina; o Mac gera o próprio `ios/`.
- (+) Atualizar o SDK = `npx expo install expo@^59 --fix` + `prebuild` limpo, sem conflito em pastas nativas editadas à mão.
- (−) Qualquer ajuste nativo precisa ser feito por *config plugin* (não editar `android/` à mão). Dono: `release-mobile`.
- (−) Comandos rodam dentro de `mobile/` (`cd mobile && …`); o CLAUDE.md precisa dizer isso.
- (−) Telemetria do Expo CLI: desligar com `EXPO_NO_TELEMETRY=1` (vale também para o `create-expo`).

## Fontes (2026-11-05)
- Registro npm: [expo](https://registry.npmjs.org/expo), [react-native](https://registry.npmjs.org/react-native), [create-expo](https://registry.npmjs.org/create-expo), [create-expo-app](https://registry.npmjs.org/create-expo-app), [expo-template-blank-typescript](https://registry.npmjs.org/expo-template-blank-typescript).
- [bundledNativeModules.json do sdk-58](https://raw.githubusercontent.com/expo/expo/sdk-58/packages/expo/bundledNativeModules.json); [template blank-typescript sdk-58](https://raw.githubusercontent.com/expo/expo/sdk-58/templates/expo-template-blank-typescript/package.json).
- [Changelog do SDK 58](https://expo.dev/changelog/sdk-58) (Node, Expo Go "em algumas semanas"); [Keyboard Controller no SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/keyboard-controller/) ("Included in Expo Go").
