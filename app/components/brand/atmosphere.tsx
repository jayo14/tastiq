import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

type Position = 'top-right' | 'top-center' | 'bottom-right' | 'bottom-left' | 'center';
const positions: Record<Position, string> = { 'top-right': '-right-12 -top-12', 'top-center': 'left-1/2 -top-16', 'bottom-right': '-bottom-12 -right-12', 'bottom-left': '-bottom-12 -left-12', center: 'left-1/2 top-1/2' };

export function AmbientGlow({ position = 'top-right', className = '' }: { position?: Position; className?: string }) {
  return <View pointerEvents="none" className={`absolute h-64 w-64 rounded-full bg-primary/10 ${positions[position]} ${className}`} />;
}

export function GradientOrb({ position = 'top-right', size = 'large' }: { position?: Position; size?: 'small' | 'medium' | 'large' }) {
  const sizes = { small: 'h-24 w-24', medium: 'h-40 w-40', large: 'h-64 w-64' };
  return <View pointerEvents="none" className={`absolute rounded-full border border-primary/15 bg-primary/10 ${sizes[size]} ${positions[position]}`} />;
}

export function OrangeHalo({ className = '' }: { className?: string }) {
  return <View pointerEvents="none" className={`absolute h-48 w-48 rounded-full border border-primary/30 bg-primary/10 ${className}`}><View className="m-5 flex-1 rounded-full border border-primary/20" /></View>;
}

export function DotPattern({ position = 'top-right', opacity = 'soft', scale = 'medium', rotation = 'none', color = 'orange', density = 'normal' }: { position?: Position; opacity?: 'soft' | 'subtle' | 'visible'; scale?: 'small' | 'medium' | 'large'; rotation?: 'none' | 'left' | 'right'; color?: 'orange' | 'cream'; density?: 'low' | 'normal' | 'high' }) {
  const dotCounts = { low: 16, normal: 30, high: 48 }; const dotSizes = { small: 'h-1 w-1', medium: 'h-1.5 w-1.5', large: 'h-2 w-2' }; const fades = { subtle: 'opacity-15', soft: 'opacity-25', visible: 'opacity-40' }; const rotations = { none: '', left: '-rotate-12', right: 'rotate-12' }; const colorClass = color === 'orange' ? 'bg-primary-300' : 'bg-cream';
  return <View pointerEvents="none" className={`absolute h-40 w-40 flex-row flex-wrap content-start gap-3 overflow-hidden ${positions[position]} ${fades[opacity]} ${rotations[rotation]}`}>{Array.from({ length: dotCounts[density] }, (_, index) => <View key={index} className={`${dotSizes[scale]} rounded-full ${colorClass}`} />)}</View>;
}

export function ParticleField({ className = '' }: { className?: string }) {
  const drift = useSharedValue(0);
  useEffect(() => { drift.value = withRepeat(withTiming(1, { duration: 3800, easing: Easing.inOut(Easing.quad) }), -1, true); }, [drift]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: drift.value * -10 }], opacity: 0.35 + drift.value * 0.25 }));
  return <Animated.View pointerEvents="none" className={`absolute h-48 w-full flex-row flex-wrap gap-6 ${className}`} style={style}>{Array.from({ length: 18 }, (_, index) => <View key={index} className="h-1 w-1 rounded-full bg-primary-300" />)}</Animated.View>;
}
