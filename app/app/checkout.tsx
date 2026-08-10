import { router } from 'expo-router';
import { ArrowLeft, ChevronRight, MapPin, Minus, Plus, Trash2 } from 'lucide-react-native';
import { useState } from 'react';
import { Image } from 'expo-image';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface, TastiqButton, SectionHeader } from '@/components/ui/tastiq';
import { meals } from '@/lib/food-data';

const initialCart = [
  { ...meals[0], qty: 1, customisation: 'Extra plantain, no pepper' },
  { ...meals[2], qty: 2, customisation: '' },
];

function formatPrice(priceStr: string, qty: number): string {
  const num = parseInt(priceStr.replace(/[^\d]/g, ''), 10);
  return `₦${(num * qty).toLocaleString()}`;
}

export default function CartScreen() {
  const [items, setItems] = useState(initialCart);

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const subtotal = items.reduce((acc, item) => {
    const num = parseInt(item.price.replace(/[^\d]/g, ''), 10);
    return acc + num * item.qty;
  }, 0);
  const delivery = 800;
  const total = subtotal + delivery;

  return (
    <View className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="px-5 pb-36 pt-16">

        {/* Header */}
        <View className="flex-row items-center gap-4">
          <Pressable
            accessibilityLabel="Back"
            onPress={() => router.back()}
            className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
          >
            <ArrowLeft size={20} color="#F8F4F1" />
          </Pressable>
          <View>
            <Text className="font-bold text-[30px] leading-[36px] text-foreground">Your order</Text>
            <Text className="mt-0.5 text-sm text-foreground-muted">Lagos Kitchen</Text>
          </View>
        </View>

        {/* Cart items */}
        <View className="mt-8">
          <SectionHeader title="Items" />
          {items.map((item, index) => (
            <View
              key={item.id}
              className={`py-4 ${index < items.length - 1 ? 'border-b border-border' : ''}`}
            >
              <View className="flex-row gap-3">
                <Image
                  source={{ uri: item.image }}
                  contentFit="cover"
                  className="h-16 w-16 rounded-xl"
                />
                <View className="flex-1">
                  <Text className="font-semibold text-base text-foreground">{item.name}</Text>
                  {item.customisation ? (
                    <Text className="mt-0.5 text-xs text-foreground-muted">{item.customisation}</Text>
                  ) : null}
                  <Text className="mt-1 font-semibold text-sm text-foreground">
                    {formatPrice(item.price, item.qty)}
                  </Text>
                </View>
                {/* Qty controls */}
                <View className="flex-row items-center gap-3">
                  <Pressable
                    accessibilityLabel="Decrease"
                    onPress={() => updateQty(item.id, -1)}
                    className="h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-3"
                  >
                    {item.qty === 1
                      ? <Trash2 size={14} color="#FFA052" />
                      : <Minus size={14} color="#F8F4F1" />}
                  </Pressable>
                  <Text className="font-bold text-base text-foreground w-4 text-center">
                    {item.qty}
                  </Text>
                  <Pressable
                    accessibilityLabel="Increase"
                    onPress={() => updateQty(item.id, 1)}
                    className="h-8 w-8 items-center justify-center rounded-full bg-primary"
                  >
                    <Plus size={14} color="#090908" />
                  </Pressable>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Delivery address */}
        <View className="mt-8">
          <SectionHeader title="Delivery to" actionLabel="Change" onAction={() => router.push('/address' as never)} />
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/address' as never)}
            className="flex-row items-center gap-3 rounded-xl border border-border bg-surface p-4"
          >
            <View className="h-9 w-9 items-center justify-center rounded-full bg-primary/15">
              <MapPin size={17} color="#FFA052" />
            </View>
            <View className="flex-1">
              <Text className="font-semibold text-base text-foreground">Home</Text>
              <Text className="mt-0.5 text-sm text-foreground-muted">24 Ozumba Mbadiwe Ave, VI</Text>
            </View>
            <ChevronRight size={18} color="#8D827B" />
          </Pressable>
        </View>

        {/* Special instructions */}
        <View className="mt-8">
          <SectionHeader title="Special instructions" />
          <Pressable className="h-12 flex-row items-center rounded-xl border border-border bg-surface px-4">
            <Text className="text-base text-foreground-muted">Any notes for the kitchen?</Text>
          </Pressable>
        </View>

        {/* Promo code */}
        <View className="mt-6">
          <Pressable className="flex-row items-center justify-between rounded-xl border border-dashed border-primary/40 bg-primary/5 px-4 py-3.5">
            <Text className="font-medium text-sm text-primary-300">Add promo code</Text>
            <ChevronRight size={16} color="#FFA052" />
          </Pressable>
        </View>

        {/* Order summary */}
        <View className="mt-8">
          <SectionHeader title="Summary" />
          <Surface className="p-5 gap-3">
            <View className="flex-row justify-between">
              <Text className="text-base text-foreground-secondary">Subtotal</Text>
              <Text className="font-semibold text-base text-foreground">₦{subtotal.toLocaleString()}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-base text-foreground-secondary">Delivery fee</Text>
              <Text className="font-semibold text-base text-foreground">₦{delivery.toLocaleString()}</Text>
            </View>
            <View className="h-px bg-border" />
            <View className="flex-row justify-between">
              <Text className="font-bold text-base text-foreground">Total</Text>
              <Text className="font-bold text-xl text-foreground">₦{total.toLocaleString()}</Text>
            </View>
          </Surface>
        </View>

      </ScrollView>

      {/* Sticky bottom */}
      <View className="absolute bottom-0 left-0 right-0 border-t border-border bg-surface px-5 pb-8 pt-3">
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-sm text-foreground-secondary">Total</Text>
          <Text className="font-bold text-xl text-foreground">₦{total.toLocaleString()}</Text>
        </View>
        <TastiqButton
          title="Proceed to payment"
          onPress={() => router.push('/payment' as never)}
          disabled={items.length === 0}
        />
      </View>
    </View>
  );
}
