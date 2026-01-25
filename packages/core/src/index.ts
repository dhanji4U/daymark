export interface Task {
    userId: string;
    title: string;
    date: string; // ISO Date string YYYY-MM-DD
}

export type TaskStatus = 'active' | 'completed' | 'archived';

// Date utilities
export { formatDate, formatMonth, getNextDay, getPreviousDay, getToday, isSameDay, getStartOfYear } from './utils/date.js';

export { type CreateTaskInput, type TaskResponse } from './api/v1/task.js';

export { CalendarDate, DateFormatter, getLocalTimeZone } from "@internationalized/date";
