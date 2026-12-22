import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { useStyles } from '../../context/ThemeContext';
import type { Theme } from '../../theme';

export function SubTitle({ children }: { children: string }) {
  const styles = useStyles(makeStyles);
  return <Text style={styles.text}>{children}</Text>;
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  text: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: -6,
  },
});
