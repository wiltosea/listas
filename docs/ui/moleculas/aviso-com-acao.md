# Molécula: Aviso com ação ("Desfazer")

> **Status:** DO-2 (2026-11-05), **novo**. **Aplicado no protótipo pelo UI-1** (conferido no DO-3, 2026-11-05; divergências em [README](../README.md#conferência-do-ui-1-do-3)). Fontes: [UX-A §4.1, D1 a D3](../../ux/PO-007-012-dentro-da-lista.md), PO-007, PO-012. Textos: W-1 §6 (`aviso.*`).

**Objetivo:** confirmar uma ação destrutiva já feita (apagar item, limpar concluídos, desmarcar todos) e permitir desfazê-la por alguns segundos, sem bloquear a tela (D-021).

## Anatomia
1. Contêiner com fundo invertido.
2. Mensagem (1 linha com fonte padrão).
3. [Botão `inverse`](../atomos/botao.md) "Desfazer", à direita, nunca cortado.

## Medidas e tokens

| Parte | Valor |
|---|---|
| Posição | Sobreposto à área de itens, **acima da [barra do novo item](../organismos/barra-inferior.md)**, a `space.xs` dela; sobe junto com a barra quando o teclado abre |
| Largura | Igual à da lista: tela − 2 × `space.screen` (320 a 360 dp) |
| Altura | mínimo `size.control-md` (48); cresce com fonte ampliada |
| Fundo | `color.surface-inverse` |
| Raio | `radius.md` |
| Padding | esquerda `space.md`; direita `space.2xs`; vertical derivado `(48 − 44) / 2` = 2 |
| Mensagem | `text.callout`, `color.text-inverse`; ocupa o espaço que sobra (208 a 360 dp) |
| Gap mensagem ↔ botão | `space.xs` |
| "Desfazer" | botão `inverse`: altura `size.touch-min`, padding horizontal `space.sm`, `text.callout-strong`, `color.text-inverse`, `radius.sm`; não encolhe |
| Sombra | nenhuma |
| Espaço extra na rolagem | Enquanto o aviso está visível, a área rolável ganha um padding inferior extra = altura do aviso + `space.xs` (56 com fonte padrão), para o último item poder subir acima dele. Não mexe no que já está na tela |

## Texto e corte
- **1 linha** com fonte padrão; até **2 linhas** com escala de fonte ≥ 1,3. Corte com "…" **no fim da mensagem** (os textos do W-1 têm o prefixo fixo antes do nome: "Item apagado: {item}", então quem é cortado é o nome). "Desfazer" nunca é cortado (no RN: mensagem com `numberOfLines` 1 ou 2 e `flexShrink: 1`; botão com `flexShrink: 0`).
- Limites: item 40 caracteres no total; lote 30, sem corte. Medidas em [padroes §11](../padroes.md#11-limites-de-caracteres-e-medições).

## Variações

| Variação | Mensagem (W-1) | Depois de |
|---|---|---|
| `item` | "Item apagado: {item}" | Apagar pela edição, pelo deslize ou pela ação de acessibilidade |
| `batch` | "{n} itens apagados" / "1 item apagado"; "{n} itens desmarcados" / "1 item desmarcado" | "Limpar concluídos" / "Desmarcar todos" |

Mesmo componente; só muda o texto.

## Estados e comportamento

| Estado | Comportamento | Token |
|---|---|---|
| Entrando | Opacidade 0 → 1, sem deslocamento | `duration.fast` (0 com reduzir movimento) |
| Visível | Conta o tempo **a partir de quando está inteiro na tela** | `duration.toast` (≥ 8 s; no Android, o maior entre 8 s e `getRecommendedTimeoutMillis`) |
| Dedo sobre o aviso | O tempo **pausa**; volta a contar do ponto onde parou ao soltar | — |
| Leitor de tela ativo | **Não expira por tempo** | — |
| Substituído | Uma nova ação com desfazer troca a mensagem na hora (sem animação de saída/entrada) e reinicia o tempo | — |
| Deslizar para o lado | Segue o dedo na horizontal; passou de `gesture.swipe.threshold` → sai para aquele lado; senão volta | `gesture.swipe.slop`, `duration.swipe` |
| Saindo (tempo, dispensa, desfazer) | Opacidade 1 → 0 | `duration.fast` (0 com reduzir movimento) |
| Sair da lista, voltar do Android, segundo plano | Some na hora; a ação vale; nunca reaparece | — |
| "Desfazer" pressionado / foco | `opacity.pressed` / anel de foco em `color.text-inverse` | — |

- **Não recebe o foco** ao aparecer e **não fecha o teclado**. Tocar em "Desfazer" com o campo de novo item em foco mantém o teclado e o foco (RN: `keyboardShouldPersistTaps="handled"`).
- Fora do retângulo do aviso, os toques chegam à lista (nada de camada que bloqueia).
- Nunca cobre o campo de novo item nem o "+".

## Acessibilidade
- Ao aparecer, é **anunciado sem mover o foco**: Android, `accessibilityLiveRegion="polite"` no contêiner; iOS, `AccessibilityInfo.announceForAccessibility` com o texto de anúncio do W-1 ("Item apagado: {item}. Dá para desfazer.").
- Ordem de leitura: **depois do último elemento da lista e antes do campo de novo item**.
- "Desfazer": papel botão, rótulo "Desfazer".
- `accessibilityActions` do contêiner: "Fechar aviso" (W-1, `aviso.fechar`).
- Foco depois de "Desfazer": no item devolvido (item) ou conforme a UX-A §4.5 (lote).
- Contraste: mensagem e botão 17,76:1 (claro) / 15,32:1 (escuro); aviso sobre o fundo da lista 16,28:1. Alvo de "Desfazer" ≥ 44 × 44.
- O estado não depende de cor: o texto diz o que aconteceu.

## Android × iOS
Mesmo componente próprio nos dois (o RN não tem *snackbar* multiplataforma e o iOS não tem equivalente). Diferenças só no anúncio (região viva × `announceForAccessibility`) e no tempo do Android ("Tempo para agir"). Sem "agitar para desfazer".

## Quando usar / quando não usar
- Usar só depois de ações destrutivas com desfazer (D-021).
- Não usar para erro, sucesso, dica ou comemoração. Não usar com confirmação ("Tem certeza?"). Nunca empilhar dois avisos.

## Onde aparece
Dentro da lista: `Main.dc.html` l. 290-296 (UI-1); tempos l. 421-425; pausa ao tocar em `pauseToast` (l. 846). No MVP, não existe no Início nem na Nova lista. A variante de teste reaproveita o componente no Início, só no protótipo de teste.
