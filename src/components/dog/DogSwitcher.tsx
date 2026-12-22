import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useDog } from '../../context/DogContext';
import { useEvents } from '../../context/EventsContext';
import { accentColor, radius, spacing, type Theme } from '../../theme';
import { DogAvatar } from './DogAvatar';
import { DogFormModal } from './DogFormModal';
import { useStyles, useTheme } from '../../context/ThemeContext';

interface Props {
  /** Visa även med bara en hund (på Hund-fliken, så att man kan lägga till fler). */
  alwaysShow?: boolean;
}

/**
 * Rad med en knapp per hund – välj vilken hund Hem, Historik, Mönster och Hund visar.
 * Visar en måne på hundar som sover just nu och en "Lägg till"-knapp för fler hundar.
 */
export function DogSwitcher({ alwaysShow = false }: Props) {
  const { colors } = useTheme();
  const styles = useStyles(makeStyles);
  const { dogs, selectedDog, selectDog, addDog } = useDog();
  const { sleepingDogIds, strollingDogIds } = useEvents();
  const [adding, setAdding] = useState(false);

  if (dogs.length === 0 || (dogs.length < 2 && !alwaysShow)) return null;

  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
        accessibilityRole="tablist"
      >
        {dogs.map((dog) => {
          const selected = dog.id === selectedDog?.id;
          const accent = accentColor(dog.accent);
          const sleeping = sleepingDogIds.includes(dog.id);
          const strolling = strollingDogIds.includes(dog.id);
          return (
            <Pressable
              key={dog.id}
              onPress={() => selectDog(dog.id)}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              accessibilityLabel={`${dog.name}${sleeping ? ', sover' : ''}${strolling ? ', är på promenad' : ''}`}
              style={[styles.chip, selected ? { backgroundColor: accent } : styles.chipIdle]}
            >
              <View style={[styles.avatarRing, selected && styles.avatarRingSelected]}>
                <DogAvatar photoUri={dog.photoUri} size={28} accent={accent} />
              </View>
              <Text style={[styles.name, selected && styles.nameSelected]} numberOfLines={1}>
                {dog.name}
              </Text>
              {strolling ? (
                <MaterialCommunityIcons name="map-marker-path" size={16} color={selected ? '#FFFFFF' : accent} />
              ) : null}
              {sleeping ? (
                <MaterialCommunityIcons name="sleep" size={16} color={selected ? '#FFFFFF' : accent} />
              ) : null}
            </Pressable>
          );
        })}

        <Pressable
          onPress={() => setAdding(true)}
          accessibilityRole="button"
          accessibilityLabel="Lägg till en hund"
          style={[styles.chip, styles.addChip]}
        >
          <MaterialCommunityIcons name="plus" size={20} color={colors.textMuted} />
          <Text style={styles.addLabel}>Lägg till hund</Text>
        </Pressable>
      </ScrollView>

      <DogFormModal
        visible={adding}
        dog={null}
        onClose={() => setAdding(false)}
        onSave={(draft) => {
          addDog(draft);
          setAdding(false);
        }}
      />
    </View>
  );
}

const makeStyles = ({ colors, shadow }: Theme) =>
  StyleSheet.create({
  row: { paddingHorizontal: spacing.xl, paddingVertical: spacing.sm, gap: spacing.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: 6,
    paddingLeft: 6,
    paddingRight: 14,
    borderRadius: radius.pill,
  },
  chipIdle: { backgroundColor: colors.surface, ...shadow.card },
  avatarRing: { borderRadius: 18, padding: 2, backgroundColor: 'transparent' },
  avatarRingSelected: { backgroundColor: 'rgba(255,255,255,0.9)' },
  name: { fontSize: 15, fontWeight: '700', color: colors.text, maxWidth: 120 },
  nameSelected: { color: '#FFFFFF' },
  addChip: { backgroundColor: colors.border, paddingLeft: 12 },
  addLabel: { fontSize: 14, fontWeight: '600', color: colors.textMuted },
});
