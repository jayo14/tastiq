import { useCallback, useEffect, useRef, useState } from 'react';
import type { FoodCard } from '@/lib/food-data';
import { sendChatMessage } from '@/services/tastiq-service';

// ─── FoodChatItem discriminated union ─────────────────────────────────────
// Must stay in sync with what the backend agent returns.

export type FoodChatItem =
  | { content: string; id: string; role: 'assistant' | 'user'; type: 'text' }
  | { id: string; reasons: string[]; title: string; type: 'explanation' }
  | { id: string; meal: FoodCard; reason: string; type: 'recommendation' }
  | { id: string; reservation: unknown; type: 'reservation_card' };

export type FoodChatState = 'idle' | 'typing' | 'thinking' | 'error';

// History for multi-turn context (kept short — last 10 turns)
type HistoryEntry = { role: 'user' | 'assistant'; content: string };

const openingItems: FoodChatItem[] = [
  {
    content: "What are you in the mood for? Tell me a craving, a vibe, or who you're dining with.",
    id: 'welcome',
    role: 'assistant',
    type: 'text',
  },
];

export function useFoodChat() {
  const [items, setItems] = useState<FoodChatItem[]>(openingItems);
  const [state, setState] = useState<FoodChatState>('idle');
  const historyRef = useRef<HistoryEntry[]>([]);

  const send = useCallback(async (prompt: string) => {
    const cleanPrompt = prompt.trim();
    if (!cleanPrompt || state !== 'idle') return;

    // Add user message immediately
    const userItem: FoodChatItem = {
      content: cleanPrompt,
      id: `user-${Date.now()}`,
      role: 'user',
      type: 'text',
    };
    setItems((current) => [...current, userItem]);
    historyRef.current = [
      ...historyRef.current,
      { role: 'user', content: cleanPrompt },
    ].slice(-10);

    setState('typing');

    // Small delay to show "typing" before "thinking"
    await new Promise((r) => setTimeout(r, 350));
    setState('thinking');

    try {
      const response = await sendChatMessage(cleanPrompt, historyRef.current.slice(0, -1));
      const rawItems = (response as any).items as FoodChatItem[];

      // Normalise: if the backend returned text items, collect them for history
      const assistantText = rawItems
        .filter((i) => i.type === 'text' && (i as any).role === 'assistant')
        .map((i) => (i as any).content as string)
        .join(' ');

      if (assistantText) {
        historyRef.current = [
          ...historyRef.current,
          { role: 'assistant', content: assistantText },
        ].slice(-10);
      }

      setItems((current) => [...current, ...rawItems]);
      setState('idle');
    } catch (err: any) {
      console.error('[useFoodChat] error:', err);
      setItems((current) => [
        ...current,
        {
          content: "Something went wrong. Please try again.",
          id: `error-${Date.now()}`,
          role: 'assistant',
          type: 'text',
        },
      ]);
      setState('error');
    }
  }, [state]);

  const retry = useCallback(() => setState('idle'), []);

  const reset = useCallback(() => {
    setItems(openingItems);
    historyRef.current = [];
    setState('idle');
  }, []);

  return { items, retry, reset, send, state };
}
