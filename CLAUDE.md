# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projeto

App de listas no estilo to-do list, com **várias listas independentes**. O usuário conversa em português (pt-BR); textos do app também em pt-BR.

Estado atual: o MVP (PO-007 a PO-012) está implementado em `mobile/` (Expo SDK 58, React Native 0.88, TypeScript), **ainda sem teste em aparelho**: só tipos, testes das regras e empacotamento Android foram conferidos.

## Comandos (dentro de `mobile/`)

- `npm ci`: instalar dependências (versões exatas).
- `npx expo start`: rodar (Expo Go ou emulador; `--android` abre no Android conectado).
- `npm run check`: tipos (`tsc --noEmit`) + testes das regras (`node --test src/logic.test.mjs`).
- Um teste só: `node --test --test-name-pattern="contagem" src/logic.test.mjs`.

## Arquitetura do app (`mobile/`)

- `App.tsx`: troca entre três telas por estado (`home`, `new`, `list`), sem biblioteca de navegação. É isso que garante o modo foco: de uma lista só se volta ao Início.
- `src/store.ts`: SQLite (`expo-sqlite`) com escrita síncrona; cada função grava e avisa as telas (`useLists`). O desfazer reinsere o item com o mesmo `id`, e a ordem dos itens é o `id`.
- `src/logic.ts`: regras puras (contagem, pré-seleção de cor e ícone, limites), sem React Native, para rodar no teste do Node.
- `src/tokens.ts`: cores, paleta e ícones, transcritos de `docs/ui/tokens.md`. `src/ui.tsx`: estilos e hooks compartilhados.
- `src/Home.tsx`, `src/NewList.tsx` (também é a tela "Editar lista", pelo `editId`), `src/ListScreen.tsx`, `src/Lixeira.tsx`: as telas. A lixeira usa `deleted_at` em `lists` (apagar de vez sozinho após 30 dias, em `store.ts`). A `ListScreen` guarda só o estado passageiro (edição, deslize aberto, 1 s do item marcado, aviso de desfazer).
- O plano em `docs/tecnico/` previa React Navigation, Reanimated, Gesture Handler e Keyboard Controller; o app usa só o que vem no React Native (`Animated`, `PanResponder`, `KeyboardAvoidingView`). Adicionar essas bibliotecas só se o teste em aparelho mostrar necessidade.

## Plataforma e stack

- Frontend em **React Native**, rodando nativamente no **Android** primeiro e depois no **iPhone**. O build de iOS será feito pelo usuário em outro computador (Mac), então nada pode depender de ferramentas de iOS nesta máquina (Linux/Fedora).
- Framework visual: **`StyleSheet` do React Native + tokens próprios em TypeScript** (gerados de `docs/ui/tokens.md`), decidido pelo usuário em 2026-11-05 (análise em `docs/ui/frontend/framework.md`, D-019). Sem biblioteca de estilo extra.
- Ícones: Lucide pelo pacote `lucide-react-native` com **versão exata fixada** (caminho A de `docs/ui/frontend/assets.md` §3; hoje 1.69.0), decidido pelo usuário em 2026-11-05. Protótipo e `assets/icons/` seguem a mesma versão. A lixeira é `trash`.

## Regras de produto (decididas com o usuário)

Registro completo e motivos em `docs/produto/decisoes.md` (D-001 a D-030); visão em `docs/produto/visao.md`.

