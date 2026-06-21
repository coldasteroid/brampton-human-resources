import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { format, parseISO } from "date-fns"
import { nanoid } from "nanoid"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format a date string or Date object as "Jan 15, 2024".
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "MMM d, yyyy");
}

/**
 * Format a number as a percentage string, e.g. 85.2 -> "85.2%".
 */
export function formatPercent(value: number): string {
  return `${Number(value.toFixed(1))}%`;
}

/**
 * Generate a short unique ID (12 characters) using nanoid.
 */
export function generateId(): string {
  return nanoid(12);
}

/**
 * Get uppercase initials from a first and last name.
 */
export function getInitials(firstName: string, lastName: string): string {
  return `${(firstName[0] ?? "").toUpperCase()}${(lastName[0] ?? "").toUpperCase()}`;
}

/**
 * Capitalize the first letter of a string.
 */
export function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}
