import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Filter, SlidersHorizontal } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Chip, EmptyState } from '@/components/ui/global';
import { FilterSheet } from '@/components/search/filter-sheet';
import { meals, restaurants } from '@/lib/food-data';

type ResultItem =
  | { id: string; kind: 'meal'; data: (typeof meals)[number] }
  | { id: string; kind: 'restaurant'; data: (typeof restaurants)[number] };

function MatchPill({ score }: { score: number }) {
  return (
    <View className="rounded-pill bg-primary/15 px-2.5 py-1">
      <Text className="font-bold text-xs text-primary-300">{score}% match</Text>
    </View>
  );
}

function MealRow({ item }: { item: (typeof meals)[number] }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(`/meal/${item.id}`)}
      className="flex-row items-center gap-3 py-3.5 border-b border-border"
    >
      <Image source={{ uri: item.image }} contentFit="cover" className="h-[60px] w-[60px] rounded-xl" />
      <View className="flex-1">
        <Text className="font-semibold text-base text-foreground" numberOfLines={1}>{item.name}</Text>
        <Text className="mt-0.5 text-sm text-foreground-muted">{item.restaurant}</Text>
        <View className="mt-2 flex-row items-center gap-2">
          <MatchPill score={item.match} />
          <Text className="text-xs text-foreground-muted">{item.price} · {item.time}</Text>
        </View>
      </View>
    </Pressable>
  );
}

function RestaurantRow({ item }: { item: (typeof restaurants)[number] }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(`/restaurant/${item.id}`)}
      className="flex-row items-center gap-3 py-3.5 border-b border-border"
    >
      <Image source={{ uri: item.image }} contentFit="cover" className="h-[60px] w-[60px] rounded-xl" />
      <View className="flex-1">
        <Text className="font-semibold text-base text-foreground" numberOfLines={1}>{item.name}</Text>
        <Text className="mt-0.5 text-sm text-foreground-muted">{item.cuisine}</Text>
        <View className="mt-2 flex-row items-center gap-2">
          <MatchPill score={item.match} />
          <Text className="text-xs text-foreground-muted">{item.rating} ★ · {item.time}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const sortOptions = ['Best match', 'Top rated', 'Fastest', 'Nearest'];

export default function SearchResultsScreen() {
  const { query = '' } = useLocalSearchParams<{ query: string }>();
  const [sort, setSort] = useState('Best match');
  const [filtersVisible, setFiltersVisible] = useState(false);
  const lower = (query as string).toLowerCase();

  const results = useMemo<ResultItem[]>(() => {
    const mealItems = meals
      .filter((m) => `${m.name} ${m.restaurant}`.toLowerCase().includes(lower))
      .map((m) => ({ id: `meal-${m.id}`, kind: 'meal' as const, data: m }));
    const restItems = restaurants
      .filter((r) => `${r.name} ${r.cuisine}`.toLowerCase().includes(lower))
      .map((r) => ({ id: `rest-${r.id}`, kind: 'restaurant' as const, data: r }));
    return [...mealItems, ...restItems];
  }, [lower]);

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="px-5 pt-14 pb-4 border-b border-border">
        <View className="flex-row items-center gap-3">
          <Pressable
            accessibilityLabel="Back"
            onPress={() => router.back()}
            className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
          >
            <ArrowLeft size={20} color="#F8F4F1" />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/search')}
            className="flex-1 h-11 flex-row items-center rounded-pill border border-border bg-surface px-4"
          >
            <Text className="text-base text-foreground" numberOfLines={1}>{query}</Text>
          </Pressable>
          <Pressable
            accessibilityLabel="Open filters"
            onPress={() => setFiltersVisible(true)}
            className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
          >
            <SlidersHorizontal size={19} color="#FFA052" />
          </Pressable>
        </View>

        {/* Sort chips */}
        <View className="mt-3 flex-row gap-2">
          {sortOptions.map((s) => (
            <Chip key={s} label={s} selected={sort === s} onPress={() => setSort(s)} />
          ))}
        </View>
      </View>

      {/* Results count */}
      <View className="px-5 py-3">
        <Text className="text-sm text-foreground-muted">
          {results.length} result{results.length !== 1 ? 's' : ''} for <Text className="font-semibold text-foreground">"{query}"</Text>
        </Text>
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentContainerClassName="px-5 pb-10"
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) =>
          item.kind === 'meal'
            ? <MealRow item={item.data} />
            : <RestaurantRow item={item.data} />
        }
        ListEmptyComponent={
          <EmptyState
            title="Nothing matched this craving yet."
            detail="Try a different search or adjust your filters."
            actionLabel="Search again"
            onAction={() => router.push('/search')}
          />
        }
      />

      <FilterSheet visible={filtersVisible} onClose={() => setFiltersVisible(false)} />
    </View>
  );
}
