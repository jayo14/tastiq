import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text, TextInput, type TextInputProps } from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';

type TastiqInputProps = TextInputProps & {
  className?: string;
  errorMessage?: string;
  invalid?: boolean;
  /**
   * When true, renders an eye-icon toggle button that switches between
   * plain-text and secure-text entry. Pass alongside `secureTextEntry`.
   */
  showToggle?: boolean;
};

/** Branded text field with tokenised dark surfaces, warm focus ring, and optional password reveal. */
export function TastiqInput({
  className = '',
  errorMessage,
  invalid = false,
  showToggle = false,
  secureTextEntry,
  ...props
}: TastiqInputProps) {
  const [hidden, setHidden] = useState(true);

  // If showToggle is on, we manage the secure state internally.
  const isSecure = showToggle ? hidden : secureTextEntry;

  return (
    <View style={inputStyles.wrapper}>
      <View style={inputStyles.row}>
        <TextInput
          cursorColorClassName="accent-primary"
          placeholderTextColorClassName="accent-foreground-muted"
          selectionColorClassName="accent-primary"
          secureTextEntry={isSecure}
          className={`h-14 rounded-xl border bg-surface px-4 text-base text-foreground focus:border-primary ${invalid ? 'border-primary-600' : 'border-border'} ${showToggle ? 'pr-12' : ''} ${className}`}
          style={inputStyles.input}
          {...props}
        />
        {showToggle ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            onPress={() => setHidden((v) => !v)}
            style={inputStyles.toggleBtn}
            hitSlop={8}
          >
            {hidden ? (
              <Eye size={18} color="#8D827B" strokeWidth={1.8} />
            ) : (
              <EyeOff size={18} color="#FFA052" strokeWidth={1.8} />
            )}
          </Pressable>
        ) : null}
      </View>
      {errorMessage ? (
        <Text style={inputStyles.error} className="text-primary-300">
          {errorMessage}
        </Text>
      ) : null}
    </View>
  );
}

const inputStyles = StyleSheet.create({
  wrapper: { gap: 6 },
  row:     { position: 'relative' },
  input:   { flex: 1 },
  toggleBtn: {
    position: 'absolute',
    right: 14,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: { fontSize: 13 },
});
