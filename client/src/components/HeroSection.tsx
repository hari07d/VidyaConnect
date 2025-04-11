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
    <div className="flex flex-col">
      {/* Hero Image Container */}
      <div className={`relative ${heightClasses[height]} overflow-hidden`}>
        <div className="absolute inset-0 z-0">
          <div className={`absolute inset-0 transition-all duration-1000 overflow-hidden ${isAnimating ? 'opacity-80 scale-105' : 'opacity-100'}`}>
            <FormattedImage 
              src={currentImageUrl} 
              alt={hasMultipleImages ? (images[currentImageIndex]?.altText || "Hero background") : "Hero background"} 
              className={`w-full h-full object-cover transform scale-105 transition-all duration-3000 ${isAnimating ? 'blur-sm' : ''}`}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/40" />
        </div>
        
        {/* Navigation Controls - Only show inside image */}
        {hasMultipleImages && (
          <>
            <button 
              onClick={prevImage} 
              className="absolute left-8 top-1/2 transform -translate-y-1/2 z-30 bg-orange-600/90 hover:bg-orange-700 text-white p-4 rounded-full shadow-xl transition-all duration-200 hover:scale-110 border-2 border-white/20 hover:border-white/40"
              aria-label="Previous image"
            >
              <ChevronLeft size={28} strokeWidth={3} />
            </button>
            <button 
              onClick={nextImage} 
              className="absolute right-8 top-1/2 transform -translate-y-1/2 z-30 bg-orange-600/90 hover:bg-orange-700 text-white p-4 rounded-full shadow-xl transition-all duration-200 hover:scale-110 border-2 border-white/20 hover:border-white/40"
              aria-label="Next image"
            >
              <ChevronRight size={28} strokeWidth={3} />
            </button>
            
            {/* Image indicators */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-4 bg-black/40 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10 shadow-lg">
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
                  className={`w-5 h-5 rounded-full transition-all duration-300 ${
                    index === currentImageIndex 
                      ? 'bg-orange-600 scale-125 ring-2 ring-white' 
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
      <div className="w-full bg-amber-50 border-t-4 border-orange-600">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center max-w-3xl mx-auto space-y-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-orange-300"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-amber-50 px-6 text-3xl text-orange-600">
                  🕉️
                </span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-orange-800 mt-6">
              {title ? (
                <span className="block">{title}</span>
              ) : (
                <TranslatedText textKey="heroTitle" as="span" className="block" />
              )}
            </h1>
            
            <h2 className="text-xl md:text-2xl lg:text-3xl text-orange-700">
              {subtitle ? (
                <span className="block">{subtitle}</span>
              ) : (
                <TranslatedText textKey="heroSubtitle" as="span" className="block" />
              )}
            </h2>
            
            {(description || !title) && (
              <p className="text-lg text-orange-900/80 max-w-2xl mx-auto">
                {description ? (
                  <span className="block">{description}</span>
                ) : (
                  <TranslatedText textKey="heroDescription" as="span" className="block" />
                )}
              </p>
            )}
            
            {showButton && (
              <Button size="lg" className="mt-8 bg-orange-600 hover:bg-orange-700 text-white font-bold px-8 py-6 shadow-lg border border-orange-300/20 hover:scale-105 transition-transform">
                {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}