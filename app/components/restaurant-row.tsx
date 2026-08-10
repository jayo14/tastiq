import { MapPin, Star } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { RestaurantImage } from '@/components/food/images';

type Restaurant = { name: string; cuisine: string; rating: number; time: string; image: string; price: string; match: number };
export function RestaurantRow({ restaurant, onPress }: { restaurant: Restaurant; onPress?: () => void }) {
  return <Pressable onPress={onPress} className="mb-3 flex-row gap-3 rounded-xl border border-border bg-surface p-3 active:opacity-80">
    <RestaurantImage uri={restaurant.image} alt={restaurant.name} className="h-20 w-20 rounded-lg" />
    <View className="flex-1 justify-center gap-1"><View className="flex-row items-center justify-between gap-2"><Text numberOfLines={1} className="flex-1 font-bold text-base text-foreground">{restaurant.name}</Text><Text className="font-bold text-xs text-primary-300">{restaurant.match}%</Text></View><Text className="text-sm text-foreground-muted">{restaurant.cuisine} · {restaurant.price}</Text><View className="flex-row items-center gap-3"><View className="flex-row items-center gap-1"><Star size={13} fill="#FFA052" color="#FFA052" /><Text className="text-xs text-foreground-secondary">{restaurant.rating}</Text></View><View className="flex-row items-center gap-1"><MapPin size={13} color="#8D827B" /><Text className="text-xs text-foreground-secondary">{restaurant.time}</Text></View></View></View>
  </Pressable>;
}
