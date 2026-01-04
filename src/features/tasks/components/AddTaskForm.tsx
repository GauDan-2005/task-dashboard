import { useState, FormEvent, ChangeEvent } from 'react';
import { useAppDispatch } from '../../../store/hooks';
import { addTask } from '../tasksSlice';

function AddTaskForm() {
  const [title, setTitle] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const dispatch = useAppDispatch();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (title.trim()) {
      dispatch(
        addTask({
          title: title.trim(),
          status: 'pending',
        })
      );
      setTitle('');
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-effect p-6 rounded-2xl shadow-soft-lg border border-gray-200/50 dark:border-gray-700/50 animate-fade-in-up transition-all duration-300 hover:shadow-xl"
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 group">
          <input
            type="text"
            value={title}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="What needs to be done?"
            className={`w-full px-5 py-3.5 bg-white/50 dark:bg-gray-800/50 border-2 rounded-xl
              focus:outline-none focus:ring-0 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
              transition-all duration-300 ${
                isFocused
                  ? 'border-primary-500 shadow-lg shadow-primary-500/20 dark:shadow-primary-500/10'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            required
          />
          <div
            className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-primary-500 to-secondary-500 transition-all duration-300 ${
              isFocused ? 'w-full' : 'w-0'
            }`}
          ></div>
        </div>
        <button
          type="submit"
          className="group relative px-8 py-3.5 bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/30 hover:scale-105 active:scale-95"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            <svg
              className="w-5 h-5 transition-transform group-hover:rotate-90 duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            <span className="hidden sm:inline">Add Task</span>
            <span className="sm:hidden">Add</span>
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
        </button>
      </div>
    </form>
  );
}

export default AddTaskForm;
