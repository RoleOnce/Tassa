import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { IconName } from '../../constants/eventMeta';
import { colors, radius, spacing } from '../../theme';
import type { PersonalizedCard } from '../../utils/guide';

interface SectionProps {
  title: string;
  icon: IconName;
  color: string;
  tint: string;
  items: string[];
}

function Section({ title, icon, color, tint, items }: SectionProps) {
  if (items.length === 0) return null;
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={[styles.iconCircle, { backgroundColor: tint }]}>
          <MaterialCommunityIcons name={icon} size={16} color={color} />
        </View>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {items.map((text, index) => (
        <View key={`${index}-${text.slice(0, 12)}`} style={styles.bulletRow}>
          <View style={[styles.bullet, { backgroundColor: color }]} />
          <Text style={styles.bulletText}>{text}</Text>
        </View>
      ))}
    </View>
  );
}

/** Innehållet i ett valpkort: utveckling, tänk på, hälsa, träning samt storleks- och rastips. */
export function GuideBody({ card }: { card: PersonalizedCard }) {
  return (
    <View style={styles.container}>
      <Text style={styles.intro}>{card.intro}</Text>

      <Section title="Utveckling" icon="sprout" color="#3FA37A" tint="#E6F4EE" items={card.development} />
      <Section title="Tänk på nu" icon="lightbulb-on-outline" color="#E8922F" tint="#FCEFDF" items={card.think} />
      <Section title="Hälsa" icon="medical-bag" color="#D9534F" tint="#FBE9E8" items={card.health} />
      <Section title="Träning" icon="school-outline" color="#6671D9" tint="#E9EBFB" items={card.training} />

      <View style={styles.noteBox}>
        <Text style={styles.noteTitle}>{card.sizeTitle}</Text>
        <Text style={styles.noteText}>{card.sizeNote}</Text>
      </View>

      {card.groupNote && card.groupTitle ? (
        <View style={styles.noteBox}>
          <Text style={styles.noteTitle}>{card.groupTitle}</Text>
          <Text style={styles.noteText}>{card.groupNote}</Text>
          <Text style={styles.noteCaption}>Typiskt för rasgruppen – varje hund är en individ.</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.lg },
  intro: { fontSize: 16, lineHeight: 24, color: colors.text },
  section: { gap: spacing.sm },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  iconCircle: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  bulletRow: { flexDirection: 'row', gap: spacing.md, paddingLeft: spacing.xs },
  bullet: { width: 5, height: 5, borderRadius: 3, marginTop: 9 },
  bulletText: { flex: 1, fontSize: 15, lineHeight: 22, color: colors.text },
  noteBox: { backgroundColor: colors.background, borderRadius: radius.md, padding: spacing.md, gap: 4 },
  noteTitle: { fontSize: 13, fontWeight: '700', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.6 },
  noteText: { fontSize: 15, lineHeight: 22, color: colors.text },
  noteCaption: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
});
