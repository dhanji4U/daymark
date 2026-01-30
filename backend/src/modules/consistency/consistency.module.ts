import { ConsistencyController } from "@/interfaces/http/controllers/consistency.controller.js";
import { ConsistencyService } from "./consistency.service.js";
import { TaskRepository } from "@/infrastructure/repositories/task.repo.sqlite.js";

const taskRepository = new TaskRepository();
const consistencyService = new ConsistencyService(taskRepository);
const consistencyController = new ConsistencyController(consistencyService);

export { consistencyController };
