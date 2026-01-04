import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchTasks, selectFilteredTasks, selectTasksStatus } from '../tasksSlice';
import TaskItem from './TaskItem';

function TaskList() {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector(selectFilteredTasks);
  const status = useAppSelector(selectTasksStatus);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchTasks());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-primary-200 dark:border-primary-900 rounded-full"></div>
          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <p className="text-gray-600 dark:text-gray-400 font-medium animate-pulse">
          Loading tasks...
        </p>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="glass-effect p-8 rounded-2xl border-2 border-red-200 dark:border-red-900/50 shadow-soft-lg animate-fade-in">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="p-4 bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl">
            <svg
              className="w-12 h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">
              Oops! Something went wrong
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-1">
              Error loading tasks. Please make sure the API server is running.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 font-mono bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-lg inline-block">
              bun run api
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="glass-effect p-12 rounded-2xl border-2 border-gray-200/50 dark:border-gray-700/50 shadow-soft-lg animate-fade-in">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="p-6 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl shadow-lg animate-bounce-subtle">
            <svg
              className="w-16 h-16 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-400 dark:to-secondary-400 bg-clip-text text-transparent mb-2">
              No tasks found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Start being productive by adding your first task!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task, index) => (
        <div
          key={task.id}
          style={{
            animationDelay: `${index * 50}ms`,
          }}
        >
          <TaskItem task={task} />
        </div>
      ))}
    </div>
  );
}

export default TaskList;
