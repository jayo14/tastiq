import { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AmbientGlow, DotPattern } from '@/components/brand/atmosphere';

const styles = StyleSheet.create({
  root:   { flex: 1, overflow: 'hidden' },
  fill:   { flex: 1 },
  kavoid: { flex: 1 },
});

/** Full-screen background with ambient decoration. Always opaque — covers any screen underneath. */
export function GradientBackground({ children }: { children: ReactNode }) {
  return (
    <View style={styles.root} className="bg-background">
      <AmbientGlow position="top-right" />
      <DotPattern position="top-right" opacity="subtle" />
      <View style={styles.fill}>{children}</View>
    </View>
  );
}

/**
 * Standard screen shell.
 *
 * scroll=true  → ScrollView (default, for forms / long content)
 * scroll=false → plain View with flex:1, suitable for fixed full-height layouts
 *
 * Pass `className` to add extra layout classes to the inner content container.
 */
export function Screen({
  children,
  scroll = true,
  ambient = true,
  className = '',
}: {
  children: ReactNode;
  scroll?: boolean;
  ambient?: boolean;
  className?: string;
}) {
  const content = scroll ? (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      style={styles.fill}
      contentContainerClassName={`px-5 pb-10 pt-5 ${className}`}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={styles.fill} className={`px-5 ${className}`}>
      {children}
    </View>
  );

  const shell = ambient ? content : (
    <View style={styles.fill} className="bg-background">
      {content}
    </View>
  );

  return (
    <GradientBackground>
      <StatusBar style="light" />
      <SafeAreaView style={styles.fill}>
        <KeyboardAvoidingView
          style={styles.kavoid}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {shell}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </GradientBackground>
  );
}
