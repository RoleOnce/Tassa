/** 4.25 → "4,3" · 4 → "4" (svenskt decimaltecken). */
export function formatDecimal(n: number, digits = 1): string {
  const factor = 10 ** digits;
  return String(Math.round(n * factor) / factor).replace('.', ',');
}

/** ["a", "b", "c"] → "a, b och c" */
export function joinList(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} och ${items[items.length - 1]}`;
}

/** 1 → "gång", annars "gånger". */
export function timesWord(n: number): string {
  return n === 1 ? 'gång' : 'gånger';
}
