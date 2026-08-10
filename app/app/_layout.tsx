import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import {
  Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold,
  Figtree_700Bold, Figtree_800ExtraBold, useFonts,
} from '@expo-google-fonts/figtree';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { HeroUINativeProvider } from 'heroui-native/provider';
import 'react-native-reanimated';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Uniwind } from 'uniwind';

import '../global.css';

SplashScreen.preventAutoHideAsync();

export const unstable_settings = { anchor: '(tabs)' };

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold,
    Figtree_700Bold, Figtree_800ExtraBold,
  });

  useEffect(() => {
    Uniwind.setTheme('dark');
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView className="flex-1 bg-background">
      <SafeAreaProvider>
        <HeroUINativeProvider config={{ textProps: { maxFontSizeMultiplier: 1.5 }, textInputProps: { maxFontSizeMultiplier: 1.5 } }}>
          <ThemeProvider value={DarkTheme}>
            <Stack
              initialRouteName="splash"
              screenOptions={{ headerShown: false, animation: 'fade_from_bottom', animationDuration: 320 }}
            >
              {/* ── Auth & onboarding ───────────────────────────────────── */}
              <Stack.Screen name="splash" />
              <Stack.Screen name="onboarding" />
              <Stack.Screen name="login" />
              <Stack.Screen name="signup" />
              <Stack.Screen name="forgot-password" />
              <Stack.Screen name="verify-code" />
              <Stack.Screen name="reset-password" />
              <Stack.Screen name="auth-success" options={{ animation: 'fade', animationDuration: 280 }} />
              <Stack.Screen name="taste-setup" />

              {/* ── Main tabs ───────────────────────────────────────────── */}
              <Stack.Screen name="(tabs)" options={{ animation: 'fade', animationDuration: 300 }} />

              {/* ── Discovery ecosystem ─────────────────────────────────── */}
              <Stack.Screen name="search" options={{ animation: 'fade', animationDuration: 200 }} />
              <Stack.Screen name="search-results" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />
              <Stack.Screen name="meal/[id]" options={{ animation: 'fade_from_bottom', animationDuration: 320 }} />
              <Stack.Screen name="restaurant/[id]" options={{ animation: 'fade_from_bottom', animationDuration: 320 }} />
              <Stack.Screen name="recipes" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />
              <Stack.Screen name="recipe/[id]" options={{ animation: 'fade_from_bottom', animationDuration: 320 }} />
              <Stack.Screen name="favorites" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />

              {/* ── Taste profile ───────────────────────────────────────── */}
              <Stack.Screen name="taste-profile" options={{ animation: 'fade_from_bottom', animationDuration: 320 }} />
              <Stack.Screen name="edit-taste-profile" options={{ animation: 'fade_from_bottom', animationDuration: 320 }} />

              {/* ── Group dining ─────────────────────────────────────────── */}
              <Stack.Screen name="group" options={{ animation: 'fade_from_bottom', animationDuration: 300 }} />
              <Stack.Screen name="group-create" options={{ animation: 'fade_from_bottom', animationDuration: 300 }} />
              <Stack.Screen name="group-invite" options={{ animation: 'fade_from_bottom', animationDuration: 300 }} />
              <Stack.Screen name="group-members" options={{ animation: 'fade_from_bottom', animationDuration: 300 }} />
              <Stack.Screen name="group-compatibility" options={{ animation: 'fade_from_bottom', animationDuration: 300 }} />
              <Stack.Screen name="group-recommendations" options={{ animation: 'fade_from_bottom', animationDuration: 300 }} />

              {/* ── Checkout & orders ────────────────────────────────────── */}
              <Stack.Screen name="checkout" />
              <Stack.Screen name="address" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />
              <Stack.Screen name="payment" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />
              <Stack.Screen name="order-confirmation" options={{ animation: 'fade', animationDuration: 300 }} />
              <Stack.Screen name="order-tracking" options={{ animation: 'fade_from_bottom', animationDuration: 300 }} />
              <Stack.Screen name="order-history" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />
              <Stack.Screen name="order/[id]" options={{ animation: 'fade_from_bottom', animationDuration: 300 }} />
              <Stack.Screen name="review" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />

              {/* ── Notifications ────────────────────────────────────────── */}
              <Stack.Screen name="notifications" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />

              {/* ── Settings & sub-screens ──────────────────────────────── */}
              <Stack.Screen name="settings" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />
              <Stack.Screen name="account" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />
              <Stack.Screen name="privacy" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />
              <Stack.Screen name="security" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />
              <Stack.Screen name="payment-methods" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />
              <Stack.Screen name="saved-addresses" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />
              <Stack.Screen name="appearance" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />
              <Stack.Screen name="help" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />
              <Stack.Screen name="about" options={{ animation: 'fade_from_bottom', animationDuration: 280 }} />

              {/* ── Misc ────────────────────────────────────────────────── */}
              <Stack.Screen name="voice" />
              <Stack.Screen name="location" />
              <Stack.Screen name="feedback" />
              <Stack.Screen name="design-system" />
              <Stack.Screen name="modal" options={{ presentation: 'transparentModal', animation: 'fade', animationDuration: 180 }} />
            </Stack>
            <StatusBar style="light" />
          </ThemeProvider>
        </HeroUINativeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
