import type { DogEvent, EventType, TimerType } from '../types';
import {
  MINUTES_PER_DAY,
  MS_PER_MINUTE,
  addDays,
  dayKey,
  formatWeekdayShort,
  minutesOfDay,
  startOfDay,
} from './time';

/** Sömnpass längre än så räknas som nattsömn, kortare som tupplur. */
export const NAP_MAX_MINUTES = 240;
/** Två klockslag med större glapp än så hör till olika "tillfällen" (t.ex. frukost/middag). */
const CLUSTER_GAP_MINUTES = 120;
const MAX_TYPICAL_TIMES = 6;

export type PointCategory = Exclude<EventType, TimerType>;
export const POINT_CATEGORIES: PointCategory[] = ['meal', 'walk', 'poop'];

// ---------- Typer ----------

export interface TimeCluster {
  /** Cirkulärt medelvärde, minuter från midnatt. */
  minutes: number;
  /** Antal händelser i klustret. */
  count: number;
}

/** Timfönster, `endHour` är exklusivt (13–15 = 13:00–15:00). Kan korsa midnatt. */
export interface HourWindow {
  startHour: number;
  endHour: number;
}

export interface DayValue {
  key: string;
  label: string;
  value: number;
}

export interface CategoryStats {
  total: number;
  perDay: number;
  typicalTimes: TimeCluster[];
  /** Antal händelser per klocktimme (24 värden). */
  hourHistogram: number[];
  /** Antal per dag, senaste 7 dagarna. */
  weekly: DayValue[];
}

export interface SleepStats {
  daysWithData: number;
  /** Genomsnittlig total sömn per dygn, minuter. */
  avgTotalMinutes: number;
  napsPerDay: number;
  avgNapMinutes: number;
  napWindows: HourWindow[];
  /** Andel av dagarna hunden tupplurar under respektive timme (24 värden, 0–1). */
  napCoverage: number[];
  /** Total sömn per dag (minuter), senaste 7 dagarna. */
  weekly: DayValue[];
}

/** Promenader: som övriga kategorier, plus längd. */
export interface StrollStats extends CategoryStats {
  /** Genomsnittlig längd på en promenad, minuter. */
  avgMinutes: number;
  /** Genomsnittlig tid ute per dag, minuter. */
  minutesPerDay: number;
  /** Total promenadtid per dag (minuter), senaste 7 dagarna. */
  weeklyMinutes: DayValue[];
}

export interface PatternAnalysis {
  hasData: boolean;
  trackedDayCount: number;
  categories: Record<PointCategory, CategoryStats>;
  stroll: StrollStats;
  sleep: SleepStats;
}

// ---------- Hjälpfunktioner ----------

/**
 * Cirkulärt medelvärde av klockslag. Ett vanligt medelvärde ger fel nära midnatt
 * (23:50 och 00:10 skulle bli 12:00); detta ger 00:00.
 */
export function circularMeanMinutes(values: number[]): number {
  if (values.length === 0) return 0;
  let sin = 0;
  let cos = 0;
  for (const v of values) {
    const angle = (v / MINUTES_PER_DAY) * 2 * Math.PI;
    sin += Math.sin(angle);
    cos += Math.cos(angle);
  }
  const minutes = (Math.atan2(sin, cos) / (2 * Math.PI)) * MINUTES_PER_DAY;
  return (minutes + MINUTES_PER_DAY) % MINUTES_PER_DAY;
}

/**
 * Grupperar klockslag i "tillfällen" (t.ex. morgonmat och kvällsmat) genom att dela där
 * det är mer än CLUSTER_GAP_MINUTES mellan två händelser. Hanterar dygnsskiftet.
 * Glesa kluster (enstaka avvikare) filtreras bort.
 */
export function clusterTimesOfDay(values: number[]): TimeCluster[] {
  if (values.length === 0) return [];
  const sorted = [...values].sort((a, b) => a - b);

  const groups: number[][] = [[sorted[0]]];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] - sorted[i - 1] > CLUSTER_GAP_MINUTES) groups.push([sorted[i]]);
    else groups[groups.length - 1].push(sorted[i]);
  }

  // Slå ihop första och sista gruppen om de hänger ihop över midnatt.
  if (groups.length > 1) {
    const first = groups[0];
    const last = groups[groups.length - 1];
    const wrapGap = first[0] + MINUTES_PER_DAY - last[last.length - 1];
    if (wrapGap <= CLUSTER_GAP_MINUTES) {
      groups[0] = [...last, ...first];
      groups.pop();
    }
  }

  const clusters = groups.map((g) => ({ minutes: circularMeanMinutes(g), count: g.length }));
  const maxCount = Math.max(...clusters.map((c) => c.count));
  const minCount = Math.ceil(maxCount * 0.2);

  return clusters
    .filter((c) => c.count >= minCount)
    .sort((a, b) => b.count - a.count)
    .slice(0, MAX_TYPICAL_TIMES)
    .sort((a, b) => a.minutes - b.minutes);
}

