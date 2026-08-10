import { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { ChevronRight, LucideIcon } from 'lucide-react-native';
import { ScalePressable } from '@/components/ui/motion';
import { MatchScore } from '@/components/ui/match-score';

type ButtonCopy = { label: string; title?: never } | { label?: never; title: string };
type ButtonProps = ButtonCopy & {
  className?: string;
  disabled?: boolean;
  icon?: LucideIcon;
  loading?: boolean;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
};

export function TastiqButton({ label, title, onPress, icon: Icon, variant = 'primary', className = '', disabled = false, loading = false }: ButtonProps) {
  const buttonTitle = title ?? label;
  const variants = {
    primary: 'bg-primary border-primary shadow-glow',
    secondary: 'bg-surface-3 border-border-strong',
    ghost: 'bg-transparent border-transparent',
  };
  const textVariants = { primary: 'text-background', secondary: 'text-foreground', ghost: 'text-foreground-secondary' };
  return <ScalePressable accessibilityRole="button" accessibilityState={{ disabled: disabled || loading }} disabled={disabled || loading} onPress={onPress} className={`h-14 flex-row items-center justify-center gap-2 rounded-pill border px-5 ${variants[variant]} ${disabled || loading ? 'opacity-50' : ''} ${className}`}>
    <Text className={`font-semibold text-[15px] ${textVariants[variant]}`}>{loading ? 'Loading…' : buttonTitle}</Text>
    {Icon ? <Icon size={18} color={variant === 'primary' ? '#090908' : '#F8F4F1'} strokeWidth={2.3} /> : null}
  </ScalePressable>;
}

type SectionHeaderProps = {
  action?: string;
  actionLabel?: string;
  onAction?: () => void;
  onPress?: () => void;
  title: string;
};

export function SectionHeader({ title, action, actionLabel, onAction, onPress }: SectionHeaderProps) {
  const resolvedActionLabel = actionLabel ?? action;
  const handleAction = onAction ?? onPress;
  return <View className="mb-4 flex-row items-center justify-between">
    <Text className="font-bold text-[20px] leading-[26px] text-foreground">{title}</Text>
    {resolvedActionLabel ? <Pressable accessibilityRole="button" accessibilityLabel={resolvedActionLabel} onPress={handleAction} className="flex-row items-center gap-1"><Text className="font-semibold text-sm text-primary-300">{resolvedActionLabel}</Text><ChevronRight size={16} color="#FFA052" /></Pressable> : null}
  </View>;
}

export function Surface({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <View className={`rounded-2xl border border-border bg-surface ${className}`}>{children}</View>;
}

export function MatchPill({ value }: { value: number }) {
  return <MatchScore score={value} />;
}
