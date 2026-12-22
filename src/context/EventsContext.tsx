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
import type { ActiveSleep, DogEvent, EventDraft, EventType, TimerType } from '../types';
import {
  loadActiveSleeps,
  loadActiveStrolls,
  loadEvents,
  saveActiveSleeps,
  saveActiveStrolls,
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
  /** Pågående promenad för den valda hunden. */
  activeStroll: ActiveSleep | null;
  /** id för hundar som sover just nu. */
  sleepingDogIds: string[];
  /** id för hundar som är ute på promenad just nu. */
  strollingDogIds: string[];
  /** false tills sparad data har lästs in. */
  ready: boolean;
  /** Registrerar en punkthändelse (rastning/bajs/mat) med aktuell tid för den valda hunden. */
  logNow: (type: Exclude<EventType, TimerType>) => DogEvent;
  /** Startar timern (sömn eller promenad), eller stoppar den och returnerar den sparade händelsen. */
  toggleTimer: (type: TimerType) => DogEvent | null;
  /** Kastar en pågående timer utan att spara. */
  cancelTimer: (type: TimerType) => void;
  addEvent: (draft: EventDraft) => DogEvent;
  updateEvent: (id: string, draft: EventDraft) => void;
  removeEvent: (id: string) => void;
  /** Tar bort alla händelser och en ev. sovtimer för en hund (när hundprofilen tas bort). */
  removeEventsForDog: (dogId: string) => void;
}

function withoutKey(record: Record<string, ActiveSleep>, key: string): Record<string, ActiveSleep> {
  const { [key]: _removed, ...rest } = record;
  void _removed;
  return rest;
}

const EventsContext = createContext<EventsContextValue | null>(null);

export function EventsProvider({ children }: { children: ReactNode }) {
  const { dogs, selectedDog, ready: dogsReady } = useDog();
  const dogKey = selectedDog?.id ?? NO_DOG;

  const [allEvents, setAllEvents] = useState<DogEvent[]>([]);
  const [sleeps, setSleeps] = useState<Record<string, ActiveSleep>>({});
  const [strolls, setStrolls] = useState<Record<string, ActiveSleep>>({});
  const [ready, setReady] = useState(false);
  // Om inläsningen misslyckas sparar vi aldrig något, så att redan sparade data inte skrivs över.
  const canSave = useRef(false);

  // Läs in sparad data vid start.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [storedEvents, storedSleeps, storedStrolls] = await Promise.all([
          loadEvents(),
          loadActiveSleeps(),
          loadActiveStrolls(),
        ]);
        if (cancelled) return;
        setAllEvents(sortEventsDesc(storedEvents));
        setSleeps(storedSleeps);
        setStrolls(storedStrolls);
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

  useEffect(() => {
    if (ready && canSave.current) void saveActiveStrolls(strolls);
  }, [strolls, ready]);

  const events = useMemo(() => eventsForDog(allEvents, dogKey), [allEvents, dogKey]);
  const activeSleep = sleeps[dogKey] ?? null;
  const activeStroll = strolls[dogKey] ?? null;
  const sleepingDogIds = useMemo(() => Object.keys(sleeps).filter((k) => k !== NO_DOG), [sleeps]);
  const strollingDogIds = useMemo(() => Object.keys(strolls).filter((k) => k !== NO_DOG), [strolls]);

  const addEvent = useCallback(
    (draft: EventDraft): DogEvent => {
      const event: DogEvent = { ...draft, id: createId(), dogId: dogKey === NO_DOG ? undefined : dogKey };
      setAllEvents((prev) => sortEventsDesc([...prev, event]));
      return event;
    },
    [dogKey],
  );

  const logNow = useCallback(
    (type: Exclude<EventType, TimerType>): DogEvent => addEvent({ type, timestamp: Date.now() }),
    [addEvent],
  );

  const toggleTimer = useCallback(
    (type: TimerType): DogEvent | null => {
      const active = type === 'sleep' ? activeSleep : activeStroll;
      const setTimers = type === 'sleep' ? setSleeps : setStrolls;
      if (!active) {
        setTimers((prev) => ({ ...prev, [dogKey]: { startedAt: Date.now() } }));
        return null;
      }
      const saved = addEvent({ type, timestamp: active.startedAt, endTimestamp: Date.now() });
      setTimers((prev) => withoutKey(prev, dogKey));
      return saved;
    },
    [activeSleep, activeStroll, addEvent, dogKey],
  );

  const cancelTimer = useCallback(
    (type: TimerType) => {
      const setTimers = type === 'sleep' ? setSleeps : setStrolls;
      setTimers((prev) => withoutKey(prev, dogKey));
    },
    [dogKey],
  );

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
    setSleeps((prev) => withoutKey(prev, dogId));
    setStrolls((prev) => withoutKey(prev, dogId));
  }, []);

  const value = useMemo<EventsContextValue>(
    () => ({
      events,
      totalEventCount: allEvents.length,
      activeSleep,
      activeStroll,
      sleepingDogIds,
      strollingDogIds,
      ready,
      logNow,
      toggleTimer,
      cancelTimer,
      addEvent,
      updateEvent,
      removeEvent,
      removeEventsForDog,
    }),
    [
      events,
      allEvents.length,
      activeSleep,
      activeStroll,
      sleepingDogIds,
      strollingDogIds,
      ready,
      logNow,
      toggleTimer,
      cancelTimer,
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
