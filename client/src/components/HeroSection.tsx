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
    <div ref={heroRef} className="relative w-full bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-12 md:py-16 overflow-hidden">
      {/* Tilted Card Carousel Hero */}
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          
          {/* Left Side - Tilted Card Stack */}
          <div className="w-full lg:w-1/2 relative" style={{ perspective: '1500px', minHeight: '500px' }}>
            <div className="relative w-full h-[500px] md:h-[600px]">
              {validImages.map((image, index) => {
                const isActive = index === currentImageIndex;
                const offset = index - currentImageIndex;
                const absOffset = Math.abs(offset);
                
                return (
                  <button
                    key={image.id || index}
                    onClick={() => {
                      if (index === currentImageIndex || isAnimating) return;
                      setIsAnimating(true);
                      setTimeout(() => setCurrentImageIndex(index), 200);
                      setTimeout(() => setIsAnimating(false), 800);
                    }}
                    disabled={isAnimating}
                    className={`absolute inset-0 transition-all duration-700 cursor-pointer ${
                      isAnimating ? 'pointer-events-none' : ''
                    }`}
                    style={{
                      transform: `
                        translateX(${offset * 30}px)
                        translateY(${absOffset * 20}px)
                        translateZ(${-absOffset * 100}px)
                        rotateY(${offset * 8}deg)
                        rotateZ(${offset * 2}deg)
                        scale(${1 - absOffset * 0.1})
                      `,
                      zIndex: validImages.length - absOffset,
                      opacity: absOffset > 2 ? 0 : 1 - absOffset * 0.2,
                    }}
                    aria-label={`View image ${index + 1}: ${image.title || 'Temple view'}`}
                    data-testid={`card-${index}`}
                  >
                    <div className={`relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 ${
                      isActive ? 'border-orange-500' : 'border-white'
                    } transition-all duration-500`}>
                      <FormattedImage
                        src={image.imageUrl}
                        alt={image.altText || `Temple view ${index + 1}`}
                        className="w-full h-full object-cover"
                        onLoad={() => setImageLoaded(true)}
                      />
                      
                      {/* Card overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-500 ${
                        isActive ? 'opacity-40' : 'opacity-70'
                      }`}></div>
                      
                      {/* Card title - show on active card */}
                      {isActive && image.title && (
                        <div className="absolute bottom-6 left-6 right-6 text-white">
                          <h3 className="text-2xl md:text-3xl font-bold drop-shadow-lg">{image.title}</h3>
                          {image.description && (
                            <p className="text-sm md:text-base mt-2 drop-shadow-md">{image.description}</p>
                          )}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Card position indicator */}
            {validImages.length > 1 && (
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-50">
                {validImages.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      index === currentImageIndex 
                        ? 'w-8 bg-orange-600' 
                        : 'w-2 bg-orange-300'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Side - Content */}
          <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
            {/* Decorative Om */}
            <div className="text-6xl md:text-7xl text-orange-600 mb-4">🕉️</div>
            
            {/* Main Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-orange-800 leading-tight">
              {title ? (
                <span className="block">{title}</span>
              ) : (
                <TranslatedText textKey="heroTitle" as="span" className="block" />
              )}
            </h1>

            {/* Subtitle */}
            <h2 className="text-2xl md:text-3xl lg:text-4xl text-orange-700 font-semibold">
              {subtitle ? (
                <span className="block">{subtitle}</span>
              ) : (
                <TranslatedText textKey="heroSubtitle" as="span" className="block" />
              )}
            </h2>

            {/* Description */}
            {(description || !title) && (
              <p className="text-lg md:text-xl leading-relaxed text-orange-900/80">
                {description ? (
                  <span className="block">{description}</span>
                ) : (
                  <TranslatedText textKey="heroDescription" as="span" className="block" />
                )}
              </p>
            )}

            {/* CTA Button */}
            {showButton && (
              <div className="pt-4">
                <Button 
                  size="lg" 
                  className="h-14 px-10 bg-orange-600 hover:bg-orange-700 text-white font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                  data-testid="button-hero-cta"
                >
                  {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
                </Button>
              </div>
            )}

            {/* Navigation Arrows */}
            {hasMultipleImages && (
              <div className="flex items-center justify-center lg:justify-start gap-4 pt-6">
                <button
                  onClick={prevImage}
                  disabled={isAnimating}
                  className={`${
                    isAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-110'
                  } bg-orange-600 hover:bg-orange-700 text-white p-3 rounded-full shadow-lg transition-all duration-300`}
                  aria-label="Previous image"
                  data-testid="button-prev-image"
                >
                  <ChevronLeft className="w-6 h-6" strokeWidth={3} />
                </button>
                
                <div className="text-orange-800 font-semibold">
                  {currentImageIndex + 1} / {validImages.length}
                </div>

                <button
                  onClick={nextImage}
                  disabled={isAnimating}
                  className={`${
                    isAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-110'
                  } bg-orange-600 hover:bg-orange-700 text-white p-3 rounded-full shadow-lg transition-all duration-300`}
                  aria-label="Next image"
                  data-testid="button-next-image"
                >
                  <ChevronRight className="w-6 h-6" strokeWidth={3} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}