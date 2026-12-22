import type { ComponentProps } from 'react';
import type { MaterialCommunityIcons } from '@expo/vector-icons';
import type { EventType } from '../types';

export type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

export interface EventMeta {
  label: string;
  icon: IconName;
  /** Huvudfärg (ikon, staplar, markerade knappar). */
  color: string;
  /** Svag bakgrundston av huvudfärgen. */
  tint: string;
}

export const EVENT_TYPES: EventType[] = ['walk', 'poop', 'meal', 'stroll', 'sleep'];

export const EVENT_META: Record<EventType, EventMeta> = {
  walk: { label: 'Rastning', icon: 'walk', color: '#3FA37A', tint: '#E6F4EE' },
  poop: { label: 'Bajsat', icon: 'emoticon-poop', color: '#A8744A', tint: '#F4EBE3' },
  meal: { label: 'Mat', icon: 'bone', color: '#E8922F', tint: '#FCEFDF' },
  stroll: { label: 'Promenad', icon: 'map-marker-path', color: '#2B8FA8', tint: '#E1F1F5' },
  sleep: { label: 'Sovit', icon: 'sleep', color: '#6671D9', tint: '#E9EBFB' },
};
