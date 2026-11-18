import type { BreedGroup, SizeGroup } from '../types/dog';

export interface Breed {
  id: string;
  name: string;
  size: SizeGroup;
  group: BreedGroup;
}

export interface SizeInfo {
  label: string;
  /** Ungefärlig vuxenvikt. */
  weight: string;
  /** Ungefärlig ålder då hunden är fullvuxen. */
  fullGrown: string;
}

/** Storleksgrupper. Åldrarna är ungefärliga och varierar mellan individer (källa: AKC, Royal Canin). */
export const SIZE_INFO: Record<SizeGroup, SizeInfo> = {
  small: { label: 'Liten', weight: 'under ca 10 kg', fullGrown: 'ca 6–10 månader' },
  medium: { label: 'Medelstor', weight: 'ca 10–25 kg', fullGrown: 'ca 12 månader' },
  large: { label: 'Stor', weight: 'ca 25–45 kg', fullGrown: 'ca 15–18 månader (ibland upp till 24)' },
  giant: { label: 'Jättestor', weight: 'över ca 45 kg', fullGrown: 'ca 18–24 månader' },
};

export const SIZE_ORDER: SizeGroup[] = ['small', 'medium', 'large', 'giant'];

export const GROUP_LABELS: Record<BreedGroup, string> = {
  herding: 'Vallhund',
  retriever: 'Retriever',
  gundog: 'Stående- och fågelhund',
  spitz: 'Spets och nordisk ras',
  hound: 'Drivande hund',
  terrier: 'Terrier',
  toy: 'Sällskaps- och dvärgras',
  flatface: 'Kortnosad ras',
  guardian: 'Vakt- och brukshund',
  sighthound: 'Vinthund',
  poodle: 'Pudel',
  other: 'Annan typ',
};

export const GROUP_ORDER: BreedGroup[] = [
  'herding',
  'retriever',
  'gundog',
  'spitz',
  'hound',
  'terrier',
  'toy',
  'flatface',
  'guardian',
  'sighthound',
  'poodle',
  'other',
];

const b = (id: string, name: string, size: SizeGroup, group: BreedGroup): Breed => ({ id, name, size, group });

/**
 * Vanliga raser i Sverige. Storlek och grupp är en förenkling för att kunna ge rimliga råd –
 * individer inom en ras varierar. Lägg gärna till fler raser här.
 */
