import { router } from 'expo-router';
import { ArrowLeft, Flame, DollarSign, Globe2, Sparkles } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface, TastiqButton } from '@/components/ui/tastiq';

const members = [
  { name: 'Amara', initial: 'A', spice: 3, budget: 2, adventurousness: 4 },
  { name: 'John', initial: 'J', spice: 4, budget: 2, adventurousness: 4 },
  { name: 'Sarah', initial: 'S', spice: 1, budget: 3, adventurousness: 3 },
  { name: 'David', initial: 'D', spice: 2, budget: 2, adventurousness: 2 },
];

const spiceLabels = ['None', 'Gentle', 'Medium', 'Hot', 'Fire'];
const budgetLabels = ['₦', '₦₦', '₦₦₦', 'Treat', 'Open'];

const cuisineOverlap = [
  { cuisine: 'Nigerian', members: ['A', 'J', 'D'], pct: 75 },
  { cuisine: 'Italian', members: ['A', 'S', 'D'], pct: 75 },
  { cuisine: 'Japanese', members: ['A', 'S'], pct: 50 },
  { cuisine: 'Grilled / BBQ', members: ['A', 'J'], pct: 50 },
];

function MiniBar({ value, max = 4, color = 'bg-primary' }: { value: number; max?: number; color?: string }) {
  return (
    <View className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-3">
      <View className={`h-full rounded-full ${color}`} style={{ width: `${(value / max) * 100}%` }} />
    </View>
  );
}

