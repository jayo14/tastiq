import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

export function OrderProgress({ progress }: { progress: number }) {
  const width = useSharedValue(0);
  useEffect(() => { width.value = withTiming(progress, { duration: 280, easing: Easing.out(Easing.cubic) }); }, [progress, width]);
  const animatedStyle = useAnimatedStyle(() => ({ width: `${width.value}%` }));
  return <View className="my-5 h-2 overflow-hidden rounded-pill bg-border"><Animated.View style={animatedStyle} className="h-full rounded-pill bg-primary"/></View>;
}
