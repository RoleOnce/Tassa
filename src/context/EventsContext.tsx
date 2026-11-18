import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { ActiveSleep, DogEvent, EventDraft, EventType } from '../types';
import {
  loadActiveSleeps,
  loadEvents,
  saveActiveSleeps,
  saveEvents,
} from '../storage/eventStorage';
import { NO_DOG, adoptOrphanEvents, adoptOrphanSleep, eventsForDog } from '../utils/dogs';
import { sortEventsDesc } from '../utils/grouping';
import { createId } from '../utils/id';
import { useDog } from './DogContext';

interface EventsContextValue {
  /** Händelser för den valda hunden (nyast först). */
  events: DogEvent[];
  /** Antal händelser totalt, för alla hundar. */
  totalEventCount: number;
  /** Pågående sömn för den valda hunden. */
  activeSleep: ActiveSleep | null;
  /** id för hundar som sover just nu. */
  sleepingDogIds: string[];
  /** false tills sparad data har lästs in. */
  ready: boolean;
  /** Registrerar en punkthändelse (rastning/bajs/mat) med aktuell tid för den valda hunden. */
  logNow: (type: Exclude<EventType, 'sleep'>) => DogEvent;
  /** Startar sovtimern, eller stoppar den och returnerar den sparade sömnen. */
  toggleSleep: () => DogEvent | null;
  /** Kastar pågående sovtimer utan att spara. */
  cancelSleep: () => void;
  addEvent: (draft: EventDraft) => DogEvent;
  updateEvent: (id: string, draft: EventDraft) => void;
  removeEvent: (id: string) => void;
  /** Tar bort alla händelser och en ev. sovtimer för en hund (när hundprofilen tas bort). */
  removeEventsForDog: (dogId: string) => void;
}

const EventsContext = createContext<EventsContextValue | null>(null);

export function EventsProvider({ children }: { children: ReactNode }) {
  const { dogs, selectedDog, ready: dogsReady } = useDog();
  const dogKey = selectedDog?.id ?? NO_DOG;

  const [allEvents, setAllEvents] = useState<DogEvent[]>([]);
  const [sleeps, setSleeps] = useState<Record<string, ActiveSleep>>({});
  const [ready, setReady] = useState(false);
  // Om inläsningen misslyckas sparar vi aldrig något, så att redan sparade data inte skrivs över.
  const canSave = useRef(false);

  // Läs in sparad data vid start.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [storedEvents, storedSleeps] = await Promise.all([loadEvents(), loadActiveSleeps()]);
        if (cancelled) return;
        setAllEvents(sortEventsDesc(storedEvents));
        setSleeps(storedSleeps);
        canSave.current = true;
      } catch (error) {
        console.warn('Kunde inte läsa händelserna – sparar inte över dem', error);
      }
      if (!cancelled) setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Poster och sovtimer utan hund kopplas till den första hunden så fort det finns en hund.
  // (Gäller användare som loggade innan hundprofiler fanns. Tar aldrig bort något.)
  const firstDogId = dogs[0]?.id;
  useEffect(() => {
    if (!ready || !dogsReady || !firstDogId) return;
    setAllEvents((prev) => adoptOrphanEvents(prev, firstDogId));
    setSleeps((prev) => adoptOrphanSleep(prev, firstDogId));
  }, [ready, dogsReady, firstDogId]);

  // Spara vid varje ändring (men aldrig innan inläsningen är klar).
  useEffect(() => {
    if (ready && canSave.current) void saveEvents(allEvents);
  }, [allEvents, ready]);

  useEffect(() => {
    if (ready && canSave.current) void saveActiveSleeps(sleeps);
  }, [sleeps, ready]);

  const events = useMemo(() => eventsForDog(allEvents, dogKey), [allEvents, dogKey]);
  const activeSleep = sleeps[dogKey] ?? null;
  const sleepingDogIds = useMemo(() => Object.keys(sleeps).filter((k) => k !== NO_DOG), [sleeps]);

  const addEvent = useCallback(
    (draft: EventDraft): DogEvent => {
      const event: DogEvent = { ...draft, id: createId(), dogId: dogKey === NO_DOG ? undefined : dogKey };
      setAllEvents((prev) => sortEventsDesc([...prev, event]));
      return event;
    },
    [dogKey],
  );

  const logNow = useCallback(
    (type: Exclude<EventType, 'sleep'>): DogEvent => addEvent({ type, timestamp: Date.now() }),
    [addEvent],
  );

  const toggleSleep = useCallback((): DogEvent | null => {
    if (!activeSleep) {
      setSleeps((prev) => ({ ...prev, [dogKey]: { startedAt: Date.now() } }));
      return null;
    }
    const saved = addEvent({
      type: 'sleep',
      timestamp: activeSleep.startedAt,
      endTimestamp: Date.now(),
    });
    setSleeps((prev) => {
      const { [dogKey]: _stopped, ...rest } = prev;
      void _stopped;
      return rest;
    });
    return saved;
  }, [activeSleep, addEvent, dogKey]);

  const cancelSleep = useCallback(() => {
    setSleeps((prev) => {
      const { [dogKey]: _cancelled, ...rest } = prev;
      void _cancelled;
      return rest;
    });
  }, [dogKey]);

  const updateEvent = useCallback((id: string, draft: EventDraft) => {
    // Hunden ändras aldrig vid redigering – dogId behålls.
    setAllEvents((prev) =>
      sortEventsDesc(prev.map((e) => (e.id === id ? { ...draft, id, dogId: e.dogId } : e))),
    );
  }, []);

  const removeEvent = useCallback((id: string) => {
    setAllEvents((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const removeEventsForDog = useCallback((dogId: string) => {
    setAllEvents((prev) => prev.filter((e) => e.dogId !== dogId));
    setSleeps((prev) => {
      const { [dogId]: _removed, ...rest } = prev;
      void _removed;
      return rest;
    });
  }, []);

  const value = useMemo<EventsContextValue>(
    () => ({
      events,
      totalEventCount: allEvents.length,
      activeSleep,
      sleepingDogIds,
      ready,
      logNow,
      toggleSleep,
      cancelSleep,
      addEvent,
      updateEvent,
      removeEvent,
      removeEventsForDog,
    }),
    [
      events,
      allEvents.length,
      activeSleep,
      sleepingDogIds,
      ready,
      logNow,
      toggleSleep,
      cancelSleep,
      addEvent,
      updateEvent,
      removeEvent,
      removeEventsForDog,
    ],
  );

  return <EventsContext.Provider value={value}>{children}</EventsContext.Provider>;
}

export function useEvents(): EventsContextValue {
  const ctx = useContext(EventsContext);
  if (!ctx) throw new Error('useEvents måste användas inom <EventsProvider>');
  return ctx;
}