export default function GroupCompatibilityScreen() {
  const avgSpice = Math.round(members.reduce((a, m) => a + m.spice, 0) / members.length);
  const avgBudget = Math.round(members.reduce((a, m) => a + m.budget, 0) / members.length);

  return (
    <View className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="px-5 pb-28 pt-16">

        <View className="flex-row items-start gap-4">
          <Pressable
            accessibilityLabel="Back"
            onPress={() => router.back()}
            className="mt-1 h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
          >
            <ArrowLeft size={20} color="#F8F4F1" />
          </Pressable>
          <View className="flex-1">
            <Text className="font-bold text-[30px] leading-[36px] text-foreground">Taste compatibility</Text>
            <Text className="mt-1 text-sm text-foreground-muted">How the group's preferences line up.</Text>
          </View>
        </View>

        {/* Individual scores */}
        <View className="mt-8">
          <Text className="mb-4 font-bold text-xl text-foreground">Individual match scores</Text>
          <Surface>
            {members.map((member, index) => {
              const score = 70 + member.spice * 4 + member.adventurousness * 3;
              return (
                <View
                  key={member.name}
                  className={`flex-row items-center gap-3 p-4 ${index < members.length - 1 ? 'border-b border-border' : ''}`}
                >
                  <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                    <Text className="font-bold text-sm text-primary-300">{member.initial}</Text>
                  </View>
                  <View className="flex-1">
                    <View className="flex-row items-center justify-between mb-1.5">
                      <Text className="font-semibold text-base text-foreground">{member.name}</Text>
                      <Text className="font-bold text-sm text-primary-300">{score}%</Text>
                    </View>
                    <MiniBar value={score} max={100} />
                  </View>
                </View>
              );
            })}
          </Surface>
        </View>

        {/* Spice compatibility */}
        <View className="mt-9">
          <View className="flex-row items-center gap-2 mb-4">
            <View className="h-8 w-8 items-center justify-center rounded-full bg-primary/15">
              <Flame size={16} color="#FFA052" />
            </View>
            <Text className="font-bold text-xl text-foreground">Spice compatibility</Text>
          </View>
          <Surface className="p-5">
            {members.map((member) => (
              <View key={member.name} className="mb-4 last:mb-0">
                <View className="flex-row items-center justify-between mb-1.5">
                  <Text className="font-medium text-sm text-foreground">{member.name}</Text>
                  <Text className="text-xs text-foreground-muted">{spiceLabels[member.spice]}</Text>
                </View>
                <MiniBar value={member.spice} max={4} />
              </View>
            ))}
            <View className="mt-4 flex-row items-center justify-between rounded-xl border border-primary-700 bg-primary/10 px-4 py-3">
              <Text className="font-semibold text-sm text-foreground">Best compromise</Text>
              <Text className="font-bold text-sm text-primary-300">{spiceLabels[avgSpice]}</Text>
            </View>
            <Text className="mt-3 text-xs leading-5 text-foreground-muted">
              Sarah prefers mild food. Tastiq will filter for dishes that satisfy the heat lovers
              without overwhelming the rest.
            </Text>
          </Surface>
        </View>

        {/* Budget compatibility */}
        <View className="mt-9">
          <View className="flex-row items-center gap-2 mb-4">
            <View className="h-8 w-8 items-center justify-center rounded-full bg-primary/15">
              <DollarSign size={16} color="#FFA052" />
            </View>
            <Text className="font-bold text-xl text-foreground">Budget compatibility</Text>
          </View>
          <Surface className="p-5">
            {members.map((member) => (
              <View key={member.name} className="mb-4 last:mb-0">
                <View className="flex-row items-center justify-between mb-1.5">
                  <Text className="font-medium text-sm text-foreground">{member.name}</Text>
                  <Text className="text-xs text-foreground-muted">{budgetLabels[member.budget]}</Text>
                </View>
                <MiniBar value={member.budget} max={4} />
              </View>
            ))}
            <View className="mt-4 flex-row items-center justify-between rounded-xl border border-primary-700 bg-primary/10 px-4 py-3">
              <Text className="font-semibold text-sm text-foreground">Group sweet spot</Text>
              <Text className="font-bold text-sm text-primary-300">{budgetLabels[avgBudget]} range</Text>
            </View>
          </Surface>
        </View>

        {/* Cuisine overlap */}
        <View className="mt-9">
          <View className="flex-row items-center gap-2 mb-4">
            <View className="h-8 w-8 items-center justify-center rounded-full bg-primary/15">
              <Globe2 size={16} color="#FFA052" />
            </View>
            <Text className="font-bold text-xl text-foreground">Cuisine overlap</Text>
          </View>
          <Surface className="p-5">
            {cuisineOverlap.map((item, index) => (
              <View
                key={item.cuisine}
                className={`py-3.5 ${index < cuisineOverlap.length - 1 ? 'border-b border-border' : ''}`}
              >
                <View className="flex-row items-center justify-between mb-2">
                  <Text className="font-medium text-base text-foreground">{item.cuisine}</Text>
                  <View className="flex-row items-center gap-1.5">
                    {item.members.map((m) => (
                      <View key={m} className="h-6 w-6 items-center justify-center rounded-full bg-primary/20">
                        <Text className="text-xs font-bold text-primary-300">{m}</Text>
                      </View>
                    ))}
                    <Text className="ml-1 font-bold text-sm text-primary-300">{item.pct}%</Text>
                  </View>
                </View>
                <MiniBar value={item.pct} max={100} />
              </View>
            ))}
          </Surface>
        </View>

        {/* Tastiq summary */}
        <View className="mt-8 overflow-hidden rounded-2xl border border-primary-700 bg-surface-3 p-5">
          <View className="flex-row items-center gap-2 mb-3">
            <Sparkles size={16} color="#FFA052" />
            <Text className="font-semibold text-sm text-primary-300">TASTIQ'S RECOMMENDATION LOGIC</Text>
          </View>
          <Text className="text-sm leading-5 text-foreground-secondary">
            Tastiq prioritises restaurants that satisfy the majority's preferences without
            completely excluding anyone. Sarah's lighter taste is the main constraint — expect
            menus with both bold and mild options.
          </Text>
        </View>

      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 border-t border-border bg-surface px-5 pb-8 pt-3">
        <TastiqButton
          title="See group recommendations"
          onPress={() => router.push('/group-recommendations' as never)}
        />
      </View>
    </View>
  );
}
