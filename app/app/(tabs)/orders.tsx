import { router } from 'expo-router';
import { CalendarCheck, CalendarClock, ChevronRight, Clock3 } from 'lucide-react-native';
import { Image } from 'expo-image';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface, TastiqButton, SectionHeader } from '@/components/ui/tastiq';
import { restaurants } from '@/lib/food-data';

const upcomingReservations = [
  { id: 'res-001', restaurantId: 'lagos-kitchen', date: 'Friday, 15 Aug', time: '19:00', party: 2, hoursUntil: 14 },
  { id: 'res-002', restaurantId: 'casa-nostra',   date: 'Sunday, 17 Aug', time: '20:00', party: 4, hoursUntil: 62 },
];

export default function ReservationsTab() {
  const next = upcomingReservations[0];
  const nextRestaurant = restaurants.find((r) => r.id === next.restaurantId) ?? restaurants[0];

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pb-28 pt-16" showsVerticalScrollIndicator={false}>
      <Text className="font-bold text-[30px] leading-[36px] text-foreground">Reservations</Text>

      {/* Next reservation */}
      <Surface className="mt-6 overflow-hidden border-primary-700 bg-surface-3">
        <View className="flex-row items-center gap-2 bg-primary px-5 py-3">
          <CalendarCheck size={16} color="#090908" />
          <Text className="font-bold text-sm text-background">NEXT RESERVATION</Text>
        </View>
        <View className="p-5">
          <View className="flex-row items-center gap-3 mb-3">
            <Image source={{ uri: nextRestaurant.image }} contentFit="cover" className="h-12 w-12 rounded-xl" />
            <View className="flex-1">
              <Text className="font-bold text-xl text-foreground">{nextRestaurant.name}</Text>
              <Text className="mt-0.5 text-sm text-foreground-secondary">{next.date} · {next.time} · {next.party} guests</Text>
            </View>
          </View>
          <View className="flex-row items-center gap-2 mb-4">
            <Clock3 size={15} color="#FFA052" />
            <Text className="font-medium text-sm text-foreground">In {next.hoursUntil} hours</Text>
          </View>
          <TastiqButton label="View details" style={{ height: 44 }} onPress={() => router.push({ pathname: '/reservation/[id]', params: { id: next.id, restaurantId: next.restaurantId } } as never)} />
        </View>
      </Surface>

      {/* All upcoming */}
      <View className="mt-9 mb-4">
        <SectionHeader title="Upcoming" actionLabel="See all" onAction={() => router.push('/reservations' as never)} />
      </View>
      {upcomingReservations.map((res) => {
        const r = restaurants.find((x) => x.id === res.restaurantId) ?? restaurants[0];
        return (
          <Pressable key={res.id} onPress={() => router.push({ pathname: '/reservation/[id]', params: { id: res.id, restaurantId: res.restaurantId } } as never)} className="mb-3 flex-row items-center gap-3 rounded-xl border border-border bg-surface p-4 active:opacity-80">
            <Image source={{ uri: r.image }} contentFit="cover" className="h-12 w-12 rounded-xl" />
            <View className="flex-1">
              <Text className="font-semibold text-base text-foreground">{r.name}</Text>
              <Text className="mt-1 text-sm text-foreground-muted">{res.date} · {res.time} · {res.party} guests</Text>
            </View>
            <ChevronRight size={17} color="#8D827B" />
          </Pressable>
        );
      })}

      <Pressable accessibilityRole="button" onPress={() => router.push('/reservations' as never)} className="mt-2 flex-row items-center justify-center gap-2 py-3">
        <CalendarClock size={16} color="#8D827B" />
        <Text className="font-semibold text-sm text-foreground-muted">View past reservations</Text>
      </Pressable>
    </ScrollView>
  );
}
