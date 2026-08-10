import { router } from 'expo-router';
import { Star } from 'lucide-react-native';
import { Text, View } from 'react-native';
import { FoodImage } from '@/components/food/images';
import { FoodCard } from '@/lib/food-data';
import { PrimaryButton } from '@/components/ui/global';
import { MatchPill } from '@/components/ui/tastiq';

export function AIRecommendationCard({ meal, reason }: { meal: FoodCard; reason: string }) { return <View className="overflow-hidden rounded-2xl border border-border bg-surface"><View className="h-36"><FoodImage uri={meal.image} alt={meal.name} className="h-full w-full" overlay/><View className="absolute left-3 top-3"><MatchPill value={meal.match}/></View></View><View className="p-4"><View className="flex-row items-start justify-between gap-3"><View className="flex-1"><Text className="font-bold text-lg text-foreground">{meal.name}</Text><Text className="mt-1 text-sm text-foreground-muted">{meal.restaurant}</Text></View><Text className="font-bold text-sm text-foreground">{meal.price}</Text></View><View className="mt-3 flex-row items-center gap-1"><Star size={14} fill="#FFA052" color="#FFA052"/><Text className="text-xs text-foreground-secondary">{meal.rating} rating</Text></View><Text className="mt-3 text-sm leading-5 text-foreground-secondary">{reason}</Text><PrimaryButton label="View meal" onPress={() => router.push(`/meal/${meal.id}`)} /></View></View>; }
