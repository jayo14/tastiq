import { Text, View } from 'react-native';

const accents: Record<string, { container: string; text: string }> = {
  'High Protein': { container: 'border-primary/50 bg-primary/15', text: 'text-primary-300' },
  'High protein': { container: 'border-primary/50 bg-primary/15', text: 'text-primary-300' },
  Spicy: { container: 'border-primary-600 bg-surface-3', text: 'text-primary-300' },
  Vegetarian: { container: 'border-peach bg-surface-3', text: 'text-foreground-secondary' },
  Healthy: { container: 'border-primary/30 bg-surface-2', text: 'text-foreground-secondary' },
  'Local Favorite': { container: 'border-primary-400 bg-primary/10', text: 'text-primary-300' },
  Quick: { container: 'border-border-strong bg-surface-3', text: 'text-foreground-secondary' },
  'Budget Friendly': { container: 'border-peach bg-surface-3', text: 'text-foreground-secondary' },
  Popular: { container: 'border-primary/30 bg-primary/10', text: 'text-primary-300' },
};
const fallback = { container: 'border-border bg-surface-3', text: 'text-foreground-secondary' };

export function FoodTag({ label }: { label: string }) {
  const accent = accents[label] ?? fallback;
  return <View className={`self-start rounded-pill border px-2.5 py-1 ${accent.container}`}><Text className={`font-semibold text-xs ${accent.text}`}>{label}</Text></View>;
}
