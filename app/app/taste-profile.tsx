import { router } from 'expo-router';
import { ChevronRight, Flame, Sparkles, Target, TrendingUp } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { FoodImage } from '@/components/food/images';
import { AmbientGlow, DotPattern } from '@/components/brand/atmosphere';
import { MatchScore } from '@/components/ui/match-score';
import { Chip } from '@/components/ui/global';
import { SectionHeader, Surface, TastiqButton } from '@/components/ui/tastiq';
import { meals } from '@/lib/food-data';
import type { LucideIcon } from 'lucide-react-native';

const tasteTags = ['Smoky', 'Umami', 'Medium spice', 'Comfort food', 'Creamy'];
const goals = ['Flavor first', 'High protein', 'Discover local'];

const signals = [
  {
    icon: Flame,
    label: 'Spice',
    detail: 'Medium heat, big flavour',
    value: '3 / 5',
  },
  {
    icon: Sparkles,
    label: 'Adventurousness',
    detail: 'Curious and open to new things',
    value: '4 / 5',
  },
  {
    icon: Target,
    label: 'Usual budget',
    detail: '₦5,000 – ₦10,000 per meal',
    value: 'Balanced',
  },
];

const profileMeals = meals.slice(0, 3);

function TasteSignal({
  detail,
  icon: Icon,
  label,
  last = false,
  value,
}: {
  detail: string;
  icon: LucideIcon;
  label: string;
  last?: boolean;
  value: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push('/edit-taste-profile' as never)}
      className={`flex-row items-center gap-3 py-3.5 ${last ? '' : 'border-b border-border'}`}
    >
      <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/15">
        <Icon size={18} color="#FFA052" />
      </View>
      <View className="flex-1">
        <Text className="font-semibold text-base text-foreground">{label}</Text>
        <Text className="mt-0.5 text-sm text-foreground-muted">{detail}</Text>
      </View>
      <Text className="font-semibold text-sm text-primary-300">{value}</Text>
      <ChevronRight size={17} color="#8D827B" />
    </Pressable>
  );
}

export default function TasteProfileScreen() {
  return (
    <View className="flex-1 bg-background">
      <AmbientGlow position="top-right" />
      <DotPattern position="top-right" opacity="subtle" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-5 pb-12 pt-16"
      >
        {/* Header */}
        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-4">
            <Text className="font-bold text-[30px] leading-[36px] text-foreground">
              Your taste, in focus.
            </Text>
            <Text className="mt-2 max-w-64 text-base leading-6 text-foreground-secondary">
              A living profile shaped by every meal you enjoy.
            </Text>
          </View>
          <MatchScore score={92} />
        </View>

        {/* Flavour DNA card */}
        <Surface className="mt-8 overflow-hidden bg-surface-3">
          <FoodImage
            uri={meals[0].image}
            alt="Smoky party jollof"
            className="h-40 w-full"
            overlay
          />
          <View className="p-5">
            <View className="flex-row items-center gap-2">
              <Sparkles size={18} color="#FFA052" />
              <Text className="font-semibold text-sm text-primary-300">YOUR FLAVOUR DNA</Text>
            </View>
            <Text className="mt-2 font-bold text-xl leading-[26px] text-foreground">
              Warm, bold, and deeply satisfying.
            </Text>
            <Text className="mt-2 text-sm leading-5 text-foreground-secondary">
              You lean toward smoky comfort food with a measured kick, balanced by fresh
              ingredients. Nigerian and Japanese cuisines show up most in your history.
            </Text>
            <View className="mt-4 flex-row flex-wrap gap-2">
              {tasteTags.map((tag) => (
                <Chip key={tag} label={tag} selected />
              ))}
            </View>
          </View>
        </Surface>

        {/* Match breakdown */}
        <View className="mt-9">
          <SectionHeader
            title="Taste signals"
            actionLabel="Edit"
            onAction={() => router.push('/edit-taste-profile' as never)}
          />
          <Surface className="p-5">
            {signals.map((signal, index) => (
              <TasteSignal
                key={signal.label}
                icon={signal.icon}
                label={signal.label}
                detail={signal.detail}
                value={signal.value}
                last={index === signals.length - 1}
              />
            ))}
          </Surface>
        </View>

        {/* Goals */}
        <View className="mt-9">
          <SectionHeader title="What matters right now" />
          <Surface className="p-5">
            <View className="flex-row flex-wrap gap-2">
              {goals.map((goal) => (
                <Chip key={goal} label={goal} selected />
              ))}
            </View>
            <Text className="mt-4 text-sm leading-5 text-foreground-secondary">
              Tastiq prioritises these signals when it explains why a meal is a good fit.
            </Text>
          </Surface>
        </View>

        {/* Meals that shaped the profile */}
        <View className="mt-9">
          <SectionHeader title="Meals that shaped this" />
          <Surface className="p-5">
            <View className="flex-row items-center gap-3 mb-4">
              {profileMeals.map((meal) => (
                <Pressable
                  key={meal.id}
                  accessibilityRole="button"
                  onPress={() => router.push(`/meal/${meal.id}`)}
                >
                  <FoodImage
                    uri={meal.image}
                    alt={meal.name}
                    className="h-14 w-14 rounded-full border-2 border-border"
                  />
                </Pressable>
              ))}
              <View className="h-14 w-14 items-center justify-center rounded-full border border-border bg-surface-3">
                <Text className="font-bold text-sm text-foreground-muted">+12</Text>
              </View>
            </View>
            <Text className="text-sm leading-5 text-foreground-secondary">
              These meals taught Tastiq what you love. The more you order, the sharper your profile gets.
            </Text>
          </Surface>
        </View>

        {/* Profile health */}
        <View className="mt-9">
          <SectionHeader title="Profile strength" />
          <Surface className="p-5">
            <View className="flex-row items-center justify-between mb-3">
              <View className="flex-row items-center gap-2">
                <TrendingUp size={17} color="#FFA052" />
                <Text className="font-semibold text-base text-foreground">Strong</Text>
              </View>
              <Text className="font-bold text-sm text-primary-300">92 / 100</Text>
            </View>
            {/* Progress bar */}
            <View className="h-2 rounded-full bg-surface-3 overflow-hidden">
              <View className="h-full w-[92%] rounded-full bg-primary" />
            </View>
            <Text className="mt-3 text-sm leading-5 text-foreground-secondary">
              Rate a few more meals to unlock sharper recommendations. You're almost there.
            </Text>
          </Surface>
        </View>

        <TastiqButton
          title="Edit taste profile"
          className="mt-9"
          onPress={() => router.push('/edit-taste-profile' as never)}
        />
      </ScrollView>
    </View>
  );
}
