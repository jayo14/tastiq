import { ReactNode, useEffect, useState } from 'react';
import { Modal, Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInUp, SlideOutDown } from 'react-native-reanimated';

type BottomSheetProps = {
  children: ReactNode;
  onClose: () => void;
  visible: boolean;
};

const EXIT_DURATION = 200;

/** Shared bottom sheet with an animated backdrop and a 260ms upward entrance. */
export function BottomSheet({ visible, onClose, children }: BottomSheetProps) {
  const [mounted, setMounted] = useState(visible);

  useEffect(() => {
    if (visible) {
      setMounted(true);
      return undefined;
    }

    const timeout = setTimeout(() => setMounted(false), EXIT_DURATION);
    return () => clearTimeout(timeout);
  }, [visible]);

  if (!mounted) return null;

  return (
    <Modal visible animationType="none" transparent onRequestClose={onClose}>
      {visible ? (
        <Animated.View entering={FadeIn.duration(180)} exiting={FadeOut.duration(140)} className="flex-1 justify-end bg-background/70">
          <Pressable accessibilityLabel="Close sheet" className="absolute inset-0" onPress={onClose}/>
          <Animated.View entering={SlideInUp.duration(260)} exiting={SlideOutDown.duration(EXIT_DURATION)} className="max-h-[88%] rounded-t-3xl border-t border-border bg-surface px-5 pb-8 pt-4">
            <View accessibilityElementsHidden className="mb-4 h-1 w-10 self-center rounded-pill bg-primary/45" />
            {children}
          </Animated.View>
        </Animated.View>
      ) : null}
    </Modal>
  );
}
