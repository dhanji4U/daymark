import { Router } from "express";
import { taskService } from "@/modules/tasks/task.service.js";
import { TasksController } from "@/interfaces/http/controllers/tasks.controller.js";

const router = Router();
const controller = new TasksController(taskService);

router.post("/create", controller.create);
router.get("/", controller.list);
router.patch("/:id", controller.update);
router.delete("/:id", controller.delete);

export default router;
