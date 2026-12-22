import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { radius, spacing, type Theme } from '../../theme';
import { addDays, formatRelativeDate, pad2, setTimeOfDay } from '../../utils/time';
import { useStyles, useTheme } from '../../context/ThemeContext';

interface Props {
  label: string;
  /** ms sedan epoch */
  value: number;
  onChange: (value: number) => void;
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/**
 * Datum- och tidväljare utan inbyggda beroenden: ‹ › byter dag, och timme/minut
 * skrivs in direkt. Fungerar likadant på iOS och Android.
 */
export function DateTimeField({ label, value, onChange }: Props) {
  const { colors } = useTheme();
  const styles = useStyles(makeStyles);
  const date = new Date(value);
  const [hourText, setHourText] = useState(pad2(date.getHours()));
  const [minuteText, setMinuteText] = useState(pad2(date.getMinutes()));

  // Synka textfälten när värdet ändras utifrån (men inte medan man skriver).
  useEffect(() => {
    const d = new Date(value);
    if (parseInt(hourText, 10) !== d.getHours()) setHourText(pad2(d.getHours()));
    if (parseInt(minuteText, 10) !== d.getMinutes()) setMinuteText(pad2(d.getMinutes()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const handleHourChange = (text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, 2);
    setHourText(digits);
    const n = parseInt(digits, 10);
    if (!Number.isNaN(n) && n <= 23) onChange(setTimeOfDay(value, n, new Date(value).getMinutes()));
  };

  const handleMinuteChange = (text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, 2);
    setMinuteText(digits);
    const n = parseInt(digits, 10);
    if (!Number.isNaN(n) && n <= 59) onChange(setTimeOfDay(value, new Date(value).getHours(), n));
  };

  // Vid blur: återställ ogiltiga/tomma värden till det som faktiskt är sparat.
  const normalizeHour = () => {
    const n = parseInt(hourText, 10);
    const h = Number.isNaN(n) ? date.getHours() : clamp(n, 0, 23);
    setHourText(pad2(h));
    onChange(setTimeOfDay(value, h, date.getMinutes()));
  };
  const normalizeMinute = () => {
    const n = parseInt(minuteText, 10);
    const m = Number.isNaN(n) ? date.getMinutes() : clamp(n, 0, 59);
    setMinuteText(pad2(m));
    onChange(setTimeOfDay(value, date.getHours(), m));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        <View style={styles.dateGroup}>
          <Pressable onPress={() => onChange(addDays(value, -1))} hitSlop={8} accessibilityLabel="Föregående dag">
            <MaterialCommunityIcons name="chevron-left" size={26} color={colors.text} />
          </Pressable>
          <Text style={styles.dateText}>{formatRelativeDate(value)}</Text>
          <Pressable onPress={() => onChange(addDays(value, 1))} hitSlop={8} accessibilityLabel="Nästa dag">
            <MaterialCommunityIcons name="chevron-right" size={26} color={colors.text} />
          </Pressable>
        </View>

        <View style={styles.timeGroup}>
          <TextInput
            style={styles.timeInput}
            value={hourText}
            onChangeText={handleHourChange}
            onBlur={normalizeHour}
            keyboardType="number-pad"
            maxLength={2}
            selectTextOnFocus
            accessibilityLabel={`${label}, timme`}
          />
          <Text style={styles.colon}>:</Text>
          <TextInput
            style={styles.timeInput}
            value={minuteText}
            onChangeText={handleMinuteChange}
            onBlur={normalizeMinute}
            keyboardType="number-pad"
            maxLength={2}
            selectTextOnFocus
            accessibilityLabel={`${label}, minut`}
          />
        </View>
      </View>
    </View>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  container: { gap: spacing.sm },
  label: { fontSize: 13, fontWeight: '600', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.6 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dateGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
  },
  dateText: { minWidth: 92, textAlign: 'center', fontSize: 16, fontWeight: '600', color: colors.text },
  timeGroup: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  timeInput: {
    width: 54,
    height: 48,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    fontVariant: ['tabular-nums'],
  },
  colon: { fontSize: 20, fontWeight: '700', color: colors.text },
});
