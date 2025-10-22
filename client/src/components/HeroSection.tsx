import React, { useState, useEffect, useMemo, useRef } from "react";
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
  fallbackImage?: string;
  isLoading?: boolean;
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
  fallbackImage,
  isLoading = false,
}: HeroSectionProps) {
  const heightClasses = {
    sm: 'h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[500px]',
    md: 'h-[400px] sm:h-[450px] md:h-[500px] lg:h-[550px] xl:h-[580px] 2xl:h-[600px]',
    lg: 'h-[500px] sm:h-[520px] md:h-[540px] lg:h-[560px] xl:h-[580px] 2xl:h-[600px]',
  };

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [imageAspectRatio, setImageAspectRatio] = useState<'landscape' | 'portrait' | 'square'>('landscape');
  const [visualEffect, setVisualEffect] = useState<'fade' | 'slide' | 'zoom' | 'blur' | 'rotate' | 'spiral' | 'ripple' | 'wave' | 'crystal' | 'phoenix'>('fade');
  const [overlayEffect, setOverlayEffect] = useState<'gradient' | 'particles' | 'divine' | 'classic' | 'cosmic' | 'temple' | 'mystical' | 'aurora' | 'mandala'>('classic');
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  const heroImages = images;
  const hasMultipleImages = heroImages && heroImages.length > 1;
  const [imageLoaded, setImageLoaded] = useState(false);
  const fadeClass = imageLoaded ? 'opacity-100' : 'opacity-0';
    // Filter and validate images
  const validImages = useMemo(() => {
    if (!heroImages || heroImages.length === 0) {
      return [];
    }

    return heroImages.filter(image => {
      // Check if image object is valid
      if (!image || typeof image !== 'object') {
        console.warn('Invalid image object:', image);
        return false;
      }

      // Check if imageUrl exists and is valid
      if (!image.imageUrl || typeof image.imageUrl !== 'string') {
        console.warn('Invalid or missing imageUrl:', image);
        return false;
      }

      // Check if imageUrl is not a blob URL (these shouldn't be in the database)
      if (image.imageUrl.startsWith('blob:')) {
        console.warn('Found blob URL in database, skipping:', image.imageUrl);
        return false;
      }

      return true;
    });
  }, [heroImages]);

  // Reset current index if it's out of bounds or validImages changes
  useEffect(() => {
    if (validImages.length === 0) {
      setCurrentImageIndex(0);
    } else if (currentImageIndex >= validImages.length) {
      setCurrentImageIndex(0);
    }
  }, [validImages.length, currentImageIndex]);

  // Set up image cycling
  useEffect(() => {
    if (validImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => {
        const nextIndex = (prev + 1) % validImages.length;
        return nextIndex;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [validImages.length]);

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const scrollProgress = Math.max(0, Math.min(1, -rect.top / rect.height));
        setScrollY(scrollProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Get current image with safe fallback
  const currentImage = validImages.length > 0 && currentImageIndex < validImages.length 
    ? validImages[currentImageIndex] 
    : null;

  useEffect(() => {
    if (currentImage) {
      detectImageAspectRatio(formatImageUrl(currentImage.imageUrl));
    } else if (imageUrl) {
      detectImageAspectRatio(formatImageUrl(imageUrl));
    }
  }, [currentImage, imageUrl]);

  const detectImageAspectRatio = (imgSrc: string) => {
    const img = new Image();
    img.onload = () => {
      const ratio = img.width / img.height;
      if (ratio > 1.3) {
        setImageAspectRatio('landscape');
      } else if (ratio < 0.8) {
        setImageAspectRatio('portrait');
      } else {
        setImageAspectRatio('square');
      }
    };
    img.src = imgSrc;
  };

  const nextImage = () => {
    if (isAnimating || !hasMultipleImages) return;
    setIsAnimating(true);

    setTimeout(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % validImages.length);
    }, 200);

    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  const prevImage = () => {
    if (isAnimating || !hasMultipleImages) return;
    setIsAnimating(true);

    setTimeout(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex - 1 + validImages.length) % validImages.length);
    }, 200);

    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  const dynamicHeightClass = heightClasses[height];
    const heightClass = heightClasses[height];
  // Show loading state while images are being fetched
  if (isLoading) {
    return (
      <div className="relative w-full bg-amber-50">
      <div className={`relative w-full ${dynamicHeightClass} overflow-hidden bg-gradient-to-br from-orange-50 to-amber-100`}>
      <section 
        className={`relative overflow-hidden bg-gradient-to-r from-orange-600 to-orange-800 ${heightClass}`}
        role="banner"
        aria-label="Hero section - Loading"
      >
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center text-white px-4">
            <div className="animate-pulse mb-4">
              <div className="h-12 bg-white/20 rounded mb-4"></div>
              <div className="h-6 bg-white/20 rounded"></div>
            </div>
          </div>
        </div>
      </section>
      </div>
      </div>
    );
  }

  // If no valid images and no fallback, show a simple colored background
  if (!currentImage && !fallbackImage) {
    return (
      <div className="relative w-full bg-amber-50">
      <div className={`relative w-full ${dynamicHeightClass} overflow-hidden bg-gradient-to-br from-orange-50 to-amber-100`}>
      <section 
        className={`relative overflow-hidden bg-gradient-to-r from-orange-600 to-orange-800 ${heightClass}`}
        role="banner"
        aria-label="Hero section"
      >
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{title}</h1>
            {subtitle && (
              <p className="text-xl md:text-2xl text-orange-100">{subtitle}</p>
            )}
          </div>
        </div>
      </section>
      </div>
      </div>
    );
  }


  return (
    <div ref={heroRef} className="relative w-full bg-gradient-to-br from-orange-900 via-amber-900 to-orange-800 min-h-screen overflow-hidden">
      {/* Dynamic Grid Mosaic Hero */}
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16 md:py-20">
        
        {/* Centered Content Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="text-7xl md:text-8xl mb-6 animate-pulse">🕉️</div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 leading-tight drop-shadow-2xl">
            {title ? (
              <span className="block">{title}</span>
            ) : (
              <TranslatedText textKey="heroTitle" as="span" className="block" />
            )}
          </h1>

          <h2 className="text-2xl md:text-3xl lg:text-4xl text-orange-100 font-light mb-6 drop-shadow-lg">
            {subtitle ? (
              <span className="block">{subtitle}</span>
            ) : (
              <TranslatedText textKey="heroSubtitle" as="span" className="block" />
            )}
          </h2>

          {(description || !title) && (
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8 drop-shadow-md">
              {description ? (
                <span className="block">{description}</span>
              ) : (
                <TranslatedText textKey="heroDescription" as="span" className="block" />
              )}
            </p>
          )}

          {showButton && (
            <Button 
              size="lg" 
              className="h-16 px-12 bg-white text-orange-900 hover:bg-orange-50 font-bold text-xl shadow-2xl hover:scale-110 transition-all duration-300"
              data-testid="button-hero-cta"
            >
              {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
            </Button>
          )}
        </div>

        {/* Grid Mosaic Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
          {validImages.map((image, index) => {
            const isActive = index === currentImageIndex;
            // Create varied heights for mosaic effect
            const gridPattern = [
              'md:col-span-2 md:row-span-2', // Large square
              'md:col-span-1 md:row-span-1', // Small
              'md:col-span-1 md:row-span-2', // Tall
              'md:col-span-2 md:row-span-1', // Wide
            ];
            const pattern = gridPattern[index % gridPattern.length];
            
            return (
              <button
                key={image.id || index}
                onClick={() => {
                  if (index === currentImageIndex || isAnimating) return;
                  setIsAnimating(true);
                  setTimeout(() => setCurrentImageIndex(index), 300);
                  setTimeout(() => setIsAnimating(false), 700);
                }}
                disabled={isAnimating}
                className={`group relative overflow-hidden rounded-xl transition-all duration-500 ${pattern} ${
                  isActive ? 'ring-4 ring-orange-400 scale-105 z-20' : 'hover:scale-105 hover:z-10'
                } ${isAnimating ? 'pointer-events-none' : 'cursor-pointer'}`}
                style={{
                  minHeight: index === 0 ? '400px' : '200px',
                }}
                aria-label={`View image ${index + 1}: ${image.title || 'Temple view'}`}
                data-testid={`grid-${index}`}
              >
                {/* Image */}
                <div className="absolute inset-0">
                  <FormattedImage
                    src={image.imageUrl}
                    alt={image.altText || `Temple view ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onLoad={() => setImageLoaded(true)}
                  />
                </div>

                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-500 ${
                  isActive ? 'opacity-50' : 'opacity-80 group-hover:opacity-60'
                }`}></div>

                {/* Active indicator */}
                {isActive && (
                  <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                    Active
                  </div>
                )}

                {/* Title overlay on hover or active */}
                <div className={`absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white transform transition-all duration-500 ${
                  isActive ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
                }`}>
                  {image.title && (
                    <h3 className="text-lg md:text-xl lg:text-2xl font-bold drop-shadow-lg mb-1">
                      {image.title}
                    </h3>
                  )}
                  {image.description && (
                    <p className="text-sm md:text-base text-white/90 drop-shadow-md">
                      {image.description}
                    </p>
                  )}
                </div>

                {/* Number badge */}
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm text-white w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-sm md:text-base font-bold">
                  {index + 1}
                </div>
              </button>
            );
          })}
        </div>

        {/* Navigation Controls */}
        {hasMultipleImages && (
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              onClick={prevImage}
              disabled={isAnimating}
              className={`${
                isAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-110'
              } bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-4 rounded-full shadow-xl transition-all duration-300 border border-white/30`}
              aria-label="Previous image"
              data-testid="button-prev-image"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={3} />
            </button>
            
            <div className="flex space-x-2">
              {validImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (index === currentImageIndex || isAnimating) return;
                    setIsAnimating(true);
                    setTimeout(() => setCurrentImageIndex(index), 300);
                    setTimeout(() => setIsAnimating(false), 700);
                  }}
                  disabled={isAnimating}
                  className={`transition-all duration-300 ${
                    index === currentImageIndex 
                      ? 'w-12 h-3 bg-white' 
                      : 'w-3 h-3 bg-white/40 hover:bg-white/60'
                  } rounded-full ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  aria-label={`Go to image ${index + 1}`}
                  data-testid={`button-dot-${index}`}
                />
              ))}
            </div>

            <button
              onClick={nextImage}
              disabled={isAnimating}
              className={`${
                isAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-110'
              } bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-4 rounded-full shadow-xl transition-all duration-300 border border-white/30`}
              aria-label="Next image"
              data-testid="button-next-image"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={3} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}