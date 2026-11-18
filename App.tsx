import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DogProvider, useDog } from './src/context/DogContext';
import { EventsProvider, useEvents } from './src/context/EventsContext';
import { TabNavigator } from './src/navigation/TabNavigator';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { colors } from './src/theme';

/**
 * Visar en laddare tills sparad data har lästs in, därefter introduktionen för nya användare
 * (ingen hund, ingen historik och introduktionen inte avklarad) eller själva appen.
 * Den som redan loggat något ser aldrig introduktionen.
 */
function Root() {
  const { ready: eventsReady, totalEventCount } = useEvents();
  const { ready: dogReady, dogs, onboarded } = useDog();

  if (!eventsReady || !dogReady) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.textMuted} />
      </View>
    );
  }

  const isNewUser = !onboarded && dogs.length === 0 && totalEventCount === 0;
  return isNewUser ? <OnboardingScreen /> : <TabNavigator />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <DogProvider>
        <EventsProvider>
          <StatusBar style="dark" />
          <Root />
        </EventsProvider>
      </DogProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
});
