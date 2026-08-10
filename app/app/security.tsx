import { router } from 'expo-router';
import { ArrowLeft, ChevronRight, Fingerprint, LockKeyhole, ShieldCheck, Smartphone } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface } from '@/components/ui/tastiq';

function Row({ icon: Icon, label, sub, value, onPress, last = false }: {
  icon: typeof LockKeyhole; label: string; sub?: string; value?: string | boolean;
  onPress?: () => void; last?: boolean;
}) {
  const isToggle = typeof value === 'boolean';
  return (
    <Pressable
      accessibilityRole={isToggle ? 'switch' : 'button'}
      accessibilityState={isToggle ? { checked: value } : undefined}
      onPress={onPress}
      className={`flex-row items-center gap-3 p-4 active:opacity-80 ${last ? '' : 'border-b border-border'}`}
    >
      <View className="h-10 w-10 items-center justify-center rounded-full bg-surface-3">
        <Icon size={18} color="#FFA052" />
      </View>
      <View className="flex-1">
        <Text className="font-semibold text-base text-foreground">{label}</Text>
        {sub ? <Text className="mt-0.5 text-sm text-foreground-muted">{sub}</Text> : null}
      </View>
      {isToggle ? (
        <View className={`h-7 w-12 rounded-full p-0.5 ${value ? 'bg-primary' : 'bg-surface-3 border border-border'}`}>
          <View className={`h-6 w-6 rounded-full bg-white ${value ? 'ml-auto' : ''}`} />
        </View>
      ) : value ? (
        <Text className="text-sm text-foreground-muted">{value as string}</Text>
      ) : (
        <ChevronRight size={18} color="#8D827B" />
      )}
    </Pressable>
  );
}

export default function SecurityScreen() {
  const [biometric, setBiometric] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pb-12 pt-16">
      <View className="flex-row items-center gap-4 mb-9">
        <Pressable onPress={() => router.back()} className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface">
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <Text className="font-bold text-[28px] text-foreground">Security</Text>
      </View>

      <Text className="mb-3 font-semibold text-sm text-foreground-muted">ACCESS</Text>
      <Surface>
        <Row icon={LockKeyhole} label="Change password" sub="Last changed 3 months ago" onPress={() => {}} />
        <Row icon={Fingerprint} label="Biometric login" sub="Face ID or fingerprint" value={biometric} onPress={() => setBiometric(v => !v)} />
        <Row icon={Smartphone} label="Two-factor authentication" sub="Extra layer of protection" value={twoFactor} onPress={() => setTwoFactor(v => !v)} last />
      </Surface>

      <Text className="mt-8 mb-3 font-semibold text-sm text-foreground-muted">SESSIONS</Text>
      <Surface>
        <Row icon={ShieldCheck} label="Active sessions" sub="2 devices signed in" onPress={() => {}} last />
      </Surface>

      <Pressable className="mt-8 flex-row items-center justify-center h-14">
        <Text className="font-semibold text-[15px] text-red-400">Sign out of all devices</Text>
      </Pressable>
    </ScrollView>
  );
}
