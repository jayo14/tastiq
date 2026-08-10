import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { TastiqButton } from '@/components/ui/tastiq';

const occasions = ['Dinner', 'Lunch', 'Brunch', 'Work meal', 'Date night', 'Birthday', 'Celebration'];

export default function GroupCreateScreen() {
  const [name, setName] = useState('');
  const [occasion, setOccasion] = useState('Dinner');
  const [budget, setBudget] = useState('');

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pb-12 pt-16"
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-row items-start gap-4">
        <Pressable
          accessibilityLabel="Back"
          onPress={() => router.back()}
          className="mt-1 h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
        >
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <View className="flex-1">
          <Text className="font-bold text-[30px] leading-[36px] text-foreground">Create a group</Text>
          <Text className="mt-1 text-sm text-foreground-muted">Tell Tastiq who's coming to the table.</Text>
        </View>
      </View>

      <View className="mt-9 gap-7">
        {/* Group name */}
        <View>
          <Text className="mb-2 font-semibold text-base text-foreground">Group name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="e.g. Friday crew"
            placeholderTextColor="#8D827B"
            className="h-14 rounded-xl border border-border bg-surface px-4 text-base text-foreground"
          />
        </View>

        {/* Occasion */}
        <View>
          <Text className="mb-2 font-semibold text-base text-foreground">Occasion</Text>
          <View className="flex-row flex-wrap gap-2">
            {occasions.map((o) => (
              <Pressable
                key={o}
                accessibilityRole="radio"
                accessibilityState={{ checked: occasion === o }}
                onPress={() => setOccasion(o)}
                className={`rounded-pill border px-4 py-2.5 ${occasion === o ? 'border-primary bg-primary' : 'border-border bg-surface-3'}`}
              >
                <Text className={`font-semibold text-sm ${occasion === o ? 'text-background' : 'text-foreground-secondary'}`}>
                  {o}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Budget per person */}
        <View>
          <Text className="mb-2 font-semibold text-base text-foreground">Budget per person (₦)</Text>
          <TextInput
            value={budget}
            onChangeText={setBudget}
            placeholder="e.g. 8000"
            placeholderTextColor="#8D827B"
            keyboardType="number-pad"
            className="h-14 rounded-xl border border-border bg-surface px-4 text-base text-foreground"
          />
          <Text className="mt-2 text-xs text-foreground-muted">Optional. Helps Tastiq filter for the whole group.</Text>
        </View>
      </View>

      <TastiqButton
        title="Next — invite people"
        className="mt-10"
        onPress={() => router.push('/group-invite' as never)}
        disabled={!name.trim()}
      />
    </ScrollView>
  );
}
