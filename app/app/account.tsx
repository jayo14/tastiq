import { router } from 'expo-router';
import { ArrowLeft, Camera, Mail, Phone, UserRound } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { Surface, TastiqButton } from '@/components/ui/tastiq';

function Field({ label, value, onChange, keyboardType = 'default' }: {
  label: string; value: string; onChange: (v: string) => void; keyboardType?: 'default' | 'email-address' | 'phone-pad';
}) {
  return (
    <View className="mb-5">
      <Text className="mb-2 font-semibold text-sm text-foreground-muted">{label.toUpperCase()}</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        keyboardType={keyboardType}
        className="h-14 rounded-xl border border-border bg-surface px-4 text-base text-foreground"
      />
    </View>
  );
}

export default function AccountScreen() {
  const [name, setName] = useState('Amara Okafor');
  const [email, setEmail] = useState('amara@tastiq.app');
  const [phone, setPhone] = useState('+234 801 234 5678');

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pb-12 pt-16"
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-row items-center gap-4 mb-9">
        <Pressable onPress={() => router.back()} className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface">
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <Text className="font-bold text-[28px] text-foreground">Account</Text>
      </View>

      {/* Avatar */}
      <View className="items-center mb-9">
        <View className="relative">
          <View className="h-24 w-24 items-center justify-center rounded-full bg-primary/20">
            <Text className="font-bold text-4xl text-primary-300">A</Text>
          </View>
          <Pressable className="absolute -bottom-1 -right-1 h-9 w-9 items-center justify-center rounded-full border-2 border-background bg-primary">
            <Camera size={15} color="#090908" />
          </Pressable>
        </View>
        <Text className="mt-3 font-semibold text-base text-foreground">{name}</Text>
        <Text className="mt-0.5 text-sm text-foreground-muted">Member since January 2026</Text>
      </View>

      <Field label="Full name" value={name} onChange={setName} />
      <Field label="Email" value={email} onChange={setEmail} keyboardType="email-address" />
      <Field label="Phone" value={phone} onChange={setPhone} keyboardType="phone-pad" />

      <TastiqButton title="Save changes" onPress={() => router.back()} />

      <Pressable className="mt-5 h-14 items-center justify-center">
        <Text className="font-semibold text-[15px] text-red-400">Delete account</Text>
      </Pressable>
    </ScrollView>
  );
}
