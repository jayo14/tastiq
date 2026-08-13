import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Pressable, ScrollView, StyleSheet, Text,
  TextInput, View,
} from 'react-native';
import { ArrowLeft, CalendarCheck, Clock3, Users } from 'lucide-react-native';
import { TastiqButton, SectionHeader, Surface } from '@/components/ui/tastiq';
import { restaurants } from '@/lib/food-data';
import { createReservation, getRestaurant } from '@/services/tastiq-service';

const PARTY_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8];

// Generate next-7-days date labels
function getDateOptions(): { label: string; sublabel: string; value: string }[] {
  const now = new Date();
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    return {
      label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : days[d.getDay()],
      sublabel: `${d.getDate()} ${months[d.getMonth()]}`,
      value: d.toISOString().split('T')[0],
    };
  });
}

export default function ReservationScreen() {
  const { restaurantId } = useLocalSearchParams<{ restaurantId?: string }>();
  const restaurant = restaurants.find((r) => r.id === restaurantId) ?? restaurants[0];

  const dateOptions = getDateOptions();
  const [selectedDate, setSelectedDate] = useState(dateOptions[0].value);
  const [selectedTime, setSelectedTime] = useState(restaurant.timeSlots[4] ?? restaurant.timeSlots[0]);
  const [partySize,    setPartySize]    = useState(2);
  const [requests,     setRequests]     = useState('');
  const [isLoading,    setIsLoading]    = useState(false);

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      const reservation = await createReservation({
        restaurant_id: restaurantId ?? restaurant.id,
        date: selectedDate,
        time: selectedTime,
        party_size: partySize,
        special_requests: requests,
      });
      router.replace({
        pathname: '/reservation-confirmation',
        params: {
          restaurantId: restaurant.id,
          date: selectedDate,
          time: selectedTime,
          party: String(partySize),
          confirmationCode: (reservation as any).confirmation_code ?? '',
        },
      } as never);
    } catch (err: any) {
      Alert.alert('Reservation failed', err.message ?? 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={s.root} className="bg-background">
      <ScrollView
        style={s.fill}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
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
            <Text style={s.title} className="text-foreground">Reserve a table</Text>
            <Text style={s.subtitle} className="text-foreground-muted">{restaurant.name}</Text>
          </View>
        </View>

        {/* Date */}
        <View style={s.section}>
          <SectionHeader title="Date" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.chipScroll}>
            {dateOptions.map((d) => {
              const active = d.value === selectedDate;
              return (
                <Pressable
                  key={d.value}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: active }}
                  onPress={() => setSelectedDate(d.value)}
                  style={s.dateChip}
                  className={active ? 'border-primary bg-primary' : 'border-border bg-surface-3'}
                >
                  <Text style={s.dateChipLabel} className={active ? 'text-background' : 'text-foreground'}>
                    {d.label}
                  </Text>
                  <Text style={s.dateChipSub} className={active ? 'text-background' : 'text-foreground-muted'}>
                    {d.sublabel}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Time */}
        <View style={s.section}>
          <SectionHeader title="Time" />
          <View style={s.chipGrid}>
            {restaurant.timeSlots.map((slot) => {
              const active = slot === selectedTime;
              return (
                <Pressable
                  key={slot}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: active }}
                  onPress={() => setSelectedTime(slot)}
                  style={s.timeChip}
                  className={active ? 'border-primary bg-primary' : 'border-border bg-surface-3'}
                >
                  <Text style={s.timeChipLabel} className={active ? 'text-background' : 'text-foreground'}>
                    {slot}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Party size */}
        <View style={s.section}>
          <SectionHeader title="Party size" />
          <View style={s.chipGrid}>
            {PARTY_OPTIONS.filter((n) => n <= restaurant.capacity).map((n) => {
              const active = n === partySize;
              return (
                <Pressable
                  key={n}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: active }}
                  onPress={() => setPartySize(n)}
                  style={s.partySizeChip}
                  className={active ? 'border-primary bg-primary' : 'border-border bg-surface-3'}
                >
                  <Users size={14} color={active ? '#090908' : '#8D827B'} />
                  <Text style={s.timeChipLabel} className={active ? 'text-background' : 'text-foreground'}>
                    {n}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Special requests */}
        <View style={s.section}>
          <SectionHeader title="Special requests" />
          <TextInput
            value={requests}
            onChangeText={setRequests}
            placeholder="Allergies, high chair, window seat\u2026"
            placeholderTextColor="#5E5752"
            multiline
            numberOfLines={3}
            textAlignVertical="top"
            style={s.requestsInput}
            className="border-border bg-surface text-foreground"
          />
        </View>

        {/* Summary card */}
        <Surface style={s.summary}>
          <View style={s.summaryRow}>
            <CalendarCheck size={16} color="#FFA052" />
            <Text style={s.summaryText} className="text-foreground-secondary">
              {dateOptions.find((d) => d.value === selectedDate)?.label},{' '}
              {dateOptions.find((d) => d.value === selectedDate)?.sublabel}
            </Text>
          </View>
          <View style={s.summaryRow}>
            <Clock3 size={16} color="#FFA052" />
            <Text style={s.summaryText} className="text-foreground-secondary">{selectedTime}</Text>
          </View>
          <View style={s.summaryRow}>
            <Users size={16} color="#FFA052" />
            <Text style={s.summaryText} className="text-foreground-secondary">
              {partySize} {partySize === 1 ? 'guest' : 'guests'}
            </Text>
          </View>
        </Surface>

        <TastiqButton
          title="Confirm reservation"
          style={s.cta}
          loading={isLoading}
          onPress={handleConfirm}
        />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root:    { flex: 1, overflow: 'hidden' },
  fill:    { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 48 },

  header:     { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 32 },
  backBtn:    { height: 44, width: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22, borderWidth: 1 },
  headerText: { flex: 1 },
  title:      { fontFamily: 'Figtree_700Bold', fontSize: 28, lineHeight: 34 },
  subtitle:   { marginTop: 2, fontSize: 14 },

  section:    { marginBottom: 28 },
  chipScroll: { marginHorizontal: -20, paddingHorizontal: 20 },

  dateChip:      { marginRight: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1, alignItems: 'center', minWidth: 72 },
  dateChipLabel: { fontFamily: 'Figtree_600SemiBold', fontSize: 14 },
  dateChipSub:   { fontSize: 11, marginTop: 2 },

  chipGrid:    { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  timeChip:    { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1, minWidth: 72, alignItems: 'center' },
  timeChipLabel: { fontFamily: 'Figtree_600SemiBold', fontSize: 14 },
  partySizeChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1 },

  requestsInput: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    minHeight: 90,
  },

  summary: {
    padding: 20,
    gap: 12,
    marginBottom: 24,
  },
  summaryRow:  { flexDirection: 'row', alignItems: 'center', gap: 10 },
  summaryText: { fontSize: 15 },

  cta: { marginTop: 0 },
});
