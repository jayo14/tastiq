import { router } from 'expo-router';
import { ArrowLeft, Filter, Search as SearchIcon, TrendingUp, X } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import { FlatList, ListRenderItem, ScrollView, Text, TextInput, View, Pressable } from 'react-native';
import { Screen } from '@/components/layout/screen';
import { Chip, EmptyState, IconButton } from '@/components/ui/global';
import { MealResult, RecipeResult, RestaurantResult } from '@/components/search/search-results';
import { meals, recipes, restaurants } from '@/lib/search-data';

const tabs = ['All', 'Meals', 'Restaurants', 'Recipes'] as const;

type SearchResult =
  | { id: string; item: (typeof meals)[number]; type: 'meal' }
  | { id: string; item: (typeof restaurants)[number]; type: 'restaurant' }
  | { id: string; item: (typeof recipes)[number]; type: 'recipe' };

export default function SearchScreen() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('All');
  const [query, setQuery] = useState('');
  const lower = query.toLowerCase();
  const mealResults = useMemo(() => meals.filter((item) => `${item.name} ${item.restaurant}`.toLowerCase().includes(lower)), [lower]);
  const restaurantResults = useMemo(() => restaurants.filter((item) => `${item.name} ${item.cuisine}`.toLowerCase().includes(lower)), [lower]);
  const recipeResults = useMemo(() => recipes.filter((item) => item.name.toLowerCase().includes(lower)), [lower]);
  const results = useMemo<SearchResult[]>(() => [
    ...(tab !== 'Restaurants' ? mealResults.map((item) => ({ id: `meal-${item.id}`, item, type: 'meal' as const })) : []),
    ...(tab !== 'Meals' && tab !== 'Recipes' ? restaurantResults.map((item) => ({ id: `restaurant-${item.id}`, item, type: 'restaurant' as const })) : []),
    ...(tab !== 'Meals' && tab !== 'Restaurants' ? recipeResults.map((item) => ({ id: `recipe-${item.id}`, item, type: 'recipe' as const })) : []),
  ], [mealResults, recipeResults, restaurantResults, tab]);

  const renderResult = useCallback<ListRenderItem<SearchResult>>(({ item }) => {
    if (item.type === 'meal') return <MealResult {...item.item} onPress={() => router.push(`/meal/${item.item.id}`)}/>;
    if (item.type === 'restaurant') return <RestaurantResult {...item.item} onPress={() => router.push(`/restaurant/${item.item.id}`)}/>;
    return <RecipeResult recipe={item.item}/>;
  }, []);

  const header = <><View className="flex-row items-center gap-2"><IconButton icon={ArrowLeft} label="Back" onPress={() => router.back()}/><View className="h-14 flex-1 flex-row items-center gap-2 rounded-pill border border-border bg-surface px-4"><SearchIcon size={19} color="#8D827B"/><TextInput autoFocus value={query} onChangeText={setQuery} placeholder="Search meals, restaurants, cuisines..." placeholderTextColor="#8D827B" className="flex-1 text-base text-foreground"/>{query ? <Pressable onPress={() => setQuery('')}><X size={18} color="#8D827B"/></Pressable> : null}</View><IconButton icon={Filter} label="Filter"/></View><ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-5"><View className="flex-row gap-2">{tabs.map((item) => <Chip key={item} label={item} selected={tab === item} onPress={() => setTab(item)}/>)}</View></ScrollView></>;

  if (query) return <Screen scroll={false} className="pt-4">{header}<FlatList data={results} renderItem={renderResult} keyExtractor={(item) => item.id} className="mt-8 flex-1" contentContainerClassName="pb-10" keyboardShouldPersistTaps="handled" ListEmptyComponent={<EmptyState title="Nothing matched this craving yet." detail="Try another search, flavour, or occasion." actionLabel="Try another search" onAction={() => setQuery('')}/>} /></Screen>;

  return <Screen className="pt-4">{header}<View className="mt-8"><Text className="mb-3 font-bold text-xl text-foreground">Recent searches</Text><View className="flex-row flex-wrap gap-2">{['Smoky jollof', 'High protein', 'Victoria Island'].map((item) => <Chip key={item} label={item} onPress={() => setQuery(item)}/>)}</View><View className="mt-10 flex-row items-center gap-2"><TrendingUp size={19} color="#FFA052"/><Text className="font-bold text-xl text-foreground">Trending now</Text></View><View className="mt-3 flex-row flex-wrap gap-2">{['Sunday brunch', 'Suya', 'Best pasta', 'Healthy bowls'].map((item) => <Chip key={item} label={item} onPress={() => setQuery(item)}/>)}</View><Text className="mt-10 mb-3 font-bold text-xl text-foreground">Suggested for you</Text><Text className="text-sm leading-5 text-foreground-muted">Search by a craving, mood, cuisine, restaurant, or recipe.</Text></View></Screen>;
}
