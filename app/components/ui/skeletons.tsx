import { useEffect } from 'react';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { View } from 'react-native';

export function Skeleton({ className = '' }: { className?: string }) {
  const opacity = useSharedValue(0.35);
  useEffect(() => { opacity.value = withRepeat(withTiming(0.8, { duration: 850, easing: Easing.inOut(Easing.ease) }), -1, true); }, [opacity]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return <Animated.View style={style} className={`rounded-xl bg-surface-3 ${className}`}/>;
}

export function FoodCardSkeleton() { return <View className="mr-4 w-64 overflow-hidden rounded-2xl border border-border bg-surface p-3"><Skeleton className="h-32 w-full rounded-xl"/><Skeleton className="mt-4 h-5 w-3/4"/><Skeleton className="mt-2 h-4 w-1/2"/><Skeleton className="mt-4 h-4 w-1/3"/></View>; }
export function RestaurantCardSkeleton() { return <View className="rounded-2xl border border-border bg-surface p-3"><View className="flex-row gap-3"><Skeleton className="h-20 w-20 rounded-xl"/><View className="flex-1"><Skeleton className="h-5 w-2/3"/><Skeleton className="mt-3 h-4 w-1/2"/><Skeleton className="mt-3 h-4 w-1/3"/></View></View></View>; }
export function ChatSkeleton() { return <View className="gap-4 py-3"><Skeleton className="h-20 w-4/5 rounded-2xl"/><Skeleton className="ml-auto h-12 w-3/5 rounded-2xl"/><Skeleton className="h-16 w-3/4 rounded-2xl"/></View>; }
export function ProfileSkeleton() { return <View className="gap-5"><View className="flex-row items-center gap-4"><Skeleton className="h-20 w-20 rounded-full"/><View className="flex-1"><Skeleton className="h-6 w-1/2"/><Skeleton className="mt-3 h-4 w-3/4"/></View></View><Skeleton className="h-36 w-full rounded-2xl"/><Skeleton className="h-52 w-full rounded-2xl"/></View>; }
export function OrderSkeleton() { return <View className="overflow-hidden rounded-2xl border border-border bg-surface p-5"><Skeleton className="h-5 w-1/3"/><Skeleton className="mt-5 h-6 w-2/3"/><Skeleton className="mt-3 h-4 w-1/2"/><Skeleton className="mt-6 h-2 w-full rounded-full"/><Skeleton className="mt-5 h-12 w-full rounded-pill"/></View>; }
