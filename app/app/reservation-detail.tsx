import { router, useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft, CalendarCheck, CalendarX2, Clock3,
  MapPin, Phone, Sparkles, Users,
} from 'lucide-react-native';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { TastiqButton, SectionHeader, Surface } from '@/components/ui/tastiq';
import { FoodCard } from '@/components/food-card';
import { meals, restaurants } from '@/lib/food-data';

export default function ReservationDetailScreen() {
  const { restaurantId, date, time, party } =
    useLocalSearchParams<{ restaurantId?: string; date?: string; time?: string; party?: string }>();

  const restaurant = restaurants.find((r) => r.id === restaurantId) ?? restaurants[0];
  const [cancelled, setCancelled] = useState(false);

  const dateLabel = (() => {
    if (!date) return 'Today';
    const d = new Date(date);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
  })();

  const handleCancel = () => {
    Alert.alert(
      'Cancel reservation?',
      `This will cancel your table at ${restaurant.name} for ${dateLabel} at ${time}.`,
      [
        { text: 'Keep it', style: 'cancel' },
        {
          text: 'Yes, cancel',
          style: 'destructive',
          onPress: () => { setCancelled(true); router.replace('/reservations' as never); },
        },
      ],
    );
  };

  const suggestedMeals = meals.slice(0, 3);

  return (
    <View style={s.root} className="bg-background">
      <ScrollView
        style={s.fill}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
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
          <View style={s.headerText}>
            <Text style={s.title} className="text-foreground">Reservation</Text>
            <Text style={s.subtitle} className="text-foreground-muted">{restaurant.name}</Text>
          </View>
        </View>

        {/* Status banner */}
        <View style={s.statusBanner} className="border border-primary-700 bg-primary/10">
          <View style={s.statusIcon} className="bg-primary">
            <CalendarCheck size={20} color="#090908" />
          </View>
          <View style={s.statusText}>
            <Text style={s.statusLabel} className="text-foreground">Confirmed</Text>
            <Text style={s.statusSub} className="text-foreground-muted">
              {dateLabel} \u00b7 {time} \u00b7 {party ?? '2'} guests
            </Text>
          </View>
        </View>

        {/* Booking details */}
        <View style={s.section}>
          <SectionHeader title="Details" />
          <Surface style={s.detailsCard}>
            {[
              { icon: CalendarCheck, label: 'Date', value: dateLabel },
              { icon: Clock3,        label: 'Time', value: time ?? '19:00' },
              { icon: Users,         label: 'Guests', value: `${party ?? 2} ${Number(party ?? 2) === 1 ? 'guest' : 'guests'}` },
              { icon: MapPin,        label: 'Address', value: '14 Adeola Odeku St, VI' },
            ].map(({ icon: Icon, label, value }, index, arr) => (
              <View
                key={label}
                style={[s.detailRow, index < arr.length - 1 && s.detailBorder]}
                className={index < arr.length - 1 ? 'border-b border-border' : ''}
              >
                <View style={s.detailIcon} className="bg-primary/15">
                  <Icon size={16} color="#FFA052" />
                </View>
                <View style={s.flex1}>
                  <Text style={s.detailSub} className="text-foreground-muted">{label}</Text>
                  <Text style={s.detailValue} className="text-foreground">{value}</Text>
                </View>
              </View>
            ))}
          </Surface>
        </View>

        {/* What's on the menu */}
        <View style={s.section}>
          <SectionHeader title="Menu highlights" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.menuScroll}>
            {suggestedMeals.map((meal) => (
              <View key={meal.id} style={s.cardWrap}>
                <FoodCard meal={meal} onPress={() => router.push(`/meal/${meal.id}`)} />
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Contact */}
        <View style={s.section}>
          <SectionHeader title="Restaurant" />
          <Surface>
            <View style={s.contactRow}>
              <View style={s.detailIcon} className="bg-surface-3">
                <Phone size={16} color="#FFA052" />
              </View>
              <View style={s.flex1}>
                <Text style={s.detailSub} className="text-foreground-muted">Phone</Text>
                <Text style={s.detailValue} className="text-foreground">+234 802 345 6789</Text>
              </View>
            </View>
          </Surface>
        </View>

        {/* AI tip */}
        <View style={s.section} className="rounded-2xl border border-primary-700 bg-surface-3">
          <View style={s.tipInner}>
            <View style={s.tipRow}>
              <Sparkles size={14} color="#FFA052" />
              <Text style={s.tipLabel} className="text-primary-300">TASTIQ TIP</Text>
            </View>
            <Text style={s.tipText} className="text-foreground-secondary">
              Lagos Kitchen is busiest on Fridays. Arrive 5 minutes early for your table.
              Try the smoky party jollof \u2014 it\u2019s a 98% match for your taste profile.
            </Text>
          </View>
        </View>

        {/* Actions */}
        <View style={s.actions}>
          <TastiqButton
            title="Write a review"
            variant="secondary"
            onPress={() => router.push('/review' as never)}
          />
          <Pressable
            accessibilityRole="button"
            onPress={handleCancel}
            style={s.cancelBtn}
          >
            <CalendarX2 size={16} color="#D84E0B" />
            <Text style={s.cancelText} className="text-primary-600">Cancel reservation</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root:    { flex: 1, overflow: 'hidden' },
  fill:    { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 48 },
  flex1:   { flex: 1 },

  header:     { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 28 },
  backBtn:    { height: 44, width: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22, borderWidth: 1 },
  headerText: { flex: 1 },
  title:      { fontFamily: 'Figtree_700Bold', fontSize: 28, lineHeight: 34 },
  subtitle:   { marginTop: 2, fontSize: 14 },

  statusBanner: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 16, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 14, marginBottom: 28 },
  statusIcon:   { height: 40, width: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  statusText:   { flex: 1 },
  statusLabel:  { fontFamily: 'Figtree_600SemiBold', fontSize: 15 },
  statusSub:    { fontSize: 13, marginTop: 2 },

  section:     { marginBottom: 28 },
  detailsCard: { padding: 0, overflow: 'hidden' },
  detailRow:   { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14 },
  detailBorder:{},
  detailIcon:  { height: 34, width: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  detailSub:   { fontSize: 12 },
  detailValue: { fontFamily: 'Figtree_600SemiBold', fontSize: 14, marginTop: 2 },

  menuScroll: { marginHorizontal: -20, paddingHorizontal: 20 },
  cardWrap:   { marginRight: 12 },

  contactRow:  { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },

  tipInner: { padding: 20 },
  tipRow:   { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  tipLabel: { fontFamily: 'Figtree_600SemiBold', fontSize: 12 },
  tipText:  { fontSize: 14, lineHeight: 21 },

  actions:    { gap: 8 },
  cancelBtn:  { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  cancelText: { fontFamily: 'Figtree_600SemiBold', fontSize: 15 },
});
