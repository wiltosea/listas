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

// Lixeira de listas (D-039 a D-042): a lista fica 30 dias; o último dia é o dia em que foi apagada + 30.
export const TRASH_DAYS = 30;
const MESES = ['jan.', 'fev.', 'mar.', 'abr.', 'maio', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];
const MESES_EXTENSO = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];
const startOfDay = (t: number) => {
  const d = new Date(t);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
};
const lastDay = (deletedAt: number) => {
  const d = new Date(deletedAt);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + TRASH_DAYS).getTime();
};

/** Depois do último dia, a lista é apagada de vez sozinha. */
export function trashExpired(deletedAt: number, now: number): boolean {
  return startOfDay(now) > lastDay(deletedAt);
}

/** Data do cartão da lixeira: curta na tela, por extenso para o leitor de tela. */
export function prazoLixeira(deletedAt: number, now: number): { curto: string; extenso: string } {
  const last = new Date(lastDay(deletedAt));
  if (last.getTime() === startOfDay(now)) return { curto: 'até hoje', extenso: 'hoje' };
  const dia = last.getDate();
  const mes = last.getMonth();
  if (last.getFullYear() === new Date(now).getFullYear()) {
    return { curto: `até ${dia} de ${MESES[mes]}`, extenso: `${dia} de ${MESES_EXTENSO[mes]}` };
  }
  const ano = last.getFullYear();
  return { curto: `até ${dia} ${MESES[mes]} ${ano}`, extenso: `${dia} de ${MESES_EXTENSO[mes]} de ${ano}` };
}

/** Quantidade total de itens (não pendentes) no cartão da lixeira. */
export function itensTexto(total: number): string {
  if (total === 0) return 'Sem itens';
  return total === 1 ? '1 item' : `${total} itens`;
}

// Senha do app (PIN numérico). Sem recuperação: quem esquece só reinicia o app, e isso apaga os dados.
export const PIN_MIN = 4;
export const PIN_MAX = 6;
/** Tempo em segundo plano a partir do qual o app volta trancado. */
export const LOCK_AFTER_MS = 30_000;
/** Tempo que se segura o botão que apaga tudo. */
export const WIPE_HOLD_MS = 3000;

export const onlyDigits = (text: string) => text.replace(/\D/g, '').slice(0, PIN_MAX);
export const validPin = (pin: string) => new RegExp(`^\\d{${PIN_MIN},${PIN_MAX}}$`).test(pin);
/** Voltou do segundo plano: tranca se passou o tempo. `since` é quando saiu (ou null se nunca saiu). */
export function shouldLock(since: number | null, now: number): boolean {
  return since !== null && now - since >= LOCK_AFTER_MS;
}
