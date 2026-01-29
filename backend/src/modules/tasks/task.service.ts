import { randomUUID } from "crypto";
import type { CreateTaskInput } from "@daymark/core";
import { insertTask, taskList, updateTask as updateTaskRepo, deleteTask as deleteTaskRepo } from "@/infrastructure/repositories/task.repo.sqlite.js";
import type { ITaskService } from "./task.interface.js";

export const taskService: ITaskService = {
    async createTask(input: CreateTaskInput) {
        const task = {
            id: randomUUID(),
            title: input.title,
            date: input.date,
            userId: input.userId ?? "local",
        };
        await insertTask(task);
        return task;
    },

    async getTaskList() {
        return await taskList();
    },

    async updateTask(id: string, updates: Partial<{ title: string; status: "pending" | "completed", isDeleted: boolean }>) {
        await updateTaskRepo(id, updates);
    },

    async deleteTask(id: string) {
        await deleteTaskRepo(id);
    }
};
