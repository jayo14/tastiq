import { ReactNode } from 'react';
import { Pressable, PressableProps, StyleProp, ViewStyle } from 'react-native';
import Animated, {
  AnimatedStyle,
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

type ScalePressableProps = Omit<PressableProps, 'children' | 'style'> & {
  children: ReactNode;
  className?: string;
  /** Static StyleSheet styles — merged with the animated scale transform. */
  style?: StyleProp<ViewStyle>;
};

// Animate directly on Pressable so Uniwind's className is processed on the
// same node that owns the touch handler and layout styles.
const AnimatedPressable = Animated.createAnimatedComponent(Pressable) as React.ComponentType<
  Omit<PressableProps, 'style'> & {
    className?: string;
    style?: StyleProp<ViewStyle> | AnimatedStyle<StyleProp<ViewStyle>>;
    children?: ReactNode;
  }
>;

/** Purposeful press feedback: 120 ms in, 140 ms out. */
export function ScalePressable({
  children,
  className = '',
  style,
  onPressIn,
  onPressOut,
  ...props
}: ScalePressableProps) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      {...props}
      className={className}
      // Merge static layout styles with the animated transform.
      style={style ? [style, animatedStyle] : animatedStyle}
      onPressIn={(event) => {
        scale.value = withTiming(0.97, { duration: 120 });
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        scale.value = withTiming(1, { duration: 140 });
        onPressOut?.(event);
      }}
    >
      {children}
    </AnimatedPressable>
  );
}

/** Small entrance motion for dynamic card collections. */
export function CardEntrance({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Animated.View entering={FadeInDown.duration(260)} className={className}>
      {children}
    </Animated.View>
  );
}
