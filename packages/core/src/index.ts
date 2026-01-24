export interface Task {
    id: string;
    userId: string;
    description: string;
    completed: boolean;
    date: string; // ISO Date string YYYY-MM-DD
    createdAt: number; // Timestamp
}

export type TaskStatus = 'active' | 'completed' | 'archived';

// Date utilities
export { formatDate, getNextDay, getPreviousDay, getToday, isSameDay, getStartOfYear } from './utils/date.js';

export { type CreateTaskInput, type TaskResponse } from './api/v1/task.js';

