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

  useEffect(() => {
    // Normalize the image URL when the component mounts or src changes
    try {
      console.log("FormattedImage: Original src:", src);
      const formattedSrc = formatImageUrl(src);
      console.log("FormattedImage: Formatted src:", formattedSrc);
      setImageSrc(formattedSrc);
      setError(false);
    } catch (err) {
      console.error("Error formatting image URL:", err);
      setError(true);
      setImageSrc(fallbackSrc);
    }
  }, [src, fallbackSrc]);

  const handleError = () => {
    console.error("Failed to load image:", imageSrc, "Falling back to:", fallbackSrc);
    setError(true);
    setImageSrc(formatImageUrl(fallbackSrc));
  };

  return (
    <img
      src={error ? formatImageUrl(fallbackSrc) : imageSrc}
      alt={alt}
      onError={handleError}
      {...props}
    />
  );
}