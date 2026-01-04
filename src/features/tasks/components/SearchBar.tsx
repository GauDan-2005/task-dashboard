import { ChangeEvent, useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { setSearchQuery, selectSearchQuery } from '../tasksSlice';
import { useDebounce } from '../../../hooks/useDebounce';
import { DEBOUNCE_DELAYS } from '../../../constants/api.constants';

function SearchBar() {
  const dispatch = useAppDispatch();
  const searchQuery = useAppSelector(selectSearchQuery);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);
  const debouncedSearchQuery = useDebounce(localSearchQuery, DEBOUNCE_DELAYS.SEARCH);

  // Update Redux state only when debounced value changes
  useEffect(() => {
    dispatch(setSearchQuery(debouncedSearchQuery));
  }, [debouncedSearchQuery, dispatch]);

  // Sync local state with Redux state (for clearing from outside)
  useEffect(() => {
    setLocalSearchQuery(searchQuery);
  }, [searchQuery]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setLocalSearchQuery(e.target.value);
  };

  return (
    <div className="relative group animate-fade-in">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <svg
          className={`w-5 h-5 transition-colors duration-300 ${
            localSearchQuery
              ? 'text-primary-500 dark:text-primary-400'
              : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-500 dark:group-hover:text-gray-400'
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <input
        type="text"
        value={localSearchQuery}
        onChange={handleChange}
        placeholder="Search tasks..."
        className="w-full pl-12 pr-4 py-3.5 glass-effect border-2 border-gray-200/50 dark:border-gray-700/50 rounded-xl
          focus:outline-none focus:border-primary-500 focus:ring-0 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
          transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-soft"
      />
      {localSearchQuery && (
        <button
          onClick={() => dispatch(setSearchQuery(''))}
          className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors animate-scale-in"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </div>
  );
}

export default SearchBar;
