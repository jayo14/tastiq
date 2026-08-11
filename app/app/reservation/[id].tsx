import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, CalendarCheck, Clock3, MapPin, RotateCcw, Users } from 'lucide-react-native';
import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { TastiqButton, SectionHeader, Surface } from '@/components/ui/tastiq';
import { FoodCard } from '@/components/food-card';
import { meals, restaurants } from '@/lib/food-data';

export default function ReservationDetailFullScreen() {
  const { id, restaurantId } = useLocalSearchParams<{ id: string; restaurantId?: string }>();
  const restaurant = restaurants.find((r) => r.id === restaurantId) ?? restaurants[0];

  const booking = {
    date: 'Friday, 15 Aug 2026',
    time: '19:00',
    party: 2,
    ref: (id ?? 'res-001').toUpperCase(),
    status: 'Confirmed',
  };

  const menuMeals = meals.slice(0, 3);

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
        <View style={s.flex1}>
          <Text style={s.title} className="text-foreground">Ref #{booking.ref}</Text>
          <Text style={s.subtitle} className="text-foreground-muted">
            {booking.date} \u00b7 {restaurant.name}
          </Text>
        </View>
      </View>

      {/* Hero */}
      <Image source={{ uri: restaurant.image }} contentFit="cover" style={s.hero} />

      {/* Status */}
      <View style={s.statusRow} className="border border-primary-700 bg-primary/10">
        <View style={s.statusIcon} className="bg-primary">
          <CalendarCheck size={18} color="#090908" />
        </View>
        <View style={s.flex1}>
          <Text style={s.statusLabel} className="text-foreground">{booking.status}</Text>
          <Text style={s.statusSub} className="text-foreground-muted">Your table is confirmed</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/review' as never)}
          style={s.rateBtn}
          className="bg-primary"
        >
          <Text style={s.rateBtnText} className="text-background">Rate visit</Text>
        </Pressable>
      </View>

      {/* Details */}
      <View style={s.section}>
        <SectionHeader title="Booking details" />
        <Surface style={s.noPad}>
          {[
            { icon: CalendarCheck, label: 'Date',    value: booking.date },
            { icon: Clock3,        label: 'Time',    value: booking.time },
            { icon: Users,         label: 'Guests',  value: `${booking.party} guests` },
            { icon: MapPin,        label: 'Address', value: '14 Adeola Odeku St, Victoria Island' },
          ].map(({ icon: Icon, label, value }, i, arr) => (
            <View
              key={label}
              style={s.detailRow}
              className={i < arr.length - 1 ? 'border-b border-border' : ''}
            >
              <View style={s.detailIcon} className="bg-primary/15">
                <Icon size={15} color="#FFA052" />
              </View>
              <View style={s.flex1}>
                <Text style={s.detailSub} className="text-foreground-muted">{label}</Text>
                <Text style={s.detailVal} className="text-foreground">{value}</Text>
              </View>
            </View>
          ))}
        </Surface>
      </View>

      {/* Menu preview */}
      <View style={s.section}>
        <SectionHeader title="Menu highlights" actionLabel="Full menu" onAction={() => {}} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.menuScroll}>
          {menuMeals.map((meal) => (
            <View key={meal.id} style={s.cardWrap}>
              <FoodCard meal={meal} onPress={() => router.push(`/meal/${meal.id}`)} />
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Actions */}
      <View style={s.actions}>
        <TastiqButton
          title="Reserve again"
          onPress={() =>
            router.push({ pathname: '/reservation', params: { restaurantId: restaurant.id } } as never)
          }
        />
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push(`/restaurant/${restaurant.id}`)}
          style={s.ghostBtn}
        >
          <RotateCcw size={15} color="#8D827B" />
          <Text style={s.ghostText} className="text-foreground-secondary">View restaurant</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  fill:    { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 64, paddingBottom: 48 },
  flex1:   { flex: 1 },

  header:   { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 20 },
  backBtn:  { height: 44, width: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22, borderWidth: 1 },
  title:    { fontFamily: 'Figtree_700Bold', fontSize: 24, lineHeight: 30 },
  subtitle: { fontSize: 13, marginTop: 2 },

  hero: { height: 180, borderRadius: 16, marginBottom: 20, width: '100%' },

  statusRow:   { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 14, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 12, marginBottom: 28 },
  statusIcon:  { height: 36, width: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  statusLabel: { fontFamily: 'Figtree_600SemiBold', fontSize: 14 },
  statusSub:   { fontSize: 12, marginTop: 1 },
  rateBtn:     { borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  rateBtnText: { fontFamily: 'Figtree_600SemiBold', fontSize: 12 },

  section:   { marginBottom: 28 },
  noPad:     { padding: 0, overflow: 'hidden' },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14 },
  detailIcon:{ height: 32, width: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  detailSub: { fontSize: 11 },
  detailVal: { fontFamily: 'Figtree_600SemiBold', fontSize: 14, marginTop: 2 },

  menuScroll: { marginHorizontal: -20, paddingHorizontal: 20 },
  cardWrap:   { marginRight: 12 },

  actions:  { gap: 4 },
  ghostBtn: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  ghostText:{ fontFamily: 'Figtree_600SemiBold', fontSize: 15 },
});
