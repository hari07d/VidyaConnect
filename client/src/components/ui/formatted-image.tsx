import { formatImageUrl } from "@/lib/utils";
import { HTMLAttributes, useState, useEffect } from "react";

interface FormattedImageProps extends HTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackSrc?: string;
}

export function FormattedImage({
  src,
  alt,
  fallbackSrc = "/attached_assets/FB_IMG_1621519563855.jpg",
  ...props
}: FormattedImageProps) {
  const [imageSrc, setImageSrc] = useState<string>("");
  const [error, setError] = useState<boolean>(false);

  // Generate a unique key for the image to prevent browser caching
  const getCacheBustedSrc = (url: string) => {
    // Don't add cache busting to URLs that already have query parameters or are data/blob URLs
    if (url.includes('?') || url.startsWith('data:') || url.startsWith('blob:')) {
      return url;
    }
    // Add a timestamp cache buster
    return `${url}?t=${new Date().getTime()}`;
  };

  useEffect(() => {
    // Normalize the image URL when the component mounts or src changes
    try {
      console.log("FormattedImage: Original src:", src);
      const formattedSrc = formatImageUrl(src);
      console.log("FormattedImage: Formatted src:", formattedSrc);
      // Add cache busting
      const cacheBustedSrc = getCacheBustedSrc(formattedSrc);
      console.log("FormattedImage: Cache-busted src:", cacheBustedSrc);
      setImageSrc(cacheBustedSrc);
      setError(false);
    } catch (err) {
      console.error("Error formatting image URL:", err);
      setError(true);
      setImageSrc(getCacheBustedSrc(formatImageUrl(fallbackSrc)));
    }
  }, [src, fallbackSrc]);

  const handleError = () => {
    console.error("Failed to load image:", imageSrc, "Falling back to:", fallbackSrc);
    setError(true);
    setImageSrc(getCacheBustedSrc(formatImageUrl(fallbackSrc)));
  };

  return (
    <img
      src={error ? getCacheBustedSrc(formatImageUrl(fallbackSrc)) : imageSrc}
      alt={alt}
      onError={handleError}
      loading="lazy"
      style={{
        maxWidth: '100%',
        height: 'auto',
        display: 'block',
        ...props.style
      }}
      {...props}
    />
  );
}