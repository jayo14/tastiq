# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v54.0.0/ before writing any code.

# Tastiq UI Architecture

## Do not fight the framework

HeroUI Native is designed to work with Uniwind and Tailwind CSS v4. Follow its
official integration pattern: import the shared `global.css`, use Uniwind for
styling, include HeroUI Native styles, and mount `HeroUINativeProvider` at the
application root when HeroUI Native is installed.

For the design system, use central CSS variables and theme tokens in
`global.css`. This is the scalable Uniwind approach for Tastiq. Do not scatter
hard-coded colours, spacing, radii, or repeated `dark:` variants through
screens and components. Theme-aware semantic utilities such as
`bg-background`, `text-foreground`, and `border-border` should resolve through
those tokens.

Keep these concerns separate:

```text
                    TASTIQ
                       |
             +---------+---------+
             |                   |
        Design Tokens       Application State
             |                   |
       global.css          hooks / services
             |
          Uniwind
             |
      +------+------+
      |             |
   HeroUI        Custom Tastiq
   Native        Components
      |             |
      +------+
             |
           Screens
             |
       Expo Router
```

- HeroUI Native supplies accessible UI primitives.
- Uniwind supplies the Tailwind v4 styling and theme system.
- Custom Tastiq components express product identity and compose primitives.
- Screens compose components and route through Expo Router; they should not
  become the source of design tokens or reusable product UI.

Uniwind rules: use Tailwind v4 (`@import 'tailwindcss'`), configure tokens in
`global.css` rather than a `tailwind.config.js`, never use NativeWind APIs such
as `cssInterop`, and do not wrap React Native core components with
`withUniwind`.

## Animation system

Animations should feel premium: fast, smooth, subtle, and purposeful. Use
Reanimated when an interaction or state transition benefits from motion; do not
animate every element.

- Button press feedback: 100–150ms.
- Card transitions: 200–300ms.
- Screen transitions: 250–400ms.
- AI breathing: 2–4 seconds.
- Voice pulse: 1.5–2 seconds.

## Product foundations

- Use `AICharacter` for Tastiq AI states (`idle`, `listening`, `thinking`,
  `speaking`, `happy`, `error`). It is a brand character for AI and voice
  moments, not decoration for every screen.
- Use Lucide React Native only. Prefer stroke icons at 1.5–2px; do not mix icon
  families.
- Use Expo Router. Keep route groups focused on auth and signed-in app flows;
  preserve existing deep links when reorganizing routes.
- Keep UI state in components only when it is ephemeral. Put user, auth, taste,
  recommendations, chat, cart, order, favorites, location, and notifications
  state in dedicated hooks. Keep network access behind service contracts.
- Reuse `types/models.ts` for product domain types instead of duplicating
  ad-hoc data shapes in screens.

## Screen, performance, and reuse rules

- Auth-to-app transitions use a short fade; detail screens use the same
  250–400ms upward transition; bottom sheets slide up; dialogs fade with a
  slight scale. Chat and order status use purpose-built insertion/progress
  motion rather than animating whole screens.
- Use `FlatList` or FlashList for unbounded collections. `ScrollView` with a
  mapped list is only acceptable for small, fixed content groups.
- Memoize derived data and callbacks when lists or expensive children make it
  worthwhile. Use cached image components and bounded image sizes.
- Keep strict TypeScript: avoid `any`, split oversized screens into focused
  sections/components/hooks/services, and create a shared component whenever
  a UI pattern is likely to recur.

## Visual language rules

- New colors, type, radii, shadows, button/input styles, and spacing values
  must first be defined as design tokens in `global.css`; screens and
  components may only consume those shared tokens.
- Tastiq is a warm, dark food-discovery product, not a generic SaaS dashboard.
  Avoid repetitive rectangular card grids and uncustomized component-library
  visuals; use layout, atmosphere, hierarchy, and food imagery intentionally.
- HeroUI Native contributes accessible behavior and primitives only. Customize
  each use to Tastiq tokens: dark, warm-bordered inputs with orange focus;
  orange glowing rounded buttons; dark, subtly bordered cards; warm chips with
  orange active states; dark rounded sheets with a warm handle; and dark,
  subtly bordered dialogs with orange primary actions.

## Product quality bar

- Build a premium, cohesive food-discovery product, never a generic dashboard,
  chatbot, delivery clone, template, or collection of arbitrary components.
- Every screen and component must reinforce personal, taste-aware discovery:
  what to eat, where to eat, why it fits, and how Tastiq learned that fit.
- Major interactions require intentional loading, empty, error, disabled, and
  accessibility behavior. Use mock contracts when a backend is unavailable;
  keep UI state and service boundaries ready for a production backend.
- At the end of each implementation phase, report changed files, completed
  work, remaining work, dependency/configuration issues, and only checks that
  actually ran. Keep strict TypeScript and working routes throughout.

## Visual QA north star

- Preserve Tastiq’s near-black, warm-orange, cream, food-first visual DNA:
  atmosphere belongs behind content, and food or the user’s goal comes before
  metadata and decoration.
- Use the exact dark tokens in `global.css` for backgrounds, surfaces,
  typography, borders, and orange states. Avoid flat pages, excessive orange,
  blue/purple primary treatments, glass-heavy cards, huge shadows, tiny text,
  dashboard grids, generic chat UI, and template defaults.
- Before completing a screen, verify Tastiq identity, Figtree hierarchy,
  generous 16/20/24/32 spacing rhythm, rounded subtle-border cards, premium
  image treatment, restrained futuristic detail, and reuse of existing UI.
