import { router } from 'expo-router';
import {
  ArrowLeft, Bell, ChevronRight, CircleHelp, CreditCard, Eye, LockKeyhole,
  MapPin, Palette, ShieldCheck, SlidersHorizontal, UserRound, type LucideIcon,
} from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface } from '@/components/ui/tastiq';

type SettingRow = { icon: LucideIcon; label: string; value?: string; route: string };

const groups: { title: string; items: SettingRow[] }[] = [
  {
    title: 'Account',
    items: [
      { icon: UserRound, label: 'Account', route: '/account' },
      { icon: SlidersHorizontal, label: 'Taste preferences', route: '/edit-taste-profile' },
    ],
  },
  {
    title: 'Preferences',
    items: [
      { icon: Bell, label: 'Notifications', route: '/notifications' },
      { icon: MapPin, label: 'Saved addresses', route: '/saved-addresses' },
      { icon: CreditCard, label: 'Payment methods', route: '/payment-methods' },
      { icon: Palette, label: 'Appearance', value: 'Dark', route: '/appearance' },
    ],
  },
  {
    title: 'Privacy & security',
    items: [
      { icon: Eye, label: 'Privacy', route: '/privacy' },
      { icon: LockKeyhole, label: 'Security', route: '/security' },
    ],
  },
  {
    title: 'Support',
    items: [
      { icon: CircleHelp, label: 'Help', route: '/help' },
      { icon: ShieldCheck, label: 'About', value: 'v1.0.0', route: '/about' },
    ],
  },
];

export default function SettingsScreen() {
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pb-12 pt-16"
      showsVerticalScrollIndicator={false}
    >
      <View className="flex-row items-center gap-4 mb-9">
        <Pressable
          onPress={() => router.back()}
          className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
        >
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <View>
          <Text className="font-bold text-[30px] leading-[36px] text-foreground">Settings</Text>
          <Text className="mt-0.5 text-sm text-foreground-muted">Make Tastiq feel like yours.</Text>
        </View>
      </View>

      {groups.map((group) => (
        <View key={group.title} className="mb-8">
          <Text className="mb-3 font-semibold text-sm text-foreground-muted">
            {group.title.toUpperCase()}
          </Text>
          <Surface>
            {group.items.map(({ icon: Icon, label, value, route }, index) => (
              <Pressable
                key={label}
                onPress={() => router.push(route as never)}
                className={`flex-row items-center gap-3 p-4 active:opacity-80 ${index < group.items.length - 1 ? 'border-b border-border' : ''}`}
              >
                <View className="h-10 w-10 items-center justify-center rounded-full bg-surface-3">
                  <Icon size={18} color="#FFA052" />
                </View>
                <Text className="flex-1 font-medium text-base text-foreground">{label}</Text>
                {value ? (
                  <Text className="text-sm text-foreground-muted">{value}</Text>
                ) : null}
                <ChevronRight size={18} color="#8D827B" />
              </Pressable>
            ))}
          </Surface>
        </View>
      ))}

      <Pressable className="h-14 items-center justify-center">
        <Text className="font-semibold text-[15px] text-red-400">Sign out</Text>
      </Pressable>
    </ScrollView>
  );
}
