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

  useEffect(() => {
    // Normalize the image URL when the component mounts or src changes
    try {
      console.log("FormattedImage: Original src:", src);
      
      // If the source is empty or undefined, immediately use fallback
      if (!src) {
        setError(true);
        setImageSrc(formatImageUrl(verifiedFallback));
        return;
      }
      
      const formattedSrc = formatImageUrl(src);
      console.log("FormattedImage: Formatted src:", formattedSrc);
      setImageSrc(formattedSrc);
      setError(false);
    } catch (err) {
      console.error("Error formatting image URL:", err);
      setError(true);
      setImageSrc(formatImageUrl(verifiedFallback));
    }
  }, [src, verifiedFallback]);

  const handleError = () => {
    console.error("Failed to load image:", imageSrc, "Falling back to:", verifiedFallback);
    setError(true);
    setImageSrc(formatImageUrl(verifiedFallback));
  };

  return (
    <img
      src={error ? formatImageUrl(verifiedFallback) : imageSrc}
      alt={alt}
      onError={handleError}
      {...props}
    />
  );
}