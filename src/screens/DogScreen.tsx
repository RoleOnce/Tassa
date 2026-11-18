import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useDog } from '../context/DogContext';
import { useNow } from '../hooks/useNow';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { DogFormModal } from '../components/dog/DogFormModal';
import { DogHeaderCard } from '../components/dog/DogHeaderCard';
import { GuideAccordion } from '../components/dog/GuideAccordion';
import { GuideBody } from '../components/dog/GuideBody';
import { SourcesSection } from '../components/dog/SourcesSection';
import { colors, radius, shadow, spacing } from '../theme';
import type { DogProfile } from '../types/dog';
import { getGuideState, personalizeCard } from '../utils/guide';

export function DogScreen() {
  const { dog, setDog, removeDog } = useDog();
  // Uppdateras en gång i timmen så att kortet byts när en ny vecka börjar.
  const now = useNow(60 * 60 * 1000);
  const [formOpen, setFormOpen] = useState(false);

  const guide = useMemo(() => (dog ? getGuideState(dog, now) : null), [dog, now]);
  const current = useMemo(
    () => (dog && guide ? personalizeCard(guide.currentCard, dog, guide.age) : null),
    [dog, guide],
  );

  const handleSave = (next: DogProfile) => {
    setDog(next);
    setFormOpen(false);
  };

  const handleDelete = () => {
    removeDog();
    setFormOpen(false);
  };

  return (
    <ScreenContainer>
      <ScreenHeader
        title={dog ? dog.name : 'Min hund'}
        right={
          dog ? (
            <Pressable
              onPress={() => setFormOpen(true)}
              accessibilityRole="button"
              accessibilityLabel="Redigera hundprofil"
              style={({ pressed }: { pressed: boolean }) => [styles.editButton, pressed && styles.pressed]}
            >
              <MaterialCommunityIcons name="pencil-outline" size={18} color={colors.text} />
              <Text style={styles.editLabel}>Redigera</Text>
            </Pressable>
          ) : undefined
        }
      />

      <ScrollView contentContainerStyle={styles.content}>
        {!dog ? (
          <View style={styles.empty}>
            <EmptyState
              icon="dog"
              title="Lägg till din hund"
              message="Spara namn, bild, födelsedatum och ras. För valpar får du veckovis information anpassad efter ålder och ras."
            />
            <Button label="Lägg till hund" icon="plus" onPress={() => setFormOpen(true)} />
          </View>
        ) : (
          <>
            <DogHeaderCard dog={dog} age={guide?.age ?? null} />

            {guide && current ? (
              guide.inRange ? (
                <>
                  <View style={styles.currentCard}>
                    <Text style={styles.currentLabel}>
                      {guide.currentCard.period} · {guide.currentCard.theme}
                    </Text>
                    <Text style={styles.currentHeading}>{current.heading}</Text>
                    <GuideBody card={current} />
                  </View>

                  <Text style={styles.sectionTitle}>Alla veckor och månader</Text>
                  <GuideAccordion cards={guide.cards} currentIndex={guide.currentIndex} dog={dog} age={guide.age} />
                  <SourcesSection />
                </>
              ) : (
                <Text style={styles.note}>
                  Valpguiden gäller de första två åren. Du kan fortfarande använda Tassa för att logga och följa {dog.name}s rutiner.
                </Text>
              )
            ) : (
              <Text style={styles.note}>
                Födelsedatumet ser inte rätt ut. Tryck på Redigera och kontrollera datumet för att få valpinformation.
              </Text>
            )}
          </>
        )}
      </ScrollView>

      <DogFormModal
        visible={formOpen}
        dog={dog}
        onClose={() => setFormOpen(false)}
        onSave={handleSave}
        onDelete={dog ? handleDelete : undefined}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.lg },
  empty: { gap: spacing.md },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
  },
  pressed: { opacity: 0.7 },
  editLabel: { fontSize: 15, fontWeight: '600', color: colors.text },
  currentCard: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md, ...shadow.card },
  currentLabel: { fontSize: 12, fontWeight: '700', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.6 },
  currentHeading: { fontSize: 22, fontWeight: '700', color: colors.text, letterSpacing: -0.3 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginTop: spacing.sm },
  note: { fontSize: 14, lineHeight: 20, color: colors.textMuted, textAlign: 'center', paddingHorizontal: spacing.md },
});
