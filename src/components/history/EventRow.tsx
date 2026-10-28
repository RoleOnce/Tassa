import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { EVENT_META } from '../../constants/eventMeta';
import { colors, radius, shadow, spacing } from '../../theme';
import type { DogEvent } from '../../types';
import { formatClock, formatDuration, formatRange } from '../../utils/time';

interface Props {
  event: DogEvent;
  onPress: (event: DogEvent) => void;
}

export function EventRow({ event, onPress }: Props) {
  const meta = EVENT_META[event.type];
  const end = event.type === 'sleep' ? event.endTimestamp : undefined;

  return (
    <Pressable
      onPress={() => onPress(event)}
      accessibilityRole="button"
      accessibilityLabel={`${meta.label} ${formatClock(event.timestamp)}. Tryck för att redigera.`}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={[styles.iconCircle, { backgroundColor: meta.tint }]}>
        <MaterialCommunityIcons name={meta.icon} size={22} color={meta.color} />
      </View>

      <View style={styles.texts}>
        <Text style={styles.label}>{meta.label}</Text>
        {end !== undefined ? <Text style={styles.detail}>{formatRange(event.timestamp, end)}</Text> : null}
      </View>

      <Text style={[styles.value, { color: end !== undefined ? meta.color : colors.text }]}>
        {end !== undefined ? formatDuration(end - event.timestamp) : formatClock(event.timestamp)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    ...shadow.card,
  },
  pressed: { opacity: 0.7 },
  iconCircle: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  texts: { flex: 1 },
  label: { fontSize: 16, fontWeight: '600', color: colors.text },
  detail: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  value: { fontSize: 17, fontWeight: '700', fontVariant: ['tabular-nums'] },
});
