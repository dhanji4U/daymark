import { randomUUID } from "crypto";
import type { CreateTaskInput, Task } from "@daymark/core";
import type { ITaskService, ITaskRepository } from "./task.interface.js";

export class TaskService implements ITaskService {
    constructor(private taskRepository: ITaskRepository) { }

    async createTask(input: CreateTaskInput): Promise<Task> {
        const task: Task = {
            id: randomUUID(),
            title: input.title,
            date: input.date,
            userId: input.userId ?? "local",
            status: "pending",
            isDeleted: false
        };
        await this.taskRepository.create(task);
        return task;
    }

    async getTaskList(): Promise<Task[]> {
        return await this.taskRepository.findAll();
    }

    async updateTask(id: string, updates: Partial<{ title: string; status: "pending" | "completed", isDeleted: boolean }>): Promise<void> {
        await this.taskRepository.update(id, updates);
    }

    async deleteTask(id: string): Promise<void> {
        await this.taskRepository.delete(id);
    }
}

