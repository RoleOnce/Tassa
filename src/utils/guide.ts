import {
  GROUP_NOTES,
  GUIDE_CARDS,
  SIZE_NOTES,
  findCard,
  itemsForSize,
  type GroupKey,
  type GuideCard,
} from '../data/puppyGuide';
import { GROUP_LABELS, SIZE_INFO } from '../data/breeds';
import { STORIES, type Story } from '../data/puppyStories';
import type { DogProfile } from '../types/dog';
import {
  getCurrentCardId,
  getDogAge,
  getGuidePhase,
  isWithinGuideRange,
  type DogAge,
  type GuidePhase,
} from './dogAge';

/** Ersätter {name} i en text med hundens namn. */
export function fillName(text: string, name: string): string {
  return text.split('{name}').join(name);
}

export interface PersonalizedCard {
  card: GuideCard;
  /** "Tassa är nu 8 veckor!" */
  heading: string;
  intro: string;
  /** Berättande text om vad som händer och vad man kan förvänta sig, med rubriker. */
  story?: Story;
  development: string[];
  think: string[];
  health: string[];
  training: string[];
  sizeTitle: string;
  sizeNote: string;
  groupTitle?: string;
  groupNote?: string;
}

/** Vilken fas ett kort hör till (styr vilka storleks- och rastips som visas). */
export function phaseForCard(card: GuideCard): GuidePhase {
  if (card.id === 'before') return 'early';
  if (card.id.startsWith('m')) return 'late';
  return Number(card.id.slice(1)) < 17 ? 'early' : 'mid';
}

/** Skräddarsyr ett kort efter hundens namn, storlek och rasgrupp. Fasen följer kortet, inte hundens nuvarande ålder. */
export function personalizeCard(card: GuideCard, dog: DogProfile, age: DogAge): PersonalizedCard {
  const phase = phaseForCard(card);
  const f = (text: string) => fillName(text, dog.name);
  const story = STORIES[card.id];
  const groupNote = dog.group !== 'other' ? GROUP_NOTES[dog.group as GroupKey]?.[phase] : undefined;

  return {
    card,
    heading: card.id === 'before' ? `${dog.name} är ${age.label} gammal` : `${dog.name} är nu ${age.label}!`,
    intro: f(card.intro),
    story: story
      ? { lead: f(story.lead), sections: story.sections.map((x) => ({ heading: f(x.heading), text: f(x.text) })) }
      : undefined,
    development: itemsForSize(card.development, dog.size).map(f),
    think: itemsForSize(card.think, dog.size).map(f),
    health: itemsForSize(card.health, dog.size).map(f),
    training: itemsForSize(card.training, dog.size).map(f),
    sizeTitle: `${SIZE_INFO[dog.size].label} ras`,
    sizeNote: f(SIZE_NOTES[dog.size][phase]),
    groupTitle: groupNote ? GROUP_LABELS[dog.group] : undefined,
    groupNote: groupNote ? f(groupNote) : undefined,
  };
}

export interface GuideState {
  age: DogAge;
  phase: GuidePhase;
  currentCard: GuideCard;
  /** Alla kort, i ordning. */
  cards: GuideCard[];
  currentIndex: number;
  /** Visa valpguiden alls (hunden är yngre än två år). */
  inRange: boolean;
}

/** Aktuell ålder och kort för en hund, eller null om födelsedatumet är ogiltigt/i framtiden. */
export function getGuideState(dog: DogProfile, now: number = Date.now()): GuideState | null {
  const age = getDogAge(dog.birthDate, now);
  if (!age) return null;
  const currentCard = findCard(getCurrentCardId(age)) ?? GUIDE_CARDS[0];
  return {
    age,
    phase: getGuidePhase(age),
    currentCard,
    cards: GUIDE_CARDS,
    currentIndex: GUIDE_CARDS.indexOf(currentCard),
    inRange: isWithinGuideRange(age),
  };
}
