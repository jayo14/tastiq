import { router } from 'expo-router';
import { ArrowLeft, ChevronRight, MessageCircle, ChevronDown } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Surface, TastiqButton } from '@/components/ui/tastiq';

const faqs = [
  { q: 'How does Tastiq recommend meals?', a: 'Tastiq builds a taste profile from your orders, ratings, and preferences. Every recommendation is scored against your profile and explained in plain language.' },
  { q: 'Can I change my delivery address after ordering?', a: 'You can update your address within 2 minutes of placing an order. After that, contact support.' },
  { q: 'How do I join a group order?', a: 'Ask the group creator to share their invite link, or accept a notification if they added you by username.' },
  { q: 'What payment methods are supported?', a: 'Mastercard, Visa, Verve, bank transfer via Paystack, and USSD for most Nigerian banks.' },
  { q: 'How do I reset my taste profile?', a: 'Go to Taste Profile → Edit → scroll to the bottom. Your new choices take effect immediately.' },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => setOpen((v) => !v)}
      className="border-b border-border last:border-b-0 p-4"
    >
      <View className="flex-row items-center justify-between gap-3">
        <Text className="flex-1 font-semibold text-base text-foreground">{q}</Text>
        <ChevronDown
          size={18}
          color="#8D827B"
          style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }}
        />
      </View>
      {open && <Text className="mt-3 text-sm leading-5 text-foreground-secondary">{a}</Text>}
    </Pressable>
  );
}

export default function HelpScreen() {
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pb-12 pt-16">
      <View className="flex-row items-center gap-4 mb-9">
        <Pressable
          onPress={() => router.back()}
          className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
        >
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <Text className="font-bold text-[28px] text-foreground">Help</Text>
      </View>

      <TastiqButton
        title="Chat with support"
        onPress={() => {}}
      />

      <Text className="mt-9 mb-3 font-semibold text-sm text-foreground-muted">FREQUENTLY ASKED</Text>
      <Surface>
        {faqs.map((faq) => (
          <FAQItem key={faq.q} q={faq.q} a={faq.a} />
        ))}
      </Surface>

      <View className="mt-8 rounded-xl border border-border bg-surface p-4">
        <Text className="font-semibold text-base text-foreground">Still need help?</Text>
        <Text className="mt-1 text-sm text-foreground-muted">
          Reach us at support@tastiq.app or via the chat above.
        </Text>
      </View>
    </ScrollView>
  );
}
