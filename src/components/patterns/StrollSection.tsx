import React from 'react';
import { StyleSheet, View } from 'react-native';
import { EVENT_META } from '../../constants/eventMeta';
import { useStyles, useTheme } from '../../context/ThemeContext';
import { spacing, type Theme } from '../../theme';
import type { StrollStats } from '../../utils/analytics';
import { formatDecimal } from '../../utils/format';
import { MS_PER_MINUTE, formatApproxClock, formatDuration } from '../../utils/time';
import { DayBars } from '../charts/DayBars';
import { HourHistogram } from '../charts/HourHistogram';
import { Chips } from './Chips';
import { SectionCard } from './SectionCard';
import { StatTile } from './StatTile';
import { SubTitle } from './SubTitle';

const durationText = (minutes: number): string =>
  minutes > 0 ? formatDuration(minutes * MS_PER_MINUTE) : '–';

/** Analys för promenader: hur ofta, hur länge och när på dagen. */
export function StrollSection({ stats }: { stats: StrollStats }) {
  const styles = useStyles(makeStyles);
  const { tint } = useTheme();
  const meta = EVENT_META.stroll;
  const hasData = stats.total > 0;
  return (
    <SectionCard title="Promenader" icon={meta.icon} color={meta.color} tint={tint(meta)}>
      <View style={styles.tiles}>
        <StatTile label="Per dag" value={hasData ? formatDecimal(stats.perDay) : '–'} />
        <StatTile label="Snittlängd" value={hasData ? durationText(stats.avgMinutes) : '–'} />
        <StatTile label="Tid per dag" value={hasData ? durationText(stats.minutesPerDay) : '–'} />
      </View>

      <SubTitle>Typiska starttider</SubTitle>
      <Chips
        color={meta.color}
        tint={tint(meta)}
        emptyText="För lite data än"
        items={stats.typicalTimes.map((t) => ({
          key: String(t.minutes),
          label: formatApproxClock(t.minutes),
          detail: `×${t.count}`,
        }))}
      />

      <SubTitle>Starttider över dygnet</SubTitle>
      <HourHistogram values={stats.hourHistogram} color={meta.color} tint={tint(meta)} />

      <SubTitle>Tid ute senaste 7 dagarna</SubTitle>
      <DayBars
        color={meta.color}
        tint={tint(meta)}
        items={stats.weeklyMinutes.map((d) => ({
          ...d,
          display: d.value > 0 ? formatDuration(d.value * MS_PER_MINUTE) : '0',
        }))}
      />
    </SectionCard>
  );
}

const makeStyles = (_theme: Theme) =>
  StyleSheet.create({
    tiles: { flexDirection: 'row', gap: spacing.sm },
  });
