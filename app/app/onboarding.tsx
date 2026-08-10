import { useState } from 'react';
import { router } from 'expo-router';
import { Sparkles, UsersRound } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Text, View } from 'react-native';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';
import { Chip, GhostButton } from '@/components/ui/global';
import { Screen } from '@/components/layout/screen';
import { FoodImage } from '@/components/food/images';
import { TastiqButton } from '@/components/ui/tastiq';
import { meals } from '@/lib/food-data';

type OnboardingSlide = { chips?: string[]; detail: string; icon?: LucideIcon; image?: string; title: string };

const slides: OnboardingSlide[] = [
  { title: 'Find food you’ll actually love.', detail: 'Every plate is selected around your unique taste.', image: meals[0].image },
  { title: 'Tastiq learns your taste.', detail: 'Tell us what makes a meal perfect for you.', chips: ['Smoky', 'Medium spice', 'Creamy', 'Umami'] },
  { title: 'Just tell Tastiq what you’re craving.', detail: 'Your personal food guide is ready to listen.', icon: Sparkles },
  { title: 'Discover places that match you.', detail: 'Restaurants rated for your taste, not everyone else.', image: meals[1].image },
  { title: 'Even when you’re eating with everyone.', detail: 'Find a table that keeps the whole group happy.', icon: UsersRound },
];

export default function Onboarding() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const isFinalSlide = index === slides.length - 1;
  const Icon = slide.icon;
  const advance = () => isFinalSlide ? router.replace('/signup') : setIndex((value) => value + 1);

  return <Screen scroll={false} className="justify-between py-8"><View><GhostButton label="Skip" onPress={() => router.replace('/login')}/><Animated.View key={index} entering={FadeInRight.duration(280)} exiting={FadeOutLeft.duration(180)} className="mt-14 items-center">{slide.image ? <FoodImage uri={slide.image} alt="Food discovery" className="mb-10 h-56 w-56 rounded-3xl" overlay/> : <View className="mb-10 h-56 w-56 items-center justify-center rounded-full border border-primary/30 bg-primary/10">{Icon ? <Icon size={54} color="#FFA052"/> : null}</View>}<Text className="text-center font-bold text-[30px] leading-[36px] text-foreground">{slide.title}</Text><Text className="mt-4 max-w-72 text-center text-base leading-6 text-foreground-secondary">{slide.detail}</Text>{slide.chips ? <View className="mt-7 flex-row flex-wrap justify-center gap-2">{slide.chips.map((chip) => <Chip key={chip} label={chip} selected/>)}</View> : null}</Animated.View></View><View><View className="mb-6 flex-row justify-center gap-2">{slides.map((_, position) => <View key={position} className={`h-2 rounded-pill ${position === index ? 'w-6 bg-primary' : 'w-2 bg-border-strong'}`}/>)}</View><TastiqButton title={isFinalSlide ? 'Create my account' : 'Continue'} onPress={advance}/><GhostButton label={isFinalSlide ? 'I already have an account' : ' '} onPress={isFinalSlide ? () => router.replace('/login') : undefined}/></View></Screen>;
}
