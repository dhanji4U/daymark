import { Router } from "express";
import tasksRoutes from "@/interfaces/http/v1/tasks.routes.js";
import consistencyRoutes from "@/interfaces/http/v1/consistency.routes.js";

const router = Router();
router.use("/tasks", tasksRoutes);
router.use("/consistency", consistencyRoutes);

export default router;
