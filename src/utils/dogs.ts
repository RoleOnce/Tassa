import { dogAccents } from '../theme';
import type { ActiveSleep, DogEvent } from '../types';
import type { DogDraft, DogProfile } from '../types/dog';

/** Nyckel för poster/timers som inte hör till någon hund (appen användes innan hundprofiler fanns). */
export const NO_DOG = '_';

export const dogKeyOf = (event: DogEvent): string => event.dogId ?? NO_DOG;

export function eventsForDog(events: DogEvent[], dogKey: string): DogEvent[] {
  return events.filter((e) => dogKeyOf(e) === dogKey);
}

/**
 * Poster utan hund kopplas till den första hunden. Det händer en gång: när en användare som redan
 * loggat händelser lägger till sin första hund (eller har en hundprofil från förra versionen).
 * Returnerar samma array om inget behöver ändras.
 */
export function adoptOrphanEvents(events: DogEvent[], dogId: string): DogEvent[] {
  if (!events.some((e) => !e.dogId)) return events;
  return events.map((e) => (e.dogId ? e : { ...e, dogId }));
}

export function adoptOrphanSleep(
  sleeps: Record<string, ActiveSleep>,
  dogId: string,
): Record<string, ActiveSleep> {
  const orphan = sleeps[NO_DOG];
  if (!orphan) return sleeps;
  const { [NO_DOG]: _removed, ...rest } = sleeps;
  void _removed;
  // Har hunden redan en egen pågående sömn behåller den den.
  return rest[dogId] ? rest : { ...rest, [dogId]: orphan };
}

/** Första färgen i paletten som ingen hund använder än. */
export function nextAccent(dogs: DogProfile[]): number {
  const used = new Set(dogs.map((d) => d.accent));
  for (let i = 0; i < dogAccents.length; i++) if (!used.has(i)) return i;
  return dogs.length % dogAccents.length;
}

export function createDogProfile(draft: DogDraft, existing: DogProfile[], id: string): DogProfile {
  return { ...draft, id, accent: nextAccent(existing) };
}
