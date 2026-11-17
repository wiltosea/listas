# Molécula: Aviso com ação ("Desfazer")

> **Status:** DO-2 (2026-11-05), aplicado no protótipo pelo UI-1 (conferido no DO-3). **DO-4 (2026-11-16, MVP-2), especificação para o UI-3:** posições novas (**Início**, acima de "Nova lista"; **lixeira**, sem barra, acima da área segura), mensagens novas do W-3, e duas variações de comportamento com uso restrito: **`foco ao aparecer`** e **`acumula`** (só na lixeira). Fontes: [UX-A §4.1, D1 a D3](../../ux/PO-007-012-dentro-da-lista.md), [UX-D](../../ux/PO-028-029-editar-apagar-lista.md) E9, E10, §4.6; [UX-E](../../ux/PO-031-lixeira-de-listas.md) L10, C3, §4.5; plano MVP-2 §9.2 ponto 2. Textos: W-1 §6 (`aviso.*`) e [W-3](../../conteudo/PO-028-031-textos-mvp2.md) §5.1 e §6.4.

**Objetivo:** confirmar uma ação destrutiva já feita e permitir desfazê-la por alguns segundos, sem bloquear a tela (D-021). Um só componente em todas as telas.

## Anatomia
1. Contêiner com fundo invertido.
2. Mensagem (1 linha com fonte padrão).
3. [Botão `inverse`](../atomos/botao.md) "Desfazer", à direita, nunca cortado.

## Medidas e tokens

| Parte | Valor |
|---|---|
| Largura | Igual à do conteúdo: tela − 2 × `space.screen` (320 a 360 dp) |
| Altura | mínimo `size.control-md` (48); cresce com fonte ampliada (até 2 linhas: 56 a 130%) |
| Fundo | `color.surface-inverse` |
| Raio | `radius.md` |
| Padding | esquerda `space.md`; direita `space.2xs`; vertical derivado `(48 − 44) / 2` = 2 |
| Mensagem | `text.callout`, `color.text-inverse`; ocupa o espaço que sobra (**208** a 360 dp) |
| Gap mensagem ↔ botão | `space.xs` |
| "Desfazer" | botão `inverse`: altura `size.touch-min`, padding horizontal `space.sm`, `text.callout-strong`, `color.text-inverse`, `radius.sm`; não encolhe |
| Sombra | nenhuma |
| Espaço extra na rolagem | Enquanto o aviso está visível, a área rolável da tela ganha um padding inferior extra = altura do aviso + `space.xs` (56 com fonte padrão), para o último item ou cartão poder subir acima dele. Não mexe no que já está na tela |

### Posição por tela

| Tela | Posição | Fica sobre |
|---|---|---|
| Dentro da lista | `space.xs` acima da [barra do novo item](../organismos/barra-inferior.md); sobe com ela quando o teclado abre | Área de itens |
| **Início (DO-4)** | `space.xs` acima da [barra "Nova lista"](../organismos/barra-inferior.md) (no protótipo: 108 da base = 12 + 56 + 32 + 8); **nunca cobre "Nova lista"** | Área de cartões |
| **Lixeira (DO-4)** | Não há barra: `safe.bottom` + `space.sm` acima da borda de baixo (no protótipo, 32) | Área de cartões, "Esvaziar lixeira" |
| Editar lista, Nova lista | **Não existe** | — |

