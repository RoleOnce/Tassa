import React from 'react';
import { StyleSheet, View } from 'react-native';
import { EVENT_META } from '../../constants/eventMeta';
import { DayBars } from '../charts/DayBars';
import { HourHistogram } from '../charts/HourHistogram';
import { spacing, type Theme } from '../../theme';
import type { CategoryStats, PointCategory } from '../../utils/analytics';
import { formatDecimal } from '../../utils/format';
import { formatApproxClock } from '../../utils/time';
import { Chips } from './Chips';
import { SectionCard } from './SectionCard';
import { StatTile } from './StatTile';
import { SubTitle } from './SubTitle';
import { useStyles, useTheme } from '../../context/ThemeContext';

interface Props {
  type: PointCategory;
  stats: CategoryStats;
}

/** Analys för mat, rastning eller bajs. */
export function CategorySection({ type, stats }: Props) {
  const styles = useStyles(makeStyles);
  const { tint } = useTheme();
  const meta = EVENT_META[type];
  return (
    <SectionCard title={meta.label} icon={meta.icon} color={meta.color} tint={tint(meta)}>
      <View style={styles.tiles}>
        <StatTile label="Snitt per dag" value={formatDecimal(stats.perDay)} />
        <StatTile label="Totalt antal" value={String(stats.total)} />
      </View>

      <SubTitle>Typiska tider</SubTitle>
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

      <SubTitle>Fördelning över dygnet</SubTitle>
      <HourHistogram values={stats.hourHistogram} color={meta.color} tint={tint(meta)} />

      <SubTitle>Senaste 7 dagarna</SubTitle>
      <DayBars
        color={meta.color}
        tint={tint(meta)}
        items={stats.weekly.map((d) => ({ ...d, display: String(d.value) }))}
      />
    </SectionCard>
  );
}

const makeStyles = (_theme: Theme) =>
  StyleSheet.create({
  tiles: { flexDirection: 'row', gap: spacing.md },
});
