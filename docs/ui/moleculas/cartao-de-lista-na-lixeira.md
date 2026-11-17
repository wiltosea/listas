# Molécula: Cartão de lista na lixeira

> **Status:** **novo, DO-4 (2026-11-16)**, especificação para o UI-3. Fontes: [UX-E](../../ux/PO-031-lixeira-de-listas.md) L5 a L8, L11, §4.2, §4.4; PO-031; D-PO-06. Textos: [W-3](../../conteudo/PO-028-031-textos-mvp2.md) §6.2. Medições: [padroes §9.6](../padroes.md#96-lixeira-a-360--640-dp).
> **Por que molécula própria, e não variação do [cartão de lista](cartao-de-lista.md):** o cartão do Início é **um botão** (um `Pressable`, um elemento de acessibilidade); este é **um contêiner que não é tocável, com dois botões dentro** e três elementos de acessibilidade. São estruturas diferentes no código. O que é igual, a **identidade** (ladrilho + nome + linha secundária), é a mesma peça nos dois: no app, um subcomponente `ListIdentity` usado pelos dois cartões.

**Objetivo:** deixar a pessoa reconhecer uma lista apagada sem abri-la (D-PO-06) e oferecer as duas saídas dela: "Restaurar" e "Apagar de vez".

## Anatomia
1. Contêiner (fundo e borda de cartão), **não tocável**.
2. **Identidade** (igual à do cartão do Início): [ladrilho](../atomos/ladrilho-da-lista.md) `lg` com a cor e o ícone **sem atenuar** + bloco de texto:
   - nome (`text.headline`, `color.text`), até 2 linhas com "…";
   - linha secundária: **quantidade total de itens · data** ("3 itens · até 16 de dez.", `lixeira.cartao.linha`).
3. **Sem chevron** (o chevron é o sinal de "abre").
4. **Linha de ações:** [botão `secondary`](../atomos/botao.md) "Restaurar" à **esquerda**; [botão `text` tom `danger`](../atomos/botao.md) "Apagar de vez" (com `trash`) à **direita**.

## Medidas e tokens

| Parte | Valor |
|---|---|
| Fundo / borda / raio / padding | `color.surface` / `border.hairline` `color.border` / `radius.xl` / `space.md` (iguais ao cartão do Início) |
| Identidade | Linha: ladrilho · texto, alinhados ao topo, gap `space.sm`. Largura do texto a 360 dp: **230** (32 a mais que no Início, porque não há chevron) |
| Nome | `text.headline`, `color.text`, 2 linhas + "…" |
| Gap nome ↔ linha secundária | `space.3xs` |
| Linha secundária | `text.footnote`, `color.text-secondary`; **sempre o mesmo estilo**, inclusive "até hoje" (sem cor, negrito, ícone). Quebra em 2 linhas se precisar, nunca corta |
| Gap identidade ↔ linha de ações | `space.sm` |
| Linha de ações | `flexDirection: row`, `flexWrap: wrap`, `alignItems: center`, `columnGap: space.xl` (24), `rowGap: space.md` (16). "Restaurar": `secondary` (altura `size.touch-min`, padding horizontal `space.sm`). "Apagar de vez": `text` `danger`, padding `0 space.2xs`, margem direita −`space.2xs` e **`marginLeft: auto`** |
| Espaço entre "Restaurar" e "Apagar de vez" | ≥ 24 (o `columnGap`). Medido: 72 (100%), 48 (115%); **a 130% quebra** |
| Quebra | Quando não cabem com 24 entre eles, "Apagar de vez" desce para a segunda linha, **alinhado à direita**, 16 abaixo. "Restaurar" fica em cima, à esquerda. Os dois nunca ficam na mesma coluna |
| Altura | **134** com nome em 1 linha (156 com 2) a 100%; **207** a 130% (ações em duas linhas) |

## Variações
Só uma.

## Estados

| Estado | Comportamento |
|---|---|
| Normal | Como acima |
| Toque no corpo | **Nada acontece**: sem pressionado, sem foco de cartão, não abre, não restaura |
| "Restaurar" | Sem confirmação nem aviso. O cartão sai (opacidade `duration.fast`; 0 com reduzir movimento) e os de baixo sobem. A lista volta ao Início na posição original. A pessoa fica na lixeira |
| "Apagar de vez" | Sem confirmação. O cartão sai do mesmo jeito; [aviso](aviso-com-acao.md) `purge` (ou soma ao aviso visível, `acumula`) |
| Bloqueio de toque duplo | Por `duration.tap-guard` (300ms) depois de "Restaurar" ou "Apagar de vez", toques em **qualquer** cartão são ignorados (o cartão que sobe não herda o toque). Sem mudança visual. Vale com reduzir movimento |
| Último dia | Linha secundária com "até hoje", **igual** aos outros dias |
| Nome de 40 car. | 2 linhas + "…"; rótulo acessível com o nome inteiro |
| Botões | Pressionado `opacity.pressed`; foco com anel (`radius.sm`) |

## Acessibilidade
Três elementos focáveis por cartão (UX-E §4.4):
1. **Corpo do cartão:** elemento **sem papel de botão**, rótulo "{nome}, {itens}, fica até {dataExtenso}" (`lixeira.cartao.rotulo`; data por extenso, W-3 X8), com as **`accessibilityActions` "Restaurar" e "Apagar de vez"**. Tocar duas vezes nele não faz nada. Ladrilho decorativo; o ponto do meio da linha secundária fica fora da leitura.
2. **"Restaurar":** botão, rótulo "Restaurar {nome}".
3. **"Apagar de vez":** botão, rótulo "Apagar de vez {nome}", dica "Dá para desfazer".
- Depois de restaurar: anúncio "De volta ao Início: {nome}" (`anuncio.restaurada`; região viva educada no Android, anúncio no iOS); foco no cartão que ocupou o lugar, senão no anterior, senão em "A lixeira está vazia." **[app]**
- Depois de apagar de vez: aviso `anuncia` e foco no cartão vizinho; sem vizinho, aviso `foco ao aparecer`. **[app]**
- Contraste, nada atenuado: nome 17,76:1; linha secundária 6,21:1; "Restaurar" 17,76:1; "Apagar de vez" 6,57:1; ícone no ladrilho ≥ 4,5:1 (Laranja no limite). A borda do "Restaurar" sobre o cartão branco tem 1,26:1 (o texto identifica o botão; ver [botão](../atomos/botao.md)).
- Alvos ≥ 44 × 44.

## Quando usar / quando não usar
- Usar só na [Lixeira](../organismos/lixeira.md), uma por lista apagada, a mais recente primeiro.
- Não pôr chevron, pressionado no corpo, cor de alerta, contagem regressiva ("faltam N dias"), horas ou destaque de prazo. Não atenuar a cor da lista. Não pôr "Restaurar" e "Apagar de vez" lado a lado no mesmo lado, nem esconder "Apagar de vez" em menu ou deslize.

## Onde aparece
Lixeira. **Ainda não existe no protótipo** (UI-3; entrada própria com listas de exemplo na lixeira, inclusive uma "até hoje" e uma apagada hoje).
