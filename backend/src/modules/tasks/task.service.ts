import { randomUUID } from "crypto";
import type { CreateTaskInput } from "@daymark/core";
import { insertTask } from "@/infrastructure/repositories/task.repo.sqlite.js";

export async function createTask(
    input: CreateTaskInput,
) {
    await insertTask({
        id: randomUUID(),
        title: input.title,
        date: input.date,
        userId: input.userId ?? "local",
    });
}
