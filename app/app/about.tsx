import { router } from 'expo-router';
import { ArrowLeft, ChevronRight } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface } from '@/components/ui/tastiq';

const links = [
  { label: 'Terms of service', route: null },
  { label: 'Privacy policy', route: null },
  { label: 'Open source licences', route: null },
];

export default function AboutScreen() {
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pb-12 pt-16">
      <View className="flex-row items-center gap-4 mb-9">
        <Pressable
          onPress={() => router.back()}
          className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
        >
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <Text className="font-bold text-[28px] text-foreground">About</Text>
      </View>

      {/* Logo lockup */}
      <View className="items-center py-8">
        <View className="h-20 w-20 items-center justify-center rounded-2xl bg-primary mb-4">
          <Text className="font-extrabold text-3xl text-background">T</Text>
        </View>
        <Text className="font-bold text-2xl text-foreground">Tastiq</Text>
        <Text className="mt-1 text-sm text-foreground-muted">Version 1.0.0 (build 100)</Text>
      </View>

      <View className="rounded-xl border border-border bg-surface p-5 mb-8">
        <Text className="text-sm leading-6 text-foreground-secondary">
          Tastiq is a meal-first discovery platform. We believe the best recommendation isn't the
          most popular restaurant nearby — it's the dish that was made for your exact taste, right now.
        </Text>
      </View>

      <Surface>
        {links.map((link, index) => (
          <Pressable
            key={link.label}
            accessibilityRole="button"
            className={`flex-row items-center justify-between p-4 ${index < links.length - 1 ? 'border-b border-border' : ''}`}
          >
            <Text className="font-medium text-base text-foreground">{link.label}</Text>
            <ChevronRight size={18} color="#8D827B" />
          </Pressable>
        ))}
      </Surface>

      <Text className="mt-8 text-center text-xs text-foreground-muted">
        Made with care in Lagos.{'\n'}© 2026 Tastiq Technologies Ltd.
      </Text>
    </ScrollView>
  );
}
