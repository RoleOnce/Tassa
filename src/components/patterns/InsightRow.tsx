import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { EVENT_META } from '../../constants/eventMeta';
import { colors, radius, shadow, spacing } from '../../theme';
import type { Insight } from '../../utils/insights';

export function InsightRow({ insight }: { insight: Insight }) {
  const meta = EVENT_META[insight.type];
  return (
    <View style={styles.row}>
      <View style={[styles.iconCircle, { backgroundColor: meta.tint }]}>
        <MaterialCommunityIcons name={meta.icon} size={20} color={meta.color} />
      </View>
      <Text style={styles.text}>{insight.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    ...shadow.card,
  },
  iconCircle: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, fontSize: 15, fontWeight: '500', color: colors.text, lineHeight: 21 },
});
