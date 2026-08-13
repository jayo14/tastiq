import { CalendarCheck, Check, Sparkles } from 'lucide-react-native';
import { Text, View } from 'react-native';
import type { FoodChatItem } from '@/hooks/use-food-chat';
import { AIRecommendationCard } from '@/components/ai/recommendation-card';
import { AIMessage } from '@/components/ai/chat-message';

export function ChatThreadItem({ item }: { item: FoodChatItem }) {
  if (item.type === 'text') {
    return <AIMessage role={item.role} content={item.content} />;
  }

  if (item.type === 'recommendation') {
    return (
      <View className="mb-5">
        <AIRecommendationCard meal={item.meal} reason={item.reason} />
      </View>
    );
  }

  if (item.type === 'reservation_card') {
    const r = item.reservation as any;
    return (
      <View className="mb-4 rounded-2xl border border-primary-700 bg-primary/10 p-4">
        <View className="flex-row items-center gap-2 mb-3">
          <CalendarCheck size={16} color="#FFA052" />
          <Text className="font-semibold text-sm text-primary-300">RESERVATION CONFIRMED</Text>
        </View>
        <Text className="font-bold text-base text-foreground">
          {r?.restaurant?.name ?? 'Restaurant'}
        </Text>
        <View className="mt-2 gap-1">
          {r?.date ? (
            <Text className="text-sm text-foreground-secondary">📅 {r.date} at {r.time}</Text>
          ) : null}
          {r?.party_size ? (
            <Text className="text-sm text-foreground-secondary">👥 {r.party_size} guests</Text>
          ) : null}
          {r?.confirmation_code ? (
            <Text className="mt-2 font-bold text-sm text-primary-300">
              Code: {r.confirmation_code}
            </Text>
          ) : null}
        </View>
      </View>
    );
  }

  // explanation card
  const expl = item as Extract<FoodChatItem, { type: 'explanation' }>;
  return (
    <View className="mb-4 rounded-2xl border border-primary-700 bg-primary/10 p-4">
      <View className="flex-row items-center gap-2">
        <Sparkles size={16} color="#FFA052" />
        <Text className="font-semibold text-sm text-primary-300">{expl.title}</Text>
      </View>
      {expl.reasons.map((reason) => (
        <View key={reason} className="mt-3 flex-row gap-2">
          <Check size={15} color="#FFA052" />
          <Text className="flex-1 text-sm leading-5 text-foreground-secondary">{reason}</Text>
        </View>
      ))}
    </View>
  );
}
