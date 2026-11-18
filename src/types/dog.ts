export type SizeGroup = 'small' | 'medium' | 'large' | 'giant';

/** Rasgrupp som styr rasspecifika tips. 'other' = inga rasspecifika tips. */
export type BreedGroup =
  | 'herding'
  | 'retriever'
  | 'gundog'
  | 'spitz'
  | 'hound'
  | 'terrier'
  | 'toy'
  | 'flatface'
  | 'guardian'
  | 'sighthound'
  | 'poodle'
  | 'other';

export type Sex = 'female' | 'male';

/** Särskilda rasval som inte finns i listan. */
export const BREED_MIXED = 'mixed';
export const BREED_OTHER = 'other';

export interface DogProfile {
  name: string;
  /** Bilden som data-URI (liten, JPEG). */
  photoUri?: string;
  /** Födelsedatum som lokalt datum, "ÅÅÅÅ-MM-DD". */
  birthDate: string;
  /** id ur raslistan, eller 'mixed' / 'other'. */
  breedId: string;
  /** Fritext när rasen är blandras eller annan ras. */
  breedName?: string;
  size: SizeGroup;
  group: BreedGroup;
  color?: string;
  sex?: Sex;
  neutered?: boolean;
  weightKg?: number;
  /** Hemkomstdatum, "ÅÅÅÅ-MM-DD". */
  homeDate?: string;
  chipNumber?: string;
  breeder?: string;
  vet?: string;
  insurance?: string;
  notes?: string;
}
