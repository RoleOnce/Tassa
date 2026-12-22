import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { EVENT_META, EVENT_TYPES } from '../../constants/eventMeta';
import { radius, spacing, type Theme } from '../../theme';
import type { EventType } from '../../types';
import { useStyles, useTheme } from '../../context/ThemeContext';

interface Props {
  value: EventType;
  onChange: (type: EventType) => void;
}

export function TypeSelector({ value, onChange }: Props) {
  const styles = useStyles(makeStyles);
  const { tint } = useTheme();
  return (
    <View style={styles.container}>
      {EVENT_TYPES.map((type) => {
        const meta = EVENT_META[type];
        const selected = type === value;
        return (
          <Pressable
            key={type}
            onPress={() => onChange(type)}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={meta.label}
            style={[styles.chip, { backgroundColor: selected ? meta.color : tint(meta) }]}
          >
            <MaterialCommunityIcons name={meta.icon} size={18} color={selected ? '#FFFFFF' : meta.color} />
            <Text style={[styles.label, { color: selected ? '#FFFFFF' : meta.color }]}>{meta.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const makeStyles = (_theme: Theme) =>
  StyleSheet.create({
  container: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
  },
  label: { fontSize: 15, fontWeight: '600' },
});
