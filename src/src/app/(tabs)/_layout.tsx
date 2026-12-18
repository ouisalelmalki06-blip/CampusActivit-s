import { Tabs } from 'expo-router';
export default function TabsLayout() {
  return <Tabs screenOptions={{
    tabBarActiveTintColor: '#1453A5',
    headerStyle: { backgroundColor: '#123B75' },
    headerTintColor: '#fff'
  }}>
    <Tabs.Screen name="index" options={{ title: 'Accueil' }} />
    <Tabs.Screen name="activites" options={{ title: 'Activités' }} />
    <Tabs.Screen name="infos" options={{ title: 'Infos' }} />
  </Tabs>;
}
