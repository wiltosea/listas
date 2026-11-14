# ADR 0006 – Ferramentas de qualidade: tipos, lint, formatação e testes

- **Status:** proposto (2026-11-05) · **Autor:** `tech-lead` (E2E: o `qa-mobile` é o dono dos fluxos e pode propor outra ferramenta).

## Contexto
Precisamos de: checagem de tipos, lint que impeça cores e textos soltos (D-031: só tokens; textos do W-1), formatação automática, testes unitários (regras puras), de componente (toque, acessibilidade) e ponta a ponta no Android (voltar, teclado, leitor de tela não; isso é manual). Nada pode depender de ferramentas de iOS nesta máquina.

## Decisão

| Camada | Ferramenta (versão em 2026-11-05) | Observação |
|---|---|---|
| Tipos | TypeScript ~6.0.3 (do template SDK 58), `strict: true`; `npx tsc --noEmit` | Não adotar o TS 7 antes do Expo |
| Lint | `npx expo lint` (instala ESLint e `eslint-config-expo` 58.0.4, configuração *flat*) | Regras locais: `no-restricted-syntax` contra literais de cor (`#…`, `rgb(`) fora de `src/theme/`; aviso para texto literal em JSX fora de `src/i18n/`; `react-hooks` (já no config) |
| Formatação | Prettier 3.9.10 + `eslint-config-prettier` 10.1.8 | Prettier formata; ESLint não opina sobre estilo |
| Unitários e de componente | `jest-expo` 58.0.14 (Jest 30) + `@testing-library/react-native` 14.1.0 (+ *peer* `test-renderer` 1.3.1) | Domínio (pré-seleção, contagem, cortes de texto, desfazer), reducer da lista com relógio falso (1 s, 8 s), componentes (papéis, rótulos, `accessibilityActions`, desativado) |
| Dados | Jest + `node:sqlite` (Node 24) por trás do adaptador do repositório ([ADR 0003](0003-estado-e-dados-expo-sqlite.md)) | Sem emulador; transações e desfazer testados de verdade |
| Sincronia de tokens | Teste Jest que lê `../docs/ui/tokens.md` | Quebra se docs e código divergirem |
| Ponta a ponta (Android) | **Maestro** CLI 2.12.1 (YAML), com *development build* em emulador ou aparelho | Requer Android SDK + JDK 17 (pendente do usuário). `MAESTRO_CLI_NO_ANALYTICS=1`. Cobre adição rápida, voltar do Android, fechar à força e reabrir, reduzir movimento (via `adb`), fonte 200% |
| Manual (sem automação) | TalkBack e VoiceOver; "Tempo para agir"; voltar preditivo | Roteiro do `qa-mobile` com os critérios [app] |

**Por que Maestro e não Detox:** o Detox exige configuração nativa por plataforma e build de teste específico; o Maestro roda sobre o app instalado, em YAML, no Linux com Android, e o mesmo fluxo roda depois no simulador do Mac. Por que não Appium: pesado demais para 3 telas.

**Descartado:** `eslint-plugin-react-native` (última versão 5.0.0, de 2024-12, sem suporte declarado a ESLint 10): as duas regras que o `framework.md` §5 citava (`no-color-literals`, `no-inline-styles`) viram `no-restricted-syntax` local, sem dependência.

## Consequências
- `npm run check` = `tsc --noEmit` + `expo lint` + `prettier --check` + `jest` (definido no esqueleto; ver [comandos.md](../comandos.md)).
- O `qa-mobile` só automatiza o E2E quando o Android SDK existir nesta máquina.

## Fontes (2026-11-05)
Registro npm: [jest-expo](https://registry.npmjs.org/jest-expo) (58.0.14; *peers* Jest 29/30 e `@react-native/jest-preset` ^0.88.1), [@testing-library/react-native](https://registry.npmjs.org/@testing-library/react-native) (14.1.0; *peer* `test-renderer` ^1), [eslint-config-expo](https://registry.npmjs.org/eslint-config-expo) (58.0.4), [eslint-plugin-react-native](https://registry.npmjs.org/eslint-plugin-react-native) (5.0.0, 2024-12-30), [prettier](https://registry.npmjs.org/prettier); [Maestro, releases](https://github.com/mobile-dev-inc/Maestro/releases) (cli-2.12.1, 2026-11-02); template [blank-typescript sdk-58](https://raw.githubusercontent.com/expo/expo/sdk-58/templates/expo-template-blank-typescript/package.json) (TypeScript ~6.0.3).
