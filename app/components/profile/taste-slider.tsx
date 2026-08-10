import { Pressable, Text, View } from 'react-native';

type TasteSliderProps = {
  labels: readonly string[];
  onChange: (value: number) => void;
  title: string;
  value: number;
};

/** A touch-friendly, discrete preference slider with a clear taste-language scale. */
export function TasteSlider({ labels, onChange, title, value }: TasteSliderProps) {
  const progress = ((value + 1) / labels.length) * 100;
  return <View><View className="mb-3 flex-row items-center justify-between"><Text className="font-semibold text-base text-foreground">{title}</Text><Text className="font-semibold text-sm text-primary-300">{labels[value]}</Text></View><View className="relative h-10 justify-center"><View className="h-1.5 overflow-hidden rounded-pill bg-surface-3"><View className="h-full rounded-pill bg-primary" style={{ width: `${progress}%` }}/></View><View className="absolute inset-x-0 flex-row justify-between">{labels.map((label, index) => <Pressable accessibilityLabel={`${title}: ${label}`} accessibilityRole="adjustable" accessibilityState={{ selected: value === index }} key={label} onPress={() => onChange(index)} className={`h-5 w-5 rounded-full border-2 ${value === index ? 'border-primary bg-background' : 'border-border-strong bg-surface'}`}/>)}</View></View><View className="flex-row justify-between">{labels.map((label) => <Text key={label} className="max-w-20 text-center text-xs text-foreground-muted">{label}</Text>)}</View></View>;
}
