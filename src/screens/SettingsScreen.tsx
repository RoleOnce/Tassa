import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ChipSelect, type ChipOption } from '../components/common/ChipSelect';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { useStyles, useThemeMode } from '../context/ThemeContext';
import type { ThemeMode } from '../storage/settingsStorage';
import { spacing, radius, type Theme } from '../theme';

const MODE_OPTIONS: ChipOption<ThemeMode>[] = [
  { value: 'system', label: 'Följ telefonen' },
  { value: 'light', label: 'Ljust' },
  { value: 'dark', label: 'Mörkt' },
];

const MODE_HELP: Record<ThemeMode, string> = {
  system: 'Appen byter automatiskt mellan ljust och mörkt, precis som telefonen gör.',
  light: 'Appen är alltid ljus, oavsett telefonens inställning.',
  dark: 'Appen är alltid mörk, oavsett telefonens inställning.',
};

export function SettingsScreen() {
  const styles = useStyles(makeStyles);
  const { mode, setMode } = useThemeMode();

  return (
    <ScreenContainer>
      <ScreenHeader title="Inställningar" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Utseende</Text>
          <ChipSelect options={MODE_OPTIONS} value={mode} onChange={(next) => next && setMode(next)} />
          <Text style={styles.help}>{MODE_HELP[mode]}</Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const makeStyles = ({ colors, shadow }: Theme) =>
  StyleSheet.create({
    content: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.lg },
    card: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      padding: spacing.lg,
      gap: spacing.md,
      ...shadow.card,
    },
    cardTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
    help: { fontSize: 14, lineHeight: 20, color: colors.textMuted },
  });
