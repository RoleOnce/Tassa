import React, { type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { spacing, type Theme } from '../../theme';
import { useStyles } from '../../context/ThemeContext';

interface Props {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string | null;
  children: ReactNode;
}

/** Etikett + inmatningsfält + hjälptext/felmeddelande. */
export function FormField({ label, required = false, hint, error, children }: Props) {
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
        {required ? ' *' : ''}
      </Text>
      {children}
      {error ? <Text style={styles.error}>{error}</Text> : hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  container: { gap: spacing.sm },
  label: { fontSize: 13, fontWeight: '600', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.6 },
  hint: { fontSize: 13, color: colors.textMuted, lineHeight: 18 },
  error: { fontSize: 13, color: colors.danger, lineHeight: 18 },
});
