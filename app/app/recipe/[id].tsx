import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Bookmark, Check, Clock3, ChefHat, Sparkles } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { recipes } from '@/lib/search-data';
import { TastiqButton } from '@/components/ui/tastiq';

const ingredientsByRecipe: Record<string, string[]> = {
  default: [
    'Firewood-smoked tomatoes',
    'Long-grain parboiled rice',
    'Chicken thighs or drumsticks',
    'Sweet plantain',
    'Scotch bonnet pepper',
    'Red onion, bay leaves',
  ],
};

const stepsByRecipe: { step: string; time: string }[] = [
  { step: 'Blend tomatoes, scotch bonnet and onion into a smooth purée. Fry in hot oil for 15 minutes until the raw smell fades.', time: '20 min' },
  { step: 'Season and sear the chicken until golden. Set aside while you build the rice.', time: '10 min' },
  { step: 'Pour washed rice into the sauce, add stock and a pinch of salt. Cover tightly on low heat.', time: '30 min' },
  { step: 'Fold in the chicken and rest for 5 minutes, then serve with fried plantain.', time: '10 min' },
];

export default function RecipeDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const recipe = recipes.find((item) => item.id === id) ?? recipes[0];
  const [saved, setSaved] = useState(false);
  const ingredients = ingredientsByRecipe[recipe.id] ?? ingredientsByRecipe.default;
  const [checkedIngredients, setCheckedIngredients] = useState<string[]>([]);

  const toggleIngredient = (ing: string) =>
    setCheckedIngredients((prev) =>
      prev.includes(ing) ? prev.filter((i) => i !== ing) : [...prev, ing]
    );

  return (
    <View className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-28">
        {/* Hero */}
        <View className="h-72">
          <Image source={{ uri: recipe.image }} contentFit="cover" className="h-full w-full" />
          <Pressable
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            className="absolute left-5 top-14 h-11 w-11 items-center justify-center rounded-full bg-background/80"
          >
            <ArrowLeft size={20} color="#F8F4F1" />
          </Pressable>
          <Pressable
            accessibilityLabel={saved ? 'Unsave recipe' : 'Save recipe'}
            onPress={() => setSaved((v) => !v)}
            className="absolute right-5 top-14 h-11 w-11 items-center justify-center rounded-full bg-background/80"
          >
            <Bookmark size={20} color="#FFA052" fill={saved ? '#FFA052' : 'none'} />
          </Pressable>

          {/* Match badge */}
          <View className="absolute bottom-4 left-5 rounded-pill bg-primary/90 px-3 py-1.5">
            <Text className="font-bold text-sm text-background">{recipe.match}% match for you</Text>
          </View>
        </View>

        {/* Content */}
        <View className="-mt-5 rounded-t-3xl bg-background px-5 pt-7">
          <Text className="font-bold text-[30px] leading-[36px] text-foreground">{recipe.name}</Text>
          <Text className="mt-1 text-base text-foreground-secondary">A recipe chosen for your taste.</Text>

          {/* Metrics */}
          <View className="mt-4 flex-row items-center gap-5">
            <View className="flex-row items-center gap-1.5">
              <Clock3 size={15} color="#8D827B" />
              <Text className="text-sm text-foreground-secondary">{recipe.time}</Text>
            </View>
            <View className="flex-row items-center gap-1.5">
              <ChefHat size={15} color="#8D827B" />
              <Text className="text-sm text-foreground-secondary">{recipe.difficulty}</Text>
            </View>
          </View>

          {/* WHY YOU'LL LOVE THIS */}
          <View className="mt-6 overflow-hidden rounded-2xl border border-primary-700 bg-surface-3 p-5">
            <View className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-primary/10" />
            <View className="flex-row items-center gap-2 mb-3">
              <Sparkles size={16} color="#FFA052" />
              <Text className="font-semibold text-sm text-primary-300">WHY YOU'LL LOVE THIS</Text>
            </View>
            {[
              'Because you love bold, smoky flavours',
              'Under 45 minutes from start to plate',
              'Similar to meals you\'ve saved',
            ].map((reason) => (
              <View key={reason} className="mt-2 flex-row items-start gap-2">
                <Check size={15} color="#FFA052" />
                <Text className="flex-1 text-sm leading-5 text-foreground-secondary">{reason}</Text>
              </View>
            ))}
          </View>

          {/* Ingredients — interactive checklist */}
          <Text className="mt-8 mb-4 font-bold text-xl text-foreground">Ingredients</Text>
          <Text className="mb-3 text-sm text-foreground-muted">Tap to check off what you have.</Text>
          {ingredients.map((ing) => {
            const checked = checkedIngredients.includes(ing);
            return (
              <Pressable
                key={ing}
                accessibilityRole="checkbox"
                accessibilityState={{ checked }}
                onPress={() => toggleIngredient(ing)}
                className="flex-row items-center gap-3 py-3 border-b border-border"
              >
                <View
                  className={`h-6 w-6 items-center justify-center rounded-full border ${checked ? 'border-primary bg-primary' : 'border-border bg-surface-3'}`}
                >
                  {checked ? <Check size={13} color="#090908" /> : null}
                </View>
                <Text
                  className={`text-base ${checked ? 'text-foreground-muted line-through' : 'text-foreground-secondary'}`}
                >
                  {ing}
                </Text>
              </Pressable>
            );
          })}

          {/* Steps */}
          <Text className="mt-8 mb-4 font-bold text-xl text-foreground">Method</Text>
          {stepsByRecipe.map((item, index) => (
            <View key={index} className="mb-5 flex-row gap-4">
              <View className="mt-0.5 h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary/15">
                <Text className="font-bold text-sm text-primary-300">{index + 1}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-base leading-6 text-foreground-secondary">{item.step}</Text>
                <View className="mt-2 flex-row items-center gap-1">
                  <Clock3 size={12} color="#8D827B" />
                  <Text className="text-xs text-foreground-muted">{item.time}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* CTA */}
      <View className="absolute bottom-0 left-0 right-0 border-t border-border bg-surface px-5 pb-8 pt-3">
        <TastiqButton
          title="Find ingredients nearby"
          onPress={() => router.push('/search')}
        />
      </View>
    </View>
  );
}
