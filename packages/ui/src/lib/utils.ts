import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines clsx for conditional classes with tailwind-merge for deduplication.
 * Usage: cn("base-class", condition && "conditional-class", className)
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
