import { router } from 'expo-router';
import { ArrowLeft, CalendarCheck, CalendarClock, ChevronRight } from 'lucide-react-native';
import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SectionHeader } from '@/components/ui/tastiq';
import { restaurants } from '@/lib/food-data';

const upcoming = [
  {
    id: 'res-001',
    restaurantId: 'lagos-kitchen',
    date: 'Friday, 15 Aug',
    time: '19:00',
    party: 2,
    status: 'Confirmed',
  },
  {
    id: 'res-002',
    restaurantId: 'casa-nostra',
    date: 'Sunday, 17 Aug',
    time: '20:00',
    party: 4,
    status: 'Confirmed',
  },
];

const past = [
  {
    id: 'res-p01',
    restaurantId: 'kori',
    date: 'Sat, 9 Aug',
    time: '20:30',
    party: 2,
    status: 'Completed',
  },
  {
    id: 'res-p02',
    restaurantId: 'casa-nostra',
    date: 'Wed, 5 Aug',
    time: '19:00',
    party: 3,
    status: 'Completed',
  },
];

function ReservationRow({
  item,
  isLast,
}: {
  item: typeof upcoming[0];
  isLast: boolean;
}) {
  const restaurant = restaurants.find((r) => r.id === item.restaurantId) ?? restaurants[0];
  const isUpcoming = item.status === 'Confirmed';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() =>
        router.push({
          pathname: '/reservation/[id]',
          params: { id: item.id, restaurantId: item.restaurantId },
        } as never)
      }
      style={[s.row, !isLast && s.rowBorder]}
      className={!isLast ? 'border-b border-border' : ''}
    >
      <Image source={{ uri: restaurant.image }} contentFit="cover" style={s.thumb} />
      <View style={s.rowContent}>
        <View style={s.rowTop}>
          <Text style={s.restaurantName} className="text-foreground">{restaurant.name}</Text>
          <ChevronRight size={16} color="#8D827B" />
        </View>
        <Text style={s.rowMeta} className="text-foreground-muted">
          {item.date} \u00b7 {item.time} \u00b7 {item.party} guests
        </Text>
        <View style={s.statusPill} className={isUpcoming ? 'bg-primary/15' : 'bg-surface-3'}>
          <Text style={s.statusText} className={isUpcoming ? 'text-primary-300' : 'text-foreground-muted'}>
            {item.status}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

export default function ReservationsScreen() {
  return (
    <ScrollView
      style={s.fill}
      contentContainerStyle={s.content}
      showsVerticalScrollIndicator={false}
      className="bg-background"
    >
      {/* Header */}
      <View style={s.header}>
        <Pressable
          accessibilityLabel="Back"
          onPress={() => router.back()}
          style={s.backBtn}
          className="border border-border bg-surface"
        >
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <View>
          <Text style={s.title} className="text-foreground">Reservations</Text>
          <Text style={s.subtitle} className="text-foreground-muted">
            {upcoming.length} upcoming
          </Text>
        </View>
      </View>

      {/* Upcoming */}
      <View style={s.section}>
        <SectionHeader title="Upcoming" />
        <View style={s.card} className="border border-border bg-surface rounded-2xl overflow-hidden">
          {upcoming.map((item, index) => (
            <ReservationRow key={item.id} item={item} isLast={index === upcoming.length - 1} />
          ))}
        </View>
      </View>

      {/* Past */}
      <View style={s.section}>
        <SectionHeader title="Past reservations" />
        <View style={s.card} className="border border-border bg-surface rounded-2xl overflow-hidden">
          {past.map((item, index) => (
            <ReservationRow key={item.id} item={item} isLast={index === past.length - 1} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  fill:    { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 64, paddingBottom: 48 },

  header:  { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 32 },
  backBtn: { height: 44, width: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22, borderWidth: 1 },
  title:   { fontFamily: 'Figtree_700Bold', fontSize: 28, lineHeight: 34 },
  subtitle:{ fontSize: 13, marginTop: 2 },

  section: { marginBottom: 32 },
  card:    { borderWidth: 1, borderRadius: 16, overflow: 'hidden' },

  row:        { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
  rowBorder:  {},
  thumb:      { height: 56, width: 56, borderRadius: 12 },
  rowContent: { flex: 1 },
  rowTop:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  restaurantName: { fontFamily: 'Figtree_600SemiBold', fontSize: 15 },
  rowMeta:    { fontSize: 13, marginTop: 2, marginBottom: 6 },
  statusPill: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 },
  statusText: { fontSize: 11, fontFamily: 'Figtree_600SemiBold' },
});
