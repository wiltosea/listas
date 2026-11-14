// Regras puras (sem React Native), testadas em logic.test.mjs.
export const COLOR_IDS = ['azul', 'verde', 'laranja', 'roxo', 'rosa'] as const;
export const ICON_IDS = [
  'carrinho', 'maleta', 'aviao', 'livro', 'casa', 'coracao', 'haltere', 'formatura', 'remedio', 'presente',
] as const;
export type ColorId = (typeof COLOR_IDS)[number];
export type IconId = (typeof ICON_IDS)[number];
export const NAME_MAX = 40;
export const NAME_COUNTER_FROM = 30;

/** Contagem neutra do Início e do cabeçalho da lista. */
export function contagem(pendentes: number, total: number): string {
  if (total === 0) return 'Sem itens';
  if (pendentes === 0) return 'Tudo concluído';
  return pendentes === 1 ? '1 pendente' : `${pendentes} pendentes`;
}

/** Primeira opção, na ordem fixa, usada pelo menor número de listas (D-PO-04). */
export function preselect<T extends string>(options: readonly T[], used: readonly string[]): T {
  let best = options[0];
  let min = Infinity;
  for (const o of options) {
    const n = used.filter((u) => u === o).length;
    if (n < min) {
      min = n;
      best = o;
    }
  }
  return best;
}

/** Corta na última palavra inteira, sem reticências (anúncios do leitor de tela). */
export function fitName(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const sp = cut.lastIndexOf(' ');
  return sp > 0 ? cut.slice(0, sp) : cut;
}

/** Texto digitado vira uma linha só, sem espaços sobrando. */
export function cleanText(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

export function plural(n: number, um: string, varios: string): string {
  return n === 1 ? `1 ${um}` : `${n} ${varios}`;
}
