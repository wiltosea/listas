# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projeto

App de listas no estilo to-do list, com **várias listas independentes**. O usuário conversa em português (pt-BR); textos do app também em pt-BR.

Estado atual: só protótipo. Ainda não existe código do app, nem comandos de build, lint ou teste.

## Plataforma e stack

- Frontend em **React Native**, rodando nativamente no **Android** primeiro e depois no **iPhone**. O build de iOS será feito pelo usuário em outro computador (Mac), então nada pode depender de ferramentas de iOS nesta máquina (Linux/Fedora).
- Framework visual: **ainda não escolhido**. Sugestão em aberto: Expo + Tamagui ou React Native Paper. A análise e a recomendação são do subagente `design-ops` (em `docs/ui/frontend/framework.md`); a decisão final é do usuário. Confirmar com o usuário antes de criar o projeto.
- Ícones: Lucide (`lucide-react-native` ou os SVGs locais de `assets/icons/`).

## Regras de produto (decididas com o usuário)

- **Modo foco:** ao entrar numa lista, **só ela fica acessível**. Sem abas, menu lateral, gesto ou atalho para outras listas. A única saída é o botão "Sair da lista", que volta para a tela inicial. O botão voltar do Android deve fazer o mesmo (sair para o início, nunca pular para outra lista).
- **Sair não pede confirmação.** Toda alteração é salva na hora (cada item criado, marcado, editado ou apagado é persistido imediatamente no aparelho; não existe botão "salvar").
- **Adição rápida:** no campo de novo item, Enter do teclado adiciona o item, limpa o campo e mantém o foco/teclado aberto para o próximo (em RN: `onSubmitEditing` + `blurOnSubmit={false}`). O botão "+" continua existindo.
- **Editar/apagar item por deslize:** deslizar o item para a direita revela "Editar" (edição no próprio lugar; Enter ou tocar fora salva, texto vazio mantém o original); para a esquerda revela "Apagar". Não há botão X na linha. Tocar em qualquer item fecha um item aberto. Oferecer as mesmas ações como `accessibilityActions` para leitores de tela.
- Itens concluídos vão para uma seção "Concluídos" abaixo dos pendentes.
- **Cada lista tem nome, cor e ícone** (o ícone substituiu a letra inicial).
  - Cores: Azul `#2B59C3`, Verde `#2F7D4F`, Laranja `#C2570C`, Roxo `#6D4BC2`, Rosa `#B83A75`.
  - Ícones (10, Lucide v0.460.0): carrinho (`shopping-cart`), maleta (`briefcase`), avião (`plane`), livro (`book-open`), casa (`house`), coração (`heart`), haltere (`dumbbell`), estudos (`graduation-cap`), remédio (`pill`), presente (`gift`).
- Ao criar uma lista, o app entra direto nela.

## Time de agentes e processo

O usuário é o dono do produto e tem a palavra final. O subagente **`product-owner`** é a porta de entrada: todo pedido novo (funcionalidade, mudança, problema) passa primeiro por ele, que cria a história com critérios de aceite em `docs/produto/`, prioriza e diz quais agentes acionar e em que ordem. A sessão principal aciona os agentes nessa ordem, em sequência (subagentes não chamam uns aos outros); só roda em paralelo agentes independentes que o `lider-design` indicar como paralelos, e só pula etapas que o `product-owner` marcar como não aplicáveis.

### Fluxo completo

1. **`product-owner`**: história, critérios de aceite, prioridade e encaminhamento entre as áreas.
2. **`lider-design`**: se o item envolve pesquisa, UX, textos ou interface, monta o plano de design: decide quais agentes de design agem, em que ordem e com que demanda. A sessão principal segue esse plano e volta a ele entre as etapas quando houver dúvida ou conflito.
3. Agentes de design, conforme o plano (ordem padrão):
   - **`pesquisador-design`** (opcional): evidências quando faltar base para a decisão.
   - **`analista-ux`**: obrigatório antes de qualquer alteração de UI. Parecer "Não recomendado" ou perguntas em aberto → levar ao usuário antes de seguir.
   - **`ux-writer`** (se houver texto), **`design-ops`** (se houver token, componente ou padrão novo).
   - **`designer-ui`**: altera o protótipo (único que mexe em `prototipo/`).
   - **`design-ops`**: registra o que mudou.
