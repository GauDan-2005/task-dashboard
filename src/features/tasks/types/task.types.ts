/**
 * Task status type
 */
export type TaskStatus = 'pending' | 'completed';

/**
 * Task filter type
 */
export type TaskFilter = 'all' | 'pending' | 'completed';

/**
 * Task entity interface
 */
export interface Task {
  id: string | number;
  title: string;
  status: TaskStatus;
}

/**
 * New task input (without ID)
 */
export interface NewTaskInput {
  title: string;
  status: TaskStatus;
}

/**
 * Task update input
 */
export interface TaskUpdateInput extends Partial<Task> {
  id: string | number;
}
