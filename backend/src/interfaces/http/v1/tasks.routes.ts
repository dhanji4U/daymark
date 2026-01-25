import { Router } from "express";
import { createTask, getTaskList, updateTask, deleteTask } from "@/modules/tasks/task.service.js";

const router = Router();

router.post("/create", async (req, res) => {
    const { title, date, userId } = req.body;
    await createTask({ title, date, userId });
    res.status(201).json({ success: true });
});

router.get("/", async (_req, res) => {
    const tasks = await getTaskList();
    res.status(200).json({ tasks });
})

router.patch("/:id", async (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    await updateTask(id, updates);
    res.json({ success: true });
});

router.delete("/:id", async (req, res) => {
    const { id } = req.params;
    await deleteTask(id);
    res.json({ success: true });
});

export default router;
