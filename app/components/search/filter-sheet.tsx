import { useState } from 'react';
import { Dimensions, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { X } from 'lucide-react-native';
import { TastiqButton } from '@/components/ui/tastiq';
import { Chip } from '@/components/ui/global';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const SORT_OPTIONS = ['Recommended', 'Top rated', 'Fastest', 'Nearest', 'Price: Low–High'];
const CUISINES = ['Nigerian', 'Italian', 'Japanese', 'Mediterranean', 'Thai', 'Mexican', 'Burgers', 'Healthy'];
const PRICE_OPTIONS = ['₦', '₦₦', '₦₦₦'];
const DISTANCE_OPTIONS = ['Under 2 km', 'Under 5 km', 'Anywhere'];
const DIETARY_OPTIONS = ['Vegetarian', 'Vegan', 'Halal', 'Gluten-free', 'Dairy-free'];

interface FilterSheetProps {
  onClose: () => void;
  visible: boolean;
}

export function FilterSheet({ onClose, visible }: FilterSheetProps) {
  const [sort, setSort] = useState('Recommended');
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [price, setPrice] = useState<string[]>([]);
  const [distance, setDistance] = useState('Anywhere');
  const [dietary, setDietary] = useState<string[]>([]);
  const [openNow, setOpenNow] = useState(false);

  const toggle = (value: string, list: string[], setList: (v: string[]) => void) =>
    setList(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);

  const handleReset = () => {
    setSort('Recommended');
    setSelectedCuisines([]);
    setPrice([]);
    setDistance('Anywhere');
    setDietary([]);
    setOpenNow(false);
  };

  const activeCount =
    (sort !== 'Recommended' ? 1 : 0) +
    selectedCuisines.length +
    price.length +
    (distance !== 'Anywhere' ? 1 : 0) +
    dietary.length +
    (openNow ? 1 : 0);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
      statusBarTranslucent
    >
      {/* Backdrop */}
      <Pressable
        accessibilityLabel="Close filters"
        onPress={onClose}
        className="flex-1 bg-black/60"
      />

      {/* Sheet */}
      <View
        className="absolute bottom-0 left-0 right-0 rounded-t-3xl border-t border-border bg-surface"
        style={{ maxHeight: SCREEN_HEIGHT * 0.87 }}
      >
        {/* Handle */}
        <View className="items-center pt-3 pb-1">
          <View className="h-1 w-10 rounded-full bg-border" />
        </View>

        {/* Sheet header */}
        <View className="flex-row items-center justify-between px-5 py-3">
          <View className="flex-row items-center gap-2">
            <Text className="font-bold text-xl text-foreground">Filter & sort</Text>
            {activeCount > 0 ? (
              <View className="h-5 w-5 items-center justify-center rounded-full bg-primary">
                <Text className="font-bold text-xs text-background">{activeCount}</Text>
              </View>
            ) : null}
          </View>
          <Pressable
            accessibilityLabel="Close"
            onPress={onClose}
            className="h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-3"
          >
            <X size={17} color="#F8F4F1" />
          </Pressable>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerClassName="px-5 pb-6"
        >
          {/* Sort by */}
          <Text className="mt-2 mb-3 font-bold text-base text-foreground">Sort by</Text>
          <View className="flex-row flex-wrap gap-2">
            {SORT_OPTIONS.map((option) => (
              <Chip
                key={option}
                label={option}
                selected={sort === option}
                onPress={() => setSort(option)}
              />
            ))}
          </View>

          {/* Cuisine */}
          <Text className="mt-6 mb-3 font-bold text-base text-foreground">Cuisine</Text>
          <View className="flex-row flex-wrap gap-2">
            {CUISINES.map((c) => (
              <Chip
                key={c}
                label={c}
                selected={selectedCuisines.includes(c)}
                onPress={() => toggle(c, selectedCuisines, setSelectedCuisines)}
              />
            ))}
          </View>

          {/* Price range */}
          <Text className="mt-6 mb-3 font-bold text-base text-foreground">Price range</Text>
          <View className="flex-row gap-2">
            {PRICE_OPTIONS.map((p) => (
              <Chip
                key={p}
                label={p}
                selected={price.includes(p)}
                onPress={() => toggle(p, price, setPrice)}
              />
            ))}
          </View>

          {/* Distance */}
          <Text className="mt-6 mb-3 font-bold text-base text-foreground">Distance</Text>
          <View className="flex-row gap-2">
            {DISTANCE_OPTIONS.map((d) => (
              <Chip
                key={d}
                label={d}
                selected={distance === d}
                onPress={() => setDistance(d)}
              />
            ))}
          </View>

          {/* Dietary */}
          <Text className="mt-6 mb-3 font-bold text-base text-foreground">Dietary</Text>
          <View className="flex-row flex-wrap gap-2">
            {DIETARY_OPTIONS.map((d) => (
              <Chip
                key={d}
                label={d}
                selected={dietary.includes(d)}
                onPress={() => toggle(d, dietary, setDietary)}
              />
            ))}
          </View>

          {/* Open now toggle */}
          <Pressable
            accessibilityRole="switch"
            accessibilityState={{ checked: openNow }}
            onPress={() => setOpenNow((v) => !v)}
            className="mt-6 flex-row items-center justify-between py-2"
          >
            <View>
              <Text className="font-semibold text-base text-foreground">Open now</Text>
              <Text className="mt-0.5 text-sm text-foreground-muted">Only show places accepting orders</Text>
            </View>
            <View
              className={`h-7 w-12 rounded-full p-0.5 ${openNow ? 'bg-primary' : 'bg-surface-3 border border-border'}`}
            >
              <View
                className={`h-6 w-6 rounded-full bg-white transition-all ${openNow ? 'ml-auto' : ''}`}
              />
            </View>
          </Pressable>
        </ScrollView>

        {/* Action buttons */}
        <View className="flex-row items-center gap-3 border-t border-border px-5 py-4">
          <Pressable
            accessibilityRole="button"
            onPress={handleReset}
            className="h-14 flex-row items-center justify-center px-5"
          >
            <Text className="font-semibold text-[15px] text-foreground-secondary">Reset</Text>
          </Pressable>
          <TastiqButton
            title="Show results"
            className="flex-1"
            onPress={onClose}
          />
        </View>
      </View>
    </Modal>
  );
}
