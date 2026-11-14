# ADR 0003 – Dados e estado: `expo-sqlite` síncrono como fonte da verdade, sem biblioteca de estado

- **Status:** **proposto pelo `tech-lead`; decisão final do `dev-banco-dados`** (2026-11-05). O esquema inicial está em [arquitetura §5.2](../arquitetura.md#52-esquema-inicial-proposta); o definitivo vai para `docs/tecnico/banco-de-dados/`.

## Contexto
Regras que pesam: tudo é salvo na hora (D-004/D-020); o desfazer também é salvo na hora (D-021); "fechar o app à força logo depois e reabrir mostra o estado mais recente, nunca um estado parcial" (PO-007 crit. 4, PO-012 crit. 7); operações em lote (limpar concluídos, desmarcar todos) e o desfazer delas; estado "Concluídos recolhido" por lista; dispensa da dica por instalação; contagem de pendentes por lista no Início e uso de cor/ícone (PO-009, PO-011). Offline, sem conta, sem SDK de terceiros.

## Opções de armazenamento
| Opção | Prós | Contras |
|---|---|---|
| **`expo-sqlite`** (SDK 58: 58.0.15) | Transações (lote atômico); consultas de contagem e uso sem carregar tudo; API **síncrona**; parte do Expo (no Expo Go, sem código nativo de terceiros); migrações simples | SQL à mão |
| `@react-native-async-storage/async-storage` | Simples | Sem transação: o lote vira "reescrever um JSON inteiro" e um *kill* no meio pode deixar estado parcial; contagens exigem carregar tudo |
| `expo-file-system` + JSON | Simples | Mesmo problema de atomicidade; reescrita total a cada toque |
| ORM (Drizzle, WatermelonDB) | Tipos, migrações geradas | Dependências a mais para 3 tabelas; Watermelon traz código nativo |

## Opções de estado
| Opção | Prós | Contras |
|---|---|---|
| **Consultas vivas sobre o SQLite + `useReducer` na tela** | Uma fonte da verdade; zero dependência; o Início se atualiza na mesma renderização da escrita | Escrevemos ~40 linhas de infraestrutura (`useLiveQuery`) |
| Zustand/Redux com o estado inteiro em memória | Padrão conhecido | Duas fontes da verdade (memória e disco) para manter em sincronia; mais uma dependência |
| React Query/TanStack | Cache e invalidação prontos | Feito para rede; sobra |

## Decisão (proposta)
- **`expo-sqlite`, API síncrona** (`openDatabaseSync`, `runSync`, `getAllSync`, `withTransactionSync`), SQL puro, migrações por `PRAGMA user_version`, `WAL` + `foreign_keys` + `synchronous = FULL`.
- **Ordem dos itens = `id AUTOINCREMENT`** e **desfazer = reinserir o *snapshot* com o mesmo id**: devolve o item "entre os mesmos vizinhos" sem coluna de posição.
- **Apagar = `DELETE`**; o *snapshot* para desfazer vive **só em memória**, no aviso. Se o app morrer com o aviso aberto, a exclusão vale (é o que a PO-007 pede).
- **Estado:** `useLiveQuery` (contador de versão + `useSyncExternalStore`) e `useReducer` só para o efêmero (edição, deslize aberto, "segurar" de 1 s, aviso, dica). **Sem biblioteca de estado.**
- **Testes da camada de dados sem emulador:** os repositórios recebem um adaptador mínimo (`runSync`, `getAllSync`, `getFirstSync`, `withTransactionSync`). No app, o adaptador é o `expo-sqlite`; no Jest, o **`node:sqlite`** embutido no Node 24 (zero dependência). Sugestão ao `dev-banco-dados`; se o `node:sqlite` der problema, cair para testes no aparelho via Maestro.

## Consequências
- (+) Toda escrita está no disco antes de a tela mudar; nenhum estado parcial em lote (transação).
- (+) O Início nunca mostra número antigo ao voltar de uma lista.
- (−) Escritas no JS *thread*: para este volume (< 1 ms), aceitável. Revisar se um dia houver importação de milhares de itens.
- (−) O SQL fica sem checagem de tipos: compensado por testes de repositório.
- **Pendente de decisão (usuário + `seguranca-privacidade`):** o banco entra ou não no backup automático do Android/iCloud. Padrão do Expo: entra. Ver [plano §6](../planos/PO-007-012-mvp.md#6-decisões-que-dependem-do-usuário).

## Fontes (2026-11-05)
Registro npm: [expo-sqlite](https://registry.npmjs.org/expo-sqlite) (58.0.15, 2026-10-31); [bundledNativeModules.json do sdk-58](https://raw.githubusercontent.com/expo/expo/sdk-58/packages/expo/bundledNativeModules.json); [changelog do SDK 58](https://expo.dev/changelog/sdk-58) (no `expo-sqlite`, só saiu o suporte a libSQL, que não usamos).
