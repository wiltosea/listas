# Comandos do projeto

- **Autor:** `tech-lead` · **Data:** 2026-11-05 · **Status:** **planejado; o projeto ainda não existe.** Nada aqui foi executado. A seção 1 só roda depois da confirmação do usuário ([plano §6](planos/PO-007-012-mvp.md#6-decisões-que-dependem-do-usuário)).
- O app fica em `mobile/`. Todos os comandos, salvo indicação, rodam **dentro de `mobile/`**.
- Nenhuma instalação global: tudo por `npx` ou dependência local.

## 0. Pré-requisitos

| O quê | Nesta máquina (2026-11-05) | Observação |
|---|---|---|
| Node 22.13+ ou 24.3+ (exigência do SDK 58) | 24.21.0 ✅ | npm 11.19 |
| Telemetria das ferramentas desligada | — | `export EXPO_NO_TELEMETRY=1` e `export MAESTRO_CLI_NO_ANALYTICS=1` no perfil do shell (aqui e no Mac) |
| Android SDK + JDK 17 | ❌ (só JDK 25, sem Android SDK) | Necessário para *development build*, emulador e Maestro. **Aguarda o usuário** |
| Expo Go com SDK 58 no aparelho | a conferir | Alternativa enquanto não há Android SDK |

## 1. Criar o projeto (uma vez)

Na raiz do repositório (`/home/wilson/workspace/listas`):

```bash
EXPO_NO_TELEMETRY=1 npx --yes create-expo@5.1.7 mobile \
  --template expo-template-blank-typescript@58.0.32 \
  --no-install --no-agents-md
```

- `create-expo` 5.1.7 é o criador atual (o `create-expo-app` virou atalho para ele). `--no-agents-md` evita que ele gere `AGENTS.md` e `.claude/settings.json` dentro de `mobile/`.
- O template fixa `expo` ~58, `react-native` 0.88.1, `react` 19.3.0 e `typescript` ~6.0.3.

Depois, dentro de `mobile/`:

```bash
cd mobile
printf 'save-exact=true\n' > .npmrc
npm install

# Nativos e do Expo: versões escolhidas pelo SDK 58
EXPO_NO_TELEMETRY=1 npx expo install expo-sqlite react-native-gesture-handler \
  react-native-reanimated react-native-worklets react-native-safe-area-context \
  react-native-screens react-native-svg react-native-keyboard-controller

# JS fora do Expo: versões exatas com ≥ 7 dias (ADR 0005)
npm install --save-exact @react-navigation/native@7.5.1 \
  @react-navigation/native-stack@7.21.0 lucide-react-native@1.62.0

# Testes
EXPO_NO_TELEMETRY=1 npx expo install jest-expo jest @types/jest -- --save-dev
npm install --save-dev --save-exact @testing-library/react-native@14.1.0 \
  test-renderer@1.3.1 @react-native/jest-preset@0.88.1

# Lint e formatação (o expo lint cria o eslint.config.js e instala ESLint + eslint-config-expo)
EXPO_NO_TELEMETRY=1 npx expo lint
npm install --save-dev --save-exact prettier@3.9.10 eslint-config-prettier@10.1.8

# Conferências da cadeia de suprimentos
npm audit signatures
npm audit
npx expo install --check
```

Ainda **não** instalar: `expo-dev-client` (só quando houver Android SDK; decisão do usuário).

## 2. Uso diário (depois da Fase 0)

| Para | Comando |
|---|---|
| Instalar dependências (clone novo, Mac, CI) | `npm ci` |
| Rodar (Expo Go ou *dev build* já instalado) | `npx expo start` |
| Abrir no Android conectado/emulador | `npx expo start --android` |
| Checar tudo (tipos + lint + formatação + testes) | `npm run check` |
| Tipos | `npm run typecheck` (`tsc --noEmit`) |
| Lint | `npm run lint` (`expo lint`) |
| Formatar | `npm run format` (`prettier --write .`) |
| Testes unitários e de componente | `npm test` (`jest`) · um arquivo: `npx jest src/domain/preSelecao.test.ts` |
| Conferir versões contra o SDK | `npx expo install --check` |

Os scripts `check`, `typecheck`, `lint`, `format` e `test` são criados na TL-02 e esta tabela é conferida na TL-06.

## 3. Build (depende do Android SDK; detalhes com o `release-mobile`)

| Para | Comando | Onde |
|---|---|---|
| Gerar `android/` (não versionado) | `npx expo prebuild -p android --clean` | Linux |
| *Development build* no Android | `npx expo run:android` | Linux (Android SDK + JDK 17) |
| Gerar e rodar `ios/` | `npx expo prebuild -p ios --clean` e `npx expo run:ios` | **Só no Mac** |
| Release Android | definido pelo `release-mobile` (PO-005) | Linux |

## 4. Testes ponta a ponta (dono: `qa-mobile`)

```bash
# Maestro CLI (instalação na pasta do usuário, decidida pelo qa-mobile/usuário)
MAESTRO_CLI_NO_ANALYTICS=1 maestro test e2e/
```

Configurações úteis no emulador (via `adb`): `settings put global animator_duration_scale 0` (reduzir movimento), `settings put system font_scale 2.0` (fonte 200%).

## 5. Proposta para o CLAUDE.md (a sessão principal decide)

Substituir "Estado atual: só protótipo…" e o item 4 de "Próximos passos" por uma seção **Comandos**, quando a Fase 0 terminar:

```
## Comandos (app em mobile/; rodar dentro de mobile/)
- Instalar: npm ci
- Rodar: npx expo start (Android: npx expo start --android)
- Checar tudo: npm run check (tsc + expo lint + prettier + jest)
- Um teste: npx jest caminho/do/arquivo.test.ts
- iOS: só no Mac, com npx expo prebuild -p ios e npx expo run:ios
- Exportar EXPO_NO_TELEMETRY=1. Detalhes: docs/tecnico/comandos.md
```

E, se o usuário aceitar o [ADR 0005](adr/0005-icones-e-politica-de-dependencias.md): "Ícones (10, Lucide **1.62.0**, `lucide-react-native` com versão exata)".
