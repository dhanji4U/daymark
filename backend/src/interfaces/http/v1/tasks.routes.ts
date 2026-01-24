import { Router } from "express";
import { createTask } from "@/modules/tasks/task.service.js";

const router = Router();

router.post("/create", async (req, res) => {
    const { title, date, userId } = req.body;

    await createTask({ title, date, userId });

    res.status(201).json({ success: true });
});

export default router;
