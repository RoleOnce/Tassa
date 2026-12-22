import React, { type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { IconName } from '../../constants/eventMeta';
import { radius, spacing, type Theme } from '../../theme';
import { useStyles } from '../../context/ThemeContext';

interface Props {
  title: string;
  icon: IconName;
  color: string;
  tint: string;
  children: ReactNode;
}

/** Vitt kort med rubrik och ikon – används för varje kategori på mönstersidan. */
export function SectionCard({ title, icon, color, tint, children }: Props) {
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.iconCircle, { backgroundColor: tint }]}>
          <MaterialCommunityIcons name={icon} size={20} color={color} />
        </View>
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.body}>{children}</View>
    </View>
  );
}

const makeStyles = ({ colors, shadow }: Theme) =>
  StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    ...shadow.card,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  iconCircle: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: '700', color: colors.text },
  body: { marginTop: spacing.lg, gap: spacing.lg },
});
