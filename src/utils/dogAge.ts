import { pad2 } from './time';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Valpen får tidigast lämna uppfödaren vid 8 veckor (SKK). */
export const FIRST_GUIDE_WEEK = 8;
/** Veckovisa kort till och med vecka 25, därefter månadsvis. */
export const LAST_WEEKLY_GUIDE_WEEK = 25;
export const FIRST_MONTHLY_GUIDE_MONTH = 6;
export const LAST_GUIDE_MONTH = 12;

// ---------- Datum som "ÅÅÅÅ-MM-DD" ----------

export function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

/** Tolkar "ÅÅÅÅ-MM-DD" till ett lokalt datum. Returnerar null om det inte är ett riktigt datum. */
export function parseDateKey(key: string | undefined): Date | null {
  if (!key) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(year, month - 1, day);
  const valid = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return valid ? date : null;
}

export function dateKeyToTimestamp(key: string | undefined): number | null {
  return parseDateKey(key)?.getTime() ?? null;
}

/** Antal hela kalenderdagar från a till b (sommartidssäkert). */
export function calendarDaysBetween(a: Date, b: Date): number {
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcB - utcA) / MS_PER_DAY);
}

/** Hela kalendermånader från a till b. */
export function calendarMonthsBetween(a: Date, b: Date): number {
  let months = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
  if (b.getDate() < a.getDate()) months -= 1;
  return months;
}

// ---------- Ålder ----------

export interface DogAge {
  days: number;
  weeks: number;
  months: number;
  /** "8 veckor", "6 månader", "2 år 3 mån" ... */
  label: string;
}

function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

export function formatAgeLabel(days: number, weeks: number, months: number): string {
  if (days < 7) return plural(days, 'dag', 'dagar');
  if (weeks <= LAST_WEEKLY_GUIDE_WEEK || months < FIRST_MONTHLY_GUIDE_MONTH) {
    return plural(weeks, 'vecka', 'veckor');
  }
  if (months < 24) return plural(months, 'månad', 'månader');
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return rest === 0 ? plural(years, 'år', 'år') : `${years} år ${rest} mån`;
}

/** Hundens ålder. Returnerar null om födelsedatumet är ogiltigt eller ligger i framtiden. */
export function getDogAge(birthDate: string, now: number = Date.now()): DogAge | null {
  const birth = parseDateKey(birthDate);
  if (!birth) return null;
  const today = new Date(now);
  const days = calendarDaysBetween(birth, today);
  if (days < 0) return null;
  const weeks = Math.floor(days / 7);
  const months = calendarMonthsBetween(birth, today);
  return { days, weeks, months, label: formatAgeLabel(days, weeks, months) };
}

// ---------- Valpguidens kort ----------

/** early = vecka 8–16 · mid = vecka 17–25 · late = 6 månader och uppåt */
export type GuidePhase = 'early' | 'mid' | 'late';

export function getGuidePhase(age: DogAge): GuidePhase {
  if (age.weeks < 17) return 'early';
  if (age.weeks <= LAST_WEEKLY_GUIDE_WEEK) return 'mid';
  return 'late';
}

/**
 * Vilket kort som gäller just nu:
 *  före 8 veckor → "before" · vecka 8–25 → "w8".."w25" · därefter månadsvis "m6".."m12".
 */
export function getCurrentCardId(age: DogAge): string {
  if (age.weeks < FIRST_GUIDE_WEEK) return 'before';
  if (age.weeks <= LAST_WEEKLY_GUIDE_WEEK) return `w${age.weeks}`;
  const month = Math.min(LAST_GUIDE_MONTH, Math.max(FIRST_MONTHLY_GUIDE_MONTH, age.months));
  return `m${month}`;
}

/** Valpguiden visas som mest till hunden är två år. */
export function isWithinGuideRange(age: DogAge): boolean {
  return age.months < 24;
}

/** Hund yngre än ett år – används för påminnelsekortet på startsidan. */
export function isPuppy(age: DogAge): boolean {
  return age.months < 12;
}