## Texto e corte
- **1 linha** com fonte padrão; até **2 linhas** com escala de fonte ≥ 1,3. Corte com "…" **no fim da mensagem**: a parte fixa vem antes do nome, então quem é cortado é o nome. "Desfazer" nunca é cortado (no RN: mensagem com `numberOfLines` 1 ou 2 e `flexShrink: 1`; botão com `flexShrink: 0`).
- **Parte fixa ≤ 140** a 100% (≈ 20 car.), para sobrarem ≥ 68 (≈ 9 car.) de nome. Limites e medidas em [padroes §11](../padroes.md#11-limites-de-caracteres-e-medições).

## Variações

### Mensagem (só muda o texto)

| Variação | Mensagem | Depois de | Tela |
|---|---|---|---|
| `item` | "Item apagado: {item}" (W-1) | Apagar pela edição, pelo deslize ou pela ação de acessibilidade | Lista |
| `batch` | "{n} itens apagados" / "1 item apagado"; "{n} itens desmarcados" / "1 item desmarcado" (W-1) | "Limpar concluídos" / "Desmarcar todos" | Lista |
| **`list` (DO-4)** | **"Lista na lixeira: {nome}"** (`aviso.listaNaLixeira`; fixo 102 → ≈ 14 car. de nome visíveis) | "Apagar lista" | Início |
| **`purge` (DO-4)** | **"Lista apagada de vez: {nome}"** (`aviso.apagadaDeVez`; fixo 149 → ≈ 7 a 8 car. de nome) | Primeiro "Apagar de vez", sem aviso visível | Lixeira |
| **`purge-many` (DO-4)** | **"{n} listas apagadas de vez"** (`aviso.apagadasDeVez.outros`; até 191, sem corte) | Acúmulo (2 ou mais) ou "Esvaziar lixeira" | Lixeira |

### Comportamento

| Variação | Regra | Onde vale |
|---|---|---|
| `substitui` (**padrão**) | Uma nova ação com desfazer troca a mensagem na hora e reinicia o tempo; a anterior fica definitiva (UX-A D2) | Lista e Início (e qualquer lugar futuro) |
| **`acumula` (DO-4)** | Enquanto o aviso está visível, cada "Apagar de vez" ou "Esvaziar" **soma** ao que o "Desfazer" devolve; a mensagem passa ao total (`purge-many`) e o tempo recomeça. "Desfazer" devolve **todas** as listas acumuladas **à lixeira**, com as datas originais | **Só na lixeira** |
| `anuncia` (**padrão**) | Ao aparecer, é anunciado **sem mover o foco** | Lista; lixeira depois de "Apagar de vez" com vizinho |
| **`foco ao aparecer` (DO-4)** | Ao aparecer, o foco do leitor de tela vai para a **mensagem**, que é lida uma vez (o rótulo dela já tem "Dá para desfazer"); o próximo elemento é "Desfazer". Sem anúncio separado | **Só** depois de uma **troca de tela** (Início depois de "Apagar lista") ou quando o **elemento focado some sem vizinho** (lixeira: "Esvaziar", ou "Apagar de vez" da última lista) |

**Quando usar `acumula`:** só na lixeira, só para "Apagar de vez" e "Esvaziar lixeira". Motivo (plano MVP-2 §9.2 ponto 2): ali o "Desfazer" devolve à **lixeira**, então devolver demais custa quase nada (apagar de novo) e devolver de menos é perda definitiva; é a defesa contra o toque duplo (D-041). **"Restaurar" não entra no acúmulo e não mexe no aviso.** Sair da lixeira encerra o aviso. Em todos os outros lugares vale `substitui`.

**Quando usar `foco ao aparecer`:** só nos dois casos acima. Nunca dentro da lista (lá o foco está no campo de novo item, na adição rápida, e não pode ser roubado).

## Estados e comportamento

| Estado | Comportamento | Token |
|---|---|---|
| Entrando | Opacidade 0 → 1, sem deslocamento | `duration.fast` (0 com reduzir movimento) |
| Visível | Conta o tempo **a partir de quando está inteiro na tela** | `duration.toast` (≥ 8 s; no Android, o maior entre 8 s e `getRecommendedTimeoutMillis`) |
| Dedo sobre o aviso | O tempo **pausa**; volta a contar do ponto onde parou ao soltar | — |
| Leitor de tela ativo | **Não expira por tempo** | — |
| Substituído (`substitui`) / somado (`acumula`) | Troca a mensagem na hora (sem animação de saída/entrada) e reinicia o tempo | — |
| Deslizar para o lado | Segue o dedo na horizontal; passou de `gesture.swipe.threshold` → sai para aquele lado; senão volta | `gesture.swipe.slop`, `duration.swipe` |
| Saindo (tempo, dispensa, desfazer) | Opacidade 1 → 0 | `duration.fast` (0 com reduzir movimento) |
| Encerrado pela navegação | Some na hora; a ação vale; nunca reaparece. **Lista:** sair da lista, voltar do Android, abrir "Editar lista", segundo plano. **Início:** tocar num cartão, em "Nova lista" ou no acesso "Lixeira", segundo plano. **Lixeira:** sair (botão ou voltar do Android), segundo plano | — |
| Não encerra | Rolar (todas as telas); "Restaurar" (lixeira) | — |
| "Desfazer" pressionado / foco | `opacity.pressed` / anel de foco em `color.text-inverse` | — |

- Não fecha o teclado. Tocar em "Desfazer" com o campo de novo item em foco mantém o teclado e o foco (RN: `keyboardShouldPersistTaps="handled"`).
- Fora do retângulo do aviso, os toques chegam à tela (nada de camada que bloqueia).
- Nunca cobre o campo de novo item, o "+" nem "Nova lista".

## Acessibilidade
- `anuncia`: Android `accessibilityLiveRegion="polite"` no contêiner; iOS `AccessibilityInfo.announceForAccessibility` com o texto de anúncio (W-1/W-3, "… Dá para desfazer.").
- `foco ao aparecer`: mover o foco por código **depois** de o aviso estar na tela (`AccessibilityInfo.setAccessibilityFocus` com a referência, depois do layout). Não depender só de região viva nem de `announceForAccessibility` (UX-D C3). **[app]**
- Ordem de leitura: depois do último elemento da área rolável e antes da barra (lista: campo de novo item; Início: "Nova lista"); na lixeira, por último.
- "Desfazer": papel botão, rótulo "Desfazer". `accessibilityActions` do contêiner: "Fechar aviso".
- Foco depois de "Desfazer": no item devolvido (`item`), conforme a UX-A §4.5 (`batch`), no **cartão devolvido** (`list`, UX-D E11) ou no **primeiro cartão devolvido** (`purge`, `purge-many`).
- Contraste: mensagem e botão 17,76:1 (claro) / 15,32:1 (escuro); aviso sobre o fundo 16,28:1. Alvo de "Desfazer" ≥ 44 × 44.

## Android × iOS
Mesmo componente próprio nos dois (o RN não tem *snackbar* multiplataforma). Diferenças só no anúncio (região viva × `announceForAccessibility`), no foco movido por código e no tempo do Android ("Tempo para agir"). Sem "agitar para desfazer".

## Quando usar / quando não usar
- Usar só depois de ações destrutivas com desfazer (D-021): apagar item, lote, apagar lista, apagar de vez, esvaziar.
- Não usar para erro, sucesso ("Restaurar" não tem aviso), dica ou comemoração. Não usar com confirmação. Nunca empilhar dois avisos.

## Onde aparece
Dentro da lista: `Main.dc.html` l. 290-296 (UI-1); tempos l. 421-425; pausa em `pauseToast`. **Início e lixeira (MVP-2): ainda não existem no protótipo** (UI-3). A variante de teste já reaproveita o componente no Início (l. 113-119, a 108 da base), só no protótipo de teste.
