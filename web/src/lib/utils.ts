import { clsx, type ClassValue } from "clsx";

/** Merge conditional class names (Tailwind-friendly, no dedupe needed for our scale). */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
