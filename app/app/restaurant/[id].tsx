import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Check, Clock3, Heart, MapPin, Sparkles, Star } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { FoodCard } from '@/components/food-card';
import { meals, restaurants } from '@/lib/food-data';
import { TastiqButton, SectionHeader } from '@/components/ui/tastiq';

const whyReasons = [
  'Matches your spice preference (medium heat)',
  'Similar to restaurants you\'ve loved',
  'Fits your usual dinner budget',
];

const matchSignals = [
  { label: 'Spice level', value: 'Medium', match: true },
  { label: 'Price range', value: '₦₦', match: true },
  { label: 'Cuisine', value: 'Nigerian fusion', match: true },
];

export default function RestaurantDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const restaurant = restaurants.find((item) => item.id === id) ?? restaurants[0];
  const [saved, setSaved] = useState(false);

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-12"
      >
        {/* Hero image */}
        <View className="h-72">
          <Image source={{ uri: restaurant.image }} contentFit="cover" className="h-full w-full" />
          <Pressable
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            className="absolute left-5 top-14 h-11 w-11 items-center justify-center rounded-full bg-background/80"
          >
            <ArrowLeft size={21} color="#F8F4F1" />
          </Pressable>
          <Pressable
            accessibilityLabel={saved ? 'Remove from favorites' : 'Save restaurant'}
            onPress={() => setSaved((v) => !v)}
            className="absolute right-5 top-14 h-11 w-11 items-center justify-center rounded-full bg-background/80"
          >
            <Heart size={20} color="#FFA052" fill={saved ? '#FFA052' : 'none'} />
          </Pressable>

          {/* Match badge on image */}
          <View className="absolute bottom-4 right-4 rounded-pill bg-primary/90 px-3 py-1.5">
            <Text className="font-bold text-sm text-background">{restaurant.match}% fit for you</Text>
          </View>
        </View>

        {/* Content card */}
        <View className="-mt-5 rounded-t-3xl bg-background px-5 pt-7">
          {/* Name & match */}
          <View className="flex-row items-start justify-between">
            <View className="flex-1 pr-3">
              <Text className="font-bold text-[30px] leading-[36px] text-foreground">
                {restaurant.name}
              </Text>
              <Text className="mt-1 text-base text-primary-300">
                {restaurant.cuisine} · {restaurant.price}
              </Text>
            </View>
          </View>

          {/* Metrics */}
          <View className="mt-4 flex-row items-center gap-5">
            <View className="flex-row items-center gap-1.5">
              <Star size={15} fill="#FFA052" color="#FFA052" />
              <Text className="font-semibold text-sm text-foreground-secondary">
                {restaurant.rating} rating
              </Text>
            </View>
            <View className="flex-row items-center gap-1.5">
              <Clock3 size={15} color="#8D827B" />
              <Text className="text-sm text-foreground-secondary">{restaurant.time}</Text>
            </View>
            <Text className="text-sm text-foreground-muted">0.8 km away</Text>
          </View>

          {/* Description */}
          <Text className="mt-5 text-base leading-6 text-foreground-secondary">
            A warm, thoughtful kitchen serving bold plates with generous portions and
            ingredients chosen for flavour above all else.
          </Text>

          {/* Address */}
          <View className="mt-5 flex-row items-center gap-3 rounded-xl border border-border bg-surface p-4">
            <View className="h-9 w-9 items-center justify-center rounded-full bg-primary/15">
              <MapPin size={17} color="#FFA052" />
            </View>
            <View>
              <Text className="font-semibold text-base text-foreground">Open now · 0.8 km away</Text>
              <Text className="mt-0.5 text-sm text-foreground-muted">14 Adeola Odeku St, Victoria Island</Text>
            </View>
          </View>

          {/* Why Tastiq picked this */}
          <View className="mt-6 overflow-hidden rounded-2xl border border-primary-700 bg-surface-3 p-5">
            <View className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-primary/10" />
            <View className="flex-row items-center gap-2 mb-3">
              <Sparkles size={16} color="#FFA052" />
              <Text className="font-semibold text-sm text-primary-300">WHY TASTIQ THINKS YOU'LL LIKE IT</Text>
            </View>
            {whyReasons.map((reason) => (
              <View key={reason} className="mt-2 flex-row items-start gap-2">
                <Check size={15} color="#FFA052" />
                <Text className="flex-1 text-sm leading-5 text-foreground-secondary">{reason}</Text>
              </View>
            ))}

            {/* Match signals */}
            <View className="mt-4 flex-row gap-2">
              {matchSignals.map((signal) => (
                <View
                  key={signal.label}
                  className="rounded-pill border border-primary-700 bg-primary/10 px-3 py-1.5"
                >
                  <Text className="font-semibold text-xs text-primary-300">{signal.value}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Popular meals */}
          <View className="mt-8">
            <SectionHeader title="Popular meals" actionLabel="Full menu" onAction={() => {}} />
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="-mr-5 mb-2"
          >
            {meals.slice(0, 3).map((meal) => (
              <FoodCard
                key={meal.id}
                meal={{ ...meal, restaurant: restaurant.name }}
                onPress={() => router.push(`/meal/${meal.id}`)}
              />
            ))}
          </ScrollView>

          {/* Menu categories */}
          <Text className="mt-8 mb-4 font-bold text-xl text-foreground">Menu categories</Text>
          <View className="flex-row flex-wrap gap-2">
            {['Starters', 'Mains', 'Bowls', 'Drinks', 'Desserts'].map((cat) => (
              <Pressable
                key={cat}
                accessibilityRole="button"
                className="rounded-pill border border-border bg-surface-3 px-4 py-2.5 active:opacity-75"
              >
                <Text className="font-medium text-sm text-foreground-secondary">{cat}</Text>
              </Pressable>
            ))}
          </View>

          {/* Reviews */}
          <Text className="mt-8 mb-4 font-bold text-xl text-foreground">Reviews</Text>
          <View className="rounded-xl border border-border bg-surface p-4">
            <View className="flex-row items-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={13} fill="#FFA052" color="#FFA052" />
              ))}
            </View>
            <Text className="text-sm leading-5 text-foreground-secondary">
              "The smoky flavors were exactly my kind of comfort food. Bold, generous, and honestly
              one of the best places on the island."
            </Text>
            <Text className="mt-2 text-xs text-foreground-muted">— Tastiq community member</Text>
          </View>

          <TastiqButton
            title="Reserve a table"
            className="mt-8"
            onPress={() => router.push({ pathname: '/reservation', params: { restaurantId: restaurant.id } } as never)}
          />
        </View>
      </ScrollView>
    </View>
  );
}
