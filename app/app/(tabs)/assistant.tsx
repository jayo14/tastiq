import { router, useLocalSearchParams } from 'expo-router';
import { MoreHorizontal, Volume2 } from 'lucide-react-native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, ListRenderItem, Pressable, Text, View } from 'react-native';
import { AIInput } from '@/components/ai/ai-input';
import { AIStatus } from '@/components/ai/ai-status';
import { ChatStateView } from '@/components/ai/chat-state';
import { ChatThreadItem } from '@/components/ai/chat-thread';
import type { FoodChatItem } from '@/hooks/use-food-chat';
import { useFoodChat } from '@/hooks/use-food-chat';

const quickReplies = ['Something spicy', 'High protein', 'Under ₦5,000', 'A local favourite', 'Surprise me'];

export default function AssistantScreen() {
  const [draft, setDraft] = useState('');
  const { prompt } = useLocalSearchParams<{ prompt?: string }>();
  const { items, retry, send, state } = useFoodChat();
  const didSendPrompt = useRef(false);
  useEffect(() => { if (prompt && !didSendPrompt.current) { didSendPrompt.current = true; send(prompt); } }, [prompt, send]);
  const submit = (message: string) => { setDraft(''); send(message); };
  const renderItem = useCallback<ListRenderItem<FoodChatItem>>(({ item }) => <ChatThreadItem item={item}/>, []);
  const footer = <View><ChatStateView state={state} onRetry={retry}/>{state === 'idle' ? <View className="mt-3 flex-row flex-wrap gap-2">{quickReplies.map((label) => <Pressable accessibilityRole="button" key={label} onPress={() => submit(label)} className="rounded-pill border border-border bg-surface px-3 py-2"><Text className="font-semibold text-xs text-foreground-secondary">{label}</Text></Pressable>)}</View> : null}</View>;

  return <View className="flex-1 bg-background"><FlatList data={items} renderItem={renderItem} keyExtractor={(item) => item.id} keyboardShouldPersistTaps="handled" contentContainerClassName="px-5 pb-7 pt-16" ListHeaderComponent={<View className="mb-8 flex-row items-center justify-between"><View><Text className="font-bold text-xl text-foreground">Tastiq AI</Text><View className="mt-1"><AIStatus label="Online · knows your taste" /></View></View><View className="flex-row gap-2"><Pressable accessibilityLabel="Use voice assistant" onPress={() => router.push('/voice')} className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"><Volume2 size={19} color="#FFA052"/></Pressable><Pressable accessibilityLabel="More assistant options" className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"><MoreHorizontal size={19} color="#F8F4F1"/></Pressable></View></View>} ListFooterComponent={footer}/><View className="border-t border-border bg-surface px-5 pb-7 pt-3"><AIInput disabled={state !== 'idle'} onChangeText={setDraft} onSend={submit} onVoicePress={() => router.push('/voice')} value={draft}/></View></View>;
}
