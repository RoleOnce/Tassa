import React, { type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { spacing, type Theme } from '../../theme';
import { useStyles, useTheme } from '../../context/ThemeContext';

interface Props {
  title: string;
  subtitle?: string;
  right?: ReactNode;
}

export function ScreenHeader({ title, subtitle, right }: Props) {
  const { typography } = useTheme();
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.container}>
      <View style={styles.texts}>
        <Text style={typography.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  texts: { flex: 1 },
  subtitle: { fontSize: 15, color: colors.textMuted, marginTop: 2 },
});
