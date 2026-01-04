import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { setFilter, selectFilter } from '../tasksSlice';
import type { TaskFilter } from '../types/task.types';

type FilterValue = TaskFilter;

interface Filter {
  value: FilterValue;
  label: string;
  icon: string;
}

function FilterBar() {
  const dispatch = useAppDispatch();
  const currentFilter = useAppSelector(selectFilter);

  const filters: Filter[] = [
    { value: 'all', label: 'All Tasks', icon: 'M4 6h16M4 10h16M4 14h16M4 18h16' },
    { value: 'pending', label: 'Pending', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
    {
      value: 'completed',
      label: 'Completed',
      icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    },
  ];

  const handleFilterClick = (value: FilterValue) => {
    dispatch(setFilter(value));
  };

  return (
    <div className="flex flex-wrap gap-3 animate-fade-in">
      {filters.map(filter => (
        <button
          key={filter.value}
          onClick={() => handleFilterClick(filter.value)}
          className={`group relative flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium
            transition-all duration-300 hover:scale-105 active:scale-95 ${
              currentFilter === filter.value
                ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-lg shadow-primary-500/30'
                : 'glass-effect border-2 border-gray-200/50 dark:border-gray-700/50 text-gray-800 dark:text-gray-200 hover:border-primary-500/50 hover:shadow-soft'
            }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={filter.icon} />
          </svg>
          <span className="text-sm">{filter.label}</span>
          {currentFilter === filter.value && (
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 animate-shimmer"></div>
          )}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
