import { router } from 'expo-router';
import { ArrowLeft, Check, MapPin, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface, TastiqButton } from '@/components/ui/tastiq';

const savedAddresses = [
  { id: 'home', label: 'Home', line1: '24 Ozumba Mbadiwe Ave', city: 'Victoria Island, Lagos', default: true },
  { id: 'work', label: 'Work', line1: '4 Adeyemo Alakija St', city: 'Victoria Island, Lagos', default: false },
  { id: 'parents', label: "Parents'", line1: '12 Bode Thomas St', city: 'Surulere, Lagos', default: false },
];

export default function AddressScreen() {
  const [selected, setSelected] = useState('home');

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
            <Text className="font-bold text-[30px] leading-[36px] text-foreground">Deliver to</Text>
            <Text className="mt-0.5 text-sm text-foreground-muted">Choose a delivery address.</Text>
          </View>
        </View>

        <View className="mt-8">
          <Surface>
            {savedAddresses.map((address, index) => (
              <Pressable
                key={address.id}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected === address.id }}
                onPress={() => setSelected(address.id)}
                className={`flex-row items-center gap-3 p-4 ${index < savedAddresses.length - 1 ? 'border-b border-border' : ''}`}
              >
                <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/15">
                  <MapPin size={18} color="#FFA052" />
                </View>
                <View className="flex-1">
                  <View className="flex-row items-center gap-2">
                    <Text className="font-semibold text-base text-foreground">{address.label}</Text>
                    {address.default && (
                      <View className="rounded-pill bg-primary/15 px-2 py-0.5">
                        <Text className="text-xs text-primary-300">Default</Text>
                      </View>
                    )}
                  </View>
                  <Text className="mt-0.5 text-sm text-foreground-muted">{address.line1}</Text>
                  <Text className="text-sm text-foreground-muted">{address.city}</Text>
                </View>
                {selected === address.id && (
                  <View className="h-6 w-6 items-center justify-center rounded-full bg-primary">
                    <Check size={13} color="#090908" />
                  </View>
                )}
              </Pressable>
            ))}
          </Surface>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => {}}
          className="mt-4 flex-row items-center gap-3 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-4"
        >
          <View className="h-10 w-10 items-center justify-center rounded-full border border-primary/40">
            <Plus size={18} color="#FFA052" />
          </View>
          <Text className="font-semibold text-base text-primary-300">Add new address</Text>
        </Pressable>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 border-t border-border bg-surface px-5 pb-8 pt-3">
        <TastiqButton title="Confirm address" onPress={() => router.back()} />
      </View>
    </View>
  );
}
