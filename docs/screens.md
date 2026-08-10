# Tastiq screen inventory

Every implemented route below should receive type/lint, navigation, safe-area,
keyboard, small/large-device, Android/iOS, theme, state, and accessibility QA
before it is marked complete.

| Route | Screen | Product purpose |
| --- | --- | --- |
| `/splash` | Splash | Establishes the orange AI-led brand entry. |
| `/onboarding` | Onboarding | Explains personalized food discovery and collects initial intent. |
| `/login` | Login | Returns a user to their taste journey. |
| `/signup` | Sign up | Creates a new Tastiq account. |
| `/forgot-password` | Forgot password | Starts credential recovery. |
| `/verify-code` | Verify code | Confirms a recovery or account code. |
| `/reset-password` | Reset password | Completes credential recovery. |
| `/auth-success` | Authentication success | Confirms sign-in, recovery, or account creation before the next step. |
| `/taste-setup` | Taste setup | Collects preferences used by recommendations. |
| `/(tabs)` | Home | Answers “what should I eat?” with AI-guided personalized picks. |
| `/(tabs)/discover` | Discover | Surfaces nearby, trending, and taste-aligned choices. |
| `/(tabs)/assistant` | Tastiq AI | Conversational food-decision assistant. |
| `/(tabs)/orders` | Orders | Shows current order state and past orders. |
| `/(tabs)/profile` | Profile | Presents taste profile and account shortcuts. |
| `/voice` | Voice AI | Voice-first recommendation interaction. |
| `/search` | Search | Searches meals, restaurants, and recipes with virtualized results. |
| `/restaurant/[id]` | Restaurant detail | Explains restaurant fit and exposes popular meals. |
| `/meal/[id]` | Meal detail | Explains meal fit and starts an order. |
| `/recipes` | Recipes | Curated cooking inspiration. |
| `/recipe/[id]` | Recipe detail | Recipe ingredients, steps, and sourcing action. |
| `/favorites` | Favorites | Saved personalized meals, restaurants, and recipes. |
| `/group` | Group dining | Finds a food compromise across tastes. |
| `/group-invite` | Group invite | Invites people into group dining. |
| `/checkout` | Checkout | Confirms delivery, payment, and order total. |
| `/feedback` | Feedback | Collects order feedback. |
| `/location` | Location | Selects the delivery/discovery location. |
| `/notifications` | Notifications | Shows relevant taste and order updates. |
| `/settings` | Settings | Manages preferences and account controls. |
| `/modal` | Modal | Shared transparent-modal route for dialog behavior. |
| `/design-system` | Design-system demo | Internal visual inspection of tokens, components, and states. |

## QA status

The UI has passed static TypeScript and lint checks. Device, platform, keyboard,
theme-toggle, and visual-reference validation still need an interactive Expo QA
pass; record results here when each screen is tested.
