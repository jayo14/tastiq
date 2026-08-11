import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { CalendarCheck, Sparkles, UsersRound } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';
import { Chip } from '@/components/ui/global';
import { AmbientGlow, DotPattern } from '@/components/brand/atmosphere';
import { FoodImage } from '@/components/food/images';
import { TastiqButton } from '@/components/ui/tastiq';
import { meals } from '@/lib/food-data';

type OnboardingSlide = {
  chips?: string[];
  detail: string;
  icon?: LucideIcon;
  image?: string;
  title: string;
};

// Double-quoted strings so apostrophes never break the parser.
const slides: OnboardingSlide[] = [
  {
    title: "Restaurants picked for your taste.",
    detail: "Tastiq matches you with places that genuinely fit what you love \u2014 not just what\u2019s nearby.",
    image: meals[0].image,
  },
  {
    title: "Tell us what you\u2019re into.",
    detail: "Your flavour preferences shape every recommendation we make.",
    chips: ['Smoky', 'Medium spice', 'Creamy', 'Umami'],
  },
  {
    title: "Ask Tastiq anything.",
    detail: "Craving something specific? Just describe it and we\u2019ll find the right place.",
    icon: Sparkles,
  },
  {
    title: "Reserve a table in seconds.",
    detail: "Spot a great match? Book directly from the restaurant page \u2014 no app-switching.",
    icon: CalendarCheck,
  },
  {
    title: "Perfect for groups too.",
    detail: "Tastiq finds restaurants the whole table will love, then helps everyone book together.",
    icon: UsersRound,
  },
];

export default function Onboarding() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const isFinalSlide = index === slides.length - 1;
  const Icon = slide.icon;

  const advance = () => {
    if (isFinalSlide) {
      router.replace('/signup');
    } else {
      setIndex((v) => v + 1);
    }
  };

  return (
    <View style={styles.root} className="bg-background">
      <StatusBar style="light" />

      {/* Background atmosphere */}
      <AmbientGlow position="top-right" />
      <DotPattern position="top-right" opacity="subtle" />

      <SafeAreaView style={styles.safeArea}>

        {/* ── Top bar ─────────────────────────────────────────── */}
        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Skip onboarding"
            onPress={() => router.replace('/login')}
            style={styles.skipBtn}
          >
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        </View>

        {/* ── Slide content ───────────────────────────────────── */}
        <View style={styles.slideArea}>
          <Animated.View
            key={index}
            entering={FadeInRight.duration(280)}
            exiting={FadeOutLeft.duration(180)}
            style={styles.slideInner}
          >
            {/* Visual */}
            {slide.image ? (
              <FoodImage
                uri={slide.image}
                alt="Restaurant discovery"
                className="mb-10 h-56 w-56 rounded-3xl"
                overlay
              />
            ) : (
              <View style={styles.iconOrb} className="border border-primary/30 bg-primary/10">
                {Icon ? <Icon size={54} color="#FFA052" /> : null}
              </View>
            )}

            {/* Copy */}
            <Text style={styles.title} className="text-foreground">
              {slide.title}
            </Text>
            <Text style={styles.detail} className="text-foreground-secondary">
              {slide.detail}
            </Text>

            {/* Taste chips */}
            {slide.chips ? (
              <View style={styles.chips}>
                {slide.chips.map((chip) => (
                  <Chip key={chip} label={chip} selected />
                ))}
              </View>
            ) : null}
          </Animated.View>
        </View>

        {/* ── Bottom bar ──────────────────────────────────────── */}
        <View style={styles.bottomBar}>
          {/* Pagination dots */}
          <View style={styles.dotsRow}>
            {slides.map((_, position) => (
              <View
                key={position}
                style={[
                  styles.dot,
                  position === index ? styles.dotActive : styles.dotInactive,
                ]}
              />
            ))}
          </View>

          {/* Primary CTA */}
          <TastiqButton
            title={isFinalSlide ? 'Create my account' : 'Continue'}
            onPress={advance}
          />

          {/* Sign-in link on final slide; invisible spacer on earlier slides */}
          {isFinalSlide ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.replace('/login')}
              style={styles.secondaryBtn}
            >
              <Text style={styles.secondaryText} className="text-foreground-secondary">
                I already have an account
              </Text>
            </Pressable>
          ) : (
            <View style={styles.secondaryBtn} />
          )}
        </View>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:     { flex: 1, overflow: 'hidden' },
  safeArea: { flex: 1 },

  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 4,
  },
  skipBtn:  { paddingVertical: 8, paddingHorizontal: 4 },
  skipText: { fontSize: 15, fontFamily: 'Figtree_600SemiBold', color: '#8D827B' },

  slideArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  slideInner: {
    alignItems: 'center',
    width: '100%',
  },

  iconOrb: {
    height: 224,
    width: 224,
    borderRadius: 112,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  title: {
    fontFamily: 'Figtree_700Bold',
    fontSize: 30,
    lineHeight: 38,
    textAlign: 'center',
  },
  detail: {
    marginTop: 16,
    maxWidth: 296,
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 26,
  },
  chips: {
    marginTop: 28,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },

  bottomBar: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  dot:         { height: 8, borderRadius: 999 },
  dotActive:   { width: 24, backgroundColor: '#F36A16' },
  dotInactive: { width: 8,  backgroundColor: '#3A302A' },

  secondaryBtn: {
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  secondaryText: {
    fontSize: 15,
    fontFamily: 'Figtree_600SemiBold',
  },
});
