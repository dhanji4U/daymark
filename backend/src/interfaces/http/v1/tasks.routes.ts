import { Router } from "express";
import { tasksController } from "@/modules/tasks/tasks.module.js";
import { validate } from "@/common/middleware/validation.js";
import { createTaskSchema, updateTaskSchema, taskIdSchema } from "@/modules/tasks/task.schema.js";

const router = Router();
const controller = tasksController;

router.post("/create", validate(createTaskSchema), controller.create);
router.get("/", controller.list);
router.patch("/:id", validate(updateTaskSchema), controller.update);
router.delete("/:id", validate(taskIdSchema), controller.delete);

export default router;
