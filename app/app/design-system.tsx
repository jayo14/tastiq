import { ScrollView, Text, View } from 'react-native';
import { Heart, Search } from 'lucide-react-native';
import { ScreenHeader } from '@/components/layout/screen-header';
import { FoodCard } from '@/components/food-card';
import { RestaurantCard } from '@/components/restaurant/restaurant-card';
import { AvatarImage, FoodImage } from '@/components/food/images';
import { Badge, Chip, EmptyState, ErrorState, GradientCard, IconButton, LoadingState, Rating } from '@/components/ui/global';
import { MatchScore } from '@/components/ui/match-score';
import { SectionHeader, Surface, TastiqButton } from '@/components/ui/tastiq';
import { TastiqInput } from '@/components/ui/tastiq-input';
import { meals, restaurants } from '@/lib/food-data';

const colorSwatches = [
  { className: 'bg-background', label: 'Background' },
  { className: 'bg-surface', label: 'Surface' },
  { className: 'bg-surface-2', label: 'Elevated' },
  { className: 'bg-surface-3', label: 'Warm surface' },
  { className: 'bg-primary', label: 'Primary orange' },
  { className: 'bg-primary-400', label: 'Highlight' },
] as const;

export default function DesignSystemScreen() {
  const restaurant = { ...restaurants[0], distance: '0.8 km', open: true };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-8 px-5 pb-14 pt-16" showsVerticalScrollIndicator={false}>
      <ScreenHeader back title="Tastiq foundation" subtitle="Internal visual-system inspection"/>

      <View><SectionHeader title="Color system"/><View className="flex-row flex-wrap gap-3">{colorSwatches.map((swatch) => <View key={swatch.label} className="w-[30%] gap-2"><View className={`h-16 rounded-xl border border-border ${swatch.className}`}/><Text className="text-xs text-foreground-secondary">{swatch.label}</Text></View>)}</View></View>

      <View><SectionHeader title="Typography"/><Surface className="gap-3 p-5"><Text className="font-extrabold text-[30px] leading-[36px] text-foreground">Taste, understood.</Text><Text className="font-bold text-xl text-foreground">Recommendations with a reason</Text><Text className="text-base leading-6 text-foreground-secondary">Tastiq keeps the decision simple: beautiful food, a clear match, and one confident next step.</Text><Text className="text-sm text-foreground-muted">Supporting information stays calm and readable.</Text></Surface></View>

      <View><SectionHeader title="Buttons and inputs"/><View className="gap-3"><TastiqButton title="Find my next meal"/><TastiqButton title="Continue later" variant="secondary"/><TastiqButton title="Finding your match" loading/><TastiqButton title="Unavailable" disabled/><TastiqInput placeholder="What are you craving?"/><TastiqInput placeholder="Disabled input" editable={false}/></View></View>

      <View><SectionHeader title="Chips, badges, and identity"/><Surface className="gap-4 p-5"><View className="flex-row flex-wrap gap-2"><Chip label="High protein"/><Chip label="Smoky" selected/><Chip label="Under ₦5,000"/><Badge label="92% taste fit"/></View><View className="flex-row items-center gap-3"><AvatarImage alt="Amara Okafor" className="h-12 w-12"/><View><Text className="font-semibold text-foreground">Amara Okafor</Text><Text className="text-sm text-foreground-muted">Taste profile active</Text></View></View></Surface></View>

      <View><SectionHeader title="Image and icon controls"/><Surface className="gap-4 p-4"><FoodImage uri={meals[0].image} alt={meals[0].name} className="h-36 w-full rounded-xl"/><View className="flex-row gap-3"><IconButton icon={Search} label="Search meals"/><IconButton icon={Heart} label="Save meal"/></View></Surface></View>

      <View><SectionHeader title="Ratings and match scores"/><View className="gap-4"><Surface className="flex-row items-center justify-between p-5"><Rating value={4.8} reviewCount={219}/><MatchScore score={92}/></Surface><MatchScore score={92} variant="card"/><MatchScore score={98} variant="large"/></View></View>

      <View><SectionHeader title="Cards"/><View className="gap-4"><GradientCard className="p-5"><Text className="font-semibold text-sm text-primary-300">WHY THIS WORKS</Text><Text className="mt-2 font-bold text-xl text-foreground">Bold flavor without the guesswork.</Text><Text className="mt-2 text-sm leading-5 text-foreground-secondary">The warm surface and restrained glow elevate a recommendation without turning it into a dashboard tile.</Text></GradientCard><RestaurantCard restaurant={restaurant}/><FoodCard meal={meals[0]}/></View></View>

      <View><SectionHeader title="System states"/><View className="gap-4"><LoadingState label="Building your taste profile..."/><ErrorState title="We could not refresh your matches." detail="Your saved taste profile is still available." actionLabel="Try again" onAction={() => undefined}/><EmptyState title="No meals saved yet." detail="Save a recommendation and it will appear here." actionLabel="Discover meals" onAction={() => undefined}/></View></View>
    </ScrollView>
  );
}
