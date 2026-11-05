# Registro de decisões de produto

Cada decisão: data, quem decidiu, decisão, motivo. Mudanças em decisões do usuário só valem após confirmação dele.

> As decisões D-001 a D-011 foram tomadas pelo usuário antes da criação deste registro e estão no CLAUDE.md. Foram registradas aqui em 2026-11-04. O motivo, quando não estava escrito, aparece como "não registrado".

| ID | Data | Quem decidiu | Decisão | Motivo |
|---|---|---|---|---|
| D-001 | 2026-11-04 | Usuário | App de listas no estilo to-do, com **várias listas independentes**, textos em pt-BR. | Conceito do produto. |
| D-002 | 2026-11-04 | Usuário | Frontend em **React Native**, Android primeiro e depois iPhone; build de iOS feito pelo usuário num Mac, nada depende de iOS nesta máquina. | Restrição de ambiente (Linux/Fedora). |
| D-003 | 2026-11-04 | Usuário | **Modo foco:** dentro de uma lista, só ela fica acessível; sem abas, menu lateral, gesto ou atalho para outras listas. Saída única: "Sair da lista" → Início. Botão voltar do Android faz o mesmo. | Evitar distração (motivo detalhado não registrado). |
| D-004 | 2026-11-04 | Usuário | **Sair não pede confirmação**; toda alteração é salva na hora no aparelho; não existe botão "salvar". | Não registrado (provável: sem fricção e sem perda de dados). |
| D-005 | 2026-11-04 | Usuário | **Adição rápida:** Enter adiciona o item, limpa o campo e mantém o teclado aberto; botão "+" continua existindo. | Registrar vários itens em sequência rapidamente. |
| D-006 | 2026-11-04 | Usuário | **Editar/apagar por deslize:** direita revela "Editar" (edição no lugar; Enter ou tocar fora salva; vazio mantém o original); esquerda revela "Apagar". Sem botão X na linha. Tocar em qualquer item fecha o item aberto. Mesmas ações como `accessibilityActions`. | Linha limpa, sem botões; acessibilidade garantida. |
| D-007 | 2026-11-04 | Usuário | Itens concluídos vão para a seção "Concluídos", abaixo dos pendentes. | Pendentes em evidência. |
| D-008 | 2026-11-04 | Usuário | Cada lista tem **nome, cor e ícone** (ícone substituiu a letra inicial). 5 cores (Azul, Verde, Laranja, Roxo, Rosa) e 10 ícones Lucide v0.460.0. | Reconhecimento visual das listas. |
| D-009 | 2026-11-04 | Usuário | Ao criar uma lista, o app entra direto nela. | Ir direto à ação. |
| D-010 | 2026-11-04 | Usuário | Visual: fonte do sistema, paleta definida no CLAUDE.md, áreas de toque ≥ 44px. | Consistência e acessibilidade. |
| D-011 | 2026-11-04 | Usuário | Ícones Lucide (licença ISC): manter aviso de copyright no app (ex.: tela "Sobre"). | Exigência da licença. |
| D-012 | 2026-11-04 | Usuário | Refinar o produto para ser **comercialmente interessante** e **funcionar melhor para quem tem TDAH**. | Pedido do usuário; aberto como épico [PO-001](historias/PO-001-refinamento-produto-tdah.md). |

## Pendentes de decisão do usuário
- Framework visual (Expo + Tamagui, React Native Paper ou outro). Bloqueia a criação do projeto (PO-002).
- Escopo das perguntas da PO-001 (ver seção "Perguntas para o usuário" na história).
