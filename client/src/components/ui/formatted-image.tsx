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
    const formattedSrc = formatImageUrl(src);
    console.log("FormattedImage: Trying to load", formattedSrc);
    setImageSrc(formattedSrc);
    setError(false);
  }, [src]);

  const handleError = () => {
    console.error("Failed to load image:", imageSrc);
    setError(true);
    setImageSrc(fallbackSrc);
  };

  return (
    <img
      src={error ? fallbackSrc : imageSrc}
      alt={alt}
      onError={handleError}
      {...props}
    />
  );
}