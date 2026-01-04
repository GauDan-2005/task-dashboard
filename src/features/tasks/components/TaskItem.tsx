import { useState, ChangeEvent } from 'react';
import { useAppDispatch } from '../../../store/hooks';
import { updateTask, deleteTask } from '../tasksSlice';
import type { Task } from '../types/task.types';

interface TaskItemProps {
  task: Task;
}

function TaskItem({ task }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const dispatch = useAppDispatch();

  const handleStatusToggle = () => {
    dispatch(
      updateTask({
        ...task,
        status: task.status === 'pending' ? 'completed' : 'pending',
      })
    );
  };

  const handleEdit = () => {
    if (isEditing && editedTitle.trim() && editedTitle !== task.title) {
      dispatch(
        updateTask({
          ...task,
          title: editedTitle.trim(),
        })
      );
    }
    setIsEditing(!isEditing);
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  const handleCancel = () => {
    setEditedTitle(task.title);
    setIsEditing(false);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEditedTitle(e.target.value);
  };

  return (
    <div className="group glass-effect p-5 rounded-2xl border-2 border-gray-200/50 dark:border-gray-700/50 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:scale-[1.02] animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        {/* Custom Checkbox */}
        <label className="relative flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={task.status === 'completed'}
            onChange={handleStatusToggle}
            className="sr-only peer"
          />
          <div
            className={`w-6 h-6 rounded-lg border-2 transition-all duration-300 flex items-center justify-center ${
              task.status === 'completed'
                ? 'bg-gradient-to-br from-primary-500 to-secondary-500 border-primary-500 scale-100'
                : 'border-gray-300 dark:border-gray-600 hover:border-primary-500 scale-90'
            }`}
          >
            {task.status === 'completed' && (
              <svg
                className="w-4 h-4 text-white animate-scale-in"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </div>
        </label>

        {/* Task Title */}
        <div className="flex-1">
          {isEditing ? (
            <input
              type="text"
              value={editedTitle}
              onChange={handleInputChange}
              className="w-full px-4 py-2 bg-white/50 dark:bg-gray-800/50 border-2 border-primary-500 rounded-xl focus:outline-none focus:ring-0 dark:text-white shadow-lg shadow-primary-500/20"
              autoFocus
            />
          ) : (
            <span
              className={`text-lg font-medium transition-all duration-300 ${
                task.status === 'completed'
                  ? 'line-through text-gray-400 dark:text-gray-500'
                  : 'text-gray-800 dark:text-gray-100'
              }`}
            >
              {task.title}
            </span>
          )}
        </div>

        {/* Status Badge */}
        <div
          className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
            task.status === 'completed'
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30'
              : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30'
          }`}
        >
          {task.status === 'completed' ? '✓ Completed' : '○ Pending'}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <button
                onClick={handleEdit}
                className="p-2.5 bg-gradient-to-br from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30 hover:scale-110 active:scale-95"
                title="Save"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </button>
              <button
                onClick={handleCancel}
                className="p-2.5 bg-gradient-to-br from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-110 active:scale-95"
                title="Cancel"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="p-2.5 bg-gradient-to-br from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/30 hover:scale-110 active:scale-95"
                title="Edit"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </button>
              <button
                onClick={handleDelete}
                className="p-2.5 bg-gradient-to-br from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-red-500/30 hover:scale-110 active:scale-95"
                title="Delete"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default TaskItem;
