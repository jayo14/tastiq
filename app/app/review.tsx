import { router } from 'expo-router';
import { ArrowLeft, Star } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import { TastiqButton, Surface } from '@/components/ui/tastiq';
import { meals } from '@/lib/food-data';

const orderItems = [meals[0], meals[2]];

const quickTags = ['Delicious', 'Great portion', 'Fast delivery', 'Hot on arrival', 'Worth the price', 'Will order again'];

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

export default function ReviewScreen() {
  const [restaurantRating, setRestaurantRating] = useState(0);
  const [mealRatings, setMealRatings] = useState<Record<string, number>>({});
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [note, setNote] = useState('');

  const toggleTag = (tag: string) =>
    setSelectedTags((prev) => prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]);

  const canSubmit = restaurantRating > 0;

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pb-12 pt-16"
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-row items-center gap-4">
        <Pressable
          accessibilityLabel="Back"
          onPress={() => router.back()}
          className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
        >
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <View>
          <Text className="font-bold text-[30px] leading-[36px] text-foreground">Rate your order</Text>
          <Text className="mt-0.5 text-sm text-foreground-muted">Lagos Kitchen · Today</Text>
        </View>
      </View>

      {/* Overall restaurant rating */}
      <View className="mt-8">
        <Text className="mb-4 font-bold text-xl text-foreground">How was the overall experience?</Text>
        <Surface className="items-center p-6 gap-4">
          <StarRow value={restaurantRating} onChange={setRestaurantRating} />
          <Text className="text-base text-foreground-secondary">
            {restaurantRating === 0 && 'Tap to rate'}
            {restaurantRating === 1 && 'Poor'}
            {restaurantRating === 2 && 'Fair'}
            {restaurantRating === 3 && 'Good'}
            {restaurantRating === 4 && 'Great'}
            {restaurantRating === 5 && 'Excellent!'}
          </Text>
        </Surface>
      </View>

      {/* Per-meal ratings */}
      <View className="mt-8">
        <Text className="mb-4 font-bold text-xl text-foreground">Rate each dish</Text>
        <Surface>
          {orderItems.map((meal, index) => (
            <View
              key={meal.id}
              className={`flex-row items-center gap-3 p-4 ${index < orderItems.length - 1 ? 'border-b border-border' : ''}`}
            >
              <Image source={{ uri: meal.image }} contentFit="cover" className="h-12 w-12 rounded-xl" />
              <View className="flex-1">
                <Text className="font-semibold text-base text-foreground" numberOfLines={1}>{meal.name}</Text>
                <View className="mt-1.5 flex-row gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Pressable
                      key={n}
                      accessibilityLabel={`${n} star`}
                      onPress={() => setMealRatings((prev) => ({ ...prev, [meal.id]: n }))}
                    >
                      <Star
                        size={20}
                        color="#FFA052"
                        fill={n <= (mealRatings[meal.id] ?? 0) ? '#FFA052' : 'none'}
                      />
                    </Pressable>
                  ))}
                </View>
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
              className={`rounded-pill border px-3 py-2 ${selectedTags.includes(tag) ? 'border-primary bg-primary' : 'border-border bg-surface-3'}`}
            >
              <Text className={`font-semibold text-xs ${selectedTags.includes(tag) ? 'text-background' : 'text-foreground-secondary'}`}>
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
          placeholder="Tell the restaurant what you thought..."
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
        disabled={!canSubmit}
        onPress={() => {
          router.replace('/order-history' as never);
        }}
      />
    </ScrollView>
  );
}
