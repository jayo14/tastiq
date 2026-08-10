import { useEffect } from 'react';
import { Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

export type AICharacterState = 'idle' | 'listening' | 'thinking' | 'speaking' | 'happy' | 'error';
export type AICharacterVariant = 'badge' | 'hero';
export type AICharacterSize = 'sm' | 'md' | 'lg' | 'xl';

const shellSizes = { sm: 'h-8 w-8', md: 'h-12 w-12', lg: 'h-20 w-20', xl: 'h-28 w-28' } as const;
const eyeSizes = { sm: 'h-1.5 w-1.5', md: 'h-2 w-2', lg: 'h-3 w-3', xl: 'h-4 w-4' } as const;
const accents = { idle: 'bg-primary', listening: 'bg-primary-400', thinking: 'bg-primary-300', speaking: 'bg-primary', happy: 'bg-primary-400', error: 'bg-primary-600' } as const;

export function AICharacter({ variant = 'badge', size = 'md', animated = false, state = 'idle' }: { variant?: AICharacterVariant; size?: AICharacterSize; animated?: boolean; state?: AICharacterState }) {
  const motion = useSharedValue(0);
  useEffect(() => {
    if (!animated) { motion.value = 0; return; }
    const duration = state === 'listening' ? 1800 : state === 'speaking' ? 1600 : 3000;
    motion.value = withRepeat(withTiming(1, { duration, easing: Easing.inOut(Easing.ease) }), -1, true);
  }, [animated, motion, state]);
  const animatedStyle = useAnimatedStyle(() => {
    const listening = state === 'listening';
    const speaking = state === 'speaking';
    return { transform: [{ translateY: (state === 'idle' || state === 'happy') ? motion.value * -3 : 0 }, { scale: listening ? 1 + motion.value * 0.07 : speaking ? 1 + motion.value * 0.04 : 1 }], opacity: state === 'error' ? 0.75 : 1 };
  });
  const eyes = state === 'thinking' ? '• •' : state === 'happy' ? '◡ ◡' : state === 'error' ? '× ×' : '• •';
  return <Animated.View accessibilityLabel={`Tastiq AI ${state}`} style={animatedStyle} className={`${shellSizes[size]} items-center justify-center rounded-[35%] border border-primary-300 ${accents[state]} ${variant === 'hero' ? 'shadow-glow' : ''}`}><View className="h-[52%] w-[72%] items-center justify-center rounded-[45%] bg-background"><Text className={`${size === 'sm' ? 'text-[8px]' : size === 'md' ? 'text-xs' : size === 'lg' ? 'text-xl' : 'text-2xl'} font-bold tracking-[-1px] text-primary`}>{eyes}</Text></View><View className={`absolute bottom-[14%] ${eyeSizes[size]} rounded-full bg-background/80`}/></Animated.View>;
}
