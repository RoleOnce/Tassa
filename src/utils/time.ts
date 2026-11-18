export const MS_PER_MINUTE = 60_000;
export const MINUTES_PER_DAY = 1440;

const WEEKDAYS = ['söndag', 'måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag'];
const WEEKDAYS_SHORT = ['sön', 'mån', 'tis', 'ons', 'tors', 'fre', 'lör'];
const MONTHS = [
  'januari', 'februari', 'mars', 'april', 'maj', 'juni',
  'juli', 'augusti', 'september', 'oktober', 'november', 'december',
];
const MONTHS_SHORT = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];

export const pad2 = (n: number): string => String(n).padStart(2, '0');
const capitalize = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

// ---------- Beräkningar ----------

export function startOfDay(ts: number): number {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/** Flyttar ett klockslag n dagar (behåller lokal tid på dygnet, även över sommartid). */
export function addDays(ts: number, days: number): number {
  const d = new Date(ts);
  d.setDate(d.getDate() + days);
  return d.getTime();
}

/** Lokalt datum som nyckel, t.ex. "2026-10-19". */
export function dayKey(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function isSameDay(a: number, b: number): boolean {
  return dayKey(a) === dayKey(b);
}

export function minutesOfDay(ts: number): number {
  const d = new Date(ts);
  return d.getHours() * 60 + d.getMinutes();
}

export function setTimeOfDay(ts: number, hours: number, minutes: number): number {
  const d = new Date(ts);
  d.setHours(hours, minutes, 0, 0);
  return d.getTime();
}

// ---------- Formatering ----------

export function formatClock(ts: number): string {
  const d = new Date(ts);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

/** Minuter på dygnet → "HH:MM". */
export function formatMinutesAsClock(minutes: number): string {
  const total = ((Math.round(minutes) % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  return `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`;
}

/** Avrundar till närmaste 5 minuter – för "ungefärliga" tider i insikter. */
export function formatApproxClock(minutes: number): string {
  return formatMinutesAsClock(Math.round(minutes / 5) * 5);
}

/** 4 500 000 ms → "1 h 15 min". */
export function formatDuration(ms: number): string {
  const totalMinutes = Math.max(0, Math.round(ms / MS_PER_MINUTE));
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} h`;
  return `${h} h ${m} min`;
}

/** Timer: "HH:MM:SS". */
export function formatTimer(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${pad2(h)}:${pad2(m)}:${pad2(s)}`;
}

/** "Måndag 19 oktober" */
export function formatLongDate(ts: number): string {
  const d = new Date(ts);
  return `${capitalize(WEEKDAYS[d.getDay()])} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

/** "12 september 2026" */
export function formatFullDate(ts: number): string {
  const d = new Date(ts);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

/** "mån 19 okt" */
export function formatShortDate(ts: number): string {
  const d = new Date(ts);
  return `${WEEKDAYS_SHORT[d.getDay()]} ${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`;
}

/** "Mån" – för diagramaxlar. */
export function formatWeekdayShort(ts: number): string {
  return capitalize(WEEKDAYS_SHORT[new Date(ts).getDay()]);
}

/** "Idag" / "Igår" / "mån 19 okt" */
export function formatRelativeDate(ts: number, now: number = Date.now()): string {
  if (isSameDay(ts, now)) return 'Idag';
  if (isSameDay(ts, addDays(now, -1))) return 'Igår';
  return formatShortDate(ts);
}

/** Rubrik för en dag i historiken. */
export function formatDayHeading(ts: number, now: number = Date.now()): string {
  const d = new Date(ts);
  const dateText = `${d.getDate()} ${MONTHS[d.getMonth()]}`;
  if (isSameDay(ts, now)) return `Idag, ${dateText}`;
  if (isSameDay(ts, addDays(now, -1))) return `Igår, ${dateText}`;
  return `${capitalize(WEEKDAYS[d.getDay()])} ${dateText}`;
}

/** "14:32", "igår 21:10" eller "12 okt 08:00". */
export function formatLastSeen(ts: number, now: number = Date.now()): string {
  if (isSameDay(ts, now)) return formatClock(ts);
  if (isSameDay(ts, addDays(now, -1))) return `igår ${formatClock(ts)}`;
  const d = new Date(ts);
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${formatClock(ts)}`;
}

/** "22:10 – 06:05 (nästa dag)" */
export function formatRange(start: number, end: number): string {
  const base = `${formatClock(start)} – ${formatClock(end)}`;
  const dayDiff = Math.round((startOfDay(end) - startOfDay(start)) / (24 * 60 * MS_PER_MINUTE));
  if (dayDiff <= 0) return base;
  if (dayDiff === 1) return `${base} (nästa dag)`;
  return `${base} (+${dayDiff} dagar)`;
}
