import { ComponentProps } from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/palette';

type IconName = ComponentProps<typeof Ionicons>['name'];

const icon =
  (name: IconName) =>
  ({ color, size }: { color: string; size: number }) =>
    <Ionicons name={name} size={size} color={color} />;

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.card, borderTopColor: colors.border,
          height: 64, paddingBottom: 8, paddingTop: 6,
        },
      }}
    >
      <Tabs.Screen name="shop" options={{ title: 'Магазин', tabBarIcon: icon('bag-outline') }} />
      <Tabs.Screen name="search" options={{ title: 'Поиск', tabBarIcon: icon('search-outline') }} />
      <Tabs.Screen name="chat" options={{ title: 'Чаты', tabBarIcon: icon('chatbubble-outline') }} />
      <Tabs.Screen name="events" options={{ title: 'События', tabBarIcon: icon('calendar-outline') }} />
      <Tabs.Screen name="settings" options={{ title: 'Настройки', tabBarIcon: icon('settings-outline') }} />
    </Tabs>
  );
}
