export type { Task } from '@daymark/core';

// Mock data service for now (moved logic here but type from core)
import type { Task } from '@daymark/core';

export const getTasksForDate = (_date: string): Task[] => {
    // In a real app, this would query SQLite
    return [];
};
