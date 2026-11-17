# Molécula: Campo com rótulo

> **Status:** DO-2 (2026-11-05), aplicado no protótipo pelo UI-1 (conferido no DO-3). **DO-4 (2026-11-16):** o contador deixa de ser provisório: **limite de 40 e contador a partir de 30 decididos pelo usuário (D-033)**, texto "{n}/40" do W-1 (`novaLista.nome.contador`); vale na criação e na edição da lista (PO-028). Aplicação no protótipo: UI-3.

**Objetivo:** pedir um texto num formulário, com rótulo visível acima.

## Anatomia
1. Linha do rótulo:
   - rótulo ([texto](../atomos/texto.md) `text.label`, `color.text-secondary`), ligado ao campo;
   - **contador** à direita ("{n}/40"), visível de 30 a 40 caracteres.
2. [Campo de texto `default`](../atomos/campo-de-texto.md).

## Tokens
- Gap rótulo ↔ campo: `space.xs`.
- Contador: `text.footnote`, `color.text-secondary`, alinhado à direita na linha do rótulo (não ocupa altura extra e não disputa espaço com a linha "pode trocar" abaixo do campo). "40/40" mede 38 (49 a 130%).
- Limite do campo: **40** (`maxLength`; D-033).

## Variações
Só uma ("Nome"), usada nos modos `criar` e `editar` do [formulário da lista](../organismos/formulario-nova-lista.md).

## Estados
| Estado | Comportamento |
|---|---|
| 0 a 29 caracteres | Sem contador |
| 30 a 40 | Contador visível; ao **chegar** a 30 e a 40 (digitando ou colando), anúncio do W-1 |
| 40 | O campo não aceita mais caracteres; sem cor de erro |
| Abrir a edição com 30+ | Contador já visível, **sem anúncio** (nada mudou) |
| Vazio | `criar`: "Criar" desativado. `editar`: ao sair do campo, volta o nome da abertura da tela. Nunca mensagem de erro |
| Foco | Borda `border.thick` em `color.text` (do campo) |

## Acessibilidade
- O rótulo visível é o nome acessível do campo. O contador entra como dica do campo (texto do W-1), não como região viva; os anúncios de 30 e 40 são os do W-1.
- Placeholder é exemplo, não substitui o rótulo.

## Quando usar / quando não usar
- Usar em formulários. Não usar dentro da tela da lista.

## Onde aparece
Nova lista ("Nome"); **Editar lista** ("Nome", UI-3).
