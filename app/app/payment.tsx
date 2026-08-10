import { router } from 'expo-router';
import { ArrowLeft, Check, CreditCard, Plus, Smartphone, Wallet } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface, TastiqButton } from '@/components/ui/tastiq';

const methods = [
  { id: 'card-1', type: 'card', label: 'Mastercard', sub: '•••• •••• •••• 4521', icon: CreditCard },
  { id: 'card-2', type: 'card', label: 'Visa', sub: '•••• •••• •••• 7732', icon: CreditCard },
  { id: 'transfer', type: 'transfer', label: 'Bank transfer', sub: 'Pay via Paystack', icon: Wallet },
  { id: 'ussd', type: 'ussd', label: 'USSD', sub: 'Any Nigerian bank', icon: Smartphone },
];

export default function PaymentScreen() {
  const [selected, setSelected] = useState('card-1');

  return (
    <View className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="px-5 pb-28 pt-16">
        <View className="flex-row items-center gap-4">
          <Pressable
            accessibilityLabel="Back"
            onPress={() => router.back()}
            className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
          >
            <ArrowLeft size={20} color="#F8F4F1" />
          </Pressable>
          <View>
            <Text className="font-bold text-[30px] leading-[36px] text-foreground">Payment</Text>
            <Text className="mt-0.5 text-sm text-foreground-muted">How would you like to pay?</Text>
          </View>
        </View>

        <View className="mt-8">
          <Surface>
            {methods.map((method, index) => {
              const Icon = method.icon;
              return (
                <Pressable
                  key={method.id}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected === method.id }}
                  onPress={() => setSelected(method.id)}
                  className={`flex-row items-center gap-3 p-4 ${index < methods.length - 1 ? 'border-b border-border' : ''}`}
                >
                  <View className="h-10 w-10 items-center justify-center rounded-full bg-surface-3">
                    <Icon size={18} color="#FFA052" />
                  </View>
                  <View className="flex-1">
                    <Text className="font-semibold text-base text-foreground">{method.label}</Text>
                    <Text className="mt-0.5 text-sm text-foreground-muted">{method.sub}</Text>
                  </View>
                  <View
                    className={`h-6 w-6 items-center justify-center rounded-full border ${selected === method.id ? 'border-primary bg-primary' : 'border-border bg-surface-3'}`}
                  >
                    {selected === method.id && <Check size={13} color="#090908" />}
                  </View>
                </Pressable>
              );
            })}
          </Surface>
        </View>

        <Pressable
          accessibilityRole="button"
          className="mt-4 flex-row items-center gap-3 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-4"
        >
          <View className="h-10 w-10 items-center justify-center rounded-full border border-primary/40">
            <Plus size={18} color="#FFA052" />
          </View>
          <Text className="font-semibold text-base text-primary-300">Add payment method</Text>
        </Pressable>

        {/* Order total reminder */}
        <View className="mt-8 flex-row items-center justify-between rounded-xl border border-border bg-surface px-5 py-4">
          <Text className="text-base text-foreground-secondary">Total to pay</Text>
          <Text className="font-bold text-xl text-foreground">₦14,800</Text>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 border-t border-border bg-surface px-5 pb-8 pt-3">
        <TastiqButton
          title="Place order · ₦14,800"
          onPress={() => router.replace('/order-confirmation' as never)}
        />
      </View>
    </View>
  );
}
