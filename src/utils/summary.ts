import type { DogEvent, EventType } from '../types';
import { dayKey } from './time';

export interface TypeSummary {
  todayCount: number;
  /** Sammanlagd tid idag (ms) för händelser med start och slut. */
  todayDurationMs: number;
  last?: DogEvent;
}

/** Antal idag och senaste händelse per kategori – används på startsidan. */
export function summarizeByType(events: DogEvent[], now: number): Record<EventType, TypeSummary> {
  const today = dayKey(now);
  const result: Record<EventType, TypeSummary> = {
    walk: { todayCount: 0, todayDurationMs: 0 },
    poop: { todayCount: 0, todayDurationMs: 0 },
    meal: { todayCount: 0, todayDurationMs: 0 },
    stroll: { todayCount: 0, todayDurationMs: 0 },
    sleep: { todayCount: 0, todayDurationMs: 0 },
  };
  for (const event of events) {
    const summary = result[event.type];
    if (dayKey(event.timestamp) === today) {
      summary.todayCount += 1;
      if (event.endTimestamp !== undefined && event.endTimestamp > event.timestamp) {
        summary.todayDurationMs += event.endTimestamp - event.timestamp;
      }
    }
    if (!summary.last || event.timestamp > summary.last.timestamp) summary.last = event;
  }
  return result;
}
