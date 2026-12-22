import React from 'react';
import { StyleSheet, View } from 'react-native';
import { DayBars } from '../charts/DayBars';
import { HourHistogram } from '../charts/HourHistogram';
import { spacing, type Theme } from '../../theme';
import type { HourWindow, SleepStats } from '../../utils/analytics';
import { formatDecimal } from '../../utils/format';
import { MS_PER_MINUTE, formatDuration, pad2 } from '../../utils/time';
import { Chips } from './Chips';
import { SectionCard } from './SectionCard';
import { StatTile } from './StatTile';
import { SubTitle } from './SubTitle';
import { useStyles, useTheme } from '../../context/ThemeContext';

const hoursText = (minutes: number): string => `${formatDecimal(minutes / 60)} h`;

/** Analys för sömn: total sömn per dygn, tupplurar och vanliga tidsfönster. */
const windowText = (w: HourWindow): string => `${pad2(w.startHour)}:00–${pad2(w.endHour)}:00`;

export function SleepSection({ stats }: { stats: SleepStats }) {
  const styles = useStyles(makeStyles);
  const { tint, eventMeta } = useTheme();
  const meta = eventMeta.sleep;
  return (
    <SectionCard title="Sömn" icon={meta.icon} color={meta.color} tint={tint(meta)}>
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
        tint={tint(meta)}
        emptyText="Inget tydligt mönster än"
        items={stats.napWindows.map((w) => ({ key: `${w.startHour}-${w.endHour}`, label: windowText(w) }))}
      />

      <SubTitle>Tupplurar över dygnet</SubTitle>
      <HourHistogram values={stats.napCoverage} color={meta.color} tint={tint(meta)} />

      <SubTitle>Sömn senaste 7 dagarna</SubTitle>
      <DayBars
        color={meta.color}
        tint={tint(meta)}
        items={stats.weekly.map((d) => ({ ...d, display: hoursText(d.value) }))}
      />
    </SectionCard>
  );
}

const makeStyles = (_theme: Theme) =>
  StyleSheet.create({
  tiles: { flexDirection: 'row', gap: spacing.sm },
});
