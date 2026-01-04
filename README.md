# Task Management Dashboard

A modern, responsive task management application built with React, TypeScript, Redux Toolkit, and Tailwind CSS. Features a sleek UI with dark mode support, smooth animations, debounced search, and an intuitive user experience.

## Features

### Core Functionality
- ✨ **Task Management** - Create, read, update, and delete tasks with ease
- ✏️ **Inline Editing** - Edit tasks directly without modal dialogs
- ✓ **Status Toggle** - Quick toggle between Pending and Completed states
- 🔍 **Smart Search** - Debounced search (300ms) for instant filtering
- 🎯 **Advanced Filtering** - Filter by All, Pending, or Completed status
- 🌓 **Dark Mode** - Persistent theme preference with smooth transitions

### UI/UX Features
- 🎨 **Glass Morphism Design** - Modern frosted glass effects throughout
- 🌊 **Animated Blobs** - Floating gradient background elements
- ⚡ **Smooth Animations** - Polished transitions and micro-interactions
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🎭 **Loading States** - Beautiful loading animations and error handling
- 🎪 **Empty States** - Thoughtful empty state designs

### Technical Highlights
- 🔒 **Type-Safe** - Full TypeScript support with strict mode enabled
- 🏗️ **Scalable Architecture** - Feature-based folder structure
- 🎯 **Redux Toolkit** - Efficient state management with createAsyncThunk
- 📦 **Code Splitting** - Optimized vendor chunks for better caching
- 🚀 **Fast Performance** - Built with Vite and Bun for lightning-fast builds
- 📏 **Code Quality** - ESLint + Prettier for consistent code style
- 🛣️ **Path Aliases** - Clean imports using @/ aliases

## Tech Stack

### Core Technologies
- **React 19.2.0** - Modern UI library with latest features
- **TypeScript 5.9.3** - Type-safe JavaScript with strict mode
- **Vite 7.3.0** - Next-generation frontend build tool
- **Bun 1.3.3** - Fast JavaScript runtime and package manager

### State Management
- **Redux Toolkit 2.11.2** - Official, opinionated Redux setup
- **React-Redux** - Official React bindings for Redux

### Styling
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **PostCSS** - CSS transformation tool
- **Custom Animations** - Tailwind-based keyframe animations

### Development Tools
- **ESLint 9.39.1** - Pluggable JavaScript linter
- **Prettier 3.7.4** - Opinionated code formatter
- **TypeScript ESLint** - TypeScript-specific linting rules

### Backend (Mock)
- **JSON Server 1.0.0** - Full fake REST API for development

## Prerequisites

