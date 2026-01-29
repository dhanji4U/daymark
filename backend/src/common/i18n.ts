import { messages, MessageKey } from "./locales/en.js";

/**
 * Retrieves a localized message by key.
 * Supports simple variable replacement (e.g. {name}).
 * Defaults to 'en'.
 */
export const getMessage = (key: MessageKey, params?: Record<string, string | number>): string => {
    let message: string = messages[key] || key;

    if (params) {
        Object.entries(params).forEach(([paramKey, paramValue]) => {
            message = message.replace(`{${paramKey}}`, String(paramValue));
        });
    }

    return message;
};
