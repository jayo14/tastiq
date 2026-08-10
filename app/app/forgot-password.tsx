import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Screen } from '@/components/layout/screen';
import { ScreenHeader } from '@/components/layout/screen-header';
import { TastiqButton } from '@/components/ui/tastiq';
import { TastiqInput } from '@/components/ui/tastiq-input';
import { useMockSubmit } from '@/hooks/use-mock-submit';
import { validateEmail } from '@/lib/auth-validation';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { isLoading, submit } = useMockSubmit();
  const emailError = submitted ? validateEmail(email) : undefined;
  const sendCode = () => { setSubmitted(true); if (validateEmail(email)) return; submit(() => router.push(`/verify-code?purpose=reset&email=${encodeURIComponent(email)}`)); };

  return <Screen><ScreenHeader back title="Forgot your password?" subtitle="We’ll send a secure 6-digit code to your email."/><View className="gap-5"><TastiqInput autoCapitalize="none" autoComplete="email" keyboardType="email-address" onChangeText={setEmail} placeholder="Email" value={email} invalid={Boolean(emailError)} errorMessage={emailError}/><TastiqButton title="Send reset code" loading={isLoading} onPress={sendCode}/></View></Screen>;
}
