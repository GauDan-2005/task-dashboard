import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { selectThemeMode, setTheme } from './features/theme/themeSlice';
import Header from './components/layout/Header';
import AddTaskForm from './features/tasks/components/AddTaskForm';
import SearchBar from './features/tasks/components/SearchBar';
import FilterBar from './features/tasks/components/FilterBar';
import TaskList from './features/tasks/components/TaskList';

function App() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(selectThemeMode);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      dispatch(setTheme(savedTheme));
    }
  }, [dispatch]);

  // Apply theme to document and save to localStorage
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-all duration-500">
      {/* Animated background pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] dark:opacity-[0.05]"></div>

      {/* Gradient orbs - hidden on mobile to prevent overflow */}
      <div className="hidden md:block absolute top-0 left-0 w-96 h-96 bg-primary-300 dark:bg-primary-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-20 animate-blob"></div>
      <div className="hidden md:block absolute top-0 right-0 w-96 h-96 bg-secondary-300 dark:bg-secondary-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="hidden md:block absolute bottom-0 left-1/2 w-96 h-96 bg-pink-300 dark:bg-pink-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 py-8 max-w-4xl animate-fade-in">
          <div className="space-y-6">
            <AddTaskForm />
            <div className="space-y-4">
              <SearchBar />
              <FilterBar />
            </div>
            <TaskList />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
