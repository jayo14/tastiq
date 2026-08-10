import { router } from 'expo-router';
import { ArrowLeft, ChevronRight, PackageCheck, RotateCcw } from 'lucide-react-native';
import { Image } from 'expo-image';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface, SectionHeader } from '@/components/ui/tastiq';
import { meals } from '@/lib/food-data';

const orders = [
  {
    id: 'tq-2847',
    restaurant: 'Lagos Kitchen',
    date: 'Today, 11:20 PM',
    items: ['Smoky party jollof', 'Suya power bowl x2'],
    total: '₦14,800',
    status: 'Delivered',
    image: meals[0].image,
  },
  {
    id: 'tq-2814',
    restaurant: 'Casa Nostra',
    date: 'Sat, 8 Aug',
    items: ['Truffle tagliatelle'],
    total: '₦9,800',
    status: 'Delivered',
    image: meals[1].image,
  },
  {
    id: 'tq-2799',
    restaurant: 'Kōri Kitchen',
    date: 'Wed, 5 Aug',
    items: ['Miso glazed salmon x2', 'Green tea'],
    total: '₦26,000',
    status: 'Delivered',
    image: meals[3].image,
  },
];

export default function OrderHistoryScreen() {
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pb-12 pt-16"
      showsVerticalScrollIndicator={false}
    >
      <View className="flex-row items-center gap-4">
        <Pressable
          accessibilityLabel="Back"
          onPress={() => router.back()}
          className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
        >
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <View>
          <Text className="font-bold text-[30px] leading-[36px] text-foreground">Order history</Text>
          <Text className="mt-0.5 text-sm text-foreground-muted">{orders.length} past orders</Text>
        </View>
      </View>

      <View className="mt-8">
        <SectionHeader title="Recent orders" />
        {orders.map((order, index) => (
          <Pressable
            key={order.id}
            accessibilityRole="button"
            onPress={() => router.push(`/order/${order.id}` as never)}
            className={`flex-row gap-3 py-4 ${index < orders.length - 1 ? 'border-b border-border' : ''}`}
          >
            <Image
              source={{ uri: order.image }}
              contentFit="cover"
              className="h-14 w-14 rounded-xl"
            />
            <View className="flex-1">
              <View className="flex-row items-center justify-between">
                <Text className="font-semibold text-base text-foreground">{order.restaurant}</Text>
                <View className="flex-row items-center gap-2">
                  <Text className="font-bold text-sm text-foreground">{order.total}</Text>
                  <ChevronRight size={16} color="#8D827B" />
                </View>
              </View>
              <Text className="mt-0.5 text-sm text-foreground-muted" numberOfLines={1}>
                {order.items.join(', ')}
              </Text>
              <View className="mt-1.5 flex-row items-center gap-2">
                <View className="rounded-pill bg-primary/15 px-2 py-0.5">
                  <Text className="text-xs text-primary-300">{order.status}</Text>
                </View>
                <Text className="text-xs text-foreground-muted">{order.date}</Text>
              </View>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
