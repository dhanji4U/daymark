import { Response } from "express";
import { getMessage } from "./i18n.js";
import type { MessageKey } from "./locales/en.js";

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data?: T;
}

export const sendResponse = <T>(
    res: Response,
    statusCode: number,
    key: MessageKey,
    data?: T,
    messageParams?: Record<string, string | number>
) => {
    const success = statusCode >= 200 && statusCode < 300;
    const message = getMessage(key, messageParams);

    const response: ApiResponse<T> = {
        success,
        message,
        data,
    };
    return res.status(statusCode).json(response);
};
