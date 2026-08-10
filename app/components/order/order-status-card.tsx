import { Clock3, PackageCheck } from 'lucide-react-native';
import { Text, View } from 'react-native';
import { Surface } from '@/components/ui/tastiq';

export function OrderStatusCard({ title, eta }: { title: string; eta: string }) {
  return <Surface className="overflow-hidden border-primary-700 bg-surface-3"><View className="bg-primary px-5 py-3"><View className="flex-row items-center gap-2"><PackageCheck size={18} color="#090908"/><Text className="font-bold text-sm text-background">ON THE WAY</Text></View></View><View className="p-5"><Text className="font-bold text-xl text-foreground">{title}</Text><View className="mt-4 flex-row items-center gap-2"><Clock3 size={16} color="#FFA052"/><Text className="font-medium text-sm text-foreground">{eta}</Text></View></View></Surface>;
}
