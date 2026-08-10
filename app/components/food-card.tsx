import { Heart, Star } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { FoodCard as FoodCardType } from '@/lib/food-data';
import { MatchPill } from '@/components/ui/tastiq';
import { FoodImage } from '@/components/food/images';
import { CardEntrance, ScalePressable } from '@/components/ui/motion';
import { FoodTag } from '@/components/ui/food-tag';

export function FoodCard({ meal, onPress }: { meal: FoodCardType; onPress?: () => void }) {
  return <CardEntrance className="mr-4"><ScalePressable accessibilityRole="button" onPress={onPress} className="w-64 overflow-hidden rounded-2xl border border-border bg-surface">
    <View className="h-40 overflow-hidden">
      <FoodImage uri={meal.image} alt={meal.name} className="h-full w-full" overlay />
      <View className="absolute left-3 top-3"><MatchPill value={meal.match} /></View>
      <Pressable accessibilityLabel={`Save ${meal.name}`} className="absolute right-3 top-3 h-9 w-9 items-center justify-center rounded-full bg-background/75"><Heart size={17} color="#F8F4F1" /></Pressable>
    </View>
    <View className="gap-1.5 p-4">
      <Text numberOfLines={1} className="font-bold text-base text-foreground">{meal.name}</Text>
      <Text numberOfLines={1} className="text-sm text-foreground-muted">{meal.restaurant}</Text>
      {meal.tags[0] ? <View className="mt-1"><FoodTag label={meal.tags[0]}/></View> : null}
      <View className="mt-1 flex-row items-center justify-between"><Text className="font-semibold text-sm text-foreground">{meal.price}</Text><View className="flex-row items-center gap-1"><Star size={14} fill="#FFA052" color="#FFA052" /><Text className="font-medium text-xs text-foreground-secondary">{meal.rating}</Text></View></View>
    </View>
  </ScalePressable></CardEntrance>;
}
