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
import { TimerBanner } from '../components/home/TimerBanner';
import { spacing, type Theme } from '../theme';
import { isTimerType, type EventType, type TimerType } from '../types';
import { summarizeByType, type TypeSummary } from '../utils/summary';
import { formatClock, formatDuration, formatLastSeen, formatLongDate, formatTimer } from '../utils/time';
import { useStyles } from '../context/ThemeContext';

const ACTION_ORDER: EventType[] = ['walk', 'poop', 'meal', 'stroll', 'sleep'];

/** Texter för de två timerknapparna. */
const TIMER_TEXT: Record<TimerType, { running: string; hint: string; started: string; saved: string; cancelTitle: string; cancelConfirm: string }> = {
  sleep: {
    running: 'Sover…',
    hint: 'Tryck för att vakna',
    started: 'Sovtimer startad',
    saved: 'Sömn sparad',
    cancelTitle: 'Avbryt sömn?',
    cancelConfirm: 'Avbryt sömn',
  },
  stroll: {
    running: 'På promenad…',
    hint: 'Tryck för att avsluta',
    started: 'Promenad startad',
    saved: 'Promenad sparad',
    cancelTitle: 'Avbryt promenad?',
    cancelConfirm: 'Avbryt promenad',
  },
};
const FEEDBACK_MS = 5000;

interface Feedback {
  message: string;
  undoId?: string;
}

function buildSubtitle(type: EventType, summary: TypeSummary, now: number): string {
  const lines: string[] = [];
  if (summary.todayCount > 0) lines.push(`${summary.todayCount} idag`);
  if (type === 'stroll' && summary.todayDurationMs > 0) {
    lines[lines.length - 1] = `${summary.todayCount} idag · ${formatDuration(summary.todayDurationMs)}`;
  }
  if (summary.last) {
    const ts = summary.last.endTimestamp ?? summary.last.timestamp;
    lines.push(`${type === 'sleep' ? 'Vaknade' : 'Senast'} ${formatLastSeen(ts, now)}`);
  }
  return lines.join('\n') || 'Inget registrerat';
}

export function HomeScreen() {
  const styles = useStyles(makeStyles);
  const { events, activeSleep, activeStroll, logNow, toggleTimer, cancelTimer, removeEvent } = useEvents();
  const { dogs, selectedDog } = useDog();
  // Med flera hundar visas vilken hund en registrering gällde, så att man ser att rätt hund valts.
  const dogSuffix = dogs.length > 1 && selectedDog ? ` · ${selectedDog.name}` : '';
  const now = useNow(activeSleep || activeStroll ? 1000 : 30_000);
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
    if (isTimerType(type)) {
      const text = TIMER_TEXT[type];
      const saved = toggleTimer(type);
      if (saved?.endTimestamp !== undefined) {
        showFeedback({ message: `${text.saved} · ${formatDuration(saved.endTimestamp - saved.timestamp)}${dogSuffix}` });
      } else {
        showFeedback({ message: `${text.started}${dogSuffix}` });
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

  const handleCancelTimer = (type: TimerType) => {
    const text = TIMER_TEXT[type];
    Alert.alert(text.cancelTitle, 'Inget sparas.', [
      { text: 'Fortsätt', style: 'cancel' },
      {
        text: text.cancelConfirm,
        style: 'destructive',
        onPress: () => {
          cancelTimer(type);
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
          {activeStroll ? (
            <TimerBanner type="stroll" startedAt={activeStroll.startedAt} onCancel={() => handleCancelTimer('stroll')} />
          ) : null}
          {activeSleep ? (
            <TimerBanner type="sleep" startedAt={activeSleep.startedAt} onCancel={() => handleCancelTimer('sleep')} />
          ) : null}

          <View style={styles.grid}>
            {ACTION_ORDER.map((type) => {
              const active = type === 'sleep' ? activeSleep : type === 'stroll' ? activeStroll : null;
              const running = isTimerType(type) && active !== null;
              return (
                <ActionButton
                  key={type}
                  type={type}
                  active={running}
                  wide={type === 'sleep'}
                  label={running && isTimerType(type) ? TIMER_TEXT[type].running : undefined}
                  subtitle={
                    running && active && isTimerType(type)
                      ? `${formatTimer(now - active.startedAt)}\n${TIMER_TEXT[type].hint}`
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

const makeStyles = (_theme: Theme) =>
  StyleSheet.create({
  content: { paddingBottom: spacing.xxl },
  body: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  feedbackSlot: { minHeight: 52, marginTop: spacing.lg, justifyContent: 'center' },
});
