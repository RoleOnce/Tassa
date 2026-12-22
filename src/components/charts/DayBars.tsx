import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useStyles } from '../../context/ThemeContext';
import type { Theme } from '../../theme';

export interface DayBarItem {
  key: string;
  label: string;
  value: number;
  /** Text ovanför stapeln, t.ex. "3" eller "7,5 h". */
  display: string;
}

interface Props {
  items: DayBarItem[];
  color: string;
  tint: string;
}

const BAR_AREA_HEIGHT = 72;

/** Stapeldiagram med en stapel per dag. Sista stapeln (idag) markeras. */
export function DayBars({ items, color, tint }: Props) {
  const styles = useStyles(makeStyles);
  const max = Math.max(...items.map((i) => i.value), 0);
  return (
    <View style={styles.container}>
      {items.map((item, index) => {
        const ratio = max > 0 ? item.value / max : 0;
        const heightPct = item.value > 0 ? Math.max(ratio * 100, 6) : 0;
        const isToday = index === items.length - 1;
        return (
          <View key={item.key} style={styles.column}>
            <Text style={styles.value}>{item.value > 0 ? item.display : '–'}</Text>
            <View style={[styles.track, { backgroundColor: tint }]}>
              <View style={{ height: `${heightPct}%`, backgroundColor: color, opacity: isToday ? 0.55 : 1 }} />
            </View>
            <Text style={[styles.label, isToday && styles.labelToday]}>{item.label}</Text>
          </View>
        );
      })}
    </View>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  container: { flexDirection: 'row', gap: 6 },
  column: { flex: 1, alignItems: 'stretch' },
  value: { fontSize: 11, fontWeight: '600', color: colors.text, textAlign: 'center', marginBottom: 4 },
  track: { height: BAR_AREA_HEIGHT, borderRadius: 6, justifyContent: 'flex-end', overflow: 'hidden' },
  label: { fontSize: 11, color: colors.textMuted, textAlign: 'center', marginTop: 6 },
  labelToday: { color: colors.text, fontWeight: '700' },
});
