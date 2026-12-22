import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useDog } from '../../context/DogContext';
import { useEvents } from '../../context/EventsContext';
import { accentColor, radius, spacing, type Theme } from '../../theme';
import { isPuppy } from '../../utils/dogAge';
import { getGuideState } from '../../utils/guide';
import { DogAvatar } from '../dog/DogAvatar';
import { useStyles, useTheme } from '../../context/ThemeContext';

/**
 * Kort på startsidan för den valda hunden:
 *  - utan hundprofil: uppmaning att lägga till hund
 *  - för valp under ett år: veckans valpinformation
 */
export function HomeDogCard({ now }: { now: number }) {
  const { colors } = useTheme();
  const styles = useStyles(makeStyles);
  const { selectedDog: dog } = useDog();
  const { totalEventCount } = useEvents();
  const navigation = useNavigation<{ navigate: (screen: string) => void }>();
  const goToDog = () => navigation.navigate('Dog');

  if (!dog) {
    return (
      <Pressable
        onPress={goToDog}
        accessibilityRole="button"
        accessibilityLabel="Lägg till din hund"
        style={({ pressed }: { pressed: boolean }) => [styles.card, pressed && styles.pressed]}
      >
        <View style={styles.addIcon}>
          <MaterialCommunityIcons name="plus" size={26} color={colors.text} />
        </View>
        <View style={styles.texts}>
          <Text style={styles.title}>Lägg till din hund</Text>
          <Text style={styles.subtitle}>
            {totalEventCount > 0
              ? 'Det du redan loggat kopplas till den första hunden du lägger till.'
              : 'Få veckovis valpinformation anpassad efter ras.'}
          </Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={22} color={colors.textMuted} />
      </Pressable>
    );
  }

  const guide = getGuideState(dog, now);
  if (!guide || !isPuppy(guide.age)) return null;

  return (
    <Pressable
      onPress={goToDog}
      accessibilityRole="button"
      accessibilityLabel={`${dog.name} är nu ${guide.age.label}. Öppna valpguiden.`}
      style={({ pressed }: { pressed: boolean }) => [styles.card, pressed && styles.pressed]}
    >
      <DogAvatar photoUri={dog.photoUri} size={52} accent={accentColor(dog.accent)} />
      <View style={styles.texts}>
        <Text style={styles.title}>
          {dog.name} är nu {guide.age.label}!
        </Text>
        <Text style={styles.subtitle} numberOfLines={2}>
          {guide.currentCard.theme} – läs veckans valpinformation
        </Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={22} color={colors.textMuted} />
    </Pressable>
  );
}

const makeStyles = ({ colors, shadow }: Theme) =>
  StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  pressed: { opacity: 0.8 },
  addIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texts: { flex: 1 },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 13, color: colors.textMuted, marginTop: 2, lineHeight: 18 },
});
