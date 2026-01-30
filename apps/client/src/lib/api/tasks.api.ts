import { api } from './axios';
import type { CreateTaskInput } from '@daymark/core';

export const tasksApi = {
    // TODO: Add task methods here
    createTask: async (task: CreateTaskInput) => {
        const response = await api.post('/tasks/create', task);
        return response.data; // Usually just success info
    },

    taskList: async () => {
        const response = await api.get('/tasks');
        return response.data.data.tasks;
    },

    updateTask: async (id: string, updates: any) => {
        const response = await api.patch(`/tasks/${id}`, updates);
        return response.data;
    },

    deleteTask: async (id: string) => {
        const response = await api.delete(`/tasks/${id}`);
        return response.data;
    },
};
