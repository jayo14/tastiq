import { Text, View } from 'react-native';
import { AICharacter } from '@/components/ai/ai-character';

export function AIStatus({ label = 'Knows your taste' }: { label?: string }) {
  return <View className="flex-row items-center gap-2"><AICharacter size="sm" animated state="idle"/><Text className="font-semibold text-sm text-primary-300">{label}</Text></View>;
}
