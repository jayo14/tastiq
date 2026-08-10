import { router } from 'expo-router';
import { Bookmark, Clock3 } from 'lucide-react-native';
import { Image } from 'expo-image';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { AmbientGlow, DotPattern } from '@/components/brand/atmosphere';
import { SectionHeader } from '@/components/ui/tastiq';
import { recipes } from '@/lib/search-data';

type Recipe = (typeof recipes)[number];

function RecipeCard({ recipe, large = false }: { recipe: Recipe; large?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(`/recipe/${recipe.id}`)}
      className="mb-4 overflow-hidden rounded-2xl border border-border bg-surface"
    >
      <View className={large ? 'h-52' : 'h-44'}>
        <Image source={{ uri: recipe.image }} contentFit="cover" className="h-full w-full" />
        {/* Match badge */}
        <View className="absolute left-3 top-3 rounded-pill bg-primary/90 px-2.5 py-1">
          <Text className="font-bold text-xs text-background">{recipe.match}% match</Text>
        </View>
        {/* Bookmark */}
        <Pressable
          accessibilityLabel="Save recipe"
          className="absolute right-3 top-3 h-8 w-8 items-center justify-center rounded-full bg-background/80"
        >
          <Bookmark size={16} color="#FFA052" />
        </Pressable>
        {/* Gradient overlay at bottom */}
        <View className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background/80 to-transparent" />
      </View>
      <View className="p-4">
        <Text className="font-bold text-lg text-foreground">{recipe.name}</Text>
        <View className="mt-2 flex-row items-center gap-3">
          <View className="flex-row items-center gap-1">
            <Clock3 size={13} color="#8D827B" />
            <Text className="text-xs text-foreground-secondary">{recipe.time}</Text>
          </View>
          <Text className="text-xs text-foreground-secondary">{recipe.difficulty}</Text>
          <View className="rounded-pill border border-border bg-surface-3 px-2 py-0.5">
            <Text className="text-xs text-foreground-muted">{recipe.match}% match</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

function RecipeRow({ recipe }: { recipe: Recipe }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(`/recipe/${recipe.id}`)}
      className="flex-row items-center gap-3 py-3 border-b border-border"
    >
      <Image source={{ uri: recipe.image }} contentFit="cover" className="h-14 w-14 rounded-xl" />
      <View className="flex-1">
        <Text className="font-semibold text-base text-foreground" numberOfLines={1}>{recipe.name}</Text>
        <View className="mt-1 flex-row items-center gap-2">
          <Clock3 size={12} color="#8D827B" />
          <Text className="text-xs text-foreground-muted">{recipe.time} · {recipe.difficulty}</Text>
        </View>
      </View>
      <View className="rounded-pill bg-primary/15 px-2.5 py-1">
        <Text className="font-bold text-xs text-primary-300">{recipe.match}%</Text>
      </View>
    </Pressable>
  );
}

const sections = [
  { id: 'quick', title: 'Quick meals', subtitle: 'Under 30 minutes', indices: [1] },
  { id: 'nigerian', title: 'Nigerian favourites', subtitle: 'Classics you\'ll come back to', indices: [0] },
  { id: 'protein', title: 'High protein', subtitle: 'Fuel without the fuss', indices: [2, 1] },
  { id: 'budget', title: 'Budget-friendly', subtitle: 'Great food, light on spend', indices: [0, 2] },
];

export default function RecipesScreen() {
  return (
    <View className="flex-1 bg-background">
      <AmbientGlow position="top-right" />
      <DotPattern position="top-right" opacity="subtle" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="px-5 pb-12 pt-16">
        <Text className="font-bold text-[30px] leading-[36px] text-foreground">Recipes for you</Text>
        <Text className="mt-2 text-base text-foreground-secondary">
          Cook something that feels like you.
        </Text>

        {/* Featured recipe */}
        <View className="mt-7">
          <SectionHeader title="Picked for you tonight" actionLabel="See all" onAction={() => {}} />
          <RecipeCard recipe={recipes[0]} large />
        </View>

        {/* Other sections */}
        {sections.map((section) => (
          <View key={section.id} className="mt-7">
            <SectionHeader title={section.title} actionLabel="See all" onAction={() => {}} />
            <Text className="-mt-2 mb-4 text-sm text-foreground-muted">{section.subtitle}</Text>
            {section.indices.map((idx) =>
              idx < recipes.length ? <RecipeRow key={recipes[idx].id} recipe={recipes[idx]} /> : null
            )}
          </View>
        ))}

        {/* Cuisine exploration */}
        <View className="mt-9">
          <SectionHeader title="Explore by cuisine" />
          <View className="flex-row flex-wrap gap-2">
            {['Nigerian', 'Italian', 'Japanese', 'Mediterranean', 'Thai', 'Mexican'].map((c) => (
              <Pressable
                key={c}
                accessibilityRole="button"
                className="rounded-pill border border-border bg-surface-3 px-4 py-2.5 active:opacity-75"
              >
                <Text className="font-medium text-sm text-foreground-secondary">{c}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
