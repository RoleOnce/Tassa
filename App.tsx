import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { EventsProvider, useEvents } from './src/context/EventsContext';
import { TabNavigator } from './src/navigation/TabNavigator';
import { colors } from './src/theme';

/** Visar en laddare tills sparad data har lästs in. */
function Root() {
  const { ready } = useEvents();
  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.textMuted} />
      </View>
    );
  }
  return <TabNavigator />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <EventsProvider>
        <StatusBar style="dark" />
        <Root />
      </EventsProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
});
