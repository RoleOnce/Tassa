import type { EventType } from '../types';
import type { HourWindow, PatternAnalysis, TimeCluster } from './analytics';
import { formatDecimal, joinList, timesWord } from './format';
import { MS_PER_MINUTE, formatApproxClock, formatDuration, pad2 } from './time';

export interface Insight {
  id: string;
  type: EventType;
  text: string;
}

const clockList = (times: TimeCluster[]): string =>
  joinList(times.map((t) => formatApproxClock(t.minutes)));

const windowText = (w: HourWindow): string => `${pad2(w.startHour)}:00–${pad2(w.endHour)}:00`;

/** Omvandlar analysen till korta, läsbara meningar. */
export function buildInsights(analysis: PatternAnalysis): Insight[] {
  const { meal, walk, poop } = analysis.categories;
  const { sleep } = analysis;
  const insights: Insight[] = [];

  if (meal.total > 0) {
    insights.push({
      id: 'meal-frequency',
      type: 'meal',
      text: `Äter i genomsnitt ${formatDecimal(meal.perDay)} ${timesWord(meal.perDay)} per dag`,
    });
    if (meal.typicalTimes.length > 0) {
      insights.push({
        id: 'meal-times',
        type: 'meal',
        text: `Äter oftast runt ${clockList(meal.typicalTimes)}`,
      });
    }
  }

  if (walk.total > 0) {
    insights.push({
      id: 'walk-frequency',
      type: 'walk',
      text: `Rastas i genomsnitt ${formatDecimal(walk.perDay)} ${timesWord(walk.perDay)} per dag`,
    });
    if (walk.typicalTimes.length > 0) {
      insights.push({
        id: 'walk-times',
        type: 'walk',
        text: `Rastas oftast runt ${clockList(walk.typicalTimes)}`,
      });
    }
  }

  if (poop.total > 0) {
    insights.push({
      id: 'poop-frequency',
      type: 'poop',
      text: `Bajsar i genomsnitt ${formatDecimal(poop.perDay)} ${timesWord(poop.perDay)} per dag`,
    });
    if (poop.typicalTimes.length > 0) {
      insights.push({
        id: 'poop-times',
        type: 'poop',
        text: `Bajsar oftast runt ${clockList(poop.typicalTimes)}`,
      });
    }
  }

  const stroll = analysis.stroll;
  if (stroll.total > 0) {
    insights.push({
      id: 'stroll-length',
      type: 'stroll',
      text: `Går ${formatDecimal(stroll.perDay)} ${timesWord(stroll.perDay)} per dag på promenad, i snitt ${formatDuration(stroll.avgMinutes * MS_PER_MINUTE)} åt gången`,
    });
  }

  if (sleep.daysWithData > 0) {
    insights.push({
      id: 'sleep-total',
      type: 'sleep',
      text: `Sover i snitt ${formatDuration(sleep.avgTotalMinutes * MS_PER_MINUTE)} per dygn`,
    });
    if (sleep.napWindows.length > 0) {
      insights.push({
        id: 'sleep-windows',
        type: 'sleep',
        text: `Sover oftast mellan ${joinList(sleep.napWindows.map(windowText))}`,
      });
    }
  }

  return insights;
}

export { windowText };
