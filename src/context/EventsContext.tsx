import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ActiveSleep, DogEvent, EventDraft, EventType } from '../types';
import {
  loadActiveSleep,
  loadEvents,
  saveActiveSleep,
  saveEvents,
} from '../storage/eventStorage';
import { sortEventsDesc } from '../utils/grouping';
import { createId } from '../utils/id';

interface EventsContextValue {
  events: DogEvent[];
  activeSleep: ActiveSleep | null;
  /** false tills sparad data har lästs in. */
  ready: boolean;
  /** Registrerar en punkthändelse (rastning/bajs/mat) med aktuell tid. */
  logNow: (type: Exclude<EventType, 'sleep'>) => DogEvent;
  /** Startar sovtimern, eller stoppar den och returnerar den sparade sömnen. */
  toggleSleep: () => DogEvent | null;
  /** Kastar pågående sovtimer utan att spara. */
  cancelSleep: () => void;
  addEvent: (draft: EventDraft) => DogEvent;
  updateEvent: (id: string, draft: EventDraft) => void;
  removeEvent: (id: string) => void;
}

const EventsContext = createContext<EventsContextValue | null>(null);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<DogEvent[]>([]);
  const [activeSleep, setActiveSleep] = useState<ActiveSleep | null>(null);
  const [ready, setReady] = useState(false);

  // Läs in sparad data vid start.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [storedEvents, storedSleep] = await Promise.all([loadEvents(), loadActiveSleep()]);
      if (cancelled) return;
      setEvents(sortEventsDesc(storedEvents));
      setActiveSleep(storedSleep);
      setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Spara vid varje ändring (men aldrig innan inläsningen är klar).
  useEffect(() => {
    if (ready) void saveEvents(events);
  }, [events, ready]);

  useEffect(() => {
    if (ready) void saveActiveSleep(activeSleep);
  }, [activeSleep, ready]);

  const addEvent = useCallback((draft: EventDraft): DogEvent => {
    const event: DogEvent = { id: createId(), ...draft };
    setEvents((prev) => sortEventsDesc([...prev, event]));
    return event;
  }, []);

  const logNow = useCallback(
    (type: Exclude<EventType, 'sleep'>): DogEvent => addEvent({ type, timestamp: Date.now() }),
    [addEvent],
  );

  const toggleSleep = useCallback((): DogEvent | null => {
    if (!activeSleep) {
      setActiveSleep({ startedAt: Date.now() });
      return null;
    }
    const saved = addEvent({
      type: 'sleep',
      timestamp: activeSleep.startedAt,
      endTimestamp: Date.now(),
    });
    setActiveSleep(null);
    return saved;
  }, [activeSleep, addEvent]);

  const cancelSleep = useCallback(() => setActiveSleep(null), []);

  const updateEvent = useCallback((id: string, draft: EventDraft) => {
    setEvents((prev) => sortEventsDesc(prev.map((e) => (e.id === id ? { id, ...draft } : e))));
  }, []);

  const removeEvent = useCallback((id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const value = useMemo<EventsContextValue>(
    () => ({
      events,
      activeSleep,
      ready,
      logNow,
      toggleSleep,
      cancelSleep,
      addEvent,
      updateEvent,
      removeEvent,
    }),
    [events, activeSleep, ready, logNow, toggleSleep, cancelSleep, addEvent, updateEvent, removeEvent],
  );

  return <EventsContext.Provider value={value}>{children}</EventsContext.Provider>;
}

export function useEvents(): EventsContextValue {
  const ctx = useContext(EventsContext);
  if (!ctx) throw new Error('useEvents måste användas inom <EventsProvider>');
  return ctx;
}
