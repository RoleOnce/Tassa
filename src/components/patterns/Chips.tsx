import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, type Theme } from '../../theme';
import { useStyles } from '../../context/ThemeContext';

export interface ChipItem {
  key: string;
  label: string;
  /** Svagare tilläggstext, t.ex. "×6". */
  detail?: string;
}

interface Props {
  items: ChipItem[];
  color: string;
  tint: string;
  emptyText: string;
}

/** Rad med "piller", t.ex. typiska klockslag eller tidsfönster. */
export function Chips({ items, color, tint, emptyText }: Props) {
  const styles = useStyles(makeStyles);
  if (items.length === 0) return <Text style={styles.empty}>{emptyText}</Text>;
  return (
    <View style={styles.row}>
      {items.map((item) => (
        <View key={item.key} style={[styles.chip, { backgroundColor: tint }]}>
          <Text style={[styles.label, { color }]}>{item.label}</Text>
          {item.detail ? <Text style={[styles.detail, { color }]}>{item.detail}</Text> : null}
        </View>
      ))}
    </View>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
  },
  label: { fontSize: 16, fontWeight: '700', fontVariant: ['tabular-nums'] },
  detail: { fontSize: 12, fontWeight: '600', opacity: 0.7 },
  empty: { fontSize: 14, color: colors.textMuted },
});
