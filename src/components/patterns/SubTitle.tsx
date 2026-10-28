import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors } from '../../theme';

export function SubTitle({ children }: { children: string }) {
  return <Text style={styles.text}>{children}</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: -6,
  },
});
