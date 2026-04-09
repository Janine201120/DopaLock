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
- Daily task checklist with photo proof requirement
- Blocked apps management (simulated blocking)
- Progress ring showing task completion
- Day streak system
- 30-day history / stats tracking
- Unlock screen when all tasks are complete

**State:** All state managed locally via AsyncStorage (no backend needed for MVP)

**Key files:**
- `artifacts/mobile/context/AppContext.tsx` — All app state (tasks, blocked apps, streak, history)
- `artifacts/mobile/app/(tabs)/index.tsx` — Tasks tab
- `artifacts/mobile/app/(tabs)/blocked.tsx` — Blocked apps management
- `artifacts/mobile/app/(tabs)/stats.tsx` — Progress/streak stats
- `artifacts/mobile/app/task/[id].tsx` — Task detail with camera/photo proof
- `artifacts/mobile/app/unlocked.tsx` — Celebration unlock screen
- `artifacts/mobile/constants/colors.ts` — Design tokens (indigo/navy theme)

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
