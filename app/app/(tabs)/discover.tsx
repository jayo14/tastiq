import { router } from 'expo-router';
import { Filter, Search, Sparkles, TrendingUp } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { FoodCard } from '@/components/food-card';
import { RestaurantCard } from '@/components/restaurant/restaurant-card';
import { FilterSheet } from '@/components/search/filter-sheet';
import { AmbientGlow, DotPattern } from '@/components/brand/atmosphere';
import { FoodImage } from '@/components/food/images';
import { SectionHeader } from '@/components/ui/tastiq';
import { Chip } from '@/components/ui/global';
import { cuisines, meals, restaurants } from '@/lib/food-data';

const personalisedSections = [
  { id: 'smoky', label: 'Because you like smoky meals', mealIdx: [0, 2] },
  { id: 'budget', label: 'Fits your usual budget', mealIdx: [1, 3] },
  { id: 'trending', label: 'Trending near you', mealIdx: [2, 0] },
];

export default function DiscoverScreen() {
  const [filtersVisible, setFiltersVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('For you');
  const filters = ['For you', 'Meals', 'Restaurants', 'Recipes', 'Trending'];

  return (
    <View className="flex-1 bg-background">
      <AmbientGlow position="top-right" />
      <DotPattern position="top-right" opacity="subtle" density="high" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-28 pt-16"
      >
        {/* Header */}
        <View className="px-5">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="font-bold text-[30px] leading-[36px] text-foreground">Discover</Text>
              <Text className="mt-1 text-base text-foreground-secondary">
                Places and meals picked for you.
              </Text>
            </View>
            <Pressable
              accessibilityLabel="Open filters"
              onPress={() => setFiltersVisible(true)}
              className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface-3"
            >
              <Filter size={20} color="#FFA052" />
            </Pressable>
          </View>

          {/* Search */}
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/search')}
            className="mt-5 h-14 flex-row items-center gap-3 rounded-pill border border-border bg-surface px-5"
          >
            <Search size={20} color="#8D827B" />
            <Text className="text-base text-foreground-muted">Search your next favourite</Text>
          </Pressable>

          {/* Filter tabs */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mt-4 -mx-5 px-5"
            contentContainerClassName="gap-2"
          >
            {filters.map((f) => (
              <Chip key={f} label={f} selected={activeFilter === f} onPress={() => setActiveFilter(f)} />
            ))}
          </ScrollView>
        </View>

        {/* Personalisation banner */}
        <View className="mx-5 mt-7 overflow-hidden rounded-2xl border border-primary-700 bg-surface-3 p-5">
          <View className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-primary/15" />
          <View className="flex-row items-center gap-2 mb-3">
            <Sparkles size={17} color="#FFA052" />
            <Text className="font-semibold text-sm text-primary-300">TASTIQ FOR YOU</Text>
          </View>
          <Text className="font-bold text-xl leading-[26px] text-foreground">
            92% of tonight's picks fit your profile.
          </Text>
          <Text className="mt-2 text-sm leading-5 text-foreground-secondary">
            Smoky, bold, and within your usual budget. Here's what we found.
          </Text>
          <View className="mt-4 flex-row flex-wrap gap-2">
            {['Smoky', 'Medium spice', 'Under ₦10k'].map((tag) => (
              <View key={tag} className="rounded-pill border border-primary-700 bg-primary/10 px-3 py-1">
                <Text className="font-semibold text-xs text-primary-300">{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Picked for you tonight */}
        <View className="mt-8 px-5">
          <SectionHeader title="Picked for you tonight" actionLabel="See all" onAction={() => {}} />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="-mr-0 mb-2 pl-5"
          contentContainerClassName="pr-5"
        >
          {meals.slice(0, 4).map((meal) => (
            <View key={meal.id} className="relative mr-3">
              <FoodCard meal={meal} onPress={() => router.push(`/meal/${meal.id}`)} />
              <View className="absolute left-3 top-3 rounded-pill bg-primary/90 px-2.5 py-1">
                <Text className="font-bold text-xs text-background">{meal.match}% match</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Personalised sections */}
        {personalisedSections.map((section) => (
          <View key={section.id} className="mt-7">
            <View className="px-5">
              <SectionHeader title={section.label} actionLabel="See all" onAction={() => {}} />
            </View>
            {restaurants.slice(0, 1).map((restaurant) => (
              <View key={restaurant.id} className="px-5">
                <RestaurantCard
                  restaurant={{ ...restaurant, open: true, distance: '1.2 km' }}
                  onPress={() => router.push(`/restaurant/${restaurant.id}`)}
                />
              </View>
            ))}
          </View>
        ))}

        {/* Trending */}
        <View className="mt-7 px-5">
          <View className="flex-row items-center gap-2 mb-4">
            <TrendingUp size={20} color="#FFA052" />
            <Text className="font-bold text-[20px] leading-[26px] text-foreground">Trending nearby</Text>
          </View>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mb-2 pl-5"
          contentContainerClassName="pr-5"
        >
          {meals.slice(1).map((meal) => (
            <View key={meal.id} className="relative mr-3">
              <FoodCard meal={meal} onPress={() => router.push(`/meal/${meal.id}`)} />
              <View className="absolute left-3 top-3 rounded-pill bg-background/80 px-2.5 py-1">
                <Text className="font-bold text-xs text-primary-300">{meal.match}% match</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Explore cuisines */}
        <View className="mt-7 px-5">
          <SectionHeader title="Explore by cuisine" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="-mx-5 px-5"
            contentContainerClassName="gap-3"
          >
            {cuisines.map((cuisine, index) => (
              <Pressable
                key={cuisine}
                accessibilityRole="button"
                onPress={() => router.push('/search')}
                className="items-center gap-2"
              >
                <FoodImage
                  uri={meals[index % meals.length].image}
                  alt={cuisine}
                  className="h-16 w-16 rounded-full border border-border"
                />
                <Text className="font-medium text-sm text-foreground-secondary">{cuisine}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Restaurants near you */}
        <View className="mt-7 px-5">
          <SectionHeader title="Near you" actionLabel="Map" onAction={() => {}} />
          {restaurants.map((restaurant, index) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={{ ...restaurant, open: index !== 2, distance: `${index + 1}.${index + 2} km` }}
              onPress={() => router.push(`/restaurant/${restaurant.id}`)}
            />
          ))}
        </View>
      </ScrollView>

      <FilterSheet visible={filtersVisible} onClose={() => setFiltersVisible(false)} />
    </View>
  );
}
