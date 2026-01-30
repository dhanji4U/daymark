import { TasksController } from "@/interfaces/http/controllers/tasks.controller.js";
import { TaskRepository } from "@/infrastructure/repositories/task.repo.sqlite.js";
import { TaskService } from "./task.service.js";

const taskRepository = new TaskRepository();
const taskService = new TaskService(taskRepository);
const tasksController = new TasksController(taskService);

export { tasksController };
