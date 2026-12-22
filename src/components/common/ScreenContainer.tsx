import React, { type ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStyles } from '../../context/ThemeContext';
import type { Theme } from '../../theme';

/** Gemensam bakgrund + säkra områden (toppen; flikfältet sköter botten). */
export function ScreenContainer({ children }: { children: ReactNode }) {
  const styles = useStyles(makeStyles);
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {children}
    </SafeAreaView>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
});
