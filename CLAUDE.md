# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A modern Task Management Dashboard built with React 19, TypeScript, Redux Toolkit, and Tailwind CSS. This is an internship assignment demonstrating proficiency in modern React development, state management, and responsive UI design.

## Development Commands

### Starting the Application
**IMPORTANT:** This application requires TWO servers running simultaneously:

```bash
# Terminal 1 - Start the mock API server (MUST run first)
bun run api

# Terminal 2 - Start the React development server
bun run dev
```

The app will be available at `http://localhost:5173` and the API at `http://localhost:3001`.

### Build & Production
```bash
bun run build         # TypeScript check + production build
bun run preview       # Preview production build at http://localhost:4173
```

### Code Quality
```bash
bun run lint          # Run ESLint checks
bun run lint:fix      # Auto-fix ESLint issues
bun run format        # Format code with Prettier
bun run format:check  # Check code formatting
bun run type-check    # Run TypeScript type checking
bun run sanity        # Run ALL checks: format → lint → type-check → build
```

**Always run `bun run sanity` before committing code.**

## Architecture & Key Design Patterns

### Feature-Based Architecture
Code is organized by feature (not file type) for better scalability:
```
src/
├── features/
│   ├── tasks/           # Everything task-related lives here
│   │   ├── api/         # API layer (tasks.api.ts)
│   │   ├── components/  # Task-specific components
│   │   ├── types/       # Task type definitions
│   │   └── tasksSlice.ts # Redux slice with async thunks
│   └── theme/
│       └── themeSlice.ts
```

**When adding new features:** Create a new feature directory with the same structure as `tasks/`.

### Redux Toolkit State Management

**Store Structure:**
```typescript
{
  tasks: {
    items: Task[],
    status: 'idle' | 'loading' | 'succeeded' | 'failed',
    error: string | null,
    filter: 'all' | 'pending' | 'completed',
    searchQuery: string
  },
  theme: {
    mode: 'light' | 'dark'
  }
}
```

**Key patterns:**
- **Async Thunks** (`createAsyncThunk`): All API operations automatically handle pending/fulfilled/rejected states
- **Typed Hooks** (`useAppDispatch`, `useAppSelector`): Located in `src/store/hooks.ts` - always use these instead of raw Redux hooks
- **Selectors**: Business logic for filtering/searching lives in selectors (e.g., `selectFilteredTasks`), not components
- **Immer Integration**: State updates look like mutations but are immutable thanks to Redux Toolkit's built-in Immer

### API Abstraction Layer

API calls are separated into `src/features/tasks/api/tasks.api.ts`:
```typescript
// Pure functions that return promises
export async function fetchTasksAPI(): Promise<Task[]>
export async function addTaskAPI(task: NewTaskInput): Promise<Task>
export async function updateTaskAPI(task: Task): Promise<Task>
export async function deleteTaskAPI(id: string | number): Promise<void>
```

**Why:** Easy to mock for testing, swap backends, or add auth headers later.

**Mock API:** JSON Server provides a full REST API from `db.json` - no backend coding required.

### Custom Hooks

**`useDebounce`** (`src/hooks/useDebounce.ts`):
- Delays value updates to prevent excessive re-renders and API calls
- Used in SearchBar with 300ms delay
- Generic implementation - reusable anywhere

## Tailwind CSS v4 Important Notes

**CRITICAL:** This project uses Tailwind CSS v4, which has different dark mode configuration than v3.

**Dark mode setup** (required in `src/styles/index.css`):
```css
@custom-variant dark (&:where(.dark, .dark *));
```

Without this CSS directive, dark mode classes won't be generated. This is NOT configured in `tailwind.config.js` like v3.

**Custom theme variables** are defined in CSS using `@theme { }` blocks, not in JavaScript config.

## Path Aliases

TypeScript path aliases are configured in both `tsconfig.json` and `vite.config.ts`:

```typescript
import { Task } from '@/features/tasks/types/task.types';
import { useAppDispatch } from '@/store/hooks';
import { DEBOUNCE_DELAYS } from '@/constants/api.constants';
```

