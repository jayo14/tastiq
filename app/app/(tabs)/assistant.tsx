import { router } from 'expo-router';
import { MoreHorizontal, Sparkles, Volume2 } from 'lucide-react-native';
import { ScrollView, Text, View, Pressable } from 'react-native';
import { meals } from '@/lib/food-data';
import { AIStatus } from '@/components/ai/ai-status';
import { AIInput } from '@/components/ai/ai-input';
import { ChatStateView } from '@/components/ai/chat-state';
import { AIRecommendationCard } from '@/components/ai/recommendation-card';
import { ChatMessage } from '@/components/ai/chat-message';

export default function AssistantScreen() {
  return <View className="flex-1 bg-background"><ScrollView contentContainerClassName="px-5 pb-28 pt-16" showsVerticalScrollIndicator={false}><View className="mb-8 flex-row items-center justify-between"><View><Text className="font-bold text-xl text-foreground">Tastiq AI</Text><View className="mt-1"><AIStatus label="Online · knows your taste" /></View></View><View className="flex-row gap-2"><Pressable onPress={() => router.push('/voice')} className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"><Volume2 size={19} color="#FFA052"/></Pressable><Pressable className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"><MoreHorizontal size={19} color="#F8F4F1"/></Pressable></View></View><ChatMessage role="assistant">What are you in the mood for? Tell me a craving, a vibe, or who you’re dining with.</ChatMessage><ChatMessage role="user">I want to lose weight but still enjoy tasty food.</ChatMessage><View className="mb-3 flex-row items-center gap-2"><Sparkles size={16} color="#FFA052"/><Text className="font-semibold text-sm text-primary-300">BECAUSE YOU LIKE BOLD, HIGH-PROTEIN MEALS</Text></View><ChatMessage role="assistant">Absolutely! 🎯 Based on your goal, this gives you big flavor and a satisfying protein boost.</ChatMessage><AIRecommendationCard meal={meals[2]} reason="Similar to spicy, high-protein meals you have enjoyed."/><ChatStateView state="thinking"/><View className="mt-6 flex-row flex-wrap gap-2">{['Vegetarian', 'High protein', 'Under ₦5,000', 'Spicy', 'Something local'].map((label) => <Pressable key={label} className="rounded-pill border border-border bg-surface px-3 py-2"><Text className="font-semibold text-xs text-foreground-secondary">{label}</Text></Pressable>)}</View></ScrollView><View className="border-t border-border bg-surface px-5 pb-7 pt-3"><AIInput /></View></View>;
}
