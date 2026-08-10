import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Check, Heart, Minus, Plus, Sparkles, Star } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { FoodCard } from '@/components/food-card';
import { meals, recommendationReasons } from '@/lib/food-data';
import { TastiqButton } from '@/components/ui/tastiq';

export default function MealDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const meal = meals.find((item) => item.id === id) ?? meals[0];
  const [saved, setSaved] = useState(false);
  const [qty, setQty] = useState(1);

  const similarMeals = meals.filter((m) => m.id !== meal.id).slice(0, 3);

  return (
    <View className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-36">
        {/* Hero */}
        <View className="h-80">
          <Image source={{ uri: meal.image }} contentFit="cover" className="h-full w-full" />
          <Pressable
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            className="absolute left-5 top-14 h-11 w-11 items-center justify-center rounded-full bg-background/80"
          >
            <ArrowLeft size={21} color="#F8F4F1" />
          </Pressable>
          <Pressable
            accessibilityLabel={saved ? 'Remove from favorites' : 'Save meal'}
            onPress={() => setSaved((v) => !v)}
            className="absolute right-5 top-14 h-11 w-11 items-center justify-center rounded-full bg-background/80"
          >
            <Heart size={20} color="#FFA052" fill={saved ? '#FFA052' : 'none'} />
          </Pressable>

          {/* Prominent match badge */}
          <View className="absolute bottom-4 left-5 rounded-pill bg-primary/90 px-3 py-1.5">
            <Text className="font-bold text-sm text-background">{meal.match}% match for you</Text>
          </View>
        </View>

        {/* Content */}
        <View className="-mt-5 rounded-t-3xl bg-background px-5 pt-7">
          {/* Name & price */}
          <View className="flex-row items-start justify-between gap-3">
            <View className="flex-1">
              <Text className="font-bold text-[30px] leading-[36px] text-foreground">{meal.name}</Text>
              <Text className="mt-1 text-base text-primary-300">{meal.restaurant}</Text>
            </View>
            <Text className="font-bold text-lg text-foreground">{meal.price}</Text>
          </View>

          {/* Metrics row */}
          <View className="mt-4 flex-row items-center gap-4 flex-wrap">
            <View className="flex-row items-center gap-1">
              <Star size={15} fill="#FFA052" color="#FFA052" />
              <Text className="font-medium text-sm text-foreground-secondary">{meal.rating}</Text>
            </View>
            <Text className="text-sm text-foreground-secondary">{meal.time}</Text>
            <View className="flex-row flex-wrap gap-1.5">
              {meal.tags.slice(0, 2).map((tag) => (
                <View key={tag} className="rounded-pill border border-border bg-surface-3 px-2.5 py-0.5">
                  <Text className="text-xs text-foreground-muted">{tag}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Description */}
          <Text className="mt-5 text-base leading-6 text-foreground-secondary">{meal.description}</Text>

          {/* WHY YOU'LL LIKE IT — the personalization card */}
          <View className="mt-6 overflow-hidden rounded-2xl border border-primary-700 bg-surface-3 p-5">
            <View className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-primary/10" />
            <View className="flex-row items-center gap-2 mb-3">
              <Sparkles size={16} color="#FFA052" />
              <Text className="font-semibold text-sm text-primary-300">WHY YOU'LL LIKE IT</Text>
            </View>
            {recommendationReasons.map((reason) => (
              <View key={reason} className="mt-2 flex-row items-start gap-2">
                <Check size={15} color="#FFA052" />
                <Text className="flex-1 text-sm leading-5 text-foreground-secondary">{reason}</Text>
              </View>
            ))}
          </View>

          {/* Meal details */}
          <Text className="mt-8 mb-3 font-bold text-xl text-foreground">Meal details</Text>
          <View className="flex-row flex-wrap gap-2">
            {['420 kcal', '38g protein', 'Medium spice', 'High protein', 'Serves 1', meal.time].map((item) => (
              <View key={item} className="rounded-pill border border-border bg-surface-3 px-3 py-2">
                <Text className="text-xs text-foreground-secondary">{item}</Text>
              </View>
            ))}
          </View>

          {/* Ingredients */}
          <Text className="mt-8 mb-3 font-bold text-xl text-foreground">Ingredients</Text>
          <Text className="text-sm leading-6 text-foreground-secondary">
            Jasmine rice, firewood-smoked tomatoes, grilled chicken, sweet plantain,
            scotch bonnet, onion and fresh herbs. Contains peanuts.
          </Text>

          {/* Allergen note */}
          <View className="mt-3 rounded-xl border border-border bg-surface px-4 py-3">
            <Text className="text-xs leading-5 text-foreground-muted">
              Contains: peanuts, may contain traces of gluten. Always check with the restaurant
              for allergen information.
            </Text>
          </View>

          {/* Similar meals */}
          <Text className="mt-8 mb-4 font-bold text-xl text-foreground">Similar meals you'll love</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mr-5">
            {similarMeals.map((item) => (
              <View key={item.id} className="relative mr-3">
                <FoodCard
                  meal={item}
                  onPress={() => router.push(`/meal/${item.id}`)}
                />
                <View className="absolute left-3 top-3 rounded-pill bg-primary/90 px-2.5 py-1">
                  <Text className="font-bold text-xs text-background">{item.match}%</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Sticky bottom bar */}
      <View className="absolute bottom-0 left-0 right-0 flex-row items-center gap-3 border-t border-border bg-surface px-5 pb-8 pt-3">
        <View className="flex-row items-center gap-4 rounded-pill border border-border bg-surface-3 px-4 py-3">
          <Pressable
            accessibilityLabel="Decrease quantity"
            onPress={() => setQty((q) => Math.max(1, q - 1))}
          >
            <Minus size={18} color={qty === 1 ? '#8D827B' : '#F8F4F1'} />
          </Pressable>
          <Text className="font-bold text-base text-foreground w-4 text-center">{qty}</Text>
          <Pressable
            accessibilityLabel="Increase quantity"
            onPress={() => setQty((q) => q + 1)}
          >
            <Plus size={18} color="#FFA052" />
          </Pressable>
        </View>
        <TastiqButton
          title="Add to order"
          className="flex-1"
          onPress={() => router.push('/checkout')}
        />
      </View>
    </View>
  );
}
