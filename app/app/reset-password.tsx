import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Screen } from '@/components/layout/screen';
import { ScreenHeader } from '@/components/layout/screen-header';
import { TastiqButton } from '@/components/ui/tastiq';
import { TastiqInput } from '@/components/ui/tastiq-input';
import { useMockSubmit } from '@/hooks/use-mock-submit';
import { validatePassword } from '@/lib/auth-validation';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { isLoading, submit } = useMockSubmit();
  const passwordError = submitted ? validatePassword(password) : undefined;
  const confirmationError = submitted && password !== confirmation ? 'Passwords do not match.' : undefined;
  const reset = () => { setSubmitted(true); if (validatePassword(password) || password !== confirmation) return; submit(() => router.replace({ pathname: '/auth-success', params: { next: 'login' } } as never)); };

  return <Screen><ScreenHeader title="Create a new password." subtitle="Choose something strong so your taste profile stays yours."/><View className="gap-4"><TastiqInput autoComplete="new-password" onChangeText={setPassword} placeholder="New password" secureTextEntry value={password} invalid={Boolean(passwordError)} errorMessage={passwordError}/><TastiqInput autoComplete="new-password" onChangeText={setConfirmation} placeholder="Confirm password" secureTextEntry value={confirmation} invalid={Boolean(confirmationError)} errorMessage={confirmationError}/><TastiqButton title="Save new password" loading={isLoading} onPress={reset}/></View></Screen>;
}
