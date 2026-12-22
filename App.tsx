import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DogProvider, useDog } from './src/context/DogContext';
import { EventsProvider, useEvents } from './src/context/EventsContext';
import { ThemeProvider, useStyles, useTheme, useThemeMode } from './src/context/ThemeContext';
import { TabNavigator } from './src/navigation/TabNavigator';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import type { Theme } from './src/theme';

/**
 * Visar en laddare tills sparad data har lästs in, därefter introduktionen för nya användare
 * (ingen hund, ingen historik och introduktionen inte avklarad) eller själva appen.
 * Den som redan loggat något ser aldrig introduktionen.
 */
function Root() {
  const { colors, isDark } = useTheme();
  const styles = useStyles(makeStyles);
  const { ready: themeReady } = useThemeMode();
  const { ready: eventsReady, totalEventCount } = useEvents();
  const { ready: dogReady, dogs, onboarded } = useDog();

  if (!themeReady || !eventsReady || !dogReady) {
    return (
      <View style={styles.loading}>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <ActivityIndicator color={colors.textMuted} />
      </View>
    );
  }

  const isNewUser = !onboarded && dogs.length === 0 && totalEventCount === 0;
  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      {isNewUser ? <OnboardingScreen /> : <TabNavigator />}
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <DogProvider>
          <EventsProvider>
            <Root />
          </EventsProvider>
        </DogProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  });
