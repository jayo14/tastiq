import { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { ChevronRight, LucideIcon } from 'lucide-react-native';

type ButtonProps = { label: string; onPress?: () => void; icon?: LucideIcon; variant?: 'primary' | 'secondary' | 'ghost'; className?: string };

export function TastiqButton({ label, onPress, icon: Icon, variant = 'primary', className = '' }: ButtonProps) {
  const variants = {
    primary: 'bg-primary border-primary shadow-glow',
    secondary: 'bg-surface-3 border-border-strong',
    ghost: 'bg-transparent border-transparent',
  };
  const textVariants = { primary: 'text-background', secondary: 'text-foreground', ghost: 'text-foreground-secondary' };
  return <Pressable accessibilityRole="button" onPress={onPress} className={`h-14 flex-row items-center justify-center gap-2 rounded-pill border px-5 active:opacity-80 ${variants[variant]} ${className}`}>
    <Text className={`font-semibold text-[15px] ${textVariants[variant]}`}>{label}</Text>
    {Icon ? <Icon size={18} color={variant === 'primary' ? '#090908' : '#F8F4F1'} strokeWidth={2.3} /> : null}
  </Pressable>;
}

export function SectionHeader({ title, action, onPress }: { title: string; action?: string; onPress?: () => void }) {
  return <View className="mb-4 flex-row items-center justify-between">
    <Text className="font-bold text-[20px] leading-[26px] text-foreground">{title}</Text>
    {action ? <Pressable onPress={onPress} className="flex-row items-center gap-1"><Text className="font-semibold text-sm text-primary-300">{action}</Text><ChevronRight size={16} color="#FFA052" /></Pressable> : null}
  </View>;
}

export function Surface({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <View className={`rounded-2xl border border-border bg-surface ${className}`}>{children}</View>;
}

export function MatchPill({ value }: { value: number }) {
  return <View className="rounded-pill border border-primary-400 bg-background/80 px-2.5 py-1"><Text className="font-bold text-xs text-primary-300">{value}% match</Text></View>;
}
