/**
 * Format a date to a localized string.
 */
export function formatDate(
    date: Date | string | number,
    locale = "en-US",
    options?: Intl.DateTimeFormatOptions
): string {
    const d = new Date(date);
    if (isNaN(d.getTime())) {
        return "";
    }
    return d.toLocaleDateString(locale, options);
}

/**
 * Format a date to ISO format (YYYY-MM-DD).
 */
export function toISODateString(date: Date): string {
    return date.toISOString().split("T")[0] ?? "";
}

/**
 * Get the start of a day (midnight).
 */
export function startOfDay(date: Date): Date {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
}

/**
 * Get dates between two dates (inclusive).
 */
export function getDateRange(start: Date, end: Date): Date[] {
    const dates: Date[] = [];
    const current = startOfDay(new Date(start));
    const endDate = startOfDay(new Date(end));

    while (current <= endDate) {
        dates.push(new Date(current));
        current.setDate(current.getDate() + 1);
    }

    return dates;
}

/**
 * Get the number of days between two dates.
 */
export function daysBetween(start: Date, end: Date): number {
    const oneDay = 24 * 60 * 60 * 1000;
    return Math.round(
        Math.abs((startOfDay(end).getTime() - startOfDay(start).getTime()) / oneDay)
    );
}

/**
 * Check if two dates are the same day.
 */
export function isSameDay(date1: Date, date2: Date): boolean {
    return (
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate()
    );
}

/**
 * Clamp a number between min and max values.
 */
export function clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
}

/**
 * Generate a unique ID (not cryptographically secure, for UI purposes only).
 */
export function generateId(prefix = "id"): string {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Debounce a function call.
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
    fn: T,
    delay: number
): (...args: Parameters<T>) => void {
    let timeoutId: ReturnType<typeof setTimeout>;
    return (...args: Parameters<T>) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn(...args), delay);
    };
}

/**
 * Type-safe object keys.
 */
export function objectKeys<T extends object>(obj: T): (keyof T)[] {
    return Object.keys(obj) as (keyof T)[];
}

/**
 * Check if a value is not null or undefined.
 */
export function isDefined<T>(value: T | null | undefined): value is T {
    return value !== null && value !== undefined;
}

/**
 * Safely parse JSON with error handling.
 */
export function safeJsonParse<T>(json: string, fallback: T): T {
    try {
        return JSON.parse(json) as T;
    } catch {
        return fallback;
    }
}
