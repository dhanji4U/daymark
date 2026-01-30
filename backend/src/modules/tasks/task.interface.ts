import type { CreateTaskInput, Task } from "@daymark/core";

export interface ITaskRepository {
    create(task: Task): Promise<void>;
    findAll(): Promise<Task[]>;
    update(id: string, updates: Partial<Task>): Promise<void>;
    delete(id: string): Promise<void>;
    findByYear(year: number): Promise<Task[]>;
}

export interface ITaskService {
    createTask(input: CreateTaskInput): Promise<Task>;
    getTaskList(): Promise<Task[]>;
    updateTask(id: string, updates: Partial<{ title: string; status: "pending" | "completed", isDeleted: boolean }>): Promise<void>;
    deleteTask(id: string): Promise<void>;
}
