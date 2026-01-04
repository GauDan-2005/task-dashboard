import type { Task, NewTaskInput } from '../types/task.types';

const API_BASE_URL = 'http://localhost:3001';
const TASKS_ENDPOINT = `${API_BASE_URL}/tasks`;

/**
 * Fetch all tasks from the API
 */
export async function fetchTasksAPI(): Promise<Task[]> {
  const response = await fetch(TASKS_ENDPOINT);
  if (!response.ok) {
    throw new Error('Failed to fetch tasks');
  }
  return response.json();
}

/**
 * Add a new task to the API
 */
export async function addTaskAPI(task: NewTaskInput): Promise<Task> {
  const response = await fetch(TASKS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(task),
  });
  if (!response.ok) {
    throw new Error('Failed to add task');
  }
  return response.json();
}

/**
 * Update an existing task
 */
export async function updateTaskAPI(task: Task): Promise<Task> {
  const response = await fetch(`${TASKS_ENDPOINT}/${task.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(task),
  });
  if (!response.ok) {
    throw new Error('Failed to update task');
  }
  return response.json();
}

/**
 * Delete a task from the API
 */
export async function deleteTaskAPI(id: string | number): Promise<void> {
  const response = await fetch(`${TASKS_ENDPOINT}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete task');
  }
}
