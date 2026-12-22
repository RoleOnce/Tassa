import React, { useMemo, useState } from 'react';
import { Pressable, SectionList, StyleSheet, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useDog } from '../context/DogContext';
import { useEvents } from '../context/EventsContext';
import { EmptyState } from '../components/common/EmptyState';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { DogSwitcher } from '../components/dog/DogSwitcher';
import { DayHeader } from '../components/history/DayHeader';
import { EventFormModal } from '../components/history/EventFormModal';
import { EventRow } from '../components/history/EventRow';
import { radius, spacing, type Theme } from '../theme';
import type { DogEvent, EventDraft } from '../types';
import { groupEventsByDay } from '../utils/grouping';
import { useStyles, useTheme } from '../context/ThemeContext';

interface EditorState {
  visible: boolean;
  event: DogEvent | null;
}

export function HistoryScreen() {
  const styles = useStyles(makeStyles);
  const { colors } = useTheme();
  const { events, addEvent, updateEvent, removeEvent } = useEvents();
  const { dogs, selectedDog } = useDog();
  const dogPrefix = dogs.length > 1 && selectedDog ? `${selectedDog.name} · ` : '';
  const [editor, setEditor] = useState<EditorState>({ visible: false, event: null });
  const sections = useMemo(() => groupEventsByDay(events), [events]);

  const openNew = () => setEditor({ visible: true, event: null });
  const openEdit = (event: DogEvent) => setEditor({ visible: true, event });
  const close = () => setEditor((prev) => ({ ...prev, visible: false }));

  const handleSave = (draft: EventDraft, id?: string) => {
    if (id) updateEvent(id, draft);
    else addEvent(draft);
    close();
  };

  const handleDelete = (id: string) => {
    removeEvent(id);
    close();
  };

  return (
    <ScreenContainer>
      <ScreenHeader
        title="Historik"
        subtitle={events.length > 0 ? `${dogPrefix}Tryck på en post för att redigera` : dogPrefix ? selectedDog?.name : undefined}
        right={
          <Pressable
            onPress={openNew}
            accessibilityRole="button"
            accessibilityLabel="Lägg till händelse manuellt"
            style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
          >
            <MaterialCommunityIcons name="plus" size={20} color={colors.inverse} />
            <Text style={styles.addLabel}>Lägg till</Text>
          </Pressable>
        }
      />

      <DogSwitcher />

      <SectionList
        sections={sections}
        keyExtractor={(event) => event.id}
        renderItem={({ item }) => <EventRow event={item} onPress={openEdit} />}
        renderSectionHeader={({ section }) => <DayHeader title={section.title} count={section.data.length} />}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon="history"
            title={dogPrefix ? `Ingen historik för ${selectedDog?.name} än` : 'Ingen historik än'}
            message="Registrera en händelse på startsidan, eller lägg till en manuellt med knappen ovan."
          />
        }
      />

      <EventFormModal
        visible={editor.visible}
        event={editor.event}
        onClose={close}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </ScreenContainer>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  list: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.text,
    paddingVertical: 10,
    paddingLeft: 12,
    paddingRight: 16,
    borderRadius: radius.pill,
  },
  addLabel: { color: colors.inverse, fontSize: 15, fontWeight: '600' },
  pressed: { opacity: 0.75 },
});
