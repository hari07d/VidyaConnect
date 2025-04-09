import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Ensures an image URL has the correct format, adding a leading slash if needed
 * except for blob: URLs which are used for local file previews
 */
export function formatImageUrl(url: string): string {
  if (!url) return '';
  if (url.startsWith('blob:')) return url;
  return url.startsWith('/') ? url : `/${url}`;
}