export const BREEDS: Breed[] = [
  // Vallhundar
  b('border-collie', 'Border collie', 'medium', 'herding'),
  b('australian-shepherd', 'Australian shepherd', 'medium', 'herding'),
  b('shetland-sheepdog', 'Shetland sheepdog', 'small', 'herding'),
  b('tysk-schafer', 'Schäfer', 'large', 'herding'),
  b('belgisk-vallhund', 'Belgisk vallhund (malinois m.fl.)', 'large', 'herding'),
  b('welsh-corgi-pembroke', 'Welsh corgi pembroke', 'medium', 'herding'),
  b('svensk-vallhund', 'Svensk vallhund', 'medium', 'herding'),
  b('collie', 'Collie', 'large', 'herding'),
  b('bearded-collie', 'Bearded collie', 'medium', 'herding'),
  b('gammal-engelsk-fararhund', 'Bobtail (gammal engelsk fårhund)', 'large', 'herding'),

  // Retrievers
  b('golden-retriever', 'Golden retriever', 'large', 'retriever'),
  b('labrador-retriever', 'Labrador retriever', 'large', 'retriever'),
  b('flatcoated-retriever', 'Flatcoated retriever', 'large', 'retriever'),
  b('toller', 'Nova scotia duck tolling retriever', 'medium', 'retriever'),

  // Stående- och fågelhundar
  b('engelsk-springerspaniel', 'Engelsk springerspaniel', 'medium', 'gundog'),
  b('cocker-spaniel', 'Cocker spaniel', 'medium', 'gundog'),
  b('engelsk-setter', 'Engelsk setter', 'large', 'gundog'),
  b('irlandsk-setter', 'Irländsk setter', 'large', 'gundog'),
  b('tysk-vorsthund', 'Tysk vorsthund', 'large', 'gundog'),
  b('weimaraner', 'Weimaraner', 'large', 'gundog'),
  b('ungersk-vizsla', 'Ungersk vizsla', 'large', 'gundog'),
  b('pointer', 'Pointer', 'large', 'gundog'),

  // Spetsar och nordiska raser
  b('siberian-husky', 'Siberian husky', 'medium', 'spitz'),
  b('alaskan-malamute', 'Alaskan malamute', 'large', 'spitz'),
  b('samojed', 'Samojed', 'large', 'spitz'),
  b('finsk-lapphund', 'Finsk lapphund', 'medium', 'spitz'),
  b('svensk-lapphund', 'Svensk lapphund', 'medium', 'spitz'),
  b('jamthund', 'Jämthund', 'large', 'spitz'),
  b('norsk-alghund', 'Norsk älghund grå', 'medium', 'spitz'),
  b('finsk-spets', 'Finsk spets', 'medium', 'spitz'),
  b('vastgotaspets', 'Västgötaspets', 'medium', 'spitz'),
  b('akita', 'Akita', 'large', 'spitz'),
  b('shiba-inu', 'Shiba inu', 'small', 'spitz'),

  // Drivande hundar
  b('drever', 'Drever', 'medium', 'hound'),
  b('hamiltonstovare', 'Hamiltonstövare', 'large', 'hound'),
  b('schillerstovare', 'Schillerstövare', 'medium', 'hound'),
  b('smalandsstovare', 'Smålandsstövare', 'medium', 'hound'),
  b('beagle', 'Beagle', 'medium', 'hound'),
  b('tax', 'Tax', 'small', 'hound'),
  b('basset-hound', 'Basset hound', 'large', 'hound'),
  b('rhodesian-ridgeback', 'Rhodesian ridgeback', 'large', 'hound'),

  // Terriers
  b('jack-russell-terrier', 'Jack russell terrier', 'small', 'terrier'),
  b('west-highland-white-terrier', 'West highland white terrier', 'small', 'terrier'),
  b('cairn-terrier', 'Cairn terrier', 'small', 'terrier'),
  b('border-terrier', 'Border terrier', 'small', 'terrier'),
  b('yorkshire-terrier', 'Yorkshire terrier', 'small', 'terrier'),
  b('staffordshire-bullterrier', 'Staffordshire bullterrier', 'medium', 'terrier'),
  b('airedaleterrier', 'Airedaleterrier', 'large', 'terrier'),
  b('mellanschnauzer', 'Mellanschnauzer', 'medium', 'terrier'),

  // Sällskaps- och dvärgraser
  b('chihuahua', 'Chihuahua', 'small', 'toy'),
  b('papillon', 'Papillon', 'small', 'toy'),
  b('dvargspets', 'Dvärgspets (pomeranian)', 'small', 'toy'),
  b('malteser', 'Malteser', 'small', 'toy'),
  b('bichon-frise', 'Bichon frisé', 'small', 'toy'),
  b('bichon-havanais', 'Bichon havanais', 'small', 'toy'),
  b('coton-de-tulear', 'Coton de tuléar', 'small', 'toy'),
  b('cavalier-king-charles-spaniel', 'Cavalier king charles spaniel', 'small', 'toy'),

  // Kortnosade raser
  b('fransk-bulldogg', 'Fransk bulldogg', 'small', 'flatface'),
  b('engelsk-bulldogg', 'Engelsk bulldogg', 'medium', 'flatface'),
  b('mops', 'Mops', 'small', 'flatface'),
  b('boxer', 'Boxer', 'large', 'flatface'),
  b('shih-tzu', 'Shih tzu', 'small', 'flatface'),
  b('pekingese', 'Pekingese', 'small', 'flatface'),
  b('boston-terrier', 'Boston terrier', 'small', 'flatface'),

  // Vakt- och brukshundar
  b('rottweiler', 'Rottweiler', 'large', 'guardian'),
  b('dobermann', 'Dobermann', 'large', 'guardian'),
  b('berner-sennenhund', 'Berner sennenhund', 'large', 'guardian'),
  b('stor-schweizer-sennenhund', 'Stor schweizer sennenhund', 'large', 'guardian'),
  b('bernhardshund', 'Bernhardshund', 'giant', 'guardian'),
  b('newfoundlandshund', 'Newfoundlandshund', 'giant', 'guardian'),
  b('grand-danois', 'Grand danois', 'giant', 'guardian'),
  b('leonberger', 'Leonberger', 'giant', 'guardian'),
  b('dogue-de-bordeaux', 'Dogue de Bordeaux', 'giant', 'guardian'),
  b('cane-corso', 'Cane corso', 'large', 'guardian'),
  b('pyreneerhund', 'Pyrenéerhund', 'giant', 'guardian'),
  b('riesenschnauzer', 'Riesenschnauzer', 'large', 'guardian'),

  // Vinthundar
  b('whippet', 'Whippet', 'medium', 'sighthound'),
  b('greyhound', 'Greyhound', 'large', 'sighthound'),
  b('italiensk-vinthund', 'Italiensk vinthund', 'small', 'sighthound'),
  b('irlandsk-varghund', 'Irländsk varghund', 'giant', 'sighthound'),
  b('borzoi', 'Borzoi', 'large', 'sighthound'),

  // Pudlar
  b('dvarpudel', 'Dvärgpudel', 'small', 'poodle'),
  b('toypudel', 'Toypudel', 'small', 'poodle'),
  b('mellanpudel', 'Mellanpudel', 'medium', 'poodle'),
  b('storpudel', 'Storpudel', 'large', 'poodle'),
].sort((x, y) => x.name.localeCompare(y.name, 'sv'));

export function findBreed(id: string): Breed | undefined {
  return BREEDS.find((breed) => breed.id === id);
}

const normalize = (s: string): string =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

/** Sökning som ignorerar versaler och accenter (å/ä/ö/é behandlas som a/a/o/e). */
export function searchBreeds(query: string): Breed[] {
  const q = normalize(query.trim());
  if (!q) return BREEDS;
  return BREEDS.filter((breed) => normalize(breed.name).includes(q));
}