/**
 * Dagar som ingår i analysen: de dagar det finns data för. Pågående dag utelämnas när det
 * finns äldre dagar, annars skulle snittet per dag dras ner av en halvfärdig dag.
 */
export function getTrackedDays(events: DogEvent[], now: number): Set<string> {
  const days = new Set(events.map((e) => dayKey(e.timestamp)));
  if (days.size > 1) days.delete(dayKey(now));
  return days;
}

function lastDays(now: number, count: number): { key: string; label: string }[] {
  const days: { key: string; label: string }[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const ts = addDays(startOfDay(now), -i);
    days.push({ key: dayKey(ts), label: formatWeekdayShort(ts) });
  }
  return days;
}

// ---------- Rastning / bajs / mat ----------

export function computeCategoryStats(
  events: DogEvent[],
  type: PointCategory | 'stroll',
  trackedDays: Set<string>,
  now: number,
): CategoryStats {
  const ofType = events.filter((e) => e.type === type);
  const analyzed = ofType.filter((e) => trackedDays.has(dayKey(e.timestamp)));

  const hourHistogram = new Array<number>(24).fill(0);
  for (const e of analyzed) hourHistogram[Math.floor(minutesOfDay(e.timestamp) / 60)] += 1;

  const countByDay = new Map<string, number>();
  for (const e of ofType) {
    const key = dayKey(e.timestamp);
    countByDay.set(key, (countByDay.get(key) ?? 0) + 1);
  }

  return {
    total: analyzed.length,
    perDay: trackedDays.size > 0 ? analyzed.length / trackedDays.size : 0,
    typicalTimes: clusterTimesOfDay(analyzed.map((e) => minutesOfDay(e.timestamp))),
    hourHistogram,
    weekly: lastDays(now, 7).map((d) => ({ ...d, value: countByDay.get(d.key) ?? 0 })),
  };
}

// ---------- Promenader ----------

function validStrolls(events: DogEvent[]): DogEvent[] {
  return events.filter(
    (e) => e.type === 'stroll' && e.endTimestamp !== undefined && e.endTimestamp > e.timestamp,
  );
}

/** Promenadtid (minuter) per kalenderdag, räknat på dagen promenaden startade. */
function strollMinutesByDay(events: DogEvent[]): Map<string, number> {
  const perDay = new Map<string, number>();
  for (const e of validStrolls(events)) {
    const key = dayKey(e.timestamp);
    perDay.set(key, (perDay.get(key) ?? 0) + ((e.endTimestamp as number) - e.timestamp) / MS_PER_MINUTE);
  }
  return perDay;
}

export function computeStrollStats(events: DogEvent[], trackedDays: Set<string>, now: number): StrollStats {
  const strolls = validStrolls(events);
  const base = computeCategoryStats(strolls, 'stroll', trackedDays, now);
  const analyzed = strolls.filter((e) => trackedDays.has(dayKey(e.timestamp)));
  let totalMinutes = 0;
  for (const e of analyzed) totalMinutes += ((e.endTimestamp as number) - e.timestamp) / MS_PER_MINUTE;
  const byDay = strollMinutesByDay(events);
  return {
    ...base,
    avgMinutes: analyzed.length > 0 ? totalMinutes / analyzed.length : 0,
    minutesPerDay: trackedDays.size > 0 ? totalMinutes / trackedDays.size : 0,
    weeklyMinutes: lastDays(now, 7).map((d) => ({ ...d, value: byDay.get(d.key) ?? 0 })),
  };
}

// ---------- Sömn ----------

interface SleepSession {
  start: number;
  end: number;
}

interface DaySegment {
  key: string;
  startMin: number;
  endMin: number;
}

function sleepSessions(events: DogEvent[]): SleepSession[] {
  const sessions: SleepSession[] = [];
  for (const e of events) {
    if (e.type === 'sleep' && e.endTimestamp !== undefined && e.endTimestamp > e.timestamp) {
      sessions.push({ start: e.timestamp, end: e.endTimestamp });
    }
  }
  return sessions;
}

/** Delar ett tidsintervall vid midnatt så att varje del hör till exakt en kalenderdag. */
export function splitByDay(start: number, end: number): DaySegment[] {
  const segments: DaySegment[] = [];
  let cursor = start;
  while (cursor < end) {
    const dayStart = startOfDay(cursor);
    const segmentEnd = Math.min(end, addDays(dayStart, 1));
    segments.push({
      key: dayKey(cursor),
      startMin: Math.min(MINUTES_PER_DAY, (cursor - dayStart) / MS_PER_MINUTE),
      endMin: Math.min(MINUTES_PER_DAY, (segmentEnd - dayStart) / MS_PER_MINUTE),
    });
    cursor = segmentEnd;
  }
  return segments;
}

