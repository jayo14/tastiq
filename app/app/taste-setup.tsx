import { useState } from 'react';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { Screen } from '@/components/layout/screen';
import { TastiqButton } from '@/components/ui/tastiq';

const questions = [
  { title: 'What kind of food do you usually crave?', options: ['Comforting', 'Fresh & light', 'Bold & spicy', 'Something new'] },
  { title: 'How spicy do you like your food?', options: ['No spice', 'A little', 'Medium', 'Bring the heat'] },
  { title: 'What are you trying to optimize?', options: ['Taste', 'Health', 'Budget', 'Convenience', 'Exploration'] },
  { title: 'How adventurous are you?', options: ['Classic', 'Curious', 'Very adventurous'] },
  { title: 'What’s your typical meal budget?', options: ['Under ₦5,000', '₦5,000–₦10,000', '₦10,000–₦20,000', 'No limit'] },
] as const;

export default function TasteSetup() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string>();
  const question = questions[step];
  const isFinalQuestion = step === questions.length - 1;
  const continueSetup = () => {
    if (!selected) return;
    if (isFinalQuestion) router.replace({ pathname: '/auth-success', params: { next: 'home' } } as never);
    else { setSelected(undefined); setStep((value) => value + 1); }
  };

  return <Screen scroll={false} className="justify-between py-8"><View><Text className="font-semibold text-sm text-primary-300">TASTE SETUP · {step + 1}/{questions.length}</Text><View className="mt-6 h-1.5 overflow-hidden rounded-pill bg-surface-3"><View className="h-full rounded-pill bg-primary" style={{ width: `${((step + 1) / questions.length) * 100}%` }}/></View><Text className="mt-7 font-bold text-[30px] leading-[36px] text-foreground">{question.title}</Text><Text className="mt-3 text-base leading-6 text-foreground-secondary">Choose the answer that feels most like you. You can refine this later.</Text><View className="mt-8 gap-3">{question.options.map((option) => <Pressable accessibilityRole="radio" accessibilityState={{ selected: selected === option }} key={option} onPress={() => setSelected(option)} className={`rounded-2xl border p-5 ${selected === option ? 'border-primary bg-primary/15' : 'border-border bg-surface'}`}><Text className={`font-semibold text-base ${selected === option ? 'text-primary-300' : 'text-foreground'}`}>{option}</Text></Pressable>)}</View></View><TastiqButton title={isFinalQuestion ? 'Save my taste' : 'Continue'} disabled={!selected} onPress={continueSetup}/></Screen>;
}
