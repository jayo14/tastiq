import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Screen } from '@/components/layout/screen';
import { TastiqButton } from '@/components/ui/tastiq';
import { TastiqInput } from '@/components/ui/tastiq-input';
import { useMockSubmit } from '@/hooks/use-mock-submit';
import { validateEmail, validatePassword } from '@/lib/auth-validation';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { isLoading, submit } = useMockSubmit();
  const emailError = submitted ? validateEmail(email) : undefined;
  const passwordError = submitted ? validatePassword(password) : undefined;

  const handleContinue = () => {
    setSubmitted(true);
    if (validateEmail(email) || validatePassword(password)) return;
    submit(() => router.replace({ pathname: '/auth-success', params: { next: 'home' } } as never));
  };

  return <Screen><View className="pt-8"><Text className="font-bold text-[30px] leading-[36px] text-foreground">Welcome back.</Text><Text className="mt-2 text-base leading-6 text-foreground-secondary">Your next great meal is waiting for you.</Text></View><View className="mt-10 gap-4"><TastiqInput autoCapitalize="none" autoComplete="email" keyboardType="email-address" onChangeText={setEmail} placeholder="Email" value={email} invalid={Boolean(emailError)} errorMessage={emailError}/><TastiqInput autoComplete="current-password" onChangeText={setPassword} placeholder="Password" secureTextEntry value={password} invalid={Boolean(passwordError)} errorMessage={passwordError}/><Pressable accessibilityRole="button" onPress={() => router.push('/forgot-password')} className="self-end py-1"><Text className="font-semibold text-sm text-primary-300">Forgot password?</Text></Pressable><TastiqButton title="Continue" loading={isLoading} onPress={handleContinue}/><TastiqButton title="Continue with Google" variant="secondary"/><TastiqButton title="Continue with Apple" variant="secondary"/></View><Text className="mt-8 text-center text-sm leading-5 text-foreground-muted">New to Tastiq? <Text onPress={() => router.push('/signup')} className="font-semibold text-primary-300">Create an account</Text></Text></Screen>;
}
