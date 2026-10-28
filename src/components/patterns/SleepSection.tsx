import React from 'react';
import { StyleSheet, View } from 'react-native';
import { EVENT_META } from '../../constants/eventMeta';
import { DayBars } from '../charts/DayBars';
import { HourHistogram } from '../charts/HourHistogram';
import { spacing } from '../../theme';
import type { SleepStats } from '../../utils/analytics';
import { formatDecimal } from '../../utils/format';
import { windowText } from '../../utils/insights';
import { MS_PER_MINUTE, formatDuration } from '../../utils/time';
import { Chips } from './Chips';
import { SectionCard } from './SectionCard';
import { StatTile } from './StatTile';
import { SubTitle } from './SubTitle';

const hoursText = (minutes: number): string => `${formatDecimal(minutes / 60)} h`;

/** Analys för sömn: total sömn per dygn, tupplurar och vanliga tidsfönster. */
export function SleepSection({ stats }: { stats: SleepStats }) {
  const meta = EVENT_META.sleep;
  return (
    <SectionCard title="Sömn" icon={meta.icon} color={meta.color} tint={meta.tint}>
      <View style={styles.tiles}>
        <StatTile
          label="Sömn per dygn"
          value={stats.daysWithData > 0 ? formatDuration(stats.avgTotalMinutes * MS_PER_MINUTE) : '–'}
        />
        <StatTile label="Tupplurar/dag" value={stats.daysWithData > 0 ? formatDecimal(stats.napsPerDay) : '–'} />
        <StatTile
          label="Snitt tupplur"
          value={stats.avgNapMinutes > 0 ? formatDuration(stats.avgNapMinutes * MS_PER_MINUTE) : '–'}
        />
      </View>

      <SubTitle>Vanliga tupplurstider</SubTitle>
      <Chips
        color={meta.color}
        tint={meta.tint}
        emptyText="Inget tydligt mönster än"
        items={stats.napWindows.map((w) => ({ key: `${w.startHour}-${w.endHour}`, label: windowText(w) }))}
      />

      <SubTitle>Tupplurar över dygnet</SubTitle>
      <HourHistogram values={stats.napCoverage} color={meta.color} tint={meta.tint} />

      <SubTitle>Sömn senaste 7 dagarna</SubTitle>
      <DayBars
        color={meta.color}
        tint={meta.tint}
        items={stats.weekly.map((d) => ({ ...d, display: hoursText(d.value) }))}
      />
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  tiles: { flexDirection: 'row', gap: spacing.sm },
});