4. **`lider-design`**: revisão final de design (Aprovado para engenharia / Ajustes necessários).
5. **`tech-lead`**: plano técnico em `docs/tecnico/`.
6. **`dev-banco-dados`** (se houver dados novos ou consultas) e **`dev-react-native`**: implementação.
7. **`tech-lead`**: revisão de código (Aprovado / Ajustes necessários).
8. **`qa-mobile`**: testes (Liberado / Bloqueado). Bugs voltam ao desenvolvedor responsável.
9. **`product-owner`**: aceite da entrega.

Antes de cada lançamento: **`seguranca-privacidade`** e os testes de vulnerabilidade aplicáveis (**`pentest-mobile`**, **`pentest-banco-dados`**, **`pentest-web`**, **`pentest-backend`**), depois **`release-mobile`**. Achado **Crítico** ou **Alto** aberto bloqueia o lançamento, salvo se o usuário aceitar o risco por escrito. Os agentes de pentest só testam este projeto e ambientes do usuário, nunca terceiros, e não corrigem código.

**Delegação ao Ollama:** todos os agentes delegam as partes mecânicas do trabalho (resumir, extrair, classificar, rascunhar) a modelos locais via `scripts/ollama.sh`, quebrando as tarefas o máximo possível e revisando todo resultado. Regras em `docs/processo/delegacao-ollama.md`.

Nada é publicado em loja, enviado para revisão, commitado ou enviado ao repositório sem autorização explícita do usuário.

### Donos de cada pasta

| Pasta | Dono |
|---|---|
| `docs/produto/` | `product-owner` |
| `docs/research/` | `pesquisador-design` |
| `docs/design/` | `lider-design` |
| `docs/ux/` | `analista-ux` |
| `docs/conteudo/` | `ux-writer` |
| `docs/ui/` | `design-ops` (nunca altera o projeto) |
| `prototipo/` | `designer-ui` |
| `docs/tecnico/`, esqueleto e configs compartilhadas | `tech-lead` |
| `docs/tecnico/banco-de-dados/` e camada de dados do app | `dev-banco-dados` |
| Código do app (telas e funcionalidades) | `dev-react-native` |
| `docs/qa/` e testes ponta a ponta | `qa-mobile` |
| `docs/release/`, configs de build e CI | `release-mobile` |
| `docs/seguranca/privacidade/` | `seguranca-privacidade` |
| `docs/seguranca/{mobile,web,backend,banco-de-dados}/` | `pentest-*` |
| `CLAUDE.md` | sessão principal (os agentes só propõem mudanças) |
| `docs/processo/`, `scripts/` | sessão principal |

## Visual

- Fonte do sistema (Roboto no Android, San Francisco no iOS).
- Fundo `#F4F5F7`, cartões brancos com borda `#E3E5EA`, texto `#16181D`, texto secundário `#5B616E`, botão principal `#16181D`, ação de apagar `#B42318`.
- Áreas de toque de no mínimo 44px.

## Arquivos

- `assets/icons/`: os 10 SVGs da Lucide + `LICENSE` (ISC). A licença exige manter o aviso de copyright junto ao app (ex.: tela "Sobre").
- `prototipo/`: código-fonte do protótipo navegável (formato `.dc.html` do canvas de design do claude.ai). `Main.dc.html` contém toda a lógica e as três telas (Início, Dentro da lista, Nova lista); os outros arquivos só abrem `Main` numa tela inicial diferente. Serve como referência de comportamento e layout para a implementação em React Native.
- `docs/`: documentação de cada agente (ver tabela "Donos de cada pasta"). `docs/ui/` ainda não existe; o primeiro passo do `design-ops` é criá-la a partir do protótipo.
- `.claude/agents/`: os 17 subagentes do projeto.
- Protótipo publicado: https://claude.ai/artifact/12MeLCaZFeSDVni4sLrr1K

## Próximos passos

1. `design-ops` analisar os frameworks e recomendar um; usuário escolher o framework visual.
2. `tech-lead` definir a arquitetura (com o `dev-banco-dados` para o armazenamento) e criar o projeto React Native; implementar as telas seguindo o protótipo, pelo fluxo completo.
3. Atualizar este arquivo com os comandos de build, lint e teste assim que existirem.
