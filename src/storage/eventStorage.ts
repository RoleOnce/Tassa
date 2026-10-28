import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ActiveSleep, DogEvent, EventType } from '../types';

/**
 * Lagringslager. All kod som rör persistens ligger här, så att AsyncStorage
 * senare kan bytas mot t.ex. expo-sqlite utan att resten av appen ändras.
 */
const EVENTS_KEY = '@hundspar/v1/events';
const ACTIVE_SLEEP_KEY = '@hundspar/v1/activeSleep';

const EVENT_TYPES = new Set<EventType>(['walk', 'poop', 'meal', 'sleep']);

function isValidEvent(value: unknown): value is DogEvent {
  if (typeof value !== 'object' || value === null) return false;
  const e = value as Partial<DogEvent>;
  return (
    typeof e.id === 'string' &&
    typeof e.type === 'string' &&
    EVENT_TYPES.has(e.type) &&
    typeof e.timestamp === 'number' &&
    (e.endTimestamp === undefined || typeof e.endTimestamp === 'number')
  );
}

export async function loadEvents(): Promise<DogEvent[]> {
  try {
    const raw = await AsyncStorage.getItem(EVENTS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isValidEvent) : [];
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

export async function loadActiveSleep(): Promise<ActiveSleep | null> {
  try {
    const raw = await AsyncStorage.getItem(ACTIVE_SLEEP_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ActiveSleep>;
    return typeof parsed.startedAt === 'number' ? { startedAt: parsed.startedAt } : null;
  } catch {
    return null;
  }
}

export async function saveActiveSleep(active: ActiveSleep | null): Promise<void> {
  try {
    if (active) await AsyncStorage.setItem(ACTIVE_SLEEP_KEY, JSON.stringify(active));
    else await AsyncStorage.removeItem(ACTIVE_SLEEP_KEY);
  } catch (error) {
    console.warn('Kunde inte spara sovtimer', error);
  }
}
