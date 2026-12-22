import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { IconName } from '../../constants/eventMeta';
import { radius, spacing, type Theme } from '../../theme';
import type { PersonalizedCard } from '../../utils/guide';
import { useStyles, useTheme } from '../../context/ThemeContext';

interface SectionProps {
  title: string;
  icon: IconName;
  color: string;
  tint: string;
  items: string[];
}

function Section({ title, icon, color, tint, items }: SectionProps) {
  const styles = useStyles(makeStyles);
  const theme = useTheme();
  if (items.length === 0) return null;
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={[styles.iconCircle, { backgroundColor: theme.tint({ color, tint }) }]}>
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
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.container}>
      {card.story ? null : <Text style={styles.intro}>{card.intro}</Text>}

      {card.story ? (
        <View style={styles.story}>
          <Text style={styles.storyLead}>{card.story.lead}</Text>
          {card.story.sections.map((section) => (
            <View key={section.heading} style={styles.storySection}>
              <View style={styles.storyHeadingRow}>
                <View style={styles.storyBar} />
                <Text style={styles.storyHeading}>{section.heading}</Text>
              </View>
              <Text style={styles.storyText}>{section.text}</Text>
            </View>
          ))}
        </View>
      ) : null}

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

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  container: { gap: spacing.lg },
  intro: { fontSize: 16, lineHeight: 24, color: colors.text },
  story: { gap: spacing.lg },
  storyLead: { fontSize: 16, lineHeight: 25, color: colors.text },
  storySection: { gap: spacing.sm },
  storyHeadingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  storyBar: { width: 4, alignSelf: 'stretch', borderRadius: 2, backgroundColor: '#3FA37A' },
  storyHeading: { flex: 1, fontSize: 17, fontWeight: '700', color: colors.text },
  storyText: { fontSize: 15, lineHeight: 24, color: colors.textMuted },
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
