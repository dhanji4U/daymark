import { api } from './axios';
import type { Task } from '@daymark/core';

export const tasksApi = {
    // TODO: Add task methods here
    createTask: async (task: Task) => {
        const response = await api.post('/tasks/create', task);
        return response.data;
    },
};
