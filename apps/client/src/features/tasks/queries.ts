import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { tasksApi } from "@/lib/api/tasks.api";
import type { Task, UpdateTaskInput } from "@daymark/core";

export function useTasks() {
    return useQuery({
        queryKey: queryKeys.tasks.all,
        queryFn: () => tasksApi.taskList(),
    });
}

export function useCreateTask() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: tasksApi.createTask,
        onSuccess: (response: { data?: Task } | undefined) => {
            const newTask = response?.data;
            if (!newTask) return;

            // Instant update: Append new task to list
            qc.setQueryData(queryKeys.tasks.all, (old: Task[] | undefined) => {
                const tasks = old || [];
                // Ensure we don't duplicate if refetch happens fast
                return [...tasks, newTask];
            });
            qc.invalidateQueries({ queryKey: queryKeys.tasks.all });
        },
    });
}

export function useUpdateTask() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: ({ id, updates }: { id: string; updates: UpdateTaskInput }) => tasksApi.updateTask(id, updates),
        onSuccess: (_data, variables) => {
            // Optimistically update the cache or update on success
            qc.setQueryData(queryKeys.tasks.all, (old: Task[] | undefined) => {
                if (!old) return [];
                return old.map(task => task.id === variables.id ? { ...task, ...variables.updates } : task);
            });
            qc.invalidateQueries({ queryKey: queryKeys.tasks.all });
        },
    });
}

export function useDeleteTask() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: tasksApi.deleteTask,
        onSuccess: (_data, variables) => {
            // Remove from cache immediately
            qc.setQueryData(queryKeys.tasks.all, (old: Task[] | undefined) => {
                if (!old) return [];
                return old.filter(task => task.id !== variables);
            });
            qc.invalidateQueries({ queryKey: queryKeys.tasks.all });
        },
    });
}