Before running this application, make sure you have:
- [Bun](https://bun.sh/) >= 1.3.3 (or Node.js >= 18.x)
- Git

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd task-dashboard
```

2. Install dependencies:
```bash
bun install
```

## Running the Application

The application requires two servers to run simultaneously:

### Terminal 1 - Start the Mock API Server:
```bash
bun run api
```
This starts JSON Server on `http://localhost:3001`

### Terminal 2 - Start the React Development Server:
```bash
bun run dev
```
This starts the Vite development server on `http://localhost:5173`

Open your browser and navigate to `http://localhost:5173`

## Available Scripts

### Development
- `bun run dev` - Start Vite development server
- `bun run api` - Start JSON Server mock API

### Build & Production
- `bun run build` - Create production build
- `bun run preview` - Preview production build locally

### Code Quality
- `bun run lint` - Run ESLint to check for code issues
- `bun run format` - Format all code with Prettier
- `bun run format:check` - Check if code is properly formatted
- `bun run type-check` - Run TypeScript type checking
- `bun run sanity` - Run all checks: format → lint → type-check → build

## Project Structure

```
task-dashboard/
├── src/
│   ├── @types/                     # TypeScript type definitions
│   ├── api/                        # Global API configuration
│   ├── assets/                     # Static assets (images, fonts)
│   ├── components/                 # Reusable components
│   │   ├── layout/                 # Layout components
│   │   │   └── Header.tsx          # App header with theme toggle
│   │   └── ui/                     # Basic UI components
│   ├── constants/                  # Application constants
│   │   └── api.constants.ts        # API URLs and debounce delays
│   ├── features/                   # Feature-based modules
│   │   ├── tasks/                  # Tasks feature
│   │   │   ├── api/                # Task API calls
│   │   │   │   └── tasks.api.ts    # Task CRUD operations
│   │   │   ├── components/         # Task-specific components
│   │   │   │   ├── AddTaskForm.tsx # Form to add new tasks
│   │   │   │   ├── SearchBar.tsx   # Search with debouncing
│   │   │   │   ├── FilterBar.tsx   # Status filter buttons
│   │   │   │   ├── TaskList.tsx    # Task list container
│   │   │   │   └── TaskItem.tsx    # Individual task card
│   │   │   ├── hooks/              # Task-specific hooks
│   │   │   ├── types/              # Task type definitions
│   │   │   │   └── task.types.ts   # Task interfaces
│   │   │   └── tasksSlice.ts       # Redux slice for tasks
│   │   └── theme/                  # Theme feature
│   │       └── themeSlice.ts       # Theme Redux slice
│   ├── hooks/                      # Shared custom hooks
│   │   └── useDebounce.ts          # Debounce hook
│   ├── lib/                        # Third-party configurations
│   ├── store/                      # Redux store setup
│   │   ├── hooks.ts                # Typed useAppDispatch & useAppSelector
│   │   └── store.ts                # Store configuration
│   ├── styles/                     # Global styles
│   │   ├── index.css               # Tailwind imports & global styles
│   │   └── App.css                 # App-specific styles
│   ├── utils/                      # Utility functions
│   ├── App.tsx                     # Root application component
│   └── main.tsx                    # Application entry point
├── public/                         # Public assets
├── dist/                           # Production build output
├── db.json                         # Mock database for JSON Server
├── .gitignore                      # Git ignore rules
├── bun.lockb                       # Bun lock file
├── eslint.config.ts                # ESLint configuration
├── index.html                      # HTML entry point
├── package.json                    # Dependencies and scripts
├── postcss.config.js               # PostCSS configuration
├── prettier.config.js              # Prettier configuration
├── tailwind.config.js              # Tailwind CSS configuration
├── tsconfig.json                   # TypeScript configuration
└── vite.config.ts                  # Vite configuration with path aliases
```

## Usage Guide

1. **Add a Task**: Enter a task title in the input field and click "Add Task" or press Enter
2. **Mark Complete**: Click the checkbox next to a task to toggle between Pending and Completed
3. **Edit a Task**: Click the edit (pencil) icon, modify the title, then click save (checkmark)
4. **Delete a Task**: Click the delete (trash) icon to remove a task permanently
5. **Filter Tasks**: Click "All", "Pending", or "Completed" to filter the task list
6. **Search Tasks**: Type in the search box - results appear after 300ms of inactivity
7. **Toggle Theme**: Click the sun/moon icon in the header to switch between light and dark modes

## API Endpoints

The mock API server provides RESTful endpoints:

- `GET /tasks` - Fetch all tasks
- `POST /tasks` - Create a new task
- `PUT /tasks/:id` - Update an existing task
- `DELETE /tasks/:id` - Delete a task

## Path Aliases

The project uses TypeScript path aliases for cleaner imports:

```typescript
// Instead of this:
import { Task } from '../../../features/tasks/types/task.types';

// Use this:
import { Task } from '@/features/tasks/types/task.types';
```

Available aliases:
- `@/*` - src/*
- `@/components/*` - src/components/*
- `@/features/*` - src/features/*
- `@/store/*` - src/store/*
- `@/hooks/*` - src/hooks/*
- `@/utils/*` - src/utils/*
- `@/constants/*` - src/constants/*

## Configuration Files

### TypeScript (tsconfig.json)
- Strict mode enabled
- Path aliases configured
- ES2020 target
- React JSX support

### ESLint (eslint.config.ts)
- TypeScript ESLint plugin
- React Hooks rules
- Prettier integration
- Custom code quality rules

### Tailwind (tailwind.config.js)
- Custom color palette (primary & secondary)
- Custom animations and keyframes
- Glass morphism utilities
- Dark mode support

### Vite (vite.config.ts)
- Path alias resolution
- Code splitting configuration
- Build optimizations
- Development server settings

## Performance Optimizations

- ⚡ **Debounced Search** - Reduces unnecessary re-renders and API calls
- 📦 **Code Splitting** - Separate vendor chunks for React and Redux
- 🎯 **Selective Rendering** - Redux selectors to prevent unnecessary updates
- 🚀 **Fast Refresh** - Instant feedback during development
- 📉 **Tree Shaking** - Unused code elimination in production builds
- 💾 **Memoization** - Strategic use of useMemo and useCallback

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Port Already in Use
- API Server: Change port in `package.json` api script
- Dev Server: Vite will automatically try the next available port

### API Connection Error
Ensure JSON Server is running on port 3001 before starting the React app. Check browser console for errors.

### Build Errors
Run the sanity check to identify issues:
```bash
bun run sanity
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is created as part of a frontend developer internship assignment.

## 📚 Additional Documentation

For comprehensive guides and detailed information, check out these documentation files:

### 📖 [Complete Project Documentation](./PROJECT_DOCUMENTATION.md)
- In-depth technical documentation
- Tech stack deep dive and architecture decisions
- Frontend and backend implementation details
- Interview preparation topics and questions
- Code structure and best practices

### 🐙 [GitHub Workflow Guide](./GITHUB_GUIDE.md)
- Git setup and configuration
- Branch management strategies
- Commit conventions and best practices
- Pull request workflow
- GitHub Actions CI/CD setup

### 🚀 [Deployment Guide](./DEPLOYMENT_GUIDE.md)
- Step-by-step deployment to Vercel, Netlify, GitHub Pages
- Railway, AWS, and Docker deployment
- Environment configuration
- Custom domain setup
- Monitoring and analytics setup

## Acknowledgments

- [React](https://react.dev/) - UI Library
- [Redux Toolkit](https://redux-toolkit.js.org/) - State Management
- [Tailwind CSS](https://tailwindcss.com/) - Styling Framework
- [Vite](https://vite.dev/) - Build Tool
- [Bun](https://bun.sh/) - JavaScript Runtime
- [TypeScript](https://www.typescriptlang.org/) - Type Safety

---

Built with ❤️ using modern web technologies
