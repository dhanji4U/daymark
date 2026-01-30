import { z } from "zod";

export const createTaskSchema = z.object({
    body: z.object({
        title: z.string().min(1, "Title is required"),
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD"),
        userId: z.string().optional(),
    }),
});

export const updateTaskSchema = z.object({
    params: z.object({
        id: z.string().uuid(),
    }),
    body: z.object({
        title: z.string().min(1).optional(),
        status: z.enum(["pending", "completed"]).optional(),
        isDeleted: z.boolean().optional(),
    }),
});

export const taskIdSchema = z.object({
    params: z.object({
        id: z.string().uuid(),
    }),
});
