# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Mobile**: Expo (React Native) with Expo Router

## Artifacts

### FocusLock (Mobile App)
- **Location**: `artifacts/mobile/`
- **Type**: Expo (React Native) mobile-first app
- **Purpose**: Productivity app that blocks distracting apps until daily tasks are completed

**Features:**
- Daily task checklist with optional photo proof (camera on native, image library on web)
- Blocked apps grid view — each app has a progress ring that fills with task completion
- Task icons auto-detected from keywords in **English AND German**: bed/bett→🌙moon, exercise/sport→⚡activity, kochen→☕coffee, putzen/wäsche→💨wind, lesen→📖book-open, etc. — 18 categories
- Icon picker in AddTaskSheet: auto-suggests icon while typing, 15 manual options in a scrollable row
- Visual task cards: colored rounded-square icon bubble (acts as checkbox) + title + photo thumbnail
- Color-coded progress ring: red (0%) → orange (<50%) → amber (<100%) → green (100%)
- Day streak system with automatic daily reset
- Level system: Beginner → Consistent (7d) → Discipline Mode (21d) → Unstoppable (60d)
- Reward system: milestones at **4/7/14/30 days** (exact pattern, repeating) unlock boosts, titles, and themes
- **Task difficulty + points**: Easy=1pt, Medium=2pt, Hard=3pt — predefined, shown as badge on task cards; picker in AddTaskSheet replaces photo toggle
- **Evening planning gate**: Tracks `eveningPlanDate` — auto-set when ≥3 tasks exist during 18:00-05:59 window; EveningGate fullscreen overlay when no plan detected on daily reset
- **Points system**: `dailyPoints` + `totalPoints` tracked; friend leaderboard & DuelCard sorted by `weeklyPoints` (7-day competition); points shown in hero card
- **Reward boosts updated**: `extra_time`→`easy_mode` (reduce tasks to 2), `second_chance`→`cheat_day` (all done at 50% pts)
- **Complete theme system** with 13 themes — locked/unlocked via streak milestones + reward system:
  - **Floral** 🌸: beige bg, lavender primary, sage accent — petal decorations
  - **Black Forest** 🌲: deep dark green bg `#0e1a12`, glowing green primary — dark mode
  - **Spring** 🌷: fresh mint bg `#f0fdf4`, green primary `#16a34a` — replaces Classic
  - **Fruity** 🍓: light red/pink, fruity accent colors
  - **Clean Girl** ✨: warm gold aesthetic, cream cards
  - **Ocean** 🌊: blue gradient bg, aqua/sky/deep blue cards
  - **Space** 🌌: deep dark cosmic `#0f0520` bg, purple primary — dark mode
  - **Minimal Dark** 🌑: pure dark grey bg, clean no-decorations
  - **Autumn** 🍂: warm amber & falling leaves
  - **Summer** ☀️: sunburst rays, yellow/blue/peach cards
  - **Sunset** 🌅: orange→pink→purple gradient bands
  - **Candy** 🍬: playful pink bubbles, multicolor cards
  - **Boys** 🧢: cool blue/grey/green tones — replaces Christmas
- **Multi-language system**: English + German (Deutsch) support via `LanguageContext`; language toggle in Rewards screen with 🇬🇧/🇩🇪 flag buttons; 70+ translated keys covering all screens; persisted to AsyncStorage
- **ThemeBackground**: decorative SVG flowers with real petals (Floral, using Ellipse elements rotated around center) or leaf clusters (Forest) rendered at corners as low-opacity background
- **Progress screen**: Shows "Screen time this week" (estimated from unlocked days) instead of "Success Rate"; "0% Success Rate" has been removed
- **Micro-interactions**: sparkle particle burst (Floral) or glow ring pulse (Forest) on task completion
- **Per-theme border radius**: Floral=22, Forest=12, others=8–20
- **Theme Store** in Settings: 2-column card grid with colored preview bar, active state (glow + colored bg), Free/Available/Locked/Soon status badges; floral & forest appear first
- **Quick theme switcher** in Settings: one-tap color swatches for all unlocked themes
- **Level system** with XP progress bar: Beginner → Consistent → Discipline Mode → Unstoppable
- **Dynamic reward intervals**: short (2-5d), medium (7-14d), long (18-25d), rare (30d+) with randomized reward pool
- **4 boost types**: Task Skip, Streak Shield, Extra Time, Second Chance — earned as rewards
- **Reward reveal system**: mystery gift box → tap to reveal → claim animation
- **Weekly 7-day competition**: compare streak with friends, win surprise boost reward
- **Upcoming rewards section**: shows next 3 rewards with days-remaining countdown
- 30-day dot calendar showing daily success/failure
- Friends leaderboard (manually entered, local data)
- Motivational toast messages when tasks are completed
- Unlock screen when all tasks are complete

**State:** All state managed locally via AsyncStorage (no backend needed for MVP)

**Key files:**
- `artifacts/mobile/context/ThemeContext.tsx` — Theme state + persistence (must wrap AppProvider)
- `artifacts/mobile/context/AppContext.tsx` — All app state (tasks, blocked apps, streak, friends, rewards)
- `artifacts/mobile/constants/colors.ts` — 13 theme palettes; `THEME_RADII` per-theme border radius; `ThemeVariant` type
- `artifacts/mobile/components/ThemeBackground.tsx` — Decorative SVG background: flowers (floral) or leaf clusters (forest)
- `artifacts/mobile/hooks/useColors.ts` — Returns current theme palette via ThemeContext
- `artifacts/mobile/app/_layout.tsx` — Root layout: ThemeProvider → ErrorBoundary → AppProvider
- `artifacts/mobile/app/(tabs)/index.tsx` — Tasks tab (progress ring, task cards, FAB)
- `artifacts/mobile/app/(tabs)/blocked.tsx` — Blocked apps grid with per-app progress rings
- `artifacts/mobile/app/(tabs)/stats.tsx` — Progress tab (streak hero, stats, calendar, leaderboard)
- `artifacts/mobile/app/(tabs)/settings.tsx` — Theme picker + rewards display
- `artifacts/mobile/app/task/[id].tsx` — Task detail with camera/photo proof
- `artifacts/mobile/app/unlocked.tsx` — Celebration unlock screen
- `artifacts/mobile/components/RewardPopup.tsx` — Animated reward modal
- `artifacts/mobile/components/MotivationToast.tsx` — Animated completion toast
- `artifacts/mobile/components/ProgressRing.tsx` — SVG ring with dynamic color

**Important architecture note:** `ThemeProvider` MUST be the outermost wrapper (above `ErrorBoundary`) because `ErrorFallback` calls `useColors()` which depends on `ThemeContext`.

### API Server
- **Location**: `artifacts/api-server/`
- **Type**: Express 5 REST API

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
