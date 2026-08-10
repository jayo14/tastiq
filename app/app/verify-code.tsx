import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Screen } from '@/components/layout/screen';
import { ScreenHeader } from '@/components/layout/screen-header';
import { TastiqButton } from '@/components/ui/tastiq';
import { TastiqInput } from '@/components/ui/tastiq-input';
import { useMockSubmit } from '@/hooks/use-mock-submit';
import { validateCode } from '@/lib/auth-validation';

type VerificationPurpose = 'reset' | 'signup';

export default function VerifyCode() {
  const { email, purpose = 'signup' } = useLocalSearchParams<{ email?: string; purpose?: VerificationPurpose }>();
  const [code, setCode] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [resent, setResent] = useState(false);
  const { isLoading, submit } = useMockSubmit();
  const codeError = submitted ? validateCode(code) : undefined;
  const verify = () => { setSubmitted(true); if (validateCode(code)) return; submit(() => purpose === 'reset' ? router.replace('/reset-password') : router.replace({ pathname: '/auth-success', params: { next: 'taste-setup' } } as never)); };

  return <Screen><ScreenHeader back title="Check your inbox." subtitle={email ? `We sent a code to ${email}.` : 'Enter the 6-digit code we sent to your email.'}/><View className="gap-5"><TastiqInput autoFocus className="h-16 px-0 text-center font-bold text-2xl tracking-[10px]" keyboardType="number-pad" maxLength={6} onChangeText={setCode} placeholder="000000" textContentType="oneTimeCode" value={code} invalid={Boolean(codeError)} errorMessage={codeError}/><TastiqButton title="Verify code" loading={isLoading} onPress={verify}/><Pressable accessibilityRole="button" onPress={() => setResent(true)} className="items-center py-2"><Text className="font-semibold text-sm text-primary-300">{resent ? 'A fresh code is on its way.' : 'Resend code'}</Text></Pressable></View></Screen>;
}
