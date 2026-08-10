import { useState } from 'react';
import { ImageOff } from 'lucide-react-native';
import { Text, View } from 'react-native';
import { Image } from '@/components/ui/styled';

type ImageProps = { uri?: string; alt: string; className?: string; overlay?: boolean };

function ImageFallback({ label }: { label: string }) {
  return <View accessibilityLabel={`${label} image unavailable`} className="h-full w-full items-center justify-center bg-surface-3"><ImageOff size={24} color="#8D827B"/><Text className="mt-2 text-xs text-foreground-muted">Image unavailable</Text></View>;
}

export function FoodImage({ uri, alt, className = '', overlay = false }: ImageProps) {
  const [failed, setFailed] = useState(false);
  return <View className={`overflow-hidden bg-surface-3 ${className}`}>{!uri || failed ? <ImageFallback label={alt} /> : <Image source={{ uri }} contentFit="cover" transition={180} onError={() => setFailed(true)} className="h-full w-full" accessibilityLabel={alt} />}{overlay ? <View pointerEvents="none" className="absolute inset-x-0 bottom-0 h-1/2 bg-background/25" /> : null}</View>;
}

export function RestaurantImage(props: ImageProps) { return <FoodImage {...props} overlay />; }

export function AvatarImage({ uri, alt, className = '' }: ImageProps) {
  const [failed, setFailed] = useState(false);
  return <View className={`overflow-hidden rounded-full bg-surface-3 ${className}`}>{!uri || failed ? <View className="h-full w-full items-center justify-center"><Text className="font-bold text-primary-300">{alt.slice(0, 1)}</Text></View> : <Image source={{ uri }} contentFit="cover" onError={() => setFailed(true)} className="h-full w-full" accessibilityLabel={alt} />}</View>;
}
