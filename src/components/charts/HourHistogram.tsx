import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useStyles } from '../../context/ThemeContext';
import type { Theme } from '../../theme';

interface Props {
  /** 24 värden, ett per klocktimme. */
  values: number[];
  color: string;
  tint: string;
}

const AXIS_LABELS = ['00', '06', '12', '18', '24'];

/** Stapeldiagram över dygnets 24 timmar. */
export function HourHistogram({ values, color, tint }: Props) {
  const styles = useStyles(makeStyles);
  const max = Math.max(...values, 0);
  return (
    <View accessibilityLabel="Fördelning över dygnets timmar">
      <View style={styles.bars}>
        {values.map((value, hour) => {
          const ratio = max > 0 ? value / max : 0;
          const heightPct = value > 0 ? Math.max(ratio * 100, 8) : 0;
          return (
            <View key={hour} style={styles.slot}>
              <View style={[styles.track, { backgroundColor: tint }]}>
                <View style={{ height: `${heightPct}%`, backgroundColor: color, borderRadius: 3 }} />
              </View>
            </View>
          );
        })}
      </View>
      <View style={styles.axis}>
        {AXIS_LABELS.map((label) => (
          <Text key={label} style={styles.axisLabel}>
            {label}
          </Text>
        ))}
      </View>
    </View>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  bars: { flexDirection: 'row', height: 64, gap: 2 },
  slot: { flex: 1 },
  track: { flex: 1, borderRadius: 3, justifyContent: 'flex-end', overflow: 'hidden' },
  axis: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  axisLabel: { fontSize: 11, color: colors.textMuted, fontVariant: ['tabular-nums'] },
});
