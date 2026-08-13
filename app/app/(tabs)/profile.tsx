import { router } from 'expo-router';
import {
  Bell, BookOpen, ChevronRight, ClipboardList, Heart,
  LogOut, Settings, Sparkles, UsersRound, UserRound,
} from 'lucide-react-native';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { Surface } from '@/components/ui/tastiq';
import { TasteProfileCard } from '@/components/profile/taste-profile-card';
import type { LucideIcon } from 'lucide-react-native';
import { useAuth } from '@/context/auth-context';

const menuItems: { icon: LucideIcon; label: string; value?: string; route: string }[] = [
  { icon: Sparkles, label: 'Taste profile', value: 'Adventurous', route: '/taste-profile' },
  { icon: Heart, label: 'Favorites', value: '18', route: '/favorites' },
  { icon: ClipboardList, label: 'Reservations', route: '/reservations' },
  { icon: UsersRound, label: 'Group dining', route: '/group' },
  { icon: BookOpen, label: 'Saved recipes', route: '/recipes' },
];

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const displayName = user?.name || user?.email?.split('@')[0] || 'You';
  const displayEmail = user?.email || '';
  const initials = (user?.first_name?.[0] ?? displayName[0] ?? 'T').toUpperCase();

  const handleSignOut = () => {
    Alert.alert('Sign out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/login');
        },
      },
    ]);
  };

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pb-28 pt-16"
      showsVerticalScrollIndicator={false}
    >
      {/* Avatar row */}
      <View className="flex-row items-center gap-4">
        <View className="h-20 w-20 items-center justify-center rounded-full border-2 border-primary bg-surface-3">
          {user?.avatar_url ? (
            <UserRound size={32} color="#FFA052" />
          ) : (
            <Text className="font-extrabold text-2xl text-primary">{initials}</Text>
          )}
        </View>
        <View className="flex-1">
          <Text className="font-bold text-2xl text-foreground">{displayName}</Text>
          <Text className="mt-1 text-sm text-foreground-muted">{displayEmail}</Text>
        </View>
        <Pressable
          accessibilityLabel="Notifications"
          onPress={() => router.push('/notifications')}
          className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
        >
          <Bell size={19} color="#FFA052" />
        </Pressable>
      </View>

      {/* Taste card */}
      <View className="mt-8">
        <TasteProfileCard tags={['Smoky', 'Medium spice', 'Umami', 'Dinner']} />
      </View>

      {/* Match score banner */}
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/taste-profile')}
        className="mt-4 flex-row items-center justify-between rounded-2xl border border-primary-700 bg-primary/10 px-5 py-4"
      >
        <View>
          <Text className="font-semibold text-sm text-primary-300">TASTE MATCH</Text>
          <Text className="mt-1 font-bold text-2xl text-foreground">92% in sync</Text>
        </View>
        <View className="flex-row items-center gap-2">
          <Text className="max-w-28 text-right text-xs leading-4 text-foreground-secondary">
            Your recent picks sharpened your profile.
          </Text>
          <ChevronRight size={18} color="#FFA052" />
        </View>
      </Pressable>

      {/* Menu */}
      <Text className="mt-9 mb-4 font-bold text-xl text-foreground">Your Tastiq</Text>
      <Surface>
        {menuItems.map(({ icon: Icon, label, value, route }, index) => (
          <Pressable
            key={label}
            onPress={() => router.push(route as never)}
            className={`flex-row items-center gap-3 p-4 active:opacity-80 ${index < menuItems.length - 1 ? 'border-b border-border' : ''}`}
          >
            <View className="h-10 w-10 items-center justify-center rounded-full bg-surface-3">
              <Icon size={18} color="#FFA052" />
            </View>
            <Text className="flex-1 font-medium text-base text-foreground">{label}</Text>
            {value ? <Text className="font-semibold text-sm text-foreground-muted">{value}</Text> : null}
            <ChevronRight size={18} color="#8D827B" />
          </Pressable>
        ))}
      </Surface>

      {/* Preferences */}
      <Text className="mt-8 mb-4 font-bold text-xl text-foreground">Preferences</Text>
      <Surface>
        <Pressable
          onPress={() => router.push('/notifications')}
          className="flex-row items-center gap-3 border-b border-border p-4 active:opacity-80"
        >
          <View className="h-10 w-10 items-center justify-center rounded-full bg-surface-3">
            <Bell size={18} color="#FFA052" />
          </View>
          <Text className="flex-1 font-medium text-base text-foreground">Notifications</Text>
          <ChevronRight size={18} color="#8D827B" />
        </Pressable>
        <Pressable
          onPress={() => router.push('/settings')}
          className="flex-row items-center gap-3 p-4 active:opacity-80"
        >
          <View className="h-10 w-10 items-center justify-center rounded-full bg-surface-3">
            <Settings size={18} color="#FFA052" />
          </View>
          <Text className="flex-1 font-medium text-base text-foreground">Settings</Text>
          <ChevronRight size={18} color="#8D827B" />
        </Pressable>
      </Surface>

      {/* Sign out */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Sign out"
        onPress={handleSignOut}
        className="mt-8 flex-row items-center justify-center gap-2 rounded-2xl border border-border bg-surface p-4 active:opacity-70"
      >
        <LogOut size={18} color="#8D827B" strokeWidth={1.8} />
        <Text className="font-semibold text-base text-foreground-muted">Sign out</Text>
      </Pressable>
    </ScrollView>
  );
}
