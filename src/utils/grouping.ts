import type { DogEvent } from '../types';
import { dayKey, formatDayHeading } from './time';

export interface DaySection {
  key: string;
  title: string;
  data: DogEvent[];
}

/** Nyast först. */
export function sortEventsDesc(events: DogEvent[]): DogEvent[] {
  return [...events].sort((a, b) => b.timestamp - a.timestamp);
}

/** Delar upp händelser per kalenderdag (nyast dag först, nyast händelse först). */
export function groupEventsByDay(events: DogEvent[], now: number = Date.now()): DaySection[] {
  const sections: DaySection[] = [];
  for (const event of sortEventsDesc(events)) {
    const key = dayKey(event.timestamp);
    let section = sections[sections.length - 1];
    if (!section || section.key !== key) {
      section = { key, title: formatDayHeading(event.timestamp, now), data: [] };
      sections.push(section);
    }
    section.data.push(event);
  }
  return sections;
}
