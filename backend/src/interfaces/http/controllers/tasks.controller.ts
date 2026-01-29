import type { Request, Response } from "express";
import { sendResponse } from "@/common/response.js";
import type { ITaskService } from "@/modules/tasks/task.interface.js";

export class TasksController {
    constructor(private taskService: ITaskService) { }

    create = async (req: Request, res: Response) => {
        try {
            const { title, date, userId } = req.body;
            const task = await this.taskService.createTask({ title, date, userId });
            sendResponse(res, 201, "TASK.CREATED_SUCCESS", task);
        } catch (error) {
            console.error("Error creating task:", error);
            sendResponse(res, 500, "TASK.CREATE_FAILED");
        }
    }

    list = async (_req: Request, res: Response) => {
        try {
            const tasks = await this.taskService.getTaskList();
            sendResponse(res, 200, "TASK.FETCH_SUCCESS", { tasks });
        } catch (error) {
            console.error("Error fetching tasks:", error);
            sendResponse(res, 500, "TASK.FETCH_FAILED");
        }
    }

    update = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const updates = req.body;
            await this.taskService.updateTask(id as string, updates);
            sendResponse(res, 200, "TASK.UPDATE_SUCCESS");
        } catch (error) {
            console.error("Error updating task:", error);
            sendResponse(res, 500, "TASK.UPDATE_FAILED");
        }
    }

    delete = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            await this.taskService.deleteTask(id as string);
            sendResponse(res, 200, "TASK.DELETE_SUCCESS");
        } catch (error) {
            console.error("Error deleting task:", error);
            sendResponse(res, 500, "TASK.DELETE_FAILED");
        }
    }
}
