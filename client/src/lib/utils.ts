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
  
  // For debugging purposes
  console.log("formatImageUrl - input:", url);
  
  // Handle special URL schemes
  if (url.startsWith('blob:') || 
      url.startsWith('http:') || 
      url.startsWith('https:') || 
      url.startsWith('data:')) {
    return url;
  }

  // If url is just a filename (no path), prepend /attached_assets/
  if (!url.includes('/')) {
    const result = `/attached_assets/${url}`;
    console.log("formatImageUrl - adding attached_assets path:", result);
    return result;
  }
  
  // If url already has attached_assets but missing leading slash
  if (url.includes('attached_assets') && !url.startsWith('/')) {
    const result = `/${url}`;
    console.log("formatImageUrl - adding leading slash:", result);
    return result;
  }

  // If url has other leading paths but no attached_assets
  if (!url.includes('attached_assets') && !url.startsWith('/attached_assets')) {
    // If it already has a leading slash, prepend 'attached_assets' after the slash
    if (url.startsWith('/')) {
      const result = `/attached_assets${url}`;
      console.log("formatImageUrl - inserting attached_assets after slash:", result);
      return result;
    }
    // Otherwise add both leading slash and attached_assets path
    const result = `/attached_assets/${url}`;
    console.log("formatImageUrl - adding full path:", result);
    return result;
  }
  
  // Ensure path starts with a leading slash
  if (!url.startsWith('/')) {
    const result = `/${url}`;
    console.log("formatImageUrl - adding leading slash:", result);
    return result;
  }
  
  // URL is already in correct format
  console.log("formatImageUrl - url already correctly formatted");
  return url;
}
