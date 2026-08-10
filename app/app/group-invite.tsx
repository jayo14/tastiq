import { router } from 'expo-router';
import { ArrowLeft, Copy, Link, Share2, UserPlus } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { Surface, TastiqButton } from '@/components/ui/tastiq';

const INVITE_LINK = 'tastiq.app/group/friday-crew-xk7';

const suggestions = [
  { id: '1', name: 'John Adeyemi', username: '@john.a', initial: 'J' },
  { id: '2', name: 'Sarah Eke', username: '@sarah.e', initial: 'S' },
  { id: '3', name: 'David Obi', username: '@david.o', initial: 'D' },
];

export default function GroupInviteScreen() {
  const [query, setQuery] = useState('');
  const [invited, setInvited] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleInvite = (id: string) =>
    setInvited((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-5 pb-12 pt-16"
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-row items-start gap-4">
        <Pressable
          accessibilityLabel="Back"
          onPress={() => router.back()}
          className="mt-1 h-11 w-11 items-center justify-center rounded-full border border-border bg-surface"
        >
          <ArrowLeft size={20} color="#F8F4F1" />
        </Pressable>
        <View className="flex-1">
          <Text className="font-bold text-[30px] leading-[36px] text-foreground">Invite people</Text>
          <Text className="mt-1 text-sm text-foreground-muted">
            Add your group so Tastiq can read everyone's taste.
          </Text>
        </View>
      </View>

      {/* Share link */}
      <View className="mt-9">
        <Text className="mb-3 font-semibold text-base text-foreground">Share a link</Text>
        <View className="flex-row items-center gap-3 rounded-xl border border-border bg-surface p-4">
          <Link size={18} color="#8D827B" />
          <Text className="flex-1 text-sm text-foreground-secondary" numberOfLines={1}>{INVITE_LINK}</Text>
          <Pressable
            accessibilityLabel="Copy link"
            onPress={copyLink}
            className="rounded-lg bg-primary/15 px-3 py-1.5"
          >
            <Text className="font-semibold text-xs text-primary-300">
              {copied ? 'Copied!' : 'Copy'}
            </Text>
          </Pressable>
        </View>
        <View className="mt-3 flex-row gap-3">
          <Pressable className="flex-1 flex-row items-center justify-center gap-2 rounded-xl border border-border bg-surface-3 py-3">
            <Share2 size={16} color="#FFA052" />
            <Text className="font-semibold text-sm text-foreground-secondary">Share</Text>
          </Pressable>
        </View>
      </View>

      {/* Search contacts */}
      <View className="mt-8">
        <Text className="mb-3 font-semibold text-base text-foreground">Add by username</Text>
        <View className="h-12 flex-row items-center gap-2 rounded-xl border border-border bg-surface px-4">
          <UserPlus size={17} color="#8D827B" />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search name or @username"
            placeholderTextColor="#8D827B"
            className="flex-1 text-base text-foreground"
          />
        </View>
      </View>

      {/* Suggested contacts */}
      <View className="mt-6">
        <Text className="mb-3 font-semibold text-sm text-foreground-muted">SUGGESTED</Text>
        <Surface>
          {suggestions
            .filter((s) =>
              !query || s.name.toLowerCase().includes(query.toLowerCase()) ||
              s.username.includes(query.toLowerCase())
            )
            .map((person, index) => {
              const isInvited = invited.includes(person.id);
              return (
                <View
                  key={person.id}
                  className={`flex-row items-center gap-3 p-4 ${index < suggestions.length - 1 ? 'border-b border-border' : ''}`}
                >
                  <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                    <Text className="font-bold text-sm text-primary-300">{person.initial}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="font-semibold text-base text-foreground">{person.name}</Text>
                    <Text className="mt-0.5 text-sm text-foreground-muted">{person.username}</Text>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => toggleInvite(person.id)}
                    className={`rounded-pill border px-4 py-2 ${isInvited ? 'border-primary bg-primary' : 'border-border bg-surface-3'}`}
                  >
                    <Text className={`font-semibold text-xs ${isInvited ? 'text-background' : 'text-foreground-secondary'}`}>
                      {isInvited ? 'Added' : 'Add'}
                    </Text>
                  </Pressable>
                </View>
              );
            })}
        </Surface>
      </View>

      <TastiqButton
        title={invited.length > 0 ? `Continue with ${invited.length + 1} people` : 'Skip for now'}
        className="mt-9"
        onPress={() => router.push('/group-members' as never)}
      />
    </ScrollView>
  );
}
