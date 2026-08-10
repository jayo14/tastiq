import { router } from 'expo-router';
import { ArrowLeft, CreditCard, Plus, Smartphone, Trash2, Wallet } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface } from '@/components/ui/tastiq';

const methods = [
  { id: '1', icon: CreditCard, label: 'Mastercard', sub: '•••• 4521', badge: 'Default' },
  { id: '2', icon: CreditCard, label: 'Visa', sub: '•••• 7732', badge: null },
  { id: '3', icon: Wallet, label: 'Bank transfer', sub: 'Paystack', badge: null },
];

export default function PaymentMethodsScreen() {
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pb-12 pt-16">
      <View className="flex-row items-center gap-4 mb-9">
        <Pressable onPress={() => router.back()} className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface">
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <Text className="font-bold text-[28px] text-foreground">Payment methods</Text>
      </View>

      <Surface>
        {methods.map((m, index) => {
          const Icon = m.icon;
          return (
            <View
              key={m.id}
              className={`flex-row items-center gap-3 p-4 ${index < methods.length - 1 ? 'border-b border-border' : ''}`}
            >
              <View className="h-10 w-10 items-center justify-center rounded-full bg-surface-3">
                <Icon size={18} color="#FFA052" />
              </View>
              <View className="flex-1">
                <View className="flex-row items-center gap-2">
                  <Text className="font-semibold text-base text-foreground">{m.label}</Text>
                  {m.badge && (
                    <View className="rounded-pill bg-primary/15 px-2 py-0.5">
                      <Text className="text-xs text-primary-300">{m.badge}</Text>
                    </View>
                  )}
                </View>
                <Text className="mt-0.5 text-sm text-foreground-muted">{m.sub}</Text>
              </View>
              <Pressable accessibilityLabel="Remove" className="p-2">
                <Trash2 size={16} color="#8D827B" />
              </Pressable>
            </View>
          );
        })}
      </Surface>

      <Pressable className="mt-4 flex-row items-center gap-3 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-4">
        <View className="h-10 w-10 items-center justify-center rounded-full border border-primary/40">
          <Plus size={18} color="#FFA052" />
        </View>
        <Text className="font-semibold text-base text-primary-300">Add payment method</Text>
      </Pressable>
    </ScrollView>
  );
}
