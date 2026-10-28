import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { EVENT_META } from '../../constants/eventMeta';
import { colors, radius, spacing } from '../../theme';
import { formatClock } from '../../utils/time';
import { PulsingDot } from './PulsingDot';

interface Props {
  startedAt: number;
  onCancel: () => void;
}

/** Statusrad som visar att sovtimern är igång. */
export function SleepBanner({ startedAt, onCancel }: Props) {
  const { color, tint } = EVENT_META.sleep;
  return (
    <View style={[styles.container, { backgroundColor: tint }]}>
      <PulsingDot color={color} />
      <Text style={[styles.text, { color }]}>Sover sedan {formatClock(startedAt)}</Text>
      <Pressable onPress={onCancel} hitSlop={12} accessibilityRole="button" accessibilityLabel="Avbryt sömn">
        <Text style={styles.cancel}>Avbryt</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    marginBottom: spacing.md,
  },
  text: { flex: 1, fontSize: 15, fontWeight: '600' },
  cancel: { fontSize: 14, fontWeight: '600', color: colors.textMuted },
});
