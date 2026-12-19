import { Tabs } from 'expo-router';

export const unstable_settings = {
  anchor: 'index',
};

const terracotta = '#B5451B';
const darkBrown = '#3B2A20';
const cream = '#FFF8EE';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: terracotta,
        tabBarInactiveTintColor: darkBrown,
        tabBarStyle: { backgroundColor: cream, minHeight: 64, paddingTop: 8, paddingBottom: 8 },
        tabBarLabelStyle: { fontSize: 18 },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu' }} />
      <Tabs.Screen name="bookings" options={{ title: 'My Bookings' }} />
    </Tabs>
  );
}
