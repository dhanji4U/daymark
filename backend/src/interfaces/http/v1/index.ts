import { Router } from "express";
import tasksRoutes from "@/interfaces/http/v1/tasks.routes.js";

const router = Router();
router.use("/tasks", tasksRoutes);

export default router;
