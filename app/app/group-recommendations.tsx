import { router } from 'expo-router';
import { ArrowLeft, Check, Sparkles, Users } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { FoodCard } from '@/components/food-card';
import { TastiqButton, SectionHeader } from '@/components/ui/tastiq';
import { meals, restaurants } from '@/lib/food-data';

const groupMembers = [
  { initial: 'A', score: 92 },
  { initial: 'J', score: 89 },
  { initial: 'S', score: 84 },
  { initial: 'D', score: 78 },
];

const groupReasons = [
  'Works for every spice tolerance in the group',
  "Sits within everyone's stated budget",
  'Nigerian cuisine ranks highly with 3 of 4 members',
  'Enough menu variety for different preferences',
];

const recs = [
  { ...restaurants[0], groupMatch: 91, breakdown: [92, 89, 88, 78] },
  { ...restaurants[1], groupMatch: 83, breakdown: [95, 74, 90, 72] },
  { ...restaurants[2], groupMatch: 79, breakdown: [92, 71, 85, 68] },
];

export default function GroupRecommendationsScreen() {
  const avgScore = Math.round(
    groupMembers.reduce((a, m) => a + m.score, 0) / groupMembers.length
  );

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-5 pb-28 pt-16"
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
              Best for the group
            </Text>
            <Text className="mt-1 text-sm text-foreground-muted">
              Recommendations that work for everyone.
            </Text>
          </View>
        </View>

        {/* Group pill */}
        <View className="mt-6 flex-row items-center gap-3">
          <View className="flex-row">
            {groupMembers.map((m, i) => (
              <View
                key={i}
                style={{ marginLeft: i > 0 ? -8 : 0 }}
                className="h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-primary/20"
              >
                <Text className="font-bold text-xs text-primary-300">{m.initial}</Text>
              </View>
            ))}
          </View>
          <View className="rounded-pill bg-primary/15 px-3 py-1.5">
            <Text className="font-bold text-sm text-primary-300">
              Group match: {avgScore}%
            </Text>
          </View>
        </View>

        {/* Top pick */}
        <View className="mt-7">
          <View className="flex-row items-center gap-2 mb-4">
            <Sparkles size={17} color="#FFA052" />
            <Text className="font-bold text-xl text-foreground">
              Tastiq's top pick for the group
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() => router.push(`/restaurant/${recs[0].id}`)}
            className="overflow-hidden rounded-2xl border border-primary-700 bg-surface-3"
          >
            <View className="h-48">
              <Image
                source={{ uri: recs[0].image }}
                contentFit="cover"
                className="h-full w-full"
              />
              <View className="absolute inset-0 bg-background/30" />
              <View className="absolute bottom-4 left-4 rounded-pill bg-primary/90 px-3 py-1.5">
                <Text className="font-bold text-sm text-background">
                  {recs[0].groupMatch}% group match
                </Text>
              </View>
            </View>

            <View className="p-5">
              <View className="flex-row items-start justify-between">
                <View>
                  <Text className="font-bold text-xl text-foreground">{recs[0].name}</Text>
                  <Text className="mt-1 text-base text-primary-300">{recs[0].cuisine}</Text>
                </View>
                <View className="flex-row items-center gap-1">
                  <Users size={14} color="#8D827B" />
                  <Text className="text-sm text-foreground-muted">{groupMembers.length} people</Text>
                </View>
              </View>

              {/* Per-member breakdown */}
              <View className="mt-4 flex-row gap-2">
                {groupMembers.map((member, i) => (
                  <View
                    key={i}
                    className="flex-1 items-center rounded-xl border border-border bg-surface py-2"
                  >
                    <View className="h-7 w-7 items-center justify-center rounded-full bg-primary/20">
                      <Text className="font-bold text-xs text-primary-300">{member.initial}</Text>
                    </View>
                    <Text className="mt-1 font-bold text-xs text-primary-300">
                      {recs[0].breakdown[i]}%
                    </Text>
                  </View>
                ))}
              </View>

              {/* Why it works */}
              <View className="mt-4">
                {groupReasons.map((reason) => (
                  <View key={reason} className="mt-2 flex-row items-start gap-2">
                    <Check size={14} color="#FFA052" />
                    <Text className="flex-1 text-sm leading-5 text-foreground-secondary">
                      {reason}
                    </Text>
                  </View>
                ))}
              </View>

              <TastiqButton
                title="Book for the group"
                className="mt-5"
                onPress={() => router.push({ pathname: '/reservation', params: { restaurantId: recs[0].id } } as never)}
              />
            </View>
          </Pressable>
        </View>

        {/* Other options */}
        <View className="mt-9">
          <SectionHeader title="Other good fits" />
          {recs.slice(1).map((rec) => (
            <Pressable
              key={rec.id}
              accessibilityRole="button"
              onPress={() => router.push(`/restaurant/${rec.id}`)}
              className="mb-4 overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <View className="h-36">
                <Image source={{ uri: rec.image }} contentFit="cover" className="h-full w-full" />
                <View className="absolute left-3 top-3 rounded-pill bg-background/80 px-2.5 py-1">
                  <Text className="font-bold text-xs text-primary-300">
                    {rec.groupMatch}% group match
                  </Text>
                </View>
              </View>
              <View className="p-4">
                <View className="flex-row items-center justify-between">
                  <Text className="font-bold text-lg text-foreground">{rec.name}</Text>
                  <View className="flex-row gap-1.5">
                    {rec.breakdown.map((score, i) => (
                      <View
                        key={i}
                        className="h-6 w-6 items-center justify-center rounded-full bg-primary/15"
                      >
                        <Text className="font-bold text-xs text-primary-300">
                          {groupMembers[i]?.initial}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
                <Text className="mt-1 text-sm text-foreground-muted">{rec.cuisine}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        {/* Meal picks */}
        <View className="mt-4">
          <SectionHeader title="Meals everyone will like" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mr-5">
            {meals.slice(0, 3).map((meal) => (
              <View key={meal.id} className="relative mr-3">
                <FoodCard meal={meal} onPress={() => router.push(`/meal/${meal.id}`)} />
                <View className="absolute left-3 top-3 rounded-pill bg-primary/90 px-2.5 py-1">
                  <Text className="font-bold text-xs text-background">{meal.match}%</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}
