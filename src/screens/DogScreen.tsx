import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useDog } from '../context/DogContext';
import { useEvents } from '../context/EventsContext';
import { useNow } from '../hooks/useNow';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { DogFormModal } from '../components/dog/DogFormModal';
import { DogHeaderCard } from '../components/dog/DogHeaderCard';
import { DogSwitcher } from '../components/dog/DogSwitcher';
import { GuideAccordion } from '../components/dog/GuideAccordion';
import { GuideBody } from '../components/dog/GuideBody';
import { SourcesSection } from '../components/dog/SourcesSection';
import { radius, spacing, type Theme } from '../theme';
import type { DogDraft } from '../types/dog';
import { getGuideState, personalizeCard } from '../utils/guide';
import { useStyles, useTheme } from '../context/ThemeContext';

type FormMode = 'closed' | 'new' | 'edit';

export function DogScreen() {
  const { colors } = useTheme();
  const styles = useStyles(makeStyles);
  const { dogs, selectedDog: dog, addDog, updateDog, removeDog } = useDog();
  const { removeEventsForDog } = useEvents();
  // Uppdateras en gång i timmen så att kortet byts när en ny vecka börjar.
  const now = useNow(60 * 60 * 1000);
  const [formMode, setFormMode] = useState<FormMode>('closed');

  const guide = useMemo(() => (dog ? getGuideState(dog, now) : null), [dog, now]);
  const current = useMemo(
    () => (dog && guide ? personalizeCard(guide.currentCard, dog, guide.age) : null),
    [dog, guide],
  );

  const handleSave = (draft: DogDraft) => {
    if (formMode === 'edit' && dog) updateDog(dog.id, draft);
    else addDog(draft);
    setFormMode('closed');
  };

  const handleDelete = () => {
    if (!dog) return;
    removeEventsForDog(dog.id);
    removeDog(dog.id);
    setFormMode('closed');
  };

  const title = dogs.length > 1 ? 'Hundar' : dog ? dog.name : 'Min hund';

  return (
    <ScreenContainer>
      <ScreenHeader
        title={title}
        subtitle={dogs.length > 1 && dog ? dog.name : undefined}
        right={
          dog ? (
            <Pressable
              onPress={() => setFormMode('edit')}
              accessibilityRole="button"
              accessibilityLabel={`Redigera ${dog.name}`}
              style={({ pressed }: { pressed: boolean }) => [styles.editButton, pressed && styles.pressed]}
            >
              <MaterialCommunityIcons name="pencil-outline" size={18} color={colors.text} />
              <Text style={styles.editLabel}>Redigera</Text>
            </Pressable>
          ) : undefined
        }
      />

      <DogSwitcher alwaysShow />

      <ScrollView contentContainerStyle={styles.content}>
        {!dog ? (
          <View style={styles.empty}>
            <EmptyState
              icon="dog"
              title="Lägg till din hund"
              message="Spara namn, bild, födelsedatum och ras. För valpar får du veckovis information anpassad efter ålder och ras."
            />
            <Button label="Lägg till hund" icon="plus" onPress={() => setFormMode('new')} />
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
        visible={formMode !== 'closed'}
        dog={formMode === 'edit' ? dog : null}
        onClose={() => setFormMode('closed')}
        onSave={handleSave}
        onDelete={formMode === 'edit' ? handleDelete : undefined}
      />
    </ScreenContainer>
  );
}

const makeStyles = ({ colors, shadow }: Theme) =>
  StyleSheet.create({
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.xxl, gap: spacing.lg },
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
