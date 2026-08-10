import { router } from 'expo-router';
import { ChevronRight, Plus, Sparkles, UsersRound } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { FoodImage } from '@/components/food/images';
import { AmbientGlow } from '@/components/brand/atmosphere';
import { Surface, TastiqButton, SectionHeader } from '@/components/ui/tastiq';
import { meals } from '@/lib/food-data';

const recentGroups = [
  { id: 'friday-crew', name: 'Friday crew', members: ['A', 'J', 'S', 'D'], lastOrder: 'Lagos Kitchen', time: '3 days ago' },
  { id: 'work-lunch', name: 'Work lunch', members: ['A', 'K', 'M'], lastOrder: 'Casa Nostra', time: '1 week ago' },
];

export default function GroupDiningScreen() {
  return (
    <View className="flex-1 bg-background">
      <AmbientGlow position="top-right" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="px-5 pb-28 pt-16">

        {/* Header */}
        <View className="flex-row items-start gap-4">
          <View className="h-12 w-12 items-center justify-center rounded-full bg-primary">
            <UsersRound size={23} color="#090908" />
          </View>
          <View className="flex-1">
            <Text className="font-bold text-[30px] leading-[36px] text-foreground">
              Finding food{'\n'}for everyone?
            </Text>
            <Text className="mt-2 text-base text-foreground-secondary">
              Tastiq finds the best compromise between everyone's tastes.
            </Text>
          </View>
        </View>

        {/* CTA buttons */}
        <View className="mt-8 gap-3">
          <TastiqButton
            title="Create a group"
            onPress={() => router.push('/group-create' as never)}
          />
          <TastiqButton
            title="Join with a link"
            variant="secondary"
            onPress={() => {}}
          />
        </View>

        {/* How it works */}
        <View className="mt-10 overflow-hidden rounded-2xl border border-primary-700 bg-surface-3 p-5">
          <View className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-primary/10" />
          <View className="flex-row items-center gap-2 mb-4">
            <Sparkles size={16} color="#FFA052" />
            <Text className="font-semibold text-sm text-primary-300">HOW GROUP DINING WORKS</Text>
          </View>
          {[
            { n: '1', title: 'Invite your group', sub: 'Share a link or add by username' },
            { n: '2', title: 'Profiles sync automatically', sub: 'Tastiq reads everyone\'s taste' },
            { n: '3', title: 'Get the best compromise', sub: 'Recommendations that work for the whole table' },
          ].map((step) => (
            <View key={step.n} className="flex-row items-start gap-3 mb-3">
              <View className="h-6 w-6 items-center justify-center rounded-full bg-primary">
                <Text className="font-bold text-xs text-background">{step.n}</Text>
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-base text-foreground">{step.title}</Text>
                <Text className="mt-0.5 text-sm text-foreground-secondary">{step.sub}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Recent groups */}
        {recentGroups.length > 0 && (
          <View className="mt-9">
            <SectionHeader title="Recent groups" />
            <Surface>
              {recentGroups.map((group, index) => (
                <Pressable
                  key={group.id}
                  accessibilityRole="button"
                  onPress={() => router.push('/group-members' as never)}
                  className={`flex-row items-center gap-3 p-4 active:opacity-80 ${index < recentGroups.length - 1 ? 'border-b border-border' : ''}`}
                >
                  {/* Avatar stack */}
                  <View className="flex-row">
                    {group.members.slice(0, 3).map((initial, i) => (
                      <View
                        key={i}
                        style={{ marginLeft: i > 0 ? -8 : 0 }}
                        className="h-9 w-9 items-center justify-center rounded-full border-2 border-background bg-primary/20"
                      >
                        <Text className="font-bold text-xs text-primary-300">{initial}</Text>
                      </View>
                    ))}
                  </View>
                  <View className="flex-1">
                    <Text className="font-semibold text-base text-foreground">{group.name}</Text>
                    <Text className="mt-0.5 text-sm text-foreground-muted">
                      {group.lastOrder} · {group.time}
                    </Text>
                  </View>
                  <ChevronRight size={18} color="#8D827B" />
                </Pressable>
              ))}
            </Surface>
          </View>
        )}

        {/* Featured meal */}
        <View className="mt-9">
          <SectionHeader title="Popular with groups" />
          <View className="overflow-hidden rounded-2xl border border-border bg-surface">
            <FoodImage uri={meals[0].image} alt="Lagos Kitchen" className="h-40 w-full" overlay />
            <View className="p-4">
              <View className="flex-row items-center justify-between">
                <Text className="font-bold text-lg text-foreground">Lagos Kitchen</Text>
                <View className="rounded-pill bg-primary/15 px-2.5 py-1">
                  <Text className="font-bold text-xs text-primary-300">91% group match</Text>
                </View>
              </View>
              <Text className="mt-1 text-sm text-foreground-secondary">
                Works for most spice preferences and a range of budgets.
              </Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}