Available aliases: `@/`, `@/components/`, `@/features/`, `@/store/`, `@/hooks/`, `@/types/`, `@/utils/`, `@/constants/`, `@/api/`, `@/styles/`, `@/assets/`

## Type Safety

**Strict TypeScript** is enabled in `tsconfig.json`:
- `strict: true`
- `noUncheckedIndexedAccess: true`
- `noUnusedLocals: true`
- `noUnusedParameters: true`

**Task type definition** (`src/features/tasks/types/task.types.ts`):
```typescript
export interface Task {
  id: string | number;
  title: string;
  status: 'pending' | 'completed';
}

export type TaskFilter = 'all' | 'pending' | 'completed';
```

## Component Patterns

### State Selection & Updates
```typescript
// ✅ CORRECT - Use typed hooks
import { useAppDispatch, useAppSelector } from '@/store/hooks';

const tasks = useAppSelector(selectFilteredTasks);
const dispatch = useAppDispatch();
dispatch(fetchTasks());

// ❌ WRONG - Don't use raw Redux hooks
import { useDispatch, useSelector } from 'react-redux';
```

### Filtering & Search
The `selectFilteredTasks` selector handles ALL filtering logic:
1. Applies status filter (all/pending/completed)
2. Applies search query (case-insensitive)

Components should NOT implement filtering logic - always use this selector.

### Async Operations
```typescript
// Components dispatch thunks, Redux handles loading states automatically
dispatch(addTask({ title, status: 'pending' }));
// No need to manually set loading=true/false
```

## Build Configuration

**Vite** (`vite.config.ts`):
- Code splitting: React/Redux are split into separate chunks for better caching
- esbuild minification (faster than terser)
- Path aliases match TypeScript config

**Output:**
- `dist/` directory
- Optimized for modern browsers (ES2020)
- Manual chunks: `react-vendor` and `redux-vendor`

## Common Development Tasks

### Adding a New Task Feature Component
1. Create component in `src/features/tasks/components/`
2. Import and use typed hooks from `@/store/hooks`
3. Use selectors from `tasksSlice.ts` for state access
4. Dispatch thunks for async operations

### Modifying the API
1. Update API functions in `src/features/tasks/api/tasks.api.ts`
2. Update corresponding async thunks in `tasksSlice.ts` if needed
3. Type definitions in `src/features/tasks/types/task.types.ts`

### Adding New State
1. Create new slice in `src/features/<feature-name>/<feature-name>Slice.ts`
2. Add reducer to store in `src/store/store.ts`
3. Create selectors in the slice file
4. Use typed hooks in components

### Testing Dark Mode Changes
1. Theme state is in Redux (`themeSlice.ts`)
2. DOM class is applied in `App.tsx` via `useEffect`
3. Theme persists to localStorage
4. Remember: Tailwind v4 requires `@custom-variant dark` in CSS

## Important Implementation Details

### Why Redux Toolkit Over Context API
- Better performance (selective re-renders)
- Redux DevTools for debugging
- Built-in async state management with `createAsyncThunk`
- More scalable for larger applications

### Debounced Search Implementation
- Local state updates immediately (instant visual feedback)
- `useDebounce` hook delays Redux update by 300ms
- Prevents excessive re-renders and potential API calls
- Cleanup function cancels pending timeouts

### JSON Server REST API
- Full CRUD operations available
- Auto-generates IDs for new tasks
- Supports query parameters: `?status=pending`, `?q=search`, `?_sort=title`
- Data persists to `db.json` file

## Package Manager

This project uses **Bun** (not npm/yarn):
- 10-20x faster than npm
- Compatible with npm packages
- Commands: `bun install`, `bun run <script>`
- Lock file: `bun.lockb`

If Bun is not available, the project can run with Node.js >= 18.x using npm/yarn, but scripts in package.json reference `bun`.

## Project-Specific Constraints

- This is an internship assignment - maintain clean, readable code
- No authentication system (out of scope)
- Single-page application (no routing needed currently)
- Mock API only (JSON Server, not a real backend)
- Mobile-first responsive design is required
