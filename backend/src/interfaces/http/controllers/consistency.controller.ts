import type { Request, Response } from "express";
import { sendResponse } from "@/common/response.js";
import type { IConsistencyService } from "@/modules/consistency/consistency.interface.js";
import { logger } from "@/infrastructure/logger/index.js";

export class ConsistencyController {
    constructor(private consistencyService: IConsistencyService) { }

    getConsistencyData = async (req: Request, res: Response) => {
        try {
            const year = parseInt(req.query.year as string) || new Date().getFullYear();
            const data = await this.consistencyService.getConsistencyData(year);
            sendResponse(res, 200, "CONSISTENCY.FETCH_SUCCESS", data);
        } catch (error) {
            logger.error("Error fetching consistency data", error);
            sendResponse(res, 500, "CONSISTENCY.FETCH_FAILED");
        }
    }
}
