import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { spacing, type Theme } from '../../theme';
import { useStyles } from '../../context/ThemeContext';

interface Props {
  title: string;
  count: number;
}

export function DayHeader({ title, count }: Props) {
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.count}>{count} {count === 1 ? 'händelse' : 'händelser'}</Text>
    </View>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  title: { fontSize: 15, fontWeight: '700', color: colors.text },
  count: { fontSize: 13, color: colors.textMuted },
});
