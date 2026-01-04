import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { toggleTheme, selectThemeMode } from '../../features/theme/themeSlice';

function Header() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(selectThemeMode);

  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-gray-200/50 dark:border-gray-700/50 backdrop-blur-xl shadow-soft">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3 animate-fade-in-up">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 shadow-lg">
              <svg
                className="w-7 h-7 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-400 dark:to-secondary-400 bg-clip-text text-transparent">
                Task Manager
              </h1>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Stay organized, stay productive
              </p>
            </div>
          </div>

          <button
            onClick={() => dispatch(toggleTheme())}
            className="group relative p-3 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
            aria-label="Toggle theme"
          >
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              {theme === 'light' ? (
                <svg
                  className="w-6 h-6 text-yellow-400 transition-transform group-hover:rotate-180 duration-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6 text-gray-300 dark:text-gray-300 transition-transform group-hover:rotate-180 duration-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
