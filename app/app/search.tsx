import { router } from 'expo-router';
import { ArrowLeft, Filter, Search as SearchIcon, TrendingUp, X } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import { FlatList, ListRenderItem, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import { Screen } from '@/components/layout/screen';
import { Chip, EmptyState, IconButton } from '@/components/ui/global';
import { FilterSheet } from '@/components/search/filter-sheet';
import { meals, recipes, restaurants } from '@/lib/search-data';

const tabs = ['All', 'Meals', 'Restaurants', 'Recipes'] as const;

type SearchResult =
  | { id: string; item: (typeof meals)[number]; type: 'meal' }
  | { id: string; item: (typeof restaurants)[number]; type: 'restaurant' }
  | { id: string; item: (typeof recipes)[number]; type: 'recipe' };

function MatchPill({ score }: { score: number }) {
  return (
    <View className="rounded-pill bg-primary/15 px-2.5 py-1">
      <Text className="font-bold text-xs text-primary-300">{score}% match</Text>
    </View>
  );
}

function MealResultRow({ item, onPress }: { item: (typeof meals)[number]; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="flex-row items-center gap-3 py-3 border-b border-border"
    >
      <Image
        source={{ uri: item.image }}
        contentFit="cover"
        className="h-14 w-14 rounded-xl"
      />
      <View className="flex-1">
        <Text className="font-semibold text-base text-foreground" numberOfLines={1}>{item.name}</Text>
        <Text className="mt-0.5 text-sm text-foreground-muted" numberOfLines={1}>{item.restaurant}</Text>
        <View className="mt-1.5 flex-row items-center gap-2">
          <MatchPill score={item.match} />
          <Text className="text-xs text-foreground-muted">{item.price} · {item.time}</Text>
        </View>
      </View>
    </Pressable>
  );
}

function RestaurantResultRow({ item, onPress }: { item: (typeof restaurants)[number]; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="flex-row items-center gap-3 py-3 border-b border-border"
    >
      <Image
        source={{ uri: item.image }}
        contentFit="cover"
        className="h-14 w-14 rounded-xl"
      />
      <View className="flex-1">
        <Text className="font-semibold text-base text-foreground" numberOfLines={1}>{item.name}</Text>
        <Text className="mt-0.5 text-sm text-foreground-muted">{item.cuisine}</Text>
        <View className="mt-1.5 flex-row items-center gap-2">
          <MatchPill score={item.match} />
          <Text className="text-xs text-foreground-muted">{item.rating} ★ · {item.time}</Text>
        </View>
      </View>
    </Pressable>
  );
}

function RecipeResultRow({ item, onPress }: { item: (typeof recipes)[number]; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="flex-row items-center gap-3 py-3 border-b border-border"
    >
      <Image
        source={{ uri: item.image }}
        contentFit="cover"
        className="h-14 w-14 rounded-xl"
      />
      <View className="flex-1">
        <Text className="font-semibold text-base text-foreground" numberOfLines={1}>{item.name}</Text>
        <Text className="mt-0.5 text-sm text-foreground-muted">{item.time} · {item.difficulty}</Text>
        <View className="mt-1.5 flex-row items-center gap-2">
          <MatchPill score={item.match} />
        </View>
      </View>
    </Pressable>
  );
}

const suggestedMeals = [
  { label: 'Smoky jollof', sub: 'Because you loved it last time', match: 98 },
  { label: 'Suya power bowl', sub: 'High protein · Fits your budget', match: 94 },
  { label: 'Miso glazed salmon', sub: 'Similar to meals you\'ve loved', match: 92 },
];

export default function SearchScreen() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('All');
  const [query, setQuery] = useState('');
  const [filtersVisible, setFiltersVisible] = useState(false);
  const lower = query.toLowerCase();

  const mealResults = useMemo(
    () => meals.filter((item) => `${item.name} ${item.restaurant}`.toLowerCase().includes(lower)),
    [lower]
  );
  const restaurantResults = useMemo(
    () => restaurants.filter((item) => `${item.name} ${item.cuisine}`.toLowerCase().includes(lower)),
    [lower]
  );
  const recipeResults = useMemo(
    () => recipes.filter((item) => item.name.toLowerCase().includes(lower)),
    [lower]
  );

  const results = useMemo<SearchResult[]>(() => [
    ...(tab !== 'Restaurants' && tab !== 'Recipes' ? mealResults.map((item) => ({ id: `meal-${item.id}`, item, type: 'meal' as const })) : []),
    ...(tab !== 'Meals' && tab !== 'Recipes' ? restaurantResults.map((item) => ({ id: `rest-${item.id}`, item, type: 'restaurant' as const })) : []),
    ...(tab !== 'Meals' && tab !== 'Restaurants' ? recipeResults.map((item) => ({ id: `rec-${item.id}`, item, type: 'recipe' as const })) : []),
  ], [mealResults, recipeResults, restaurantResults, tab]);

  const renderResult = useCallback<ListRenderItem<SearchResult>>(({ item }) => {
    if (item.type === 'meal') return <MealResultRow item={item.item} onPress={() => router.push(`/meal/${item.item.id}`)} />;
    if (item.type === 'restaurant') return <RestaurantResultRow item={item.item} onPress={() => router.push(`/restaurant/${item.item.id}`)} />;
    return <RecipeResultRow item={item.item} onPress={() => router.push(`/recipe/${item.item.id}`)} />;
  }, []);

  const searchBar = (
    <View className="flex-row items-center gap-2">
      <IconButton icon={ArrowLeft} label="Back" onPress={() => router.back()} />
      <View className="h-14 flex-1 flex-row items-center gap-2 rounded-pill border border-border bg-surface px-4">
        <SearchIcon size={19} color="#8D827B" />
        <TextInput
          autoFocus
          value={query}
          onChangeText={setQuery}
          placeholder="Search meals, restaurants, cuisines..."
          placeholderTextColor="#8D827B"
          className="flex-1 text-base text-foreground"
          returnKeyType="search"
        />
        {query ? (
          <Pressable accessibilityLabel="Clear search" onPress={() => setQuery('')}>
            <X size={18} color="#8D827B" />
          </Pressable>
        ) : null}
      </View>
      <Pressable
        accessibilityLabel="Open filters"
        onPress={() => setFiltersVisible(true)}
        className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
      >
        <Filter size={19} color="#FFA052" />
      </Pressable>
    </View>
  );

  const tabBar = (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="mt-4"
      contentContainerClassName="gap-2"
    >
      {tabs.map((t) => (
        <Chip key={t} label={t} selected={tab === t} onPress={() => setTab(t)} />
      ))}
    </ScrollView>
  );

  if (query) {
    return (
      <Screen scroll={false} className="pt-4">
        {searchBar}
        {tabBar}
        {results.length > 0 ? (
          <Text className="mt-5 mb-2 text-sm text-foreground-muted">
            {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
          </Text>
        ) : null}
        <FlatList
          data={results}
          renderItem={renderResult}
          keyExtractor={(item) => item.id}
          className="mt-2 flex-1"
          contentContainerClassName="pb-10"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyState
              title="Nothing matched this craving yet."
              detail="Try another search, flavour, or occasion."
              actionLabel="Clear search"
              onAction={() => setQuery('')}
            />
          }
        />
        <FilterSheet visible={filtersVisible} onClose={() => setFiltersVisible(false)} />
      </Screen>
    );
  }

  return (
    <Screen className="pt-4">
      {searchBar}
      {tabBar}

      <View className="mt-8">
        <Text className="mb-3 font-bold text-xl text-foreground">Recent searches</Text>
        <View className="flex-row flex-wrap gap-2">
          {['Smoky jollof', 'High protein', 'Victoria Island', 'Quick dinner'].map((item) => (
            <Chip key={item} label={item} onPress={() => setQuery(item)} />
          ))}
        </View>

        <View className="mt-9 flex-row items-center gap-2">
          <TrendingUp size={19} color="#FFA052" />
          <Text className="font-bold text-xl text-foreground">Trending now</Text>
        </View>
        <View className="mt-3 flex-row flex-wrap gap-2">
          {['Sunday brunch', 'Suya', 'Best pasta', 'Healthy bowls', 'Night bites'].map((item) => (
            <Chip key={item} label={item} onPress={() => setQuery(item)} />
          ))}
        </View>

        <Text className="mt-9 mb-4 font-bold text-xl text-foreground">Suggested for you</Text>
        {suggestedMeals.map((meal) => (
          <Pressable
            key={meal.label}
            accessibilityRole="button"
            onPress={() => setQuery(meal.label)}
            className="flex-row items-center justify-between py-3 border-b border-border"
          >
            <View className="flex-1">
              <Text className="font-semibold text-base text-foreground">{meal.label}</Text>
              <Text className="mt-0.5 text-sm text-foreground-muted">{meal.sub}</Text>
            </View>
            <View className="rounded-pill bg-primary/15 px-2.5 py-1">
              <Text className="font-bold text-xs text-primary-300">{meal.match}% match</Text>
            </View>
          </Pressable>
        ))}
      </View>
      <FilterSheet visible={filtersVisible} onClose={() => setFiltersVisible(false)} />
    </Screen>
  );
}
