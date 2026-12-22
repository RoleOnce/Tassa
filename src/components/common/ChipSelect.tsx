import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { radius, spacing, type Theme } from '../../theme';
import { useStyles } from '../../context/ThemeContext';

export interface ChipOption<T extends string> {
  value: T;
  label: string;
}

interface Props<T extends string> {
  options: ChipOption<T>[];
  value: T | undefined;
  onChange: (value: T | undefined) => void;
  /** Tryck på vald chip igen för att välja bort. */
  allowClear?: boolean;
}

/** Radval i form av "piller". */
export function ChipSelect<T extends string>({ options, value, onChange, allowClear = false }: Props<T>) {
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.row} accessibilityRole="radiogroup">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(selected && allowClear ? undefined : option.value)}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={option.label}
            style={[styles.chip, selected && styles.chipSelected]}
          >
            <Text style={[styles.label, selected && styles.labelSelected]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: radius.pill,
    backgroundColor: colors.background,
  },
  chipSelected: { backgroundColor: colors.text },
  label: { fontSize: 15, fontWeight: '600', color: colors.text },
  labelSelected: { color: colors.inverse },
});
