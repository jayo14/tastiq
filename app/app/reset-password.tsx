import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AmbientGlow, DotPattern } from '@/components/brand/atmosphere';
import { TastiqButton } from '@/components/ui/tastiq';
import { TastiqInput } from '@/components/ui/tastiq-input';
import { useMockSubmit } from '@/hooks/use-mock-submit';
import { validatePassword } from '@/lib/auth-validation';

export default function ResetPassword() {
  const [password,     setPassword]     = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [submitted,    setSubmitted]    = useState(false);
  const { isLoading, submit } = useMockSubmit();

  const passwordError     = submitted ? validatePassword(password) : undefined;
  const confirmationError =
    submitted && password !== confirmation ? 'Passwords do not match.' : undefined;

  const reset = () => {
    setSubmitted(true);
    if (validatePassword(password) || password !== confirmation) return;
    submit(() =>
      router.replace({ pathname: '/auth-success', params: { next: 'login' } } as never),
    );
  };

  return (
    <View style={styles.root} className="bg-background">
      <StatusBar style="light" />
      <AmbientGlow position="top-right" />
      <DotPattern position="top-right" opacity="subtle" />

      <SafeAreaView style={styles.fill}>
        <KeyboardAvoidingView
          style={styles.fill}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            style={styles.fill}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title} className="text-foreground">
                Create a new password.
              </Text>
              <Text style={styles.subtitle} className="text-foreground-secondary">
                Choose something strong so your taste profile stays yours.
              </Text>
            </View>

            {/* Form */}
            <View style={styles.form}>
              <TastiqInput
                autoComplete="new-password"
                onChangeText={setPassword}
                placeholder="New password"
                secureTextEntry
                showToggle
                value={password}
                invalid={Boolean(passwordError)}
                errorMessage={passwordError}
              />
              <TastiqInput
                autoComplete="new-password"
                onChangeText={setConfirmation}
                placeholder="Confirm password"
                secureTextEntry
                showToggle
                value={confirmation}
                invalid={Boolean(confirmationError)}
                errorMessage={confirmationError}
              />
              <TastiqButton
                title="Save new password"
                loading={isLoading}
                onPress={reset}
              />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:  { flex: 1, overflow: 'hidden' },
  fill:  { flex: 1 },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
    flexGrow: 1,
  },

  header: {
    paddingTop: 32,
    marginBottom: 32,
  },
  title: {
    fontFamily: 'Figtree_700Bold',
    fontSize: 30,
    lineHeight: 38,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 24,
  },

  form: { gap: 16 },
});
