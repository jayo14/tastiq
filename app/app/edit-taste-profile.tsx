import { router } from 'expo-router';
import { ArrowLeft, Check, Sparkles } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { TasteSlider } from '@/components/profile/taste-slider';
import { SectionHeader, Surface, TastiqButton } from '@/components/ui/tastiq';

const FOOD_PREFERENCES = [
  'Bowls', 'Rice dishes', 'Grilled', 'Soups & stews', 'Pasta',
  'Street food', 'Salads', 'Desserts', 'Sandwiches', 'Seafood',
];
const CUISINES = [
  'Nigerian', 'Italian', 'Japanese', 'Mediterranean', 'Thai',
  'Mexican', 'Lebanese', 'French', 'Indian', 'Chinese',
];
const INGREDIENT_DISLIKES = [
  'Mushrooms', 'Coconut', 'Peanuts', 'Shellfish',
  'Cilantro', 'Olives', 'Blue cheese', 'Raw onion',
];
const DIETARY = ['Vegetarian', 'Vegan', 'Halal', 'Gluten-free', 'Dairy-free', 'Keto', 'Kosher'];
const GOALS = [
  'Flavor first', 'High protein', 'Feel lighter', 'Budget-friendly',
  'Try something new', 'Discover local', 'Comfort food', 'Quick meals',
];

interface PreferenceChipsProps {
  onToggle: (value: string) => void;
  selected: string[];
  subtitle: string;
  title: string;
  tone?: 'avoid' | 'default';
  values: readonly string[];
}

function PreferenceChips({ onToggle, selected, subtitle, title, tone = 'default', values }: PreferenceChipsProps) {
  return (
    <View>
      <SectionHeader title={title} />
      <Text className="-mt-2 mb-4 text-sm leading-5 text-foreground-muted">{subtitle}</Text>
      <View className="flex-row flex-wrap gap-2">
        {values.map((value) => {
          const isSelected = selected.includes(value);
          const isAvoid = tone === 'avoid' && isSelected;
          return (
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: isSelected }}
              key={value}
              onPress={() => onToggle(value)}
              className={`flex-row items-center gap-1.5 rounded-pill border px-3 py-2 ${
                isAvoid
                  ? 'border-primary-700 bg-primary/10'
                  : isSelected
                  ? 'border-primary bg-primary'
                  : 'border-border bg-surface-3'
              }`}
            >
              {isSelected ? (
                <Check size={13} color={isAvoid ? '#FFA052' : '#090908'} />
              ) : null}
              <Text
                className={`font-semibold text-xs ${
                  isAvoid
                    ? 'text-primary-300'
                    : isSelected
                    ? 'text-background'
                    : 'text-foreground-secondary'
                }`}
              >
                {value}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function EditTasteProfileScreen() {
  const [foodPrefs, setFoodPrefs] = useState(['Bowls', 'Grilled', 'Rice dishes']);
  const [selectedCuisines, setSelectedCuisines] = useState(['Nigerian', 'Japanese']);
  const [dislikes, setDislikes] = useState(['Shellfish']);
  const [spice, setSpice] = useState(2);
  const [dietary, setDietary] = useState(['Halal']);
  const [budget, setBudget] = useState(2);
  const [adventurousness, setAdventurousness] = useState(3);
  const [selectedGoals, setSelectedGoals] = useState(['Flavor first', 'High protein']);

  const toggle = (label: string, values: string[], setValues: (v: string[]) => void) =>
    setValues(values.includes(label) ? values.filter((x) => x !== label) : [...values, label]);

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pb-12 pt-16"
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View className="flex-row items-start gap-4">
        <Pressable
          accessibilityLabel="Back"
          onPress={() => router.back()}
          className="mt-1 h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
        >
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <View className="flex-1">
          <Text className="font-bold text-[30px] leading-[36px] text-foreground">
            Tune your taste.
          </Text>
          <Text className="mt-1 text-sm text-foreground-muted">
            Make every recommendation feel more like you.
          </Text>
        </View>
      </View>

      <View className="mt-9 gap-8">

        {/* 1. Food preferences */}
        <PreferenceChips
          title="Food preferences"
          subtitle="The kinds of food you reach for."
          values={FOOD_PREFERENCES}
          selected={foodPrefs}
          onToggle={(v) => toggle(v, foodPrefs, setFoodPrefs)}
        />

        {/* 2. Cuisine preferences */}
        <PreferenceChips
          title="Cuisine favourites"
          subtitle="The food cultures you return to."
          values={CUISINES}
          selected={selectedCuisines}
          onToggle={(v) => toggle(v, selectedCuisines, setSelectedCuisines)}
        />

        {/* 3. Ingredient dislikes */}
        <PreferenceChips
          title="Ingredient dislikes"
          subtitle="We'll avoid these where possible."
          values={INGREDIENT_DISLIKES}
          selected={dislikes}
          onToggle={(v) => toggle(v, dislikes, setDislikes)}
          tone="avoid"
        />

        {/* 4, 6, 7 — Sliders together in one Surface */}
        <Surface className="gap-8 p-5">
          <TasteSlider
            title="Spice preference"
            labels={['None', 'Gentle', 'Medium', 'Hot', 'Fire 🔥']}
            value={spice}
            onChange={setSpice}
          />
          <TasteSlider
            title="Budget preference"
            labels={['₦', '₦₦', '₦₦₦', 'Treat', 'Open']}
            value={budget}
            onChange={setBudget}
          />
          <TasteSlider
            title="Adventurousness"
            labels={['Classic', 'Familiar', 'Curious', 'Bold', 'Anywhere']}
            value={adventurousness}
            onChange={setAdventurousness}
          />
        </Surface>

        {/* 5. Dietary preferences */}
        <PreferenceChips
          title="Dietary preferences"
          subtitle="Helpful guardrails for your picks."
          values={DIETARY}
          selected={dietary}
          onToggle={(v) => toggle(v, dietary, setDietary)}
        />

        {/* 8. Goals */}
        <PreferenceChips
          title="Goals"
          subtitle="What you want your food to do for you."
          values={GOALS}
          selected={selectedGoals}
          onToggle={(v) => toggle(v, selectedGoals, setSelectedGoals)}
        />

        {/* 9. How Tastiq uses this */}
        <Surface className="p-5">
          <View className="flex-row items-center gap-2 mb-3">
            <Sparkles size={17} color="#FFA052" />
            <Text className="font-semibold text-sm text-primary-300">
              HOW THIS SHAPES YOUR FEED
            </Text>
          </View>
          <Text className="text-sm leading-5 text-foreground-secondary">
            Tastiq uses your profile to rank recommendations, explain why a meal fits, and
            surface the right food at the right moment — whether you're in the mood for a quick
            bite or something adventurous.
          </Text>
          <Text className="mt-3 text-sm leading-5 text-foreground-secondary">
            Your data stays private and is only used to personalise your experience.
          </Text>
        </Surface>

      </View>

      <TastiqButton
        title="Save taste profile"
        className="mt-10"
        onPress={() => router.back()}
      />
    </ScrollView>
  );
}
