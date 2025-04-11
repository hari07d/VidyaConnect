import { formatImageUrl } from "@/lib/utils";
import { HTMLAttributes, useState, useEffect } from "react";

interface FormattedImageProps extends HTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackSrc?: string;
}

// List of valid default fallback images that we know exist
const VALID_FALLBACKS = [
  "/attached_assets/FB_IMG_1621519563855.jpg",
  "/attached_assets/krishna.jpg",
  "/attached_assets/balaji-shankha-1024x1024.jpg",
  "/attached_assets/balaji-chakra.jpg",
  "/attached_assets/lord-vishnu-tilak-icon-hindu-sanatal-tilaka-free-vector.jpg",
];

export function FormattedImage({
  src,
  alt,
  fallbackSrc = "/attached_assets/FB_IMG_1621519563855.jpg",
  ...props
}: FormattedImageProps) {
  const [imageSrc, setImageSrc] = useState<string>("");
  const [error, setError] = useState<boolean>(false);
  const [imageLoaded, setImageLoaded] = useState<boolean>(false);
  
  // Make sure we have a valid fallback
  const ensureValidFallback = (fallback: string): string => {
    // If the fallback is already in our list of valid images, use it
    if (VALID_FALLBACKS.includes(fallback)) {
      return fallback;
    }
    
    // Otherwise use the first fallback in our list
    return VALID_FALLBACKS[0];
  };
  
  // Our verified fallback
  const verifiedFallback = ensureValidFallback(fallbackSrc);

  // Verify if a string is a valid image URL
  const isValidImageUrl = (url: string): boolean => {
    if (!url) return false;
    
    // Check if it's a string and not empty
    if (typeof url !== 'string' || url.trim() === '') {
      return false;
    }
    
    // Verify it starts with common image paths
    const isAssetPath = url.startsWith('/attached_assets/') || 
                        url.startsWith('http://') || 
                        url.startsWith('https://') ||
                        url.startsWith('/');
    
    return isAssetPath;
  };

  useEffect(() => {
    // Normalize the image URL when the component mounts or src changes
    try {
      console.log("FormattedImage: Original src:", src);
      
      // If the source is empty, undefined, or invalid, immediately use fallback
      if (!isValidImageUrl(src)) {
        console.warn("Invalid image URL detected:", src);
        setError(true);
        setImageSrc(formatImageUrl(verifiedFallback));
        return;
      }
      
      const formattedSrc = formatImageUrl(src);
      console.log("FormattedImage: Formatted src:", formattedSrc);
      setImageSrc(formattedSrc);
      setError(false);
      
      // Pre-load the image to check if it exists
      const img = new Image();
      img.onload = () => {
        setImageLoaded(true);
      };
      img.onerror = () => {
        console.error("Failed to pre-load image:", formattedSrc);
        setError(true);
        setImageSrc(formatImageUrl(verifiedFallback));
      };
      img.src = formattedSrc;
      
    } catch (err) {
      console.error("Error formatting image URL:", err);
      setError(true);
      setImageSrc(formatImageUrl(verifiedFallback));
    }
  }, [src, verifiedFallback]);

  const handleError = () => {
    console.error("Failed to load image:", imageSrc, "Falling back to:", verifiedFallback);
    setError(true);
    setImageLoaded(false);
    setImageSrc(formatImageUrl(verifiedFallback));
  };
  
  const handleLoad = () => {
    setImageLoaded(true);
  };

  return (
    <img
      src={error ? formatImageUrl(verifiedFallback) : imageSrc}
      alt={alt}
      onError={handleError}
      onLoad={handleLoad}
      {...props}
    />
  );
}