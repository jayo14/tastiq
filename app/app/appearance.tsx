import { router } from 'expo-router';
import { ArrowLeft, Check, Moon, Sun, Smartphone } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface } from '@/components/ui/tastiq';

const themes = [
  { id: 'dark', label: 'Dark', sub: 'Easy on the eyes', icon: Moon },
  { id: 'light', label: 'Light', sub: 'Classic look', icon: Sun },
  { id: 'system', label: 'System', sub: 'Matches your device', icon: Smartphone },
];

const textSizes = [
  { id: 'small', label: 'Small' },
  { id: 'default', label: 'Default' },
  { id: 'large', label: 'Large' },
];

export default function AppearanceScreen() {
  const [theme, setTheme] = useState('dark');
  const [textSize, setTextSize] = useState('default');

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pb-12 pt-16">
      <View className="flex-row items-center gap-4 mb-9">
        <Pressable
          onPress={() => router.back()}
          className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
        >
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <Text className="font-bold text-[28px] text-foreground">Appearance</Text>
      </View>

      <Text className="mb-3 font-semibold text-sm text-foreground-muted">THEME</Text>
      <Surface>
        {themes.map((t, index) => {
          const Icon = t.icon;
          const active = theme === t.id;
          return (
            <Pressable
              key={t.id}
              accessibilityRole="radio"
              accessibilityState={{ checked: active }}
              onPress={() => setTheme(t.id)}
              className={`flex-row items-center gap-3 p-4 ${index < themes.length - 1 ? 'border-b border-border' : ''}`}
            >
              <View className="h-10 w-10 items-center justify-center rounded-full bg-surface-3">
                <Icon size={18} color="#FFA052" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-base text-foreground">{t.label}</Text>
                <Text className="mt-0.5 text-sm text-foreground-muted">{t.sub}</Text>
              </View>
              {active && (
                <View className="h-6 w-6 items-center justify-center rounded-full bg-primary">
                  <Check size={13} color="#090908" />
                </View>
              )}
            </Pressable>
          );
        })}
      </Surface>

      <Text className="mt-8 mb-3 font-semibold text-sm text-foreground-muted">TEXT SIZE</Text>
      <Surface>
        {textSizes.map((t, index) => {
          const active = textSize === t.id;
          return (
            <Pressable
              key={t.id}
              accessibilityRole="radio"
              accessibilityState={{ checked: active }}
              onPress={() => setTextSize(t.id)}
              className={`flex-row items-center justify-between p-4 ${index < textSizes.length - 1 ? 'border-b border-border' : ''}`}
            >
              <Text className="font-semibold text-base text-foreground">{t.label}</Text>
              {active && (
                <View className="h-6 w-6 items-center justify-center rounded-full bg-primary">
                  <Check size={13} color="#090908" />
                </View>
              )}
            </Pressable>
          );
        })}
      </Surface>
    </ScrollView>
  );
}
