import { router } from 'expo-router';
import { Heart, Clock3 } from 'lucide-react-native';
import { useState } from 'react';
import { Image } from 'expo-image';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { FoodCard } from '@/components/food-card';
import { RestaurantCard } from '@/components/restaurant/restaurant-card';
import { Chip, EmptyState } from '@/components/ui/global';
import { meals, restaurants } from '@/lib/food-data';
import { recipes } from '@/lib/search-data';

type Tab = 'Meals' | 'Restaurants' | 'Recipes';

const savedMeals = meals;
const savedRestaurants = restaurants.slice(0, 2);
const savedRecipes = recipes.slice(0, 1);

function RecipeFavoriteRow({ recipe }: { recipe: (typeof recipes)[number] }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(`/recipe/${recipe.id}`)}
      className="flex-row items-center gap-3 py-3.5 border-b border-border"
    >
      <Image source={{ uri: recipe.image }} contentFit="cover" className="h-14 w-14 rounded-xl" />
      <View className="flex-1">
        <Text className="font-semibold text-base text-foreground" numberOfLines={1}>{recipe.name}</Text>
        <View className="mt-1 flex-row items-center gap-2">
          <Clock3 size={12} color="#8D827B" />
          <Text className="text-xs text-foreground-muted">{recipe.time} · {recipe.difficulty}</Text>
        </View>
        <View className="mt-1.5 rounded-pill self-start bg-primary/15 px-2.5 py-0.5">
          <Text className="font-bold text-xs text-primary-300">{recipe.match}% match</Text>
        </View>
      </View>
      <Pressable accessibilityLabel="Remove from saved" className="p-2">
        <Heart size={18} color="#FFA052" fill="#FFA052" />
      </Pressable>
    </Pressable>
  );
}

export default function FavoritesScreen() {
  const [tab, setTab] = useState<Tab>('Meals');

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-5 pb-12 pt-16"
      >
        {/* Header */}
        <View className="flex-row items-center gap-3">
          <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/15">
            <Heart size={20} color="#FFA052" />
          </View>
          <View>
            <Text className="font-bold text-[30px] leading-[36px] text-foreground">Saved</Text>
            <Text className="text-sm text-foreground-muted">
              {savedMeals.length} meals · {savedRestaurants.length} restaurants · {savedRecipes.length} recipes
            </Text>
          </View>
        </View>

        {/* Tabs */}
        <View className="mt-6 flex-row gap-2">
          {(['Meals', 'Restaurants', 'Recipes'] as Tab[]).map((t) => (
            <Chip key={t} label={t} selected={tab === t} onPress={() => setTab(t)} />
          ))}
        </View>

        {/* Meals tab */}
        {tab === 'Meals' ? (
          savedMeals.length > 0 ? (
            <View className="mt-6">
              {savedMeals.map((meal) => (
                <Pressable
                  key={meal.id}
                  accessibilityRole="button"
                  onPress={() => router.push(`/meal/${meal.id}`)}
                  className="flex-row items-center gap-3 py-3.5 border-b border-border"
                >
                  <Image source={{ uri: meal.image }} contentFit="cover" className="h-[60px] w-[60px] rounded-xl" />
                  <View className="flex-1">
                    <Text className="font-semibold text-base text-foreground" numberOfLines={1}>{meal.name}</Text>
                    <Text className="mt-0.5 text-sm text-foreground-muted">{meal.restaurant}</Text>
                    <View className="mt-1.5 flex-row items-center gap-2">
                      <View className="rounded-pill bg-primary/15 px-2.5 py-0.5">
                        <Text className="font-bold text-xs text-primary-300">{meal.match}% match</Text>
                      </View>
                      <Text className="text-xs text-foreground-muted">{meal.price}</Text>
                    </View>
                  </View>
                  <Pressable accessibilityLabel="Remove from saved" className="p-2">
                    <Heart size={18} color="#FFA052" fill="#FFA052" />
                  </Pressable>
                </Pressable>
              ))}
            </View>
          ) : (
            <EmptyState
              title="No saved meals yet."
              detail="Tap the heart on any meal to save it here."
              actionLabel="Browse meals"
              onAction={() => router.push('/(tabs)/discover')}
            />
          )
        ) : null}

        {/* Restaurants tab */}
        {tab === 'Restaurants' ? (
          savedRestaurants.length > 0 ? (
            <View className="mt-6">
              {savedRestaurants.map((restaurant, index) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={{ ...restaurant, open: index === 0, distance: `${index + 1}.2 km` }}
                  onPress={() => router.push(`/restaurant/${restaurant.id}`)}
                />
              ))}
            </View>
          ) : (
            <EmptyState
              title="No saved restaurants yet."
              detail="Save restaurants you love and find them here."
              actionLabel="Explore nearby"
              onAction={() => router.push('/(tabs)/discover')}
            />
          )
        ) : null}

        {/* Recipes tab */}
        {tab === 'Recipes' ? (
          savedRecipes.length > 0 ? (
            <View className="mt-6">
              {savedRecipes.map((recipe) => (
                <RecipeFavoriteRow key={recipe.id} recipe={recipe} />
              ))}
            </View>
          ) : (
            <EmptyState
              title="No saved recipes yet."
              detail="Bookmark recipes you want to cook and they'll live here."
              actionLabel="Browse recipes"
              onAction={() => router.push('/recipes')}
            />
          )
        ) : null}
      </ScrollView>
    </View>
  );
}
