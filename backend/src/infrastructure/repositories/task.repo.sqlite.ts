import { db } from "@/infrastructure/db/client.js";
import { tasks } from "@/infrastructure/db/schema/tasks.js";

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
