import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { EVENT_META } from '../../constants/eventMeta';
import { useStyles, useTheme } from '../../context/ThemeContext';
import { radius, spacing, type Theme } from '../../theme';
import { isTimerType, type DogEvent } from '../../types';
import { formatClock, formatDuration, formatRange } from '../../utils/time';

interface Props {
  event: DogEvent;
  onPress: (event: DogEvent) => void;
}

export function EventRow({ event, onPress }: Props) {
  const styles = useStyles(makeStyles);
  const { colors, tint } = useTheme();
  const meta = EVENT_META[event.type];
  const end = isTimerType(event.type) ? event.endTimestamp : undefined;
  const note = event.note?.trim();

  return (
    <Pressable
      onPress={() => onPress(event)}
      accessibilityRole="button"
      accessibilityLabel={`${meta.label} ${formatClock(event.timestamp)}${note ? `. Anteckning: ${note}` : ''}. Tryck för att redigera.`}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={[styles.iconCircle, { backgroundColor: tint(meta) }]}>
        <MaterialCommunityIcons name={meta.icon} size={22} color={meta.color} />
      </View>

      <View style={styles.texts}>
        <Text style={styles.label}>{meta.label}</Text>
        {end !== undefined ? <Text style={styles.detail}>{formatRange(event.timestamp, end)}</Text> : null}
        {note ? (
          <View style={styles.noteRow}>
            <MaterialCommunityIcons name="note-text-outline" size={14} color={colors.textMuted} />
            <Text style={styles.note} numberOfLines={2}>
              {note}
            </Text>
          </View>
        ) : null}
      </View>

      <Text style={[styles.value, { color: end !== undefined ? meta.color : colors.text }]}>
        {end !== undefined ? formatDuration(end - event.timestamp) : formatClock(event.timestamp)}
      </Text>
    </Pressable>
  );
}

const makeStyles = ({ colors, shadow }: Theme) =>
  StyleSheet.create({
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
    noteRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 4, marginTop: 4 },
    note: { flex: 1, fontSize: 13, lineHeight: 18, color: colors.textMuted },
    value: { fontSize: 17, fontWeight: '700', fontVariant: ['tabular-nums'] },
  });
