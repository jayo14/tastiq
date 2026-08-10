import { router } from 'expo-router';
import { Check, Clock3, MapPin, Sparkles } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { TastiqButton } from '@/components/ui/tastiq';
import { AmbientGlow } from '@/components/brand/atmosphere';

export default function OrderConfirmationScreen() {
  return (
    <View className="flex-1 bg-background">
      <AmbientGlow position="top-right" />

      <View className="flex-1 items-center justify-center px-5">
        {/* Success icon */}
        <View className="relative mb-8">
          <View className="h-28 w-28 items-center justify-center rounded-full border-2 border-primary/30 bg-primary/10">
            <View className="h-20 w-20 items-center justify-center rounded-full bg-primary">
              <Check size={36} color="#090908" strokeWidth={3} />
            </View>
          </View>
          <View className="absolute -right-2 -top-2 h-8 w-8 items-center justify-center rounded-full bg-surface border border-border">
            <Sparkles size={14} color="#FFA052" />
          </View>
        </View>

        <Text className="font-bold text-[30px] leading-[36px] text-center text-foreground">
          Order placed!
        </Text>
        <Text className="mt-3 max-w-64 text-center text-base leading-6 text-foreground-secondary">
          Lagos Kitchen is preparing your smoky party jollof and suya power bowl.
        </Text>

        {/* Order meta */}
        <View className="mt-8 w-full gap-3">
          <View className="flex-row items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3.5">
            <View className="h-9 w-9 items-center justify-center rounded-full bg-primary/15">
              <Clock3 size={17} color="#FFA052" />
            </View>
            <View>
              <Text className="font-semibold text-base text-foreground">Arriving in 25–35 min</Text>
              <Text className="mt-0.5 text-sm text-foreground-muted">Order #TQ-2847</Text>
            </View>
          </View>

          <View className="flex-row items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3.5">
            <View className="h-9 w-9 items-center justify-center rounded-full bg-primary/15">
              <MapPin size={17} color="#FFA052" />
            </View>
            <View>
              <Text className="font-semibold text-base text-foreground">Delivering to Home</Text>
              <Text className="mt-0.5 text-sm text-foreground-muted">24 Ozumba Mbadiwe Ave, VI</Text>
            </View>
          </View>
        </View>

        {/* CTA */}
        <View className="mt-8 w-full gap-3">
          <TastiqButton
            title="Track order"
            onPress={() => router.replace('/order-tracking' as never)}
          />
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace('/(tabs)' as never)}
            className="h-14 items-center justify-center"
          >
            <Text className="font-semibold text-[15px] text-foreground-secondary">
              Back to home
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
