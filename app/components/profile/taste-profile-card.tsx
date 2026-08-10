import { Sparkles } from 'lucide-react-native';
import { Text, View } from 'react-native';
import { Surface } from '@/components/ui/tastiq';

export function TasteProfileCard({ tags }: { tags: string[] }) {
  return <Surface className="bg-surface-3 p-5"><View className="flex-row items-center gap-2"><Sparkles size={19} color="#FFA052"/><Text className="font-bold text-lg text-foreground">Your taste profile</Text></View><Text className="mt-2 text-sm leading-5 text-foreground-secondary">Warm spice, smoky depth, creamy textures and brilliant comfort food.</Text><View className="mt-4 flex-row flex-wrap gap-2">{tags.map((tag) => <View key={tag} className="rounded-pill bg-background px-3 py-2"><Text className="font-semibold text-xs text-primary-300">{tag}</Text></View>)}</View></Surface>;
}
