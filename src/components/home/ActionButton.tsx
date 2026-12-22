import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { EVENT_META } from '../../constants/eventMeta';
import { radius, spacing, type Theme } from '../../theme';
import type { EventType } from '../../types';
import { useStyles, useTheme } from '../../context/ThemeContext';

interface Props {
  type: EventType;
  /** Överskriver standardetiketten (t.ex. "Sover…"). */
  label?: string;
  subtitle?: string;
  /** Fylld knapp – används när en timer är igång. */
  active?: boolean;
  /** Full bredd, med ikonen till vänster (används för en udda knapp på sista raden). */
  wide?: boolean;
  onPress: () => void;
}

export function ActionButton({ type, label, subtitle, active = false, wide = false, onPress }: Props) {
  const styles = useStyles(makeStyles);
  const { tint } = useTheme();
  const meta = EVENT_META[type];
  const text = label ?? meta.label;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${text}. ${subtitle ?? ''}`}
      style={({ pressed }) => [
        styles.card,
        wide && styles.wide,
        active && { backgroundColor: meta.color },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.iconCircle, { backgroundColor: active ? 'rgba(255,255,255,0.22)' : tint(meta) }]}>
        <MaterialCommunityIcons name={meta.icon} size={30} color={active ? '#FFFFFF' : meta.color} />
      </View>
      <View style={wide ? styles.wideTexts : undefined}>
        <Text style={[styles.label, active && styles.onActive]}>{text}</Text>
        {subtitle ? (
          <Text style={[styles.subtitle, active && styles.onActiveMuted]}>{subtitle}</Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const makeStyles = ({ colors, shadow }: Theme) =>
  StyleSheet.create({
  card: {
    flexGrow: 1,
    flexBasis: '45%',
    aspectRatio: 1,
    justifyContent: 'space-between',
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  wide: {
    flexBasis: '100%',
    aspectRatio: undefined,
    minHeight: 96,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: spacing.lg,
  },
  wideTexts: { flex: 1 },
  pressed: { transform: [{ scale: 0.97 }], opacity: 0.92 },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { fontSize: 20, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 13, color: colors.textMuted, marginTop: 2, lineHeight: 18 },
  onActive: { color: '#FFFFFF' },
  onActiveMuted: { color: 'rgba(255,255,255,0.85)' },
});