function addToHourBuckets(buckets: number[], startMin: number, endMin: number): void {
  for (let h = 0; h < 24; h++) {
    const overlap = Math.min(endMin, (h + 1) * 60) - Math.max(startMin, h * 60);
    if (overlap > 0) buckets[h] += overlap;
  }
}

/**
 * Hittar sammanhängande "heta" timmar (över tröskeln) och returnerar de starkaste fönstren.
 * Hanterar fönster som korsar midnatt. Ger inget fönster om fördelningen är helt jämn.
 */
export function findPeakWindows(
  values: number[],
  { minShareOfMax = 0.5, minAbsolute = 0.15, maxWindows = 2 } = {},
): HourWindow[] {
  const max = Math.max(...values);
  if (max < minAbsolute) return [];
  const threshold = Math.max(minAbsolute, max * minShareOfMax);
  const hot = values.map((v) => v >= threshold);
  if (hot.every(Boolean)) return [];

  const windows: (HourWindow & { score: number })[] = [];
  for (let h = 0; h < 24; h++) {
    if (!hot[h] || hot[(h + 23) % 24]) continue; // börja bara vid ett fönsters första timme
    let length = 0;
    let score = 0;
    while (length < 24 && hot[(h + length) % 24]) {
      score += values[(h + length) % 24];
      length += 1;
    }
    windows.push({ startHour: h, endHour: (h + length) % 24, score });
  }

  return windows
    .sort((a, b) => b.score - a.score)
    .slice(0, maxWindows)
    .map(({ startHour, endHour }) => ({ startHour, endHour }));
}

/** Total sömn per kalenderdag (minuter). Pass över midnatt delas upp på båda dagarna. */
export function sleepMinutesByDay(events: DogEvent[]): Map<string, number> {
  const perDay = new Map<string, number>();
  for (const s of sleepSessions(events)) {
    for (const seg of splitByDay(s.start, s.end)) {
      perDay.set(seg.key, (perDay.get(seg.key) ?? 0) + (seg.endMin - seg.startMin));
    }
  }
  return perDay;
}

export function computeSleepStats(
  events: DogEvent[],
  trackedDays: Set<string>,
  now: number,
): SleepStats {
  // Första dagen saknar oftast föregående natts sömn och ger ett för lågt snitt –
  // den utelämnas så snart det finns minst tre dagar data.
  const sleepDays = new Set(trackedDays);
  if (sleepDays.size >= 3) sleepDays.delete([...sleepDays].sort()[0]);

  const perDay = new Map<string, number>();
  const napBuckets = new Array<number>(24).fill(0);
  let napCount = 0;
  let napMinutes = 0;

  for (const s of sleepSessions(events)) {
    const durationMin = (s.end - s.start) / MS_PER_MINUTE;
    const isNap = durationMin <= NAP_MAX_MINUTES;
    for (const seg of splitByDay(s.start, s.end)) {
      if (!sleepDays.has(seg.key)) continue;
      perDay.set(seg.key, (perDay.get(seg.key) ?? 0) + (seg.endMin - seg.startMin));
      if (isNap) addToHourBuckets(napBuckets, seg.startMin, seg.endMin);
    }
    if (isNap && sleepDays.has(dayKey(s.start))) {
      napCount += 1;
      napMinutes += durationMin;
    }
  }

  const daysWithData = perDay.size;
  let totalMinutes = 0;
  perDay.forEach((m) => {
    totalMinutes += m;
  });

  const napCoverage = napBuckets.map((m) => (daysWithData > 0 ? m / (60 * daysWithData) : 0));
  const weeklyMinutes = sleepMinutesByDay(events);

  return {
    daysWithData,
    avgTotalMinutes: daysWithData > 0 ? totalMinutes / daysWithData : 0,
    napsPerDay: daysWithData > 0 ? napCount / daysWithData : 0,
    avgNapMinutes: napCount > 0 ? napMinutes / napCount : 0,
    napWindows: findPeakWindows(napCoverage),
    napCoverage,
    weekly: lastDays(now, 7).map((d) => ({ ...d, value: weeklyMinutes.get(d.key) ?? 0 })),
  };
}

// ---------- Samlad analys ----------

export function analyzePatterns(events: DogEvent[], now: number = Date.now()): PatternAnalysis {
  const trackedDays = getTrackedDays(events, now);
  return {
    hasData: events.length > 0,
    trackedDayCount: trackedDays.size,
    categories: {
      meal: computeCategoryStats(events, 'meal', trackedDays, now),
      walk: computeCategoryStats(events, 'walk', trackedDays, now),
      poop: computeCategoryStats(events, 'poop', trackedDays, now),
    },
    stroll: computeStrollStats(events, trackedDays, now),
    sleep: computeSleepStats(events, trackedDays, now),
  };
}
