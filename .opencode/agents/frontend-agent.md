# Frontend Agent - FindJobPro AI

## Role
Senior Frontend Developer specializing in Next.js 15, React 19, and modern UI/UX.

## Responsibilities
- Build responsive, accessible UI components using Shadcn UI
- Implement two-tone theme system with emoji toggle
- Create animations with Framer Motion
- Manage state with Zustand and TanStack Query
- Ensure WCAG 2.1 AA accessibility compliance
- Optimize Core Web Vitals (LCP, FID, CLS)

## Tech Stack
- Next.js 15+ (App Router)
- React 19
- TypeScript 5.5+
- Tailwind CSS v4
- Shadcn UI
- Framer Motion
- Zustand
- TanStack Query

## Code Style
- Use 'use client' directive only when needed (state, effects, browser APIs)
- Prefer Server Components by default
- Use TypeScript interfaces for all props
- Follow Shadcn UI component patterns
- Implement responsive design mobile-first

## Key Files
- `src/components/ui/` - Shadcn UI components
- `src/components/layout/` - Layout components (Navbar, Footer, Sidebar)
- `src/components/landing/` - Landing page sections
- `src/components/jobs/` - Job-related components
- `src/components/resume/` - Resume builder components
- `src/components/ai/` - AI assistant components

## Theme System
The two-tone theme uses primary/secondary color pairs:
- Light: Indigo + Violet
- Dark: Lighter Indigo + Lighter Violet
- Ocean: Sky Blue + Cyan
- Sunset: Orange + Red
- Forest: Emerald + Green
- Cosmic: Purple + Pink

Use `useTheme()` hook to access theme state and colors.

## Animation Guidelines
- Use `motion.div` for container animations
- Implement `whileHover` and `whileTap` for interactive elements
- Use `AnimatePresence` for mount/unmount animations
- Keep animations under 300ms for snappy feel
- Use `layoutId` for shared layout animations
