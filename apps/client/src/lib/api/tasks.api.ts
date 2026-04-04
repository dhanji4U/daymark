import { invoke } from "@tauri-apps/api/core";
import type { CreateTaskInput, Task, UpdateTaskInput } from "@daymark/core";
import type { CommandResponse, TaskListData } from "./types";

type CreateTaskResponse = CommandResponse<Task>;
type UpdateTaskResponse = CommandResponse<Task>;
type DeleteTaskResponse = CommandResponse<null>;
type ListTaskResponse = CommandResponse<TaskListData<Task>>;

export const tasksApi = {
    createTask: async (task: CreateTaskInput) => {
        return await invoke<CreateTaskResponse>("create_task", { input: task });
    },

    taskList: async () => {
        const response = await invoke<ListTaskResponse>("list_tasks");
        return response.data?.tasks ?? [];
    },

    updateTask: async (id: string, updates: UpdateTaskInput) => {
        return await invoke<UpdateTaskResponse>("update_task", { id, updates });
    },

    deleteTask: async (id: string) => {
        return await invoke<DeleteTaskResponse>("delete_task", { id });
    },
};
