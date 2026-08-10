import { router } from 'expo-router';
import { Bell, Menu, Search, Sparkles } from 'lucide-react-native';
import { ScrollView, Text, View, Pressable } from 'react-native';
import { FoodCard } from '@/components/food-card';
import { SectionHeader, TastiqButton } from '@/components/ui/tastiq';
import { cuisines, meals, restaurants } from '@/lib/food-data';
import { RestaurantRow } from '@/components/restaurant-row';
import { AmbientGlow, DotPattern, ParticleField } from '@/components/brand/atmosphere';
import { FoodImage } from '@/components/food/images';
import { AIInput } from '@/components/ai/ai-input';

export default function HomeScreen() {
  return <View className="flex-1 bg-background"><AmbientGlow position="top-right" /><DotPattern position="top-right" opacity="subtle" density="high" /><ParticleField className="right-0 top-16 w-24" /><ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-32">
    <View className="px-5 pt-16"><View className="mb-10 flex-row items-center justify-between"><Pressable className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"><Menu size={20} color="#F8F4F1"/></Pressable><Pressable className="flex-row items-center gap-2"><View className="h-10 w-10 items-center justify-center rounded-full bg-primary"><Text className="font-extrabold text-lg text-background">A</Text></View><View><Text className="text-xs text-foreground-muted">Welcome</Text><Text className="font-semibold text-sm text-foreground">Amara</Text></View></Pressable><Pressable className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"><Bell size={19} color="#F8F4F1" /></Pressable></View>
      <Text className="font-bold text-[30px] leading-[36px] text-foreground">What’s on your{`\n`}mind? I’ll find the</Text><Text className="mb-6 font-bold text-[30px] leading-[36px] text-primary-300">perfect meal.</Text>
      <View className="mb-8 h-36 items-center justify-center"><View className="h-28 w-28 rounded-full bg-primary/20"/><View className="absolute h-16 w-16 rounded-full border border-primary/40 bg-primary/20"/></View><Pressable onPress={() => router.push('/(tabs)/discover')} className="mb-4 flex-row items-center gap-3 rounded-pill border border-border bg-surface px-5 py-4"><Search size={20} color="#8D827B"/><Text className="text-base text-foreground-muted">Search meals, restaurants, cuisines</Text></Pressable><View className="mb-8"><AIInput /></View>
      <View className="mb-9 overflow-hidden rounded-2xl border border-primary-700 bg-surface-3 p-5"><View className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-primary/20" /><View className="flex-row items-start justify-between"><View className="flex-1 pr-3"><View className="mb-3 flex-row items-center gap-2"><Sparkles size={17} color="#FFA052"/><Text className="font-semibold text-sm text-primary-300">TASTIQ FOR YOU</Text></View><Text className="font-bold text-xl leading-[26px] text-foreground">Craving something bold tonight?</Text><Text className="mt-2 text-sm leading-5 text-foreground-secondary">I found three smoky, spicy plates that match your taste.</Text></View><FoodImage uri={meals[0].image} alt={meals[0].name} className="h-24 w-24 rounded-xl" /></View><TastiqButton label="Show my picks" className="mt-5 h-11" onPress={() => router.push('/(tabs)/assistant')} /></View>
      <SectionHeader title="Made for your taste" action="See all" /><ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mr-5 mb-9">{meals.slice(0, 3).map((meal) => <FoodCard key={meal.id} meal={meal} onPress={() => router.push(`/meal/${meal.id}`)} />)}</ScrollView>
      <SectionHeader title="Explore cuisines" /><ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mr-5 mb-9">{cuisines.map((cuisine, index) => <Pressable key={cuisine} className="mr-3 items-center gap-2"><FoodImage uri={meals[index % meals.length].image} alt={cuisine} className="h-16 w-16 rounded-full border border-border"/><Text className="font-medium text-sm text-foreground-secondary">{cuisine}</Text></Pressable>)}</ScrollView>
      <SectionHeader title="Nearby and loved" action="Map" />{restaurants.map((restaurant) => <RestaurantRow key={restaurant.id} restaurant={restaurant} onPress={() => router.push(`/restaurant/${restaurant.id}`)} />)}</View>
  </ScrollView></View>;
}
