import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import { sendResponse } from "../response.js";

export const validate = (schema: z.ZodType) =>
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            await schema.parseAsync({
                body: req.body,
                query: req.query,
                params: req.params,
            });
            return next();
        } catch (error) {
            if (error instanceof z.ZodError) {
                return sendResponse(res, 400, "VALIDATION.ERROR", {
                    errors: error.issues.map((e: z.core.$ZodIssue) => ({
                        field: e.path.join("."),
                        message: e.message,
                    })),
                });
            }
            return next(error);
        }
    };
