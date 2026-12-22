import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Button } from '../common/Button';
import { useStyles, useTheme } from '../../context/ThemeContext';
import { radius, spacing, type Theme } from '../../theme';
import { NOTE_MAX_LENGTH, isTimerType, type DogEvent, type EventDraft, type EventType } from '../../types';
import { MS_PER_MINUTE, formatDuration } from '../../utils/time';
import { DateTimeField } from './DateTimeField';
import { TypeSelector } from './TypeSelector';

interface Props {
  visible: boolean;
  /** Händelse som redigeras. null = ny, manuell händelse. */
  event: DogEvent | null;
  onClose: () => void;
  onSave: (draft: EventDraft, id?: string) => void;
  onDelete: (id: string) => void;
}

/** Standardlängd när en vanlig händelse görs om till sömn eller promenad. */
const DEFAULT_DURATION_MS: Record<'sleep' | 'stroll', number> = {
  sleep: 60 * MS_PER_MINUTE,
  stroll: 30 * MS_PER_MINUTE,
};
/** Tillåt någon minuts marginal så att "nu" inte räknas som framtid. */
const FUTURE_TOLERANCE_MS = 2 * MS_PER_MINUTE;

const LABELS: Record<'sleep' | 'stroll', { start: string; end: string; length: string }> = {
  sleep: { start: 'Somnade', end: 'Vaknade', length: 'Sömnlängd' },
  stroll: { start: 'Gick ut', end: 'Kom hem', length: 'Promenadlängd' },
};

function validate(type: EventType, start: number, end: number): string | null {
  const limit = Date.now() + FUTURE_TOLERANCE_MS;
  if (start > limit) return 'Tiden kan inte ligga i framtiden.';
  if (isTimerType(type)) {
    if (end <= start) return 'Sluttiden måste vara efter starttiden.';
    if (end > limit) return 'Sluttiden kan inte ligga i framtiden.';
  }
  return null;
}

