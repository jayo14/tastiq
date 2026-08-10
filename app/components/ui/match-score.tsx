import { Text, View } from 'react-native';

type MatchScoreVariant = 'compact' | 'card' | 'large';
export function MatchScore({ score, variant = 'compact' }: { score: number; variant?: MatchScoreVariant }) {
  const label = score >= 98 ? 'Perfect match' : `${score}% match`;
  if (variant === 'compact') return <View className="rounded-pill border border-primary-400 bg-background/80 px-2.5 py-1"><Text className="font-bold text-xs text-primary-300">{label}</Text></View>;
  if (variant === 'card') return <View className="rounded-xl border border-primary-700 bg-primary/10 p-3"><View className="flex-row items-center justify-between"><Text className="font-bold text-sm text-foreground">{label}</Text><Text className="text-xs text-primary-300">For your taste</Text></View><View className="mt-3 h-1.5 overflow-hidden rounded-pill bg-surface-3"><View className="h-full rounded-pill bg-primary" style={{ width: `${score}%` }}/></View></View>;
  return <View className="items-center"><View className="h-20 w-20 items-center justify-center rounded-full border-4 border-primary/25 bg-primary/10"><View className="h-14 w-14 items-center justify-center rounded-full border-2 border-primary"><Text className="font-extrabold text-lg text-primary-300">{score}%</Text></View></View><Text className="mt-2 font-semibold text-sm text-foreground">{score >= 98 ? 'Perfect for your taste' : 'Match for your taste'}</Text></View>;
}
