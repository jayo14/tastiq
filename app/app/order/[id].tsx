import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, MapPin, RotateCcw, Star } from 'lucide-react-native';
import { Image } from 'expo-image';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface, TastiqButton, SectionHeader } from '@/components/ui/tastiq';
import { meals } from '@/lib/food-data';

const orderItems = [
  { ...meals[0], qty: 1 },
  { ...meals[2], qty: 2 },
];

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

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
          <Text className="font-bold text-[28px] leading-[34px] text-foreground">
            Order #{(id ?? 'tq-2847').toUpperCase()}
          </Text>
          <Text className="mt-0.5 text-sm text-foreground-muted">Today, 11:20 PM · Lagos Kitchen</Text>
        </View>
      </View>

      {/* Status */}
      <View className="mt-7 flex-row items-center gap-3 rounded-xl border border-primary-700 bg-primary/10 px-4 py-4">
        <View className="h-9 w-9 items-center justify-center rounded-full bg-primary">
          <Star size={16} color="#090908" fill="#090908" />
        </View>
        <View className="flex-1">
          <Text className="font-semibold text-base text-foreground">Delivered</Text>
          <Text className="mt-0.5 text-sm text-foreground-muted">Today at 11:48 PM · 28 min</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/review' as never)}
          className="rounded-pill bg-primary px-3 py-1.5"
        >
          <Text className="font-semibold text-xs text-background">Rate order</Text>
        </Pressable>
      </View>

      {/* Items */}
      <View className="mt-8">
        <SectionHeader title="Items" />
        {orderItems.map((item, index) => (
          <View
            key={item.id}
            className={`flex-row gap-3 py-3.5 ${index < orderItems.length - 1 ? 'border-b border-border' : ''}`}
          >
            <Image source={{ uri: item.image }} contentFit="cover" className="h-14 w-14 rounded-xl" />
            <View className="flex-1">
              <Text className="font-semibold text-base text-foreground">{item.name}</Text>
              <Text className="mt-0.5 text-sm text-foreground-muted">Qty {item.qty}</Text>
            </View>
            <Text className="font-semibold text-sm text-foreground">{item.price}</Text>
          </View>
        ))}
      </View>

      {/* Delivery */}
      <View className="mt-8">
        <SectionHeader title="Delivery" />
        <Surface className="p-4">
          <View className="flex-row items-center gap-3">
            <View className="h-9 w-9 items-center justify-center rounded-full bg-primary/15">
              <MapPin size={17} color="#FFA052" />
            </View>
            <View>
              <Text className="font-semibold text-base text-foreground">Home</Text>
              <Text className="mt-0.5 text-sm text-foreground-muted">24 Ozumba Mbadiwe Ave, VI</Text>
            </View>
          </View>
        </Surface>
      </View>

      {/* Payment summary */}
      <View className="mt-8">
        <SectionHeader title="Payment" />
        <Surface className="p-5 gap-3">
          <View className="flex-row justify-between">
            <Text className="text-base text-foreground-secondary">Subtotal</Text>
            <Text className="font-medium text-base text-foreground">₦14,000</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-base text-foreground-secondary">Delivery</Text>
            <Text className="font-medium text-base text-foreground">₦800</Text>
          </View>
          <View className="h-px bg-border" />
          <View className="flex-row justify-between">
            <Text className="font-bold text-base text-foreground">Total</Text>
            <Text className="font-bold text-xl text-foreground">₦14,800</Text>
          </View>
          <Text className="text-sm text-foreground-muted">Paid via Mastercard ••••4521</Text>
        </Surface>
      </View>

      {/* Actions */}
      <View className="mt-8 gap-3">
        <TastiqButton title="Reorder" onPress={() => router.push('/checkout')} />
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/restaurant/lagos-kitchen')}
          className="h-14 flex-row items-center justify-center gap-2"
        >
          <RotateCcw size={16} color="#8D827B" />
          <Text className="font-semibold text-[15px] text-foreground-secondary">View restaurant</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
