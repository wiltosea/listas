# Backlog

Status possíveis: ideia, pronto para análise, em análise, em design, em implementação, aceito, descartado.
Prioridade: MoSCoW (Must / Should / Could / Won't agora). Esforço relativo: P, M, G.

| ID | Título | Prioridade | Esforço | Status | História |
|---|---|---|---|---|---|
| PO-001 | Refinamento do produto: viabilidade comercial e foco em pessoas com TDAH (épico de descoberta) | Must | G | em análise | [PO-001](historias/PO-001-refinamento-produto-tdah.md) |
| PO-002 | Escolha do framework visual e criação do projeto React Native (Android) | Must | M | ideia | — (aguarda decisão do usuário sobre framework) |
| PO-003 | Implementar MVP atual (Início, Dentro da lista, Nova lista) conforme protótipo e decisões D-001 a D-011 | Must | G | ideia | — (escopo pode mudar após PO-001) |
| PO-004 | Tela "Sobre" com aviso de licença Lucide (ISC) | Must | P | ideia | — |
| PO-005 | Build e publicação na Google Play (teste interno → produção) | Should | M | ideia | — |
| PO-006 | Versão iOS (build pelo usuário no Mac) | Should | M | ideia | — |

## Raciocínio de priorização (MoSCoW)
- **PO-001 primeiro:** o refinamento pode mudar público, escopo do MVP e modelo de negócio. Implementar antes seria arriscar retrabalho. Pesquisa não bloqueia a PO-002 (escolha técnica), que pode correr em paralelo.
- **PO-002** é pré-requisito técnico de tudo que é código; depende só de uma decisão do usuário.
- **PO-003** fica como "ideia" até a PO-001 concluir: o núcleo (listas, modo foco, adição rápida) deve permanecer, mas pode ganhar ou perder itens.
- **PO-004** é obrigação de licença, pequena, entra junto do MVP.
- **PO-005/PO-006** dependem do MVP.

Itens novos que surgirem da PO-001 entrarão aqui como PO-007 em diante.
