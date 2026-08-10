import { Mic, Plus, Send } from 'lucide-react-native';
import { Pressable, TextInput, View } from 'react-native';

type AIInputProps = {
  disabled?: boolean;
  onChangeText?: (value: string) => void;
  onSend?: (value: string) => void;
  onVoicePress?: () => void;
  placeholder?: string;
  value?: string;
};

export function AIInput({ disabled = false, onChangeText, onSend, onVoicePress, placeholder = 'Tell me what you’re craving?', value = '' }: AIInputProps) {
  const submit = () => { if (!disabled && value.trim()) onSend?.(value.trim()); };
  return <View className={`h-14 flex-row items-center gap-2 rounded-pill border border-border bg-surface-3 px-3 ${disabled ? 'opacity-60' : ''}`}><Pressable accessibilityLabel="Use voice assistant" accessibilityRole="button" disabled={disabled} onPress={onVoicePress} className="h-10 w-8 items-center justify-center"><Mic size={19} color="#FFA052" /></Pressable><TextInput cursorColorClassName="accent-primary" editable={!disabled} onChangeText={onChangeText} onSubmitEditing={submit} placeholder={placeholder} placeholderTextColorClassName="accent-foreground-muted" returnKeyType="send" selectionColorClassName="accent-primary" value={value} className="h-full flex-1 text-base text-foreground"/><Pressable accessibilityLabel="Add context" accessibilityRole="button" disabled={disabled} className="h-10 w-8 items-center justify-center"><Plus size={19} color="#C9BDB5" /></Pressable><Pressable accessibilityLabel="Send message" accessibilityRole="button" accessibilityState={{ disabled: disabled || !value.trim() }} disabled={disabled || !value.trim()} onPress={submit} className={`h-10 w-10 items-center justify-center rounded-full bg-primary shadow-glow ${!value.trim() ? 'opacity-45' : ''}`}><Send size={17} color="#090908" /></Pressable></View>;
}
