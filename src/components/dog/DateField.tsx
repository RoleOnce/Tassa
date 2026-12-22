import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { radius, spacing, type Theme } from '../../theme';
import { parseDateKey } from '../../utils/dogAge';
import { pad2 } from '../../utils/time';
import { useStyles, useTheme } from '../../context/ThemeContext';

export type DateStatus = 'empty' | 'invalid' | 'valid';

interface Props {
  label: string;
  /** Startvärde som "ÅÅÅÅ-MM-DD" eller tomt. Läses bara vid första renderingen. */
  initialValue: string;
  /** value är "ÅÅÅÅ-MM-DD" när status är 'valid', annars tom sträng. */
  onChange: (value: string, status: DateStatus) => void;
}

const digitsOnly = (text: string, maxLength: number): string => text.replace(/\D/g, '').slice(0, maxLength);

/** Datumfält med dag, månad och år. Kräver inga externa bibliotek. */
export function DateField({ label, initialValue, onChange }: Props) {
  const { colors } = useTheme();
  const styles = useStyles(makeStyles);
  const initial = initialValue.split('-');
  const [year, setYear] = useState(initial[0] ?? '');
  const [month, setMonth] = useState(initial[1] ? String(Number(initial[1])) : '');
  const [day, setDay] = useState(initial[2] ? String(Number(initial[2])) : '');

  const report = (d: string, m: string, y: string) => {
    if (d === '' && m === '' && y === '') {
      onChange('', 'empty');
      return;
    }
    const key = y.length === 4 && d !== '' && m !== '' ? `${y}-${pad2(Number(m))}-${pad2(Number(d))}` : '';
    if (key && parseDateKey(key)) onChange(key, 'valid');
    else onChange('', 'invalid');
  };

  return (
    <View style={styles.row}>
      <TextInput
        style={[styles.input, styles.short]}
        value={day}
        onChangeText={(t) => {
          const v = digitsOnly(t, 2);
          setDay(v);
          report(v, month, year);
        }}
        placeholder="Dag"
        placeholderTextColor={colors.textMuted}
        keyboardType="number-pad"
        maxLength={2}
        accessibilityLabel={`${label}, dag`}
      />
      <Text style={styles.separator}>/</Text>
      <TextInput
        style={[styles.input, styles.short]}
        value={month}
        onChangeText={(t) => {
          const v = digitsOnly(t, 2);
          setMonth(v);
          report(day, v, year);
        }}
        placeholder="Mån"
        placeholderTextColor={colors.textMuted}
        keyboardType="number-pad"
        maxLength={2}
        accessibilityLabel={`${label}, månad`}
      />
      <Text style={styles.separator}>/</Text>
      <TextInput
        style={[styles.input, styles.long]}
        value={year}
        onChangeText={(t) => {
          const v = digitsOnly(t, 4);
          setYear(v);
          report(day, month, v);
        }}
        placeholder="År"
        placeholderTextColor={colors.textMuted}
        keyboardType="number-pad"
        maxLength={4}
        accessibilityLabel={`${label}, år`}
      />
    </View>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  input: {
    height: 48,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    fontVariant: ['tabular-nums'],
  },
  short: { width: 64 },
  long: { width: 92 },
  separator: { fontSize: 18, color: colors.textMuted },
});
