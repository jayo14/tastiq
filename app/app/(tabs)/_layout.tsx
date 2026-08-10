import { Tabs } from 'expo-router';
import { Compass, House, MessageCircle, ShoppingBag, UserRound } from 'lucide-react-native';
import { View } from 'react-native';

const icon = (Icon: typeof House) => ({ color, focused }: { color: string; focused: boolean }) => (
  <View className={focused ? 'rounded-pill bg-primary/15 p-2' : 'p-2'}><Icon size={20} color={color} strokeWidth={focused ? 2.5 : 2} /></View>
);

export default function TabLayout() {
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#FFA052', tabBarInactiveTintColor: '#8D827B', tabBarStyle: { backgroundColor: '#11100F', borderTopColor: '#2A2521', height: 76, paddingTop: 8 }, tabBarLabelStyle: { fontFamily: 'Figtree_600SemiBold', fontSize: 11 } }}>
    <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: icon(House) }} />
    <Tabs.Screen name="discover" options={{ title: 'Discover', tabBarIcon: icon(Compass) }} />
    <Tabs.Screen name="assistant" options={{ title: 'Tastiq AI', tabBarIcon: icon(MessageCircle) }} />
    <Tabs.Screen name="orders" options={{ title: 'Orders', tabBarIcon: icon(ShoppingBag) }} />
    <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: icon(UserRound) }} />
    <Tabs.Screen name="explore" options={{ href: null }} />
  </Tabs>;
}
