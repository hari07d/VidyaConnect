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
  
  // Get the current image URL or use the fallback
  const currentImageUrl = hasMultipleImages 
    ? images[currentImageIndex]?.imageUrl 
    : imageUrl;

  return (
    <div className="flex flex-col w-full">
      {/* Hero Image Container */}
      <div className={`relative ${heightClasses[height]} overflow-hidden bg-gradient-to-r from-amber-100 to-orange-100`}>
        <div className="absolute inset-0 z-0">
          {/* New decorative elements */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-24 h-24 md:w-32 md:h-32 bg-orange-500/10 rounded-full transform -translate-x-1/2 -translate-y-1/2 blur-xl"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 md:w-40 md:h-40 bg-orange-600/10 rounded-full transform translate-x-1/4 translate-y-1/4 blur-xl"></div>
            <div className="absolute top-1/4 right-1/4 w-16 h-16 md:w-24 md:h-24 bg-amber-500/10 rounded-full blur-lg"></div>
          </div>
          
          {/* Frame around image */}
          <div className="absolute inset-[12px] sm:inset-[16px] md:inset-[24px] border-[3px] sm:border-[4px] md:border-[6px] border-orange-600/30 rounded-lg z-20 pointer-events-none shadow-inner"></div>
          
          {/* Image with animation */}
          <div className={`absolute inset-[8px] sm:inset-[12px] md:inset-[16px] transition-all duration-1000 overflow-hidden rounded-lg ${isAnimating ? 'opacity-80 scale-[1.03]' : 'opacity-100'}`}>
            <FormattedImage 
              src={currentImageUrl} 
              alt={hasMultipleImages ? (images[currentImageIndex]?.altText || "Temple Image") : "Temple Image"} 
              className={`w-full h-full object-scale-down sm:object-contain md:object-cover transform transition-all duration-1000 ${isAnimating ? 'blur-[3px]' : ''}`}
            />
          </div>
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/15 to-black/30" />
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
      <div className="w-full bg-gradient-to-r from-amber-100 to-amber-50 border-t-[3px] sm:border-t-[4px] border-orange-600">
        <div className="container mx-auto px-[16px] sm:px-[20px] py-[16px] sm:py-[20px] md:py-[24px]">
          <div className="text-center max-w-[900px] mx-auto space-y-[10px] sm:space-y-[12px] md:space-y-[16px]">
            {/* Decorative Om Symbol */}
            <div className="flex justify-center">
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-full w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] md:w-[60px] md:h-[60px] flex items-center justify-center shadow-lg transform rotate-3">
                <span className="text-white text-[20px] sm:text-[24px] md:text-[30px]">
                  🕉️
                </span>
              </div>
            </div>
            
            <h1 className="text-[20px] sm:text-[24px] md:text-[30px] lg:text-[36px] font-bold tracking-tight text-orange-800 mt-[10px] sm:mt-[12px] md:mt-[16px]">
              {title ? (
                <span className="block">✨ {title} ✨</span>
              ) : (
                <span className="block">✨ <TranslatedText textKey="heroTitle" as="span" /> ✨</span>
              )}
            </h1>
            
            <h2 className="text-[15px] sm:text-[17px] md:text-[20px] lg:text-[24px] text-orange-700 bg-amber-100/50 inline-block px-4 py-1 rounded-lg">
              {subtitle ? (
                <span className="block">{subtitle}</span>
              ) : (
                <TranslatedText textKey="heroSubtitle" as="span" className="block" />
              )}
            </h2>
            
            {(description || !title) && (
              <p className="text-[14px] sm:text-[15px] md:text-[16px] leading-[20px] sm:leading-[22px] md:leading-[24px] text-orange-900/80 max-w-[700px] mx-auto bg-white/40 p-3 rounded-lg shadow-sm">
                {description ? (
                  <span className="block">{description}</span>
                ) : (
                  <TranslatedText textKey="heroDescription" as="span" className="block" />
                )}
              </p>
            )}
            
            {showButton && (
              <Button size="lg" className="mt-[12px] sm:mt-[14px] md:mt-[18px] h-[36px] sm:h-[40px] md:h-[44px] w-[130px] sm:w-[150px] md:w-[170px] bg-gradient-to-r from-orange-500 to-orange-700 hover:from-orange-600 hover:to-orange-800 text-white font-bold text-[14px] sm:text-[15px] md:text-[16px] shadow-lg border border-orange-300/20 hover:scale-105 transition-all rounded-full">
                {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}