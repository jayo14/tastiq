import { router, useLocalSearchParams } from 'expo-router';
import { Check } from 'lucide-react-native';
import { Text, View } from 'react-native';
import { Screen } from '@/components/layout/screen';
import { AICharacter } from '@/components/ai/ai-character';
import { TastiqButton } from '@/components/ui/tastiq';

type SuccessDestination = 'home' | 'login' | 'taste-setup';

export default function AuthSuccess() {
  const { next = 'home' } = useLocalSearchParams<{ next?: SuccessDestination }>();
  const isReset = next === 'login';
  const isTasteSetup = next === 'taste-setup';
  const title = isReset ? 'Password updated.' : isTasteSetup ? 'Your account is ready.' : 'Welcome to Tastiq.';
  const detail = isReset ? 'You can sign in with your new password.' : isTasteSetup ? 'Let’s tune your recommendations to your taste.' : 'Your food discovery engine is ready to help.';
  const action = isReset ? 'Sign in' : isTasteSetup ? 'Set up my taste' : 'Discover my matches';
  const continueToApp = () => router.replace(isReset ? '/login' : isTasteSetup ? '/taste-setup' : '/(tabs)');

  return <Screen scroll={false} className="justify-between py-10"><View className="items-center pt-16"><View className="mb-8 h-16 w-16 items-center justify-center rounded-full border border-primary-300 bg-primary/15"><Check size={31} color="#FFA052" strokeWidth={2.5}/></View><AICharacter state="happy" variant="hero" size="lg" animated/><Text className="mt-9 text-center font-bold text-[30px] leading-[36px] text-foreground">{title}</Text><Text className="mt-3 max-w-72 text-center text-base leading-6 text-foreground-secondary">{detail}</Text></View><TastiqButton title={action} onPress={continueToApp}/></Screen>;
}
