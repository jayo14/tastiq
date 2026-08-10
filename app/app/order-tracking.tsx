import { router } from 'expo-router';
import { Check, ChefHat, MapPin, PackageCheck, Phone } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { TastiqButton } from '@/components/ui/tastiq';

const steps = [
  { id: 'confirmed', label: 'Order confirmed', sub: 'Lagos Kitchen accepted your order', done: true },
  { id: 'preparing', label: 'Preparing your food', sub: 'Your items are being cooked fresh', done: true, active: true },
  { id: 'pickup', label: 'Rider picking up', sub: 'A rider will collect your order soon', done: false },
  { id: 'delivering', label: 'On the way', sub: 'Your order is heading to you', done: false },
  { id: 'delivered', label: 'Delivered', sub: 'Enjoy your meal!', done: false },
];

export default function OrderTrackingScreen() {
  const activeIndex = steps.findIndex((s) => s.active);
  const minutesLeft = 18;

  return (
    <View className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-28">

        {/* Map placeholder */}
        <View className="h-64 items-center justify-center bg-surface-3">
          <MapPin size={32} color="#FFA052" />
          <Text className="mt-2 text-sm text-foreground-muted">Live map coming soon</Text>
        </View>

        <View className="px-5 pt-6">
          {/* ETA card */}
          <View className="flex-row items-center justify-between rounded-2xl border border-primary-700 bg-surface-3 px-5 py-5 mb-6">
            <View>
              <Text className="font-semibold text-sm text-primary-300">ESTIMATED ARRIVAL</Text>
              <Text className="mt-1 font-bold text-4xl text-foreground">{minutesLeft} min</Text>
              <Text className="mt-0.5 text-sm text-foreground-muted">Order #TQ-2847</Text>
            </View>
            <View className="h-16 w-16 items-center justify-center rounded-full border-2 border-primary bg-primary/15">
              <ChefHat size={26} color="#FFA052" />
            </View>
          </View>

          {/* Progress steps */}
          <View>
            {steps.map((step, index) => (
              <View key={step.id} className="flex-row gap-4">
                {/* Line + dot */}
                <View className="items-center">
                  <View
                    className={`h-8 w-8 items-center justify-center rounded-full ${
                      step.done
                        ? 'bg-primary'
                        : step.active
                        ? 'border-2 border-primary bg-primary/15'
                        : 'border border-border bg-surface-3'
                    }`}
                  >
                    {step.done ? (
                      <Check size={15} color="#090908" />
                    ) : step.active ? (
                      <View className="h-3 w-3 rounded-full bg-primary" />
                    ) : (
                      <View className="h-2.5 w-2.5 rounded-full bg-border" />
                    )}
                  </View>
                  {index < steps.length - 1 && (
                    <View className={`w-0.5 flex-1 my-1 ${step.done ? 'bg-primary' : 'bg-border'}`} />
                  )}
                </View>

                {/* Content */}
                <View className="flex-1 pb-5">
                  <Text
                    className={`font-semibold text-base ${
                      step.done || step.active ? 'text-foreground' : 'text-foreground-muted'
                    }`}
                  >
                    {step.label}
                  </Text>
                  <Text className="mt-0.5 text-sm text-foreground-muted">{step.sub}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Rider info */}
          <View className="mt-2 flex-row items-center gap-3 rounded-xl border border-border bg-surface p-4">
            <View className="h-11 w-11 items-center justify-center rounded-full bg-primary/20">
              <Text className="font-bold text-sm text-primary-300">KO</Text>
            </View>
            <View className="flex-1">
              <Text className="font-semibold text-base text-foreground">Kolade Ojo</Text>
              <Text className="mt-0.5 text-sm text-foreground-muted">Your delivery rider</Text>
            </View>
            <Pressable
              accessibilityLabel="Call rider"
              className="h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-3"
            >
              <Phone size={17} color="#FFA052" />
            </Pressable>
          </View>

          {/* Order summary */}
          <View className="mt-6 rounded-xl border border-border bg-surface p-4">
            <Text className="font-semibold text-sm text-foreground-muted mb-3">ORDER SUMMARY</Text>
            {[
              { name: 'Smoky party jollof', qty: 1, price: '₦6,500' },
              { name: 'Suya power bowl', qty: 2, price: '₦14,400' },
            ].map((item) => (
              <View key={item.name} className="flex-row justify-between mb-2">
                <Text className="text-sm text-foreground-secondary">
                  {item.qty}× {item.name}
                </Text>
                <Text className="font-medium text-sm text-foreground">{item.price}</Text>
              </View>
            ))}
            <View className="h-px bg-border my-2" />
            <View className="flex-row justify-between">
              <Text className="font-semibold text-base text-foreground">Total</Text>
              <Text className="font-bold text-base text-foreground">₦14,800</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 border-t border-border bg-surface px-5 pb-8 pt-3">
        <TastiqButton
          title="View order details"
          variant="secondary"
          onPress={() => router.push('/order/tq-2847' as never)}
        />
      </View>
    </View>
  );
}
