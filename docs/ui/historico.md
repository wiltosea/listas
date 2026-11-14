# Histórico da documentação de UI

Registro datado de cada mudança em `docs/ui/`, com o motivo. Mais recente no topo.

## 2026-11-05: registro do que o UI-1 e o UI-2 aplicaram (DO-3)
- **Motivo:** etapa DO-3 do [plano PO-007-012](../design/planos/PO-007-012-mvp-regras-revisadas.md) (§3, etapa 8): conferir `docs/ui/` contra o protótipo do UI-1 (MVP) e registrar a variante do UI-2 como protótipo de teste. Conferência com grep/sed no `prototipo/Main.dc.html`, sem Ollama.
- **Resultado:** o UI-1 bate com o DO-2 em valores, tempos, medidas, estados, textos e ícones. **7 pontos** registrados em [README, Conferência do UI-1](README.md#conferência-do-ui-1-do-3), D3-1 a D3-7: 2 divergências sem motivo (D3-1, I-13 em parte; D3-2, círculo 1 px acima), 3 limites do protótipo que viram critério [app] (D3-3, D3-5, D3-6), 1 aproximação aceitável (D3-4) e 1 acréscimo (D3-7). A documentação **não** foi ajustada para esconder as divergências.
- **Condições do cabeçalho compacto (plano §5):** registradas em [cabeçalho da lista](organismos/cabecalho-da-lista.md) e em [padroes §9.1](padroes.md#91-medição-de-dentro-da-lista-a-360--640-dp-sizeframe-min). A **(a)** está atendida no protótipo com `ensureVisible`, mas sem teclado simulado (critério [app]); (b) e (c) estão atendidas.
- **Criado:** [prototipo-de-teste/caixa-de-entrada.md](prototipo-de-teste/caixa-de-entrada.md), marcado "**só protótipo de teste (D-023), fora do MVP e do design system**". Tem cabeçalhos normal e compacto da variante (o compacto sem o nome, exceção só da variante, decidida pelo `lider-design`), faixa de anotação, bloco da caixa no Início, folha "Mover para…" (fundo `surface-inverse` + `opacity.disabled`, sem token próprio) e ícone `inbox` 0.460.0. Nenhum token novo.
- **Alterados:** status de todos os componentes do MVP ("aplicado no protótipo pelo UI-1"), referências de linha, notas do protótipo em item da lista, ações em lote, barra inferior, aviso, [tokens.md](tokens.md) (status), [README.md](README.md) e [frontend/assets.md](frontend/assets.md) (o protótipo usou o caminho B).
- **Pendente:** decisão do `lider-design` sobre D3-1 e D3-2 na revisão final; versão da Lucide (usuário, antes da publicação para a F2); Q-A (PO).

## 2026-11-05: componentes e padrões novos do MVP (DO-2)
- **Motivo:** etapa DO-2 do [plano PO-007-012](../design/planos/PO-007-012-mvp-regras-revisadas.md) (§9.2), a partir da [UX-A](../ux/PO-007-012-dentro-da-lista.md), da [UX-B](../ux/PO-009-011-inicio-e-nova-lista.md) e das decisões do `lider-design` (§5 e §8). Conferido com os textos do W-1 ([PO-007-012-textos-mvp.md](../conteudo/PO-007-012-textos-mvp.md)), incluindo "Desmarcar todos" no lugar de "Recomeçar lista".
- **Criados:** [aviso com ação](moleculas/aviso-com-acao.md), [cartão de dica](moleculas/cartao-de-dica.md), [cabeçalho de seção](moleculas/cabecalho-de-secao.md), [ações em lote](moleculas/acoes-em-lote.md).
- **Reescritos:** [tokens.md](tokens.md), [padroes.md](padroes.md), item da lista, cartão de lista, cabeçalho da lista (com variação **compacta**), lista de itens, formulário de nova lista, Início, barra inferior, botão (variações `secondary`, `inverse` e tom `danger`), campo de texto, checkbox, texto, ícone, campo com rótulo, campo de novo item, grupo de seleção. **Ajustados:** ladrilho, opção selecionável, selo, [README.md](README.md), [frontend/assets.md](frontend/assets.md). [frontend/framework.md](frontend/framework.md) **não** foi alterado.
- **Tokens novos:** `color.surface-inverse`, `color.text-inverse`, `color.danger-text` (escuro `red-400` `#CF726B`, 5,04:1), `color.focus-ring`, `safe.top`/`safe.bottom`, `size.frame-min`, `size.check-target`, `size.edit-min-width`, `focus.ring.*`, `duration.instant`/`fast`/`done-hold`/`done-exit`/`toast`, `easing.standard`. **Removidos:** `surface-done`, `text-label`, `text.display`, `text.input-lg`, `radius.lg`, `size.control-sm`/`control-lg`, `opacity.inactive`, `icon.stroke-bold`, `gray-25`, `gray-450`.
- **Texto concluído (D14):** reaproveita o valor de `text-secondary` (alias `text-done`): 6,21:1 no claro e 7,15:1 no escuro.
- **I1 medido** a 360 × 640 dp (gestos e três botões): cabeçalho novo deixa 0 a 1 linha com o aviso → especificado o **cabeçalho compacto** com teclado aberto (2 linhas com aviso, 3 sem).
- **Nova lista:** a linha "pode trocar" cabe visível com teclado (170 ≤ 176) se ficar em 1 linha logo abaixo do campo; os dois textos do W-1 cabem (302 e 238 px de 320) → **foco inicial mantido**; recomendada a versão curta.
- **Inconsistências I-01 a I-16:** marcadas como **decididas** no README (I-03 e I-15 cobertas pela UX). Versão da Lucide documentada em **dois caminhos**, sem decisão (usuário).
- **Barra de progresso:** marcada **fora do MVP** (motivo no átomo).
- **Limites de caracteres:** tabela em [padroes §11](padroes.md#11-limites-de-caracteres-e-medições), medidos com Roboto; todos os textos do W-1 cabem. Nome da lista: 40 (provisório, Q-A).
- **Pendente:** UI-1 aplicar; DO-3 registrar o que foi aplicado; usuário decidir a versão da Lucide; PO decidir a Q-A.

## 2026-11-05: base de `docs/ui/` a partir do protótipo (DO-1)
- **Motivo:** etapa DO-1 do [plano PO-007-012](../design/planos/PO-007-012-mvp-regras-revisadas.md) (§1.3): documentar o que o protótipo já usa antes de o `designer-ui` aplicar as regras D-020 a D-026. Sem análise de UX própria (é levantamento do estado atual).
- **Criados:** [tokens.md](tokens.md), [padroes.md](padroes.md), [frontend/assets.md](frontend/assets.md), 9 átomos (`atomos/`), 5 moléculas (`moleculas/`), 5 organismos (`organismos/`).
- **Alterados:** [README.md](README.md) (índice completo, como usar, 16 inconsistências I-01 a I-16, com sugestão de unificação). [frontend/framework.md](frontend/framework.md) **não** foi alterado (recomendação continua como proposta).
- **Tokens:** os cinzas fora do CLAUDE.md (`#3D424D`, `#6B7180`, `#EDEEF2`, `#D5D8DF`, `#FAFAFB`) ganharam primitivo e nome semântico; proposta de unificar `text-label` com `text-secondary` (I-02). Cores de lista com dois papéis (`fill` e `accent`).
- **Tema escuro (proposta, PO-014):** paleta semântica completa e contraste medido de todos os pares, inclusive as 5 cores de lista (`accent` escuro = cor base + branco até ≥ 5:1 sobre a superfície). Não aplicado no protótipo.
- **Contrastes medidos (claro):** tudo passa no AA, exceto a borda e o fundo do campo de texto (1,31:1 e 1,09:1; I-05). Pontos sem folga: texto concluído 4,68:1 (I-03) e branco sobre Laranja 4,50:1.
- **Ícones (pendência do framework.md §6.5, resolvida):** os 10 nomes da Lucide v0.460.0 **continuam iguais** no `lucide-react-native` 1.69.0, mas 6 desenhos mudaram (5 visivelmente: carrinho, livro, coração, haltere, presente). `trash-2` não existe mais (usar `trash`). A licença do pacote atual inclui um trecho MIT (Feather) que precisa entrar no aviso da tela "Sobre". Estratégia **proposta**: pacote com versão fixa e protótipo/`assets/icons/` atualizados para a mesma versão.
- **Pendente:** decisões do usuário/`lider-design` sobre as inconsistências e sobre a estratégia de ícones; tema escuro só vira "decidido" quando a PO-014 entrar.

## 2026-11-05: análise de framework visual (proposta)
- **Criados:** [README.md](README.md) (mínimo), [frontend/framework.md](frontend/framework.md), este arquivo.
- **Motivo:** decisão do usuário na Q7 ([decisoes.md](../produto/decisoes.md)): pedir a análise do `design-ops` antes de escolher o framework. Bloqueia a PO-002.
- **Recomendação (status: proposta):** `StyleSheet` puro do React Native com tokens próprios em TypeScript (temas claro e escuro, `ThemeProvider` + `makeStyles`), sobre o Expo SDK 58. Segunda opção e rota de saída: Unistyles 3. Descartadas: React Native Paper (Material, v6 com quebras), Tamagui (complexidade desproporcional), NativeWind (v5 em RC), Restyle (sem versão desde mar/2025).
- **Pendente:** confirmação do usuário. Quando vier, registrar aqui como **decidido**.
