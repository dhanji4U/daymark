import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes with proper conflict resolution.
 * Security: This is a pure function with no side effects.
 */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}
