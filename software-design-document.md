# Software Design Document (SDD) for LuminaTasks

**Document Title:** Software Design Document (SDD) – LuminaTasks PWA  
**Version:** 0  
**Date:** February 17, 2026  
**Author:** Willie  

#### 1 High-Level Architecture
LuminaTasks follows a modern full-stack TypeScript architecture centered on Next.js 16.1+ App Router. The frontend and backend live in a single monorepo codebase, eliminating traditional backend/frontend separation while maintaining perfect type safety end-to-end.

- **Presentation Layer**: React 19 Server Components (default) + minimal Client Components. shadcn/ui + Tailwind for all UI. TanStack Query for client-side data fetching and mutations.
- **Application Layer**: tRPC v11 for all API procedures (queries and mutations), with Zod for input/output validation. Server Actions used for simple optimistic mutations where tRPC overhead is unnecessary.
- **Domain Layer**: Prisma ORM with PostgreSQL as the single source of truth. Domain models are defined in the Prisma schema and extended via Prisma Client extensions where business logic is required.
- **Infrastructure Layer**: Vercel hosting, Supabase/Neon PostgreSQL, Serwist for Service Worker and offline capabilities, Auth.js for authentication.

Data flow is strictly unidirectional: Client → TanStack Query / Server Action → tRPC procedure → Prisma → PostgreSQL. On the return path, cached data is revalidated automatically via Next.js cache tags and TanStack Query invalidation.

Partial Prerendering is used on the main `/dashboard` route so the static shell (header, navigation) renders instantly while the dynamic task list streams in.

#### 2 Data Model (Prisma Schema – Core Excerpt)
```prisma
model User {
  id            String   @id @default(cuid())
  email         String   @unique
  name          String?
  tasks         Task[]
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

model Task {
  id          String   @id @default(cuid())
  title       String
  description String?
  dueDate     DateTime?
  priority    Priority @default(MEDIUM)
  status      Status   @default(NOT_STARTED)
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

enum Priority { LOW MEDIUM HIGH }
enum Status   { NOT_STARTED IN_PROGRESS COMPLETED }
```

IndexedDB schema (via Dexie.js) mirrors the Task model exactly for offline storage and sync queue.

#### 3 Folder Structure (Feature-Based, App Router)
```
src/
├── app/
│   ├── (auth)/          # login, register pages
│   ├── dashboard/       # main protected page with Partial Prerendering
│   ├── api/             # Route Handlers if needed
│   ├── manifest.ts      # PWA manifest
│   └── layout.tsx       # root layout with metadata & providers
├── components/          # shadcn/ui + custom (TaskCard, TaskForm, etc.)
├── lib/
│   ├── prisma.ts        # Prisma Client singleton
│   ├── trpc/            # tRPC router, procedures, context
│   └── utils.ts
├── server/              # Server Actions, auth config
├── types/               # shared global types
├── sw.ts                # Serwist service worker entry
└── db/                  # Prisma migrations, seed
```

#### 4 PWA & Offline Design
- **Manifest**: Generated via `app/manifest.ts` with dynamic icon support if extended later.
- **Service Worker**: Serwist configured in `next.config.ts` with `swSrc: "src/sw.ts"`. Strategies: CacheFirst for static assets, NetworkFirst for API calls, StaleWhileRevalidate for task list. Navigation fallback to `/offline` page. Background sync for pending mutations via Serwist’s background sync plugin.
- **Offline Storage & Sync**: Dexie.js database with a “pendingMutations” table. On online event, process queue and replay mutations via tRPC.
- **Install Prompt**: Custom hook that listens for `beforeinstallprompt` and shows a beautiful banner after two successful sessions.

#### 5 State Management & Data Fetching
- Server state: TanStack Query + tRPC React hooks.
- Local offline state: Dexie.js + Zustand for UI flags (isOffline, syncStatus).
- No global Redux-style store – all state is either server-fetched or locally persisted.

#### 6 Security & Quality Gates
- Auth middleware protects all `/dashboard/*` routes.
- Every tRPC procedure and Server Action is wrapped in try/catch with proper error responses.
- Pre-commit: Husky + lint-staged enforcing ESLint, Prettier, and TypeScript checks.
- CI: GitHub Actions runs Vitest, Playwright (including offline tests), and Lighthouse CI.
