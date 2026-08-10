import { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AmbientGlow, DotPattern } from '@/components/brand/atmosphere';

export function GradientBackground({ children }: { children: ReactNode }) { return <View className="flex-1 overflow-hidden bg-background"><AmbientGlow position="top-right"/><DotPattern position="top-right" opacity="subtle"/><View className="flex-1">{children}</View></View>; }

export function Screen({ children, scroll = true, ambient = true, className = '' }: { children: ReactNode; scroll?: boolean; ambient?: boolean; className?: string }) {
  const content = scroll ? <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerClassName={`px-5 pb-10 pt-5 ${className}`}>{children}</ScrollView> : <View className={`flex-1 px-5 ${className}`}>{children}</View>;
  return <GradientBackground><StatusBar style="light"/><SafeAreaView className="flex-1"><KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>{ambient ? content : <View className="flex-1 bg-background">{content}</View>}</KeyboardAvoidingView></SafeAreaView></GradientBackground>;
}
