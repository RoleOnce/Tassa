import React, { useMemo } from 'react';
import { DarkTheme, DefaultTheme, NavigationContainer, type Theme as NavTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { IconName } from '../constants/eventMeta';
import { useDog } from '../context/DogContext';
import { useTheme } from '../context/ThemeContext';
import { HistoryScreen } from '../screens/HistoryScreen';
import { DogScreen } from '../screens/DogScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { PatternsScreen } from '../screens/PatternsScreen';
import { SettingsScreen } from '../screens/SettingsScreen';

type TabParamList = {
  Home: undefined;
  History: undefined;
  Patterns: undefined;
  Dog: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const TAB_ICONS: Record<keyof TabParamList, IconName> = {
  Home: 'paw',
  History: 'history',
  Patterns: 'chart-line',
  Dog: 'dog',
  Settings: 'cog-outline',
};

export function TabNavigator() {
  const { dogs } = useDog();
  const { colors, isDark } = useTheme();
  const dogTabLabel = dogs.length > 1 ? 'Hundar' : 'Hund';

  const navigationTheme = useMemo<NavTheme>(() => {
    const base = isDark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        background: colors.background,
        card: colors.surface,
        border: colors.border,
        text: colors.text,
        primary: colors.text,
      },
    };
  }, [colors, isDark]);

  return (
    <NavigationContainer theme={navigationTheme}>
      <Tab.Navigator
        screenOptions={({ route }: { route: { name: keyof TabParamList } }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.text,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
          tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <MaterialCommunityIcons name={TAB_ICONS[route.name]} size={size} color={color} />
          ),
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Hem', tabBarLabel: 'Hem' }} />
        <Tab.Screen name="History" component={HistoryScreen} options={{ title: 'Historik', tabBarLabel: 'Historik' }} />
        <Tab.Screen name="Patterns" component={PatternsScreen} options={{ title: 'Mönster', tabBarLabel: 'Mönster' }} />
        <Tab.Screen name="Dog" component={DogScreen} options={{ title: dogTabLabel, tabBarLabel: dogTabLabel }} />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: 'Inställningar', tabBarLabel: 'Inställningar' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