- **Público e mercado:** só adultos (18+), só Brasil (pt-BR) no lançamento; inglês avaliado depois do lançamento.
- **Dados:** offline e sem conta; nenhum dado identificável sai do aparelho sem consentimento específico. O MVP não tem nenhum SDK de terceiros nem analytics.
- **Posicionamento:** "listas simples para quem se distrai fácil", categoria Produtividade. TDAH só na descrição longa da loja, com o aviso "não é dispositivo médico"; nunca no nome, ícone, título ou descrição curta. O app não é de saúde: nada de diagnóstico, autoteste, sintomas ou conteúdo sobre TDAH.
- **Receita:** núcleo sempre grátis, sem anúncios; extras por compra única só depois do portão de retenção (D30 ≥ 4,5%). A versão 1.0 sai grátis e sem compras.
- **Modo foco:** ao entrar numa lista, **só ela fica acessível**. Sem abas, menu lateral, gesto ou atalho para outras listas. A única saída é o botão "Sair da lista", que volta para a tela inicial. O botão voltar do Android deve fazer o mesmo (sair para o início, nunca pular para outra lista). (Uma caixa de entrada só de escrita está apenas em teste, no protótipo e na pesquisa F2; não implementar sem nova decisão.)
- **Sair não pede confirmação.** Toda alteração é salva na hora (cada item criado, marcado, editado ou apagado é persistido imediatamente no aparelho; não existe botão "salvar").
- **Desfazer:** toda ação destrutiva (apagar item, limpar concluídos, recomeçar lista, apagar lista) pode ser desfeita por alguns segundos, por um aviso que não bloqueia a tela; o desfazer também é salvo na hora. Nunca há diálogo de confirmação.
- **Adição rápida:** no campo de novo item, Enter do teclado adiciona o item, limpa o campo e mantém o foco/teclado aberto para o próximo (em RN: `onSubmitEditing` + `submitBehavior="submit"`). O botão "+" continua existindo.
- **Editar/apagar:** tocar no texto do item abre a edição no próprio lugar (Enter ou tocar fora salva; texto vazio mantém o original), e "Apagar" fica disponível a partir daí. O deslize é um **atalho**: para a direita revela "Editar"; para a esquerda revela "Apagar". Não há botão X na linha. Tocar em qualquer item fecha um item aberto. No primeiro uso, uma dica dispensável explica o deslize (substitui o texto fixo do rodapé). Oferecer as mesmas ações como `accessibilityActions` para leitores de tela.
- **Concluídos:** itens concluídos vão para a seção "Concluídos" abaixo dos pendentes. Ao concluir, a marcação aparece antes de o item mudar de lugar, com transição curta (respeitando "reduzir movimento") e anúncio ao leitor de tela. A seção mostra a quantidade no título e pode ser recolhida; o app lembra o estado de cada lista.
- **Início:** cada lista mostra quantos itens faltam (no lugar de "X de Y concluídos"), em tom neutro, sem vermelho.
- **Cada lista tem nome, cor e ícone** (o ícone substituiu a letra inicial). Na criação, cor e ícone já vêm pré-selecionados com a próxima cor e o próximo ícone ainda não usados (o ciclo recomeça quando todos estiverem em uso); só o nome é obrigatório; cor e ícone são sempre grátis.
  - Cores: Azul `#2B59C3`, Verde `#2F7D4F`, Laranja `#C2570C`, Roxo `#6D4BC2`, Rosa `#B83A75`.
  - Ícones (10, Lucide, versão fixada no app): carrinho (`shopping-cart`), maleta (`briefcase`), avião (`plane`), livro (`book-open`), casa (`house`), coração (`heart`), haltere (`dumbbell`), estudos (`graduation-cap`), remédio (`pill`), presente (`gift`).
- **Editar e apagar lista (D-036 a D-039; PO-028, PO-029, PO-031; implementado em `mobile/` mas sem teste em aparelho):** de dentro da lista, um botão visível no cabeçalho abre "Editar lista" (nome, cor e ícone, no formulário da criação já preenchido; salva na hora). "Apagar lista" fica nessa tela, separado e em vermelho; não pede confirmação, volta ao Início e mostra o aviso "Desfazer". Se o aviso some, a lista vai para a **lixeira de listas**, onde pode ser restaurada. Não há editar nem apagar lista pelo Início. A lixeira abre pelo Início, por um acesso discreto que só aparece quando há listas nela, e nunca de dentro de uma lista; guarda cada lista por 30 dias e depois apaga de vez sozinha; permite "apagar de vez" por lista e "Esvaziar lixeira", sem confirmação e com o aviso "Desfazer" (L-1 a L-3, respondidas em 2026-11-16).
- **Senha do app (D-043; implementado em `mobile/` mas sem teste em aparelho):** PIN opcional de 4 a 6 números, criado/trocado/removido em "Ajustes" (engrenagem no Início). Pede a senha ao abrir e ao voltar após 30 s em segundo plano. Sem recuperação: "Esqueci a senha" leva a reiniciar o app, que apaga tudo (segurar o botão por 3 s; exceção a "sem confirmação"). Só tranca a tela, sem criptografar o banco; hash com sal em `expo-secure-store` (`src/security.ts`), tela em `src/Lock.tsx`. Com senha, capturas de tela ficam bloqueadas (`expo-screen-capture`).
- Ao criar uma lista, o app entra direto nela.
- **Fora do MVP:** lembretes, "compartilhar para o app", widget, conta/nuvem, IA, anúncios, *streaks* e gamificação.

## Processo de trabalho

O usuário é o dono do produto e tem a palavra final. Não há subagentes no projeto: a sessão principal faz o trabalho direto, no tamanho que o pedido pede.

