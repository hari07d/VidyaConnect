import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Ensures an image URL has the correct format, adding a leading slash if needed
 * and handles special URL types and fallbacks
 */
export function formatImageUrl(url: string): string {
  if (!url) return '/attached_assets/FB_IMG_1621519563855.jpg';
  
  // Handle special URL schemes
  if (url.startsWith('blob:') || 
      url.startsWith('http:') || 
      url.startsWith('https:') || 
      url.startsWith('data:')) {
    return url;
  }

  // Check if the path exists in the attached_assets folder if it doesn't have a leading slash
  if (!url.startsWith('/') && !url.includes('/')) {
    return `/attached_assets/${url}`;
  }
  
  // Ensure path starts with a leading slash
  return url.startsWith('/') ? url : `/${url}`;
}
