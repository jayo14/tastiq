import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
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

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const emailError    = submitted ? validateEmail(email)    : undefined;
  const passwordError = submitted ? validatePassword(password) : undefined;

  const handleContinue = async () => {
    setSubmitted(true);
    if (validateEmail(email) || validatePassword(password)) return;
    setIsLoading(true);
    try {
      await login(email, password);
      router.replace({ pathname: '/auth-success', params: { next: 'home' } } as never);
    } catch (err: any) {
      Alert.alert('Login failed', err.message ?? 'Please check your credentials.');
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
                Welcome back.
              </Text>
              <Text style={styles.subtitle} className="text-foreground-secondary">
                Your next great meal is waiting for you.
              </Text>
            </View>

            {/* Form */}
            <View style={styles.form}>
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
                autoComplete="current-password"
                onChangeText={setPassword}
                placeholder="Password"
                secureTextEntry
                showToggle
                value={password}
                invalid={Boolean(passwordError)}
                errorMessage={passwordError}
              />

              {/* Forgot password */}
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push('/forgot-password')}
                style={styles.forgotRow}
              >
                <Text style={styles.forgotText} className="text-primary-300">
                  Forgot password?
                </Text>
              </Pressable>

              <TastiqButton title="Continue" loading={isLoading} onPress={handleContinue} />
              <TastiqButton title="Continue with Google" variant="secondary" />
              <TastiqButton title="Continue with Apple" variant="secondary" />
            </View>

            {/* Footer */}
            <Text style={styles.footer} className="text-foreground-muted">
              New to Tastiq?{' '}
              <Text
                onPress={() => router.push('/signup')}
                style={styles.footerLink}
                className="text-primary-300"
              >
                Create an account
              </Text>
            </Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:   { flex: 1, overflow: 'hidden' },
  fill:   { flex: 1 },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
    flexGrow: 1,
  },

  header: {
    paddingTop: 32,
    marginBottom: 40,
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
    gap: 16,
  },

  forgotRow: {
    alignSelf: 'flex-end',
    paddingVertical: 4,
  },
  forgotText: {
    fontFamily: 'Figtree_600SemiBold',
    fontSize: 14,
  },

  footer: {
    marginTop: 32,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
  },
  footerLink: {
    fontFamily: 'Figtree_600SemiBold',
  },
});