- **Pedido novo (funcionalidade, mudança, problema):** conferir as regras de produto acima e `docs/produto/decisoes.md`. Se o pedido contradiz uma decisão registrada, ou deixa uma dúvida de produto em aberto, perguntar ao usuário antes de mexer.
- **Mudança de interface:** ver o comportamento de referência em `prototipo/` e os tokens em `docs/ui/`, e seguir as regras de produto (modo foco, sem confirmação, desfazer, áreas de toque de 44px, acessibilidade). Se a mudança alterar uma regra, atualizar o `CLAUDE.md` e registrar a decisão em `docs/produto/decisoes.md`.
- **Implementação:** código em `mobile/`, seguindo a arquitetura descrita acima e as decisões em `docs/tecnico/adr/`. Regras novas vão em `src/logic.ts` com teste em `src/logic.test.mjs`. Rodar `npm run check` (dentro de `mobile/`) antes de dar o trabalho por pronto.
- **Textos:** pt-BR, tom neutro e curto, consistentes com os já usados no app (`docs/conteudo/`).
- **Antes de um lançamento:** revisar privacidade e dados (LGPD, política de privacidade, formulário de Segurança dos dados da Google Play, permissões, licenças de terceiros, sem SDK de terceiros nem analytics), dependências (`npm audit`) e o pacote gerado (APK/AAB). Achado **Crítico** ou **Alto** aberto bloqueia o lançamento, salvo se o usuário aceitar o risco por escrito. Testes de vulnerabilidade só neste projeto e em ambientes do usuário, nunca em terceiros.
- **Ollama (opcional):** as partes mecânicas (resumir, extrair, classificar, rascunhar) podem ser delegadas a modelos locais via `scripts/ollama.sh`, revisando todo resultado. Regras em `docs/processo/delegacao-ollama.md`.

Nada é publicado em loja, enviado para revisão, commitado ou enviado ao repositório sem autorização explícita do usuário.

### Documentação

`docs/` guarda o histórico das decisões e dos planos de quando o projeto era conduzido por um time de agentes (PO-001 a PO-031). Os arquivos de `docs/produto/`, `docs/design/`, `docs/ux/`, `docs/conteudo/`, `docs/research/`, `docs/seguranca/` e `docs/tecnico/planos/` são registro e referência: não precisam ser seguidos como processo, e as menções a agentes neles são só histórico. `docs/produto/decisoes.md` (decisões D-001 em diante), `docs/ui/` (tokens e componentes) e `docs/tecnico/` (arquitetura e ADRs) seguem valendo como fonte; quando mudarem, atualizar o arquivo correspondente. O `CLAUDE.md` e `docs/processo/` são mantidos pela sessão principal.

## Visual

- Fonte do sistema (Roboto no Android, San Francisco no iOS).
- Fundo `#F4F5F7`, cartões brancos com borda `#E3E5EA`, texto `#16181D`, texto secundário `#5B616E`, botão principal `#16181D`, ação de apagar `#B42318`.
- Áreas de toque de no mínimo 44px.

## Arquivos

- `assets/icons/`: os 10 SVGs da Lucide + `LICENSE`. A licença (ISC, mais o trecho MIT dos ícones derivados do Feather a partir da 1.x) exige manter o aviso de copyright junto ao app (ex.: tela "Sobre").
- `prototipo/`: código-fonte do protótipo navegável (formato `.dc.html` do canvas de design do claude.ai). `Main.dc.html` contém toda a lógica e as três telas (Início, Dentro da lista, Nova lista); os outros arquivos só abrem `Main` numa tela inicial diferente. Serve como referência de comportamento e layout para a implementação em React Native.
- `docs/`: documentação do projeto (ver "Documentação" acima). `docs/ui/` tem tokens (claro e escuro), átomos, moléculas, organismos e padrões do protótipo atual.
- Protótipo publicado: https://claude.ai/artifact/12MeLCaZFeSDVni4sLrr1K

## Próximos passos

1. Design do MVP (PO-007 a PO-012) aprovado para engenharia em 2026-11-05 (`docs/design/planos/PO-007-012-mvp-regras-revisadas.md` §11). Falta trocar os ícones do protótipo para a versão fixada (caminho A) e incluir o contador do nome (limite de 40 caracteres).
2. Pesquisa F2 (6 a 8 sessões com adultos com TDAH): materiais em `docs/research/PO-018-f2/`; faltam as decisões do usuário (protocolo §11), a revisão do termo por advogado(a) e o F2-2.
3. Testar o app num aparelho Android (Expo Go ou emulador) e corrigir o que aparecer: teclado, deslize, voltar do Android e TalkBack nunca rodaram de verdade.
4. Antes do lançamento: nome do app (P-03), identificador do pacote, ícone, tela "Sobre" com a licença da Lucide, privacidade, testes de vulnerabilidade e release. Backlog e roadmap em `docs/produto/`.
