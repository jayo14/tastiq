import { useCallback, useEffect, useRef, useState } from 'react';
import type { FoodCard } from '@/lib/food-data';
import { meals } from '@/lib/food-data';

export type FoodChatItem =
  | { content: string; id: string; role: 'assistant' | 'user'; type: 'text' }
  | { id: string; reasons: string[]; title: string; type: 'explanation' }
  | { id: string; meal: FoodCard; reason: string; type: 'recommendation' };

export type FoodChatState = 'idle' | 'typing' | 'thinking' | 'error';

const openingItems: FoodChatItem[] = [
  { content: 'What are you in the mood for? Tell me a craving, a vibe, or who you’re dining with.', id: 'welcome', role: 'assistant', type: 'text' },
];

/** Local conversational model that can be replaced by a streaming AI service. */
export function useFoodChat() {
  const [items, setItems] = useState<FoodChatItem[]>(openingItems);
  const [state, setState] = useState<FoodChatState>('idle');
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const send = useCallback((prompt: string) => {
    const cleanPrompt = prompt.trim();
    if (!cleanPrompt || state !== 'idle') return;

    setItems((current) => [...current, { content: cleanPrompt, id: `user-${Date.now()}`, role: 'user', type: 'text' }]);
    setState('typing');
    const thinkingTimer = setTimeout(() => setState('thinking'), 360);
    const responseTimer = setTimeout(() => {
      if (cleanPrompt.toLowerCase().includes('error')) {
        setState('error');
        return;
      }
      setItems((current) => [...current,
        { content: 'I found a bold, satisfying option that keeps the flavor high and the decision easy.', id: `assistant-${Date.now()}`, role: 'assistant', type: 'text' },
        { id: `why-${Date.now()}`, reasons: ['Matches your love of smoky, spicy dishes', 'High protein without feeling restrictive', 'Fits your usual dinner budget'], title: 'WHY THIS FITS YOUR TASTE', type: 'explanation' },
        { id: `meal-${Date.now()}`, meal: meals[2], reason: 'A suya-forward bowl with satisfying protein and the warm spice you usually enjoy.', type: 'recommendation' },
      ]);
      setState('idle');
    }, 1120);
    timers.current.push(thinkingTimer, responseTimer);
  }, [state]);

  const retry = useCallback(() => setState('idle'), []);

  return { items, retry, send, state };
}
