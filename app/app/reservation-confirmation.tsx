import { router, useLocalSearchParams } from 'expo-router';
import { CalendarCheck, Clock3, Sparkles, Users } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { TastiqButton } from '@/components/ui/tastiq';
import { AmbientGlow } from '@/components/brand/atmosphere';
import { restaurants } from '@/lib/food-data';

export default function ReservationConfirmationScreen() {
  const { restaurantId, date, time, party } =
    useLocalSearchParams<{ restaurantId?: string; date?: string; time?: string; party?: string }>();

  const restaurant = restaurants.find((r) => r.id === restaurantId) ?? restaurants[0];

  // Format date label from ISO string
  const dateLabel = (() => {
    if (!date) return 'Today';
    const d = new Date(date);
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
  })();

  return (
    <View style={s.root} className="bg-background">
      <AmbientGlow position="top-right" />

      <View style={s.center}>
        {/* Success mark */}
        <View style={s.iconWrap}>
          <View style={s.iconOuter} className="border-2 border-primary/30 bg-primary/10">
            <View style={s.iconInner} className="bg-primary">
              <CalendarCheck size={34} color="#090908" strokeWidth={2.5} />
            </View>
          </View>
          <View style={s.sparkle} className="border border-border bg-surface">
            <Sparkles size={13} color="#FFA052" />
          </View>
        </View>

        <Text style={s.title} className="text-foreground">Table reserved!</Text>
        <Text style={s.subtitle} className="text-foreground-secondary">
          {restaurant.name} is expecting you. Check your details below.
        </Text>

        {/* Booking details */}
        <View style={s.details}>
          <View style={s.detailRow} className="border border-border bg-surface">
            <View style={s.detailIcon} className="bg-primary/15">
              <CalendarCheck size={17} color="#FFA052" />
            </View>
            <View>
              <Text style={s.detailLabel} className="text-foreground">{dateLabel}</Text>
              <Text style={s.detailSub} className="text-foreground-muted">Date</Text>
            </View>
          </View>

          <View style={s.detailRow} className="border border-border bg-surface">
            <View style={s.detailIcon} className="bg-primary/15">
              <Clock3 size={17} color="#FFA052" />
            </View>
            <View>
              <Text style={s.detailLabel} className="text-foreground">{time ?? '19:00'}</Text>
              <Text style={s.detailSub} className="text-foreground-muted">Arrival time</Text>
            </View>
          </View>

          <View style={s.detailRow} className="border border-border bg-surface">
            <View style={s.detailIcon} className="bg-primary/15">
              <Users size={17} color="#FFA052" />
            </View>
            <View>
              <Text style={s.detailLabel} className="text-foreground">
                {party ?? '2'} {Number(party ?? 2) === 1 ? 'guest' : 'guests'}
              </Text>
              <Text style={s.detailSub} className="text-foreground-muted">Party size</Text>
            </View>
          </View>
        </View>

        {/* Actions */}
        <View style={s.actions}>
          <TastiqButton
            title="View reservation"
            onPress={() =>
              router.replace({
                pathname: '/reservation-detail',
                params: { restaurantId, date, time, party },
              } as never)
            }
          />
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace('/(tabs)' as never)}
            style={s.ghostBtn}
          >
            <Text style={s.ghostText} className="text-foreground-secondary">Back to home</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root:   { flex: 1, overflow: 'hidden' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },

  iconWrap:  { position: 'relative', marginBottom: 32 },
  iconOuter: { height: 112, width: 112, borderRadius: 56, alignItems: 'center', justifyContent: 'center' },
  iconInner: { height: 80, width: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center' },
  sparkle:   { position: 'absolute', right: -8, top: -8, height: 32, width: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },

  title:    { fontFamily: 'Figtree_700Bold', fontSize: 30, lineHeight: 38, textAlign: 'center' },
  subtitle: { marginTop: 12, fontSize: 15, lineHeight: 22, textAlign: 'center', maxWidth: 280 },

  details:    { marginTop: 32, width: '100%', gap: 10 },
  detailRow:  { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 14, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 14 },
  detailIcon: { height: 36, width: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  detailLabel:{ fontFamily: 'Figtree_600SemiBold', fontSize: 15 },
  detailSub:  { fontSize: 12, marginTop: 2 },

  actions:  { marginTop: 32, width: '100%', gap: 4 },
  ghostBtn: { height: 56, alignItems: 'center', justifyContent: 'center' },
  ghostText: { fontFamily: 'Figtree_600SemiBold', fontSize: 15 },
});
