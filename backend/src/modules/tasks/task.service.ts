import { randomUUID } from "crypto";
import type { CreateTaskInput } from "@daymark/core";
import { insertTask, taskList, updateTask as updateTaskRepo, deleteTask as deleteTaskRepo } from "@/infrastructure/repositories/task.repo.sqlite.js";

export async function createTask(input: CreateTaskInput) {
    await insertTask({
        id: randomUUID(),
        title: input.title,
        date: input.date,
        userId: input.userId ?? "local",
    });
}

export async function getTaskList() {
    return await taskList();
}

export async function updateTask(id: string, updates: Partial<{ title: string; status: "pending" | "completed", isDeleted: boolean }>) {
    return await updateTaskRepo(id, updates);
}

export async function deleteTask(id: string) {
    return await deleteTaskRepo(id);
}
