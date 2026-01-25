import { db } from "@/infrastructure/db/client.js";
import { tasks } from "@/infrastructure/db/schema/tasks.js";
import { eq } from "drizzle-orm";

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
  return await db.select().from(tasks);
}

export async function updateTask(id: string, updates: Partial<{ title: string; status: "pending" | "completed", isDeleted: boolean }>) {
  return await db.update(tasks).set(updates).where(eq(tasks.id, id));
}

export async function deleteTask(id: string) {
  return await db.delete(tasks).where(eq(tasks.id, id));
}
