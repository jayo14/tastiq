import { Sparkles } from 'lucide-react-native';
import { Text, View } from 'react-native';

export function AIStatus({ label = 'Knows your taste' }: { label?: string }) {
  return <View className="flex-row items-center gap-2"><View className="h-8 w-8 items-center justify-center rounded-full bg-primary"><Sparkles size={15} color="#090908" /></View><Text className="font-semibold text-sm text-primary-300">{label}</Text></View>;
}
