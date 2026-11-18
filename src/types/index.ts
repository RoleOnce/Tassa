export type EventType = 'walk' | 'poop' | 'meal' | 'sleep';

export interface DogEvent {
  id: string;
  /** Vilken hund händelsen gäller. Saknas på äldre poster (från innan flera hundar stöddes). */
  dogId?: string;
  type: EventType;
  /** Tidpunkt (ms sedan epoch). För sömn: starttid. */
  timestamp: number;
  /** Endast för sömn: sluttid (ms sedan epoch). */
  endTimestamp?: number;
}

/** En pågående sömnperiod (timern är igång). */
export interface ActiveSleep {
  startedAt: number;
}

/** Data för att skapa/uppdatera en händelse (id sätts av lagringslagret). */
export type EventDraft = Omit<DogEvent, 'id'>;
