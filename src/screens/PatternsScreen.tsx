import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useDog } from '../context/DogContext';
import { useEvents } from '../context/EventsContext';
import { EmptyState } from '../components/common/EmptyState';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { DogSwitcher } from '../components/dog/DogSwitcher';
import { CategorySection } from '../components/patterns/CategorySection';
import { SleepSection } from '../components/patterns/SleepSection';
import { StrollSection } from '../components/patterns/StrollSection';
import { spacing, type Theme } from '../theme';
import { POINT_CATEGORIES, analyzePatterns } from '../utils/analytics';
import { useStyles } from '../context/ThemeContext';

export function PatternsScreen() {
  const styles = useStyles(makeStyles);
  const { events } = useEvents();
  const { dogs, selectedDog } = useDog();
  const dogPrefix = dogs.length > 1 && selectedDog ? `${selectedDog.name} · ` : '';
  const analysis = useMemo(() => analyzePatterns(events, Date.now()), [events]);

  const days = analysis.trackedDayCount;
  const subtitle = analysis.hasData
    ? `${dogPrefix}Baserat på ${days} ${days === 1 ? 'dag' : 'dagar'} med data`
    : dogPrefix
      ? selectedDog?.name
      : undefined;

  return (
    <ScreenContainer>
      <ScreenHeader title="Mönster" subtitle={subtitle} />
      <DogSwitcher />
      <ScrollView contentContainerStyle={styles.content}>
        {!analysis.hasData ? (
          <EmptyState
            icon="chart-line"
            title="Inga mönster än"
            message="Registrera hundens rastningar, promenader, mat och sömn en stund så dyker rutinerna upp här."
          />
        ) : (
          <>
            {POINT_CATEGORIES.map((type) => (
              <CategorySection key={type} type={type} stats={analysis.categories[type]} />
            ))}
            {analysis.stroll.total > 0 ? <StrollSection stats={analysis.stroll} /> : null}
            <SleepSection stats={analysis.sleep} />

            {days < 3 ? (
              <Text style={styles.note}>
                Mönstren blir mer träffsäkra ju fler dagar du registrerar – sikta på minst en vecka.
              </Text>
            ) : null}
          </>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  content: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.lg },
  note: { fontSize: 13, color: colors.textMuted, textAlign: 'center', lineHeight: 19, paddingHorizontal: spacing.lg },
});
