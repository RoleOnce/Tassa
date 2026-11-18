import AsyncStorage from '@react-native-async-storage/async-storage';
import type { BreedGroup, DogProfile, SizeGroup } from '../types/dog';
import { parseDateKey } from '../utils/dogAge';
import { createId } from '../utils/id';

/** Gammal nyckel: en enda hund (version före stöd för flera hundar). Lämnas orörd som säkerhetskopia. */
const LEGACY_DOG_KEY = '@hundspar/v1/dog';
const DOGS_KEY = '@hundspar/v2/dogs';
const SELECTED_DOG_KEY = '@hundspar/v2/selectedDogId';
const ONBOARDED_KEY = '@hundspar/v2/onboarded';

const SIZES = new Set<SizeGroup>(['small', 'medium', 'large', 'giant']);
const GROUPS = new Set<BreedGroup>([
  'herding', 'retriever', 'gundog', 'spitz', 'hound', 'terrier',
  'toy', 'flatface', 'guardian', 'sighthound', 'poodle', 'other',
]);

/** Kontrollerar alla fält som appen räknar på. id och accent läggs till separat vid migrering. */
function hasValidProfileFields(value: unknown): value is Omit<DogProfile, 'id' | 'accent'> & Partial<DogProfile> {
  if (typeof value !== 'object' || value === null) return false;
  const d = value as Partial<DogProfile>;
  return (
    typeof d.name === 'string' &&
    d.name.length > 0 &&
    typeof d.birthDate === 'string' &&
    parseDateKey(d.birthDate) !== null &&
    typeof d.breedId === 'string' &&
    typeof d.size === 'string' &&
    SIZES.has(d.size) &&
    typeof d.group === 'string' &&
    GROUPS.has(d.group)
  );
}

/** Gör en lagrad hund fullständig (id och färg) och släpper ogiltiga. */
export function normalizeDogs(value: unknown): DogProfile[] {
  if (!Array.isArray(value)) return [];
  const result: DogProfile[] = [];
  value.forEach((item, index) => {
    if (!hasValidProfileFields(item)) return;
    const id = typeof item.id === 'string' && item.id.length > 0 ? item.id : createId();
    const accent = typeof item.accent === 'number' && Number.isFinite(item.accent) ? item.accent : index;
    result.push({ ...item, id, accent });
  });
  return result;
}

export interface LoadedDogs {
  dogs: DogProfile[];
  selectedDogId: string | null;
  onboarded: boolean;
}

/**
 * Läser hundarna. Kastar om själva läsningen från lagringen misslyckas – då får appen INTE
 * börja spara en tom lista över riktiga data. Korrupt innehåll tolkas däremot som tomt.
 */
export async function loadDogs(): Promise<LoadedDogs> {
  const [rawDogs, rawSelected, rawOnboarded] = await Promise.all([
    AsyncStorage.getItem(DOGS_KEY),
    AsyncStorage.getItem(SELECTED_DOG_KEY),
    AsyncStorage.getItem(ONBOARDED_KEY),
  ]);

  let dogs: DogProfile[] = [];
  try {
    if (rawDogs) {
      dogs = normalizeDogs(JSON.parse(rawDogs));
    } else {
      // Första starten med den här versionen: hämta ev. enda hunden från förra versionen.
      const rawLegacy = await AsyncStorage.getItem(LEGACY_DOG_KEY);
      if (rawLegacy) dogs = normalizeDogs([JSON.parse(rawLegacy)]);
    }
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error; // läsfel → kasta vidare
    dogs = []; // trasig JSON
  }

  return {
    dogs,
    selectedDogId: rawSelected && dogs.some((d) => d.id === rawSelected) ? rawSelected : null,
    onboarded: rawOnboarded === 'true',
  };
}

export async function saveDogs(dogs: DogProfile[]): Promise<void> {
  try {
    await AsyncStorage.setItem(DOGS_KEY, JSON.stringify(dogs));
  } catch (error) {
    console.warn('Kunde inte spara hundprofilerna', error);
  }
}

export async function saveSelectedDogId(id: string | null): Promise<void> {
  try {
    if (id) await AsyncStorage.setItem(SELECTED_DOG_KEY, id);
    else await AsyncStorage.removeItem(SELECTED_DOG_KEY);
  } catch (error) {
    console.warn('Kunde inte spara vald hund', error);
  }
}

export async function saveOnboarded(done: boolean): Promise<void> {
  try {
    await AsyncStorage.setItem(ONBOARDED_KEY, done ? 'true' : 'false');
  } catch (error) {
    console.warn('Kunde inte spara onboarding-status', error);
  }
}
