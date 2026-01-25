import {
    CalendarDate,
    today,
    getLocalTimeZone
} from "@internationalized/date";

/**
 * Get today's date as CalendarDate (timezone-safe, day-based)
 */
export function getToday(): CalendarDate {
    return today(getLocalTimeZone());
}

/**
 * Get the next calendar day
 */
export function getNextDay(date: CalendarDate): CalendarDate {
    return date.add({ days: 1 });
}

/**
 * Get the previous calendar day
 */
export function getPreviousDay(date: CalendarDate): CalendarDate {
    return date.subtract({ days: 1 });
}

/**
 * Check if two CalendarDates represent the same day
 */
export function isSameDay(a: CalendarDate, b: CalendarDate): boolean {
    return a.compare(b) === 0;
}

export function getCalendarDate(date: CalendarDate): CalendarDate {
    return date;
}

export function getStartOfYear(): CalendarDate {
    const now = today(getLocalTimeZone());
    return new CalendarDate(2026, 1, 1);
}

/**
 * Format a CalendarDate with contextual labels:
 * - Today
 * - Yesterday
 * - Tomorrow
 * Otherwise falls back to a formatted date string
 *
 * Example:
 * "Today, Wednesday, January 22"
 */
export function formatDate(date: CalendarDate): string {
    const tz = getLocalTimeZone();
    const todayDate = getToday();

    let prefix: string | null = null;

    if (isSameDay(date, todayDate)) {
        prefix = "Today";
    } else if (isSameDay(date, getPreviousDay(todayDate))) {
        prefix = "Yesterday";
    } else if (isSameDay(date, getNextDay(todayDate))) {
        prefix = "Tomorrow";
    }

    const jsDate = date.toDate(tz);

    const formatted = new Intl.DateTimeFormat(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric"
    }).format(jsDate);

    return prefix ? `${prefix}, ${formatted}` : formatted;
}

export function formatMonth(date: CalendarDate): string {
    const tz = getLocalTimeZone();
    const jsDate = date.toDate(tz);
    return new Intl.DateTimeFormat('en-US', { month: 'short' }).format(jsDate).toUpperCase();
}
