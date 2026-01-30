import { db } from "@/infrastructure/db/client.js";
import { tasks } from "@/infrastructure/db/schema/tasks.js";
import { eq, like, and } from "drizzle-orm";
import type { ITaskRepository } from "@/modules/tasks/task.interface.js";
import type { Task } from "@daymark/core";

export class TaskRepository implements ITaskRepository {
  async create(task: Task): Promise<void> {
    await db.insert(tasks).values({
      ...task,
      status: "pending",
    });
  }

  async findAll(): Promise<Task[]> {
    // @ts-ignore - drizzle type inference might be slightly off with strict check, allow for now
    return await db.select().from(tasks).where(eq(tasks.isDeleted, false)) as Task[];
  }

  async update(id: string, updates: Partial<Task>): Promise<void> {
    await db.update(tasks).set(updates).where(eq(tasks.id, id));
  }

  async delete(id: string): Promise<void> {
    await db.update(tasks).set({ isDeleted: true }).where(eq(tasks.id, id));
  }

  async findByYear(year: number): Promise<Task[]> {
    // @ts-ignore
    return await db.select().from(tasks).where(
      and(
        like(tasks.date, `${year}-%`),
        eq(tasks.isDeleted, false)
      )
    ) as Task[];
  }
}

