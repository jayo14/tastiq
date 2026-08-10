import { ArrowLeft } from 'lucide-react-native';
import type React from 'react';
import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { IconButton } from '@/components/ui/global';

export function ScreenHeader({ title, subtitle, back = false, right }: { title: string; subtitle?: string; back?: boolean; right?: React.ReactNode }) { return <View className="mb-8 flex-row items-start gap-3"><View className="pt-0.5">{back ? <IconButton icon={ArrowLeft} label="Go back" onPress={() => router.back()} /> : null}</View><View className="flex-1"><Text className="font-bold text-[30px] leading-[36px] text-foreground">{title}</Text>{subtitle ? <Text className="mt-1 text-base text-foreground-muted">{subtitle}</Text> : null}</View>{right}</View>; }
