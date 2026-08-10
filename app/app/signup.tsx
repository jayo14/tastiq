import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { Screen } from '@/components/layout/screen';
import { TastiqButton } from '@/components/ui/tastiq';
import { TastiqInput } from '@/components/ui/tastiq-input';
import { useMockSubmit } from '@/hooks/use-mock-submit';
import { validateEmail, validatePassword } from '@/lib/auth-validation';

export default function Signup() {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { isLoading, submit } = useMockSubmit();
  const firstNameError = submitted && !firstName.trim() ? 'Tell us your first name.' : undefined;
  const emailError = submitted ? validateEmail(email) : undefined;
  const passwordError = submitted ? validatePassword(password) : undefined;
  const confirmationError = submitted && password !== confirmation ? 'Passwords do not match.' : undefined;

  const createAccount = () => {
    setSubmitted(true);
    if (firstNameError || emailError || passwordError || confirmationError || !firstName.trim() || validateEmail(email) || validatePassword(password) || password !== confirmation) return;
    submit(() => router.push(`/verify-code?purpose=signup&email=${encodeURIComponent(email)}`));
  };

  return <Screen><View className="pt-8"><Text className="font-bold text-[30px] leading-[36px] text-foreground">Start with your taste.</Text><Text className="mt-2 text-base leading-6 text-foreground-secondary">A few details now make every future recommendation more personal.</Text></View><View className="mt-8 gap-3"><TastiqInput autoComplete="given-name" onChangeText={setFirstName} placeholder="First name" value={firstName} invalid={Boolean(firstNameError)} errorMessage={firstNameError}/><TastiqInput autoCapitalize="none" autoComplete="email" keyboardType="email-address" onChangeText={setEmail} placeholder="Email" value={email} invalid={Boolean(emailError)} errorMessage={emailError}/><TastiqInput autoComplete="new-password" onChangeText={setPassword} placeholder="Password" secureTextEntry value={password} invalid={Boolean(passwordError)} errorMessage={passwordError}/><TastiqInput autoComplete="new-password" onChangeText={setConfirmation} placeholder="Confirm password" secureTextEntry value={confirmation} invalid={Boolean(confirmationError)} errorMessage={confirmationError}/><Text className="mt-1 text-sm leading-5 text-foreground-muted">By continuing, you agree to Tastiq’s Terms and Privacy Policy.</Text><TastiqButton title="Create account" loading={isLoading} onPress={createAccount}/></View><Text className="mt-7 text-center text-sm text-foreground-muted">Already have an account? <Text onPress={() => router.replace('/login')} className="font-semibold text-primary-300">Sign in</Text></Text></Screen>;
}
