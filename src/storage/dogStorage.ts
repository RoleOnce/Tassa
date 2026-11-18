import AsyncStorage from '@react-native-async-storage/async-storage';
import type { BreedGroup, DogProfile, SizeGroup } from '../types/dog';
import { parseDateKey } from '../utils/dogAge';

const DOG_KEY = '@hundspar/v1/dog';

const SIZES = new Set<SizeGroup>(['small', 'medium', 'large', 'giant']);
const GROUPS = new Set<BreedGroup>([
  'herding', 'retriever', 'gundog', 'spitz', 'hound', 'terrier',
  'toy', 'flatface', 'guardian', 'sighthound', 'poodle', 'other',
]);

function isValidDog(value: unknown): value is DogProfile {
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

export async function loadDog(): Promise<DogProfile | null> {
  try {
    const raw = await AsyncStorage.getItem(DOG_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidDog(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export async function saveDog(dog: DogProfile | null): Promise<void> {
  try {
    if (dog) await AsyncStorage.setItem(DOG_KEY, JSON.stringify(dog));
    else await AsyncStorage.removeItem(DOG_KEY);
  } catch (error) {
    console.warn('Kunde inte spara hundprofilen', error);
  }
}
