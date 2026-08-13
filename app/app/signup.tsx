import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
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
import { validateEmail, validatePassword } from '@/lib/auth-validation';
import { useAuth } from '@/context/auth-context';

export default function Signup() {
  const [firstName,    setFirstName]    = useState('');
  const [email,        setEmail]        = useState('');
  const [password,     setPassword]     = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [submitted,    setSubmitted]    = useState(false);
  const [isLoading,    setIsLoading]    = useState(false);
  const { register } = useAuth();

  const firstNameError    = submitted && !firstName.trim() ? 'Tell us your first name.' : undefined;
  const emailError        = submitted ? validateEmail(email)    : undefined;
  const passwordError     = submitted ? validatePassword(password) : undefined;
  const confirmationError =
    submitted && password !== confirmation ? 'Passwords do not match.' : undefined;

  const createAccount = async () => {
    setSubmitted(true);
    if (
      !firstName.trim() ||
      validateEmail(email) ||
      validatePassword(password) ||
      password !== confirmation
    ) return;
    setIsLoading(true);
    try {
      await register({
        email,
        first_name: firstName,
        password,
        password_confirm: confirmation,
      });
      router.push(`/verify-code?purpose=signup&email=${encodeURIComponent(email)}`);
    } catch (err: any) {
      Alert.alert('Sign up failed', err.message ?? 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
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
                Start with your taste.
              </Text>
              <Text style={styles.subtitle} className="text-foreground-secondary">
                A few details now make every future recommendation more personal.
              </Text>
            </View>

            {/* Form */}
            <View style={styles.form}>
              <TastiqInput
                autoComplete="given-name"
                onChangeText={setFirstName}
                placeholder="First name"
                value={firstName}
                invalid={Boolean(firstNameError)}
                errorMessage={firstNameError}
              />
              <TastiqInput
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                onChangeText={setEmail}
                placeholder="Email"
                value={email}
                invalid={Boolean(emailError)}
                errorMessage={emailError}
              />
              <TastiqInput
                autoComplete="new-password"
                onChangeText={setPassword}
                placeholder="Password"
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

              <Text style={styles.legal} className="text-foreground-muted">
                By continuing, you agree to Tastiq's Terms and Privacy Policy.
              </Text>

              <TastiqButton
                title="Create account"
                loading={isLoading}
                onPress={createAccount}
              />
            </View>

            {/* Footer */}
            <Text style={styles.footer} className="text-foreground-muted">
              Already have an account?{' '}
              <Text
                onPress={() => router.replace('/login')}
                style={styles.footerLink}
                className="text-primary-300"
              >
                Sign in
              </Text>
            </Text>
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

  form: {
    gap: 12,
  },

  legal: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 20,
  },

  footer: {
    marginTop: 28,
    textAlign: 'center',
    fontSize: 14,
  },
  footerLink: {
    fontFamily: 'Figtree_600SemiBold',
  },
});
