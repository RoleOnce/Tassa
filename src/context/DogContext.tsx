import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { loadDog, saveDog } from '../storage/dogStorage';
import type { DogProfile } from '../types/dog';

interface DogContextValue {
  dog: DogProfile | null;
  /** false tills sparad profil har lästs in. */
  ready: boolean;
  setDog: (dog: DogProfile) => void;
  /** Tar bort hundprofilen. Registrerade händelser (mat, rastning ...) påverkas inte. */
  removeDog: () => void;
}

const DogContext = createContext<DogContextValue | null>(null);

export function DogProvider({ children }: { children: ReactNode }) {
  const [dog, setDogState] = useState<DogProfile | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const stored = await loadDog();
      if (cancelled) return;
      setDogState(stored);
      setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Spara vid ändring, men aldrig innan inläsningen är klar.
  useEffect(() => {
    if (ready) void saveDog(dog);
  }, [dog, ready]);

  const setDog = useCallback((next: DogProfile) => setDogState(next), []);
  const removeDog = useCallback(() => setDogState(null), []);

  const value = useMemo<DogContextValue>(
    () => ({ dog, ready, setDog, removeDog }),
    [dog, ready, setDog, removeDog],
  );

  return <DogContext.Provider value={value}>{children}</DogContext.Provider>;
}

export function useDog(): DogContextValue {
  const ctx = useContext(DogContext);
  if (!ctx) throw new Error('useDog måste användas inom <DogProvider>');
  return ctx;
}
