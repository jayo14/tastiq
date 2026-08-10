import { router } from 'expo-router';
import { ArrowLeft, Check, Star } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { Screen } from '@/components/layout/screen';
import { Chip } from '@/components/ui/global';
import { TastiqButton } from '@/components/ui/tastiq';

const quickFeedback = ['Loved it', 'Too spicy', 'Not enough', 'Too expensive', 'Exactly what I wanted'];

function StarRating({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return <View className="mt-7"><Text className="font-semibold text-base text-foreground">{label}</Text><View className="mt-3 flex-row gap-3">{[1, 2, 3, 4, 5].map((star) => <Pressable key={star} accessibilityLabel={`${star} star ${label}`} onPress={() => onChange(star)} className="h-11 w-11 items-center justify-center rounded-full bg-surface-3 active:opacity-80"><Star size={24} fill={star <= value ? '#FFA052' : 'transparent'} color={star <= value ? '#FFA052' : '#8D827B'}/></Pressable>)}</View></View>;
}

export default function FeedbackScreen() {
  const [overall, setOverall] = useState(0);
  const [food, setFood] = useState(0);
  const [restaurant, setRestaurant] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const submitted = overall > 0 && food > 0 && restaurant > 0;
  const toggle = (item: string) => setSelected((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item]);

  return <Screen className="pb-14"><View className="flex-row items-center gap-4"><Pressable onPress={() => router.back()} className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"><ArrowLeft size={20} color="#F8F4F1"/></Pressable><View><Text className="font-bold text-2xl text-foreground">How was it?</Text><Text className="mt-1 text-sm text-foreground-muted">Smoky truffle tagliatelle · Casa Nostra</Text></View></View><View className="mt-8 rounded-2xl border border-primary-700 bg-surface-3 p-5"><Text className="font-semibold text-sm text-primary-300">YOUR TASTE HELPS TASTIQ LEARN</Text><Text className="mt-2 text-sm leading-5 text-foreground-secondary">A few quick notes make your next recommendation feel more like you.</Text></View><StarRating label="Your overall experience" value={overall} onChange={setOverall}/><StarRating label="Rate the food" value={food} onChange={setFood}/><StarRating label="Rate the restaurant" value={restaurant} onChange={setRestaurant}/><Text className="mt-8 font-semibold text-base text-foreground">What stood out?</Text><View className="mt-3 flex-row flex-wrap gap-2">{quickFeedback.map((item) => <Chip key={item} label={item} selected={selected.includes(item)} onPress={() => toggle(item)}/>)}</View><TextInput value={note} onChangeText={setNote} multiline placeholder="Tell us more (optional)" placeholderTextColor="#8D827B" textAlignVertical="top" className="mt-6 min-h-28 rounded-2xl border border-border bg-surface p-4 text-base text-foreground"/><TastiqButton label={submitted ? 'Share feedback' : 'Choose your ratings'} icon={submitted ? Check : undefined} onPress={submitted ? () => router.back() : undefined} className={`mt-7 ${submitted ? '' : 'opacity-50'}`}/></Screen>;
}
