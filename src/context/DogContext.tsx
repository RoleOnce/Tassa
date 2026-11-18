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
import { loadDogs, saveDogs, saveOnboarded, saveSelectedDogId } from '../storage/dogStorage';
import type { DogDraft, DogProfile } from '../types/dog';
import { createDogProfile } from '../utils/dogs';
import { createId } from '../utils/id';

interface DogContextValue {
  dogs: DogProfile[];
  /** Hunden som visas i Hem, Historik, Mönster och Hund. null om ingen hund är tillagd. */
  selectedDog: DogProfile | null;
  /** false tills sparade hundar har lästs in. */
  ready: boolean;
  /** true när introduktionen är klar eller hoppats över. */
  onboarded: boolean;
  selectDog: (id: string) => void;
  /** Lägger till en hund och väljer den. */
  addDog: (draft: DogDraft) => DogProfile;
  updateDog: (id: string, draft: DogDraft) => void;
  /** Tar bort hunden. Hundens händelser tas bort separat (EventsContext.removeEventsForDog). */
  removeDog: (id: string) => void;
  completeOnboarding: () => void;
}

const DogContext = createContext<DogContextValue | null>(null);

export function DogProvider({ children }: { children: ReactNode }) {
  const [dogs, setDogs] = useState<DogProfile[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [onboarded, setOnboarded] = useState(false);
  const [ready, setReady] = useState(false);
  // Om inläsningen misslyckas sparar vi aldrig något, så att redan sparade data inte skrivs över.
  const canSave = useRef(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const loaded = await loadDogs();
        if (cancelled) return;
        setDogs(loaded.dogs);
        setSelectedId(loaded.selectedDogId);
        setOnboarded(loaded.onboarded);
        canSave.current = true;
      } catch (error) {
        console.warn('Kunde inte läsa hundprofilerna – sparar inte över dem', error);
      }
      if (!cancelled) setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Spara vid ändring, men aldrig innan inläsningen är klar.
  useEffect(() => {
    if (ready && canSave.current) void saveDogs(dogs);
  }, [dogs, ready]);
  useEffect(() => {
    if (ready && canSave.current) void saveSelectedDogId(selectedId);
  }, [selectedId, ready]);
  useEffect(() => {
    if (ready && canSave.current) void saveOnboarded(onboarded);
  }, [onboarded, ready]);

  const selectedDog = useMemo(
    () => dogs.find((d) => d.id === selectedId) ?? dogs[0] ?? null,
    [dogs, selectedId],
  );

  const selectDog = useCallback((id: string) => setSelectedId(id), []);

  const addDog = useCallback(
    (draft: DogDraft): DogProfile => {
      const dog = createDogProfile(draft, dogs, createId());
      setDogs((prev) => [...prev, dog]);
      setSelectedId(dog.id);
      setOnboarded(true);
      return dog;
    },
    [dogs],
  );

  const updateDog = useCallback((id: string, draft: DogDraft) => {
    setDogs((prev) => prev.map((d) => (d.id === id ? { ...draft, id: d.id, accent: d.accent } : d)));
  }, []);

  const removeDog = useCallback((id: string) => {
    setDogs((prev) => prev.filter((d) => d.id !== id));
    setSelectedId((prev) => (prev === id ? null : prev));
  }, []);

  const completeOnboarding = useCallback(() => setOnboarded(true), []);

  const value = useMemo<DogContextValue>(
    () => ({ dogs, selectedDog, ready, onboarded, selectDog, addDog, updateDog, removeDog, completeOnboarding }),
    [dogs, selectedDog, ready, onboarded, selectDog, addDog, updateDog, removeDog, completeOnboarding],
  );

  return <DogContext.Provider value={value}>{children}</DogContext.Provider>;
}

export function useDog(): DogContextValue {
  const ctx = useContext(DogContext);
  if (!ctx) throw new Error('useDog måste användas inom <DogProvider>');
  return ctx;
}
