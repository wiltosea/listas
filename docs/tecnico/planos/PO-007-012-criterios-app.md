# Critérios [app] – o que o protótipo não simula (PO-003, PO-007 a PO-012)

- **Autor:** `tech-lead` · **Data:** 2026-11-05 · **Para:** `dev-react-native` (implementar), `dev-banco-dados` (persistência), `qa-mobile` (testar).
- **Origem:** critérios marcados **[app]** na [UX-A](../../ux/PO-007-012-dentro-da-lista.md) §6 e §10.4 e na [UX-B](../../ux/PO-009-011-inicio-e-nova-lista.md) §6; limites D3-3 a D3-6 do [README de docs/ui](../../ui/README.md#conferência-do-ui-1-do-3); [plano de design](../../design/planos/PO-007-012-mvp-regras-revisadas.md) §5 (linha de 2026-11-05 sobre D3-3 a D3-6) e §11.1/§11.2 (R-4); critérios de persistência das histórias. O protótipo continua sendo a referência para tudo o que não está aqui.
- **Como ler:** cada linha tem um id (`A-nn`), o critério, a origem e **como verificar** no app. "Manual" = sem automação (leitor de tela, configurações do sistema). "Maestro" = automatizável quando houver Android SDK. "Jest" = teste de unidade/componente.

## 1. Voltar do Android, gestos do sistema e ciclo de vida

| Id | Critério | Origem | Como verificar |
|---|---|---|---|
| A-01 | Na lista, sem nada aberto, o voltar do Android (botão e gesto, inclusive o preditivo) leva **ao Início**, nunca a outra lista. A pilha nunca tem duas listas | D-003, CLAUDE.md | Jest (invariante da pilha) + Maestro (`pressKey: back`) + manual com gesto |
| A-02 | Durante a edição, o **primeiro** voltar fecha o teclado e **salva e fecha a edição**; o segundo sai da lista. Nunca existe edição aberta sem teclado. Vale também para fechar o teclado por gesto ou pelo botão do teclado | UX-A C2, D7, PO-008 crit. 8 | Maestro + manual (Gboard e Samsung Keyboard se possível) |
| A-03 | Com um item aberto pelo deslize, o voltar **fecha o item**; o voltar seguinte sai da lista | UX-A Dt3, `padroes.md` §2 | Maestro |
| A-04 | Com o aviso aberto, voltar (ou "Sair da lista") sai, a ação vale e o aviso some; ao reabrir a lista, nada de aviso e o item apagado não está lá | PO-007 crit. 5, UX-A crit. 8 | Maestro |
| A-05 | Na Nova lista, o voltar do Android (e o gesto de voltar do iOS) volta ao Início sem criar lista e sem confirmação | UX-B PO-011 crit. 12 | Maestro + manual iOS |
| A-06 | **iOS:** na tela da lista, o gesto de voltar pela borda esquerda está **desligado** (o deslize para a direita de um item não tira a pessoa da lista) | UX-A I4, PO-008 crit. 12 | Manual no Mac (simulador) |
| A-07 | App vai para o **segundo plano** durante a edição: a edição é salva. Com o aviso aberto: o aviso some e a ação vale | UX-A I7, PO-008 crit. 7, UX-A crit. 3 | Maestro (`pressKey: home` + reabrir) |
| A-08 | **Fechar à força** logo depois de apagar, desfazer, concluir, editar, limpar concluídos ou desmarcar todos, e reabrir: aparece o estado mais recente, **nunca um lote pela metade** | PO-007 crit. 4, PO-012 crit. 7 | Maestro (`stopApp`/`killApp` + `launchApp`) + Jest do repositório (transação) |
| A-09 | Fechar à força **durante o 1 s** em que o item marcado fica no lugar: ao reabrir, o item está concluído (a gravação é imediata) | UX-A D10, D-004 | Maestro |
| A-10 | Estado recolhido de "Concluídos" e dispensa da dica continuam depois de fechar à força e reabrir | PO-010 crit. 6, PO-008 crit. 10 | Maestro |
| A-11 | O app abre sempre no Início | arquitetura §4 | Maestro |

## 2. Teclado e espaço na tela (tela de referência 360 × 640 dp)

| Id | Critério | Origem | Como verificar |
|---|---|---|---|
| A-20 | Com o teclado aberto (novo item ou edição), o cabeçalho fica **compacto** (61 dp: "Sair da lista", ladrilho, nome em 1 linha com "…"); contagem e selo ficam ocultos **também para o leitor de tela**; ao fechar o teclado, o normal volta. A troca acompanha o teclado, sem animação própria | UX-A §10.4 crit. 1 e 3 | Manual em emulador 360 × 640 |
| A-21 | Depois da troca normal → compacto, o **item em edição** e o **item recém-adicionado** continuam visíveis acima do teclado (e do aviso) | UX-A §10.4 crit. 2, condição (a), D3-5 | Manual + Maestro (`assertVisible`) |
| A-22 | A 360 × 640 dp com teclado aberto e aviso visível: **≥ 2 linhas** de item de 1 linha visíveis (3 sem aviso), com navegação por gestos **e** por três botões | UX-A §10.4 crit. 4, `padroes.md` §9.1 | Manual em emulador |
| A-23 | A barra inferior com teclado usa `space.xs` em cima e embaixo; sem teclado, área segura + `space.sm` | D3-3, `barra-inferior.md` | Manual |
| A-24 | Aviso **acima da barra do novo item**, subindo com o teclado; nunca cobre o campo nem o "+" | UX-A D3, crit. 1 e 5 | Manual |
| A-25 | Adição rápida: Enter adiciona, limpa, **mantém foco e teclado**; concluir, deslizar e tocar em "Desfazer" com o campo em foco **não fecham o teclado** | D-005, PO-008 crit. 14, UX-A crit. 5 | Maestro + manual |
| A-26 | Nova lista: foco inicial no nome com teclado aberto; a linha "Cor e ícone já escolhidos. Pode trocar." e o botão "Criar e abrir lista" ficam visíveis acima do teclado a 360 × 640 dp | UX-B crit. 11, `padroes.md` §9.2 | Manual |

## 3. Leitor de tela (TalkBack e VoiceOver)

| Id | Critério | Origem | Como verificar |
|---|---|---|---|
| A-30 | Cada item é **um elemento** só: papel caixa de seleção com estado, **rótulo = só o texto do item**, ações "Editar" e "Apagar"; tocar duas vezes conclui/desmarca. O círculo não é um alvo separado | UX-A crit. PO-008 13, §10.4 crit. 5, D3-6 | Jest (papéis, rótulos, ações) + manual |
| A-31 | Aviso: o aparecimento é **anunciado sem mover o foco**; "Desfazer" fica na ordem de leitura entre o último elemento da lista e o campo de novo item; existe a ação **"Fechar aviso"** | UX-A PO-007 crit. 10, plano §5 | Manual (TalkBack e VoiceOver) |
| A-32 | Com leitor de tela ativo, o aviso **não some por tempo**; some ao desfazer, fechar, ser substituído, sair ou ir para o segundo plano | UX-A D1, PO-007 crit. 3 | Manual |
| A-33 | Foco depois de apagar: item seguinte da seção (ou anterior; ou campo de novo item se a lista ficou vazia). Depois de desfazer: o item devolvido | UX-A PO-007 crit. 11 | Manual |
| A-34 | Concluir/desmarcar anuncia "Item concluído: {item}" / "Item desmarcado: {item}" (variante com seção recolhida); foco fica no item durante o 1 s e depois vai para quem ocupou o lugar (ou para o cabeçalho) | UX-A PO-010 crit. 6, W-1 §5.8 | Manual |
| A-35 | "Concluídos (n)": botão com estado aberto/recolhido; recolhida, os itens saem da árvore; ações "Desmarcar todos" e "Limpar concluídos" no cabeçalho, **abertas ou recolhidas**; sem concluídos, as ações não existem | UX-A PO-010 crit. 7, PO-012 crit. 2 e 3 | Jest + manual |
| A-36 | Resultado do lote anunciado; foco no primeiro pendente (desmarcar todos) ou no último pendente (limpar), ou no campo de novo item | UX-A PO-012 crit. 8 | Manual |
| A-37 | Dica **não é anunciada** ao aparecer, mas é o primeiro elemento da área de itens na ordem de leitura, com o rótulo do W-1 que cita as ações | UX-A PO-008 crit. 17, W-1 §5.5 | Manual |
| A-38 | Cartão do Início: um elemento, botão, rótulo `{nome}, {contagem}` (mesmo texto visível), ícone e seta não anunciados; "Minhas listas" é cabeçalho | UX-B PO-009 crit. 5 e 10 | Jest + manual |
| A-39 | Nova lista: opções de cor e ícone como grupo de opção única com nome, estado e posição; prévia como um elemento com nome, cor e ícone; "Criar" desativado anunciado como indisponível | UX-B PO-011 crit. 5 a 7 | Jest + manual |
| A-40 | Botões revelados pelo deslize ficam **fora** da ordem de leitura quando fechados | UX-A §4.2 | Jest + manual |
| A-41 | Ao voltar ao Início, o foco do leitor de tela fica de preferência no cartão da lista de onde a pessoa saiu (desejável, não bloqueia) | UX-B D-4 | Manual |

## 4. Tempo, movimento e fonte

| Id | Critério | Origem | Como verificar |
|---|---|---|---|
| A-50 | Aviso fica ≥ 8 s; **no Android, o maior entre 8 s e o "Tempo para agir"** das configurações de acessibilidade; pausa enquanto o dedo está no aviso | UX-A D1, crit. 2 | Jest (relógio falso) + manual (mudar "Tempo para agir" para 1 min) |
| A-51 | Com "Remover animações" (Android) / "Reduzir movimento" (iOS): marcação e 1 s se mantêm, item muda de seção **sem animação**; deslize, aviso, transição de tela e lote sem animação | UX-A PO-010 crit. 5, tokens §9.1 | Manual + Maestro (`adb shell settings put global animator_duration_scale 0`, conferir também `transition_animation_scale`) |
| A-52 | Fonte do sistema a **200%**: nada cortado; "Apagar" vai para baixo do campo quando o campo ficaria < 160; ações em lote empilham; cartão com nome em 2 linhas e contagem inteira | UX-A §4.6, PO-008 crit. 5, PO-012 crit. 7, UX-B PO-009 crit. 7 | Manual (`adb shell settings put system font_scale 2.0`) |
| A-53 | Pressionado só com opacidade 0,7, **sem *ripple***, nos dois sistemas; o retorno ao toque é perceptível | plano de design §5 (4 decisões visuais) | Manual |
| A-54 | Item marcado em sequência: o 1 s recomeça a cada marcação e os itens saem juntos; nenhum item muda de lugar enquanto a pessoa marca | UX-A D10, PO-010 crit. 2 | Jest (reducer) + manual |

## 5. Persistência e dados (dono `dev-banco-dados`, verificado pelo QA)

| Id | Critério | Origem | Como verificar |
|---|---|---|---|
| A-60 | "Desfazer" devolve o item com mesmo texto, estado e **entre os mesmos vizinhos**, mesmo depois de itens novos | PO-007 crit. 3, UX-A crit. 6 | Jest (repositório) + Maestro |
| A-61 | Apagar pela edição e desfazer devolve o **texto salvo antes da edição** | PO-007 crit. 10, UX-A C1 | Jest (componente) + Maestro |
| A-62 | Desfazer de lote devolve **só os itens afetados**; o que foi feito depois fica | plano de design §8.4 Q-D, PO-012 | Jest (repositório) |
| A-63 | Contagem do Início correta **no primeiro quadro** ao voltar de uma lista (inclusive depois de desfazer, limpar e desmarcar todos), sem número antigo piscando | UX-B §4.4, PO-009 crit. 5 | Jest (consulta viva) + manual |
| A-64 | Pré-seleção de cor e ícone pelos 4 exemplos da PO-011, calculada a cada abertura da Nova lista | PO-011 crit. 1 e 2 | Jest (domínio) + Maestro |
| A-65 | Nome da lista com no máximo 40 caracteres; contador a partir de 30 | D-033 | Jest + manual |

## 6. Fora do app (não testar aqui)
- Tudo da variante da caixa de entrada (D-023): não existe no app.
- Simulações do protótipo (propriedade `movimento`, recarregar a página para a dica voltar): só valem no canvas.
