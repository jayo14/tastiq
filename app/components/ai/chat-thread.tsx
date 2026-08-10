import { Check, Sparkles } from 'lucide-react-native';
import { Text, View } from 'react-native';
import type { FoodChatItem } from '@/hooks/use-food-chat';
import { AIRecommendationCard } from '@/components/ai/recommendation-card';
import { AIMessage } from '@/components/ai/chat-message';

export function ChatThreadItem({ item }: { item: FoodChatItem }) {
  if (item.type === 'text') return <AIMessage role={item.role} content={item.content}/>;
  if (item.type === 'recommendation') return <View className="mb-5"><AIRecommendationCard meal={item.meal} reason={item.reason}/></View>;
  return <View className="mb-4 rounded-2xl border border-primary-700 bg-primary/10 p-4"><View className="flex-row items-center gap-2"><Sparkles size={16} color="#FFA052"/><Text className="font-semibold text-sm text-primary-300">{item.title}</Text></View>{item.reasons.map((reason) => <View key={reason} className="mt-3 flex-row gap-2"><Check size={15} color="#FFA052"/><Text className="flex-1 text-sm leading-5 text-foreground-secondary">{reason}</Text></View>)}</View>;
}
