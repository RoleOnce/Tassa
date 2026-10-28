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
  View,
} from 'react-native';
import { Button } from '../common/Button';
import { colors, radius, spacing } from '../../theme';
import type { DogEvent, EventDraft, EventType } from '../../types';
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

const DEFAULT_SLEEP_MS = 60 * MS_PER_MINUTE;
/** Tillåt någon minuts marginal så att "nu" inte räknas som framtid. */
const FUTURE_TOLERANCE_MS = 2 * MS_PER_MINUTE;

function validate(type: EventType, start: number, end: number): string | null {
  const limit = Date.now() + FUTURE_TOLERANCE_MS;
  if (start > limit) return 'Tiden kan inte ligga i framtiden.';
  if (type === 'sleep') {
    if (end <= start) return 'Sluttiden måste vara efter starttiden.';
    if (end > limit) return 'Sluttiden kan inte ligga i framtiden.';
  }
  return null;
}

export function EventFormModal({ visible, event, onClose, onSave, onDelete }: Props) {
  const [type, setType] = useState<EventType>('walk');
  const [start, setStart] = useState(Date.now());
  const [end, setEnd] = useState(Date.now());

  // Fyll i formuläret varje gång det öppnas.
  useEffect(() => {
    if (!visible) return;
    const now = Date.now();
    if (event) {
      setType(event.type);
      setStart(event.timestamp);
      setEnd(event.endTimestamp ?? event.timestamp + DEFAULT_SLEEP_MS);
    } else {
      setType('walk');
      setStart(now);
      setEnd(now);
    }
  }, [visible, event]);

  const handleTypeChange = (next: EventType) => {
    setType(next);
    // Gör om till en rimlig sömnperiod om slutet inte ligger efter början.
    if (next === 'sleep' && end <= start) {
      setEnd(start);
      setStart(start - DEFAULT_SLEEP_MS);
    }
  };

  const isSleep = type === 'sleep';
  const error = validate(type, start, end);

  const handleSave = () => {
    if (error) return;
    const draft: EventDraft = isSleep
      ? { type, timestamp: start, endTimestamp: end }
      : { type, timestamp: start };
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
            <Text style={styles.title}>{event ? 'Redigera händelse' : 'Lägg till händelse'}</Text>

            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.form}>
              <TypeSelector value={type} onChange={handleTypeChange} />

              <DateTimeField label={isSleep ? 'Somnade' : 'Tidpunkt'} value={start} onChange={setStart} />
              {isSleep ? <DateTimeField label="Vaknade" value={end} onChange={setEnd} /> : null}

              {isSleep && !error ? (
                <Text style={styles.hint}>Sömnlängd: {formatDuration(end - start)}</Text>
              ) : null}
              {error ? <Text style={styles.error}>{error}</Text> : null}

              <View style={styles.actions}>
                <Button label="Spara" onPress={handleSave} disabled={error !== null} />
                <Button label="Avbryt" variant="secondary" onPress={onClose} />
                {event ? <Button label="Ta bort" variant="danger" icon="trash-can-outline" onPress={handleDelete} /> : null}
              </View>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: colors.overlay },
  backdropTouch: { flex: 1 },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
    maxHeight: '90%',
  },
  handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: colors.border, marginBottom: spacing.lg },
  title: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: spacing.lg },
  form: { gap: spacing.xl },
  hint: { fontSize: 14, color: colors.textMuted, textAlign: 'center' },
  error: { fontSize: 14, color: colors.danger, textAlign: 'center' },
  actions: { gap: spacing.sm, marginTop: spacing.sm },
});
