import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { radius, spacing, type Theme } from '../../theme';
import { useStyles } from '../../context/ThemeContext';

interface Props {
  message: string;
  onUndo?: () => void;
}

/** Kort bekräftelse efter registrering, med möjlighet att ångra. */
export function FeedbackBar({ message, onUndo }: Props) {
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.container} accessibilityLiveRegion="polite">
      <Text style={styles.message}>{message}</Text>
      {onUndo ? (
        <Pressable onPress={onUndo} hitSlop={12} accessibilityRole="button" accessibilityLabel="Ångra">
          <Text style={styles.undo}>Ångra</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const makeStyles = ({ colors, isDark }: Theme) =>
  StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    backgroundColor: colors.text,
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
  },
  message: { flex: 1, color: colors.inverse, fontSize: 15, fontWeight: '500' },
  undo: { color: isDark ? '#A85F00' : '#F5C26B', fontSize: 15, fontWeight: '700' },
});
