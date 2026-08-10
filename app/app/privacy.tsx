import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface } from '@/components/ui/tastiq';

function ToggleRow({ label, sub, value, onChange, last = false }: {
  label: string; sub: string; value: boolean; onChange: (v: boolean) => void; last?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      onPress={() => onChange(!value)}
      className={`flex-row items-center gap-3 p-4 ${last ? '' : 'border-b border-border'}`}
    >
      <View className="flex-1">
        <Text className="font-semibold text-base text-foreground">{label}</Text>
        <Text className="mt-0.5 text-sm text-foreground-muted">{sub}</Text>
      </View>
      <View className={`h-7 w-12 rounded-full p-0.5 ${value ? 'bg-primary' : 'bg-surface-3 border border-border'}`}>
        <View className={`h-6 w-6 rounded-full bg-white ${value ? 'ml-auto' : ''}`} />
      </View>
    </Pressable>
  );
}

export default function PrivacyScreen() {
  const [locationHistory, setLocationHistory] = useState(true);
  const [orderHistory, setOrderHistory] = useState(true);
  const [personalisation, setPersonalisation] = useState(true);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pb-12 pt-16">
      <View className="flex-row items-center gap-4 mb-9">
        <Pressable onPress={() => router.back()} className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface">
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <Text className="font-bold text-[28px] text-foreground">Privacy</Text>
      </View>

      <Text className="mb-3 font-semibold text-sm text-foreground-muted">DATA & PERSONALISATION</Text>
      <Surface>
        <ToggleRow label="Location history" sub="Used to find nearby restaurants" value={locationHistory} onChange={setLocationHistory} />
        <ToggleRow label="Order history" sub="Used to personalise recommendations" value={orderHistory} onChange={setOrderHistory} />
        <ToggleRow label="Taste personalisation" sub="Allow Tastiq to learn from your activity" value={personalisation} onChange={setPersonalisation} last />
      </Surface>

      <Text className="mt-8 mb-3 font-semibold text-sm text-foreground-muted">COMMUNICATIONS</Text>
      <Surface>
        <ToggleRow label="Analytics" sub="Help improve Tastiq anonymously" value={analytics} onChange={setAnalytics} />
        <ToggleRow label="Marketing" sub="Offers and new features from Tastiq" value={marketing} onChange={setMarketing} last />
      </Surface>

      <View className="mt-8 rounded-xl border border-border bg-surface p-4">
        <Text className="font-semibold text-base text-foreground">Your data</Text>
        <Text className="mt-2 text-sm leading-5 text-foreground-muted">
          Tastiq uses your data only to power your experience. We never sell it.
        </Text>
        <Pressable className="mt-3">
          <Text className="font-semibold text-sm text-primary-300">Download my data</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
