import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold, Figtree_700Bold, Figtree_800ExtraBold, useFonts } from '@expo-google-fonts/figtree';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Uniwind } from 'uniwind';

import '../global.css';

SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold, Figtree_700Bold, Figtree_800ExtraBold });

  useEffect(() => {
    Uniwind.setTheme('dark');
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView className="flex-1 bg-background">
      <SafeAreaProvider>
        <ThemeProvider value={DarkTheme}>
          <Stack initialRouteName="splash" screenOptions={{ headerShown: false, animation: 'fade_from_bottom', animationDuration: 320 }}>
            <Stack.Screen name="splash" />
            <Stack.Screen name="onboarding" />
            <Stack.Screen name="login" />
            <Stack.Screen name="signup" />
            <Stack.Screen name="forgot-password" />
            <Stack.Screen name="verify-code" />
            <Stack.Screen name="reset-password" />
            <Stack.Screen name="voice" />
            <Stack.Screen name="search" />
            <Stack.Screen name="taste-setup" />
            <Stack.Screen name="favorites" />
            <Stack.Screen name="recipes" />
            <Stack.Screen name="recipe/[id]" />
            <Stack.Screen name="group" />
            <Stack.Screen name="group-invite" />
            <Stack.Screen name="(tabs)" options={{ animation: 'fade', animationDuration: 300 }} />
            <Stack.Screen name="restaurant/[id]" options={{ animation: 'fade_from_bottom', animationDuration: 320 }} />
            <Stack.Screen name="meal/[id]" options={{ animation: 'fade_from_bottom', animationDuration: 320 }} />
            <Stack.Screen name="checkout" />
            <Stack.Screen name="feedback" />
            <Stack.Screen name="notifications" />
            <Stack.Screen name="settings" />
            <Stack.Screen name="location" />
            <Stack.Screen name="modal" options={{ presentation: 'transparentModal', animation: 'fade', animationDuration: 180 }} />
          </Stack>
          <StatusBar style="light" />
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
