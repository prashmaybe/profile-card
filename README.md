# profile-card

Accessible **Profile Card** organism built for the [Boodoo Component Registry](https://boodooframework.com/registry/) using Boodoo semantic classes, `var(--boodoo-*)` tokens (automatic light/dark mode), and `haticons`.

## Installation

```bash
npx create-boodoo add profile-card
npx create-boodoo add profile-card --stack react
npx create-boodoo add profile-card --stack react-native
```

## Included Stacks

- `html/profile-card.html` — Semantic HTML with Boodoo classes and `haticons`
- `react/ProfileCard.tsx` — Typed React component with Boodoo classes
- `react-native/ProfileCard.tsx` — React Native component using `StyleSheet.create` (no inline styles)

## Publishing to the Registry

```bash
npx create-boodoo login
npx create-boodoo whoami
npx create-boodoo publish
```

## Registry Standards

- Zero external runtime dependencies
- No inline `style="..."` (Web) or `style={{ ... }}` (React Native)
- No inline `<svg>` icons — uses `haticons`
- Semantic HTML tags wrapping all text nodes
