import { router } from 'expo-router';
import { ArrowLeft, Bell, ChefHat, PackageCheck, Sparkles, Store } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface } from '@/components/ui/tastiq';

const groups = [
  { title: 'Today', items: [{ icon: PackageCheck, title: 'Your order is on the way', detail: 'Smoky party jollof from Lagos Kitchen arrives in 14–20 min.', time: 'Now' }, { icon: Sparkles, title: 'A match for your dinner mood', detail: 'Three bold, smoky meals were picked just for you.', time: '2h' }] },
  { title: 'Earlier', items: [{ icon: Store, title: 'Casa Nostra has new favourites', detail: 'Their truffle tagliatelle is back on the menu.', time: 'Yesterday' }, { icon: ChefHat, title: 'Taste insight', detail: 'You have been loving medium-spice, creamy plates lately.', time: 'Fri' }, { icon: Bell, title: '₦1,000 off your next order', detail: 'A little something for your next Tastiq discovery.', time: 'Wed' }] },
];

export default function NotificationsScreen() {
  return <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pb-12 pt-16"><View className="flex-row items-center gap-4"><Pressable onPress={() => router.back()} className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"><ArrowLeft size={20} color="#F8F4F1"/></Pressable><View><Text className="font-bold text-[30px] leading-[36px] text-foreground">Notifications</Text><Text className="mt-1 text-sm text-foreground-muted">The updates that matter to your taste.</Text></View></View>{groups.map((group) => <View key={group.title} className="mt-9"><Text className="mb-3 font-semibold text-sm text-foreground-muted">{group.title.toUpperCase()}</Text><Surface>{group.items.map(({ icon: Icon, title, detail, time }, index) => <Pressable key={title} className={`flex-row gap-3 p-4 active:opacity-80 ${index < group.items.length - 1 ? 'border-b border-border' : ''}`}><View className="mt-0.5 h-10 w-10 items-center justify-center rounded-full bg-primary/15"><Icon size={18} color="#FFA052"/></View><View className="flex-1"><View className="flex-row items-start justify-between gap-3"><Text className="flex-1 font-semibold text-[15px] text-foreground">{title}</Text><Text className="text-xs text-foreground-muted">{time}</Text></View><Text className="mt-1 text-sm leading-5 text-foreground-secondary">{detail}</Text></View></Pressable>)}</Surface></View>)}</ScrollView>;
}
