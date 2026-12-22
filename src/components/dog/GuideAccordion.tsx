import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { GuideCard } from '../../data/puppyGuide';
import { radius, spacing, type Theme } from '../../theme';
import type { DogProfile } from '../../types/dog';
import type { DogAge } from '../../utils/dogAge';
import { personalizeCard } from '../../utils/guide';
import { GuideBody } from './GuideBody';
import { useStyles, useTheme } from '../../context/ThemeContext';

interface Props {
  cards: GuideCard[];
  /** Index för det aktuella kortet – kort före detta markeras som passerade. */
  currentIndex: number;
  dog: DogProfile;
  age: DogAge;
}

/** Lista över alla veckor/månader som man kan fälla ut. */
export function GuideAccordion({ cards, currentIndex, dog, age }: Props) {
  const { colors } = useTheme();
  const styles = useStyles(makeStyles);
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <View style={styles.list}>
      {cards.map((card, index) => {
        if (index === currentIndex) return null; // visas redan överst
        const open = openId === card.id;
        const past = index < currentIndex;
        return (
          <View key={card.id} style={styles.item}>
            <Pressable
              onPress={() => setOpenId(open ? null : card.id)}
              accessibilityRole="button"
              accessibilityState={{ expanded: open }}
              accessibilityLabel={`${card.period}: ${card.theme}`}
              style={styles.header}
            >
              {past ? (
                <MaterialCommunityIcons name="check-circle" size={20} color={colors.textMuted} />
              ) : (
                <MaterialCommunityIcons name="circle-outline" size={20} color={colors.border} />
              )}
              <View style={styles.titles}>
                <Text style={styles.period}>{card.period}</Text>
                <Text style={[styles.theme, past && styles.mutedTheme]}>{card.theme}</Text>
              </View>
              <MaterialCommunityIcons name={open ? 'chevron-up' : 'chevron-down'} size={22} color={colors.textMuted} />
            </Pressable>
            {open ? (
              <View style={styles.body}>
                <GuideBody card={personalizeCard(card, dog, age)} />
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

const makeStyles = ({ colors, shadow }: Theme) =>
  StyleSheet.create({
  list: { gap: spacing.sm },
  item: { backgroundColor: colors.surface, borderRadius: radius.md, ...shadow.card },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md },
  titles: { flex: 1 },
  period: { fontSize: 12, fontWeight: '600', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.6 },
  theme: { fontSize: 16, fontWeight: '600', color: colors.text, marginTop: 1 },
  mutedTheme: { color: colors.textMuted },
  body: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
});
