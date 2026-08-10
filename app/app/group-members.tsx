import { router } from 'expo-router';
import { ArrowLeft, ChevronRight, Plus, UserCheck } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface, TastiqButton, SectionHeader } from '@/components/ui/tastiq';

const members = [
  { id: 'amara', name: 'Amara Okafor', username: 'you', initial: 'A', score: 100, tags: ['Smoky', 'Medium spice', 'Comfort food'], synced: true },
  { id: 'john', name: 'John Adeyemi', username: '@john.a', initial: 'J', score: 92, tags: ['Spicy', 'Grilled', 'Nigerian'], synced: true },
  { id: 'sarah', name: 'Sarah Eke', username: '@sarah.e', initial: 'S', score: 84, tags: ['Light', 'Japanese', 'Healthy'], synced: true },
  { id: 'david', name: 'David Obi', username: '@david.o', initial: 'D', score: 78, tags: ['Pasta', 'Italian', 'Creamy'], synced: false },
];

function ScoreBar({ score }: { score: number }) {
  return (
    <View className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-3">
      <View
        className="h-full rounded-full bg-primary"
        style={{ width: `${score}%` }}
      />
    </View>
  );
}

export default function GroupMembersScreen() {
  const groupScore = Math.round(members.reduce((acc, m) => acc + m.score, 0) / members.length);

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
            <Text className="font-bold text-[30px] leading-[36px] text-foreground">Friday crew</Text>
            <Text className="mt-1 text-sm text-foreground-muted">{members.length} people · tastes synced</Text>
          </View>
        </View>

        {/* Group score summary */}
        <View className="mt-8 overflow-hidden rounded-2xl border border-primary-700 bg-surface-3 p-5">
          <View className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-primary/10" />
          <Text className="font-semibold text-sm text-primary-300">GROUP TASTE MATCH</Text>
          <Text className="mt-2 font-bold text-4xl text-foreground">{groupScore}%</Text>
          <Text className="mt-1 text-sm text-foreground-secondary">
            Strong overlap on spice tolerance and cuisine range. Budget is well-aligned.
          </Text>
          <View className="mt-4 flex-row gap-3">
            {[
              { label: 'Spice', value: '82%', ok: true },
              { label: 'Budget', value: '91%', ok: true },
              { label: 'Cuisine', value: '74%', ok: false },
            ].map((item) => (
              <View key={item.label} className={`flex-1 rounded-xl border p-3 ${item.ok ? 'border-primary-700 bg-primary/10' : 'border-border bg-surface'}`}>
                <Text className="text-xs text-foreground-muted">{item.label}</Text>
                <Text className={`mt-1 font-bold text-base ${item.ok ? 'text-primary-300' : 'text-foreground-secondary'}`}>
                  {item.value}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Members */}
        <View className="mt-9">
          <SectionHeader title="Members" actionLabel="Invite" onAction={() => router.push('/group-invite' as never)} />
          <Surface>
            {members.map((member, index) => (
              <Pressable
                key={member.id}
                accessibilityRole="button"
                onPress={() => {}}
                className={`p-4 ${index < members.length - 1 ? 'border-b border-border' : ''}`}
              >
                <View className="flex-row items-center gap-3">
                  <View className="h-11 w-11 items-center justify-center rounded-full bg-primary/20">
                    <Text className="font-bold text-sm text-primary-300">{member.initial}</Text>
                  </View>
                  <View className="flex-1">
                    <View className="flex-row items-center gap-2">
                      <Text className="font-semibold text-base text-foreground">{member.name}</Text>
                      {member.username === 'you' && (
                        <View className="rounded-pill bg-surface-3 px-2 py-0.5">
                          <Text className="text-xs text-foreground-muted">you</Text>
                        </View>
                      )}
                      {!member.synced && (
                        <View className="rounded-pill border border-border bg-surface px-2 py-0.5">
                          <Text className="text-xs text-foreground-muted">pending</Text>
                        </View>
                      )}
                    </View>
                    <View className="mt-1 flex-row flex-wrap gap-1">
                      {member.tags.map((tag) => (
                        <Text key={tag} className="text-xs text-foreground-muted">{tag}</Text>
                      ))}
                    </View>
                  </View>
                  <Text className="font-bold text-sm text-primary-300">{member.score}%</Text>
                </View>
                {member.synced && <ScoreBar score={member.score} />}
              </Pressable>
            ))}
            {/* Add member row */}
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/group-invite' as never)}
              className="flex-row items-center gap-3 p-4"
            >
              <View className="h-11 w-11 items-center justify-center rounded-full border border-dashed border-primary/50 bg-transparent">
                <Plus size={18} color="#FFA052" />
              </View>
              <Text className="font-semibold text-base text-primary-300">Add someone</Text>
            </Pressable>
          </Surface>
        </View>

        {/* Compatibility breakdown */}
        <View className="mt-9">
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/group-compatibility' as never)}
            className="flex-row items-center justify-between rounded-2xl border border-border bg-surface p-5"
          >
            <View className="flex-row items-center gap-3">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/15">
                <UserCheck size={19} color="#FFA052" />
              </View>
              <View>
                <Text className="font-semibold text-base text-foreground">Full compatibility breakdown</Text>
                <Text className="mt-0.5 text-sm text-foreground-muted">See how each person's taste overlaps</Text>
              </View>
            </View>
            <ChevronRight size={18} color="#8D827B" />
          </Pressable>
        </View>

      </ScrollView>

      {/* Sticky CTA */}
      <View className="absolute bottom-0 left-0 right-0 border-t border-border bg-surface px-5 pb-8 pt-3">
        <TastiqButton
          title="See recommendations for the group"
          onPress={() => router.push('/group-recommendations' as never)}
        />
      </View>
    </View>
  );
}
