import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import TranslatedText from "@/components/TranslatedText";
import { formatImageUrl } from "@/lib/utils";
import { FormattedImage } from "@/components/ui/formatted-image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroImage } from "@shared/schema";

import { ReactNode } from "react";

interface HeroSectionProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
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
  imageUrl,
  images = [],
  showButton = true,
  buttonText,
  height = 'lg',
}: HeroSectionProps) {
  // Map height prop to responsive heights optimized for different devices
  const heightClasses = {
    sm: 'h-[280px] sm:h-[320px] md:h-[380px] lg:h-[420px]',
    md: 'h-[350px] sm:h-[420px] md:h-[480px] lg:h-[550px] xl:h-[600px]',
    lg: 'h-[420px] sm:h-[480px] md:h-[550px] lg:h-[650px] xl:h-[750px]',
  };

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [imageAspectRatio, setImageAspectRatio] = useState<'landscape' | 'portrait' | 'square'>('landscape');
  const hasMultipleImages = images && images.length > 1;
  
  // Function to detect image aspect ratio
  const detectImageAspectRatio = (imageSrc: string) => {
    const img = new Image();
    img.onload = () => {
      const ratio = img.width / img.height;
      if (ratio > 1.2) {
        setImageAspectRatio('landscape');
      } else if (ratio < 0.8) {
        setImageAspectRatio('portrait');
      } else {
        setImageAspectRatio('square');
      }
    };
    img.src = imageSrc;
  };
  
  // Auto-rotate images if we have multiple
  useEffect(() => {
    if (!hasMultipleImages) return;
    
    const interval = setInterval(() => {
      setIsAnimating(true);
      
      // Change image after animation starts
      setTimeout(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
      }, 300);
      
      // Reset animation state after transition completes
      setTimeout(() => {
        setIsAnimating(false);
      }, 1500);
      
    }, 7000); // Change image every 7 seconds
    
    return () => clearInterval(interval);
  }, [hasMultipleImages, images?.length]);
  
  const nextImage = () => {
    if (!hasMultipleImages || isAnimating) return;
    setIsAnimating(true);
    
    // Change image after animation starts
    setTimeout(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 200);
    
    // Reset animation state after transition completes
    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };
  
  const prevImage = () => {
    if (!hasMultipleImages || isAnimating) return;
    setIsAnimating(true);
    
    // Change image after animation starts
    setTimeout(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    }, 200);
    
    // Reset animation state after transition completes
    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };
  
  // ALWAYS prioritize database images over fallback
  const currentImageUrl = images && images.length > 0 
    ? images[currentImageIndex]?.imageUrl 
    : imageUrl || '/attached_assets/FB_IMG_1621519563855.jpg';
  
  // Detect aspect ratio when image changes
  useEffect(() => {
    if (currentImageUrl) {
      detectImageAspectRatio(formatImageUrl(currentImageUrl));
    }
  }, [currentImageUrl]);
  
  // Get dynamic classes based on image aspect ratio
  const getImageClasses = () => {
    const baseClasses = `hero-image-responsive transform transition-all duration-1000 ${isAnimating ? 'blur-[4px]' : ''}`;
    
    switch (imageAspectRatio) {
      case 'portrait':
        return `${baseClasses} hero-image-portrait`;
      case 'square':
        return `${baseClasses} hero-image-square`;
      case 'landscape':
      default:
        return `${baseClasses} hero-image-landscape`;
    }
  };



  return (
    <div className="flex flex-col w-full">
      {/* Hero Image Container with Enhanced Effects */}
      <div className={`relative ${heightClasses[height]} overflow-hidden bg-orange-50/30 divine-bg-pattern sacred-geometry-bg temple-gradient-bg`}>
        <div className="absolute inset-0 z-0">
          <div className={`absolute inset-0 transition-all duration-1000 overflow-hidden ${isAnimating ? 'opacity-80 scale-[1.05]' : 'opacity-100'}`}>
            <FormattedImage 
              src={currentImageUrl} 
              alt={hasMultipleImages ? (images[currentImageIndex]?.altText || "Hero background") : "Hero background"} 
              className={getImageClasses()}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/40" />
          <div className="absolute inset-0 divine-rays lotus-petal-bg opacity-60" />
          <div className="absolute inset-0 temple-pattern-overlay" />
        </div>
        
        {/* Navigation Controls - Only show inside image */}
        {hasMultipleImages && (
          <>
            <button 
              onClick={prevImage} 
              className="absolute left-[16px] sm:left-[30px] md:left-[60px] top-1/2 transform -translate-y-1/2 z-30 bg-orange-600/90 hover:bg-orange-700 text-white h-[40px] w-[40px] sm:h-[56px] sm:w-[56px] md:h-[80px] md:w-[80px] flex items-center justify-center rounded-full shadow-xl transition-all duration-200 hover:scale-110 border-[2px] md:border-[3px] border-white/20 hover:border-white/40"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-[20px] h-[20px] sm:w-[28px] sm:h-[28px] md:w-[40px] md:h-[40px]" strokeWidth={3} />
            </button>
            <button 
              onClick={nextImage} 
              className="absolute right-[16px] sm:right-[30px] md:right-[60px] top-1/2 transform -translate-y-1/2 z-30 bg-orange-600/90 hover:bg-orange-700 text-white h-[40px] w-[40px] sm:h-[56px] sm:w-[56px] md:h-[80px] md:w-[80px] flex items-center justify-center rounded-full shadow-xl transition-all duration-200 hover:scale-110 border-[2px] md:border-[3px] border-white/20 hover:border-white/40"
              aria-label="Next image"
            >
              <ChevronRight className="w-[20px] h-[20px] sm:w-[28px] sm:h-[28px] md:w-[40px] md:h-[40px]" strokeWidth={3} />
            </button>
            
            {/* Image indicators */}
            <div className="absolute bottom-[16px] sm:bottom-[24px] md:bottom-[40px] left-1/2 transform -translate-x-1/2 z-30 flex space-x-[10px] sm:space-x-[16px] md:space-x-[20px] bg-black/40 backdrop-blur-sm px-[16px] py-[8px] sm:px-[24px] sm:py-[12px] md:px-[32px] md:py-[16px] rounded-full border border-white/10 shadow-lg">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (index === currentImageIndex || isAnimating) return;
                    setIsAnimating(true);
                    
                    setTimeout(() => {
                      setCurrentImageIndex(index);
                    }, 200);
                    
                    setTimeout(() => {
                      setIsAnimating(false);
                    }, 1000);
                  }}
                  className={`w-[12px] h-[12px] sm:w-[16px] sm:h-[16px] md:w-[24px] md:h-[24px] rounded-full transition-all duration-300 ${
                    index === currentImageIndex 
                      ? 'bg-orange-600 scale-125 ring-[2px] md:ring-[3px] ring-white' 
                      : 'bg-white/70 hover:bg-white hover:scale-110'
                  } ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  aria-label={`Go to image ${index + 1}`}
                  disabled={isAnimating}
                />
              ))}
            </div>
          </>
        )}
      </div>
      
      {/* Text Content - Below the image */}
      <div className="w-full bg-amber-50 border-t-[3px] sm:border-t-[4px] border-orange-600">
        <div className="container mx-auto px-[16px] sm:px-[20px] py-[24px] sm:py-[32px] md:py-[48px]">
          <div className="text-center max-w-[1000px] mx-auto space-y-[16px] sm:space-y-[24px] md:space-y-[32px]">
            <div className="relative h-[30px] sm:h-[36px] md:h-[40px]">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-orange-300"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-amber-50 px-[16px] sm:px-[20px] md:px-[24px] text-[24px] sm:text-[28px] md:text-[32px] text-orange-600">
                  🕉️
                </span>
              </div>
            </div>
            
            <h1 className="text-[24px] sm:text-[28px] md:text-[36px] lg:text-[48px] font-bold tracking-tighter text-orange-800 mt-[16px] sm:mt-[20px] md:mt-[24px]">
              {title ? (
                <span className="block">{title}</span>
              ) : (
                <TranslatedText textKey="heroTitle" as="span" className="block" />
              )}
            </h1>
            
            <h2 className="text-[18px] sm:text-[20px] md:text-[24px] lg:text-[28px] text-orange-700">
              {subtitle ? (
                <span className="block">{subtitle}</span>
              ) : (
                <TranslatedText textKey="heroSubtitle" as="span" className="block" />
              )}
            </h2>
            
            {(description || !title) && (
              <p className="text-[16px] sm:text-[17px] md:text-[18px] leading-[24px] md:leading-[28px] text-orange-900/80 max-w-[800px] mx-auto">
                {description ? (
                  <span className="block">{description}</span>
                ) : (
                  <TranslatedText textKey="heroDescription" as="span" className="block" />
                )}
              </p>
            )}
            
            {showButton && (
              <div className="flex flex-col items-center gap-6">
                <Button size="lg" className="mt-[20px] sm:mt-[24px] md:mt-[32px] h-[40px] sm:h-[48px] md:h-[56px] w-[160px] sm:w-[180px] md:w-[200px] bg-orange-600 hover:bg-orange-700 text-white font-bold text-[16px] sm:text-[17px] md:text-[18px] shadow-lg border border-orange-300/20 hover:scale-105 transition-transform">
                  {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
                </Button>
                <div className="mt-2 text-orange-700 italic font-medium">
                  <TranslatedText textKey="spiritualJourneyBegins" className="text-[16px] sm:text-[18px]" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}