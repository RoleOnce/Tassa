import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, type Theme } from '../../theme';
import { useStyles } from '../../context/ThemeContext';

interface Props {
  label: string;
  value: string;
}

export function StatTile({ label, value }: Props) {
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.tile}>
      <Text style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  tile: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  value: { fontSize: 22, fontWeight: '700', color: colors.text },
  label: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
});
