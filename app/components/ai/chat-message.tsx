import { ReactNode } from 'react';
import { Text } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

export function ChatMessage({ role, children }: { role: 'assistant' | 'user'; children: ReactNode }) {
  const user = role === 'user';
  const containerClass = user ? 'mb-5 self-end rounded-2xl rounded-tr-sm bg-primary p-4' : 'mb-5 self-start rounded-2xl rounded-tl-sm bg-surface-2 p-4';
  const textClass = user ? 'max-w-[280px] text-base leading-6 text-background' : 'max-w-[280px] text-base leading-6 text-foreground';
  return <Animated.View entering={FadeInUp.duration(220)} className={containerClass}><Text className={textClass}>{children}</Text></Animated.View>;
}
