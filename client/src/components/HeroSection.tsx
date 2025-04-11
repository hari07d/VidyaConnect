import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import TranslatedText from "@/components/TranslatedText";
import { formatImageUrl } from "@/lib/utils";
import { FormattedImage } from "@/components/ui/formatted-image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroImage } from "@shared/schema";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  images?: HeroImage[];
  showButton?: boolean;
  buttonText?: string;
  height?: 'sm' | 'md' | 'lg';
}

export default function HeroSection({
  title,
  subtitle,
  description,
  imageUrl = '/attached_assets/FB_IMG_1621519563855.jpg',
  images = [],
  showButton = true,
  buttonText,
  height = 'lg',
}: HeroSectionProps) {
  // Map height prop to appropriate min-height values
  const heightClasses = {
    sm: 'min-h-[30vh]',
    md: 'min-h-[50vh]',
    lg: 'min-h-[70vh]',
  };

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const hasMultipleImages = images && images.length > 1;
  
  // Auto-rotate images if we have multiple
  useEffect(() => {
    if (!hasMultipleImages) return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds
    
    return () => clearInterval(interval);
  }, [hasMultipleImages, images?.length]);
  
  const nextImage = () => {
    if (!hasMultipleImages) return;
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };
  
  const prevImage = () => {
    if (!hasMultipleImages) return;
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };
  
  // Get the current image URL or use the fallback
  const currentImageUrl = hasMultipleImages 
    ? images[currentImageIndex]?.imageUrl 
    : imageUrl;

  return (
    <div className={`relative ${heightClasses[height]} flex items-center justify-center overflow-hidden`}>
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/60 z-10" />
      
      <div className="container mx-auto px-4 relative z-20">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white drop-shadow-lg">
            {title ? (
              <span className="block">{title}</span>
            ) : (
              <TranslatedText textKey="heroTitle" as="span" className="block" />
            )}
          </h1>
          
          <h2 className="text-xl md:text-2xl lg:text-3xl text-white/90 drop-shadow-md">
            {subtitle ? (
              <span className="block">{subtitle}</span>
            ) : (
              <TranslatedText textKey="heroSubtitle" as="span" className="block" />
            )}
          </h2>
          
          {(description || !title) && (
            <p className="text-lg text-white/80 drop-shadow-md">
              {description ? (
                <span className="block">{description}</span>
              ) : (
                <TranslatedText textKey="heroDescription" as="span" className="block" />
              )}
            </p>
          )}
          
          {showButton && (
            <Button size="lg" className="mt-8">
              {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
            </Button>
          )}
        </div>
      </div>
      
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 transition-opacity duration-1000">
          <FormattedImage 
            src={currentImageUrl} 
            alt={hasMultipleImages ? (images[currentImageIndex]?.altText || "Hero background") : "Hero background"} 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/10 to-black/40" />
      </div>
      
      {/* Image navigation controls */}
      {hasMultipleImages && (
        <>
          <button 
            onClick={prevImage} 
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 bg-orange-600/80 hover:bg-orange-700 text-white p-3 rounded-full shadow-md transition-all duration-200 hover:scale-110"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={nextImage} 
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 bg-orange-600/80 hover:bg-orange-700 text-white p-3 rounded-full shadow-md transition-all duration-200 hover:scale-110"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>
          
          {/* Image indicators */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3 bg-black/20 px-4 py-2 rounded-full">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  index === currentImageIndex ? 'bg-orange-600 scale-110' : 'bg-white/70 hover:bg-white'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
