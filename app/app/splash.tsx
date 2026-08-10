import { useEffect } from 'react';
import { router } from 'expo-router';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { View } from 'react-native';
import { AmbientGlow, DotPattern, OrangeHalo } from '@/components/brand/atmosphere';
import { TastiqLogo } from '@/components/brand/logo';

export default function SplashScreen() { const progress = useSharedValue(0); useEffect(() => { progress.value = withTiming(1, { duration: 650 }); const timer = setTimeout(() => router.replace('/onboarding'), 1700); return () => clearTimeout(timer); }, [progress]); const style = useAnimatedStyle(() => ({ opacity: progress.value, transform: [{ scale: 0.94 + progress.value * 0.06 }] })); return <View className="flex-1 items-center justify-center overflow-hidden bg-background"><AmbientGlow position="center"/><OrangeHalo className="left-1/2 top-1/2 -ml-24 -mt-24"/><DotPattern position="top-right" opacity="subtle" density="high"/><Animated.View style={style}><TastiqLogo size="lg" tagline/></Animated.View></View>; }
