import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { EVENT_META } from '../../constants/eventMeta';
import { useStyles, useTheme } from '../../context/ThemeContext';
import { radius, spacing, type Theme } from '../../theme';
import type { TimerType } from '../../types';
import { formatClock } from '../../utils/time';
import { PulsingDot } from './PulsingDot';

interface Props {
  type: TimerType;
  startedAt: number;
  onCancel: () => void;
}

const TEXT: Record<TimerType, { status: string; cancel: string }> = {
  sleep: { status: 'Sover sedan', cancel: 'Avbryt sömn' },
  stroll: { status: 'På promenad sedan', cancel: 'Avbryt promenad' },
};

/** Statusrad som visar att en timer (sömn eller promenad) är igång. */
export function TimerBanner({ type, startedAt, onCancel }: Props) {
  const styles = useStyles(makeStyles);
  const { tint } = useTheme();
  const meta = EVENT_META[type];
  return (
    <View style={[styles.container, { backgroundColor: tint(meta) }]}>
      <PulsingDot color={meta.color} />
      <Text style={[styles.text, { color: meta.color }]}>
        {TEXT[type].status} {formatClock(startedAt)}
      </Text>
      <Pressable onPress={onCancel} hitSlop={12} accessibilityRole="button" accessibilityLabel={TEXT[type].cancel}>
        <Text style={styles.cancel}>Avbryt</Text>
      </Pressable>
    </View>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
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
