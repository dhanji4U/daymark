import type { CreateTaskInput, Task } from "@daymark/core";

export interface ITaskService {
    createTask(input: CreateTaskInput): Promise<any>;
    getTaskList(): Promise<Task[]>;
    updateTask(id: string, updates: Partial<{ title: string; status: "pending" | "completed", isDeleted: boolean }>): Promise<void>;
    deleteTask(id: string): Promise<void>;
}
