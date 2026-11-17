# Roadmap (versão 2026-11-05, depois da PO-001)

> **Aprovado pelo usuário em 2026-11-05** (respostas Q1 a Q18; decisões D-013 a D-030 em [decisoes.md](decisoes.md)). Itens detalhados no [backlog](backlog.md). Visão: [visao.md](visao.md).
> Sem datas: o ritmo depende das sessões de trabalho e da disponibilidade do usuário (F2, Mac, contas das lojas).

## Agora: decisões e preparação
- ✅ **Marco M0 – Decisões do usuário** sobre a PO-001 (Q1 a Q18): concluído em 2026-11-05; PO-001 aceita.
- ✅ **Marco M1 – Framework visual escolhido:** `StyleSheet` + tokens em TypeScript (D-031), ícones `lucide-react-native` com versão fixada (D-032); concluído em 2026-11-05.
- **Design do MVP:** o `lider-design` planeja as mudanças de UI das regras revisadas (D-020 a D-026; PO-007 a PO-012) e o protótipo é atualizado, incluindo a variante de teste da caixa de entrada (D-023), só para a F2.
- **Histórias do MVP prontas para análise** (2026-11-05): PO-007 a PO-012 e PO-018. ⏳ P-06: PO-028, PO-029 e PO-030 (lacunas de escopo) entram no MVP, num segundo plano de design (MVP-2) com PO-004 e PO-013?
- **F2 em preparação** (D-017): roteiro e termo de consentimento, decisões do protocolo §11 (P-09), revisão do termo por advogado(a) (D-029), triagem e recrutamento. Corre em paralelo ao resto (D-018).

## Próximo: MVP 1.0 no Android (grátis, offline, sem conta)
- **Marco M2 – Projeto React Native criado** (PO-002), rodando no Android nesta máquina.
- **Núcleo + "nada se perde":** PO-003, PO-007, PO-008, PO-004.
- **Gestão de listas** (pedido do usuário em 2026-11-16, D-035 a D-039): **PO-028 (editar lista), PO-029 (apagar lista) e PO-031 (lixeira de listas)**, Must. Design (plano MVP-2, as três juntas) começa já, em paralelo ao teste do MVP em aparelho; implementação depois das correções desse teste: PO-028 primeiro, depois o par PO-029 + PO-031 (saem juntas). L-1 a L-3 decididas (D-040 a D-042); plano de design pronto.
- **Primeiro uso** (se P-06 = sim): PO-030.
- **Acabamento:** PO-009, PO-010, PO-012, PO-013 (Should); PO-011 e PO-014 se couberem (Could).
- **F2 executada** com o protótipo atualizado. O resultado ajusta o MVP antes do lançamento quando for barato (textos, padrões) e alimenta a fase 2.
- **Lançamento:** PO-016 (nome), PO-015 (política e ficha), PO-017 (revisão jurídica), `seguranca-privacidade` + pentests aplicáveis.
- **Marco M3 – Android em teste interno** (Google Play, trilha interna).
- **Marco M4 – Lançamento Android 1.0** (PO-005), grátis e sem compras.

## Depois da F2
- **PO-020** Compartilhar para o app (o primeiro da captura fora do app).
- **PO-019** Caixa de entrada só de escrita, **só se** a T2 indicar (muda D-003 só com nova confirmação do usuário, D-023).
- **PO-021** Lembretes opcionais, se a F2 indicar o formato (D-027).
- Frase "pensado com pessoas com TDAH" liberada na descrição longa (com lastro registrado e revisão jurídica).

## Depois do lançamento
- **Marco M5 – Leitura de 30/60/90 dias:** métricas da visão (seção 11): falhas, nota, avaliações, retenção.
- **Marco M6 – iOS** (PO-006), com build feito pelo usuário no Mac.
- **Marco M7 – Portão de monetização:** se a retenção D30 for ≥ 4,5%, PO-022 (extras por compra única, preço da F2). Se ficar abaixo, a prioridade volta para a retenção (F2 de seguimento e ajustes no núcleo).
- **PO-023** Widget; **PO-024** Subitens.
- **Reavaliar:** inglês (PO-027), analytics opt-in (PO-025), nuvem (PO-026); todos exigem decisão do usuário e novo parecer.
