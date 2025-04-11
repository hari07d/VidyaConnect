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
  // Map height prop to responsive heights based on viewport
  const heightClasses = {
    sm: 'h-[320px] sm:h-[350px] md:h-[400px]',
    md: 'h-[400px] sm:h-[450px] md:h-[550px] lg:h-[650px]',
    lg: 'h-[500px] sm:h-[550px] md:h-[650px] lg:h-[800px]',
  };

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const hasMultipleImages = images && images.length > 1;
  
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
  
  // More comprehensive validation of image URLs
  const validateImage = (img: HeroImage): boolean => {
    if (!img) return false;
    
    // Check if the image object is valid
    if (!img.imageUrl || typeof img.imageUrl !== 'string' || img.imageUrl.trim() === '') {
      console.warn("Invalid hero image detected (no URL):", img);
      return false;
    }
    
    // Verify the image is active
    if (img.isActive !== true) {
      console.warn("Inactive hero image detected:", img);
      return false;
    }
    
    // Make sure the image URL is properly formatted
    const isValidUrl = img.imageUrl.startsWith('/attached_assets/') || 
                       img.imageUrl.startsWith('http://') || 
                       img.imageUrl.startsWith('https://');
                       
    if (!isValidUrl) {
      console.warn("Malformed image URL detected:", img.imageUrl);
      return false;
    }
    
    // Extract the actual filename for checking
    const filename = img.imageUrl.split('/').pop();
    if (!filename || filename.length === 0) {
      console.warn("Empty filename in image URL:", img.imageUrl);
      return false;
    }
    
    return true;
  };

  // Filter out any invalid images
  const validImages = images.filter(img => validateImage(img));
  
  // Recalculate if we have multiple valid images
  const hasValidMultipleImages = validImages.length > 1;
  
  // If we have valid images but currentImageIndex is out of bounds, reset it
  useEffect(() => {
    if (validImages.length > 0 && currentImageIndex >= validImages.length) {
      setCurrentImageIndex(0);
    }
  }, [validImages.length, currentImageIndex]);
  
  // Get the current image URL or use the fallback
  const currentImageUrl = hasValidMultipleImages && validImages.length > 0
    ? validImages[currentImageIndex % validImages.length]?.imageUrl 
    : (validImages.length === 1 ? validImages[0].imageUrl : imageUrl);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Image Container */}
      <div className={`relative ${heightClasses[height]} overflow-hidden bg-orange-50/30`}>
        <div className="absolute inset-0 z-0">
          <div className={`absolute inset-0 transition-all duration-1000 overflow-hidden ${isAnimating ? 'opacity-80 scale-[1.05]' : 'opacity-100'}`}>
            <FormattedImage 
              src={currentImageUrl} 
              alt={hasMultipleImages ? (images[currentImageIndex]?.altText || "Hero background") : "Hero background"} 
              className={`w-full h-full object-scale-down sm:object-contain md:object-cover transform transition-all duration-1000 ${isAnimating ? 'blur-[4px]' : ''}`}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/40" />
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
        <div className="container mx-auto px-[16px] sm:px-[20px] py-[16px] sm:py-[20px] md:py-[32px]">
          <div className="text-center max-w-[1000px] mx-auto space-y-[12px] sm:space-y-[16px] md:space-y-[24px]">
            <div className="relative h-[24px] sm:h-[30px] md:h-[36px]">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-orange-300"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-amber-50 px-[12px] sm:px-[16px] md:px-[20px] text-[20px] sm:text-[24px] md:text-[28px] text-orange-600">
                  🕉️
                </span>
              </div>
            </div>
            
            <h1 className="text-[22px] sm:text-[26px] md:text-[32px] lg:text-[40px] font-bold tracking-tighter text-orange-800 mt-[12px] sm:mt-[16px] md:mt-[20px]">
              {title ? (
                <span className="block">{title}</span>
              ) : (
                <TranslatedText textKey="heroTitle" as="span" className="block" />
              )}
            </h1>
            
            <h2 className="text-[16px] sm:text-[18px] md:text-[22px] lg:text-[26px] text-orange-700">
              {subtitle ? (
                <span className="block">{subtitle}</span>
              ) : (
                <TranslatedText textKey="heroSubtitle" as="span" className="block" />
              )}
            </h2>
            
            {(description || !title) && (
              <p className="text-[14px] sm:text-[16px] md:text-[18px] leading-[20px] sm:leading-[24px] md:leading-[28px] text-orange-900/80 max-w-[800px] mx-auto">
                {description ? (
                  <span className="block">{description}</span>
                ) : (
                  <TranslatedText textKey="heroDescription" as="span" className="block" />
                )}
              </p>
            )}
            
            {showButton && (
              <Button size="lg" className="mt-[14px] sm:mt-[18px] md:mt-[24px] h-[36px] sm:h-[42px] md:h-[48px] w-[140px] sm:w-[160px] md:w-[180px] bg-orange-600 hover:bg-orange-700 text-white font-bold text-[14px] sm:text-[16px] md:text-[18px] shadow-lg border border-orange-300/20 hover:scale-105 transition-transform">
                {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}