import { ReactNode } from 'react';
import { Pressable, PressableProps } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

type ScalePressableProps = Omit<PressableProps, 'children'> & { children: ReactNode; className?: string };

/** Purposeful touch feedback: 120ms in, 140ms out. */
export function ScalePressable({ children, className = '', onPressIn, onPressOut, ...props }: ScalePressableProps) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return <Pressable {...props} onPressIn={(event) => { scale.value = withTiming(0.97, { duration: 120 }); onPressIn?.(event); }} onPressOut={(event) => { scale.value = withTiming(1, { duration: 140 }); onPressOut?.(event); }}>
    <Animated.View style={animatedStyle} className={className}>{children}</Animated.View>
  </Pressable>;
}

/** Small entrance motion for dynamic card collections. */
export function CardEntrance({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <Animated.View entering={FadeInDown.duration(260)} className={className}>{children}</Animated.View>;
}
