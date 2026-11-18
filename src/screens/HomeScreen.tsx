import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { EVENT_META } from '../constants/eventMeta';
import { useDog } from '../context/DogContext';
import { useEvents } from '../context/EventsContext';
import { useNow } from '../hooks/useNow';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { DogSwitcher } from '../components/dog/DogSwitcher';
import { ActionButton } from '../components/home/ActionButton';
import { FeedbackBar } from '../components/home/FeedbackBar';
import { HomeDogCard } from '../components/home/HomeDogCard';
import { SleepBanner } from '../components/home/SleepBanner';
import { spacing } from '../theme';
import type { EventType } from '../types';
import { summarizeByType, type TypeSummary } from '../utils/summary';
import { formatClock, formatDuration, formatLastSeen, formatLongDate, formatTimer } from '../utils/time';

const ACTION_ORDER: EventType[] = ['walk', 'poop', 'meal', 'sleep'];
const FEEDBACK_MS = 5000;

interface Feedback {
  message: string;
  undoId?: string;
}

function buildSubtitle(type: EventType, summary: TypeSummary, now: number): string {
  const lines: string[] = [];
  if (summary.todayCount > 0) lines.push(`${summary.todayCount} idag`);
  if (summary.last) {
    const ts = summary.last.endTimestamp ?? summary.last.timestamp;
    lines.push(`${type === 'sleep' ? 'Vaknade' : 'Senast'} ${formatLastSeen(ts, now)}`);
  }
  return lines.join('\n') || 'Inget registrerat';
}

export function HomeScreen() {
  const { events, activeSleep, logNow, toggleSleep, cancelSleep, removeEvent } = useEvents();
  const { dogs, selectedDog } = useDog();
  // Med flera hundar visas vilken hund en registrering gällde, så att man ser att rätt hund valts.
  const dogSuffix = dogs.length > 1 && selectedDog ? ` · ${selectedDog.name}` : '';
  const now = useNow(activeSleep ? 1000 : 30_000);
  const summary = useMemo(() => summarizeByType(events, now), [events, now]);

  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const showFeedback = useCallback((next: Feedback) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setFeedback(next);
    timeoutRef.current = setTimeout(() => setFeedback(null), FEEDBACK_MS);
  }, []);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    [],
  );

  const handlePress = (type: EventType) => {
    if (type === 'sleep') {
      const saved = toggleSleep();
      if (saved?.endTimestamp !== undefined) {
        showFeedback({
          message: `Sömn sparad · ${formatDuration(saved.endTimestamp - saved.timestamp)}${dogSuffix}`,
        });
      } else {
        showFeedback({ message: `Sovtimer startad${dogSuffix}` });
      }
      return;
    }
    const saved = logNow(type);
    showFeedback({
      message: `${EVENT_META[type].label} sparad ${formatClock(saved.timestamp)}${dogSuffix}`,
      undoId: saved.id,
    });
  };

  const handleUndo = () => {
    if (feedback?.undoId) removeEvent(feedback.undoId);
    setFeedback(null);
  };

  const handleCancelSleep = () => {
    Alert.alert('Avbryt sömn?', 'Ingen sömnperiod sparas.', [
      { text: 'Fortsätt', style: 'cancel' },
      {
        text: 'Avbryt sömn',
        style: 'destructive',
        onPress: () => {
          cancelSleep();
          setFeedback(null);
        },
      },
    ]);
  };

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Idag" subtitle={formatLongDate(now)} />
        <DogSwitcher />
        <View style={styles.body}>
          <HomeDogCard now={now} />
          {activeSleep ? <SleepBanner startedAt={activeSleep.startedAt} onCancel={handleCancelSleep} /> : null}

          <View style={styles.grid}>
            {ACTION_ORDER.map((type) => {
              const isSleeping = type === 'sleep' && activeSleep !== null;
              return (
                <ActionButton
                  key={type}
                  type={type}
                  active={isSleeping}
                  label={isSleeping ? 'Sover…' : undefined}
                  subtitle={
                    isSleeping && activeSleep
                      ? `${formatTimer(now - activeSleep.startedAt)}\nTryck för att vakna`
                      : buildSubtitle(type, summary[type], now)
                  }
                  onPress={() => handlePress(type)}
                />
              );
            })}
          </View>

          {/* Fast höjd så att layouten inte hoppar när bekräftelsen visas/döljs */}
          <View style={styles.feedbackSlot}>
            {feedback ? <FeedbackBar message={feedback.message} onUndo={feedback.undoId ? handleUndo : undefined} /> : null}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: spacing.xxl },
  body: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  feedbackSlot: { minHeight: 52, marginTop: spacing.lg, justifyContent: 'center' },
});
