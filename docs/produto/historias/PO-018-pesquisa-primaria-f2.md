# PO-018 – Pesquisa primária (F2) com adultos brasileiros com TDAH

- **Tipo:** descoberta · **Prioridade:** Must · **Esforço:** M · **Status:** pronto para análise (2026-11-05; o F2-1 pode começar já)
- **Decisões:** D-013 (só 18+), D-015 (nenhum dado sai do aparelho; aqui: nenhum dado de participante no repositório), D-016 (lastro de "pensado com pessoas com TDAH"), D-017 (fazer a F2), D-018 (em paralelo ao MVP), D-023 (caixa de entrada testada na T2), D-029 (termo revisado por advogado(a)).
- **Base:** [relatório PO-001](../../research/PO-001-pesquisa-tdah-mercado.md) §3 (objetivos Q1–Q6, método, perfil, tarefas T1–T6, cuidados §3.5) · [parecer de privacidade](../../seguranca/privacidade/PO-001-parecer-posicionamento-tdah.md) §4, §5.2, §7 · [visão](../visao.md) §11 (meta O1).
- **Plano de design:** [PO-018](../../design/planos/PO-018-pesquisa-primaria-f2.md). O protótipo de teste vem do plano [PO-007-012](../../design/planos/PO-007-012-mvp-regras-revisadas.md).
- **Bloqueios:** primeira sessão só depois da revisão jurídica do termo (PO-017, P-02); tarefas finais (F2-2) só depois da revisão final do protótipo do MVP.

## História
Como **dono do produto**, quero **ouvir de 6 a 8 adultos brasileiros com TDAH usando o protótipo**, para **validar as regras, o preço e o posicionamento com dados reais antes de lançar e antes de mudar o modo foco**.

## Problema que resolve
Nenhuma das regras do produto foi testada com o público (relatório §4.2.4, "nota de honestidade"). Sem a F2: a caixa de entrada (P-04) e o preço (P-05) não têm base, e a frase "pensado com pessoas com TDAH" continua proibida (D-016).

## Critérios de aceite
1. Existem em `docs/research/PO-018-f2/` o protocolo, a triagem, o roteiro, o rascunho do termo e o inventário de dados (entregáveis do F2-1), com o índice `docs/research/README.md` atualizado.
2. A triagem só pede, como dado de saúde, a autodeclaração **opcional** de TDAH; não pede laudo, tipo, medicação nem comorbidades; encerra a participação se surgir menor de 18 anos (D-013).
3. O termo tem parecer do `seguranca-privacidade` sem achado bloqueante aberto e foi revisado por advogado(a) **antes da primeira sessão** (D-029); a revisão está registrada na PO-017.
4. Nenhum dado de participante (nome, contato, respostas de triagem, gravação, transcrição, planilha código ↔ pessoa) entra no repositório nem em modelo (Ollama inclusive) antes de anonimizado; só materiais em branco e a síntese com códigos P01–P08.
5. O roteiro tem as tarefas T1 a T5 (T6 a critério do `pesquisador-design`) com enunciado, estado inicial, link do protótipo e critério de sucesso; T1, T3 e T5 medem a meta O1 (≥ 80% sem ajuda); o questionário pós-teste é o SUS (meta O1: ≥ 68).
6. **Variante da caixa de entrada (D-023):**
   - a. Existe **só no protótipo**, em um arquivo de entrada próprio (ex.: `prototipo/VarianteCaixaEntrada.dc.html`) e num link publicado separado do link do MVP.
   - b. É usada **só na tarefa T2** da F2; nenhuma outra tarefa usa o link da variante.
   - c. **Não é funcionalidade do MVP:** os arquivos do protótipo do MVP (`Main`, `Lista`, `NovaLista`) não mostram a caixa de entrada; nenhuma história da fase 1 depende dela; o `design-ops` a registra como "protótipo de teste, fora do design system"; nenhuma linha de código do app é escrita para ela antes da PO-019 ser aprovada.
   - a2. O nome da caixa na variante é **"Caixa de entrada"** (D-034, decidido pelo usuário em 2026-11-05).
   - d. Na variante, de dentro de uma lista a pessoa **não vê o conteúdo de nenhuma outra lista** (só escrita), e não existe atalho para outra lista.
   - e. D-003 continua valendo sem exceção; só o usuário pode mudá-la, depois da síntese (P-04).
7. A pesquisa foi feita com 6 a 8 participantes, mais 1 piloto fora da amostra.
8. A síntese anonimizada (`docs/research/PO-018-f2/sintese.md`) responde Q1–Q6, traz o resultado por tarefa e o SUS, e faz recomendação explícita sobre D-003/caixa de entrada (P-04) e sobre preço (P-05). Com 6 a 8 pessoas, a comparação da T2 é declarada como qualitativa.
9. O registro da F2 serve de lastro para liberar a frase "pensado com pessoas com TDAH" (D-016), com a data das sessões e o número de participantes.

## Fora de escopo
- Implementar a caixa de entrada no app (é a PO-019, condicionada à T2 e à confirmação do usuário).
- Teste quantitativo, A/B com significância ou testes remotos não moderados em escala.
- Recrutar menores de 18 anos ou pedir diagnóstico.
- Usar o resultado da F2 para mudar regra sem decisão do usuário.

## Encaminhamento
Segue o plano [PO-018](../../design/planos/PO-018-pesquisa-primaria-f2.md) do `lider-design`: F2-1 (`pesquisador-design`) → conferência → SP-1 (`seguranca-privacidade`) → F2-1b → revisão jurídica (usuário + advogado(a), PO-017) → F2-2 (depois da revisão final do protótipo do MVP e da UX-C) → conferência → piloto e sessões (usuário) → F2-3 síntese. Depois: `product-owner` faz o aceite e leva P-04 e P-05 ao usuário.
- Não se aplicam: `tech-lead`, `dev-*`, `qa-mobile`, `release-mobile` (sem código do app nesta história).

## Perguntas para o usuário (do plano, §6)
> Atualização 2026-11-05: as decisões abertas estão consolidadas no [protocolo §11](../../research/PO-018-f2/protocolo.md) (U1 a U12), registradas como P-09 em [decisoes.md](../decisoes.md).

Quem modera; incentivo e valor; ferramenta de chamada e gravação e onde guardar; aparelho do teste (recomendado: celular do participante pelo link); advogado(a) (P-02); publicar os dois links do protótipo depois da revisão final.

## Documentos gerados
- (a preencher)

## Resultado do aceite
- (pendente)
