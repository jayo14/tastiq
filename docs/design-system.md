# Tastiq design system

Tastiq is a personalized food-discovery product. Its visual language is dark,
warm, and spacious: it should make a recommendation feel considered rather
than make a catalogue feel dense.

## Tokens

Tokens live in `app/global.css`. Use semantic token utilities (`bg-surface`,
`text-foreground`, `border-border`) in screens and components; add new visual
decisions there before using them.

| Area | Tokens | Intent |
| --- | --- | --- |
| Background | `background`, `surface`, `surface-2`, `surface-3` | Layer near-black warmth without grey dashboard panels. |
| Brand | `primary`, `primary-300` through `primary-700` | Orange actions, match cues, and restrained highlights. |
| Text | `foreground`, `foreground-secondary`, `foreground-muted`, `foreground-disabled` | Clear hierarchy on dark surfaces. |
| Borders | `border`, `border-strong`, `border-active` | Quiet separation and warm focus. |
| Supporting | `cream`, `peach`, `brown` | Illustration and brand atmosphere only. |

Dark is the default product theme. Light tokens are maintained as a complete
parallel theme and must receive visual QA before exposing a light-mode setting.

## Typography

Figtree is the only font family. Use the registered weights from `global.css`:
regular, medium, semibold, bold, and extrabold. Screen titles use the large
30px/36px treatment; section titles are 20px/26px; body copy is 16px with
comfortable leading. Prefer hierarchy and whitespace to excessive labels.

## Spacing, radius, and elevation

Use Tailwind spacing utilities plus the named `spacing-18` token for large
72px separation. Radii are `sm` (10), `md` (14), `lg` (18), `xl` (24), `2xl`
(28), and `pill`. Use `shadow-glow` only for primary actions and featured AI
moments; use `shadow-warm` sparingly. Cards rely primarily on a subtle border,
not elevation.

## Components

- `Screen` applies safe-area, keyboard, background, and ambient defaults.
- `TastiqButton` is the flexible branded button. Prefer `title`, `onPress`,
  `loading`, `disabled`, and `variant`; `label` remains a temporary migration
  alias. `PrimaryButton`, `SecondaryButton`, and `GhostButton` cover common
  actions.
- `Surface`, `GradientCard`, `FoodCard`, and `RestaurantCard` are the card
  vocabulary. Do not recreate their visual shell in screens.
- `Chip`, `SectionHeader`, `MatchScore`, and `IconButton` keep repeated
  controls consistent. Prefer `SectionHeader`'s `actionLabel` and `onAction`,
  and `AIMessage`'s explicit `role` and `content` props.
- `BottomSheet`, `ChatMessage`, and `OrderProgress` own their respective
  motion patterns.

Inputs are dark surfaces with warm borders and orange focus. Sheets and dialogs
use a dark surface, subtle border, rounded top/corners, and orange primary
action. HeroUI Native is mounted at the app root for accessibility and overlay
behavior, but custom Tastiq components remain the visual source of truth.

## Motion

Use Reanimated for purposeful feedback: press 100–150ms, card 200–300ms,
screen 250–400ms, AI breathing 2–4s, and voice pulse 1.5–2s. Auth-to-app uses
a fade, detail screens rise subtly, sheets slide upward, dialogs fade/scale,
chat messages insert, and order progress animates. Avoid decorative motion on
every element.

## Screen patterns

Discovery screens lead with the user’s intent: what to eat, where to eat, and
why it fits. Food photography and match explanation carry the hierarchy;
rectangular card grids do not. Long collections use `FlatList`/FlashList;
small, fixed rails may use horizontal `ScrollView`.

## Design principles

1. Explain the match, not just the item.
2. Keep the UI minimal, warm, and food-led.
3. Reuse components and semantic tokens before making new markup or values.
4. Preserve accessibility: labels, contrast, touch targets, empty/loading/error
   states, and keyboard/safe-area behavior are part of completion.

## Visual QA checklist

Before completing a screen, confirm that the background remains near-black with
restrained orange atmosphere behind content; Figtree establishes a readable,
spacious hierarchy; food or the user goal appears before supporting metadata;
orange is an accent rather than a fill color; cards use the shared 18–24px
rounded dark-surface treatment; borders are quiet; and imagery is realistic,
warm, and not overlaid excessively. AI or orbital treatments belong to AI,
voice, onboarding, and state moments—not ordinary product screens.

Reject purple/blue primary treatments, glass-heavy surfaces, oversized shadows,
tiny text, generic dashboard grids, generic chatbot bubbles, visual clutter,
and any uncustomized library default. The finished screen should feel like a
warm, intelligent food product: “Spotify Discover Weekly, but for food.”
