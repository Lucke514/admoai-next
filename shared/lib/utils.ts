import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Combines and merges CSS class names with Tailwind CSS optimization
 * @author Lucas Developer
 * @description Utility function that combines clsx for conditional classes and tailwind-merge for Tailwind CSS class optimization
 * @param {...ClassValue[]} inputs - Variable number of class name inputs (strings, objects, arrays, etc.)
 * @returns {string} Merged and optimized CSS class string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
