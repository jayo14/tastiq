import { router } from 'expo-router';
import { ArrowLeft, Star } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { TastiqButton, Surface } from '@/components/ui/tastiq';

const quickTags = [
  'Great ambience', 'Attentive service', 'Delicious food',
  'Worth the price', 'Will visit again', 'Perfect for dates',
  'Good for groups', 'Quiet and cosy',
];

function StarRow({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <View className="flex-row gap-2">
      {[1, 2, 3, 4, 5].map((n) => (
        <Pressable key={n} accessibilityLabel={`${n} star`} onPress={() => onChange(n)}>
          <Star size={32} color="#FFA052" fill={n <= value ? '#FFA052' : 'none'} />
        </Pressable>
      ))}
    </View>
  );
}

const aspects = [
  { key: 'food',     label: 'Food quality' },
  { key: 'service',  label: 'Service' },
  { key: 'ambience', label: 'Ambience' },
] as const;

export default function ReviewScreen() {
  const [overallRating, setOverallRating] = useState(0);
  const [aspectRatings, setAspectRatings] = useState<Record<string, number>>({});
  const [selectedTags,  setSelectedTags]  = useState<string[]>([]);
  const [note, setNote] = useState('');

  const setAspect = (key: string, value: number) =>
    setAspectRatings((prev) => ({ ...prev, [key]: value }));

  const toggleTag = (tag: string) =>
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pb-12 pt-16"
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* Header */}
      <View className="flex-row items-center gap-4">
        <Pressable
          accessibilityLabel="Back"
          onPress={() => router.back()}
          className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
        >
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <View>
          <Text className="font-bold text-[30px] leading-[36px] text-foreground">
            Rate your visit
          </Text>
          <Text className="mt-0.5 text-sm text-foreground-muted">Lagos Kitchen \u00b7 Tonight</Text>
        </View>
      </View>

      {/* Overall */}
      <View className="mt-8">
        <Text className="mb-4 font-bold text-xl text-foreground">How was the overall experience?</Text>
        <Surface className="items-center p-6 gap-4">
          <StarRow value={overallRating} onChange={setOverallRating} />
          <Text className="text-base text-foreground-secondary">
            {['Tap to rate', 'Poor', 'Fair', 'Good', 'Great', 'Excellent!'][overallRating]}
          </Text>
        </Surface>
      </View>

      {/* Per-aspect ratings */}
      <View className="mt-8">
        <Text className="mb-4 font-bold text-xl text-foreground">Rate each aspect</Text>
        <Surface>
          {aspects.map(({ key, label }, index) => (
            <View
              key={key}
              className={`flex-row items-center justify-between p-4 ${index < aspects.length - 1 ? 'border-b border-border' : ''}`}
            >
              <Text className="font-semibold text-base text-foreground">{label}</Text>
              <View className="flex-row gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Pressable key={n} accessibilityLabel={`${n} star`} onPress={() => setAspect(key, n)}>
                    <Star
                      size={22}
                      color="#FFA052"
                      fill={n <= (aspectRatings[key] ?? 0) ? '#FFA052' : 'none'}
                    />
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
        </Surface>
      </View>

      {/* Quick tags */}
      <View className="mt-8">
        <Text className="mb-4 font-bold text-xl text-foreground">What stood out?</Text>
        <View className="flex-row flex-wrap gap-2">
          {quickTags.map((tag) => (
            <Pressable
              key={tag}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: selectedTags.includes(tag) }}
              onPress={() => toggleTag(tag)}
              className={`rounded-pill border px-3 py-2 ${
                selectedTags.includes(tag) ? 'border-primary bg-primary' : 'border-border bg-surface-3'
              }`}
            >
              <Text
                className={`font-semibold text-xs ${
                  selectedTags.includes(tag) ? 'text-background' : 'text-foreground-secondary'
                }`}
              >
                {tag}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Written note */}
      <View className="mt-8">
        <Text className="mb-3 font-bold text-xl text-foreground">Anything else?</Text>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="Tell us about your dining experience\u2026"
          placeholderTextColor="#8D827B"
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          className="min-h-24 rounded-xl border border-border bg-surface px-4 py-3 text-base text-foreground"
        />
      </View>

      <TastiqButton
        title="Submit review"
        className="mt-8"
        disabled={overallRating === 0}
        onPress={() => router.replace('/reservations' as never)}
      />
    </ScrollView>
  );
}
