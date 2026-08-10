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
