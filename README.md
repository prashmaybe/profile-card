# profile-card

Accessible **Profile Card** organism built for the [Boodoo Component Registry](https://boodooframework.com/registry/) using Boodoo semantic classes, `var(--boodoo-*)` tokens (automatic light/dark mode), and `haticons`.

## Installation

```bash
npx create-boodoo add profile-card
npx create-boodoo add profile-card --stack react
npx create-boodoo add profile-card --stack vue
npx create-boodoo add profile-card --stack react-native
```

## Included Stacks

- `html/profile-card.html` + `html/profile-card.css` — Semantic HTML & CSS with Boodoo tokens and `haticons`
- `js/profile-card.js` — Zero-dependency ES module for Follow/Following toggle, follower count updates, and `boodoo:profile-card-follow` event
- `react/ProfileCard.tsx` — Typed React component with Boodoo classes
- `vue/ProfileCard.vue` — Vue 3 `<script setup lang="ts">` component with controlled & uncontrolled follow state
- `react-native/ProfileCard.tsx` — React Native component using `StyleSheet.create` (no inline styles)
- `preview/index.html` — Standalone live preview of default and overlay variants with dark mode toggle

## Usage

### HTML + CSS + JS

```html
<link rel="stylesheet" href="./html/profile-card.css" />
<!-- Include markup from html/profile-card.html -->
<script type="module" src="./js/profile-card.js"></script>
```

### React

```tsx
import { ProfileCard } from './react/ProfileCard';

<ProfileCard
  name="Sophie Bennett"
  bio="Product Designer who focuses on simplicity & usability."
  avatarUrl="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80"
  followers={312}
  projects={48}
  variant="default"
/>
```

### Vue 3

```vue
<script setup lang="ts">
import ProfileCard from './vue/ProfileCard.vue';
</script>

<template>
  <ProfileCard
    name="Sophie Bennett"
    bio="Product Designer who focuses on simplicity & usability."
    avatar-url="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80"
    :followers="312"
    :projects="48"
    variant="overlay"
  />
</template>
```

### React Native

```tsx
import { ProfileCard } from './react-native/ProfileCard';

<ProfileCard
  name="Sophie Bennett"
  bio="Product Designer who focuses on simplicity & usability."
  avatarUrl="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80"
  followers={312}
  projects={48}
  dark
/>
```

## Live Preview

Open `preview/index.html` in a browser (via a local static server) to test both default and overlay variants, interactive Follow buttons, and light/dark mode switching.

## Registry Standards

- Zero external runtime dependencies
- No inline `style="..."` (Web) or `style={{ ... }}` (React Native)
- No inline `<svg>` icons — uses `haticons`
- Semantic HTML tags wrapping all text nodes
