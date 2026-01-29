import { db } from "@/infrastructure/db/client.js";
import { tasks } from "@/infrastructure/db/schema/tasks.js";
import { eq, like, and } from "drizzle-orm";


export async function insertTask(task: {
  id: string;
  title: string;
  date: string;
  userId: string;
}) {
  await db.insert(tasks).values({
    ...task,
    status: "pending",
  });
}

export async function taskList() {
  return await db.select().from(tasks).where(eq(tasks.isDeleted, false));
}

export async function updateTask(id: string, updates: Partial<{ title: string; status: "pending" | "completed", isDeleted: boolean }>) {
  return await db.update(tasks).set(updates).where(eq(tasks.id, id));
}

export async function deleteTask(id: string) {
  // Soft delete
  return await db.update(tasks).set({ isDeleted: true }).where(eq(tasks.id, id));
}

export async function getTasksByYear(year: number) {
  return await db.select().from(tasks).where(
    and(
      like(tasks.date, `${year}-%`),
      eq(tasks.isDeleted, false)
    )
  );
}
