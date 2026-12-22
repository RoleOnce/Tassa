import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GROUP_LABELS, SIZE_INFO, findBreed } from '../../data/breeds';
import { accentColor, radius, spacing, type Theme } from '../../theme';
import { BREED_MIXED, BREED_OTHER, type DogProfile } from '../../types/dog';
import { dateKeyToTimestamp, type DogAge } from '../../utils/dogAge';
import { formatFullDate } from '../../utils/time';
import { DogAvatar } from './DogAvatar';
import { useStyles } from '../../context/ThemeContext';

export function breedDisplayName(dog: DogProfile): string {
  if (dog.breedId === BREED_MIXED) return dog.breedName ? `Blandras (${dog.breedName})` : 'Blandras';
  if (dog.breedId === BREED_OTHER) return dog.breedName || 'Annan ras';
  return findBreed(dog.breedId)?.name ?? dog.breedName ?? 'Okänd ras';
}

function InfoRow({ label, value }: { label: string; value: string }) {
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

interface Props {
  dog: DogProfile;
  age: DogAge | null;
}

/** Hundens bild, namn, ålder och sparade uppgifter. */
export function DogHeaderCard({ dog, age }: Props) {
  const styles = useStyles(makeStyles);
  const birthTs = dateKeyToTimestamp(dog.birthDate);
  const homeTs = dateKeyToTimestamp(dog.homeDate);

  const rows: [string, string][] = [];
  rows.push(['Ras', breedDisplayName(dog)]);
  rows.push(['Storlek', `${SIZE_INFO[dog.size].label} (${SIZE_INFO[dog.size].weight})`]);
  if (dog.group !== 'other') rows.push(['Typ', GROUP_LABELS[dog.group]]);
  if (dog.color) rows.push(['Färg', dog.color]);
  if (dog.sex) rows.push(['Kön', dog.sex === 'female' ? 'Tik' : 'Hane']);
  if (dog.neutered !== undefined) rows.push(['Kastrerad/steriliserad', dog.neutered ? 'Ja' : 'Nej']);
  if (dog.weightKg !== undefined) rows.push(['Vikt', `${String(dog.weightKg).replace('.', ',')} kg`]);
  if (homeTs !== null) rows.push(['Hemkomst', formatFullDate(homeTs)]);
  if (dog.chipNumber) rows.push(['Chipnummer', dog.chipNumber]);
  if (dog.breeder) rows.push(['Uppfödare', dog.breeder]);
  if (dog.vet) rows.push(['Veterinär', dog.vet]);
  if (dog.insurance) rows.push(['Försäkring', dog.insurance]);
  if (dog.notes) rows.push(['Anteckningar', dog.notes]);

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <DogAvatar photoUri={dog.photoUri} size={88} accent={accentColor(dog.accent)} />
        <View style={styles.texts}>
          <Text style={styles.name} numberOfLines={1}>
            {dog.name}
          </Text>
          <Text style={styles.age}>{age ? age.label : 'Ålder okänd'}</Text>
          {birthTs !== null ? <Text style={styles.birth}>Född {formatFullDate(birthTs)}</Text> : null}
        </View>
      </View>
      <View style={styles.rows}>
        {rows.map(([label, value]) => (
          <InfoRow key={label} label={label} value={value} />
        ))}
      </View>
    </View>
  );
}

const makeStyles = ({ colors, shadow }: Theme) =>
  StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.lg, ...shadow.card },
  top: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  texts: { flex: 1 },
  name: { fontSize: 26, fontWeight: '700', color: colors.text, letterSpacing: -0.4 },
  age: { fontSize: 17, fontWeight: '600', color: colors.text, marginTop: 2 },
  birth: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  rows: { gap: spacing.sm },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.lg,
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  infoLabel: { fontSize: 14, color: colors.textMuted },
  infoValue: { flex: 1, textAlign: 'right', fontSize: 14, fontWeight: '600', color: colors.text },
});
