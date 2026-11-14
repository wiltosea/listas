# Documentação técnica

Dono: `tech-lead` (exceto `banco-de-dados/`, do `dev-banco-dados`).

| Arquivo | Conteúdo | Status |
|---|---|---|
| [arquitetura.md](arquitetura.md) | Visão geral, pastas, navegação e modo foco, dados e estado, tema/tokens, acessibilidade, teclado, convenções | Proposta (2026-11-05) |
| [comandos.md](comandos.md) | Criar o projeto, uso diário, build, E2E; proposta para o CLAUDE.md | Planejado (projeto ainda não criado) |
| [adr/0001](adr/0001-stack-expo-sdk-58.md) | Expo SDK 58, CNG, subpasta `mobile/`, Expo Go × *dev build* | Proposto |
| [adr/0002](adr/0002-navegacao-react-navigation.md) | React Navigation 7 `native-stack`, sem *deep links* | Proposto |
| [adr/0003](adr/0003-estado-e-dados-expo-sqlite.md) | `expo-sqlite` síncrono, consultas vivas, sem biblioteca de estado | Proposto (decisão final do `dev-banco-dados`) |
| [adr/0004](adr/0004-gestos-animacao-teclado.md) | Gesture Handler 3, Reanimated 4, Keyboard Controller | Proposto |
| [adr/0005](adr/0005-icones-e-politica-de-dependencias.md) | `lucide-react-native` 1.62.0 e política de dependências | Proposto (confirmação do usuário) |
| [adr/0006](adr/0006-ferramentas-de-qualidade.md) | TypeScript, ESLint, Prettier, Jest, Testing Library, Maestro | Proposto |
| [planos/PO-007-012-mvp.md](planos/PO-007-012-mvp.md) | Tarefas de PO-002, PO-003 e PO-007 a PO-012, donos, ordem, riscos | Proposto |
| [planos/PO-007-012-criterios-app.md](planos/PO-007-012-criterios-app.md) | Critérios [app] que o protótipo não simula, com como verificar | Pronto para dev e QA |
| `banco-de-dados/` | Esquema e consultas | A criar pelo `dev-banco-dados` |
