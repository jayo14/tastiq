import { Text, View } from 'react-native';

export function TastiqMark({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'h-8 w-8 text-base', md: 'h-11 w-11 text-xl', lg: 'h-16 w-16 text-3xl' };
  return <View className={`items-center justify-center rounded-2xl bg-primary ${sizes[size]}`}><Text className="font-extrabold text-background">T</Text></View>;
}

export function TastiqLogo({ size = 'md', tagline = false }: { size?: 'sm' | 'md' | 'lg'; tagline?: boolean }) {
  const text = { sm: 'text-xl', md: 'text-2xl', lg: 'text-4xl' };
  return <View className="items-center gap-3"><View className="flex-row items-center gap-2.5"><TastiqMark size={size} /><Text className={`font-extrabold tracking-tight text-foreground ${text[size]}`}>Tastiq</Text></View>{tagline ? <Text className="text-sm text-foreground-muted">Food that feels like you.</Text> : null}</View>;
}
