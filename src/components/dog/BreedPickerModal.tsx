import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GROUP_LABELS, SIZE_INFO, searchBreeds, type Breed } from '../../data/breeds';
import { radius, spacing, type Theme } from '../../theme';
import { BREED_MIXED, BREED_OTHER } from '../../types/dog';
import { useStyles, useTheme } from '../../context/ThemeContext';

export type BreedChoice =
  | { kind: 'breed'; breed: Breed }
  | { kind: typeof BREED_MIXED }
  | { kind: typeof BREED_OTHER };

interface Props {
  visible: boolean;
  selectedId: string | undefined;
  onClose: () => void;
  onSelect: (choice: BreedChoice) => void;
}

interface Row {
  key: string;
  title: string;
  subtitle?: string;
  choice: BreedChoice;
}

const SPECIAL_ROWS: Row[] = [
  { key: BREED_MIXED, title: 'Blandras', subtitle: 'Välj storlek själv', choice: { kind: BREED_MIXED } },
  { key: BREED_OTHER, title: 'Annan ras', subtitle: 'Rasen finns inte i listan – välj storlek själv', choice: { kind: BREED_OTHER } },
];

export function BreedPickerModal({ visible, selectedId, onClose, onSelect }: Props) {
  const { colors } = useTheme();
  const styles = useStyles(makeStyles);
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (visible) setQuery('');
  }, [visible]);

  const rows = useMemo<Row[]>(() => {
    const breeds = searchBreeds(query).map<Row>((breed) => ({
      key: breed.id,
      title: breed.name,
      subtitle: `${SIZE_INFO[breed.size].label} · ${GROUP_LABELS[breed.group]}`,
      choice: { kind: 'breed', breed },
    }));
    // Särskilda val överst när man inte söker, annars sist så att de alltid går att nå.
    return query.trim() ? [...breeds, ...SPECIAL_ROWS] : [...SPECIAL_ROWS, ...breeds];
  }, [query]);

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.container, { paddingTop: insets.top + spacing.sm, paddingBottom: insets.bottom }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Välj ras</Text>
          <Pressable onPress={onClose} hitSlop={12} accessibilityRole="button" accessibilityLabel="Stäng">
            <Text style={styles.close}>Stäng</Text>
          </Pressable>
        </View>

        <View style={styles.searchBox}>
          <MaterialCommunityIcons name="magnify" size={20} color={colors.textMuted} />
          <TextInput
            style={styles.search}
            value={query}
            onChangeText={setQuery}
            placeholder="Sök ras"
            placeholderTextColor={colors.textMuted}
            autoCorrect={false}
            autoCapitalize="none"
            accessibilityLabel="Sök ras"
          />
        </View>

        <FlatList
          data={rows}
          keyExtractor={(row: Row) => row.key}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.list}
          renderItem={({ item }: { item: Row }) => {
            const selected = item.key === selectedId;
            return (
              <Pressable
                onPress={() => onSelect(item.choice)}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={({ pressed }: { pressed: boolean }) => [styles.row, pressed && styles.pressed]}
              >
                <View style={styles.texts}>
                  <Text style={styles.rowTitle}>{item.title}</Text>
                  {item.subtitle ? <Text style={styles.rowSubtitle}>{item.subtitle}</Text> : null}
                </View>
                {selected ? <MaterialCommunityIcons name="check" size={22} color={colors.text} /> : null}
              </Pressable>
            );
          }}
        />
      </View>
    </Modal>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  title: { fontSize: 22, fontWeight: '700', color: colors.text },
  close: { fontSize: 16, fontWeight: '600', color: colors.textMuted },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginHorizontal: spacing.xl,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
  },
  search: { flex: 1, height: 46, fontSize: 16, color: colors.text },
  list: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  pressed: { opacity: 0.6 },
  texts: { flex: 1 },
  rowTitle: { fontSize: 16, fontWeight: '600', color: colors.text },
  rowSubtitle: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
});
