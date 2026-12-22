export type EventType = 'walk' | 'poop' | 'meal' | 'stroll' | 'sleep';

/** Kategorier med start och slut (timer): promenad och sömn. Övriga är punkthändelser. */
export type TimerType = 'stroll' | 'sleep';

export const TIMER_TYPES: readonly TimerType[] = ['stroll', 'sleep'];

export function isTimerType(type: EventType): type is TimerType {
  return type === 'stroll' || type === 'sleep';
}

/** Längsta tillåtna anteckning (tecken). */
export const NOTE_MAX_LENGTH = 500;

export interface DogEvent {
  id: string;
  /** Vilken hund händelsen gäller. Saknas på äldre poster (från innan flera hundar stöddes). */
  dogId?: string;
  type: EventType;
  /** Tidpunkt (ms sedan epoch). För sömn: starttid. */
  timestamp: number;
  /** Endast för sömn och promenad: sluttid (ms sedan epoch). */
  endTimestamp?: number;
  /** Fri anteckning, t.ex. "Mjuk bajs" eller "Mötte en annan hund". */
  note?: string;
}

/** En pågående timer (sömn eller promenad). */
export interface ActiveSleep {
  startedAt: number;
}

/** Data för att skapa/uppdatera en händelse (id sätts av lagringslagret). */
export type EventDraft = Omit<DogEvent, 'id'>;
