# Tailwind Theming Skill

## Overview
Custom theming with Tailwind CSS v4 for the two-tone theme system.

## CSS Variables Setup
```css
/* src/styles/globals.css */
@theme {
  --color-primary: var(--primary);
  --color-secondary: var(--secondary);
  --color-accent: var(--accent);
  --color-surface: var(--surface);
  --color-surface-hover: var(--surface-hover);
}

:root {
  --primary: #6366f1;
  --secondary: #8b5cf6;
  --accent: #06b6d4;
  --background: #ffffff;
  --surface: #f8fafc;
  --text: #0f172a;
}

[data-theme="dark"] {
  --primary: #818cf8;
  --secondary: #a78bfa;
  --accent: #22d3ee;
  --background: #0f172a;
  --surface: #1e293b;
  --text: #f1f5f9;
}
```

## Tailwind Config
```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(var(--primary) / <alpha-value>)',
        secondary: 'rgb(var(--secondary) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, var(--primary), var(--secondary))',
        'gradient-accent': 'linear-gradient(135deg, var(--secondary), var(--accent))',
      },
    },
  },
}
```

## Utility Classes
```css
/* Glassmorphism */
.glass {
  @apply bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl;
}

[data-theme="dark"] .glass {
  @apply bg-black/10 border-white/10;
}

/* Gradient Text */
.gradient-text {
  @apply bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent;
}

/* Two-Tone Button */
.btn-primary {
  @apply bg-gradient-to-r from-primary to-secondary text-white 
         hover:shadow-lg hover:shadow-primary/25 transition-all duration-300;
}
```

## Theme Toggle Implementation
```typescript
// Using CSS variables for dynamic theming
document.documentElement.setAttribute('data-theme', themeName)

// Tailwind picks up changes automatically
<div className="bg-surface text-text">
  Content adapts to theme
</div>
```

## Animation Utilities
```css
/* Hover effects */
.hover-lift {
  @apply transition-all duration-300 hover:-translate-y-1 hover:shadow-xl;
}

/* Shimmer loading */
.shimmer {
  @apply bg-gradient-to-r from-surface via-surface-hover to-surface 
         bg-[length:200%_100%] animate-shimmer;
}
```

## Responsive Design
```typescript
// Mobile-first approach
<div className="
  p-4           {/* Mobile */}
  md:p-6        {/* Tablet */}
  lg:p-8        {/* Desktop */}
  xl:p-12       {/* Large desktop */}
">
```
