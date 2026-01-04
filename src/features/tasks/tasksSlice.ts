import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../store/store';
import type { Task, NewTaskInput, TaskFilter } from './types/task.types';
import { fetchTasksAPI, addTaskAPI, updateTaskAPI, deleteTaskAPI } from './api/tasks.api';

/**
 * Tasks state interface
 */
interface TasksState {
  items: Task[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null | undefined;
  filter: TaskFilter;
  searchQuery: string;
}

/**
 * Async thunk: Fetch all tasks
 */
export const fetchTasks = createAsyncThunk<Task[]>('tasks/fetchTasks', async () => {
  return await fetchTasksAPI();
});

/**
 * Async thunk: Add a new task
 */
export const addTask = createAsyncThunk<Task, NewTaskInput>('tasks/addTask', async taskData => {
  return await addTaskAPI(taskData);
});

/**
 * Async thunk: Update an existing task
 */
export const updateTask = createAsyncThunk<Task, Task>('tasks/updateTask', async task => {
  return await updateTaskAPI(task);
});

/**
 * Async thunk: Delete a task
 */
export const deleteTask = createAsyncThunk<string | number, string | number>(
  'tasks/deleteTask',
  async taskId => {
    await deleteTaskAPI(taskId);
    return taskId;
  }
);

const initialState: TasksState = {
  items: [],
  status: 'idle',
  error: null,
  filter: 'all',
  searchQuery: '',
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<TaskFilter>) => {
      state.filter = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      // Fetch tasks
      .addCase(fetchTasks.pending, state => {
        state.status = 'loading';
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Add task
      .addCase(addTask.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      // Update task
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.items.findIndex(task => task.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      // Delete task
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter(task => task.id !== action.payload);
      });
  },
});

export const { setFilter, setSearchQuery } = tasksSlice.actions;

// Selectors
export const selectAllTasks = (state: RootState) => state.tasks.items;
export const selectTasksStatus = (state: RootState) => state.tasks.status;
export const selectFilter = (state: RootState) => state.tasks.filter;
export const selectSearchQuery = (state: RootState) => state.tasks.searchQuery;

export const selectFilteredTasks = (state: RootState) => {
  const { items, filter, searchQuery } = state.tasks;

  let filtered = items;

  // Apply status filter
  if (filter === 'completed') {
    filtered = filtered.filter(task => task.status === 'completed');
  } else if (filter === 'pending') {
    filtered = filtered.filter(task => task.status === 'pending');
  }

  // Apply search query
  if (searchQuery) {
    filtered = filtered.filter(task =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  return filtered;
};

export default tasksSlice.reducer;
