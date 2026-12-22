import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { IconName } from '../../constants/eventMeta';
import { spacing, type Theme } from '../../theme';
import { useStyles, useTheme } from '../../context/ThemeContext';

interface Props {
  icon: IconName;
  title: string;
  message: string;
}

export function EmptyState({ icon, title, message }: Props) {
  const { colors } = useTheme();
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons name={icon} size={44} color={colors.border} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: 64, paddingHorizontal: spacing.xxl, gap: spacing.sm },
  title: { fontSize: 17, fontWeight: '600', color: colors.text, marginTop: spacing.sm },
  message: { fontSize: 15, color: colors.textMuted, textAlign: 'center', lineHeight: 21 },
});
