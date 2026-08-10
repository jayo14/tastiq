import { Bell, ChevronRight, Heart, MapPin, Settings, Sparkles, UserRound } from 'lucide-react-native';
import { ScrollView, Text, View, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Surface } from '@/components/ui/tastiq';
import { TasteProfileCard } from '@/components/profile/taste-profile-card';

const items = [{ icon: Heart, label: 'Saved meals', value: '18', route: '/favorites' }, { icon: Sparkles, label: 'Edit taste profile', value: '', route: '/taste-setup' }, { icon: MapPin, label: 'Delivery locations', value: '2' }, { icon: Bell, label: 'Notifications', value: '' }, { icon: Settings, label: 'Settings', value: '' }];
export default function ProfileScreen() {
  return <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pb-28 pt-16"><View className="flex-row items-center gap-4"><View className="h-20 w-20 items-center justify-center rounded-full border-2 border-primary bg-surface-3"><UserRound size={32} color="#FFA052"/></View><View><Text className="font-bold text-2xl text-foreground">Amara Okafor</Text><Text className="mt-1 text-sm text-foreground-muted">Taste profile: Adventurous</Text></View></View><View className="mt-8"><TasteProfileCard tags={['Smoky', 'Medium spice', 'Umami', 'Dinner']} /></View><Text className="mt-9 mb-4 font-bold text-xl text-foreground">Your Tastiq</Text><Surface>{items.map(({ icon: Icon, label, value, route }, index) => <Pressable key={label} onPress={() => route && router.push(route as never)} className={`flex-row items-center gap-3 p-4 ${index < items.length - 1 ? 'border-b border-border' : ''}`}><View className="h-10 w-10 items-center justify-center rounded-full bg-surface-3"><Icon size={18} color="#FFA052"/></View><Text className="flex-1 font-medium text-base text-foreground">{label}</Text>{value ? <Text className="font-semibold text-sm text-foreground-muted">{value}</Text> : null}<ChevronRight size={18} color="#8D827B"/></Pressable>)}</Surface></ScrollView>;
}
