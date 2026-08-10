import { router } from 'expo-router';
import { ArrowLeft, MapPin, Plus, Trash2 } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface } from '@/components/ui/tastiq';

const addresses = [
  { id: '1', label: 'Home', line1: '24 Ozumba Mbadiwe Ave', city: 'Victoria Island', isDefault: true },
  { id: '2', label: 'Work', line1: '4 Adeyemo Alakija St', city: 'Victoria Island', isDefault: false },
  { id: '3', label: "Parents'", line1: '12 Bode Thomas St', city: 'Surulere', isDefault: false },
];

export default function SavedAddressesScreen() {
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pb-12 pt-16">
      <View className="flex-row items-center gap-4 mb-9">
        <Pressable
          onPress={() => router.back()}
          className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
        >
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <Text className="font-bold text-[28px] text-foreground">Saved addresses</Text>
      </View>

      <Surface>
        {addresses.map((addr, index) => (
          <View
            key={addr.id}
            className={`flex-row items-center gap-3 p-4 ${index < addresses.length - 1 ? 'border-b border-border' : ''}`}
          >
            <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/15">
              <MapPin size={18} color="#FFA052" />
            </View>
            <View className="flex-1">
              <View className="flex-row items-center gap-2">
                <Text className="font-semibold text-base text-foreground">{addr.label}</Text>
                {addr.isDefault && (
                  <View className="rounded-pill bg-primary/15 px-2 py-0.5">
                    <Text className="text-xs text-primary-300">Default</Text>
                  </View>
                )}
              </View>
              <Text className="mt-0.5 text-sm text-foreground-muted">{addr.line1}, {addr.city}</Text>
            </View>
            <Pressable accessibilityLabel="Delete address" className="p-2">
              <Trash2 size={16} color="#8D827B" />
            </Pressable>
          </View>
        ))}
      </Surface>

      <Pressable className="mt-4 flex-row items-center gap-3 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-4">
        <View className="h-10 w-10 items-center justify-center rounded-full border border-primary/40">
          <Plus size={18} color="#FFA052" />
        </View>
        <Text className="font-semibold text-base text-primary-300">Add new address</Text>
      </Pressable>
    </ScrollView>
  );
}
