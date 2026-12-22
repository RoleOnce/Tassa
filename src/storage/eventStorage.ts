import AsyncStorage from '@react-native-async-storage/async-storage';
import { NOTE_MAX_LENGTH, type ActiveSleep, type DogEvent, type EventType } from '../types';
import { NO_DOG } from '../utils/dogs';

/**
 * Lagringslager. All kod som rör persistens ligger här, så att AsyncStorage
 * senare kan bytas mot t.ex. expo-sqlite utan att resten av appen ändras.
 */
const EVENTS_KEY = '@hundspar/v1/events';
/** Gammal nyckel: en enda pågående sömn (före stöd för flera hundar). */
const LEGACY_ACTIVE_SLEEP_KEY = '@hundspar/v1/activeSleep';
/** Pågående sömn per hund. */
const ACTIVE_SLEEPS_KEY = '@hundspar/v2/activeSleeps';

/** Pågående promenad per hund. */
const ACTIVE_STROLLS_KEY = '@hundspar/v1/activeStrolls';

const EVENT_TYPES = new Set<EventType>(['walk', 'poop', 'meal', 'stroll', 'sleep']);

function isValidEvent(value: unknown): value is DogEvent {
  if (typeof value !== 'object' || value === null) return false;
  const e = value as Partial<DogEvent>;
  return (
    typeof e.id === 'string' &&
    typeof e.type === 'string' &&
    EVENT_TYPES.has(e.type) &&
    typeof e.timestamp === 'number' &&
    (e.endTimestamp === undefined || typeof e.endTimestamp === 'number') &&
    (e.dogId === undefined || typeof e.dogId === 'string') &&
    (e.note === undefined || typeof e.note === 'string')
  );
}

/** Kastar om själva läsningen misslyckas (appen får då inte skriva över sparade data). Korrupt innehåll ger tom lista. */
export async function loadEvents(): Promise<DogEvent[]> {
  const raw = await AsyncStorage.getItem(EVENTS_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter(isValidEvent).map((e) => (e.note ? { ...e, note: e.note.slice(0, NOTE_MAX_LENGTH) } : e))
      : [];
  } catch {
    return [];
  }
}

export async function saveEvents(events: DogEvent[]): Promise<void> {
  try {
    await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  } catch (error) {
    console.warn('Kunde inte spara händelser', error);
  }
}

function isActiveSleep(value: unknown): value is ActiveSleep {
  return typeof value === 'object' && value !== null && typeof (value as ActiveSleep).startedAt === 'number';
}

/** Pågående sömn per hund. Migrerar den gamla enda timern till "ingen hund" (kopplas till första hunden senare). */
export async function loadActiveSleeps(): Promise<Record<string, ActiveSleep>> {
  const [raw, legacyRaw] = await Promise.all([
    AsyncStorage.getItem(ACTIVE_SLEEPS_KEY),
    AsyncStorage.getItem(LEGACY_ACTIVE_SLEEP_KEY),
  ]);
  try {
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      const result: Record<string, ActiveSleep> = {};
      if (typeof parsed === 'object' && parsed !== null) {
        for (const [key, value] of Object.entries(parsed)) {
          if (isActiveSleep(value)) result[key] = { startedAt: value.startedAt };
        }
      }
      return result;
    }
    if (legacyRaw) {
      const legacy: unknown = JSON.parse(legacyRaw);
      if (isActiveSleep(legacy)) return { [NO_DOG]: { startedAt: legacy.startedAt } };
    }
  } catch {
    // trasig JSON → ingen pågående sömn
  }
  return {};
}

export async function saveActiveSleeps(sleeps: Record<string, ActiveSleep>): Promise<void> {
  try {
    await AsyncStorage.setItem(ACTIVE_SLEEPS_KEY, JSON.stringify(sleeps));
  } catch (error) {
    console.warn('Kunde inte spara sovtimer', error);
  }
}

/** Pågående promenad per hund. Kastar om läsningen misslyckas; trasig JSON ger inga pågående promenader. */
export async function loadActiveStrolls(): Promise<Record<string, ActiveSleep>> {
  const raw = await AsyncStorage.getItem(ACTIVE_STROLLS_KEY);
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    const result: Record<string, ActiveSleep> = {};
    if (typeof parsed === 'object' && parsed !== null) {
      for (const [key, value] of Object.entries(parsed)) {
        if (isActiveSleep(value)) result[key] = { startedAt: value.startedAt };
      }
    }
    return result;
  } catch {
    return {};
  }
}

export async function saveActiveStrolls(strolls: Record<string, ActiveSleep>): Promise<void> {
  try {
    await AsyncStorage.setItem(ACTIVE_STROLLS_KEY, JSON.stringify(strolls));
  } catch (error) {
    console.warn('Kunde inte spara promenadtimer', error);
  }
}
