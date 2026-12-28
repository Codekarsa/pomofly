# Pomofly - Claude Code Guide

## Project Overview
Pomofly is an elegant Pomodoro timer app with task management, built with Next.js 14 and Firebase.

## Tech Stack
- **Framework:** Next.js 14.2.13 (App Router, static export)
- **UI:** React 18, TypeScript 5, Tailwind CSS 3.4
- **Components:** shadcn/ui + Radix UI
- **Backend:** Firebase (Auth, Firestore)
- **Hosting:** Cloudflare Pages (static export from `/out`)
- **AI:** Anthropic Claude SDK (task breakdown)
- **Testing:** Jest + React Testing Library

## Quick Commands
```bash
yarn dev          # Start dev server (localhost:3000)
yarn build        # Production build (static export to /out)
yarn test         # Run tests
yarn lint         # ESLint
```

## Project Structure
```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Home (Timer page)
│   ├── tasks/page.tsx     # Tasks management
│   ├── projects/page.tsx  # Projects management
│   ├── api/               # API routes
│   └── contexts/          # React contexts
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── PomodoroTimer.tsx # Main timer
│   ├── TaskList.tsx      # Task management
│   └── AppLayout.tsx     # App shell
├── hooks/                 # Custom hooks
│   ├── usePomodoro.ts    # Timer logic
│   ├── useTasks.ts       # Task CRUD
│   └── useProjects.ts    # Project CRUD
└── lib/
    ├── firebase.ts       # Firebase config
    └── utils.ts          # Utilities
```

## Key Patterns

### 1. Firebase Lazy Init (for SSG)
```typescript
// Skip init during build, init at runtime
const isServer = typeof window === 'undefined';
if (hasConfig) { /* init */ } else if (!isServer) { throw }
```

### 2. Timestamp-Based Timer
```typescript
// Prevents drift - uses Date.now() not intervals
const getRemainingTime = () => {
  const elapsed = Date.now() - timerStartedAt;
  return totalDuration - elapsed;
};
```

### 3. Custom Hooks for Data
```typescript
const { tasks, loading, error, addTask } = useTasks();
const { projects } = useProjects();
```

### 4. Firestore Queries (always filter by userId)
```typescript
const q = query(collection(db, "tasks"), where("userId", "==", user.uid));
```

## Code Conventions
- Use `useCallback` for callbacks passed to children
- Use `React.memo` for expensive components
- Use `useMemo` for filtered/sorted lists
- Always filter Firestore by `userId`
- Track analytics events for user actions
- Client components: add `'use client'` directive

## Working Rules

### Structure
- Keep the current layout: `src/app`, `src/components`, `src/hooks`, `src/lib`. Do not reorganize into feature folders.

### Code quality
- No `any` types and no `@ts-ignore` without a comment that says why.
- Handle errors explicitly. No empty or silent `catch` blocks.
- No leftover `console.log`, `TODO`, or commented-out code in a PR.
- Comment only non-obvious logic: the why, not the what.

### UI
- Use the existing shadcn/ui components and Tailwind tokens. Do not add new colors, spacing, or typography.
- Every data view handles loading (Skeleton, not a spinner), empty, and error states.

### Branches and pull requests
- Branch from the latest `main`: `feat/<short-description>`, `fix/<short-description>`, or `chore/<short-description>`.
- Never commit or push to `main`, and never merge. Cloudflare Pages builds every push: a merge to `main` deploys to production, and a pull request gets a preview URL. Firestore rules and indexes are not deployed automatically: after a change to `firestore.rules` or `firestore.indexes.json` is merged, Arief deploys them.
- PR body: What, How to test, Screenshots (for UI changes), and a link to the Notion task. A follow-up PR also links the PR it builds on.
- Keep the change as small as the task.

### Testing
- `yarn test`, `yarn lint`, and `yarn build` must pass before a PR is opened.
- Add or update Jest tests for the behavior the task changes.
- Playwright is not installed. Add an end-to-end test only when the task asks for one. QA does not run E2E by default.

## Environment Variables
```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
CLAUDE_API_KEY=
```

## Task Tracking
Tasks and the project brief live in Notion (Personal OS), not in this repo.
- Project brief: https://app.notion.com/p/444f77daeb64815f958fc7023095f9a9
- Work only on a task from the Personal OS Tasks database, and write the handoff on that task.

## Testing
```bash
yarn test                  # Run all tests
yarn test:watch           # Watch mode
yarn test:coverage        # Coverage report
```

Test files: `src/**/__tests__/*.test.ts(x)`
