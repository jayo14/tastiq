import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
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

// Per-variant background/border colours (Uniwind className) — visual only.
const VARIANT_CLASS = {
  primary:   'bg-primary border-primary',
  secondary: 'bg-surface-3 border-border-strong',
  ghost:     'bg-transparent border-transparent',
} as const;

const VARIANT_TEXT_CLASS = {
  primary:   'text-background',
  secondary: 'text-foreground',
  ghost:     'text-foreground-secondary',
} as const;

export function TastiqButton({
  label,
  title,
  onPress,
  icon: Icon,
  variant = 'primary',
  className = '',
  disabled = false,
  loading = false,
}: ButtonProps) {
  const buttonTitle = title ?? label;
  const isDisabled = disabled || loading;

  return (
    <ScalePressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      onPress={onPress}
      // structural layout via style — guaranteed to render
      style={[btnStyles.base, isDisabled && btnStyles.disabled]}
      // colour tokens via className — Uniwind resolves these on Pressable
      className={`${VARIANT_CLASS[variant]} ${className}`}
    >
      <Text
        style={btnStyles.label}
        className={VARIANT_TEXT_CLASS[variant]}
      >
        {loading ? 'Loading…' : buttonTitle}
      </Text>
      {Icon ? (
        <Icon
          size={18}
          color={variant === 'primary' ? '#090908' : '#F8F4F1'}
          strokeWidth={2.3}
        />
      ) : null}
    </ScalePressable>
  );
}

const btnStyles = StyleSheet.create({
  base: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 20,
  },
  disabled: { opacity: 0.5 },
  label: {
    fontFamily: 'Figtree_600SemiBold',
    fontSize: 15,
  },
});

// ─────────────────────────────────────────────────────────────────────────────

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
  return (
    <View style={sectionStyles.row}>
      <Text style={sectionStyles.title} className="text-foreground">
        {title}
      </Text>
      {resolvedActionLabel ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={resolvedActionLabel}
          onPress={handleAction}
          style={sectionStyles.action}
        >
          <Text style={sectionStyles.actionText} className="text-primary-300">
            {resolvedActionLabel}
          </Text>
          <ChevronRight size={16} color="#FFA052" />
        </Pressable>
      ) : null}
    </View>
  );
}

const sectionStyles = StyleSheet.create({
  row:        { marginBottom: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title:      { fontFamily: 'Figtree_700Bold', fontSize: 20, lineHeight: 26 },
  action:     { flexDirection: 'row', alignItems: 'center', gap: 4 },
  actionText: { fontFamily: 'Figtree_600SemiBold', fontSize: 14 },
});

// ─────────────────────────────────────────────────────────────────────────────

export function Surface({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <View className={`rounded-2xl border border-border bg-surface ${className}`}>
      {children}
    </View>
  );
}

export function MatchPill({ value }: { value: number }) {
  return <MatchScore score={value} />;
}
