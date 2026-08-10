import { Mic, Plus, Send } from 'lucide-react-native';
import { TextInput, View, Pressable } from 'react-native';

export function AIInput({ placeholder = 'Tell me what you’re craving?' }: { placeholder?: string }) {
  return <View className="h-14 flex-row items-center gap-2 rounded-pill border border-border bg-surface-3 px-3"><Pressable accessibilityLabel="Use voice assistant" className="h-10 w-8 items-center justify-center"><Mic size={19} color="#FFA052" /></Pressable><TextInput placeholder={placeholder} placeholderTextColor="#8D827B" className="h-full flex-1 text-base text-foreground"/><Pressable accessibilityLabel="Add context" className="h-10 w-8 items-center justify-center"><Plus size={19} color="#C9BDB5" /></Pressable><Pressable accessibilityLabel="Send message" className="h-10 w-10 items-center justify-center rounded-full bg-primary shadow-glow"><Send size={17} color="#090908" /></Pressable></View>;
}
