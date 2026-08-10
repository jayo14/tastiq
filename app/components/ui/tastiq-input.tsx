import type { TextInputProps } from 'react-native';
import { Text, TextInput, View } from 'react-native';

type TastiqInputProps = TextInputProps & {
  className?: string;
  errorMessage?: string;
  invalid?: boolean;
};

/** Branded text field with tokenized dark surfaces and warm focus behavior. */
export function TastiqInput({ className = '', errorMessage, invalid = false, ...props }: TastiqInputProps) {
  return (
    <View className="gap-1.5">
      <TextInput
        cursorColorClassName="accent-primary"
        placeholderTextColorClassName="accent-foreground-muted"
        selectionColorClassName="accent-primary"
        className={`h-14 rounded-xl border bg-surface px-4 text-base text-foreground focus:border-primary ${invalid ? 'border-primary-600' : 'border-border'} ${className}`}
        {...props}
      />
      {errorMessage ? <Text className="text-sm text-primary-300">{errorMessage}</Text> : null}
    </View>
  );
}