export function EventFormModal({ visible, event, onClose, onSave, onDelete }: Props) {
  const styles = useStyles(makeStyles);
  const { colors } = useTheme();
  const [type, setType] = useState<EventType>('walk');
  const [start, setStart] = useState(Date.now());
  const [end, setEnd] = useState(Date.now());
  const [note, setNote] = useState('');

  // Fyll i formuläret varje gång det öppnas.
  useEffect(() => {
    if (!visible) return;
    const now = Date.now();
    if (event) {
      setType(event.type);
      setStart(event.timestamp);
      const fallback = isTimerType(event.type) ? DEFAULT_DURATION_MS[event.type] : DEFAULT_DURATION_MS.sleep;
      setEnd(event.endTimestamp ?? event.timestamp + fallback);
      setNote(event.note ?? '');
    } else {
      setType('walk');
      setStart(now);
      setEnd(now);
      setNote('');
    }
  }, [visible, event]);

  const handleTypeChange = (next: EventType) => {
    setType(next);
    // Gör om till en rimlig period om slutet inte ligger efter början.
    if (isTimerType(next) && end <= start) {
      setEnd(start);
      setStart(start - DEFAULT_DURATION_MS[next]);
    }
  };

  const timer = isTimerType(type) ? type : null;
  const error = validate(type, start, end);

  const handleSave = () => {
    if (error) return;
    const trimmed = note.trim();
    const draft: EventDraft = {
      type,
      timestamp: start,
      ...(timer ? { endTimestamp: end } : {}),
      ...(trimmed ? { note: trimmed } : {}),
    };
    onSave(draft, event?.id);
  };

  const handleDelete = () => {
    if (!event) return;
    Alert.alert('Ta bort händelse?', 'Det går inte att ångra.', [
      { text: 'Avbryt', style: 'cancel' },
      { text: 'Ta bort', style: 'destructive', onPress: () => onDelete(event.id) },
    ]);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable style={styles.backdropTouch} onPress={onClose} accessibilityLabel="Stäng" />
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.sheet}>
            <View style={styles.handle} />
            <View style={styles.titleRow}>
              <Text style={styles.title}>{event ? 'Redigera händelse' : 'Lägg till händelse'}</Text>
              {event ? (
                <Pressable
                  onPress={handleDelete}
                  accessibilityRole="button"
                  accessibilityLabel="Ta bort händelsen"
                  hitSlop={8}
                  style={({ pressed }: { pressed: boolean }) => [styles.deleteButton, pressed && styles.pressed]}
                >
                  <MaterialCommunityIcons name="trash-can-outline" size={18} color={colors.danger} />
                  <Text style={styles.deleteLabel}>Ta bort</Text>
                </Pressable>
              ) : null}
            </View>

            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.form} style={styles.scroll}>
              <TypeSelector value={type} onChange={handleTypeChange} />

              <DateTimeField label={timer ? LABELS[timer].start : 'Tidpunkt'} value={start} onChange={setStart} />
              {timer ? <DateTimeField label={LABELS[timer].end} value={end} onChange={setEnd} /> : null}

              {timer && !error ? (
                <Text style={styles.hint}>
                  {LABELS[timer].length}: {formatDuration(end - start)}
                </Text>
              ) : null}
              {error ? <Text style={styles.error}>{error}</Text> : null}

              <View style={styles.noteField}>
                <Text style={styles.noteLabel}>Anteckning</Text>
                <TextInput
                  value={note}
                  onChangeText={setNote}
                  placeholder="T.ex. mjuk bajs, mötte en annan hund … (valfritt)"
                  placeholderTextColor={colors.textMuted}
                  multiline
                  maxLength={NOTE_MAX_LENGTH}
                  textAlignVertical="top"
                  accessibilityLabel="Anteckning"
                  style={styles.noteInput}
                />
                {note.length > NOTE_MAX_LENGTH - 100 ? (
                  <Text style={styles.counter}>
                    {note.length}/{NOTE_MAX_LENGTH}
                  </Text>
                ) : null}
              </View>
            </ScrollView>

            {/* Knapparna ligger utanför rullningen så att de alltid syns. */}
            <View style={styles.actions}>
              <Button label="Spara" onPress={handleSave} disabled={error !== null} />
              <Button label="Avbryt" variant="secondary" onPress={onClose} />
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: colors.overlay },
    backdropTouch: { flex: 1 },
    sheet: {
      backgroundColor: colors.surface,
      borderTopLeftRadius: radius.lg,
      borderTopRightRadius: radius.lg,
      paddingTop: spacing.md,
      paddingHorizontal: spacing.xl,
      paddingBottom: spacing.xxl,
      maxHeight: '92%',
    },
    handle: {
      alignSelf: 'center',
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.border,
      marginBottom: spacing.lg,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.md,
      marginBottom: spacing.lg,
    },
    title: { flex: 1, fontSize: 22, fontWeight: '700', color: colors.text },
    deleteButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: radius.pill,
      borderWidth: 1,
      borderColor: colors.danger,
    },
    deleteLabel: { fontSize: 14, fontWeight: '600', color: colors.danger },
    pressed: { opacity: 0.6 },
    scroll: { flexGrow: 0 },
    form: { gap: spacing.xl, paddingBottom: spacing.lg },
    hint: { fontSize: 14, color: colors.textMuted, textAlign: 'center' },
    error: { fontSize: 14, color: colors.danger, textAlign: 'center' },
    noteField: { gap: spacing.sm },
    noteLabel: { fontSize: 14, fontWeight: '600', color: colors.textMuted },
    noteInput: {
      minHeight: 84,
      maxHeight: 160,
      backgroundColor: colors.background,
      borderRadius: radius.md,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      fontSize: 16,
      lineHeight: 22,
      color: colors.text,
    },
    counter: { fontSize: 12, color: colors.textMuted, textAlign: 'right' },
    actions: { gap: spacing.sm, paddingTop: spacing.sm },
  });
