import React from 'react';
import { DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { IconName } from '../constants/eventMeta';
import { useDog } from '../context/DogContext';
import { HistoryScreen } from '../screens/HistoryScreen';
import { DogScreen } from '../screens/DogScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { PatternsScreen } from '../screens/PatternsScreen';
import { colors } from '../theme';

type TabParamList = {
  Home: undefined;
  History: undefined;
  Patterns: undefined;
  Dog: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const TAB_ICONS: Record<keyof TabParamList, IconName> = {
  Home: 'paw',
  History: 'history',
  Patterns: 'chart-line',
  Dog: 'dog',
};

const navigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.surface,
    border: colors.border,
    text: colors.text,
    primary: colors.text,
  },
};

export function TabNavigator() {
  const { dogs } = useDog();
  const dogTabLabel = dogs.length > 1 ? 'Hundar' : 'Hund';
  return (
    <NavigationContainer theme={navigationTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.text,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
          tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name={TAB_ICONS[route.name]} size={size} color={color} />
          ),
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Hem', tabBarLabel: 'Hem' }} />
        <Tab.Screen name="History" component={HistoryScreen} options={{ title: 'Historik', tabBarLabel: 'Historik' }} />
        <Tab.Screen name="Patterns" component={PatternsScreen} options={{ title: 'Mönster', tabBarLabel: 'Mönster' }} />
        <Tab.Screen name="Dog" component={DogScreen} options={{ title: dogTabLabel, tabBarLabel: dogTabLabel }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
