import { formatImageUrl } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface FormattedImageProps extends HTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackSrc?: string;
}

export function FormattedImage({
  src,
  alt,
  fallbackSrc = "/placeholder-image.png",
  ...props
}: FormattedImageProps) {
  return (
    <img
      src={formatImageUrl(src)}
      alt={alt}
      onError={(e) => {
        console.error("Failed to load image:", src);
        (e.target as HTMLImageElement).src = fallbackSrc;
      }}
      {...props}
    />
  );
}