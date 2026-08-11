import { Tabs } from 'expo-router';
import { CalendarCheck, Compass, House, MessageCircle, UserRound } from 'lucide-react-native';
import { View } from 'react-native';

function TabIcon({ Icon, color, focused }: { Icon: typeof House; color: string; focused: boolean }) {
  return <View className={focused ? 'rounded-pill bg-primary/15 p-2' : 'p-2'}><Icon size={20} color={color} strokeWidth={focused ? 2.5 : 2} /></View>;
}

function HomeTabIcon(props: { color: string; focused: boolean }) { return <TabIcon Icon={House} {...props} />; }
function DiscoverTabIcon(props: { color: string; focused: boolean }) { return <TabIcon Icon={Compass} {...props} />; }
function AssistantTabIcon(props: { color: string; focused: boolean }) { return <TabIcon Icon={MessageCircle} {...props} />; }
function ReservationsTabIcon(props: { color: string; focused: boolean }) { return <TabIcon Icon={CalendarCheck} {...props} />; }
function ProfileTabIcon(props: { color: string; focused: boolean }) { return <TabIcon Icon={UserRound} {...props} />; }

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#FFA052', tabBarInactiveTintColor: '#8D827B', tabBarStyle: { backgroundColor: '#11100F', borderTopColor: '#2A2521', height: 76, paddingTop: 8 }, tabBarLabelStyle: { fontFamily: 'Figtree_600SemiBold', fontSize: 11 } }}>
      <Tabs.Screen name="index"     options={{ title: 'Home',         tabBarIcon: HomeTabIcon }} />
      <Tabs.Screen name="discover"  options={{ title: 'Discover',     tabBarIcon: DiscoverTabIcon }} />
      <Tabs.Screen name="assistant" options={{ title: 'Tastiq AI',    tabBarIcon: AssistantTabIcon }} />
      <Tabs.Screen name="orders"    options={{ title: 'Reservations', tabBarIcon: ReservationsTabIcon }} />
      <Tabs.Screen name="profile"   options={{ title: 'Profile',      tabBarIcon: ProfileTabIcon }} />
    </Tabs>
  );
}
